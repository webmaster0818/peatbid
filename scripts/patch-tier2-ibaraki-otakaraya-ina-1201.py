#!/usr/bin/env python3
"""茨城県ハブ（local-buyers.json ibaraki）から おたからや いな店 を外す（冪等）。

11/30 宣言（1576753680940802201）・回答なしの既定案の実行（2026-12-01 朝ルーチン）。
公式（12/1 curl・既定 UA）:
- https://www.otakaraya-shop.jp/i-na/ → 404（11/26・11/27 に続き3回目）
- /shop/ibaraki/?ajax_load_fc=1（加盟店37件）・/shop/ibaraki/tsukubamirai_shi/ に「いな」「谷井田」0件
→ 88→87店（おたからや 11→10店）。title・desc・brand_notes・not_liquor の件数を合わせる。
買取大吉 取手白山店・やまや千波店（店舗別の品目一覧に「お酒」なし）は掲載していない（このスクリプトでも足さない）。
"""
import json
from pathlib import Path

P = Path(__file__).resolve().parent.parent / "data" / "local-buyers.json"
INA_URL = "https://www.otakaraya-shop.jp/i-na/"

REPL = [
    ("買い取る88店", "買い取る87店"),
    ("買取店88店（買取大吉73店・おたからや11店", "買取店87店（買取大吉73店・おたからや10店"),
    ("があるのは上記11店（2026-10-24確認）。辺田店・いな店・鹿嶋宮中店",
     "があるのは上記10店（2026-10-24確認）。いな店（つくばみらい市）は公式の店舗ページが表示されず（404）、県内の店舗一覧にも掲載がないため、当サイトでの掲載を終了しました（2026-12-01確認）。辺田店・鹿嶋宮中店"),
    ("おたからやの県内店舗のうち上記11店以外は", "おたからやの県内店舗のうち上記10店以外は"),
]


def fix(s):
    for a, b in REPL:
        s = s.replace(a, b)
    return s


def main():
    d = json.loads(P.read_text(encoding="utf-8"))
    n = d["ibaraki"]
    before = json.dumps(n, ensure_ascii=False, sort_keys=True)
    n["stores"] = [s for s in n["stores"] if s["url"] != INA_URL]
    n["title"] = fix(n["title"])
    n["desc"] = fix(n["desc"])
    n["not_liquor"] = fix(n["not_liquor"])
    for bn in n["brand_notes"]:
        bn[1] = fix(bn[1])
    st = n["stores"]
    assert len(st) == 87, len(st)
    assert sum(s["brand"] == "買取大吉" for s in st) == 73
    assert sum(s["brand"] == "おたからや" for s in st) == 10
    after_s = json.dumps(n, ensure_ascii=False)
    for bad in ("88店", "11店", "いな店・", "取手白山", "やまや千波"):
        assert bad not in after_s, bad
    assert "87店" in n["title"] and "おたからや10店" in n["desc"]
    after = json.dumps(n, ensure_ascii=False, sort_keys=True)
    if before == after:
        print("ibaraki: 変更なし")
        return
    P.write_text(json.dumps(d, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("ibaraki: 更新", len(st), "店")


if __name__ == "__main__":
    main()
