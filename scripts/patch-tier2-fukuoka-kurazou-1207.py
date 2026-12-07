#!/usr/bin/env python3
"""tier2 福岡リーフの地元業者表「蔵zou（くらぞう）」行（出典・確認日なし）を公式で照合して書き換える。冪等。

12/7 curl（既定 UA）kura-zou.com:
  /shop/ 店舗案内＝「蔵zouリサイクル 行橋店」1店のみ（福岡県行橋市行事4-3-3・10:00〜20:00・年中無休〔年末年始除く〕）。
  /news/20782/ 2025.05.31「5月末にて蔵zou福岡店を閉店…今後は、行橋店のみとなります」。
  /syuccho/・/takuhai/・/tentou/＝出張・宅配・店頭の3方式（出張・宅配は「離島や一部地域ではご利用できない場合」）。
  /kaitori/liquor/ お酒買取価格一覧に「響30年【ウイスキー】500,000円〜」。/company/ 運営 株式会社エヴァル（行橋市）。
  → 旧行の「福岡県内・博多・北九州・久留米・行橋／出張・店頭」は公式と食い違う（店舗は行橋のみ・宅配あり）ため書き換え。
OKURA 福岡中洲店は wb-ookura.com が 12/7 も 403＝取得不可（回避せず・行は変えない）。
"""
import glob

DT = "2026年12月7日確認"
OLD = ("蔵zou（くらぞう）", "福岡県内・博多・北九州・久留米・行橋", "出張・店頭", "響30年 50万円〜の高額査定実績")
NEW = ("蔵zou（くらぞう）", "福岡県行橋市行事4-3-3（行橋店）。福岡店は2025年5月末に閉店し、店舗は行橋店のみ", "店頭・出張・宅配",
       "株式会社エヴァルが運営する総合買取店。お酒の買取価格一覧に響30年 500,000円〜と記載。営業時間 10:00〜20:00・年中無休（年末年始除く）。"
       "出張・宅配は離島や一部地域では利用できない場合があります"
       f"（出典: kura-zou.com の店舗案内・お知らせ・お酒買取・買取方法のページ、{DT}）")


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
print(f"蔵zou: app {n}/{len(files)} 置換・新行 {have}・旧行残り {left}／prefectures.py {m}")
