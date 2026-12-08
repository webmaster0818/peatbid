#!/usr/bin/env python3
"""tier2 福岡リーフの地元業者表「DEゴザル 福岡」行（出典・確認日なし）を公式で照合して書き換える。冪等。

12/8 curl（既定 UA）osakedegozaru.com:
  /shop 店舗紹介＝福岡県内は本店（福岡市中央区赤坂3丁目4-31 ガーデンコートけやき1F・10時～19時・定休日 年末年始）と
    博多駅前店（福岡市博多区博多駅前3丁目27-18 Remixはかた駅前通り1F・10時～19時・定休日 土曜日・日曜日・祝日・年末年始）。
  /areas/11374 福岡県＝「福岡県は 宅配・出張・店頭買取エリア」。
  /trip「※出張買取は商品や場所によってご利用できない場合もあるため事前のご確認をお願い致します。」
  トップ「全国対応で送料手数料無料・運送保険付きの宅配買取、一部地域で出張買取」。キャンペーンは
    「全銘柄3％アップ買取キャンペーン！ウイスキー、シャンパン、ワイン、日本酒、焼酎など全て対象！2026.11.29～」＝ウイスキー特化ではない。
  /company 会社名 ゴザルジャパン株式会社。
  → 旧行「福岡県内／出張・宅配／ウイスキー特化キャンペーン」は店頭（県内2店）が抜けており、特徴も公式と食い違うため書き換え。
OKURA 福岡中洲店は wb-ookura.com が 403＝取得不可（回避せず・行は変えない）。
"""
import glob

DT = "2026年12月8日確認"
OLD = ("DEゴザル 福岡", "福岡県内", "出張・宅配", "ウイスキー特化キャンペーン")
NEW = ("DEゴザル（お酒買取専門店）",
       "福岡市中央区赤坂3丁目4-31 ガーデンコートけやき1F（本店）・福岡市博多区博多駅前3丁目27-18 Remixはかた駅前通り1F（博多駅前店）",
       "店頭・出張・宅配",
       "ゴザルジャパン株式会社が運営するお酒買取専門店。公式の福岡県ページに「福岡県は 宅配・出張・店頭買取エリア」と記載。"
       "営業時間は両店とも10時～19時、定休日は本店が年末年始、博多駅前店が土曜日・日曜日・祝日・年末年始。"
       "出張買取は商品や場所によって利用できない場合があります"
       f"（出典: osakedegozaru.com の店舗紹介・福岡県・出張買取・会社概要のページ、{DT}）")


def row(t):
    return f"<tr><td><strong>{t[0]}</strong></td><td>{t[1]}</td><td>{t[2]}</td><td>{t[3]}</td></tr>"


def py(t):
    return "(" + ", ".join(f'"{x}"' for x in t) + ")"


files = sorted(glob.glob("app/tier2/fukuoka/*/page.tsx"))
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
print(f"DEゴザル: app {n}/{len(files)} 置換・新行 {have}・旧行残り {left}／prefectures.py {m}")
