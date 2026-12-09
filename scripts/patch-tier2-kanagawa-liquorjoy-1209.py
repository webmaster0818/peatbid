#!/usr/bin/env python3
"""tier2 神奈川リーフの地元業者表「LIQUORJOY（リカージョイ）」行（出典・確認日なし）を公式で照合して書き換える。冪等。

12/9 curl（既定 UA）liquorjoy.com（liquorjoy.jp は名前解決できず＝公式ドメインは liquorjoy.com）:
  /yokohama/ 横浜元町店＝〒231-0861 神奈川県横浜市中区元町1丁目38-2 LENOIR横浜元町3F・営業時間 10:00～18:30・
    定休日 日・祝日・サービス「店頭買取・宅配買取・出張買取・お酒の販売」。
  /business/ 出張買取「地域と仮査定金額により出張買取を承ります（横浜市内：20万円以上 / その他：エリアと金額により要相談）」。
  /delivery/ 「宅配買取エリアは47都道府県すべてに対応！」。
  /company/ 商号 株式会社ＬＪ（LJ Co.,Ltd）。
  /brand-list/brand-macallan/ 「ザ マッカラン25年 700ml 43度 2019 Release 買取」買取参考価格 200,000円、
  /brand-list/brand-hibiki/ 「サントリーウイスキー 響 30年 買取」買取参考価格 540,000円。
  → 旧行「神奈川県横浜市／横浜のお酒買取専門店。マッカラン25年・響30年など高額品実績豊富」は所在地が粗く、
    出張の条件・営業時間がなく「実績豊富」が公式の表現でないため、公式の内容に書き換え。方式（店頭・出張・宅配）は一致。
"""
import glob

DT = "2026年12月9日確認"
OLD = ("LIQUORJOY（リカージョイ）", "神奈川県横浜市", "店頭・出張・宅配", "横浜のお酒買取専門店。マッカラン25年・響30年など高額品実績豊富")
NEW = ("LIQUORJOY（リカージョイ）",
       "横浜市中区元町1丁目38-2 LENOIR横浜元町3F（横浜元町店）",
       "店頭・出張・宅配",
       "株式会社LJが運営するお酒買取専門店。営業時間は10:00～18:30、定休日は日曜日・祝日です。"
       "出張買取は地域と仮査定金額により受け付けており、横浜市内は20万円以上、その他の地域はエリアと金額により要相談です。"
       "宅配買取は47都道府県に対応しています。"
       "公式の買取実績にザ・マッカラン25年（買取参考価格200,000円）・響30年（同540,000円）の掲載があります"
       f"（出典: liquorjoy.com の横浜元町店・出張買取・宅配買取・会社概要・ブランド別買取のページ、{DT}）")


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
    open(p, "w", encoding="utf-8").write(ps.replace(py(OLD), py(NEW)))
    m = 1
left = sum(row(OLD) in open(f, encoding="utf-8").read() for f in files)
have = sum(row(NEW) in open(f, encoding="utf-8").read() for f in files)
print(f"LIQUORJOY 神奈川: app {n}/{len(files)} 置換・新行 {have}・旧行残り {left}／prefectures.py {m}")
