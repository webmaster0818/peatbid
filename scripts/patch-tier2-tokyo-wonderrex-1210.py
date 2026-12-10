#!/usr/bin/env python3
"""tier2 東京リーフの地元業者表から「ワンダーレックス」行を外す。冪等。

12/6 判断待ち（A 外す〈推〉／B 書き換えて残す）→ 12/9 宣言 → 回答なしで 12/10 既定案 A を実行。
12/10 curl（既定 UA）wonderrex.jp:
  /shop/tokyo/ ＝都内は浅草ROX・3G店（台東区浅草1-26-5）と竹下通り店（渋谷区神宮前1-20-9）の2店のみ。
  両店の店舗ページ・/sell/takuhai（宅配買取）に「酒」「洋酒」「ウイスキー」の記載なし。
  （全社共通の出張買取・買取品目一覧には「洋酒」「お酒」があるが、都内の対応エリアの記載はない。）
  → 旧行「東京都内多店舗／店頭・宅配／総合リサイクル、洋酒査定対応」は公式と一致しないため外す。
表の件数・N選の表記は東京リーフに無い（表の行だけが変わる）。
"""
import glob

OLD = ("ワンダーレックス", "東京都内多店舗", "店頭・宅配", "総合リサイクル、洋酒査定対応")


def row(t):
    return f"<tr><td><strong>{t[0]}</strong></td><td>{t[1]}</td><td>{t[2]}</td><td>{t[3]}</td></tr>"


files = sorted(glob.glob("app/tier2/tokyo/*/page.tsx"))
n = 0
for f in files:
    s = open(f, encoding="utf-8").read()
    if row(OLD) in s:
        open(f, "w", encoding="utf-8").write(s.replace(row(OLD), ""))
        n += 1
left = sum("ワンダーレックス" in open(f, encoding="utf-8").read() for f in files)

p = "data/prefectures.py"
ps = open(p, encoding="utf-8").read()
pyrow = "\n                                (" + ", ".join(f'"{x}"' for x in OLD) + "),"
m = 0
if pyrow in ps:
    ps = ps.replace(pyrow, "")
    m = 1
    open(p, "w", encoding="utf-8").write(ps)
print(f"app {n}/{len(files)} 行削除・ワンダーレックス残り {left}／prefectures.py {m}")
