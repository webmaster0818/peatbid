#!/bin/bash
# PeatBid 週次 Yahoo中央値更新 + 自動デプロイ + Discord通知
#
# Plan A 準拠：
#   - Yahoo Auctions 過去180日落札中央値を取得
#   - data/brands.csv + data/price-history/*.json を更新（履歴蓄積）
#   - brand-kaitori 54本 + angle 452本 + ハブ6本を再生成
#   - peatbid-deploy へコピー（tier2除外）→ push → CF自動デプロイ
#   - Discord に完了/失敗を通知
#
# 環境変数:
#   DISCORD_PRICE_WEBHOOK — Discord Webhook URL（LaunchAgent plist で設定）
#
# 失敗時も Discord に通知する設計（set -e で停止 → trap で通知）

SRC="/Users/takashi.hasegawa/projects/peatbid"
DEPLOY="/Users/takashi.hasegawa/projects/peatbid-deploy"
RUN_LOG="/tmp/peatbid-weekly.log"

export PATH=/opt/homebrew/bin:/usr/bin:/usr/local/bin:$PATH

# ===== 多重起動防止（2026-10-12: launchd と crontab の両方から 03:00 に2本同時起動し、
#        .next の取り合いで片方のビルドが ENOENT で失敗、もう片方の [4.3] が
#        /tmp/peatbid-tier2-patched.txt を空で上書き → tier2 リーフ 2,397 が本番に同期されなかった）=====
LOCK_DIR="/tmp/peatbid-weekly.lock"
if ! mkdir "$LOCK_DIR" 2>/dev/null; then
  other_pid=$(cat "$LOCK_DIR/pid" 2>/dev/null || true)
  if [ -n "$other_pid" ] && kill -0 "$other_pid" 2>/dev/null; then
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] ⏭️  別の週次更新が実行中 (pid $other_pid) のため終了"
    exit 0
  fi
  rm -rf "$LOCK_DIR"
  mkdir "$LOCK_DIR" || exit 0
fi
echo $$ > "$LOCK_DIR/pid"
trap 'rm -rf "$LOCK_DIR"' EXIT

