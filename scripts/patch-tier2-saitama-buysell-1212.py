#!/usr/bin/env python3
"""tier2 埼玉リーフの地元業者表「バイセル（埼玉県内12店）」行を公式で照合し、開店予定・出典・確認日を足す。冪等。

12/12 curl（既定 UA）buysell-kaitori.com:
  /area/liquor-saitama/ の「埼玉県の店舗案内」＝13店（うち浦和カルエ店は「12月19日 NEW OPEN」）。
  店舗検索 API /wp-json/bsportal/v1/stores の map_list も埼玉13件（浦和カルエ店の store_open_info＝12/19 NEW OPEN）。
  営業中12店＝さいたま市3（大宮DOM・大宮マルイ・MEGAドン・キホーテ浦和原山）・春日部1・飯能1・鴻巣1・草加1・富士見1・
  志木1・熊谷1・蕨1・蓮田1＝既存行と一致。浦和カルエ店の店舗ページ「店舗OPEN日 2026年12月19日・OPEN前は予約のみ」。
  13店の店舗ページすべて 200 で「酒類の買取に関しては20歳以上のお客様のみ対象」。運営会社（FC）の記載なし。
  FAQ「さいたま市…など埼玉県全域の各市町村にて対応可能です」（出張）。
  → 件数・市別内訳・出張エリアは既存行と一致。開店予定1店・20歳文言・出典・確認日を足す（件数・title は不変）。
「東証上場大手」の表現（判断待ち）はそのまま。12/19 以降は 13店（さいたま市4）へ更新が必要。
"""
import glob

DT = "2026年12月12日確認"
OLD = ("バイセル（埼玉県内12店）",
       "埼玉県内12店（さいたま市3・春日部市1・飯能市1・鴻巣市1・草加市1・富士見市1・志木市1・熊谷市1・蕨市1・蓮田市1）。出張は埼玉県全域",
       "店頭・出張・宅配", "東証上場大手")
NEW = (OLD[0],
       "埼玉県内12店（さいたま市3・春日部市1・飯能市1・鴻巣市1・草加市1・富士見市1・志木市1・熊谷市1・蕨市1・蓮田市1）。"
       "12月19日にさいたま市浦和区（浦和カルエ店）で開店予定。出張は埼玉県全域",
       OLD[2],
       "東証上場大手。各店舗のページに「酒類の買取に関しては20歳以上のお客様のみ対象」と記載があります"
       f"（出典: buysell-kaitori.com の埼玉県のお酒買取ページ・各店舗のページ、{DT}）")


def row(t):
    return f"<tr><td><strong>{t[0]}</strong></td><td>{t[1]}</td><td>{t[2]}</td><td>{t[3]}</td></tr>"


def py(t):
    return "(" + ", ".join(f'"{x}"' for x in t) + ")"


files = sorted(glob.glob("app/tier2/saitama/*/page.tsx"))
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
