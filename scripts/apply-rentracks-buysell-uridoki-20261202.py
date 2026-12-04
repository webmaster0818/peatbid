#!/usr/bin/env python3
"""レントラックス バイセル（3067）・ウリドキ（12400）の計測リンクを app/ に入れる（冪等）。2026-12-02 MediaXAI 指示①（提携済み・未設置リンクの設置）。
- バイセル: buysell-kaitori.com/liquor/japanese-whisky/ への送客リンクを RT コードの href に差し替え、直後に 1×1 の p.gifx（apply-fukuchan-a8-20261127.py と同じ型）。
  出典・公式の個別ページ（/column/・/area/ 等）は対象外。
- ウリドキ: 本文で「ウリドキ」の査定記録を引いている記事に限り、最初の引用（表または段落）の直後に PR 表記つきの1行。
生成スクリプトで作り直したら必ずこれを再実行する。rentracks.jp/adx は開かない。福ちゃん RT 15560（TEL）は 11/27 の判断どおり使わない。"""
import re, subprocess
BS_HREF = "https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.1195.3067&dna=48268"
BS_PIX = '<img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.1195.3067&dna=48268" width={1} height={1} alt="" style={{ border: "none" }} />'
UR_HREF = "https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.5221.12400&dna=145873"
UR_PIX = '<img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.5221.12400&dna=145873" width={1} height={1} alt="" style={{ border: "none" }} />'
UR_PAGE = 'href="/articles/uridoki-sake-kaitori-kuchikomi/"'
# 12/4: PR 行の直後に受け皿ページへの内部リンク（生成器で作り直しても、このスクリプトで戻る）
UR_LINK = ('<p className="text-xs text-warm-gray -mt-2 mb-4">ウリドキの仕組み・注意点と、当サイトが記事で引いた査定記録の一覧は '
           '<Link ' + UR_PAGE + ' className="text-amber-dark underline">ウリドキのお酒買取の口コミ・評判</Link> にまとめています。</p>')
UR_BLOCK = ('<p className="text-xs text-warm-gray mt-2 mb-4" data-pr="uridoki"><span className="inline-block border border-warm-border rounded px-1 mr-1">PR</span>'
            '複数の買取店の査定額を比べたい方は、一括査定サービスの'
            + UR_PIX + f'<a href="{UR_HREF}" rel="nofollow noopener sponsored" target="_blank" className="text-amber-dark underline">ウリドキ</a>'
            'から依頼できます（査定額は店・ボトルの状態により異なります）。</p>')

def git_grep(pat):
    return subprocess.run(['git', 'grep', '-l', pat, '--', 'app'], capture_output=True, text=True).stdout.split()

# バイセル
pat = re.compile(r'<a href="https://buysell-kaitori\.com/liquor/japanese-whisky/"( target="_blank")? rel="[^"]*"([^>]*)>([^<]*)</a>')
n = 0
for f in git_grep('href="https://buysell-kaitori.com/liquor/japanese-whisky/"'):
    s = open(f).read()
    s2, k = pat.subn(lambda m: f'<a href="{BS_HREF}"{m.group(1) or ""} rel="nofollow noopener sponsored"{m.group(2)}>{m.group(3)}</a>{BS_PIX}', s)
    if k:
        open(f, 'w').write(s2); n += k
print('buysell replaced', n)

# ウリドキ
u = 0
for f in git_grep('ウリドキ'):
    s = open(f).read()
    if 'data-pr="uridoki"' in s:
        continue
    # JSON-LD などの文字列内を除き、JSX 本文の最初の「ウリドキ」
    for m in re.finditer('ウリドキ', s):
        line_start = s.rfind('\n', 0, m.start())
        ctx = s[line_start:m.start()]
        if '"text":' in ctx or 'acceptedAnswer' in ctx or "description" in ctx[-200:]:
            continue
        # 受け皿ページ（/articles/uridoki-sake-kaitori-kuchikomi/）への内部リンクの文言は引用ではない（12/4 追加）
        lk = max(s.rfind('<Link ', 0, m.start()), s.rfind('<a ', 0, m.start()))
        if lk != -1 and UR_PAGE in s[lk:m.start()] and '</Link>' not in s[lk:m.start()] and '</a>' not in s[lk:m.start()]:
            continue
        # 直後の </table>・</p>・</ul> のうち最も近いものの後ろに入れる
        cands = [(s.find(t, m.end()), t) for t in ('</table>', '</p>', '</ul>')]
        cands = [(i, t) for i, t in cands if i != -1]
        if not cands:
            break
        i, t = min(cands)
        if t == '</table>':
            # テーブルを包む div（overflow 用）があればその外へ
            j = s.find('</div>', i)
            nxt = s[i + len(t):j].strip() if j != -1 else 'x'
            pos = j + len('</div>') if nxt == '' else i + len(t)
        else:
            pos = i + len(t)
        s = s[:pos] + UR_BLOCK + s[pos:]
        open(f, 'w').write(s); u += 1
        break
print('uridoki inserted', u)

# 受け皿ページへの内部リンク（PR 行の直後・冪等）
l = 0
for f in git_grep('data-pr="uridoki"'):
    if 'uridoki-sake-kaitori-kuchikomi' in f:
        continue
    s = open(f).read()
    if UR_PAGE in s or 'import Link' not in s:
        continue
    i = s.find('data-pr="uridoki"')
    j = s.find('</p>', i)
    if j == -1:
        continue
    s = s[:j + 4] + UR_LINK + s[j + 4:]
    open(f, 'w').write(s); l += 1
print('uridoki page link inserted', l)
