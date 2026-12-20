#!/usr/bin/env python3
"""tier2 埼玉の「バイセル（埼玉県内12店）」を 12/20 の公式で13店に更新する（浦和カルエ店 12/19 開店）。冪等。

12/20 curl（既定 UA）buysell-kaitori.com:
  /area/liquor-saitama/ の「埼玉県の店舗案内」＝13店（浦和カルエ店「12月19日 NEW OPEN」）。
  店舗検索 API /wp-json/bsportal/v1/stores の map_list も埼玉13件で一致（さいたま市4・春日部・飯能・鴻巣・草加・富士見・志木・熊谷・蕨・蓮田 各1）。
  /store/urawa-cule/ ＝店舗OPEN日 2026年12月19日（さいたま市浦和区高砂1丁目10−1 浦和カルエ 1階・10:00~19:00）。
    12/12 にあった「OPEN前は予約のみ」の表示は消え、「酒類の買取に関しては20歳以上のお客様のみ対象」あり（他12店も同文を再確認・13店とも 200）。
  FAQ・本文「さいたま市をはじめ、川越市や川口市など埼玉県全域」（出張）は 12/12 と同じ。
「東証上場大手」は判断待ち＝据え置き。
対象: app/tier2/saitama/*/page.tsx（51リーフ）・data/prefectures.py・県ハブ app/tier2/saitama/page.tsx と scripts/gen-tier2-area.py の早見表の行。
"""
import glob

OLD = ("バイセル（埼玉県内12店）",
       "埼玉県内12店（さいたま市3・春日部市1・飯能市1・鴻巣市1・草加市1・富士見市1・志木市1・熊谷市1・蕨市1・蓮田市1）。"
       "12月19日にさいたま市浦和区（浦和カルエ店）で開店予定。出張は埼玉県全域",
       "店頭・出張・宅配",
       "東証上場大手。各店舗のページに「酒類の買取に関しては20歳以上のお客様のみ対象」と記載があります"
       "（出典: buysell-kaitori.com の埼玉県のお酒買取ページ・各店舗のページ、2026年12月12日確認）")
NEW = ("バイセル（埼玉県内13店）",
       "埼玉県内13店（さいたま市4・春日部市1・飯能市1・鴻巣市1・草加市1・富士見市1・志木市1・熊谷市1・蕨市1・蓮田市1）。"
       "さいたま市浦和区の浦和カルエ店は2026年12月19日開店。出張は埼玉県全域",
       OLD[2],
       "東証上場大手。各店舗のページに「酒類の買取に関しては20歳以上のお客様のみ対象」と記載があります"
       "（出典: buysell-kaitori.com の埼玉県のお酒買取ページ・各店舗のページ、2026年12月20日確認）")

# 県ハブの早見表（11/20 確認の表）。行の中に確認日を書く
H_OLD = ("バイセル（店頭12店）",
         "店舗検索で埼玉県内12店（さいたま市3・春日部市・草加市・蓮田市・飯能市・熊谷市・鴻巣市・志木市・富士見市・蕨市 各1）。"
         "県のお酒買取ページの店舗案内に掲載し、各店舗ページに「酒類の買取に関しては20歳以上のお客様のみ対象」")
H_NEW = ("バイセル（店頭13店）",
         "店舗検索で埼玉県内13店（さいたま市4・春日部市・草加市・蓮田市・飯能市・熊谷市・鴻巣市・志木市・富士見市・蕨市 各1）。"
         "県のお酒買取ページの店舗案内に掲載し、各店舗ページに「酒類の買取に関しては20歳以上のお客様のみ対象」"
         "（浦和カルエ店は2026年12月19日開店。2026年12月20日確認）")


def row(t):
    return f"<tr><td><strong>{t[0]}</strong></td><td>{t[1]}</td><td>{t[2]}</td><td>{t[3]}</td></tr>"


def py(t):
    return "(" + ", ".join(f'"{x}"' for x in t) + ")"


def hub_tsx(t):
    return (f'<th scope="row" className="px-3 py-2 text-left font-medium">{t[0]}</th>'
            f'<td className="px-3 py-2">{t[1]}</td>')


def hub_py(t):
    return f'("{t[0]}", "{t[1]}", '


def sub(path, a, b):
    s = open(path, encoding="utf-8").read()
    if a in s:
        assert s.count(a) == 1, path
        open(path, "w", encoding="utf-8").write(s.replace(a, b))
        return 1
    return 0


files = sorted(glob.glob("app/tier2/saitama/*/page.tsx"))
n = sum(sub(f, row(OLD), row(NEW)) for f in files)
m = sub("data/prefectures.py", py(OLD), py(NEW))
h = sub("app/tier2/saitama/page.tsx", hub_tsx(H_OLD), hub_tsx(H_NEW))
g = sub("scripts/gen-tier2-area.py", hub_py(H_OLD), hub_py(H_NEW))
left = sum(row(OLD) in open(f, encoding="utf-8").read() for f in files)
have = sum(row(NEW) in open(f, encoding="utf-8").read() for f in files)
print(f"app {n}/{len(files)} 置換・新行 {have}・旧行残り {left}／prefectures.py {m}／hub {h}／gen-tier2-area {g}")
