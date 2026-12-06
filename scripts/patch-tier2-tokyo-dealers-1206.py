#!/usr/bin/env python3
"""tier2 東京リーフの地元業者表（出典・確認日のなかった3行）のうち、公式で確認できた2行を書き換える。冪等。

12/6 curl（既定 UA）:
  ライフバケーション lv-liquor.com: /store.html・/company.html（店舗案内）＝銀座店 東京都中央区銀座5-9-5 田創館ビル1F、
    世田谷店 世田谷区上野毛2-7-17、千代田店 千代田区神田北乗物町2。トップ「ブランデー・ウイスキー・ワイン・シャンパン・焼酎・
    日本酒…お酒の買取は1本から対応可能」。/delivery/「郵送・宅配買取＜全国対応＞」。/businesstrip.html「神奈川・横浜エリア・
    東京都・関東エリアや静岡県全域などを中心に出張買取」。運営 株式会社ライフバケーション。
  レッドバッカス red-bacchus.com: トップ「千葉県（松戸）・京都（四条）・岡山（玉野）来店買い取り・関東エリアの出張買い取り」・
    宅配キット。/visit-purchse.html「東京・神奈川県・埼玉県・千葉県の16号線内側エリア及び岡山県南部エリア」・東京都 23区＋
    23区外17市。/corp.html 有限会社 橋本酒販（岡山県玉野市）。
  → 旧行の「東京都内／店頭・出張」は公式と食い違う（都内に店舗なし・宅配あり）ため書き換え。
  ワンダーレックスは都内2店（浅草ROX・3G店・竹下通り店）がブランド品中心で洋酒の記載なし・宅配買取品目にお酒なし
  ＝東京のお酒買取として確認できないため、この行は変えずに判断待ち（A 外す／B）として報告。
"""
import glob

DT = "2026年12月6日確認"
JOBS = [
    (
        ("ライフバケーション", "東京都中央区銀座", "出張・宅配・店頭", "ウイスキー・ブランデー専門査定。実績豊富"),
        ("ライフバケーション", "東京都中央区銀座5-9-5（銀座店）。都内は世田谷店・千代田店もあります", "出張・宅配・店頭",
         "株式会社ライフバケーションが運営するお酒買取専門店。ブランデー・ウイスキー・ワイン・シャンパン・焼酎・日本酒などを1本から買い取ります。"
         "宅配・郵送買取は全国対応、出張買取は東京都を含む関東エリアなどが中心です"
         f"（出典: lv-liquor.com の店舗案内・宅配買取・出張買取のページ、{DT}）"),
    ),
    (
        ("レッドバッカス", "東京都内", "店頭・出張", "ウイスキー・お酒専門の高価買取"),
        ("レッドバッカス", "東京都内に店舗なし（店頭買取は岡山県玉野市・千葉県松戸市・京都府四条通り）。出張は東京23区と八王子市・町田市など多摩地域の17市", "出張・宅配",
         "有限会社橋本酒販（岡山県玉野市）が運営するお酒買取専門店。宅配キットによる宅配買取と、東京・神奈川・埼玉・千葉の16号線内側エリアなどへの出張買取に対応しています"
         f"（出典: red-bacchus.com のトップ・出張買取・運営会社のページ、{DT}）"),
    ),
]


def row(t):
    return f"<tr><td><strong>{t[0]}</strong></td><td>{t[1]}</td><td>{t[2]}</td><td>{t[3]}</td></tr>"


def py(t):
    return "(" + ", ".join(f'"{x}"' for x in t) + ")"


files = sorted(glob.glob("app/tier2/tokyo/*/page.tsx"))
p = "data/prefectures.py"
ps = open(p, encoding="utf-8").read()
for old, new in JOBS:
    n = 0
    for f in files:
        s = open(f, encoding="utf-8").read()
        if row(old) in s:
            open(f, "w", encoding="utf-8").write(s.replace(row(old), row(new)))
            n += 1
    m = 0
    if py(old) in ps:
        ps = ps.replace(py(old), py(new))
        m = 1
    left = sum(row(old) in open(f, encoding="utf-8").read() for f in files)
    have = sum(row(new) in open(f, encoding="utf-8").read() for f in files)
    print(f"{old[0]}: app {n}/{len(files)} 置換・新行 {have}・旧行残り {left}／prefectures.py {m}")
open(p, "w", encoding="utf-8").write(ps)
