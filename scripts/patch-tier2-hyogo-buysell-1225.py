#!/usr/bin/env python3
"""tier2 兵庫リーフの地元業者表「バイセル（兵庫県内9店）」行を 12/25 の公式で更新する（9→10店）。冪等。

12/25 curl（既定 UA）buysell-kaitori.com:
  /store/aeonmall-himejiotsu/ ＝店舗OPEN日 2026年12月25日（姫路市大津区大津町2-5 イオンモール姫路大津 1F・10:00~21:00・
    年末年始は休まず営業）。「OPEN前は予約のみ」の表示は消え「ご予約不要で好きな時に行けます」。
  /area/liquor-hyogo/ の店舗案内と店舗検索 API map_list は兵庫10件で一致。
  10店すべてのページに「酒類の買取に関しては20歳以上のお客様のみ対象」。出張は兵庫県全域のまま。
  /store/izumiyasc-obayashi/ の定休日は「2026年12月21日～2027年01月04日」のまま。
"""
import glob

OLD = ("バイセル（兵庫県内9店）",
       "兵庫県内9店（神戸市5・明石市1・尼崎市1・川西市1・宝塚市1）。宝塚市のイズミヤショッピングセンター小林店は2026年12月19日開店・12月21日〜2027年1月4日は休業。"
       "12月25日に姫路市（イオンモール姫路大津店）で開店予定。出張は兵庫県全域",
       "店頭・出張・宅配",
       "東証上場大手。各店舗のページに「酒類の買取に関しては20歳以上のお客様のみ対象」と記載があります"
       "（出典: buysell-kaitori.com の兵庫県のお酒買取ページ・各店舗のページ、2026年12月19日確認）")
NEW = ("バイセル（兵庫県内10店）",
       "兵庫県内10店（神戸市5・明石市1・尼崎市1・川西市1・宝塚市1・姫路市1）。姫路市のイオンモール姫路大津店は2026年12月25日開店。"
       "宝塚市のイズミヤショッピングセンター小林店は2026年12月21日〜2027年1月4日は休業。出張は兵庫県全域",
       "店頭・出張・宅配",
       OLD[3].replace("2026年12月19日確認", "2026年12月25日確認"))


def row(t):
    return f"<tr><td><strong>{t[0]}</strong></td><td>{t[1]}</td><td>{t[2]}</td><td>{t[3]}</td></tr>"


def py(t):
    return "(" + ", ".join(f'"{x}"' for x in t) + ")"


files = sorted(glob.glob("app/tier2/hyogo/*/page.tsx"))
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
