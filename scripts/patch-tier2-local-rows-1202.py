#!/usr/bin/env python3
"""tier2 リーフの地元業者表：公式で確認できない業者行を外す／バイセル福島行に開店済み2店を反映（2026-12-02）。冪等。

外す行（12/2 WebSearch で公式サイト・店舗情報が見つからない。店名検索でヒットするのは別業者のみ）:
  青森「買取大臣 青森」（ヒットは買取大吉）／岩手「オールリサイクル盛岡」／
  秋田「リサイクルプラザ秋田」（同名で出るのは秋田市 総合環境センター内の市の施設＝買取業者ではない）／
  山形「買取専門店 山形」（固有名ではない）／茨城「セルテンドー水戸」／千葉「セルクル柏」／
  埼玉「ルーディヤ 川口」・東京「ルーディヤ」・神奈川「ルーディヤ 川崎」（「ルーディヤ」で買取業者が見つからない）
  → 11/2 リサイクルマート（公式に無い県は削除）と同じ扱い。

バイセル福島（buysell-kaitori.com 12/2 curl）:
  店舗検索 API /wp-json/bsportal/v1/stores map_list 208店のうち福島県2店（11/27 NEW OPEN＝開店済み）。
  /store/fukushima-hirai/・/store/aeon-date/ に「酒類の買取に関しては20歳以上のお客様のみ対象」・運営会社 株式会社BuySell Technologies。
  /area/liquor-fukushima/ の「福島県の店舗案内」に2店・「福島県全域にお住まいのお客様」。
  → 11/17 スクリプトと同じ形（3店以下は店名・住所）。特徴欄「東証上場大手」は A/B 待ちで据え置き。
"""
import glob
import re

REMOVE = {
    "aomori": ("買取大臣 青森", "青森県全域", "宅配", "東北の地域密着"),
    "iwate": ("オールリサイクル盛岡", "岩手県盛岡市", "店頭・出張", "地元密着"),
    "akita": ("リサイクルプラザ秋田", "秋田県秋田市", "店頭・出張", "地元総合リサイクル"),
    "yamagata": ("買取専門店 山形", "山形県山形市", "店頭", "地元密着"),
    "ibaraki": ("セルテンドー水戸", "茨城県水戸市", "店頭", "地元密着"),
    "saitama": ("ルーディヤ 川口", "埼玉県川口市", "店頭", "東京圏4店舗展開"),
    "chiba": ("セルクル柏", "千葉県柏市", "店頭", "地元密着・柏駅近"),
    "tokyo": ("ルーディヤ", "池袋・秋葉原・赤羽・川崎", "店頭・郵送", "東京4店舗展開、ウイスキー店頭買取に強い"),
    "kanagawa": ("ルーディヤ 川崎", "神奈川県川崎市", "店頭・郵送", "京浜エリアで店頭買取対応"),
}
REPLACE = {
    "fukushima": (
        ("バイセル 福島", "福島県全域", "出張・宅配", "東証上場大手"),
        ("バイセル ふくしまひらいビル店・イオンモール伊達店",
         "福島市本町2-1 ふくしまひらいビル2F／伊達市堂ノ内地区土地区画整理事業地内 イオンモール伊達2F（2店とも2026年11月27日開店）。出張は福島県全域",
         "店頭・出張・宅配", "東証上場大手"),
    ),
}


def row(t):
    return f"<tr><td><strong>{t[0]}</strong></td><td>{t[1]}</td><td>{t[2]}</td><td>{t[3]}</td></tr>"


def py(t):
    return "(" + ", ".join(f'"{x}"' for x in t) + ")"


p = "data/prefectures.py"
ps = open(p, encoding="utf-8").read()
total = 0
jobs = [(s, o, None) for s, o in REMOVE.items()] + [(s, o, n) for s, (o, n) in REPLACE.items()]
for slug, old, new in jobs:
    files = sorted(glob.glob(f"app/tier2/{slug}/*/page.tsx"))
    n = 0
    for f in files:
        s = open(f, encoding="utf-8").read()
        if row(old) in s:
            s2 = s.replace(row(old), row(new) if new else "")
            open(f, "w", encoding="utf-8").write(s2)
            n += 1
    m = 0
    if new:
        if py(old) in ps:
            ps = ps.replace(py(old), py(new))
            m = 1
    else:
        # 直前の「,<空白/改行>」ごと消す（リストの最後の要素でも中間でも括弧が壊れないように）
        rx = re.compile(r",\s*" + re.escape(py(old)))
        ps, m = rx.subn("", ps, count=1)
    left = sum(row(old) in open(f, encoding="utf-8").read() for f in files)
    total += n
    print(f"{slug}: app {n}/{len(files)} / prefectures.py {m} / 残り {left}")
open(p, "w", encoding="utf-8").write(ps)
print("total", total)
