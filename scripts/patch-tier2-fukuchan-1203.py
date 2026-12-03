#!/usr/bin/env python3
"""tier2 リーフの地元業者表 福ちゃん行（愛知・宮城・佐賀）を公式（2026-12-03 確認）に合わせる。冪等。

fuku-chan.jp トップ・/liquor/・/site-info/company.php を 12/3 curl:
  /liquor/「買取方法は3種類」（出張・宅配・店舗）。「福ちゃん店舗一覧」11店・会社概要の事業所14拠点は 11/30 と同じ。
  店舗モーダル: 名古屋 高針店 10:00〜18:00 完全予約制（不定休）・名東区牧の原1-907／緑滝ノ水店 10:00〜18:00
  年中無休（年末年始除く）・緑区万場山1丁目2207＝既存行と一致。
  fuku-chan.info/liquor/area/{aichi,miyagi,saga}/ は3県とも「◯◯県全域がお酒買取対象エリアです」
  → 旧行の「（出張の）対応エリアの記載なし」は公式と食い違うので削除（出張エリア文言は A/B 待ちのため書かない＝11/16 の形）。
  宮城の旧「会社概要に記載の事業所（仙台センター）では買取を行っていません」は、会社概要の該当注記が HTML コメント内
  （非表示）のため神奈川 11/16 と同じ形に。
"""
import glob

D = "株式会社REGATEが運営する買取専門店。"
M3 = "お酒の買取ページに出張・宅配・店舗の3方式を記載"
DT = "（2026年12月3日確認）"

JOBS = {
    "aichi": (
        ("福ちゃん 名古屋 高針店・緑滝ノ水店", "名古屋市名東区牧の原1-907／名古屋市緑区万場山1丁目2207", "出張・宅配・店頭",
         f"{D}{M3}。両店とも10:00〜18:00（高針店は完全予約制・不定休、緑滝ノ水店は年中無休・年末年始除く）。対応エリアの記載なし（2026年10月25日確認）"),
        ("福ちゃん 名古屋 高針店・緑滝ノ水店", "名古屋市名東区牧の原1-907／名古屋市緑区万場山1丁目2207", "出張・宅配・店頭",
         f"{D}{M3}。両店とも10:00〜18:00（高針店は完全予約制・不定休、緑滝ノ水店は年中無休・年末年始除く）{DT}"),
    ),
    "miyagi": (
        ("福ちゃん", "宮城県内に店舗なし（仙台市若林区の「仙台センター」は事業所）", "出張・宅配",
         f"{D}店舗一覧に宮城県の店舗はなく、会社概要に記載の事業所（仙台センター）では買取を行っていません。{M3}。出張の対応エリアの記載なし（2026年10月26日確認）"),
        ("福ちゃん", "宮城県内に店舗なし（仙台市若林区の「仙台センター」は事業所）", "出張・宅配",
         f"{D}店舗一覧（11店）に宮城県の店舗はなく、会社概要の事業所（14拠点）に仙台センターの記載があります。{M3}{DT}"),
    ),
    "saga": (
        ("福ちゃん", "佐賀県内に店舗・事業所なし", "出張・宅配",
         f"{D}店舗一覧（11店）・会社概要の事業所（14拠点）に佐賀県はありません。{M3}。出張の対応エリアの記載なし（2026年11月3日確認）"),
        ("福ちゃん", "佐賀県内に店舗・事業所なし", "出張・宅配",
         f"{D}店舗一覧（11店）・会社概要の事業所（14拠点）に佐賀県はありません。{M3}{DT}"),
    ),
}


def row(t):
    return f"<tr><td><strong>{t[0]}</strong></td><td>{t[1]}</td><td>{t[2]}</td><td>{t[3]}</td></tr>"


def py(t):
    return "(" + ", ".join(f'"{x}"' for x in t) + ")"


p = "data/prefectures.py"
ps = open(p, encoding="utf-8").read()
for slug, (old, new) in JOBS.items():
    files = sorted(glob.glob(f"app/tier2/{slug}/*/page.tsx"))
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
    print(f"{slug}: app {n}/{len(files)} 置換・新行 {have}・旧行残り {left}／prefectures.py {m}")
open(p, "w", encoding="utf-8").write(ps)
