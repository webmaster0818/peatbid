#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""手書き記事（app/articles/*/data.json の yahoo）のヤフオク落札データを週次で取り直す（2026-12-24・12/23 宣言の既定案）。

weekly-yahoo-update.sh の [4.6/7] から呼ぶ。対象は data/article-yahoo-weekly.json の slugs（本文を確認して登録した記事）だけ。各区分の query（「／」区切り）と regex（require/exclude/ml/flags）を
そのまま再適用し、IQR 外れ値除去後の件数・中央値・範囲・終了日・取得日だけを書き換える。公式価格・本文は触らない
（title・h1 の【YYYY年M月】だけは取得月に合わせる）。

本文と食い違う更新を出さないための条件（1つでも外れたら、そのページは1文字も書き換えず HOLD としてログに残す）:
  - page.tsx に落札由来の数値（中央値・範囲・件数）や、ヤフオクの取得日が直書きされていない／明細（lots）を持たない
  - 全区分に query と regex.require があり、このスクリプトが計算できるキーだけで構成されている
  - 前回と同じ期間に当てはめたとき、前回の件数をおおむね再現できる（絞り込み条件が今も効いている）
  - 20件以上／未満の区分が前回と変わらない・中央値の変化が 25% 以内
  - 落札値と page.tsx 内の金額（定価など）・区分どうしの中央値の大小関係が前回と変わらない（「定価を下回る」等の文を守る）
登録表の computed に書いた記事は、件数・金額・定価との比較の文がすべて data.json からの計算（20件以上／未満の両方の表示あり）なので、
20件の境・0件からの増加・大小関係の逆転では止めない（中央値の変化 25%・件数半減・件数の再現・直書きの検査は同じ。2026-12-29）。
data.json に distribution（from＝合算する区分・bounds＝金額の境）がある記事は、外れ値を除く前の件数の分布も同時に計算し直す。

検索が 200 以外を返したら、そこで取得を打ち切る（回避しない）。取得済みの分だけで判定し、足りないページは HOLD。

