#!/usr/bin/env python3
"""茨城県ハブ（local-buyers.json ibaraki）に おたからや 50号水戸赤塚店 を追加（冪等）。

12/4 宣言の既定案（品目に「洋酒」が公式で確認できた時だけ追加）の実行（2026-12-05 朝ルーチン）。
公式（12/5 curl）:
- https://www.otakaraya-shop.jp/50-mitoakatsuka/ → 200。「買取可能商品」に「洋酒」（HTMLコメント外・表示部分）。
  〒311-4141 茨城県水戸市赤塚2丁目2016-90・営業時間 10:00~19:00・定休日 年中無休・「令和8年12/1（火）オープン」・
  「便利な出張買取も承っております」
- https://www.otakaraya.jp/shop/ibaraki/?ajax_load_fc=1 に 50-mitoakatsuka の掲載あり
→ 87→88店（おたからや 10→11店）。title・desc・brand_notes・not_liquor の件数と注記を合わせる。
"""
import json
from pathlib import Path

P = Path(__file__).resolve().parent.parent / "data" / "local-buyers.json"
URL = "https://www.otakaraya-shop.jp/50-mitoakatsuka/"
STORE = {
    "brand": "おたからや",
    "city": "水戸市",
    "name": "50号水戸赤塚店",
    "addr": "茨城県水戸市赤塚2丁目2016-90",
    "url": URL,
    "hours": "10:00〜19:00・年中無休（2026年12月1日開店）",
}

REPL = [
    ("買い取る87店", "買い取る88店"),
    ("買取店87店（買取大吉73店・おたからや10店", "買取店88店（買取大吉73店・おたからや11店"),
    ("があるのは上記10店（2026-10-24確認）。",
     "があるのは上記11店（2026-10-24確認。50号水戸赤塚店は2026-12-05確認）。"),
    ("辺田店・鹿嶋宮中店・スーパーハリガエ土浦店は店舗ページに出張買取の記載あり",
     "辺田店・鹿嶋宮中店・スーパーハリガエ土浦店・50号水戸赤塚店は店舗ページに出張買取の記載あり"),
    ("おたからやの県内店舗のうち上記10店以外は", "おたからやの県内店舗のうち上記11店以外は"),
    ("ただし2026年12月1日オープン予定の50号水戸赤塚店（水戸市赤塚2丁目）は店舗ページの買取品目に「洋酒」があります（開店前のため上の一覧には含めていません）。", ""),
]


def fix(s):
    for a, b in REPL:
        s = s.replace(a, b)
    return s


def main():
    d = json.loads(P.read_text(encoding="utf-8"))
    n = d["ibaraki"]
    before = json.dumps(n, ensure_ascii=False, sort_keys=True)
    st = n["stores"]
    if not any(s["url"] == URL for s in st):
        last = max(i for i, s in enumerate(st) if s["brand"] == "おたからや")
        st.insert(last + 1, STORE)
    n["title"] = fix(n["title"])
    n["desc"] = fix(n["desc"])
    n["not_liquor"] = fix(n["not_liquor"])
    if n.get("checked_label") == "2026-10-24・11-27":
        n["checked_label"] = "2026-10-24・11-27・12-05"
    for bn in n["brand_notes"]:
        bn[1] = fix(bn[1])
    assert len(st) == 88, len(st)
    assert sum(s["brand"] == "買取大吉" for s in st) == 73
    assert sum(s["brand"] == "おたからや" for s in st) == 11
    after_s = json.dumps(n, ensure_ascii=False)
    for bad in ("87店", "10店", "開店前", "オープン予定"):
        assert bad not in after_s, bad
    assert "88店" in n["title"] and "おたからや11店" in n["desc"]
    after = json.dumps(n, ensure_ascii=False, sort_keys=True)
    if before == after:
        print("ibaraki: 変更なし")
        return
    P.write_text(json.dumps(d, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("ibaraki: 更新", len(st), "店")


if __name__ == "__main__":
    main()
