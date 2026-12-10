#!/usr/bin/env python3
"""tier2 兵庫リーフの地元業者表「バイセル（兵庫県内7店）」行を公式で照合し、出典・確認日と開店予定を足す。冪等。

12/10 curl（既定 UA）buysell-kaitori.com:
  /area/liquor-hyogo/ の「兵庫県の店舗案内」＝営業中7店（神戸三宮・神戸元町駅東口・ビバタウン板宿〔運営 株式会社ONE〕・
  プレンティ西神中央・三宮神戸マルイ＝神戸市5／プリコ西明石＝明石市1／ソコラ塚口クロス＝尼崎市1）＋
  ラソラ川西店（川西市栄町11-1）「12月18日 NEW OPEN」・イズミヤショッピングセンター小林店（宝塚市小林5-5-47）「12月19日 NEW OPEN」。
  店舗検索 API /wp-json/bsportal/v1/stores の map_list も兵庫9件で一致。9店の店舗ページすべてに
  「酒類の買取に関しては20歳以上のお客様のみ対象」。FAQ「…宝塚市など兵庫県全域の各市町村にて対応可能」（出張）。
  → 件数・市別内訳・出張エリアは既存行と一致。開店予定2店と出典・確認日を足す（件数は営業中の7店のまま）。
兵庫「LIQUORJOY 神戸」行は判断待ち＝触らない。
"""
import glob

DT = "2026年12月10日確認"
OLD = ("バイセル（兵庫県内7店）", "兵庫県内7店（神戸市5・明石市1・尼崎市1）。出張は兵庫県全域", "店頭・出張・宅配", "東証上場大手")
NEW = ("バイセル（兵庫県内7店）",
       "兵庫県内7店（神戸市5・明石市1・尼崎市1）。12月18日に川西市（ラソラ川西店）、12月19日に宝塚市（イズミヤショッピングセンター小林店）で開店予定。出張は兵庫県全域",
       "店頭・出張・宅配",
       "東証上場大手。各店舗のページに「酒類の買取に関しては20歳以上のお客様のみ対象」と記載があります"
       f"（出典: buysell-kaitori.com の兵庫県のお酒買取ページ・各店舗のページ、{DT}）")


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