# ===== Discord notification helper =====
notify_discord() {
  local content="$1"
  if [ -z "$DISCORD_PRICE_WEBHOOK" ]; then
    local discord_keys
    discord_keys=$(env | cut -d= -f1 | grep -i 'discord\|webhook' | tr '\n' ',' || true)
    echo "[$(date '+%H:%M:%S')] ⚠️  DISCORD_PRICE_WEBHOOK 未設定、通知スキップ (env discord-related keys: ${discord_keys:-none}, PATH=${PATH:0:60}...)" >&2
    return 0
  fi
  # Discord limits content to 2000 chars
  local payload
  payload=$(/opt/homebrew/bin/python3 -c "
import json, sys
text = sys.stdin.read()
if len(text) > 1900: text = text[:1900] + '...(truncated)'
print(json.dumps({'content': text}, ensure_ascii=False))
" <<< "$content")
  /usr/bin/curl -s -X POST -H "Content-Type: application/json" \
    -d "$payload" "$DISCORD_PRICE_WEBHOOK" > /dev/null || true
}

# ===== rm -rf with retry (APFS race condition workaround) =====
safe_rm_rf() {
  local target="$1"
  for attempt in 1 2 3; do
    if rm -rf "$target" 2>/dev/null; then
      return 0
    fi
    sleep 2
  done
  # Last-resort: force again with stderr visible, accept partial removal
  rm -rf "$target" 2>&1 || true
  if [ -d "$target" ]; then
    echo "[$(date '+%H:%M:%S')] ⚠️  $target removal partial; continuing" >&2
  fi
  return 0
}

# ===== Error trap =====
RUN_ID="$(date '+%Y-%m-%d %H:%M:%S')"
START_EPOCH=$(date +%s)
trap 'on_error $LINENO' ERR
on_error() {
  local lineno=$1
  local elapsed=$(( $(date +%s) - START_EPOCH ))
  local last_lines
  last_lines=$(tail -25 "$RUN_LOG" 2>/dev/null | tail -c 1500)
  notify_discord "❌ **PeatBid 週次更新 失敗** ($(date '+%Y-%m-%d %H:%M'))
- 実行ID: $RUN_ID
- 失敗箇所: scripts/weekly-yahoo-update.sh 行$lineno
- 経過時間: ${elapsed}s
- ログ末尾:
\`\`\`
${last_lines}
\`\`\`
ログ全文: $RUN_LOG"
  exit 1
}

set -e
cd "$SRC"

echo "[$RUN_ID] === PeatBid 週次更新 開始 ==="

echo "[$(date '+%H:%M:%S')] 🔍 [1/7] Yahoo中央値取得（50銘柄 / 過去180日 / IQR外れ値除去）"
/opt/homebrew/bin/python3 scripts/fetch-yahoo-medians.py 2>&1 | tee /tmp/peatbid-fetch.log | tail -5

echo "[$(date '+%H:%M:%S')] 🔄 [2/7] brands.json 再生成（hub ページ用）"
/opt/homebrew/bin/python3 -c "
import csv, json
from pathlib import Path
ROOT = Path('$SRC')
rows = []
with open(ROOT / 'data' / 'brands.csv', encoding='utf-8') as f:
    for r in csv.DictReader(f):
        median = r.get('yahoo_median_jpy_180d', '').strip()
        n = r.get('yahoo_sample_n', '0').strip()
        rows.append({
            'slug': r['slug'], 'name_ja': r['name_ja'], 'name_en': r['name_en'],
            'category': r['category'], 'origin': r['origin'], 'rarity_tier': r['rarity_tier'],
            'yahoo_median_jpy_180d': int(median) if median.isdigit() else None,
            'yahoo_sample_n': int(n) if n.isdigit() else 0,
            'yahoo_fetched_at': r.get('yahoo_fetched_at', '').strip() or None,
            'yahoo_query_used': r.get('yahoo_query_used', '').strip() or None,
        })
(ROOT / 'data' / 'brands.json').write_text(json.dumps(rows, ensure_ascii=False, indent=2), encoding='utf-8')
print(f'  ✓ wrote brands.json ({len(rows)} brands)')
"

echo "[$(date '+%H:%M:%S')] 📝 [3/7] brand-kaitori ページ再生成（v3）"
/opt/homebrew/bin/python3 scripts/generate-brand-pages-v3.py

echo "[$(date '+%H:%M:%S')] 📝 [4/7] angle ページ再生成（v3）"
/opt/homebrew/bin/python3 scripts/generate-angle-pages-v3.py

echo "[$(date '+%H:%M:%S')] 📝 [4.2/7] 真贋ハブ再生成（CVブロックの実勢中央値を週次更新）"
/opt/homebrew/bin/python3 scripts/gen-nisemono-brand-hubs.py

echo "[$(date '+%H:%M:%S')] 📝 [4.3/7] 全銘柄の tier2 リーフ鮮度更新（中央値・取得日・n・最終更新・dateModified を brands.csv に同期）"
# tier2 は全再生成禁止（price-history JSON の型不一致でビルドが落ちる・CLAUDE.md 2026-10-04）。
# 既存リーフへの文字列差し替えのみ行い（2026-10-08 から全51銘柄・記事側と同じ brands.csv が出典）、
# 変更があった slug を記録して [7/7] で部分 rsync する。検証NG（⚠️）のページは書き換えずログに残る。
TIER2_PATCHED="/tmp/peatbid-tier2-patched.txt"
: > "$TIER2_PATCHED"
/opt/homebrew/bin/python3 scripts/patch-tier2-yahoo-freshness.py --out-slugs "$TIER2_PATCHED" 2>&1 \
  | tee /tmp/peatbid-tier2-patch.log | grep -E "⚠️|✓ patch" | tail -12

echo "[$(date '+%H:%M:%S')] 📝 [4.4/7] 県ハブ47ページ再生成（相場表・取得日時点・dateModified を brands.json に同期）"
# gen-tier2-area.py は brands.json だけを読む（price-history を触らない）ので再生成して問題ない（2026-10-08 に全47県で差分がデータ行のみと確認）
/opt/homebrew/bin/python3 scripts/gen-tier2-area.py $(/opt/homebrew/bin/python3 -c "
import importlib.util
spec = importlib.util.spec_from_file_location('p', '$SRC/data/prefectures.py')
m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
print(' '.join(m.PREFECTURES.keys()))
") 2>&1 | tail -2
# 再生成で消える手当て（冪等）: 47県ハブ→全国トップ導線＋富山の結論ボックス（10/27）・熊本の結論ボックス（10/28）
/opt/homebrew/bin/python3 scripts/patch-tier2-national-link-toyama-lead-1027.py 2>&1 | tail -2
/opt/homebrew/bin/python3 scripts/patch-tier2-kumamoto-lead-1028.py 2>&1 | tail -1

echo "[$(date '+%H:%M:%S')] 📈 [4.5/7] 相場ランキング・データ再生成（B：更新型コンテンツ）"
/opt/homebrew/bin/python3 scripts/generate-souba-ranking.py
/opt/homebrew/bin/python3 scripts/generate-souba-index.py
/opt/homebrew/bin/python3 scripts/generate-souba-report.py
# 2026-12-02 レントラックス バイセル/ウリドキの計測リンク（生成器は生URLのまま＝再生成後に必ず再適用・冪等）
/opt/homebrew/bin/python3 scripts/apply-rentracks-buysell-uridoki-20261202.py 2>&1 | tail -2
# 2026-12-05 福ちゃん A8 計測リンク（11/27 設置・MediaXAI「承認済みは全て設置」）。生成器は生URL（fuku-chan.jp）のまま＝
# 再生成（ブランド記事・県ハブ47）後に必ず再適用・冪等（2回目は replaced 0）。11/30 週次でこれが無く 98 か所が生URLに戻っていた
/opt/homebrew/bin/python3 scripts/apply-fukuchan-a8-20261127.py 2>&1 | tail -2

echo "[$(date '+%H:%M:%S')] 📝 [4.6/7] 手書き記事のヤフオク落札データ更新（data/article-yahoo-weekly.json の登録記事）"
# 2026-12-24 追加（12/23 宣言の既定案）。本文と食い違う更新になる記事は書き換えず HOLD としてログに残す。失敗しても週次は続ける
/opt/homebrew/bin/python3 scripts/refresh-article-yahoo.py 2>&1 | tee /tmp/peatbid-article-yahoo.log | grep -E "HOLD|未登録|✓|Error" || true

echo "[$(date '+%H:%M:%S')] 📊 [5/7] sitemap.xml 再生成"
node scripts/generate-sitemap.mjs
cp public/sitemap.xml out/sitemap.xml 2>/dev/null || true

echo "[$(date '+%H:%M:%S')] 🏗️  [6/7] Next.js ビルド"
safe_rm_rf .next
# 大規模ビルド（約2900URL）でヒープ不足によるSIGABRT(OOM)を防ぐためヒープ拡張
export NODE_OPTIONS="--max-old-space-size=12288"
set -o pipefail
npx next build 2>&1 | tail -5
set +o pipefail
# Next 16.2 では RSC payload が __next*.txt から index.txt に変わったため *.txt 全削除
# ⚠️ robots.txt まで消すと本番から Sitemap 行が無くなる（2026-10-05 に発見。8/31 から消えていた）
find out -name "*.txt" -type f ! -name "robots.txt" -delete

# Scaled Content リント（warnモード：違反を記録するだけでデプロイは止めない）
echo "[$(date '+%H:%M:%S')] 🔎 [6.5/7] Scaled Content リント"
LINT="$HOME/.openclaw/workspace/scaled-content-lint.py"
[ -f "$LINT" ] && /opt/homebrew/bin/python3 "$LINT" peatbid "$SRC/out" --glob "articles/*/index.html" --min-unique 200 --dup 0.6 --top 10 2>&1 | sed -n '1,4p' || true

echo "[$(date '+%H:%M:%S')] 📤 [7/7] peatbid-deploy へ rsync & push（tier2除外）"
rsync -a --delete \
  --exclude=".git" \
  --exclude="tier2" \
  --exclude="_not-found" \
  --exclude="functions" \
  "$SRC/out/" "$DEPLOY/"

# [4.3/7] で差し替えた銘柄だけ tier2 リーフを部分同期（tier2 全体は --exclude のまま）
if [ -s "$TIER2_PATCHED" ]; then
  n_synced=0
  while IFS= read -r slug; do
    [ -z "$slug" ] && continue
    for d in "$SRC"/out/tier2/*/"$slug"-kaitori; do
      [ -d "$d" ] || continue
      rel="${d#"$SRC"/out/}"
      mkdir -p "$DEPLOY/$rel"
      rsync -a --delete "$d/" "$DEPLOY/$rel/"
      n_synced=$((n_synced + 1))
    done
  done < "$TIER2_PATCHED"
  echo "[$(date '+%H:%M:%S')]   ↳ tier2 部分同期: $(wc -l < "$TIER2_PATCHED" | tr -d ' ') 銘柄 / ${n_synced} ページ"
fi

# [4.4/7] で再生成した県ハブ47ページ（tier2/<pref>/index.html だけ。配下のリーフ dir には触らない）
n_hub=0
for hub in "$SRC"/out/tier2/*/index.html; do
  [ -f "$hub" ] || continue
  rel="${hub#"$SRC"/out/}"
  mkdir -p "$(dirname "$DEPLOY/$rel")"
  rsync -a "$hub" "$DEPLOY/$rel"
  n_hub=$((n_hub + 1))
done
echo "[$(date '+%H:%M:%S')]   ↳ 県ハブ同期: ${n_hub} ページ"

cd "$DEPLOY"
git add -A
TIMESTAMP=$(date "+%Y-%m-%d")
git commit -m "Weekly Yahoo median update: $TIMESTAMP" --allow-empty 2>&1 | tail -3
COMMIT_HASH=$(git rev-parse --short HEAD)
git push origin "$(git rev-parse HEAD):refs/heads/main" 2>&1 | tail -3

echo "[$(date '+%H:%M:%S')] 📤 [7b/7] peatbid (SRC) もコミット & push"
cd "$SRC"
git add -A
git commit -m "Weekly Yahoo median update (SRC sync): $TIMESTAMP" --allow-empty 2>&1 | tail -3
SRC_COMMIT_HASH=$(git rev-parse --short HEAD)
git push origin "$(git rev-parse HEAD):refs/heads/main" 2>&1 | tail -3

# ===== Summarize results for Discord =====
SUMMARY=$(/opt/homebrew/bin/python3 -c "
import json
from pathlib import Path
data = json.load(open('$SRC/data/yahoo-medians.json'))
ok = [s for s,r in data.items() if r.get('median') and not r.get('insufficient')]
insufficient = [s for s,r in data.items() if not r.get('median') or r.get('insufficient')]
top_movers = []  # 比較対象前回値がないので今回はスキップ
print(f'取得成功: {len(ok)}/{len(data)}')
print(f'データ不足: {len(insufficient)}')
if insufficient:
    print('  - ' + ', '.join(insufficient))
")
ELAPSED=$(( $(date +%s) - START_EPOCH ))

echo "[$(date '+%H:%M:%S')] ✅ 完了 — 経過時間: ${ELAPSED}s"

# 週次相場指数レポート（読者向け・このチャンネルへ自動投稿）
REPORT=$(/opt/homebrew/bin/python3 "$SRC/scripts/build-index-report.py" 2>/dev/null || echo "")

notify_discord "${REPORT}

──────────
(内部) 週次更新完了 $(date '+%Y-%m-%d %H:%M')・${ELAPSED}s・commit \`$COMMIT_HASH\`・${SUMMARY}・CF反映数分"
