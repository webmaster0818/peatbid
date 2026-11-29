#!/usr/bin/env python3
"""tier2 リーフの地元業者表 福ちゃん行（青森・岩手・秋田・山形・福島）を公式（2026-11-29 確認）に合わせる。冪等。

fuku-chan.jp トップ・/liquor/・/site-info/company.php を 11/29 curl:
  運営=株式会社REGATE。店舗一覧11店（札幌北20条・さいたま白岡・千葉祐光・東京八王子・静岡西脇・名古屋高針・
  名古屋緑滝ノ水・京都伏見・大阪豊中・神戸長田・広島出汐）・会社概要の事業所14拠点（大阪・札幌・仙台・さいたま・
  千葉・八王子・杉並・横浜・静岡・名古屋・神戸・京都・広島・福岡）に5県は無い（11/18 と同じ）。/liquor/「買取方法は3種類」。
  → 旧「福ちゃん 青森」等の県名付き店名は公式に無い／「全国大手」は公式の表現に無い → 11/15 までの他県と同じ形に。
  所在地「◯◯県全域」は公式エリアページ（www.fuku-chan.info/liquor/area/<県>/「◯◯県全域がお酒買取対象エリアです」11/29 確認）
  と一致し、かつ「福ちゃん同文 他県」A/B 判断待ちに絡むため据え置き。方式「出張・宅配」も据え置き（県内に店舗なし＝正しい）。
"""
import glob

FUKU = {
    "aomori": "青森",
    "iwate": "岩手",
    "akita": "秋田",
    "yamagata": "山形",
    "fukushima": "福島",
}


def row(t):
    return f"<tr><td><strong>{t[0]}</strong></td><td>{t[1]}</td><td>{t[2]}</td><td>{t[3]}</td></tr>"


def py(t):
    return "(" + ", ".join(f'"{x}"' for x in t) + ")"


p = "data/prefectures.py"
ps = open(p, encoding="utf-8").read()
for slug, ja in FUKU.items():
    old = (f"福ちゃん {ja}", f"{ja}県全域", "出張・宅配", "全国大手")
    new = ("福ちゃん", f"{ja}県全域", "出張・宅配",
           f"株式会社REGATEが運営する買取専門店。店舗一覧（11店）・会社概要の事業所（14拠点）に{ja}県はありません。お酒の買取ページに出張・宅配・店舗の3方式を記載（2026年11月29日確認）")
    files = sorted(glob.glob(f"app/tier2/{slug}/*/page.tsx"))
    n = 0
    for f in files:
        s = open(f, encoding="utf-8").read()
        if row(old) in s:
            open(f, "w", encoding="utf-8").write(s.replace(row(old), row(new)))
            n += 1
    m = 0
    if py(old) in ps:
        ps = ps.replace(py(old), py(new))
        m = 1
    left = sum(row(old) in open(f, encoding="utf-8").read() for f in files)
    print(f"{slug}: app {n}/{len(files)} / prefectures.py {m} / 残り {left}")
open(p, "w", encoding="utf-8").write(ps)
