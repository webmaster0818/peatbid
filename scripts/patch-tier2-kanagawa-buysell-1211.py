#!/usr/bin/env python3
"""tier2 神奈川リーフの地元業者表「バイセル（神奈川県内32店）」行を公式で照合し、出典・確認日を足す。冪等。

12/11 curl（既定 UA）buysell-kaitori.com:
  /area/liquor-kanagawa/ の「神奈川県の店舗案内」＝32店（横浜市18・川崎市4・茅ヶ崎市2・藤沢市2・相模原市2・伊勢原市2・
  座間市1・海老名市1。井土ヶ谷駅前・トツカーナモール・海老名マルイの3店は運営 株式会社ONE）。開店予定の表示なし。
  店舗検索 API /wp-json/bsportal/v1/stores の map_list も神奈川32件・市別内訳が一致。32店の店舗ページすべて 200 で
  「酒類の買取に関しては20歳以上のお客様のみ対象」。JSON-LD にだけ残る donki-mizonokuchi は 404（11/20 と同じ・表示の店舗案内に無い）。
  FAQ「横浜市…藤沢市など神奈川県全域の各市町村にて対応可能です」（出張）。
  → 件数・市別内訳・出張エリアは既存行と一致。出典・確認日を足す（件数・title は不変）。
「東証上場の大手」の表現（判断待ち）はそのまま。
"""
import glob

DT = "2026年12月11日確認"
OLD = ("バイセル（神奈川県内32店）",
       "神奈川県内32店（横浜市18・川崎市4・茅ヶ崎市2・藤沢市2・相模原市2・伊勢原市2・座間市1・海老名市1）。出張は神奈川県全域",
       "店頭・出張・宅配", "東証上場の大手")
NEW = (OLD[0], OLD[1], OLD[2],
       "東証上場の大手。各店舗のページに「酒類の買取に関しては20歳以上のお客様のみ対象」と記載があります"
       f"（出典: buysell-kaitori.com の神奈川県のお酒買取ページ・各店舗のページ、{DT}）")


def row(t):
    return f"<tr><td><strong>{t[0]}</strong></td><td>{t[1]}</td><td>{t[2]}</td><td>{t[3]}</td></tr>"


def py(t):
    return "(" + ", ".join(f'"{x}"' for x in t) + ")"


files = sorted(glob.glob("app/tier2/kanagawa/*/page.tsx"))
n = 0
for f in files:
    s = open(f, encoding="utf-8").read()
    if row(OLD) in s:
        open(f, "w", encoding="utf-8").write(s.replace(row(OLD), row(NEW)))
        n += 1
p = "data/prefectures.py"
ps = open(p, encoding="utf-8").read()
m = 0
if py(OLD) in ps:
    ps = ps.replace(py(OLD), py(NEW))
    m = 1
    open(p, "w", encoding="utf-8").write(ps)
left = sum(row(OLD) in open(f, encoding="utf-8").read() for f in files)
have = sum(row(NEW) in open(f, encoding="utf-8").read() for f in files)
print(f"app {n}/{len(files)} 置換・新行 {have}・旧行残り {left}／prefectures.py {m}")
