#!/usr/bin/env python3
"""tier2 兵庫リーフの地元業者表「バイセル（兵庫県内7店）」行を 12/19 の公式で更新する（7→9店）。冪等。

12/19 curl（既定 UA）buysell-kaitori.com:
  /area/liquor-hyogo/ の「兵庫県の店舗案内」＝10店（12/10 の9店＋イオンモール姫路大津店「12月25日 NEW OPEN」）。
  店舗検索 API /wp-json/bsportal/v1/stores の map_list も兵庫10件で一致。
  /store/lasora-kawanishi/ ＝店舗OPEN日 2026年12月18日（川西市栄町11-1 ラソラ川西4階・10:00～19:00）
  /store/izumiyasc-obayashi/ ＝店舗OPEN日 2026年12月19日（宝塚市小林5-5-47 イズミヤショッピングセンター小林 1F・10:00~19:00・
    定休日「2026年12月21日～2027年01月04日」）
  両店とも「OPEN前は予約のみ」の表示は消え、「酒類の買取に関しては20歳以上のお客様のみ対象」あり（営業中の他7店も同文を再確認）。
  /store/aeonmall-himejiotsu/ ＝店舗OPEN日 2026年12月25日・「OPEN前は予約のみ承っております」＝件数に入れず開店予定の1文。
  FAQ「…宝塚市など兵庫県全域の各市町村にて対応可能」（出張）は 12/10 と同じ。
「東証上場大手」は判断待ち＝据え置き。
"""
import glob

OLD = ("バイセル（兵庫県内7店）",
       "兵庫県内7店（神戸市5・明石市1・尼崎市1）。12月18日に川西市（ラソラ川西店）、12月19日に宝塚市（イズミヤショッピングセンター小林店）で開店予定。出張は兵庫県全域",
       "店頭・出張・宅配",
       "東証上場大手。各店舗のページに「酒類の買取に関しては20歳以上のお客様のみ対象」と記載があります"
       "（出典: buysell-kaitori.com の兵庫県のお酒買取ページ・各店舗のページ、2026年12月10日確認）")
NEW = ("バイセル（兵庫県内9店）",
       "兵庫県内9店（神戸市5・明石市1・尼崎市1・川西市1・宝塚市1）。宝塚市のイズミヤショッピングセンター小林店は2026年12月19日開店・12月21日〜2027年1月4日は休業。"
       "12月25日に姫路市（イオンモール姫路大津店）で開店予定。出張は兵庫県全域",
       "店頭・出張・宅配",
       "東証上場大手。各店舗のページに「酒類の買取に関しては20歳以上のお客様のみ対象」と記載があります"
       "（出典: buysell-kaitori.com の兵庫県のお酒買取ページ・各店舗のページ、2026年12月19日確認）")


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