使い方: refresh-article-yahoo.py [--dry-run] [--only slug,slug] [--cache DIR] [--min-age 日数(既定6)]
"""
from __future__ import annotations
import argparse
import hashlib
import json
import re
import statistics
import subprocess
import sys
import time
import urllib.parse
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ART = ROOT / "app" / "articles"
LIST = ROOT / "data" / "article-yahoo-weekly.json"
MONTH_RE = re.compile(r"【20\d\d年\d{1,2}月】")
TODAY = date.today().isoformat()
MIN_SAMPLE, MAX_PAGES, WAIT = 20, 3, 3.0
KNOWN = {"label", "query", "fetched_at", "end_date_from", "end_date_to", "raw_n", "title_filtered_n", "filtered_n",
         "median", "q1", "q3", "min", "max", "insufficient", "regex"}
JUNK_RE = re.compile(
    r"空[瓶箱]|空き[瓶箱]|空ボトル|箱のみ|ボトルなし|冊子のみ|小冊子|\d\s*枚|(?<!ジェ)ミニ|miniature|検[:：]|検索|好きの方"
    r"|セット|まとめ|[2-9２-９]\s*本(?!物)|[×x]\s*\d")          # fetch-yahoo-medians.py と同じ（ジェミニ＝Gemini は除外しない）
ML_RE = re.compile(r"(\d+)\s*(?:ml|ｍｌ|mL|ML)")
NUM_RE = re.compile(r"(?<![\d.,])(\d{1,3}(?:,\d{3})+|\d{3,7})(?![\d,]|\.\d)")


class Stop(Exception):
    pass


def parse_items(html: str) -> list[dict]:
    s = html.find('"listing":{')
    i = html.find('"items":[', s if s >= 0 else 0)
    if i < 0:
        return []
    items, _ = json.JSONDecoder().raw_decode(html[i + len('"items":'):])
    return [x for x in items if isinstance(x, dict) and "price" in x and "title" in x and x.get("endTime")]


class Fetcher:
    def __init__(self, cache, pages=None):
        self.pages = pages or {}          # 検索語ごとの取得ページ数（登録表の pages。無い語は MAX_PAGES）
        self.cache = Path(cache) if cache else None
        self.memo, self.stopped, self.requests = {}, None, 0

    def get(self, q: str) -> dict:
        if q in self.memo:
            return self.memo[q]
        f = self.cache / (hashlib.md5(q.encode()).hexdigest() + ".json") if self.cache else None
        if f and f.exists():
            self.memo[q] = json.loads(f.read_text())
            return self.memo[q]
        if self.stopped:
            raise Stop(self.stopped)
        seen = {}
        for p in range(self.pages.get(q, MAX_PAGES)):
            url = f"https://auctions.yahoo.co.jp/closedsearch/closedsearch?p={urllib.parse.quote(q)}&b={1 + p * 50}"  # n= は robots.txt の拒否指定なので付けない（既定50件・2026-12-28）
            r = subprocess.run(["curl", "-s", "-L", "--max-time", "30", "-w", "\n%{http_code}", url],
                               capture_output=True, text=True, errors="replace").stdout
            self.requests += 1
            time.sleep(WAIT)
            if r[-3:] != "200":
                self.stopped = f"検索が HTTP {r[-3:]}"
                raise Stop(self.stopped)
            items = parse_items(r)
            for x in items:
                seen[x["auctionId"]] = {"t": x["title"], "p": x["price"], "e": x["endTime"][:10]}
            if len(items) < 50:
                break
        self.memo[q] = seen
        if f:
            f.write_text(json.dumps(seen, ensure_ascii=False))
        return seen


def iqr(prices):
    s = sorted(prices)
    if len(s) < 4:
        return s
    q1, q3 = s[len(s) // 4], s[3 * len(s) // 4]
    return [p for p in s if q1 - 1.5 * (q3 - q1) <= p <= q3 + 1.5 * (q3 - q1)]


def matcher(rx: dict, junk: bool):
    fl = re.I if "i" in str(rx.get("flags", "")).lower() else 0
    req = re.compile(rx["require"], fl)
    exc = re.compile(rx["exclude"], fl) if rx.get("exclude") else None
    ml = set(rx.get("ml") or [])

    def ok(x):
        t = x["t"]
        if not isinstance(x["p"], int) or not 500 <= x["p"] <= 50_000_000 or not req.search(t):
            return False
        if (exc and exc.search(t)) or (junk and JUNK_RE.search(t)):
            return False
        found = [int(m) for m in ML_RE.findall(t)]
        if ml and any(m not in ml for m in found):
            return False
        return bool(found) if rx.get("ml_required") else True
    return ok


def fmt(v):
    return f"{v:,}"


def check_page(src: str, yahoo: dict) -> str | None:
    """本文に落札由来の値が直書きされていないか。直書きなら理由を返す。"""
    if re.search(r"\blots?\b\s*[:=]", src):
        return "明細（lots）あり"
    for k, a in yahoo.items():
        for key in ("median", "min", "max", "q1", "q3"):
            v = a.get(key)
            if v and v >= 1000 and v % 500 and re.search(rf"(?<![\d,]){fmt(v)}(?![\d,])", src):
                return f"{key} {fmt(v)} の直書き（{k}）"
        n = a.get("filtered_n")
        if n and re.search(rf"(?:n\s*[=＝]\s*{n}(?!\d)|(?<![\d,.]){n}件(?!未満|に満たない|に達しない|に届か|以上))", src):
            return f"件数 {n}件 の直書き（{k}）"
        d = a.get("fetched_at") or ""
        if d:
            y, m, dd = d.split("-")
            ds = rf"(?:{d}|{y}/{m}/{dd}|{y}年{int(m)}月{int(dd)}日)"
            if re.search(rf"(?:取得|集計|落札|ヤフオク)[^。\n]{{0,25}}{ds}|{ds}[^。\n]{{0,12}}(?:取得|集計|落札)", re.sub(rf'\?\?\s*"{d}"', "", src)):
                return f"取得日 {d} の直書き（{k}）"
    return None


def order_flips(old: dict, new: dict, consts: set[int]) -> str | None:
    sign = lambda a, b: (a > b) - (a < b)
    for k in old:
        for key in ("median", "min", "max"):
            a, b = old[k].get(key), new[k].get(key)
            if a and b:
                for c in consts:
                    if sign(a, c) != sign(b, c):
                        return f"{k}.{key} {fmt(a)}→{fmt(b)} が本文の {fmt(c)} をまたぐ"
    ks = [k for k in old if old[k].get("median") and new[k].get("median")]
    for i, a in enumerate(ks):
        for b in ks[i + 1:]:
            if sign(old[a]["median"], old[b]["median"]) != sign(new[a]["median"], new[b]["median"]):
                return f"中央値の順が入れ替わる（{a}／{b}）"
    return None


def refresh(k, a, query, F, force=False, computed=False, prices=None):
    """→ (新しい区分, 理由)。理由があれば HOLD"""
    seen = {}
    parts = [x.strip() for x in query.split("／") if x.strip()]
    for q in parts:
        if re.fullmatch(r"\d+\s*年?", q):          # 「グレンファークラス 8年／12年／105」の省略形
            q = parts[0].rsplit(" ", 1)[0] + " " + q
        seen.update(F.get(q))
    old_at = a["fetched_at"]
    lo = max(a.get("end_date_from") or "0", (date.today() - timedelta(days=179)).isoformat())
    n_old = a.get("title_filtered_n") or 0
    # JUNK_RE（セット・複数本・空瓶など）は data.json の exclude に書かれていない記事が多い（付けないと「2本セット」が
    # 1本の価格に混ざる。2026-12-24 dewars 12年ミズナラで 2,640→4,500円になった）＝セットを数える区分以外は必ず付ける。
    junk = not re.search(r"セット|本", a["regex"]["require"] + a.get("label", "").replace("日本", ""))
    ok = matcher(a["regex"], junk)
    kept = [x for x in seen.values() if ok(x)]
    # 絞り込みの再現: 前回の取得日までに終了した分が、前回の件数を大きく超えない
    same = sum(1 for x in kept if lo <= x["e"] <= old_at)
    if same > n_old * 1.05 + 1:
        return None, f"前回の件数を再現できない（{k}: 前回 {n_old} 件・同じ期間で {same} 件）"
    f = iqr([x["p"] for x in kept])
    ends = sorted(x["e"] for x in kept)
    n = len(f)
    if not force and n < (a.get("filtered_n") or 0) * 0.5:
        return None, f"件数が半分未満（{k}: {a.get('filtered_n')}→{n}）"
    low = n < MIN_SAMPLE
    if not (force or computed) and low != bool(a.get("insufficient")):
        return None, f"20件の境をまたぐ（{k}: {a.get('filtered_n')}→{n}）"
    med = None if low else int(statistics.median(f))
    if not force and med and a.get("median") and abs(med / a["median"] - 1) > 0.25:
        return None, f"中央値の変化が大きい（{k}: {fmt(a['median'])}→{fmt(med)}）"
    if not (force or computed) and n and not a.get("filtered_n"):
        return None, f"0件→{n}件（{k}）"
    if prices is not None:
        prices[k] = [x["p"] for x in kept]
    b = dict(a)
    b.update(fetched_at=TODAY, end_date_from=ends[0] if ends else None, end_date_to=ends[-1] if ends else None,
             raw_n=len(seen), title_filtered_n=len(kept), filtered_n=n, median=med,
             q1=None if low else f[n // 4], q3=None if low else f[3 * n // 4],
             min=f[0] if f else None, max=f[-1] if f else None, insufficient=low)
    return b, None


def distribution(d: dict, prices: dict) -> dict:
    """外れ値を除く前の件数を、金額の境ごとに数える（counts は bounds より1つ多い）"""
    ps = [p for k in d["from"] for p in prices[k]]
    edges = [0, *d["bounds"], float("inf")]
    return {**d, "n": len(ps), "counts": [sum(lo <= p < hi for p in ps) for lo, hi in zip(edges, edges[1:])]}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--only", default="")
    ap.add_argument("--cache")
    ap.add_argument("--min-age", type=int, default=6)
    ap.add_argument("--force", action="store_true", help="大小関係・20件境界・変化幅の HOLD を外す（--only 必須。本文を人が確認したときだけ）")
    o = ap.parse_args()
    if o.force and not o.only:
        sys.exit("--force は --only と併用のみ")
    reg = json.loads(LIST.read_text(encoding="utf-8"))
    targets = {s for s in o.only.split(",") if s} or set(reg["slugs"])
    unlisted = []
    F = Fetcher(o.cache, reg.get("pages"))
    limit = (date.today() - timedelta(days=o.min_age)).isoformat()
    todo, holds, done = [], [], []
    for f in ART.glob("*/data.json"):
        slug = f.parent.name
        raw = f.read_text(encoding="utf-8")
        y = json.loads(raw).get("yahoo")
        if not isinstance(y, dict) or not y:
            continue
        if slug not in targets:
            if slug not in reg["slugs"] and slug not in reg["manual"]:
                unlisted.append(slug)
            continue
        segs = [a for a in y.values() if isinstance(a, dict) and a.get("fetched_at")]
        oldest = min((a["fetched_at"] for a in segs), default=y.get("fetched_at") or "?")
        if oldest > limit:
            continue
        src = re.sub(r"^\s*//.*$", "", (f.parent / "page.tsx").read_text(encoding="utf-8"), flags=re.M)
        if len(segs) != len(y) or any(not (a.get("regex") or {}).get("require") or not a.get("query") for a in segs):
            bad = "区分ごとの検索語・絞り込み条件が無い形式"
        elif any(set(a) - KNOWN for a in segs):
            bad = "内訳など計算できない項目あり（" + "・".join(sorted({x for a in segs for x in set(a) - KNOWN})) + "）"
        else:
            bad = check_page(src, y)
        if bad:
            holds.append((oldest, slug, bad))
        else:
            todo.append((oldest, slug, f, raw, y, src))
    todo.sort(key=lambda t: (t[0], t[1]))   # 古い順＝途中で打ち切っても古いページから更新される
    for oldest, slug, f, raw, y, src in todo:
        new, prev_q, bad, prices, computed = {}, "", None, {}, slug in reg.get("computed", [])
        try:
            for k, a in y.items():
                q = prev_q if a["query"].startswith("同上") else a["query"]
                prev_q = q
                if not q:
                    bad = "検索語が「同上」だけ"
                    break
                new[k], bad = refresh(k, a, q, F, o.force, computed, prices)
                if bad:
                    break
        except (Stop, ValueError) as e:
            bad = str(e)
        consts = {int(m.replace(",", "")) for m in NUM_RE.findall(src)}
        consts = {c for c in consts if c >= 1000 and not 2000 <= c <= 2035}
        consts |= {round(c * 1.1) for c in consts}          # 本文で計算している税込価格
        bad = bad or (None if o.force or computed else order_flips(y, new, consts))
        if bad:
            holds.append((oldest, slug, bad))
            continue
        diff = " / ".join(f"{k}: n{y[k]['filtered_n']}→{new[k]['filtered_n']}"
                          + (f" {y[k]['median']}→{new[k]['median']}" if new[k]["median"] else f" {y[k]['min']}-{y[k]['max']}→{new[k]['min']}-{new[k]['max']}")
                          for k in new)
        done.append((oldest, slug, diff))
        if not o.dry_run:
            d = json.loads(raw)
            d["yahoo"] = new
            if (d.get("distribution") or {}).get("from"):
                d["distribution"] = distribution(d["distribution"], prices)
            ind = 1 if raw.startswith('{\n "') else 2
            f.write_text(json.dumps(d, ensure_ascii=False, indent=ind) + ("\n" if raw.endswith("\n") else ""), encoding="utf-8")
            pg = f.parent / "page.tsx"
            p = pg.read_text(encoding="utf-8")
            p2 = MONTH_RE.sub(f"【{date.today().year}年{date.today().month}月】", p)
            if p2 != p:
                pg.write_text(p2, encoding="utf-8")
    for tag, rows in (("OK", done), ("⚠️ HOLD", holds)):
        for r in sorted(rows):
            print(f"  {tag} {r[0]} {r[1]}: {r[2]}")
    if unlisted:
        print(f"  未登録（data/article-yahoo-weekly.json に無い記事）{len(unlisted)}: " + ", ".join(sorted(unlisted)))
    print(f"✓ 手書き記事ヤフオク更新{'（dry-run）' if o.dry_run else ''}: 更新 {len(done)}・HOLD {len(holds)}・検索 {F.requests} 回"
          + (f"・打ち切り: {F.stopped}" if F.stopped else ""))


if __name__ == "__main__":
    main()
