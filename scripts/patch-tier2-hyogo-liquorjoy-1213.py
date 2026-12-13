#!/usr/bin/env python3
"""tier2 兵庫リーフの地元業者表から「LIQUORJOY 神戸」行を外す。冪等。

12/9 判断待ち（A 外す〈推〉／B 宅配の全国業者として書き換え）→ 12/12 宣言 → 回答なしで 12/13 既定案 A を実行。
12/13 curl（既定 UA）liquorjoy.com: トップ・/business/・/company/・/purchase-area/hyogo/
  SHOP LIST ＝ 横浜元町店（横浜市中区元町）・東京上野店（台東区下谷）・渋谷店（渋谷区東）の3店のみ。神戸店なし。
  /purchase-area/hyogo/ は宅配等の対応エリア案内（「神戸」は地域一覧・酒造の説明のみ）。
  → 旧行「兵庫県神戸市／店頭・出張／ウイスキー専門査定」は公式と一致しないため外す。
兵庫リーフ・県ハブに地元業者の件数・N選の表記はない（表の行だけが変わる）。
"""
import glob

OLD = ("LIQUORJOY 神戸", "兵庫県神戸市", "店頭・出張", "ウイスキー専門査定")


def row(t):
    return f"<tr><td><strong>{t[0]}</strong></td><td>{t[1]}</td><td>{t[2]}</td><td>{t[3]}</td></tr>"


files = sorted(glob.glob("app/tier2/hyogo/*/page.tsx"))
n = 0
for f in files:
    s = open(f, encoding="utf-8").read()
    if row(OLD) in s:
        open(f, "w", encoding="utf-8").write(s.replace(row(OLD), ""))
        n += 1
left = sum("LIQUORJOY" in open(f, encoding="utf-8").read() for f in files)

p = "data/prefectures.py"
ps = open(p, encoding="utf-8").read()
old_py = '"local_dealers": [(' + ", ".join(f'"{x}"' for x in OLD) + "),\n                                ("
new_py = '"local_dealers": [('
m = 0
if old_py in ps:
    ps = ps.replace(old_py, new_py)
    m = 1
    open(p, "w", encoding="utf-8").write(ps)
print(f"app {n}/{len(files)} 行削除・LIQUORJOY 残り {left}／prefectures.py {m}")
