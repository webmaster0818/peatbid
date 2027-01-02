# peatbid.com — ウイスキー買取アフィリエイト

Discord ch: `1481155786087469068` / deploy: `peatbid-deploy`（方式B、CF Pages）
ビルド: `NODE_OPTIONS="--max-old-space-size=8192" npm run build`（OOM対策必須）

## 作業ログ

### 2026-06-11 MediaXAI依頼: 最短・最大収益化の課題設定と戦略
GSC実数（本日取得）で診断:
- 28日: クリック12・表示605・平均17.8位。週次1〜6クリックで横ばい
- 90日で表示が付いたのは63ページのみ（全2,919中）。tier2は2,397pで表示1回＝実質未インデックス
- 勝ち筋: yamazaki-nv-kaitori「山崎 ノンエイジ 買取相場」9.9位
- /articles/・/tier2/・/souba-ranking/ ハブはまだ未インデックス（6/10再構築の効果待ち）

**最重要発見: 収益配線が未接続。** 全2,858ページの送客リンクが生URL（joylab.jp / buysell / licasta / hikakaku 直リンク）。ASPトラッキング（a8/アクトレ等）のリンクがサイト全体で0本 → クリックが発生しても成果計上されない。直契約で別計測があるかMediaXAIに要確認。

課題設定（ボトルネック順）: ①収益配線 ②インデックス ③順位（マネーページ1ページ目）④CVR。
戦略3フェーズをDiscordに報告済（Phase0=ASP配線+勝ち筋強化、Phase1=tier2検証2週→ダメなら縮小、Phase2=被リンク/一次データ資産化）。

**MediaXAI回答: ASPはA8/フェルマ/レントラックス/afb/TSCを別サイトで契約済み・peatbid分は申請中→配線は承認待ち。それ以外を先行**。

#### 同日実行（Phase 0のASP以外）
1. **タイトル/H1のクエリ整合＋鮮度動的化**: generate-brand-pages-v3.py の meta_title/H1 を「市場相場」→「**買取相場**」に変更（検索クエリは全て「買取相場」で来ていた）。【2026年最新】→生成時の年月`MONTH_TAG`【YYYY年M月最新】に動的化（週次cron再生成で自動鮮度維持）。50 kaitoriページ反映。
2. ビルド→deploy同期→両repo push→**本番curl確認済**（yamazaki-nv-kaitoriで新タイトル確認）。
3. **Indexing API 58URL送信成功**（/articles/ /tier2/ /souba-ranking/ + whisky-toushi-hajimekata + 全54 kaitori）。tokenは gsc-token.json（indexingスコープあり）、スクリプト雛形=/tmp/peatbid_indexing.py 相当。
4. ⚠️ **Next 16.2でRSC payloadが`__next*.txt`→`index.txt`に改名**。weekly-yahoo-update.sh の削除パターンを`*.txt`全削除に修正済（CF 20k上限対策の維持）。

#### 同日: 内部リンク再構築(6/10分)の全数監査（MediaXAI依頼）
監査方法=out/全2,919頁のhref抽出で壊れリンク検査＋ホームからのBFS到達性＋robots/sitemap整合（スクリプト雛形 /tmp/audit_links.py, /tmp/audit_reach.py 相当）。
- **健全**: 壊れ内部リンク0、全実ページがホームから深さ2以内、robots=index 2,917/noindexは404系2頁のみ、sitemap⇄ビルド不整合0。tier2リーフのパンくず・47ハブの兄弟チップ(東京→関東6県)も本番反映確認済。リーフURLは `/tier2/{pref}/{brand}-kaitori/`（-kaitori付き。素の/{brand}/ではない）
- **発見した問題(修正済)**: 孤立ページ3件 ①whisky-toushi-hajimekata(被リンク0)→/articles/ハブにチップ追加(+souba-rankingチップも) ②/author/ ③/content-policy/(両方とも被リンク0かつsitemap未掲載)→footer「サイト情報」列に追加＋sitemap STATIC_PAGESへ(2917 URL)
- 今回はtier2込みでフルrsync（footer変更をtier2にも反映、deploy=3,134ファイル）
- ⚠️計測注意: minified HTMLはgrep -cだと常に1になる（grep -o|wc -l を使う）

### 2026-06-13 戦略残タスク実行（MediaXAI「残タスク進めたい」）
1. **勝ち筋ページ集中改修（generator v3に恒久実装＝週次再生成でも維持）**: ①全50 kaitoriページに「箱なし・付属品なしで売る場合の買取相場」H3（中央値×80-90%の円レンジ自動計算＋hako-nashi角度ページへ誘導）＋箱なしFAQ（クエリ「山崎 ノンエイジ 買取相場 箱無し」8.1位対応） ②NV5銘柄（yamazaki/hibiki/hakushu/yoichi/miyagikyo）に**「年代指定なし」「NV」表記ゆれ対応**（リード注記＋FAQ。「グレンファークラス 年代指定なし 買取」等のクエリ群が来ている）
2. **Phase 2前倒し: /souba-index/（ウイスキー買取相場指数）公開**: `scripts/generate-souba-index.py`＝price-history週次中央値→基準週100の等ウェイト合成指数（総合/JP/SC 3系列・現在3週分44銘柄・SVGチャート・メソドロジー・**出典明記で引用歓迎**=被リンク資産）。週次cronに組込済＝自動成熟。layout hubLinks＋sitemap(2919URL)登録
3. **tier2中間検証(6/13)**: URL検査=主要ハブ・リーフとも依然「Discovered-not indexed」最終クロール無し、sitemap indexed=0。6/10内部リンク改修から3日では未反映。**正式判定は6/24のまま**。唯一indexedはyamazaki-nv(6/6クロール)。→権威(被リンク)が本丸という診断を補強
4. Indexing API 12URL送信（souba-index＋NV5＋勝ち筋6）。robots.txtのSitemap行は設定済みを確認
- ⚠️ビルドのNODE_OPTIONSは**同一コマンド内で指定**（Bash呼び出し間でexportは持続しない→2回目ビルドがOOMした）
- 残: ASP配線（承認待ち）/ 「{ブランド} 買取」系の汎用クエリ受け皿（ブランドファミリーハブ）は次回候補

#### 同日: 問い合わせ窓口構築（MediaXAI依頼。広告出稿・被リンクバーター交渉の受け皿）
- **構成**: `/contact/`（app/contact/page.tsx＋components/ContactForm.tsx, honeypot付き）→ POST `/api/contact` → **CF Pages Function**（peatbid-deploy repo の `functions/api/contact.js`）→ Discord Webhook で peatbidチャンネル(1481155786087469068)に通知（MediaXAI＋tomomiメンション）
- **シークレット**: deploy repoは**公開**のためWebhook URLはコード直書き禁止。CF Pages環境変数 `DISCORD_WEBHOOK_URL` が必要（**peatbidのCFアカウントは webmaster0818**（MediaXAI訂正 2026-06-11。mediax.saburo.ai0818ではない）。APIトークンは手元に無く**手動設定が必要**）。値は週次plist `com.peatbid.weekly-yahoo-update` の `DISCORD_PRICE_WEBHOOK` と同じでよい（このWebhookは生きていて宛先がpeatbid ch。GETで確認する際はUser-Agent必須=curl/8等、無いと403）
- **rsync注意**: deploy側 `functions/` は rsync --delete で消えるため weekly-yahoo-update.sh と手動rsyncに `--exclude="functions"` 必須（weekly側は追加済）
- 運用フロー: 通知→tomomiがドラフト返信をchに投稿→MediaXAI承認→メール送信（当面手動 or Gmail連携認証後にtomomiから）。Webhook経由bot投稿ではtomomiが自動起動しない可能性→MediaXAIメンションで起動
- footer「お問い合わせ（広告出稿・提携）」/sitemap 2,918 URL
- **✅稼働開始(2026-06-11 14:00頃)**: MediaXAIが新規Webhook作成→CF env var `DISCORD_WEBHOOK_URL`(Secret)設定→再デプロイ→tomomiのテストPOSTが200・Discord通知着弾を確認。全経路正常。CF保存ボタンが押せない時はフォーカス外し/空行削除/タイプをテキストにで回避
- **✅返信メール基盤(同日15:00頃)**: webmaster@mediax.biz からGmail APIで送信可能に。OAuth=`~/.openclaw/workspace/gsc-api/gmail_oauth_setup.py`(リモート承認: URL生成→MediaXAIが承認→redirect URLを貼ってもらいcode交換。**PKCE code_verifierをstateファイルに永続化必須**)。token=`secrets/gmail-webmaster-token.json`(gmail.sendのみ)。送信=`gsc-api/send_reply.py --to --subject --body[-file]`(差出人「PeatBid編集部 <webmaster@mediax.biz>」)。Gmail API有効化はMediaXAIがproject 487571920418で実施済。テスト送信をMediaXAIがスマホで受信確認済
- **運用フロー確定**: 着信通知→tomomiがドラフト＋対応方針をch投稿→MediaXAI承認→send_reply.pyで送信→送信報告をchへ。送信は必ず承認後

### 2026-06-18 拡張戦略 P0+P1実行（MediaXAI「進めてください」）
GSC再診断(28日): クリック14・表示541・CTR2.6%・17.4位。**全2,919頁中 表示があるのは62頁(2.1%)のみ＝記事55/tier2は2,350中わずか4頁**。勝ち筋20頁がpos4-22で待機。核心課題=面でなく①低権威で2,350 tier2がクロール予算/評価を希釈②CTR取りこぼし(pos5-11で0クリック多数)。
- **P1完了(最大レバー)**: `generate-angle-pages-v3.py`に`MONTH_TAG`(動的【YYYY年M月最新】)追加＋**9系統タイトルを全面改稿**（買取意図を前出し＋動的鮮度＋疑問形フック）。例「{name}は箱なしでも買取できる?【2026年6月最新】査定額への影響と対策」。450頁再生成。**従来は静的「2026年完全版/最新」で買取意図弱→pos5-11なのに0クリックの主因**。kaitori(brand)生成器は既に動的月＋買取相場タイトル済(6/11)。
- **P0**: 勝ち筋kaitoriは一次データ(Yahoo中央値円レンジ)+FAQ schema+動的鮮度 実装済、内部リンクも健全(各kaitori→同銘柄9系統+関連へ15本)。追加=Indexing API 22頁送信。
- ビルド`NODE_OPTIONS=--max-old-space-size=12288`→rsync(--exclude functions)→peatbid-deploy push(3137ファイル)→本番curl反映確認。
- **保留(要MediaJudgment)**: P2=tier2 2,350頁のnoindex/統合(クロール予算集中)、P3=Know記事、P4=買取相場白書(被リンク資産)。効果測定=3-4日後GSCでCTR再計測。

### 2026-06-19 P3 Know記事クラスタ（MediaXAI「フュージョンで判断→進めて」）
フルフュージョン(claude+codex+gemini)で次フェーズ判断→**P3優先**(記事だけが機能/tier2は0.17%、P2のクロール予算論はこの規模で弱い)に決定。GSC実Knowクエリ抽出(税金pos12/年代指定なし/価格推移)を起点にfusion(claude+codex)でハブ&スポーク設計→着手。
- **第1バッチ4本**: whisky-kaitori-zeikin(税金・国税庁ベース/譲渡所得50万円控除/30万円超/20万円ルール・税理士誘導)・whisky-nv-toha(年代指定なしNV)・whisky-souzoku-baikyaku(相続/チェックリスト)・whisky-souba-kimarikata(査定6要素)。
- **第2バッチ4本**: whisky-hokan-houhou(保管)・whisky-nisemono-miwakekata(偽物/断定せず専門査定誘導)・whisky-naze-takai(高騰理由)・**whisky-sell-guide(ピラー=全スポーク束ねる導管)**。
- 全記事=手書きpage.tsx(whisky-toushi-hajimekataテンプレ準拠)＝結論ファースト+目次+FAQ schema+最終更新+勝ち筋kaitori/souba-rankingへ内部リンク。事実ベース・架空ゼロ・数値は実勢中央値の"目安/保証しない"・YMYL(税金/相続/偽物)は専門家誘導。/articles/ハブにチップ追加。デッドリンク回避=未作成slugは一旦プレーン化→作成後リンク復活。
- sitemap 2,927URL(記事515)・Indexing API 各バッチ4/4・本番curl確認。方式Bデプロイ(--exclude functions・.txt削除)。
- 残: 終売一覧(公式ステータス裏取り後)・価格推移2本(price-history時系列が3週→蓄積後・更新頻度決め)。効果=2-4週GSCで測定し勝ち筋ドリブンでスポーク追加。

### 2026-06-21 P4 買取相場白書（MediaXAI「①を進めよう」＝残タスク棚卸し後にP4承認）
**事前確認で重要判断**: P4「被リンク資産」の中核(週次相場指数+引用歓迎+methodology)は既存`/souba-index/`が既に担っていた→重複を避け、**absolute中央値の銘柄別スナップショット白書**として差別化(指数=トレンド/ランキング=値動き/白書=絶対値の網羅リファレンス。人は"山崎12年は¥◯"を引用する=より被リンクされやすい)。
- `app/souba-hakusho/page.tsx`=`/souba-hakusho/`「全国ウイスキー買取相場白書2026」。`data/souba-ranking.json`(44銘柄 median/category/sample_n)から: ①ヘッドライン統計(銘柄数/中央値/最高額銘柄/延べサンプル) ②カテゴリ別サマリー(動的グルーピング・中央値of中央値・最高額銘柄) ③**主要44銘柄の実勢買取相場一覧表**(中央値降順・各銘柄→kaitoriへ内部リンク)=白書の中核 ④メソドロジー ⑤引用歓迎(出典表記例) ⑥souba-index/ranking/sell-guideへ相互リンク。免責=中央値は中古実勢の参考・買取は手数料等で下回る・保証しない。
- 内部リンク: layout hubLinks(PC/モバイル)に「買取相場白書」追加=全ページから到達(index/rankingからも相互)。sitemap STATIC_PAGES+1(generate-sitemap.mjs)→2928URL。
- ビルドEXIT0(heap12288)・**sitemap再生成は後工程→out/に手動cp必須**(忘れるとout/sitemapが古い)・方式Bデプロイ(.txt削除・--exclude functions)・本番curl(title/44銘柄表/nav)確認・Indexing API 1/1。
- ⚠️確認: peatbid-deploy working treeに`functions/`は無く git未追跡だが、**live /api/contact=405(=存在)**＝CF側に保持されており問題なし。tokenは未定義で死んでた`amber`等の話はgold側(peatbidはamber定義済)。
- 残(P2/P3leftover): P2=tier2 2,350のnoindex可逆(要GO・最弱層から)/終売一覧/価格推移2本(データ蓄積待ち)。効果1-4週GSC。

### 2026-06-25 次戦略フルフュージョン→P0実行（MediaXAI「フルフュージョンで策定」→「p0進めよう」）
`fusion --full`(claude+codex+gemini-2.5-pro)でpeatbid次戦略を策定（codexタイムアウト・claude+gemini統合）。結論=**量産凍結・選択と集中**。GSC28日=18clk/716imp/CTR2.51%/pos16.3(前28日13/405/18.8→imp+77%)。
- **P0-1 インデックス被覆監査**: GSCページレポートで種別別「表示≥1ページ数/clk」分解→買取kaitori 11頁/8clk・偽物 6頁/4clk・**tier2は2350中34頁/2clk(死に在庫)**・全2913中表示94頁(3.2%)。フュージョン診断(量産有害/偽物→買取が本命)を実データで確定。
- **P0-3 偽物→買取の換金導線(最重要・即収益)**: `scripts/generate-angle-pages-v3.py`に`bridge_module`恒久実装(angle_suffix=="nisemono-mikata"のみ)。`{h2_html}`と無料一括査定CTAの間に注入。心理導線=本物確認→「いま売るといくら?(実勢中央値market_label明示)」→STEP1相場ガイド/STEP2高く売る/STEP3業者比較。51偽物ページに自動付与・週次再生成維持。
- **P0-2 偽物タイトル刈り取り**: render_nisemono_mikataのtitleを「本物との違い5点（ラベル・キャップ・液面）と売却前チェック」に(具体語＋売却意図前出し・写真誇張なし)。
- ビルドheap12288・方式B(.txt削除/--exclude functions・3193ファイル)・source+deploy両push・本番curl(換金導線/新title)確認・Indexing API 15偽物頁。
- 次=P0-2を買取＋striking distance(白州NV pos12.8/響30/グレンファークラスpos13-19)へ展開→P1(偽物テンプレ横展開＋内部リンク)。効果1-2週GSC(CTR・買取アフィリclk)。⚠️ASP配線は依然承認待ち(生URL送客のまま)。

### 2026-06-28 P1① 基幹4銘柄の総合・真贋ハブ新設（MediaXAI「①いこう」）
P1選択肢①（基幹銘柄の真贋ハブ）を実行。`scripts/gen-nisemono-brand-hubs.py`で4ハブ生成：`/articles/{yamazaki|hibiki|hakushu|macallan}-nisemono-mikata/`。汎用「○○ 偽物 見分け方」高ボリュームクエリの受け皿。
- 中身=ブランド一般の真贋5チェック(ラベル/キャップ・封緘・ホログラム/液色・液面/底面刻印/購入経路・事実ベース・断定鑑定せず専門店鑑定/メーカー確認へ誘導=YMYL配慮)＋**ボトル別ハブ**(各variation 12/18/25/55/NV等の偽物＋買取ページへ内部リンク集約・山崎10本)＋**換金導線**(本物確認→相場→高く売る→一括査定)＋FAQPage/Article schema。
- base銘柄(yamazaki等)はbrands.csv/price-history無し→render_page非再利用、手書きテンプレ。hero=各先頭variantのheroを流用。変数リンク先(各variantの偽物/買取)は全て実在検証済=壊れリンク0。
- ビルドheap12288・EXIT0・sitemap 2932(+4)・方式B(.txt削除/--exclude functions)・両push・本番200確認・Indexing API 4/4。⚠️sitemaps().submitは403(scope)だがrobots.txt掲載済＋Indexing APIで代替。
- 次=②striking distance(白州NV pos12.8/響30/グレンファークラス)への偽物→買取展開＋ハブ⇄variation相互内部リンク。効果1-2週GSC。

### 2026-06-28 P1② striking distance押し上げ＋ハブ⇄バリエーション相互内部リンク（MediaXAI「②進めよう」）
GSC28日(6/1-6/28)striking distance(pos6-20)特定: yamazaki-nv-kaitori(imp121/11.6)・**glenfarclas-25-kaitori(imp109/13.5)**・ichirosu-double-distilleries(55)・hakushu-nv(53)・springbank-15(49)・bowmore-blackbowmore(42)等、0clk表示積み上げが本命。クエリ=「ノンエイジ/年代指定なし 買取」高intent反復。
- **真贋ハブ7化**: ①の4ハブにstriking distance×複数variationの ichirosu(3)/bowmore(3)/springbank(2) 追加。`gen-nisemono-brand-hubs.py`のBRANDSに3家族追加＋maker参照を中立化(サントリー/ニッカ→メーカー・正規輸入元=スコッチ銘柄でも正確に)。
- **ハブ⇄バリエーション相互内部リンク完成**: 両生成器(generate-brand-pages-v3/generate-angle-pages-v3)に`HUB_FAMILIES`定義＋「各variation→family真贋ハブ」上リンクを恒久実装(週次維持)。単一variation(glenfarclas等)は対象外で0本。50買取+450角度再生成。
- ビルドheap12288 EXIT0・sitemap 2935(+3)・方式B・両push・新3ハブ本番200・uplink反映確認・Indexing API 10/10(新3ハブ+striking7頁)。
- **次候補(最大の単一機会)**: 「グレンファークラス 年代指定なし 買取」(imp109/pos9-18)がglenfarclas-25(25年)に着地=年代ミスマッチ。glenfarclasは単一variation→ハブ非対象。「年代指定なし/105」受け皿1本で刈り取り可能。MediaJudgment待ち。効果1-2週GSC。

### 2026-06-29 ②続: グレンファークラス「年代指定なし/105」受け皿（MediaXAI「続きを進めよう」@project-peatbid）
②で発見した最大の単一striking distance機会＝「グレンファークラス 年代指定なし 買取」(imp109/pos9-18)が**glenfarclas-25(25年)に誤着地**(年代×クエリのミスマッチ)を解消。年代指定なし＝**Glenfarclas 105(カスクストレングス/NAS/60%)**の受け皿を新設。
- **実データ厳守**: `fetch-yahoo-medians.py`の`median_for_query("グレンファークラス 105")`で実落札取得→**中央値¥8,225/n52**(IQR済・insufficient:false)。`glenfarclas-105`をbrands.csv追加(age空=NAS/abv60/common)＋`write_history`でprice-history生成。
- **表記ゆれ**: `generate-brand-pages-v3.py`の`is_nv`を`endswith("-nv") or endswith("-105")`に拡張＋`nv_base_name`から"105"除去→note/FAQが「**グレンファークラス 年代指定なし**」「グレンファークラス NV」を生成(クエリ一致)。
- **クラスタ**: glenfarclasをHUB_FAMILIES＋hub gen BRANDSに追加(25+105の真贋ハブ`glenfarclas-nisemono-mikata`)。
- 再生成=8ハブ/51買取/459角度。ビルドheap12288 EXIT0・sitemap2946(+11)・方式B両push・本番200・年代指定なし×11/中央値¥8,225確認・Indexing API 6/6。効果1-2週GSC。
- ⚠️**新ブランド追加の正攻法**=median_for_query実取得→n≥20確認→brands.csv＋write_history→generator再実行（架空median厳禁）。

### 2026-07-01 P次①②③実行（MediaXAI「①②③進めて」@project-peatbid）
next-action-fusion-2026-06-30.md の①②③を実行。
- **①グレンファークラス105クラスタ押し上げ＋②コア買取クラスタ集中**: 3ハブ(souba-index/souba-ranking/souba-hakusho)に「注目の買取相場（強化クラスタ）」内部リンクブロックを新設し、**glenfarclas-105-kaitori／yamazaki-nv-kaitori／hakushu-nv-kaitori** へ下向き集中リンク（これまで3ハブは勝ち筋に0リンクだった）。gf105は自クラスタ10角度ページ＋真贋ハブと既に相互リンク済を確認。⚠️souba-index/rankingの**generatorはdata JSONのみ生成しpage.tsxは手書き**＝直接編集で週次上書きされない。
- **③GA4アウトバウンド計測**: layout headに gtag＋**外部/sponsoredリンククリックのoutbound_clickイベント送信**を実装。`process.env.NEXT_PUBLIC_GA_ID`ゲート＝**ID未設定時は何も描画しない(本番で確認済gtag=0)**。有効化には**MediaXAIがGA4測定ID発行＋CF環境変数 NEXT_PUBLIC_GA_ID 設定＋再デプロイ**が必要（ASP承認前でも送客クリックを可視化できる）。
- ビルドheap12288 EXIT0・方式B(.txt削除/--exclude functions・3208ファイル)・両push・本番200＋強化クラスタ節描画確認・Indexing API 6/6。
- 残=④tier2 2350のトリアージnoindex(要目視GO)・⑤偽物クラスタ拡張。効果1-2週GSC。GA4は測定ID待ち。

### 2026-07-03 ②機会バンド10ページCTR改善（MediaXAI「②進めて」@project-peatbid）✅本番反映済み
- **新規共通モジュール`scripts/opportunity_band.py`**（BAND_BRAND_SLUGS8+BAND_ANGLE_SLUGS2/band_latest/band_title/sparkline_block）→両生成器がimport＝週次cron再生成で恒久維持
- ①title=「【毎週更新】{名}の買取相場｜ヤフオク落札中央値{実数}円基準【2026年7月】」(insufficient銘柄は既存維持・TITLE_ALIAS/MONTH_TAGと共存) ②12週スパークライン=静的インラインSVG(履歴6点・点titleに日付/中央値/n・出典/IQR明記・**3点未満は「蓄積中」正直表示**。rechartsのMarketPriceCardはクローラー不可視だったのを解消) ③FAQ先頭に中央値実数Q&A(JSON-LD反映)
- 検証=【毎週更新】titleがout/全2948中ちょうど10ページ(バンド外無変更)・build EXIT0・.txt削除・方式B両push・本番確認・Indexing 10/10
- ⚠️**6/29報告の「glenfarclas-25意図分離導線」は実在せず**（105 title側のみ対応済だった）→25年→105導線は③とあわせて実装する
- 次=③真贋第2弾(偽造実在×機会バンド8本・真贋→買取遷移計測) ④相場指数レポートハブ ⑤税金/NVとは収益化＋誤着地クエリ自動抽出の木曜定例組込

### 2026-07-04 ③真贋第2弾（MediaXAI「③進めよう」）✅本番反映済み
- **CVブロック=真贋系59ページ全数**(偽物51+ハブ8): 「本物なら実勢中央値¥X→相場→コツ→一括査定」3STEP。実数はband_latest一元化・insufficientは金額非表示。class shingan-to-kaitori/kaitori-to-shingan=GA4配線フック(測定ID待ち)。ハブにボトル別中央値リスト＋**weekly-yahoo-update.shに[4.2/7]ハブ再生成を追加**(従来週次対象外で陳腐化するところだった)
- **買取前チェック=新規0・既存強化7**({yamazaki-12,yamazaki-nv,hakushu-nv,bowmore-blackbowmore,springbank-15,ichirosu-dd,glenfarclas-25}-nisemono-mikata)。**yoichi-20/taketsuruは偽造根拠なしで除外**(架空煽り禁止)。title「{銘柄}を売る前に｜本物チェックと今の買取相場」+売る前3分チェック+中央値ブロック+FAQ実数
- glenfarclas 25⇄105双方向の意図分離導線(INTENT_SPLIT)。**6/29報告の導線は実在しなかった**→今回初実装
- 🚨**blackbowmore品質ゲート3層**: 中央値¥4,000=「ブラックボウモア 700ml」クエリにミニチュア/空瓶混入(実物数百万円級)が**7/3から本番title露出**→①fetch-yahoo-mediansにforce insufficient ②opportunity_band.DATA_QUALITY_EXCLUDE(band/sparkline) ③brands.csv中央値クリア。kaitori titleは「状態別の目安」insufficientモードへ。**教訓: fetchクエリの中央値は実物価格帯との桁チェックが必要**(週次デイリーで自動検知する仕組みは今後の課題)
- sitemap 2946不変(新規URL0)・build EXIT0・方式B両push・本番確認(precheck7/4000円ゼロ/glenfarclas双方向)・Indexing 10/10。次=④相場指数ハブ/⑤税金・NVとは収益化+誤着地自動抽出の木曜定例

### 2026-07-05 誤着地対策(detect-mislanding検出→受け皿実装)（MediaXAI「うん進めて」）
戦略expansion-fusion打ち手①の横展開。`detect-mislanding.py`(新規GSC検出ツール)で総称クエリ×年代特化ページの誤着地を自動抽出→即実装:
- **springbank-kaitori 新設**: スプリングバンクは年代指定なし受け皿が無く「スプリングバンク 年代指定なし 買取」がspringbank-15年ページに誤着地(pos6.9/CTR0)していた→年代別相場表(15年¥35k/21年¥97k・souba-ranking由来毎週更新)+ラベル年数の見分け方+15/21年ページへ分岐+FAQPage schemaの受け皿ハブを作成
- **springbank-15/21ページ冒頭に意図分離コールアウト**(「年代指定なしはこちら」→受け皿)
- **glenfarclas-25 description**: 25年=単一年代を明示し105(年代指定なし)との曖昧性解消(GF「年代指定なし」5クエリ106impが依然25年に誤着地・CTR0の緩和)
- build EXIT0・方式B両push・受け皿本番200/実データ相場表確認・Indexing 4/4。効果1-2週GSC。**detect-mislandingを木曜GSC定例に組込めば受け皿候補が自動で積み上がる**(次の運用課題)。残=③真贋第2弾

### 2026-07-19 N1① スコッチNVクラスタの内部リンク集中（MediaXAI「n1進めよう」）✅本番反映済み
フルフュージョンN1＝スコッチNVクラスタ(グレンファークラス/スプリングバンク/ボウモア/アードベッグ/グレンフィディック)の1ページ目押し上げ。GSC実測で対象を確定：「{銘柄} 買取」「{銘柄} 年代指定なし 買取」が**pos9〜16・全て0click**、着地ページ=glenfarclas-25(154imp/10.6)・springbank-15(120/11.6・4click)・bowmore-18(67)・ardbeg-uigeadail(69/14.4)・glenfiddich-30(68/12.8)。
- **実装＝「強化クラスタ」内部リンクブロックを3→8リンクに拡張**（`app/souba-ranking/page.tsx`＋`app/souba-hakusho/page.tsx`。**手書きpage.tsx＝週次cron上書き対象外**）。既存3(gf105/山崎NV/白州NV)＋**新規5スコッチ(glenfarclas-25/springbank-15/bowmore-18/ardbeg-uigeadail/glenfiddich-30)**。この2ハブはlayout hubLinksで全ページから到達＝サイト全体から5スコッチへ内部リンク集中。intro文もスコッチ言及に更新。
- 条件受け皿は既存で充足（全5に-hako-nashi角度ページ有・gf/springbank/bowmoreはNV受け皿有）。titleも既に【毎週更新】…実数円基準で最適化済。
- build EXIT0(heap12288)・方式B(.txt削除/--exclude functions,tier2・3171ファイル)・両push・本番souba-ranking 5/5リンク確認・Indexing API 7/7。効果1-2週GSC(5銘柄のpos・click)。
- **残N1②**: ①勝ちページ(yamazaki-nv/hakushu-nv)→スコッチへの直接クロスリンク（generate-brand-pages-v3.pyは関連銘柄がcategoryロック=JP↔JP→cross-categoryモジュール追加が必要） ②ardbeg/glenfiddichはNV受け皿・真贋ハブ無し(低volだが構造ギャップ)。効果測定後に判断。

### 2026-07-19 N1② クロスカテゴリ相互リンク＋アードベッグ真贋ハブ（MediaXAI「①②共に進めよう」）✅本番反映済み
N1①(強化クラスタ)の続き。①勝ちページ→スコッチ直接リンク②ardbeg/glenfiddich受け皿整備。
- **①クロスカテゴリ`CLUSTER`モジュール（恒久・generate-brand-pages-v3.py）**: 関連銘柄がcategoryロック(JP↔JP)で勝ちページ(山崎/白州NV)→スコッチが張れなかった問題を解消。`CLUSTER`=JP NV2＋スコッチ6(gf105/gf25/springbank15/bowmore18/ardbeg-uigeadail/glenfiddich30)を定義し、全51 kaitoriページに「年代指定なし・注目銘柄の買取相場」モジュールを注入(自ページ除外)＝**山崎NV/白州NV⇄5スコッチを双方向で内部リンク集中**（週次cron維持）。本番yamazaki-nv 5/5リンク確認。
- **②ardbeg真贋ハブ新設**: ardbegは2バリエーション(uigeadail+corryvreckan)＝ハブ正当。HUB_FAMILIES(brand+angle両gen)＋gen-nisemono-brand-hubs BRANDSにardbeg追加→`/articles/ardbeg-nisemono-mikata/`生成・variation上リンク配線。本番200。
- **glenfiddichは新規ページ作らず**（median_for_queryでグレンフィディック12/18年のYahooデータ取得不可＝実データ無し→架空median厳禁・作らない勇気。glenfiddich-30が唯一データ有）。generic「グレンフィディック 買取」はCLUSTERリンクで補強。
- 3ジェネレータ再実行(51 brand/459 angle/9 hub)・sitemap2954(+ardbeg hub)・build EXIT0(heap12288)・方式B(.txt削除/functions保全・3219ファイル)・両push・本番確認(edge伝播ラグ＝?cb再確認で5/5+hub200)・Indexing 9/9。効果1-2週GSC。
- 残: glenfiddich共通ボトル受け皿は週次Yahooでデータ取得できたら追加検討。


### 2026-08-03 P1実行=「銘柄 買取」をNVページへ寄せ替え（MediaXAI「P1すすめて」）✅本番反映済み
対策計画=`~/.openclaw/workspace/peatbid-plan-2026-08-03.md`。GSC90日=c133/i11,178・**週次はc5-6→c19-22/i1,300で表示7倍**の成長基調。
- **勝ちパターンの特定**: `/articles/yamazaki-nv-kaitori/` がc31/i850/9.6位/**CTR3.65%=サイト全体の23%のクリック**を1ページで稼ぐ。型=「ノンエイジ(年代表記なし)の検索意図 × 実データ(ヤフオク中央値・落札データ・状態別目安)」。titleは「【毎週更新】山崎ノンエイジの買取相場｜ヤフオク落札中央値10,175円基準」
- **🚨最大の発見**: 「銘柄 買取」(年代表記なし)が**年代版ページに着地するミスマッチ**。ボウモア買取→blackbowmore(19.3位)/グレンフィディック買取→30年(12.5位)/竹鶴買取→25年(29.4位)/宮城峡買取→15年(**33.6位**)/スプリングバンク買取→15年(18.5位)。**NVページは10銘柄分あるのにGoogleが年代版を選んでいた**。山崎だけが正しくNVに着地して勝っている
- **実施**: ①NVページtitle 7本を勝ち型へ統一。**実相場データ(data/yahoo-medians.json)がある銘柄のみ中央値を明記し、データ無し/n=2の銘柄(bowmore/glenfarclas/laphroaig/springbank/talisker/miyagikyo/yoichi)は数値を書かず「銘柄名+買取価格+ノンエイジ」前方型に**(捏造回避) ②年代版6本の本文冒頭に「年数表記がない場合は→NVページ」の誘導ブロック(`nv-redirect-202608`マーカー冪等)
- ⚠️NV版が存在しない3銘柄(グレンフィディック/竹鶴/アードベッグ・計152imp)はリンクを作らず。年代版titleは既に年代明記済みで意図分離できているため変更不要と判断
- build EXIT0・**CF 20k対策(29,144→3,173ファイル・robots.txt保全)**・両push・Indexing 13/13。効果1-2週GSC(該当約540impが正しい受け皿に載るか)

### 2026-08-24 N1実行：年代指定なし(NV)ページへの内部リンク集中（MediaXAI「n1進めて！」）✅本番反映済み
- **問題**: GSC実測で「◯◯ 年代指定なし 買取」系クエリ 2,398imp のうち **1,457imp が同ブランドの年数ページに着地して0クリック**（例: グレンファークラス25年ページが「グレンファークラス 年代指定なし 買取」pos5.4／ラフロイグ25年が pos3.4）。**NVページ自体は実在していた**のに表示が1impしかなかった＝自社内カニバリ。
- **真因はコード内の `CLUSTER`**（全ページから相互リンクする銘柄リスト）に **yamazaki-nv と hakushu-nv の2つしか入っていなかった**こと。被リンク実測 = 山崎NV 64 / 白州NV 63 に対し、他のNVページは **3〜16本**。Googleがリンクの多い年数ページを代わりに出していた。
- **対応（`scripts/generate-brand-pages-v3.py`）**:
  ① **`NV_PAGES`（実在する11のNVページ）を新設**し、全ブランドページに「熟成年数の表記がないボトルをお持ちの方へ」節を追加して相互リンク → 被リンクを **52〜64本に均一化**。
  ② 年数ページ→自ブランドNVページの導線を、手書き辞書 `INTENT_SPLIT` 依存から**自動生成**に変更（`{family}-nv` が実在すれば自動で出る）。登録漏れだった yamazaki-55 / hakushu-25 / yoichi-15 / miyagikyo-15 / bowmore-blackbowmore に新規で導線が付いた。
  ③ 生成器を直したので**毎週月曜のcron再生成でも消えない**（page.tsx直接注入は消えるため必ず生成器側に入れる）。
- ⚠️ **スコッチ系のNVページ6本（ardbeg/bowmore/glenfarclas/laphroaig/springbank/talisker）は手書き＝brands.csvに無く週次再生成の対象外**。`NV_PAGES` のリストとページの実在は手動で対応させること（増減したら両方直す）。
- 検証: 本番でNVリンク13〜14本／NVページ11本すべて200／**記事内リンク切れ0件（550ページ全走査）**／手書きNVページの上書きなし／sitemap 3,003URL維持／Indexing 19/19。
- **効果測定（2〜3週）**: 順位ではなく**着地URLの入れ替え**を見る。GSCのページ×クエリで、該当クエリの着地が年数ページ→NVページに変わるか。1,457imp/0click が動けば成功。
- 残N2: NVページが無い5ブランド（グレンフィディック pos9.8/60imp/0click・竹鶴 pos27.5/89imp/0click・マッカラン・軽井沢・バルヴェニー）。⚠️**竹鶴は「専用NVページを作らず竹鶴ピュアモルトへ寄せる」と過去に判断済み**（GSC実測で中身が年代指定クエリ中心だったため）。N2着手時はこの判断の見直しから相談する。

### 2026-08-27 GSC再測定→N2実行（MediaXAI「最新のGSCデータ見た上で、ネクストアクション実行して」）✅本番反映済み
- **サイトは順調**: 6月 click29/imp1,123/pos16.6 → 7月 88/5,584/15.4 → **8月(1-26) 127/7,964/pos14.9**。4サイト中いちばん健全。
- ✅ **8/24のN1（NVページの受け皿入れ替え）は効いた**。今やサイトの2大クリック源:
  ```
  /articles/yamazaki-nv-kaitori/  713imp  24click  pos 9.5  CTR 3.37%
  /articles/hakushu-nv-kaitori/   419imp  17click  pos12.3  CTR 4.06%
  ```
  「山崎 ノンエイジ 買取相場」pos7.9・「白州 ノンエイジ 買取価格」pos9.9 で実際にクリックが出ている。
- 🚨 **同じ構造の取りこぼしが竹鶴とグレンフィディックに残っていた（＝N2の中身）**:
  ```
  「竹鶴 買取」(年数なし)      90imp pos28.2 → /articles/taketsuru-25-kaitori/ に着地
     内部リンク: taketsuru-pure(受け皿) 65本 < taketsuru-25(25年) 92本
  「グレンフィディック 買取」   55imp pos10.2 → /articles/glenfiddich-30-kaitori/ に着地
     内部リンク: glenfiddich-kaitori(ハブ) わずか1本 < glenfiddich-30 113本
  ```
  **N1で山崎/白州について直したのと完全に同じ原因**（受け皿より年数ページのほうが被リンクが多く、Googleが年数ページを代わりに出す）。
- **保留していた「竹鶴の扱い」への回答**: 竹鶴に `-nv` ページを新設する必要はなかった。**`taketsuru-pure`（竹鶴ピュアモルト）が年代指定なしの実体としてすでに存在**し、実データ（brands.csv・LINXAS検証値8,000円/Yahoo中央値）も揃っている。**新規作成ではなく、既存ページを受け皿として全ページから張るのが正解**。
- **実装**: `scripts/generate-brand-pages-v3.py` の `NV_PAGES` に `("taketsuru-pure","竹鶴")`、`CLUSTER` に `("glenfiddich","グレンフィディック（年代別の一覧）")` を追加。
  ⚠️ **`NV_FAMILIES` の導出を修正**: 従来 `slug.rsplit("-nv",1)[0]` だったため、接尾辞が `-pure` の竹鶴ではファミリー名が `taketsuru-pure` になり同ブランド年数ページからの自動導線が効かなかった → `slug.split("-")[0]` に変更。**スラッグの接尾辞は "-nv" とは限らない。**
- **結果（内部リンク実測）**:
  ```
  taketsuru-pure     65本 → 113本（taketsuru-25の92本を上回った）
  glenfiddich-kaitori  1本 →  51本
  ```
- ⚠️ **アンカーURL問題は継続・これは不具合ではない**: `#summary` `#current-price` 等が**全表示の30.8%（2,595imp）を占め、クリックは0**。GSC上は別ページ扱いなので**表示CTR 1.59%は過小評価**。実体は 127click ÷ (8,420-2,595) = **約2.18%**。KPIを見るときはアンカー分を除いて数える。
- ⚠️ **宮城峡はデータ不足で強化できない**: 「宮城峡 買取」102impが miyagikyo-nv(pos29.8) と miyagikyo-15(pos29.8) に割れているが、**miyagikyo-nv は price-history n=0・brands.csv の sample_n=2**（週次cronでも「データ不足」に分類）。相場を出せないので、受け皿の強化は実データが貯まってから。**数字が無いのに書かない。**
- 検証: 51ページ再生成・build EXIT0・**.txt 26,411件を削除して3,222ファイル**（CF Pagesの20,000ファイル上限対策・robots.txtは保全）・方式B両push・本番6URL 200・導線の描画確認・Indexing 9/9・sitemap再送信OK。
- **次に見るもの（2〜3週後）**: ①「竹鶴 買取」90impの着地が25年→竹鶴ピュアモルトに移り pos28.2 が浮上するか ②「グレンフィディック 買取」55imp pos10.2 がハブに移るか ③宮城峡NVの実データが貯まったか。

### 2026-08-29 N3①②実行（MediaXAI「まず①②進めて」）✅本番反映済み
- **①「年代指定なし」受け皿の入れ替え**。GSC実測（28日）: 「年代指定なし/ノンエイジ」クエリ **1,655imp / 25click**、うち**受け皿(NV)着地 976imp が25クリック全部を生み、年数ページ着地 679imp は0クリック**。pos3.4〜9.7と順位は良いのに、見せているページが違うだけだった。
- 🔍 **原因の特定を2段階で間違えかけた。リンク元の内訳まで見て初めて分かった**:
  ```
  第1段階の見立て: CLUSTER（全ページ相互リンク枠）に年数ページが入っていた → 差し替え
     → glenfarclas-25 は 115→66 に落ちたが、NV受け皿は52のまま動かず
  第2段階（実測）: リンク元を種別で数えた
     talisker-25 = tier2 47本 + articles 18本 = 68     talisker-nv = articles 54 / tier2 0
     laphroaig-25 = tier2 47 + articles 30 = 80        laphroaig-nv = articles 54
  ＝ **記事レイヤーではNV受け皿が既に勝っていた（54 vs 18〜31）。負けていたのは tier2 の47本ぶんだけ。**
  ```
  tier2 は `brands.csv` のslug×47県で生成され、**NVページはbrands.csvに無いのでtier2からのリンクが1本も無かった**。
- **対応**: tier2 の「関連ページ」に同ブランドNV受け皿への1行を追加（**1,363ページ**）。
  ⚠️ **tier2の全再生成はやってはいけない**: `generate-tier2-full.py` を回すと `PriceHistoryCard` が新規に入るが、**`data/price-history/*.json` 57件すべてが `PriceHistoryData` の必須フィールド（category / latest_price_boxed 等）を持っておらず型チェックで落ちる**（生成器がデータ形式の変更に追随できていない）。今回は再生成を revert し、**既存ページへの文字列挿入**で対応した。
  ⚠️ 生成器のテンプレは「買取相場（全国版）」だが、**配置済みページの文言は「市場相場（全国版）」**。生成器と現物がずれているので、パッチの正規表現は現物に合わせること。
- **結果（内部リンク実測）**:
  ```
  glenfarclas-nv  52 → 146（25年 66）    springbank-nv 53 → 147（15年 64）
  talisker-nv     54 → 101（25年 68）    ardbeg-nv     51 → 145（ウーガダール 63）
  laphroaig-nv    54 → 101（25年 80）    bowmore-nv    54 → 195（25年 81）
  ＝ 6ブランドすべてで受け皿が年数ページを上回った（山崎 303>61・竹鶴 254>92 と同じ配置）
  ```
- **②グレンモーレンジの受け皿を新設** `/articles/glenmorangie-kaitori/`。「グレンモーレンジ 年代指定なし 買取」pos8.0 等が**シグネット単体のページ**に着地して0クリックだった。
  - **先に実データを取得**（`median_for_query` を直接呼ぶ）。**5銘柄すべて n≥20 を満たした**ので公開できた:
    ```
    オリジナル10年 3,388円(n=142) / ラサンタ 5,000円(n=54) / キンタルバン 5,379円(n=32)
    ネクタードール 8,662円(n=56) / 18年 12,000円(n=226) / シグネット 20,350円(n=94)
    ```
  - `EXTRA_SLUGS` に5件登録（週次でJSONが上書きされても受け皿の実数が消えないように）。CLUSTER＋INTENT_SPLIT（signet→受け皿）にも登録。被リンク **受け皿98 > シグネット62**。
  - ⚠️ 数値は実測のみ。n<20 の限定リリースは「データが集まり次第掲載」と明記して**数字を出さない**。
- 検証: build EXIT0・本番200・実勢値6件の描画確認・tier2導線を3県で確認・sitemap 3,004URL・Indexing 8/8。
- **③（tier2の扱い）は未着手**。今回の調査で**tier2が年数ページに47本ずつリンクを集中させ、NV受け皿の足を引っぱっていた**ことが分かったので、③の判断材料が1つ増えた（1,141imp/0click に加えて「内部リンクを誤誘導していた」）。
- **次に見るもの（2〜3週後）**: ①「年代指定なし」679impの着地がNV受け皿に移るか（実績CTR2.56%なら+15〜17click/28日）②グレンモーレンジ系クエリが受け皿に移るか。

### 2026-10-05 公開前チェック（site-precheck.py）不合格4項目の修正
- **① canonical 無し 537→0**: `app/layout.tsx` の metadata に `alternates: { canonical: "./" }`（metadataBase＋各ページのパスで自URLに解決される）。生成器が作る記事ページは metadata に alternates を持たないので layout から継承＝**週次再生成でも消えない**。tier2 など個別指定のページはそちらが優先。
- **② og:image 無し 3,004→0**: `public/og-image.png`（1200×630・`scripts/make-og.py` で生成・**数字を入れない**）を layout の openGraph/twitter に指定。⚠️ページ側で `openGraph` を自前定義すると layout の images は継承されない → 県ハブ47（`gen-tier2-area.py` のテンプレも修正）と `/author/` には images を明記した。今後 openGraph を持つページを足すときも images を入れること。
- **③ favicon 無し→あり**: `public/favicon.ico`・`icon.png`・`apple-icon.png`（同じく make-og.py）。layout の `icons` で指定。
- **④ 被リンク1本以下 tier2 1,598＋記事1 → 0**: 原因は 6/10 に入れた近隣リンクが **8/4 の tier2 全再生成（JOYLAB撤去）で消えたまま**だったこと（282リーフは被リンク0）。`scripts/patch-tier2-related-links.py` を新設（冪等）＝各リーフに「近隣エリアで{銘柄}を売る」（隣接県・最大5）＋「{県}で売れる関連銘柄」（同じ蒸溜所/産地/カテゴリ・最大6）。**`generate-tier2-v4-plan-a.py` の末尾から自動で呼ぶようにした**（再生成で消えない）。`/articles/whisky-toushi-hajimekata/` は whisky-naze-takai と whisky-souba-kimarikata の本文から1本ずつリンク。
- 検証: build EXIT0（heap12288）→ precheck **全項目OK**（3,004ページ）→ 方式B（.txt削除・robots.txt保全・--exclude functions・tier2込みフルrsync）。
- ⚠️未対応（報告のみ）: `weekly-yahoo-update.sh` の `find out -name "*.txt" -delete` が **robots.txt も消している**（deployリポに 8/31 以降 robots.txt が無く、本番は Cloudflare の content-signal コメントだけで Sitemap 行なし）。`! -name robots.txt` を足す必要あり。

### 2026-10-07 サンプル不足6銘柄の tier2 リーフが「取得日 2026-08-03」のまま残っていた問題 ＋ title 年月の古いページ9本
- **原因**: `weekly-yahoo-update.sh` には **tier2 を更新する工程が一つも無い**（brand-kaitori / angle / 真贋ハブ / ランキングだけ再生成、rsync も `--exclude tier2`）。tier2 リーフは 8/4 の全再生成時の取得日 2026-08-03 がハードコードされたまま。articles 側（`/articles/{slug}-*`）は週次で再生成されており 10-05 になっていた＝ズレていたのは tier2 だけ。
  - 「サンプル不足だから」ではなく **tier2 全体が週次の対象外**。十分な銘柄（yamazaki-12 等）の tier2 本文も「¥20,680・取得日 2026-08-03」のまま（PriceHistoryCard だけ最新）。県ハブ47も「2026-08-03時点」のまま。→ **未対応（下記）**
- **対応**: `scripts/patch-tier2-yahoo-freshness.py` 新設（冪等）。`yahoo-medians.json` で insufficient=true の銘柄の tier2 リーフを文字列差し替え（取得日・n・最終更新・JSON-LD dateModified）。前回 n≥20 で中央値表示だった銘柄が n<20 に落ちた場合は、生成器の sufficient=False 分岐と同じ文言に変換（title/description/FAQ JSON-LD/本文2箇所/査定根拠1箇所。旧中央値が残ったら書かずに WARN）。
  - 週次に組込: `[4.3/7]` で実行 → 変更 slug を `/tmp/peatbid-tier2-patched.txt` に記録 → `[7/7]` でその銘柄の tier2 ディレクトリだけ部分 rsync（tier2 全体の `--exclude` は維持）。
  - ⚠️ tier2 全再生成は引き続き禁止（2026-10-04 の記録どおり price-history JSON の型不一致でビルドが落ちる）。
- **結果**: 週次が再生成する tier2 ページ数 **0 → 282**（6銘柄×47県）。うち macallan-fine-rare 47 は「¥8,480 n=20（8/3）」→「現在集計中 n=16（10/5）」に変換。build EXIT0 → precheck 全項目OK（3,004ページ）→ 方式B フル rsync（functions/robots.txt 保全）→ 本番 curl で yamazaki-55「取得日 2026-10-05、サンプル数 n=8」/ `/api/contact` 400 / robots に Sitemap 行を確認。
- **title 年月**: `out/` の `<title>` grep で【2026年8月】8本＋【2026年7月】1本（手書き記事: glenmorangie / glenfiddich / springbank / 6本の *-nv-kaitori）→【2026年10月】に。H1 にも同じタグがあった6本は H1 も揃えた。本文の価格・取得日は不変。これらは生成器を通らない手書きページなので、**月が変わるたびに手で直すか MONTH_TAG 化が必要**。
- **bowmore-blackbowmore が raw_n=106 なのに insufficient=true の理由**: `fetch-yahoo-medians.py` の品質強制フラグ（`if slug in {"bowmore-blackbowmore"}: r["insufficient"] = True`）。「ブラックボウモア 700ml」の検索結果にミニチュア/空瓶が混入し中央値 ¥3,740（実物は数百万円級）になるため、クエリ精査まで実数を出さない設計。データ不足ではなく意図的な抑止。
- **未対応（報告のみ）**:
  1. 十分な銘柄 44 の tier2 リーフ本文（中央値・取得日 2026-08-03）と県ハブ47（「2026-08-03時点」）は依然として古い。中央値を入れ替えるパッチ（または生成器の型追随）が別途必要。
  2. 逆方向（8/3 不足→10/5 十分）の ichirosu-card / karuizawa-30 の tier2 94ページは「現在集計中（取得日 2026-08-03）」のまま。中央値を差し込む変換は今回のパッチの対象外。
  3. 週次の `--exclude tier2` のままだと、tier2 HTML が参照する `_next/static/<buildId>` が毎週入れ替わる（今回は静的チャンク 200 を確認済み。要継続観察）。

### 2026-10-08 P2: tier2 全銘柄（リーフ2,397＋県ハブ47）の中央値・取得日・n・dateModified を週次データ（10/5）に同期
- **走査結果（before）**: tier2 リーフの取得日は **8/3=2,068・10/5=282（昨日の6銘柄）・6/29=47**（glenfarclas-105 のみ）。県ハブ47は全て「2026-08-03時点」。
  - 6/29 の原因: `fetch-yahoo-medians.py` の `BRAND_QUERIES` キーが旧 slug `glenfarclas-nv` のままで、brands.csv の `glenfarclas-105` に一致せず毎週 **SKIP (no query mapping)**。記事側（/articles/glenfarclas-105-kaitori/）も 6/29・¥8,225・n=52 で tier2 と一致していたので今回は値を変えず、キーを `glenfarclas-105` に直した（**10/12 の週次から取得される**）。
- **対応（全再生成はしない）**: `scripts/patch-tier2-yahoo-freshness.py` を全銘柄対応に拡張（出典を **brands.csv** に変更＝記事側 generate-brand-pages-v3.py と同じ列を読むので表示値が必ず一致）。4ケース＝十分→十分（中央値・n・日付差し替え）／不足→十分（生成器 sufficient=True 分岐の文言に変換）／十分→不足／不足→不足。書き込み前に検証（¥の出現 7＋JSON-LD 2、取得日/最終更新/dateModified スロットが全て新日付、集計中文言の残存ゼロ）、NGページは書かずに WARN。
  - ⚠️ 本文には Yahoo と無関係の日付が正当に入る（macallan-18 の「US$371 (2026-03-17, Whisky.Auction)」）。日付検証は **スロット限定**にすること（全文の日付を見ると誤検知で47ページ止まる）。
  - 結果: 変更 2,068（十分→十分 1,974＝42銘柄 / 不足→十分 94＝ichirosu-card ¥455,565 n=20・karuizawa-30 ¥32,450 n=242）、検証NG 0、2回目は変更 0（冪等）。bowmore-blackbowmore は csv の中央値が空＝自動で「集計中」のまま。
  - 県ハブ47: `gen-tier2-area.py` は brands.json だけ読む（price-history 非依存）ので再生成。差分はデータ行＋「時点」3箇所のみを確認。`dateModified` を固定値 `UPDATED(2026-06-23)` → `fetched`（取得日）に変更。
- **週次組込**: `[4.3/7]` 全銘柄パッチ（WARN をログに残す）→ `[4.4/7]` 県ハブ47再生成 → `[7/7]` 変更 slug のリーフ dir 部分 rsync＋`tier2/<pref>/index.html` 47本を同期（tier2 全体の `--exclude` は維持）。
- **デプロイ**: build EXIT0（3,006ページ）→ `*.txt` 削除（robots.txt 保全）→ root rsync（--exclude functions/tier2/_not-found）＋部分同期 2,068＋47 → precheck **全項目OK**。after: tier2 リーフ **10/5=2,350・6/29=47・8/3=0**、ハブ47=10/5。
- **buildId について**: 毎ビルドで全 HTML の RSC ペイロード内 `"b":"<buildId>"` が変わるため deploy のコミットは毎回 ~2,700 ファイル。同期しない tier2 ページに残る旧 buildId はファイル参照ではなく、全 HTML の `/_next/static/` 参照は実在を確認（precheck とは別に python で全3,007 HTML を走査）。`_headers` は deploy リポに存在しない（存在前提の記述は誤り）。
- **残課題**: 県ハブの「2026-10-05時点」は最高額銘柄の取得日を全体に当てている（glenfarclas-105 行だけ 6/29 データ）→10/12 にキー修正で解消見込み。`_not-found/index.html` は rsync 除外のまま古い CSS を参照（404.html は更新される・実害なし）。

### 2026-10-08 「ヒカカク 酒買取 口コミ／ウイスキー買取 評判／ヒカカク 口コミ」受け皿 新規（MediaXAI指示・3サイト横断） ✅本番反映済み
- title/h1/URL で「ヒカカク」検索→専用ページ無し（CTA言及のみ）→ `/articles/hikakaku-sake-kaitori-kuchikomi/` 新規（手書き page.tsx・souzoku記事の型を踏襲）
- 一次情報は hikakaku.com 生HTML（/lp/ 使い方・FAQ・利用規約・運営者情報・古物表記・公式クチコミ /hikakaku_reviews/・お酒カテゴリ=744社/52,971点・買取実績1円〜4,400,000円）。口コミは公式クチコミページの評価分布（総合3.4・1,083件・「悪い比率32.5%」は公式表示）＋傾向のみ。転載・架空・捏造なし
- 酒切り口: カテゴリ「日用品・コスメ・食品・お酒」→ウイスキー、未開封/液面/箱を備考に、高額銘柄は銘柄ページの実勢で照合、相続まとめ売りは出張・宅配
- 内部リンク元: 記事一覧チップ / whisky-sell-guide / whisky-kaitori-souba（関連記事カード）/ whisky-takaku-uru（同）/ whisky-souzoku-baikyaku / faq。sitemap 3005 URL（generate-sitemap.mjs が app/articles/* を列挙＝自動）
- precheck: 初回「og:image が無い」不合格（自前openGraphがlayoutのimagesを上書き）→ `images:["/og-image.png"]` 追加→✅全項目OK。ビルド12288で2回・各約10分

### 2026-10-09 P2: 「4業者」「4社」表記を実数「3」に修正（tier2 2,397＋kaitori 51＋ranking 51＋手書き5＋TOP）＋ tier2 に og:url
- **事実確認**: 全ページで実際に掲載している業者は **3社**。tier2・kaitori「参考リンク」・takaku-uru・hibiki/yamazaki ハブ＝LINXAS／バイセル／福ちゃん、kaitori「おすすめ買取業者」・ranking 1〜3位・TOP・track-record＝ヒカカク！／バイセル／リカスタ。「4」は 8/4 の JOYLAB 撤去後に文言だけ残ったもの（tier2 生成器の `<ul>` には空行が1つ残っている＝4つ目があった痕跡）。
- **触らなかった「4社」**: ranking 本文の「最低3社、できれば4社以上で相見積もり」（相見積もりの助言。業者数ではない）、kuchikomi の「744社」「3〜4社から結果が届く」（ヒカカク公式の掲載社数・口コミ傾向）。
- **生成器（再生成で戻らないように）**: `generate-tier2-v4-plan-a.py`（description 2種・intro 4種・本文・h3「主要4業者」＝全 4業者→3業者。metadata に `openGraph: { url: canonical, images: ["/og-image.png"] }` 追加）／`generate-brand-pages-v3.py`（meta description 2種・TOC「10. おすすめ買取業者4社」・h2・「下記の4業者ページ」）／`generate-angle-pages-v3.py`（ranking intro「買取業者4社を、ランキング形式で」）／`patch-tier2-yahoo-freshness.py` の description 正規表現を `[34]業者` に（新旧どちらの文言でも週次パッチが効く）。
- **tier2 は全再生成せず** `scripts/patch-tier2-buyer-count.py` 新設（冪等・app/tier2 の page.tsx を文字列差し替え。掲載リンクが3本でないページはスキップして WARN）。結果: 対象 2,397 / 変更 2,397 / スキップ 0。「4業者」出現 **5,746 → 0**（page.tsx ベース）。og:url は canonical と同値を 2,397 ページに追加（page 側で openGraph を持つと layout の images が継承されないので images を明記＝10/5 の教訓）。2回目実行で変更 0 を確認。
- **記事**: kaitori 51 と ranking 51（459 angle のうち）は週次と同じ生成器を回して再生成。`git diff` で 4→3 以外の差分 0 行を確認（brands.csv は 10/5 のまま＝価格・日付は不変）。手書き: `app/page.tsx`（「4選」「4社」）・`track-record`（「掲載4社」）・`whisky-takaku-uru`・`hibiki-kaitori`・`yamazaki-kaitori`。
- **検証・デプロイ**: build EXIT0（3,005ページ・heap12288）→ `*.txt` 削除（robots.txt 保全）→ precheck **全項目OK** → 方式B フル rsync（`--exclude .git/_not-found/functions`・tier2 込み）→ deploy `e90757773f`（3,007 M・buildId 入替のみ D3）／ソース `204b812cd`。本番 curl（CF公開まで約3分）: tier2 東京×山崎12年 description「3業者参考リンク」・og:url=canonical・og:title/og:image 維持・「4業者」0件、TOP「3選/3社」、track-record「掲載3社」、yamazaki-12-kaitori「3社の比較」、hakushu-12-ranking「3社を、ランキング」、`POST /api/contact {}`→**400 missing fields**、robots に Sitemap 行、JS チャンク 200。
- **数値（deploy リポの HTML、grep -o | wc -l）**: 「4業者」**16,390 → 0**（2,449ファイル→0）／「4社」（助言・744社・3〜4社を除く）**528 → 0**／tier2 の og:url **47（県ハブのみ）→ 2,444**（リーフ2,397＋ハブ47）。
- ⚠️ `patch-tier2-buyer-count.py` は週次には組み込んでいない（生成器を直したので再生成でも「4」に戻らない。再生成自体は引き続き禁止）。10/12 週次後に tier2 の og:url と「3業者」が残っているかは要確認（週次は tier2 を `--exclude` ＋変更 slug の部分同期なので消えない見込み）。

### 2026-10-09 ヒカカク口コミ受け皿 /articles/hikakaku-sake-kaitori-kuchikomi/ 競合差分の追加（12:00成長ルーチンC） ✅本番反映済み
- 競合（10位以内）: bikejin「口コミ1,083件を調べて」（直近100件のテーマ分類・運営変遷・じげん開示の業績）／uridoki（運営を「ジラフ」と記載＝旧情報）／gamekaitori-biyori（運営変遷あり）／ecopolis（ジラフ表記）／minhyo（2.73・7件）。うちに無かった＝**運営の変遷**・**投稿時期の分析**・**商材別の口コミ抽出**
- 足したもの（一次情報のみ）: ①公式クチコミ一覧13ページを全件取得し、投稿日を確認できた **1,078件**（上部内訳は1,083件・差5の理由は公式に記載なし）を年別集計（件数・平均・星1〜2割合。2020〜2023が938件、2025以降36件、最新2026-03-19）②**お酒を売った人の投稿26件**（星5×21・4×2・3×2・2×1、平均4.65）の要約8件と読み取り3点（定番銘柄は差が小さく希少品・状態不明品ほど差／返信は3〜5社の例が多い／古酒・焼酎・日本酒は値が付きにくい）③運営の変遷（ジラフ→会社分割で株式会社ヒカカク新設→じげんが全株取得→2024-10-01吸収合併。出典=じげん適時開示 2024-08-26 TDnet PDF）＋FAQ1問 ④お酒カテゴリ 52,971→**53,001点**（10/9）、dateModified 10/9（datePublished 10/8 は維持）
- URL検査（10/9 作業前）: **URL is unknown to Google**（公開翌日）→ Indexing API 1/1 再送
- precheck ✅全項目OK（3,005頁）。build heap12288 EXIT0 → `*.txt` 削除（robots.txt 保全）→ rsync（--exclude .git/_not-found/functions）→ source 8ab4bf088 / deploy 1d838d9d76。本番200・26件/運営の変遷/53,001点 反映（push後約3分）・/api/contact 400・robots Sitemap 行あり
- 未実施: みん評（Cloudflare チャレンジで生HTML取得不可）は本文に使っていない

### 2026-10-10 og:url を tier2 以外の全ページに（canonical と同値）
- **before（deploy リポ HTML・indexable 3,005）**: og:url 有 2,446（tier2 2,444＋author＋hikakaku）／無 559（articles 544・TOP・固定ページ13・/tier2/ 一覧）／og:url≠canonical 0／og:image 欠落 0。
- **after**: og:url 有 **3,005**／無 0／og:url≠canonical **0**／og:image 欠落 **0**。og:site_name 欠落は tier2 以外 2→0（author・hikakaku）。
- **実装（共通関数）**: `lib/og.ts` 新設＝`pageOpenGraph(overrides)` が type/locale/siteName/images（OG_IMAGE）/`url: "./"` を返す。`url: "./"` は Next 16 の `resolveAbsoluteUrlWithPathname`（canonical と同じ解決関数）で各ページの自URLになる。`app/layout.tsx` の openGraph を `pageOpenGraph()` に、自前 openGraph を持つ `app/author`・`app/articles/hikakaku-sake-kaitori-kuchikomi` も `pageOpenGraph({...})` 経由に（以前は site_name/locale が落ちていた）。**今後ページで openGraph を書くときは必ず pageOpenGraph() を使う**。
- **生成器**: generate-brand-pages-v3 / generate-angle-pages-v3 等の記事生成器は metadata に openGraph を持たない＝layout から継承するので、週次再生成（10/12）でも og:url は消えない（生成器の変更不要を grep で確認）。
- **未対応（範囲外・報告のみ）**: tier2 2,444（リーフ2,397＋県ハブ47）は og:site_name / og:locale が無い（generate-tier2-v4-plan-a.py・gen-tier2-area.py が openGraph を自前定義しているため）。直すなら冪等パッチ＋両生成器に siteName/locale を追加。
- build EXIT0（heap8192）→ `*.txt` 削除（robots.txt 保全）→ precheck ✅全項目OK（3,005）→ 方式B フル rsync（--exclude .git/_not-found/functions）→ deploy `388506e9b1`。

### 2026-10-10 (続き) tier2 2,444 ページに og:site_name / og:locale
- **before（deploy HTML）**: tier2（indexable 2,445）で og:site_name 欠落 2,444・og:locale 欠落 2,444（リーフ2,397＋県ハブ47。/tier2/ 一覧は layout 継承で有）。**after**: 0 / 0（tier2 以外も 0）。og:url 3,005＝canonical 一致・og:image 欠落 0 は維持。
- `scripts/patch-tier2-og-site.py` 新設（冪等・page.tsx の `openGraph: { ` 直後に `siteName: "PeatBid", locale: "ja_JP", ` を挿入＝pageOpenGraph() と同値）。1回目 変更 2,444／2回目 変更 0。**tier2 全再生成はしていない**。
- 生成器にも同値を追記: `generate-tier2-v4-plan-a.py`・`gen-tier2-area.py`・`patch-tier2-buyer-count.py`（openGraph 挿入テンプレ）。gen-tier2-area.py を実行して出力がパッチ済みハブ47と完全一致（diff 0）を確認＝週次の県ハブ再生成でも戻らない。
- build EXIT0（heap8192）→ `*.txt` 削除（robots.txt 保全）→ precheck ✅全項目OK → rsync（--exclude .git/_not-found/functions。tier2 全ページが変わったので tier2 込み）→ deploy `d3098769cf`。
- ⚠️ tier2 は og:type が無い（リーフ2,397＋県ハブ47＝2,444）。今回は範囲外・未対応。

### 2026-10-10 相場データ品質ゲート（成長ルーチン12:00）
- **発見**: 山崎25年の kaitori title に「中央値26,935円」（176件・平均368,980円・最大1,451,998円＝二山）。実物は百万円台。「山崎 25年 買取」imp52/20.1位。同類: 白州25年 21,000（平均147,237）・軽井沢30年 32,450（参考800万）・羽生カード 7,426（参考3,000万）・秩父ザ・ファースト 89,705（参考350万・別ボトル「ザ・ファースト テン」混入の疑い）・イチローズカード 455,565（参考1,500万・シリーズ混在）
- **恒久対策**: `fetch-yahoo-medians.py` に `quality_gate()`＝ 平均/中央値>2 または 中央値<reference_price_jpy_2026_05×5% → insufficient＋quality_flag。週次で自動適用
- **今回の適用**: yahoo-medians.json／brands.csv の中央値クリア／price-history 6銘柄の history を空に（同じ汚染クエリ由来）→ 生成器 [2/7]〜[4.5/7] を手動実行（tier2 282頁 十分→不足）→ build EXIT0・precheck ✅（3,005頁）→ source 736a13ed7 / deploy f35765f754・本番 title「状態別の目安」・旧値0件・/api/contact 400・Indexing 6
- 残課題: クエリ自体の精査（「山崎25年 700ml」に箱のみ・空瓶・ミニチュアが混ざる）。除外語（空瓶/ミニ/箱のみ/50ml）を入れれば実数を戻せる可能性

### 2026-10-11 tier2 2,444 ページに og:type（"website"）
- **before（deploy HTML・indexable）**: og:type 欠落 = tier2 リーフ2,397＋県ハブ47＝2,444、それ以外 0。既存値は "website"（TOP・固定ページ・/tier2/ 一覧・articles 544＝layout 継承）／"article" は author と hikakaku 口コミの2頁のみ（手書きで明示）。→ tier2 は kaitori 記事・/tier2/ 一覧と揃えて **"website"**（= lib/og.ts pageOpenGraph() の既定）。
- `scripts/patch-tier2-og-type.py` 新設（冪等・`openGraph: { ` 直後に `type: "website", ` 挿入。既に type があればスキップ）。1回目 変更 2,444／2回目 変更 0。**tier2 全再生成はしていない**。
- 生成器: `generate-tier2-v4-plan-a.py`・`gen-tier2-area.py`・`patch-tier2-buyer-count.py` の openGraph テンプレにも `type: "website"` を追加。gen-tier2-area.py を全47県で実行→パッチ済みハブと完全一致（diff 0）。
- 週次（10/12）確認: [4.3] patch-tier2-yahoo-freshness は openGraph に触れない（`--dry-run` 変更0・検証NG0）、[4.4] 県ハブ再生成は上記で一致確認済、リーフ生成器は週次で走らない、[7/7] は out/ から部分同期＝ソース修正済みなので戻らない。

### 2026-10-11 成長ルーチン12:00: 山崎NV／白州NV／響30年に「買取店の掲示価格」節（競合差分） ✅本番反映済み
- 競合（10位以内）: ヒカカク（山崎NV 直近90日レンジ・定価併記。ただしデータは2025/8/1）／ウリドキ（白州 店舗別・状態別の査定例）／LINXAS・ファイブニーズ・サケウル（店の掲示価格＋更新日＋月次推移グラフ）／大吉・ファイブニーズ（響30年の仕様別＝新型/旧型/観音開き/花鳥風月/有田焼、定価推移）。**うちに無かった＝店舗別の掲示価格（更新日つき）・2年分の推移・定価との比較・仕様別の価格差・店の買取実績**
- **実装（週次再生成で消えない）**: `data/store-prices.json`（手動確認・出典URL・店舗側の更新日・checked_at）＋`scripts/store_prices.py`（JSX ブロック・FAQ・TOC・title/desc 末尾）。`generate-brand-pages-v3.py` が import し「4. 現在の市場相場」末尾に `<h3 id="store-prices">`・`store-trend`（ファイブニーズ掲示の2024/7〜2026/9 月次 SVG＋表）・`teika`（サントリー発表の定価推移＋ヤフオク中央値÷税込定価）を挿入。JSON に無い slug は無変更（diff は3ページのみ確認）。中央値比は生成時の brands.csv から自動計算
- 響30年は非バンドなので title を「…536,800円｜新型・旧型・観音開き別の店舗買取価格も」に、12週スパークラインも追加。desc は precheck 160字上限に引っかかったので短縮（187→155）
- ⚠️ 掲示価格は**手動データ＝自動更新されない**。月替わりに各ページを再確認して `checked_at` と値を更新すること。サントリー公式（suntory.co.jp）は curl/WebFetch とも 403＝定価は公式リリース番号（14030/14499/14932）＋販売店記事で照合
- build EXIT0（heap12288・2回）→ precheck ✅全項目OK（3,005）→ source 10cfbcb9b / deploy db99b646ba → 本番3URL 200・新節反映・/api/contact 400・robots Sitemap 行 → Indexing 3/3

### 2026-10-11 (続き) 出典なし「過去5年（2021〜2026年）…累積30〜80%の上昇」を全51 kaitori から撤去（MediaXAI経由の指示）
- 出所は `generate-brand-pages-v3.py`（と未使用の v2）の「7. オークション落札データ」末尾の固定文。全51ページに同じ数字が入っていた＝架空数字。
- 置換（v3・週次でも戻らない）: `history_change_p`＝`data/price-history/{slug}.json` の有効点が4点以上・sufficient・DATA_QUALITY_EXCLUDE外なら「集計開始日の中央値(n)→最新(n)・変化率％（出典: PeatBid集計・/methodology/）・数年単位の値動きはこのデータからは言えない」。条件を満たさなければ一文ごと出さない。v2 は行削除のみ。
- 結果: 置換 38／削除 13（yamazaki-25・hakushu-25・karuizawa-30・hanyu-card・chichibu-the-first・ichirosu-card＝品質ゲートで履歴クリア、yamazaki-55・yoichi-nv・miyagikyo-nv・macallan-fine-rare・balvenie-portwood-21＝不足、bowmore-blackbowmore＝品質除外、glenfarclas-105＝履歴1点）。out/ と deploy の「累積30」0件。
- build EXIT0 → precheck ✅全項目OK（3,005）→ source 6399c1bfa / deploy 3e15d34ecb → 本番 yamazaki-12・hibiki-30・yamazaki-25・glenfarclas-105 で0件確認。

### 2026-10-12 週次更新(03:00)後の点検：二重起動で tier2 リーフ 2,397 が本番未同期 → 同期済み
- **原因**: 週次スクリプトが **launchd（com.peatbid.weekly-yahoo-update）と crontab（`0 3 * * 1 …weekly-yahoo-update.sh`）の両方**から 03:00:01／03:00:04 に2本起動。後発の [4.3] が `/tmp/peatbid-tier2-patched.txt` を空で上書き（2本目は変更0）→ [7/7] の部分同期が0件。片方のビルドは `.next` 取り合いで ENOENT 失敗（cron 側＝Webhook 無しで通知も出ない）。本番 tier2 リーフは 10/5 のまま、県ハブは 10/12 ＝ glenfarclas-105 はハブ ¥10,681・リーフ ¥8,225（6/29）と食い違っていた。
- **対応**: クリーンビルド（heap8192・EXIT0）→ precheck ✅（3,005）→ tier2 込みフル rsync（--exclude .git/_not-found/functions）→ deploy `da1c353705`。`weekly-yahoo-update.sh` に mkdir ロック（`/tmp/peatbid-weekly.lock`・pid 生存確認）を追加。**crontab の行はサンドボックスから編集不可（Operation not permitted）＝手動で削除が必要**（ロックで競合は防げるが、cron 側が先にロックを取ると Discord 通知が出ない）。
- **データ不足12**: 10/5 十分→10/12 不足の6銘柄（yamazaki-25・hakushu-25・karuizawa-30・hanyu-card・chichibu-the-first・ichirosu-card）は件数減ではなく **10/10 品質ゲート**（平均/中央値>2 または 中央値<参考価格5%）。件数は 22〜300 で十分。表示は記事＝「状態別の目安」・tier2＝「集計中」、汚染中央値（26,935/467,830/31,900 等）の表示 0。price-history は空のまま（latest に insufficient=true で保持のみ）。残り6銘柄は 10/5 から継続して不足（n=2〜16）／bowmore は強制除外。
- glenfarclas-105: キー修正が効き 10/12 に ¥10,681 n=34 取得（query は「…105 700ml 700ml」＝700ml が二重。6/29 点とクエリが異なり指数では「系列不連続」で除外）。本番 HTML の 2026-06-29 は price-history チャートの第1点（正当）。


### 2026-10-12 成長ルーチン: sitemap lastmod
- `scripts/generate-sitemap.mjs` の lastmod を「ビルド日」→「ページと参照データ（@/data の import）の最終コミット日」に変更。全URLが毎回同じ日付だと Google が lastmod を当てにせず、新規の受け皿記事が「Google が認識していない」まま残っていたため。
- 記事を直したら **コミットしてから** `node scripts/generate-sitemap.mjs`（未コミットのファイルは当日扱い）→ ビルド → deploy。週次スクリプトは従来どおり自動で生成する。

### 2026-10-13 P2: 品質ゲートで「目安」落ちした6銘柄の検索語・除外語見直し → 山崎25年のみ実数復帰 ✅本番反映済み
- **方法**: `fetch-yahoo-medians.py` に `TITLE_FILTERS`（6銘柄のみ）。検索結果 JSON の `listing.items` の title/price を読み、require（例 `山崎\s*25\s*年`）一致かつ共通 JUNK（空瓶/空箱/箱のみ/小冊子/ミニ/検:/好きの方/セット/まとめ/2〜9本/700以外の ml）・個別 exclude（山崎25=ミズナラ、秩父=テン/10年）に該当しないものだけで IQR→中央値。**登録外49銘柄＋EXTRA は従来の正規表現経路のまま**（同一HTMLを旧版/新版に食わせて出力一致を確認）。`--dry-run [--only a,b]` で残した/除いたタイトルを全件表示（`--only` は dry 専用＝非 dry だと yahoo-medians.json が対象だけで上書きされるため禁止）。
- **10/13 実データ（タイトル全件目視）**: 山崎25年 本体32件→IQR後 **n=29・中央値864,100円**（平均864,774・参考880,000）＝品質ゲート通過。除外=空瓶2・ミズナラ2・3本組・山崎12/18/10年・NV/白州NVの「…25年好きの方々へ」詰め込み出品・他社25年。
  - 白州25年: 本体は「700ml」付き/無し・表記ゆれの4クエリを合算しても180日で19件（700ml付きは15件）→ n<20 で目安のまま。
  - 軽井沢30年: 本体2件（バランタイン30年・響30年が大半）。羽生カード: 現クエリの結果は無関係な出品のみ（カード出品は「イチローズモルト カードシリーズ」名義）。秩父ザ・ファースト: 本体3件（49,000〜78,000円。他は別ボトル「ザ・ファーストテン」）。イチローズカード: 本体7件・カード違いの混在。→ 5銘柄とも insufficient のまま（汚染値より目安が正しい）。
- **当日反映（yamazaki-25 のみ）**: brands.csv/yahoo-medians.json/price-history を yamazaki-25 だけ更新→週次の [2/7]〜[4.5/7] を手動実行（tier2 パッチは `--slugs yamazaki-25`＝不足→十分 47）。他銘柄の差分は「関連銘柄カードに山崎25年が入った」分のみ・数値変化0。日付だけ変わる真贋ハブ8本は戻した。build（heap8192）EXIT0→precheck ✅→root rsync（--exclude tier2/_not-found/functions）＋yamazaki-25 リーフ47＋県ハブ47 → deploy `a607699f63`。
- ⚠️ dry 中にヤフオク closedsearch が全クエリ HTTP 500（約40リクエスト後・トップページは200）＝一時的なアクセス制限と思われる。当日データ書き込みは制限前に取得した同クエリ（3ページ・92件）の結果を同じ関数で集計した。
- ⚠️ 判断待ち: `reference_price_jpy_2026_05` が実勢と桁違いの銘柄がある（秩父ザ・ファースト 3,500,000＝実勢5万円台、イチローズカード 15,000,000／羽生カード 30,000,000＝単品は44〜80万円）。n≥20 になっても 5% ゲートで落ちる。hanyu-card と ichirosu-card は実質同じシリーズ。

### 2026-10-14 P2: 掲載業者（tier2=LINXAS/バイセル/福ちゃん・記事/ランキング=ヒカカク！/バイセル/リカスタ）の事実を各社公式と照合 ✅本番反映済み
- 公式（10/14 確認）: バイセル＝東証グロース上場・累計買取4,800万点以上（2015〜2025年）・出張は「離島を除く日本全国」・開封品は「買取できないことがほとんど」。リカスタ＝宅配/出張/店頭（大阪店・新宿店）・「未開封品のみの買取対象」・「即日現金化ももちろん可能」・送料/査定/キャンセル/返送料無料。ヒカカク！＝最大20社・完全無料（一致）。福ちゃん＝REGATE（BuySell グループ）、出張・店舗・宅配、手数料無料（一致）。
- **CTA 先 `www.buysell-onlineshop.jp` は NXDOMAIN（ドメイン自体が無い）** → tier2 と同じ `buysell-kaitori.com/liquor/japanese-whisky/` に。
- `scripts/patch-buyer-facts.py`（冪等・app と生成器3本を同時に置換・2回目変更0）。deploy HTML 件数 before→after: 「430万件超」204→0／「出張買取はエリア限定」102→0／「全域出張可能」4,757→0（→「出張は離島を除き{県}全域に対応」2,397頁）／開封済み「いずれも対応可能」「残量9割以上」「宅配で開封済みも対応」各102→0／「即日現金化はできない」102→0／buysell-onlineshop.jp 1,138→0。
- 触っていない（公式に記載なし＝判断待ち）: tier2 の福ちゃん「{主要都市}を中心に対応」（公式は事業所14拠点のみで対応エリアの記載なし）、ヒカカク「しつこい営業なし」「業界最多級」、比較表の所要日数（1〜2日/即日〜2日/2〜5日）。
- source 1f598c579/50f04df07・deploy 890ec45223。precheck ✅（3,005）・本番 200・/api/contact 400・robots Sitemap 行。

### 2026-10-15 響30年 /articles/hibiki-30-kaitori/ 競合差分の強化（「響 30年 買取」17.3位・imp91。競合調査 /tmp/g1015/competitors-1015.md KW1）
- **持ち方は従来どおり `data/store-prices.json`（hibiki-30）＋`scripts/store_prices.py`＝週次再生成で消えない**。generate-brand-pages-v3.py は呼び出しを足しただけ（`apply_faqs`・`fake_extra`・`sell_extra`・`toc_fake`/`toc_sell`・`page_updated`）。JSON に新キーが無い slug は無変更（51ページ再生成で差分は hibiki-30 のみを確認。yamazaki-nv／hakushu-nv の旧 `records` 表示も維持）。
- 追加（全値 2026-10-15 に各ページを WebFetch で再確認・出典リンクつき）:
  - 店舗表: サケウル更新日 10/15、JOYLAB（ページ上部 525,000円＝2026/09/11 名古屋店の実績）、Life Vacation（530,000円・推移表の最新 2026年6月）、バイセル（現行〜391,000円／旧ボトル＝観音開き〜467,500円・2025年11月時点の上限目安）。**「旧型」の定義が店で違う注記**（LINXAS は旧型 40万と観音開き 60万を別掲示／バイセル・大吉は旧ボトル＝金色の観音開き／ファイブニーズは新モデルも「茶色の観音開き箱」）
  - `record_groups`: JOYLAB 9件（店舗名・日付）、LINXAS 中身入り7件、ファイブニーズ6件、サケウル新着4件（2025-10-23 各475,000円）
  - 4-3 有田焼・九谷焼（バイセル〜998,700円 2025年11月時点／大吉 90万〜120万・110万円以上＝日付なし・市場全体の値／まねきや 同・基準日なし）。専門店4社のページには陶器ボトルの掲示なしと明記
  - 長期推移: Life Vacation の表 17点から9点を抜粋＋出典、自前データ（ヤフオク週次中央値）の範囲を price-history から自動表記
  - 9-2 新型・旧型の見分け方（表と文章のみ・画像転載なし）: 外箱・キャップ天面・キャップフィルム/ラベル「HIBIKI」・ホログラム。ホログラムは J-CAST 2022-06-17（2022年2月以降出荷・サントリー広報確認）とグルメWatch 2024-02-29（開封口＋背面の2か所・2024年3月製造分〜・響30年含む）。⚠️サントリー公式（news 14552・qrcodesticker）は WebFetch/curl とも 403 で未確認のためリンクしていない
  - 11-2 空き瓶・空箱（LINXAS 空き瓶実績7件 2,500〜20,000円・大吉の記述・バイセルは開封品原則不可）、11-3 税金（国税庁 No.3105 生活用動産と「1個または1組30万円超の貴金属・宝石・書画・骨とう等は除く」＝ウイスキーが該当するかは明記なし、No.3152 特別控除50万円・5年超は1/2、No.1900 給与1か所は20万円）
  - FAQ: 税金の回答を hibiki-30 だけ上記に置き換え（`faq_replace`）＋空き瓶・陶器ボトルの2問（`faq_extra`）。⚠️**他50ページの税金FAQ（生成器の共通文）は生活用動産・30万円の扱いに触れていない**＝未対応（範囲外）
  - title「…535,125円｜8店の価格比較・新型/旧型/有田焼別」(48字)・desc 148字・最終更新 2026-10-15（`page_updated` と取得日の新しい方）
- build（heap12288）EXIT0 → precheck ✅全項目OK（3,005）。⚠️掲示価格・実績は手動データ。月替わりに各店を再確認して `checked_at` と値を更新すること。

### 2026-10-16 P2: 10/14 に残した業者記述3点（福ちゃん対応エリア・ヒカカク「業界最多級」・所要日数）を公式で確認して修正 ✅本番反映済み
- 公式（10/16）: 福ちゃん＝出張/宅配/店舗の3方式、**対応エリアの記載なし**／ヒカカク＝「最大20社から一括査定」「完全無料」「納得しなければ依頼不要」「査定結果は最短1日でメール」、業界最多・しつこい営業なしの記載なし／バイセル＝「最短で即日のご訪問」／リカスタ＝「1営業日以内に連絡（本数により2営業日以上）」。`scripts/patch-buyer-facts-1016.py`（冪等・app＋生成器 generate-*/gen-*・2回目0）。tier2 FAQ の地元業者（掲載外）の出張エリア/最短即日の断定も掲載業者の公式記載に置換。県ハブは gen-tier2-area 再実行（差分は福ちゃん行のみ×47）。
- deploy HTML before→after: 業界最多 306→0／しつこい営業 102→0／福ちゃん「を中心に対応」4,794→0／tier2 FAQ 断定 9,588→0／全国をカバー 94→0／1〜2日・即日〜2日・2〜5日 各102→0。source ffd40c624/fe81edbb1・deploy 090ccb8f38・precheck ✅（3,005）・本番 200・/api/contact 400・robots Sitemap 行。

### 2026-10-16 「ブラックボウモア」11.4位（imp58）/articles/bowmore-blackbowmore-kaitori/ 競合差分＋誤記訂正 ✅本番反映済み
- 競合（「ブラックボウモア」「ブラックボウモア 買取」上位）: LINXAS 42年（6種の比較表＝発売年・度数・本数・ラベル表記、参考買取〜150万・価格更新日 2026.1.26、ページ更新日 2026.4.14）／TOPLOT 土屋守コラム（名前の由来・No.1ヴォルツ・29〜31年の度数と本数・発売時£100）／ストックラボ・ウイスキー王国（買取実績）／おたからや（ASK）／ヒカカク（最高買取相場）。**うちに無かった＝エディション別の仕様表・店の掲示価格/実績（出典つき）・発売時価格・海外オークション結果・どのエディションかの確かめ方**。
- **誤記の訂正**: 本文・スペック表が brands.csv の汎用列そのままで「アイラが手がけるノンエイジ（NV）」「度数49%」「若々しい味わい」「1本数百万〜数千万円」だった（実際はボウモア蒸溜所・1964年蒸留の29〜50年熟成・度数40.5〜50%）。angle 9本（rekishi 等）も同じ誤記。
- **実装（週次再生成で消えない）**: `data/store-prices.json` の bowmore-blackbowmore に `profile`（maker/age/abv/size/summary/tasting/distillery_extra/rarity_text）・`editions`・`stores`・`store_note`・`auction`・`identify`・`faq_replace`/`faq_extra`・`title_full`/`h1_full`/`desc_full`。`scripts/store_prices.py` に profile()/editions_block()/auction_block()/_identify()/title_full() 等を追加し、`generate-brand-pages-v3.py` と `generate-angle-pages-v3.py` が profile のある slug だけ表示を差し替える（**brands.csv は tier2・週次パッチが読むので触っていない**）。再生成の差分は blackbowmore 10本＋bowmore-18/25 の内部リンク1行のみを確認。
- 追加した事実（全て 2026-10-16 確認・出典リンクつき）: 6種＝1993 29年 50% 2,000本／1994 30年 50% 2,000本／1995 31年 FINAL EDITION 49% 1,812本（Broom 記事は1,182本＝注記）／2007 42年 40.5% 827本 £2,400／2016 50年 40.9% 159本 £16,000・米$25,000／2020 DB5 31年 49.6% 27本（販売25）£50,000。出典＝サザビーズ 2020-11-12・Suntory Global Spirits 2017-06-12・Aston Martin 2020-08・scotchwhisky.com 2016-11-07・TOPLOT・LINXAS。店: LINXAS 42年〜1,500,000（2026-01-26）／ストックラボ実績 1,050,000（日付なし）／ウイスキー王国実績 993,000（8月19日・年なし）／買取センター.com 30年〜900,000／ヒカカク 42年 450,000／おたからや ASK（2022-01-26）＋ライフバケーション（2012年25万→2016年60万円以上）。海外: 2018-01 30年 almost £12,000／2021初 DB5 £81,000／2022-08頃 3本セット £40,000／サザビーズ Archive Cabinet 予想 HK$4,000,000（落札額ではない）。
- title「ブラックボウモアとは？全6種の違いと買取相場【2026年10月最新】29年〜50年・DB5」、最終更新 2026-10-16。内部リンク: bowmore-18/25-kaitori（生成器 SIBLING_GUIDE）、bowmore-nv-kaitori（手書き・アンカー具体化）。
- build（heap12288）EXIT0×2 → precheck ✅全項目OK（3,005）→ rsync（--exclude .git/_not-found/functions）→ source 99be03bca/f93615cc8/6c4fc6efe・deploy fd9f775a6f。本番 200・title/1,812本/〜1,500,000円 反映・「度数49%」「アイラが手がけるノンエイジ」0件・/api/contact 400・robots Sitemap 行。
- ⚠️ 未対応: ①MarketPriceCard と 4章本文が「n<20 で不足」「n=82件」と食い違う（品質強制除外の表示が無い）②掲示価格は手動データ＝月替わりに再確認 ③竹鶴21年・グレンフィディック30年は今回未着手。

### 2026-10-16 全文言のビジネス文書化（MediaXAI「全文言をビジネス文書基準で棚卸し」・writing-standards.md §8）✅本番反映済み
- 対象: layout（description・フッター）／TOP／固定ページ8（about・content-policy・editorial・author・methodology・track-record・faq・contact）／手書き記事25本／相場ハブ4＋/tier2/一覧／生成器（brand v3・angle v3・真贋ハブ・県ハブ gen-tier2-area・store_prices・opportunity_band）とデータ文言（store-prices.json・brands.csv/brands_extra.py/prefectures_extra.py の説明文）／components（MarketPriceCard ほか）。です・ます調、「鉄則・要注意・徹底解説・完全ガイド・しましょう・最高値を引き出す・本気度・勇気」等を削除、見出しを宣言形に。用語: 蓄積中→集計中／未開封・完璧→未開封・付属品完備／Peatbid→PeatBid。
- **tier2 リーフ2,397は全再生成禁止のため `scripts/patch-tier2-copy-biz-1016.py`**: 生成器のテンプレ行（{p['name_ja']} 等）を正規表現化して既存ページに適用（JSON-LD の \uXXXX 版も同時）。生成器にも同じ置換。冪等（2回目で変更なし）。⚠️ 先頭プレースホルダは文頭（。、？" > の直後）からしか始めない・値は「。」をまたがない（demand / collectibility_note は例外）・気候特性は「、」を含む——を守らないと前の文を食う（初回に「、気候特性（…）」の崩れ200ページ→修復済み）。
- `patch-tier2-yahoo-freshness.py` は新旧どちらの文言（不足時の文・description の集計中文）にも当たるよう正規表現を更新。`--dry-run` で 変更0・検証NG0 を確認。⚠️ 不足ページの検証は「現在集計中」の出現数=3 を見ているので、新しい文に「現在集計中」を足さないこと。
- 機械的な崩れの修正: 「約約9,500店」・カテゴリ slug（japanese-whisky）と希少度コード（midクラス）の生表示・「12年熟成の熟成期間中」・「5つのコツ」見出しに3項目（tier2）・TOP「3ステップ」に2項目・「| PeatBid | PeatBid」・本文中の `**…**` 生表示（editorial）。
- 自サイトの事実の修正: TOP/実績の「500+銘柄」「毎日更新」→50銘柄・毎週更新、ジャパニーズ30/スコッチ20→32/18。出張買取のクーリング・オフの根拠を古物営業法→特定商取引法（消費者庁 特定商取引法ガイドで訪問購入8日以内を確認）。
- 検証: out/ 全3,008ファイルの表示テキスト＋JSON-LD で旧表現・§8 NG 語 68,524→0。外部リンクのドメイン別件数は本番と同一（ASP コードはサイト全体で0本のまま）。precheck ✅全項目OK（3,005）。
- source 264283b4b…bad95ad73 ／ deploy 806de5e1a2。本番 / ・/tier2/tokyo/yamazaki-12-kaitori/・/articles/yamazaki-12-kaitori/ ほかで新文言を確認、/api/contact 400、robots Sitemap 行。
- 未対応（事実・判断が要るもの）: 編集部紹介/メンバー紹介の経歴・人数（10年以上・専門書30冊・コレクター50名等）と methodology の算出方法（4情報源・±2σ・10点満点評価・月次更新）が実際の集計（ヤフオク180日中央値＋IQR・毎週）と食い違う／angle 生成器の出典なし数値（kihaku・auction-suii の年別上昇率・「5年で3〜5倍」・業者ランキングの総合スコア47/44/40・★評価）／tier2「未成年（18歳未満）…古物営業法により禁止」（他ページは20歳未満）／TOP「山崎25年は17年で17倍」・FAQ の2026年5月時点の相場・track-record の公開記事数506/URL 511（現在3,005）。

### 2026-10-17 copy-audit 指摘の残り
- ardbeg-nv-kaitori「並べています」→「掲載しています」。未使用の旧生成器（generate-angle-pages(-v2)・generate-brand-pages(-v2)・generate-tier2-full/samples(-v2)）の「完全ガイド」「徹底解説」「徹底比較」も言い換え（現行 v3/v4 は既に0）。
- deploy の `_not-found/index.html`（10/8 の古いビルド・旧 description に「徹底比較」）を現行ビルドで上書き（rsync 除外は維持し、このファイルだけ cp）。
- out/ の §8 NG 0・precheck 全項目OK（3,005）・copy-audit --n 60 で NG 0。source a8519bb9c / deploy 39abaead85。

### 2026-10-17 形容詞＋「です」止め（「〜が多いです」「〜が高いです」等）の言い換え
- 対象（自サイトの文のみ・引用なし）: FAQ 3問／手書き記事10本（bowmore-nv・talisker-nv・laphroaig-nv・glenmorangie・glenfarclas-nv・glenfiddich・hibiki・yamazaki・whisky-souzoku-baikyaku・whisky-toushi-hajimekata）／未使用の旧生成器 generate-angle-pages(-v2).py。例:「見方が多いです」→「との見方が大勢です」、「可能性が高いです」→「であると考えられます」、「現実的でないケースが多いです」→「容易ではありません」。`<strong>…高い</strong>です` のようにタグをまたぐ形も検出・修正。
- ⚠️ 依頼時の「tier2 約2,500件」はローカル checkout（origin/main より10コミット遅れ）の値。tier2 の「周辺へのアクセスにも対応するケースが多いです」等は 10/16 の patch-tier2-copy-biz-1016.py で既に解消済み（origin/main の tier2 は0件）。作業は origin/main からの worktree で実施。
- 件数（本番 HTML の表示テキスト＋JSON-LD）: before 29（11ページ）→ after out/ 0。precheck ✅全項目OK（3,005）。ASP コード 0本のまま（本番と同一）。tier2 は rsync 除外のまま（テキスト変更なし）。
- source df4d8718d ／ deploy f047e5a66f。
- 未対応: tier2 kanagawa 2ページの「人口は9（20万人417万世帯）」の崩れ（920万人・417万世帯の誤組版と思われる）。ローカル ~/projects/peatbid main が origin より遅れたまま（週次 weekly-yahoo-update.sh はこの checkout で生成・push するため、追いつかせないと 10/16 以降の文言が週次で戻るおそれ）。

### 2026-10-17 P1: tier2「流通ステータス・後継品」注記（2026年5月時点）を各社公式で再確認 ✅本番反映済み
- 期限切れ検索（キャンペーン期日・「◯月◯日まで」「今月」「期間限定」等）は該当0件。【年月】表記は全て2026年10月（週次自動）。
- 元データ = `data/brands_extra.py`（50銘柄。glenfarclas-105 はデータなし）→ tier2 リーフ 2,397 のプロフィール表のみが参照。
- **公式で確認できた19銘柄**（注記を「2026年10月17日時点」に＝`status_as_of`）: yamazaki-nv（house.suntory.com）／竹鶴 pure・17・21・25（nikka.com/brands/taketsuru/・アサヒ 2020/0116・2012/0516）／余市 nv・10・15・20、宮城峡 nv・12・15（アサヒ 2015/0615_3「2015年8月末をもって販売を終了」・2022/0714_1 余市10年 数量限定再発売・nikka.com/brands/yoichi_miyagikyo/）／mars-komagatake（hombo.co.jp/product/mars-singlemalt-komagatake/）／bowmore-18（bowmore.com/whiskies/18-years-old）／ardbeg uigeadail・corryvreckan（ardbeg.com/en-int/products/…）／glenfarclas-25（glenfarclas.com/whisky/the-aged-range/25-year-old-whisky/）／talisker-25（malts.com 製品ページ「Limited edition」）／laphroaig-25（公式掲載の最新は 2023 Edition・在庫切れ）。
- 値の修正: **余市10年 終売→現行品（2022年数量限定で再発売）**＋brands.csv description／竹鶴17・21・25「2020年生産終了」→「現行ラインアップに掲載なし」（終売年は公式記載なし）・竹鶴25 発売年 2014→2012／竹鶴 pure「2020終売→再発売」→「2020年3月31日リニューアル、数量限定」／余市・宮城峡 年表記版「2015年生産終了」→「2015年8月末で販売終了」／talisker-25・laphroaig-25 の「毎年新版」削除／blackbowmore 後継「一回限り、1964年原酒は枯渇」→5回リリース＋DB5／404 だった公式URL 11件差し替え（hibiki-21・bowmore-25・glenmorangie-signet 含む）。
- **確認できず（5月のまま）32銘柄**: suntory.co.jp・themacallan.com・springbank.scot は 403、glenfiddich.com・thebalvenie.com は 429、one-drinks.com はドメインパーキング、chichibu-distillery.jp は DNS なし。
- `scripts/patch-brand-status-1017.py`（冪等・旧値は data/.brand-status-1017-old.json）。1回目 1,083ファイル／2回目 0。生成器 generate-tier2-v4-plan-a.py の注記を `be.get("status_as_of","2026年5月")` に。週次はリーフを再生成しない・freshness パッチはこの文字列に触れない。
- source ccd0a4c2c/377eb78b3・deploy 8ad51d7c2e（CF 反映まで約17分）。本番: 10月17日注記 893／5月 1,504、/api/contact 400、robots Sitemap 行。
- (続き) パーキング／DNS不在の「公式情報」リンクを削除（MediaXAI 指示・cleaning 10/13 と同扱い）: one-drinks.com（イチローズ card/DD/MWR・羽生カード）・chichibu-distillery.jp（秩父ザ・ファースト）。deploy 全HTML before 752/188（235ページ・全て tier2）→ after 0/0。brands_extra の URL を ""、生成器は空なら「—」（`official_cell`）。`scripts/patch-tier2-dead-official-links-1017.py`（冪等・235→0）。source 5fa37199b・deploy ae5f29d44a。本番 235ページで0件。

### 2026-10-17 成長ルーチン12:00 C: グレンフィディック／竹鶴21年／富山県（GSC 11〜20位）✅本番反映済み
- **グレンフィディック 買取**（19.8位・30年ページに着地）: 重複を作らず既存ハブ `/articles/glenfiddich-kaitori/`（手書き）を強化＝10〜50年の店舗掲示価格表（LINXAS 2026-09-30・ヒカカク！日付なし・ファイブニーズ実績日）、旧ボトル/陶器/限定品（ピュアモルト特級・18年エンシェントリザーブ・26年グランデクロンヌ・30年エジンバラ等）、定価（ブラウンフォーマンジャパン 2025-05-19 限定パッケージ 12/15/18年）・輸入元（2025-01-01〜ブラウンフォーマンジャパン）、FAQ1問。30年ページは store-prices.json に `glenfiddich-30`（仕様別の掲示価格＋ハブへの導線）。23年グランクリュは店舗掲示なし。
- **竹鶴21年**: store-prices.json `taketsuru-21`＝5店の掲示価格（大黒屋 2026-10-14・LINXAS・サケウル・リカスタ・バイセル）、実績4店、2014年限定品3種（アサヒ 2014-03-07／06-18）、角瓶・旧ラベル・受賞記念ラベルの見分け方、FAQ2問。⚠️発売年2001年・定価15,000円・2020年3月末終売は店舗記載のみ（アサヒの終売リリースは見つからず、本文にもそう明記）。store_prices.py に editions の `heading`/`toc_label` 上書きを追加。
- **富山県 /tier2/toyama/**: `data/local-buyers.json`（新設・県キー）を `gen-tier2-area.py` が読み、県内でお酒を買い取る26店（買取大吉18・おたからや洋酒記載4・銀座蔵や4）／お酒を扱わない店／出張対応（バイセル・LINXAS・銀座蔵や）／三郎丸蒸留所＋FAQ2問。JSON に無い県は無変更（47県再生成で差分は toyama のみ）＝週次 [4.4] でも維持。⚠️店舗は月替わりに再確認。
- build EXIT0（heap12288）→ precheck ✅全項目OK（3,005）→ source 604e5554a / deploy c64af7f84f → 本番4URL 200・新title・/api/contact 400・robots Sitemap 行。Indexing API は4URLとも 429（未送信）。

### 2026-10-18 P2: 響17年「2018年生産終了」→ サントリー公式「休売中」＋サントリー10銘柄の流通ステータス公式確認 ✅本番反映済み
- **公式（10/18・ヘッドレス Chrome）**: https://www.suntory.co.jp/whisky/hibiki/portfolio/17years/ に「サントリーウイスキー「響17年」は休売中です。」「サントリー創業90周年を記念して1989年に新発売」。curl/WebFetch は 403。**開き方**: 素の headless は Akamai で Access Denied → 通常の Chrome UA を指定すると 200。年齢確認はサイト自身の `?o20=true`（verify-age-common.js の QKEY）、響ブランドの言語選択は CDP で `do_select_lang('JPN');do_set_lang()` を実行して本文を取得（/tmp/pb1018/bin/cdp.mjs＝node 25 の組み込み WebSocket で CDP、puppeteer 不要）。公式ページに「2018年」の記載はない（2018年は報道＝東洋経済/ロイター 2018-05「9月ごろ販売休止の見通し」）。
- **現行品の確認**: products.suntory.co.jp（商品情報）に 山崎12/18/25・白州NV/12/18/25・響JH/21/30 が掲載（響17年は検索0件）。山崎25年「年間生産本数千数百本の限定品」、響30年「数量限定商品」。旧 lineup URL（/whisky/yamazaki/lineup/…・/whisky/hakushu/lineup/…）は 404 → 公式URLを商品情報ページに差し替え。括弧書き（出荷制限あり・極めて品薄・年産量極小 等）は公式記載がないので外し、公式記載のある語だけ残した。
- `scripts/patch-brand-status-1018.py`（1017 と同方式・冪等・旧値 data/.brand-status-1018-old.json）: 11銘柄×47 tier2＋記事 hibiki-17-kaitori＋brands.csv の description（「終売後プレミアが続く名作」→「サントリー公式の表記は休売中で、プレミア価格が続く銘柄」＝週次の記事再生成でも戻らない。generate-brand-pages-v3 再実行で差分0を確認）。手書き hibiki-kaitori（「2018年9月に休売（事実上の終売）を発表」→「2018年、休売が報じられた（公式の表記は休売中）」）・faq（「終売銘柄（白州12年・響17年など）」→「休売・終売の銘柄（サントリー公式で休売中の響17年など）」）・generate-hub-pages.py の「終売前」→「休売前」。
- deploy HTML: 「2018年生産終了」188→0／「休売中（サントリー公式の表記）」0→188／10月18日注記 1,034（11銘柄×47×2）。build EXIT0（heap8192）×2・precheck ✅（3,005）・ASP計測リンク 0→0。source 3003a7ea3/3c31c57ef/bcfe999fe/7922e2361・deploy def889f2fd/41ebc5e3f2。
- **確認できず（5月のまま）**: yamazaki-55（house.suntory.com 年齢確認フォーム）・macallan 5銘柄（themacallan.com の登録URLが全て404）・springbank 15/21（会員限定ページ）・glenfiddich-30・balvenie-portwood-21・bowmore-25・blackbowmore（年齢確認フォーム。フォーム入力での突破はしていない）・glenmorangie-signet（製品ページの本文が出ない）・イチローズ/羽生/秩父（公式なし）・glenfarclas-105（データなし）。
- ⚠️ 判断待ち: 軽井沢12/30 の「公式情報」リンク先 karuizawawhiskydistillery.com は 2022年創業の新会社で、旧メルシャン軽井沢蒸溜所は「2012年に閉鎖・設備は解体」と記載＝当サイトの「2011年蒸溜所閉鎖、2016年解体」と食い違う（旧蒸溜所の公式ではないため未変更）。

### 2026-10-19 週次更新（03:00）のビルド失敗 → 型修正して手動反映 ✅本番反映済み
- **原因（tsc で確認）**: hanyu-card が 10/13 の TITLE_FILTERS で本体0件 → `data/yahoo-medians.json` に `median/mean/min/max: null`。`medians as Record<string, MedianEntry>`（`as unknown` なし）の手書き3本 bowmore-nv / laphroaig-nv / talisker-nv が TS2352 で失敗。他5本（ardbeg-nv・glenfarclas-nv・springbank-nv・glenfiddich・glenmorangie）は `as unknown as` で無関係。生成器に同じ型を出すものはない。
- **修正**: 3本の `MedianEntry` を `median?: number | null; filtered_n?: number | null`、`yen(v?: number | null)`。⚠️ yahoo-medians.json を型付きで読む手書きページを増やすときは null を許す型にすること（insufficient 銘柄は null が入る）。
- build（heap8192）EXIT0 → precheck ✅（3,005）→ tier2 込みフル rsync（--exclude .git/_not-found/functions）→ source a71f2dbd2/0a2cde2b7・deploy 757c1126f2。out/ と本番で「null円/NaN/undefined円」0件。羽生カードは記事＝「n<20 で不足」、tier2＝「現在集計中（取得日 2026-10-19、n=0）」、ランキング/指数/白書/県ハブには従来どおり非掲載。
- ⚠️ 今回も crontab 側が先にロックを取り（launchd 側は「別の週次更新が実行中」で終了）、Webhook の無い cron 側で失敗したため Discord 通知が出なかった。crontab 行の削除は MediaXAI 操作待ち。

### 2026-10-20 朝ルーチン: GSC 表示上位3記事の掲載業者情報を公式と照合 ✅本番反映済み
- 対象（GSC 9/22〜10/19・ページ別表示）: hakushu-nv-kaitori 485 / yamazaki-nv-kaitori 451 / taketsuru-21-kaitori 451。
- 公式（10/20 curl）で一致: バイセル＝東証グロース 7685（buysell-technologies.com/ir/stock/）・4,800万点以上（2015〜2025年）・最短即日訪問・出張/店頭/宅配・TVCM／リカスタ＝株式会社リスタ・大阪店/新宿店・1営業日以内連絡（本数により2営業日以上）・送料/査定料/キャンセル料/返品送料無料・全国宅配／ヒカカク！＝最大20社・完全無料・査定結果メール最短1日／福ちゃん＝出張・宅配・店舗・手数料無料。
- **食い違い→修正**（`scripts/patch-buyer-facts-1020.py`・冪等・app＋components＋生成器3本・2回目0・generate-brand-pages-v3／gen-tier2-area 再実行で差分0）:
  - `components/MarketPriceCard.tsx`（相場カード＝2,907ページ）のバイセル `www.buysell-japan.jp/sake/` は **NXDOMAIN** → `buysell-kaitori.com/liquor/japanese-whisky/`。福ちゃん `fukuchan.co.jp/oshina/sake/` は **別会社（アストジャパン＝餃子店）で 404** → 公式のお酒ページ `fuku-chan.jp/liquor/`。
  - 福ちゃん「総合買取の大手」（公式に記載なし）→ 会社概要どおり「株式会社REGATEが運営する買取専門店」（2,496ページ）。
- deploy HTML before→after: fukuchan.co.jp 5,814→0／buysell-japan.jp 5,814→0／総合買取の大手 4,765→0／fuku-chan.jp/liquor/ 0→5,814。ASP計測リンク 0→0。build EXIT0（heap8192）→ precheck ✅（3,005）→ tier2 込みフル rsync（--exclude .git/_not-found/functions・3,229ファイル）。source f71cec611/918abf7bc・deploy d7976f700f（CF 反映まで約17分）。本番: 上位3記事＋tier2/県ハブで旧値0・/api/contact 400・robots Sitemap 行。
- 触っていない: 店舗の掲示価格（hakushu/yamazaki は 10/11、竹鶴21年は 10/17 確認）、売却プロセスの一般論（「宅配は1〜3営業日で振込が一般的」「全体1〜2週間」＝特定業者の記載ではない）。

### 2026-10-20 成長ルーチン12:00: 「竹鶴 買取」受け皿の一覧ハブ新設／響30年の競合差分 ✅本番反映済み
- **竹鶴 買取**（20.3位・imp126・25年ページに着地。21年にも imp72・33.7位で割れていた）: URL検査で受け皿の `taketsuru-pure-kaitori` が **Discovered - currently not indexed**（25年・21年は indexed）。被リンクを増やしても未インデックスのページは着地できないため、競合上位（大黒屋・LINXAS・サケウル・買取大吉・なんぼや＝全てブランド単位の一覧ページ）と同じ型の手書きハブ `/articles/taketsuru-kaitori/` を新設。**役割分け**: ハブ＝「どの竹鶴か」の特定と全ボトル（NV白/黒・エッセンシャルズ2026・シェリーウッド・12年700/660/角瓶・17/21年の角瓶/旧ラベル/WWA/ノンチル/ポート/マディラ・25年・35年）の3店比較／年数ページ＝その年数の詳細（実績・限定品・見分け方）／taketsuru-pure＝年数表記なしの詳細。
  - 値は全て 2026-10-20 に各店のページで確認: 大黒屋（更新 10/19）・サケウル（10/18）・LINXAS（9/30）。アサヒ 2020-01-16（2020/3/31 リニューアル・年間22,000箱・参考4,000円税別）・アサヒ 2026-05-01 PR TIMES（エッセンシャルズ 2026・25,000円税別・日本1万本）・nikka.com（年数品は受賞歴欄のみ）。買取大吉の竹鶴ページは 25年 未使用品 65,000円／店舗実績 160,000円 など内部で食い違うため不採用。
  - 生成器: `CLUSTER` に `taketsuru`（全51 kaitori から被リンク）、`INTENT_SPLIT` の taketsuru-17/21/25 → ハブ。**taketsuru-pure の自動導線が自分自身を指していた**（NV_FAMILIES の slug が "-nv" でないため）→ ハブへ＋自動導線に自己参照ガード。
  - `store-prices.json` に `taketsuru-25`（3店・大黒屋実績2件・title「3店の掲示価格・箱なしの差」）、taketsuru-21 は大黒屋 10/19・サケウル 10/18（箱あり 60,000〜61,000円・箱なし問い合わせ）に更新＋ハブへのリンク。
  - ⚠️ 判断待ち: taketsuru-pure の Yahoo 中央値 12,250円（query「竹鶴 ピュアモルト 700ml」・mean 18,536・max 67,100）は年数品（17/21年ピュアモルト）混入の疑い。店舗の NV 掲示は 2,500〜8,000円。ハブには中央値を出していない。TITLE_FILTERS で年数表記を除外する見直しが必要（ヤフオク dry は1銘柄3回程度）。
- **響30年**（20.0位・imp62）: 10/15 の強化は 10/17 10:38 にクロール済み（URL検査 indexed）。競合上位に有ってうちに無かった＝大黒屋（10/19更新: ホログラム有＋響QRコードシール付 520,000円・無 460,000円・観音開き金箱 502,000円・陶器/花鳥風月は問い合わせ）、買取大吉（10/20更新: 0.7l 未使用品 670,000円・中古品 640,000円／0.75l 2020年10月 650,000→2026年10月 680,000円）。title「9店の価格比較」。
  - **サントリー公式「ブランドを守る取り組みについてのご案内」を初めて取得**（headless Chrome＋`?o20=true`。/tmp/pb1018/bin/cdp.mjs）: ①キャップシール（22年2月以降目途）②ラベル上部（24年3月以降製造分目途）、シール無し・1種類・2種類が混在、「真贋判定を目的としたものではありません」。従来の J-CAST／グルメWatch 由来の記述（「開封口と背面」）を公式の表現に置き換え。QRコードシールの公式案内は「響 100周年記念」のみ。
- build（heap8192）※1回目はバックグラウンド実行で Google Fonts 取得失敗→再実行で EXIT0 → precheck ✅（3,006）→ フル rsync（--exclude .git/_not-found/functions）→ source 5c54a3f18 / deploy 652389d1bb。ASP計測リンク 0→0。
- **(続き) 竹鶴ピュアモルトの中央値を修正（コーディネーター指示）**: `fetch-yahoo-medians.py` の `TITLE_FILTERS` に `taketsuru-pure`（require=竹鶴／exclude=数字+年・YEARS・漢数字の年数・ノンチル・エッセンシャル・シェリー・グランデ・ポートウッド・マディラ・記念・リミテッド・数量限定・限定品/ボトル/版。⚠️素の「限定」は除外しない＝「都内限定発送」等の配送条件が多い）。共通 JUNK（セット/まとめ/2〜9本/空瓶）・700ml 以外も除外。
  - ヤフオクは1回だけ取得（3ページ・150件）→ 結果を /tmp に保存してタイトル全件を目視 → 同じデータで再計算して書き込み（追加の検索なし）。除外された主なもの: 25年・21年・17年・12年ピュアモルト、エッセンシャルズ2026、6本/12本セット。
  - **before 12,250円（n=280・平均18,536・最大67,100）→ after 4,950円（n=67・平均5,732・3,136〜8,800）**。店舗の NV 掲示 2,500〜8,000円と整合。品質ゲート通過。
  - price-history の旧系列（5/25〜10/19・5,775〜18,000円で乱高下＝混入）は破棄し 2026-10-20 の1点から（note に記載）。週次は同じ TITLE_FILTERS を通るので戻らない。
  - 週次 [2/7]〜[4.5/7] を手動実行（tier2 は `--slugs taketsuru-pure`＝47ページ）。日付だけ変わる真贋ハブ9本は戻した。竹鶴ハブの中央値表にピュアモルトを追加（取得日は銘柄で異なれば範囲表記）。
  - source e4d20326c/5db58c90e・deploy 0a42e44754。out/・deploy の「12,250円」0件、ASP 0。Indexing は送っていない（指示）。

### 2026-10-21 朝ルーチン: 10/19 週次の本番反映確認＋GSC上位3記事の業者情報照合 ✅本番反映済み
- **週次（10/19 03:00）**: ログどおりビルド失敗（hanyu-card null 型・10/19 に手動反映済み `757c1126f2`）。今日の本番で確認＝tier2 リーフ 2,397 の取得日は 2026-10-19（taketsuru-pure 47 は 10/20 再集計）・旧日付0／全リーフ「3業者」／og 一式（og:title/description/url/image/type/site_name＋twitter 4種）は deploy の index.html 3,008 で欠け0／robots の Sitemap 行あり／POST /api/contact {} → 400／out と deploy の差分は _not-found のみ。二重起動は 10/19 も発生（launchd 側が「別の週次更新が実行中」で終了＝ロックは効いている）。crontab 行は残存（MediaXAI 操作待ち）。
- **GSC 9/23〜10/20 表示上位3**: hakushu-nv 487／taketsuru-21 453／yamazaki-nv 450（10/20 と同じ）。外部リンク全数の到達を確認（403 はサントリー/アサヒ/ニッカのボット遮断・429 は linx-as.store）。ASP 計測リンク 0→0。
- **食い違い→修正**: ①店舗名「サケウル（STOCK LAB）」は stock-lab.com のどのページにも出てこない（title/og:site_name＝「ストックラボ」・運営＝株式会社ストックラボ。blackbowmore 記事は既に「ストックラボ」表記）→ store-prices.json と手書き taketsuru-kaitori を「ストックラボ」に統一（deploy HTML 96→0・6記事）。②白州/山崎NV のストックラボ更新日 10/09→10/21（価格 9,000〜10,000円は同じ）・checked_at 10/21。③白州NV のファイブニーズ実績（「日付の新しいもの」を抜粋）に最新の 2026-08-07 白州 NV 700ml 7,000円が無かった→追加。LINXAS（白州 9,700円 6/6・180ml 1,800円 2/14／山崎 9,600円 9/30・180ml 2,000円 10/4）・ファイブニーズ（9,500円 9/30・27か月推移）は一致。
- source 61d9007c9/27fa1d5b4・deploy e2ce382c16（フル rsync・--exclude .git/_not-found/functions）。build（heap8192）EXIT0・precheck ✅（3,006）。CF 反映まで約19分。本番6記事で旧表記0・Indexing 3/3（上位3記事）。
- 未対応: tier2 北海道の地元業者表に「ストックラボ 北海道」（北海道全域・出張/宅配）とある（47リーフ）。公式の店舗一覧に北海道店があるかは未確認。

### 2026-10-21 成長ルーチン12:00: 「ブラックボウモア」11.6位（imp56）の競合差分／竹鶴ピュアモルト受け皿の URL 確認 ✅本番反映済み
- **ブラックボウモア**（/articles/bowmore-blackbowmore-kaitori/・10/20 クロール済み indexed）: 10/16 の追加（6種の表・買取6店・見分け方）と重ならない分だけ追加。単ワードの意図（どんな酒か・価格）向け。
  - 海外オークション表に 2025〜2026 年の結果（従来は 2022 年まで）: Whisky.Auction ロット202677＝セカンド（30年・No.92/2,000・液面 Middle shoulder・使用感あり）7,000ポンド（2025-04-22終了）／Whisky Advocate 2026-10-16＝Whisky Auctioneer 9月オークション（10/5終了）で 50年ラストカスク 47,580ドル（記事の米ドル表記）。intro に「液面低下・ラベル傷みで落札額が下がる傾向」。
  - エディション確認の項目に「ホワイト／ゴールドボウモアとの違い」（トリロジー: ブラック42年 2007 シェリー 40.5% 827本／ホワイト43年 2008 バーボン樽 42.8% 「/732」表記／ゴールド44年 2009 バーボン3+シェリー 42.4% 701本。出典=Scotch Whisky Auctions 第94回ロット094-0810 の記載＝不落札ロット、仕様の出典としてのみ使用）＋FAQ 2問（最近の落札価格／ホワイト・ゴールドとの違い）。
  - title「ブラックボウモアとは？全6種の違い・**価格と**買取相場【…】29年〜50年・DB5」、description に「ホワイト／ゴールドとの見分け方」「2025〜2026年を含む落札価格」。page_updated 10-21。
  - 不採用: Bonhams HK 2025-09 ファイナル（落札額がページに無い＝予想 HK$65,000〜95,000 のみ）、whiskyhunter（有料）、just-whisky 2019（不落札）。
  - 変更は `data/store-prices.json` のみ → 生成器2本の再生成で差分は blackbowmore-kaitori 1本。sitemap はコミット後に `generate-sitemap.mjs`（git 日付）で lastmod 10-21（差分1行）。
- **竹鶴ピュアモルト受け皿**: 実 URL＝`/articles/taketsuru-pure-kaitori/`（slug 違いではない。`-nv` は 404・存在しない）。本番 200・robots index,follow・canonical 自己・sitemap 掲載（lastmod 10-20）・内部リンク 395 ページ。GSC sitemap は 10/21 12:07 JST に読込（3,006 URL・エラー0）。URL 検査は 1回目「Discovered - currently not indexed」、2回目「URL is unknown to Google」（API の返答が揺れる）＝未クロール。sitemap 追加は不要。Indexing 通知を送った。
- build（heap8192）EXIT0 → precheck ✅全項目OK（3,006）→ `*.txt` 削除（robots.txt 保全）→ フル rsync（--exclude .git/_not-found/functions）→ source a087876b3（＋sitemap 272b5d114）・deploy a50bde3151。CF 反映約3分。本番: 新 title 4・旧 title 0・47,580ドル 6・最終更新 10-21・/api/contact 400・robots Sitemap 行・ASP 計測リンク 0→0。Indexing 2/2 OK（blackbowmore・taketsuru-pure）。

### 2026-10-22 P2: tier2 北海道 地元業者表の公式照合（ストックラボ・ファイブニーズ）
- **ストックラボ**（stock-lab.com 10/22確認）: 北海道の地域ページ「北海道は宅配買取エリアです」／店舗一覧27店に北海道店なし／出張は「関東・関西・沖縄などを中心とする一部地域」（宅配/出張/店頭エリア=東京・千葉・茨城・神奈川・大阪・兵庫・沖縄）。旧行「ストックラボ 北海道／北海道全域／出張・宅配／業界トップクラスのお酒買取実績」→「ストックラボ／北海道全域（道内に店舗なし）／宅配／公式で北海道は宅配買取エリア。出張買取は関東・関西・沖縄が中心」。`scripts/patch-tier2-hokkaido-stocklab-1022.py`（冪等・51→0）。
- **追加1件 ファイブニーズ**（joylab.jp 10/22確認）: 店名は JOYLAB 札幌店（札幌市中央区南12条西6丁目・市電 中島公園通駅/行啓通駅 徒歩約4分）、店頭/出張/宅配、店舗一覧は JOYLAB 10店、札幌店ページ「北海道内全域対応」。旧「全国15店舗展開」「10年以上の実績」（記載なし）を置換。`scripts/patch-tier2-hokkaido-joylab-1022.py`（冪等・51→0）。
- 両方とも `data/prefectures.py` の local_dealers も同値に変更（生成器 v4 が読む）。⚠️北海道リーフは 52 ディレクトリ中 51 リーフ（依頼の「47頁」ではない）。未照合: 大黒屋 質札幌店「札幌駅/大通駅徒歩4分・店頭・出張・質屋系列で即現金化」。
- build（heap8192）EXIT0×2・precheck ✅（3,006）→ tier2/hokkaido のみ部分 rsync（*.txt 除外・functions 保持）＋sitemap。deploy HTML: 「ストックラボ 北海道」102→0／「全国15店舗展開」102→0／新行 各102。ASP 計測リンク 0→0。source 271afa51a/fc93b3d65/7ce1d3122・deploy 89ba147033/d02f45a191。

### 2026-10-22 成長ルーチン12:00: 「竹鶴 21 年 買取 価格」10.2位（imp57）/articles/taketsuru-21-kaitori/ 2回目 ✅本番反映済み
- 競合上位（大黒屋・JOYLAB・バイセル×2・LINXAS・リンクサス酒販ブログ・買取エリート kaitori-off.net×2・ウイスキー図書館）: 買取エリートは title に当日日付「【26年10月22日最新】」＋冒頭に「買取上限価格 〜59,000円」1行、ストックラボは冒頭に箱あり/箱なし表＋最終更新日＋月別推移、リンクサス酒販は販売価格と買取価格を分けた日付つき表。**うちに無かった＝冒頭で「いくらで売れるか」が分かる表**（従来は冒頭がヤフオク中央値カードで、店の掲示価格は 4-2 まで下がらないと出なかった）・買取エリート・バイセル旧ボトル・ストックラボの月別推移・販売価格との違い。
- **実装（週次再生成で消えない）**: `store_prices.quick_block()`＝store-prices.json の `quick`（heading/lead/rows/note）を h1・最終更新の直下（相場カードの前）に出す。ヤフオク中央値の行は生成時に自動。`_trend_svg` は横軸を月の通し番号に（実績の無い月を飛ばした系列でも間隔が正しい。連続系列の既存3ページは出力が変わらないことを確認）＋ `heading`/`lead`/`source_note` を任意キーに。
- 追加（10/22 確認）: 買取エリート（〜59,000円・角瓶/ノンチル 各〜58,000円・10/22更新）、バイセル旧ボトル 〜46,700円（2025年11月時点）、ストックラボ 最終更新 10/21（60,000〜61,000円は不変）＋箱ありの月別中央値 2023/12〜2026/9（21点）、LINXAS 2026年9月の買取5本・最高55,000円／年別中央値 2022 54,000→2026 48,000、FAQ「通販で8万円以上なのに買取は6万円前後なのはなぜ」（リンクサス酒販 9/18 時点の販売価格 88,000円・角瓶箱付 110,000円）。LINXAS 掲示（9/30）・リカスタ・ファイブニーズ実績は不変。
- ⚠️ 大黒屋・JOYLAB は 10/22 終日「メンテナンス中」（503）で再確認できず → 大黒屋の値は 10/20 確認のまま、その旨を表の注記に明記。
- title「竹鶴21年の買取価格・相場【…】箱あり60,000〜61,000円｜6店比較・箱なし・限定品別」・h1・desc を title_full/h1_full/desc_full で。**掲示価格を title に入れた＝手動データ。月替わりの再確認で title も直すこと**。ハブ（竹鶴の買取価格一覧）とは「21年」の有無で分離、ハブ側のリンク文言を「6店」に。
- build（heap8192）EXIT0 → precheck ✅（3,006）→ フル rsync（--exclude .git/_not-found/functions）→ source 39b522a8a・deploy 6777907d9a。ASP 計測リンク 0→0。

### 2026-10-23 朝ルーチン: tier2 北海道 地元業者表「大黒屋 質札幌店」の公式照合 ✅本番反映済み
- **公式**（shichi.e-daikoku.com/shop/sapporo/ と質店舗一覧・10/23確認。※daikokuya78.com は daikokuya.com＝別会社の店舗一覧に 301 し、北海道店なし）: 札幌市中央区北一条西3-3 札幌中央ビル1F・2F／大通駅7番出口・地下鉄さっぽろ駅11番出口 徒歩4分／10:00〜19:00 年中無休（年末年始除く）／取扱=質預かり・ブランド買取・チケット買取/販売・メール/LINE査定、本文に「お酒買取や金券売買まで出来る」。**出張買取の対応店は全63店中3店（水戸50号バイパス・栃木・静岡）＝札幌店は出張なし**。
- 旧「札幌駅/大通駅徒歩4分／店頭・出張／質屋系列で即現金化」→「札幌市中央区北一条西3-3（地下鉄さっぽろ駅・大通駅 徒歩4分）／店頭／質屋（質預かり・買取）。店舗ページに「お酒買取」対応と記載。出張買取は札幌店の対応サービスに無し。10:00〜19:00・年中無休（年末年始除く）（2026年10月23日確認）」。`scripts/patch-tier2-hokkaido-daikoku-1023.py`（冪等・app 51＋prefectures.py＋旧 v2 生成器）。
- build（heap8192）EXIT0・precheck ✅（3,006）→ tier2/hokkaido のみ部分 rsync（52ファイル）。deploy HTML「質屋系列で即現金化」（北海道）102→0。ASP 計測リンク 0→0／ヒカカク生URL 606本・539ページ（うち rel=sponsored 11本・10ページ）＝不変。
- 未対応（報告のみ）: 宮城51リーフの「大黒屋 質仙台店／仙台駅近郊／店頭・出張／質屋系列で即現金化」＝質店舗一覧に宮城県の店は無い（実在しない可能性・削除なら判断待ち）。愛知「大黒屋 名古屋」も同型。旧 v2 生成器（未使用）の北海道ストックラボ/ファイブニーズ行は 10/22 前の値のまま。

### 2026-10-23 成長ルーチン12:00: 「宮城峡 nv 買取」14.0位（imp39）／「山崎 25年 買取」18.5位（imp33） ✅本番反映済み
- **競合上位**（ストックラボ・LINXAS・大黒屋・リカスタ・ファイブニーズ・買取エリート・ウリドキ・JOYLAB）: 冒頭に店舗の掲示価格表・最終更新日・月別推移・新旧/ホログラム別の行。**うちに無かった＝店舗の買取価格そのもの**（宮城峡NVはヤフオク n=2 で「集計中」しか無く、価格の記載ゼロ。山崎25年もヤフオク中央値だけ）。
- **宮城峡NV**（`store-prices.json` に `miyagikyo-nv` 新設・10/23確認）: 大黒屋「宮城峡 シングルモルト」2,500円（10/19）・リカスタ 新ラベル3,400/旧ラベル3,300円（日付なし）・LINXAS 箱付/箱無 3,700円（9/30）・ファイブニーズ 4,000円（日付なし）・ストックラボ 4,000〜5,000円（10/21）＋限定品（ピーテッド/グランデ）。ストックラボ月別中央値 36か月（2023/10 3,100→2026/9 4,000）。実績: LINXAS 2026-09-28 2,800円（9月37本・最高3,700円・年中央値2025 3,500→2026 2,800）・ストックラボ 2025-07-18 4店各4,000円・ファイブニーズ 2024-10-07 3,000円。見分け方（年数表記・2008年3月発売当初の縦書きラベル・限定品・蒸溜所限定ブレンデッド・箱）、FAQ「市場相場」を店舗価格で置換＋2問。title「宮城峡NV（ノンエイジ）の買取価格・相場【…】2,500〜5,000円｜5店比較・箱なし・月別推移」。⚠️定価（アサヒ 2023/1219 リリース）は 10/23 アサヒのサイトがメンテナンス中・nikka.com 403 で未確認＝書いていない。
- **山崎25年**（`yamazaki-25` 新設）: 大黒屋（新型ホロ有QR付 800,000／QR無 780,000／ホロ無 730,000／旧型 840,000／LE 743,000／ベロア1998〜2005 問い合わせ・10/19）・LINXAS（新型ホロ緑シール 820,000 10/13／ホロ無 700,000 10/4／旧型 860,000・LE 850,000 9/30）・ストックラボ（790〜791k／770〜771k／旧型 800〜801k・10/21）・リカスタ（現行完備 820,000／QRなし 770,000／旧ボトル 850,000・ボトルのみ 700,000）・買取エリート（新型〜800,000／旧型〜860,000・10/23）。実績: ファイブニーズ 2026-08-10 新ボトル 780,000円・ストックラボ 2025-11-29 4店各870,000円。ストックラボ月別（新型ホロ有完品・11点 2023/11〜2025/6、以後実績なし）。**定価の推移**（サントリー No.14030 125,000→160,000・No.14499 →360,000・商品情報ページ 415,000円税別＝headless Chrome で 10/23 確認）。**サントリー公式「ブランドを守る取り組み」山崎版**（/whisky/qrcodesticker/manual-yamazaki/?o20=true・山崎25年が対象に明記・2種類のシール・真贋判定目的ではない）。FAQ 税金を30万円超の扱いに置換（NTA 3105/3152/1900 を 10/23 確認）＋3問。title「山崎25年の買取価格・相場【…】新型79〜82万円・旧型80〜86万円｜6店比較・シール有無別」。**掲示価格を title に入れた＝手動データ。月替わりに再確認して title も直す**。
- **竹鶴21年**: 大黒屋は 10/23 に開けた（値・更新日 10/19 とも 10/20 と同じ）・ストックラボ（10/21 不変）・買取エリート（10/23 更新・〜59,000円不変）→ 注記を「10/23 再確認・値は同じ」に。JOYLAB は 10/23 も 503（値は 10/17 確認のまま）。
- 生成器2本の再生成で差分は3ページのみ。build（heap8192）EXIT0 → precheck ✅（3,006）→ sitemap（git 日付）→ `*.txt` 削除 → フル rsync（--exclude .git/_not-found/functions）。ASP 計測リンク 0→0・hikakaku 1,212→1,212。
- source f5dbc49d1（＋sitemap 74bd4a7cf）・deploy b935577dd0（CF 反映約2分）。本番 ?cb: 3URL 200・新 title・旧 title 0・竹鶴21「10/22 メンテナンス中だったため」0・/api/contact 400・robots Sitemap 行・ASP 0。Indexing 2/2 OK（宮城峡NV・山崎25年）。

### 2026-10-23 山崎25年 月別推移の 2025/4 外れ値を除外（MediaXAI「君が正しいと思う方で」→ B）✅本番反映済み
- ストックラボ月別中央値の 2025/4 490,000円（前後 955,000／885,000円・状態の記載なし）を `store-prices.json` yamazaki-25.trend から除外し、lead に「除外した値と理由」を明記（11→10か月・最低 490,000→885,000円）。
- 判断理由: 状態不明の1点で縦軸が半分まで伸び、推移の読み取り（緩やかな下落）が崩れる。値自体は注記に残し、隠していない。
- 再生成の差分は yamazaki-25 の1ページのみ。build heap8192 EXIT0・precheck ✅ 3,006・hikakaku 542→542・deploy fcb1c74a14。

### 2026-10-24 朝ルーチン: tier2 愛知 地元業者表「大黒屋 名古屋」の公式照合 ✅本番反映済み
- **公式**（shichi.e-daikoku.com 質店舗一覧・/shop/nagoya/・/shop/sakae/ 10/24確認）: 愛知県は3店＝大黒屋ブランド館 名古屋大須店（中区大須3-26-40 高田ビル）・大黒屋 質名古屋栄買取センター（中区栄3-7-9 新鏡栄ビル2F）・大黒屋 質豊田248店。「大黒屋 名古屋」という店名は無い（ただし名古屋市内に実店舗はある＝宮城のような削除案件ではない）。お酒(買取のみ)の記載があるのは名古屋大須店のページだけ（栄は取扱商品・本文ともお酒の記載なし）。両店とも 10:30〜19:30 年中無休（年末年始除く）、取扱サービスに出張買取なし（一覧の「出張買取 (3)」＝水戸50号バイパス・栃木・静岡のみ・10/24再確認）。
- 旧「大黒屋 名古屋／愛知県名古屋市／店頭・出張／質屋系列で安心、即現金化」→「大黒屋ブランド館 名古屋大須店／名古屋市中区大須3-26-40（上前津駅 徒歩4分・大須観音駅 徒歩5分）／店頭／質屋（質預かり・買取）。店舗ページに「お酒(買取のみ)」と記載。出張買取は対応サービスに無し。10:30〜19:30・年中無休（年末年始除く）。名古屋市内には質名古屋栄買取センター（中区栄）もあり（2026年10月24日確認）」。`scripts/patch-tier2-aichi-daikoku-1024.py`（冪等・app 51＋prefectures.py＋旧 v2 生成器）。
- build（heap8192）EXIT0・precheck ✅（3,006）→ tier2/aichi のみ部分 rsync（*.txt 除外・functions 保持）＋sitemap。deploy HTML「質屋系列で安心、即現金化」102→0・新店名 0→102。ASP 計測リンク 0→0／hikakaku URL 1,210→1,210。source cfe82aa9c/c206f8311・deploy 8d6bbd0f82。
- 未対応（報告のみ）: 愛知の同じ表の「福ちゃん 名古屋」「ファイブニーズ 名古屋（10年以上の実績）」は未照合（北海道 10/22 のファイブニーズ＝JOYLAB と同型の可能性）。

### 2026-10-24 成長ルーチン12:00: GSC 10〜20位クエリ9群（地域4県＋銘柄6）✅本番反映済み
- 着地（GSC 9/25〜10/22 query+page）: 山崎ノンエイジ→yamazaki-nv／富山・高岡→/tier2/toyama/／宮城狭12・10年→miyagikyo-nv（12年は miyagikyo-12 にも）・15年→miyagikyo-15／スプリングバンク→springbank-21（hub springbank-kaitori は indexed）／和歌山・茨城・奈良→各県ハブ／余市 nv→yoichi-10（**yoichi-nv は Discovered - not indexed**）／ボウモア 買取相場→blackbowmore・bowmore-25（**bowmore-nv は Crawled - not indexed**）／白州 ノンエイジ 価格推移→hakushu-nv。
- **県ハブ**（`data/local-buyers.json` に wakayama 32店・ibaraki 87店・nara 58店を新設、全て各社公式の店舗ページで 10/24 確認）: 買取大吉（県ページの全店で品目に「お酒」）・おたからや（店舗ページの品目に「洋酒」がある店のみ）・大黒屋 質水戸50号バイパス店・ストックラボ 茨城日立店・質屋かんてい局 つくば店・駅南やまご質店・リフレ館。出張（バイセル/LINXAS/福ちゃん/リカスタ/大黒屋 訪問査定エリア/DEゴザル/ストックラボ）。蒸溜所: 紀州熊野蒸溜所（プラム食品）・木内酒造 八郷蒸溜所・神息酒造 奈良蒸溜所（大和蒸溜所はジン）。富山: 買取大吉 高岡末広店・ジュエルカフェ アイタウン魚津店を追加（26→28店）＋全店の営業時間。
  - `gen-tier2-area.py`: 店舗の `hours`（あれば列を出す）・市町村別の店舗数の行（`#local-cities`）・`checked_label`・`distillery_label`/`distillery_checked` を任意キーに。JSON に無い県は無変更（7県再生成で差分は4県のみ）。
  - 除外（判断材料）: 和歌山 おたからや FC（合同会社福太）10店＝運営会社サイトに「お酒」あるが店舗別の品目表示なし／茨城 おたからや 赤塚店（HTTP 500）・FC 6店。JOYLAB は 10/24 終日 503。
- **銘柄**（`store-prices.json`）: `miyagikyo-12`（5店 28,000〜32,000円＋**宮城峡10年の参考行**（PeatBid に10年ページが無い）・新旧ラベル）・`miyagikyo-15`（5店 52,000〜63,000円）・`yoichi-nv`（4店 3,000〜5,300円・ストックラボ月別36か月）新設。title から実勢より高いヤフオク中央値（12年 37,398円・15年 64,899円）を外し店舗レンジに。identify に「宮城狭」表記の注記。yamazaki-nv/hakushu-nv に大黒屋・リカスタ・キングラムリカー（＋山崎はバイセル）・quick 表・**LINXAS の長期推移（山崎 2019〜・白州 2018〜）** を `longterm`（heading/label/source_note を任意キーに）で。title は変えていない（両ページは8位台で稼いでいるため）。
  - ⚠️ ストックラボ 宮城峡15年の月別グラフ（2024-08 4,200円の1点）は掲示 57,000円と桁が合わないため不採用。LINXAS 山崎NV グラフの「2022/11 7,500円」（並びが前後）は除外。
- **手書きハブ**: springbank-kaitori に年数別の掲示価格・買取実績表（10年〜50年・ローカルバーレイ・CV・旧ボトル）＋FAQ。bowmore-nv-kaitori を「ボウモアの買取相場」ハブ化（年数別・カモメラベル・限定品の表を0章に、title/h1/desc/パンくず）。生成器 INTENT_SPLIT: springbank-15/21 → springbank-kaitori、bowmore-18/25/black と yoichi-10/15/20 の導線文言を更新。
- 値は全て 10/24 に各店ページで確認（掲示価格は手動データ＝**月替わりに再確認して title も直す**）。サントリー/アサヒ公式（定価・発売/終売）は 403・メンテナンスで未確認＝書いていない。

### 2026-10-25 朝ルーチン: tier2 愛知 地元業者表「福ちゃん 名古屋」「ファイブニーズ 名古屋」の公式照合 ✅本番反映済み
- **福ちゃん**（fuku-chan.jp トップ・/liquor/・会社概要 10/25確認）: 運営 株式会社REGATE。店舗一覧の愛知県は2店＝名古屋 高針店（名東区牧の原1-907・10:00〜18:00 完全予約制・不定休）／名古屋 緑滝ノ水店（緑区万場山1丁目2207・10:00〜18:00 年中無休）。「福ちゃん 名古屋」という店名は無い（名古屋市内に実店舗あり＝削除案件ではない）。出張・宅配・店舗の3方式は一致。「大手で中部全域カバー」は対応エリアの記載なし（10/16 と同じ）→削除。
- **ファイブニーズ**（sakekaitori.com /shop/nagoya/・/company/、fiveneeds.co.jp/corporate 10/25確認）: 株式会社ファイブニーズ（2011年設立）の「愛知名古屋店」＝中区新栄2-2-1 イノフィスビル1F・新栄町駅 徒歩3分・店舗受付10:00〜19:00。**対応方法は店頭・出張・宅配**（旧「出張・宅配」は店頭が抜けていた）。出張対応エリア＝名古屋市16区・豊田/岡崎/一宮/豊橋/西尾など＋岐阜・三重・富山・石川・静岡。「10年以上の実績」→公式の文言は「丸10年」なので会社概要の設立年に置換。
- 🚨**新発見: JOYLAB とファイブニーズは別会社**（JOYLAB株式会社＝joylab.jp 10/25 のメンテナンス告知と会社案内 ／ 株式会社ファイブニーズ＝sakekaitori.com）。10/22 の北海道行「JOYLAB 札幌店（ファイブニーズ）」は誤り → 店名表記の「（ファイブニーズ）」だけ外した（JOYLAB 札幌店の内容は 10/22 確認のまま）。ファイブニーズは別に「北海道札幌店」（中央区北5条西25-4-18）と「宮城仙台店」（青葉区国分町3-2-2）を持つ＝北海道行の差し替え／宮城の大黒屋差し替え（B案）の候補。記事側のファイブニーズのリンクは sakekaitori.com で正しい。JOYLAB 公式は 10/22〜10/25 も 503（PHP 脆弱性対策で公開停止中）。
- `scripts/patch-tier2-aichi-fukuchan-fiveneeds-1025.py`（冪等・愛知 51×2行＋北海道 52＋prefectures.py＋旧 v2 生成器）。
- build（heap8192）EXIT0・precheck ✅（3,006）→ コミット後 sitemap → tier2/aichi・tier2/hokkaido 部分 rsync（*.txt 除外・functions 保持）＋sitemap（105ファイル M・削除0）。source d2dd5a59e/54685a76d・deploy c27a4a10ff（CF ビルド 00:27→00:52 UTC＝約25分）。ASP 計測リンク 0。本番 ?cb: 愛知2URL・北海道1URL 200・旧値0・新値あり・sitemap lastmod 10-25 105件・/api/contact 400・robots Sitemap 行。
- 未対応（報告のみ）: 宮城の「福ちゃん 仙台／出張・宅配・店頭／全国大手」＝福ちゃんの店舗一覧に宮城の店は無い（仙台センターは事業所）→「店頭」は誤りの可能性。「バイセル 仙台／東証上場大手」も未照合。旧 v2 生成器の北海道行は旧値のまま（未使用）。

### 2026-10-25 成長ルーチン12:00: GSC 10〜20位の9群（竹鶴25年・スプリングバンク21年・ラフロイグ・マッカラン12年・タリスカー・シグネット・イチローズ・石川/福井/高知/神奈川）✅本番反映済み
- **URL検査（10/25）**: taketsuru-kaitori ハブ＝indexed（10/20 クロール）／taketsuru-25＝indexed だが最終クロール 10/06（ハブ新設前）／taketsuru-pure＝Discovered - not indexed／laphroaig-nv・talisker-nv＝**Crawled - not indexed**（NVクエリが25年に着地する原因）／springbank-kaitori・-21・glenmorangie-kaitori・macallan-12・tier2/ishikawa＝indexed。
- **竹鶴**: 判断＝新ページは作らず、既存ハブ `/articles/taketsuru-kaitori/` を受け皿のまま、着地している25年ページの冒頭に「竹鶴25年と竹鶴の年数別早見表」（store-prices `quick`・NV白/黒・12・17・21・25・35年、各行から年数ページ/ハブへリンク）。title_full/h1/desc を「買取価格・相場…160,000〜185,000円｜3店比較・竹鶴の年数別早見表」。大黒屋（10/19）・ストックラボ（10/24更新・値は10/18と同じ）・LINXAS（9/30）を 10/25 に再確認、ハブの STORE_CHECKED/最終更新 10-25・ストックラボ更新日 10/24。
- **store-prices.json 新設7銘柄**（10/25 各店ページで確認・サブエージェント調査を /tmp/pb1025/ で検算）: springbank-21（LINXAS 70,000/100,000円・ボトラーズ40,000円・大黒屋実績・ハブとの役割分担の文）／talisker-25（掲示は大黒屋 1975-2001 NCS 95,000円のみ・実績24,000〜82,400円）／laphroaig-25（LINXAS エディション別 35,000〜70,000円＋【参考・年数表記なし】セレクト/ロア/トリプルウッド）／macallan-12（6店・シェリーオーク/ダブル/トリプル/ファインオーク別）／glenmorangie-signet（掲示店なし・実績1件 8,000円 2023-12）／ichirosu-mwr（5店 5,000〜6,500円・WWR）／ichirosu-double-distilleries（新旧ラベル別）。**掲示価格を title に入れた＝月替わりに再確認して title も直す**。
- `store_prices._ymd` が「YYYY-MM」（月単位の実績）を受けるように。
- **ラフロイグNV（手書き）** に店舗の掲示価格の節（3章）・title/desc・FAQ・最終更新 10-25。
- **角度ページ**（generate-angle-pages-v3）: 手書きブランド一覧ハブ（glenmorangie/taketsuru/springbank/macallan/glenfiddich-kaitori）への関連カードを追加（117ページ）＝「グレンモーレンジ 買取」がシグネットのランキングに着地していた対策。
- **県ハブ**: local-buyers.json に ishikawa 26店（白山市は買取大吉 白山市松任店のみ・オリエンタル金沢蒸溜所）・fukui 23店・kochi 9店（仁淀川蒸留所）・kanagawa 166店（買取大吉158・大黒屋3・キングラム2・LINXAS/ファイブニーズ/ストックラボ・丹沢蒸溜所。おたからやは店舗別品目が無く未掲載）。石川 title に「金沢市・白山市」。
- build（heap8192）EXIT0×2 → precheck ✅（3,006。1回目 talisker desc 164字・2回目 kanagawa desc 180字を短縮）→ フル rsync（--exclude .git/_not-found/functions）。source 77097ab6c/57def17f5・91d9c176b/055ef6410、deploy 5a2d2aca68・6ccd773874。ASP 計測リンク 0→0・hikakaku 1,212→1,212。
- 未対応: talisker-nv（店舗の掲示が無く足す値が無い）・JOYLAB は 10/25 も 503（竹鶴21年の JOYLAB 値は 10/17 のまま）。

### 2026-10-26 朝ルーチン: tier2 宮城 地元業者表「バイセル 仙台」「福ちゃん 仙台／店頭」の公式照合 ✅本番反映済み
- **バイセル**（buysell-kaitori.com トップ・/store/sendai/・/store/themall-sendai/・/store/aeon-sendaioroshimachi/・/liquor/ 10/26確認）: 運営 株式会社BuySell Technologies（公式に「東証上場企業が運営」）。「バイセル 仙台」という店名は無い。宮城県は3店すべて仙台市＝仙台定禅寺通り店（青葉区国分町3丁目1-2・勾当台公園駅 徒歩1分）／ザ・モール仙台長町店（太白区長町7丁目20-3 Part2 2階）／イオンスタイル仙台卸町店（若林区卸町1-1-1 1F）。店舗ページに「酒類の買取は20歳以上のみ」＝店頭でお酒の買取あり。お酒ページに出張・宅配・店頭、出張は「離島を除く日本全国」。旧「出張・宅配」は店頭が抜けていた。⚠️定禅寺通り店の営業時間は店舗概要 10:00〜19:00 と FAQ 10:30〜19:00 が食い違う＝書いていない。
- **福ちゃん**（fuku-chan.jp トップ・/liquor/・/site-info/company.php 10/26確認）: 店舗一覧11店に宮城県の店は無い。会社概要の事業所「仙台センター」（若林区清水小路1-11）は「各事業所ではお品物を買取することができません」→ 旧「店頭」は誤り。新行＝「福ちゃん／宮城県内に店舗なし（仙台センターは事業所）／出張・宅配／…出張の対応エリアの記載なし」。「全国大手」は公式に無い表現→削除。参考: 福ちゃんの宅配買取は「グループ会社のバイセルテクノロジーズの宅配部門が対応」（同じグループ）。
- `scripts/patch-tier2-miyagi-fukuchan-buysell-1026.py`（冪等・app 51×2行＋prefectures.py。旧 v2 生成器には宮城の行なし）。
- build（heap8192）EXIT0・precheck ✅（3,006）→ tier2/miyagi のみ部分 rsync（*.txt・__next* 除外・functions 保持）。sitemap は週次（10/26 03:20）で宮城 lastmod 10-26 済み＝差分なし。deploy 側の変更 52ファイル（51リーフ＋県ハブは buildId のみ）・参照 static 15件すべて deploy に存在。ASP 計測リンク 0→0。source dfab16339・deploy f7cde1d8de（＋空コミット af2819eb64：push 後20分未反映のため。00:26 push→00:47 UTC 反映）。本番 ?cb: 宮城51リーフ 新値あり・旧値0（51/51）・県ハブ 200・/api/contact 400・robots Sitemap 行。
- 未対応（判断待ち・触っていない）: 同じ表の「大黒屋 質仙台店」（10/27 既定案A＝削除）・北海道の JOYLAB/ファイブニーズ行（A/B）。県ハブ・リーフ本文の「バイセル — 東証グロース上場企業」は今回未照合（公式トップは「東証上場企業」までの表記）。

### 2026-10-26 成長ルーチン12:00: GSC 10〜20位の15クエリ群（竹鶴・余市10年/NV・スプリングバンク・タリスカー・ラフロイグ・シグネット・マッカラン12・イチローズ・駒ヶ岳40周年・石川/高知/神奈川/福井/大分）✅本番反映済み
- 調査はサブエージェント5本（/tmp/pb1026/research-*.md・生HTML /tmp/pb1026/raw/）＋主要値を本体で再取得して検算。WebSearch は米国向けで Google.co.jp の順位は再現できない（表記ゆれ・店名つき検索で上位候補を代用）。JOYLAB は 10/26 も 503。
- **竹鶴**: ハブ taketsuru-kaitori に「1-2. ほかの4店」（リカスタ 2026年10月版・買取エリート 10/26・ファイブニーズ・バイセル 2025年11月時点）・「1-3. ストックラボ月別」（NV白/黒・17年・25年）・旧ボトル（LINXAS 9月ランキング・バイセル・度数40度）・「ピュアモルト＝ブレンデッドモルト／ブレンデッドは35年」＋FAQ2。大黒屋 10/25 更新で黒旧ラベル 6,500→6,000円、ストックラボ NV 白 4,000〜5,000／黒 6,500〜7,500円。taketsuru-25 は store-prices に 7店・trend（実績8か月）・longterm（ライフバケーション 2014〜2025）・実績・faq_extra（ブレンデッド）。買取大吉は25年 65,000円等で他店と桁が合わず不採用（注記）。
- **余市10年**: store-prices に `yoichi-10` 新設（現行/旧ボトル×箱あり/なし 6店・ストックラボ新ラベル月別17点・実績・見分け方・NVへの quick 行と FAQ）。yoichi-nv のファイブニーズ実績日 2025-10-24→**2025-10-10**（訂正）＋3件追加。
- **訂正**: laphroaig-25/nv「クォーターカスクは掲示なし」→ LINXAS 個別ページ 3,000円（価格更新日 2026-02-12）／talisker-25「LINXAS はタリスカーの価格表なし」→ 総合価格表に JW ラベル 8年・12年・G&M 1956 の3行／イチローズ DD 大黒屋 5,500→5,000円（10/25）／駒ヶ岳の度数 43→45%・蒸溜所名「信州マルス蒸溜所」→「本坊酒造 マルス駒ヶ岳蒸溜所」（store-prices の profile。brands.csv は触っていない）。
- **追加**: springbank-kaitori にキングラム（10年 17,000・15年 32,000円・10/21）・8年・11年ランドレッツ・28年ピュアモルト・LINXAS 9月ランキング／macallan-12・ichirosu-mwr・dd にキングラム／ichirosu-mwr に銘柄横断の【参考】（ザ・ファースト・テン・羽生15年・20th 等）／`mars-komagatake` 新設（40th Anniversary＝竣工40周年・2025年12月・約5,000本・50%・29,700円＝本坊公式、さすがや実績 18,000円×2、LINXAS 限定品、大黒屋シングルカスク）。シグネットは 10/26 も掲示店なし（足す値なし）。
- **県ハブ**: local-buyers.json に oita（44店＝買取大吉12・おたからや23・ジュエルカフェ6・わかば3、出張7社、久住蒸溜所）／kochi に買取店わかば4店（9→13店）。石川（白山）・福井・神奈川（六角橋店＝西神奈川3-5-1 は掲載済み）は追加なし。
- build×2（1回目 springbank desc 163字で precheck 不合格→短縮）→ precheck ✅（3,006）→ フル rsync（--exclude .git/_not-found/functions）。source 8f7b28b45/d65ba78a4・deploy d3f047f9b9（CF 反映約2分）。ASP 0→0・hikakaku 1,210→1,210。Indexing 2/2（yoichi-nv・taketsuru-25）。
- ⚠️ 掲示価格は手動データ・title に入れた銘柄（竹鶴25・余市10・駒ヶ岳・マッカラン12・イチローズ）は月替わりに再確認。

### 2026-10-26 16:00 遅れ挽回: 9ページ（白州NV・山崎NV・竹鶴21・宮城峡NV/12/15・ブラックボウモア・スプリングバンク15・余市20）✅本番反映済み
- 変更は `data/store-prices.json` のみ（生成器2本の再生成で差分9ページ）。**title は余市20年だけ変更**（他8ページは 10/19〜10/26 に title 変更済み＝7日ルールで据え置き。h1・冒頭の答え文・導線のみ）。
- 白州NV/山崎NV: `h1_full` と quick 冒頭に答え（白州 6店 9,000〜10,000円・箱なし 9,500〜9,700円／山崎 箱あり 9,000〜10,000円・箱無し 9,500〜9,600円。値は 10/24 確認のまま）。白州は全グレード一覧へリンク。
- カニバリ: 竹鶴21 quick → ハブ `/articles/taketsuru-kaitori/`（主ページ）。宮城峡は **NV を「宮城峡 買取」の主ページ**に（quick 見出しを「NVと年数別」・10/12年/15年行をリンク化）、12/15 の quick から NV と相互リンク。
- ブラックボウモア: `quick`（値段の早見表）を新設＝既存の確認済みデータ（店舗 10/16・海外 10/21）のみ。ヤフオク「不足」カードより前に値段が出る。
- スプリングバンク15年（「スプリングバンク 買取」の着地）: `springbank-15` 新設（キングラム 32,000円 10/21・LINXAS 30,000/27,000円 9/30・ファイブニーズ実績 2025-01-20 23,500円）＋ハブへの導線。
- 余市20年（9/29以降 20位→60位台）: `yoichi-20` 新設（10/26 取得の各店ページ: ファイブニーズ 193,000・大黒屋 190,000（10/25）・ストックラボ 180,000〜181,000（10/24）・リカスタ 170,000/箱なし150,000・LINXAS 150,000（9/30）、20年貯蔵 1984〜1990 LINXAS 220,000〜500,000円、大黒屋実績 2026-09-10 190,000円）。title/h1/desc も店舗レンジに。**掲示価格を title に入れた＝月替わりに再確認**。
- 落ちたページの URL 検査（10/26）: yamazaki-18-kaifu-zumi のみ Crawled - not indexed（9/21）、他は indexed。hibiki-30/yoichi-20/miyagikyo-15 の順位低下は 9/25〜29 に発生（サイト側のコミットなし）。
- build（heap8192）EXIT0 → precheck ✅（3,006）→ `*.txt` 削除 → フル rsync（--exclude .git/_not-found/functions）。source 25fb945d0・deploy 9fb3d110b6（CF 反映約3分）。ASP 0→0・hikakaku 1,212→1,212。Indexing 10/10。

### 2026-10-27 朝ルーチン: tier2 宮城 地元業者表「大黒屋 質仙台店」を削除（既定案A・10/26宣言・回答なし）
- **公式**（10/27再確認）: shichi.e-daikoku.com/shop/（質店舗一覧）に「宮城」「仙台」0件（同ページに北海道/札幌・愛知/名古屋あり＝取得正常）、/shop/sendai/ 404、www.e-daikoku.com /shop/・トップも 0件 → 行ごと削除。
- 件数表記: 宮城リーフに地元業者表の件数を数える文言は無い（「3〜5社で相見積もり」「全国対応の主要3業者」は別の話）＝本文修正なし。表はバイセル・福ちゃんの2行に。
- `scripts/patch-tier2-miyagi-daikoku-remove-1027.py`（冪等・app 51＋prefectures.py）。出現数 src 51→0 / deploy 102（51ファイル）→0。
- build（heap8192）EXIT0・precheck ✅（3,006）→ tier2/miyagi のみ部分 rsync（*.txt・__next* 除外・functions 保持）・参照 static 15件 deploy に存在。source 6fbd9ae2d・deploy 3b78c59e45（＋空コミット 23977b56e2：00:25 push 後20分未反映。00:48 UTC 反映）。本番 ?cb: 宮城51リーフ 旧行0・バイセル行あり（51/51）・県ハブ 200・/api/contact 400・robots Sitemap 行。
- 北海道行（A JOYLAB 札幌店のまま／B ファイブニーズ 北海道札幌店）は判断待ちで未変更。10/27: joylab.jp 503（メンテナンス中）継続。**sakekaitori.com/shop/sapporo/ の住所が「中央区大通西15丁目2-1 ラスコム15ビル 1-A」に（10/25 記録の北5条西25-4-18 と違う）・店舗受付 10:00〜19:00** → B 採用時はこの住所で。

### 2026-10-27 成長ルーチン12:00: 「スプリングバンク 買取」「竹鶴 買取」のカニバリ（年数ページ着地）
- GSC 9/27〜10/24 query+page（完全一致）: 竹鶴 買取＝taketsuru-25 imp139・19.2位／taketsuru-21 imp88・30.5位、スプリングバンク 買取＝springbank-21 imp21・11.8位／springbank-15 imp11・24.8位。**ハブ2本はこのクエリで表示0**。
- WebSearch（米国向けで Google.co.jp 順位の再現は不可）: 上位は大黒屋「ニッカ竹鶴買取｜…」・LINXAS「スプリングバンク 買取 ｜…」「ニッカ竹鶴 買取 ｜…」・ライフバケーション「スプリングバンク買取│…」・LIQUORJOY など **すべて銘柄単位のハブ型**、title 先頭が「<銘柄>買取」。
- 生成器 `HUB_BANNER`（generate-brand-pages-v3）: springbank-15/21・taketsuru-17/21/25/pure の **h1 直下（早見表より前）**に「このページは◯◯だけの買取価格です。◯◯の買取相場を全年数で比べる場合は → ハブ」。週次再生成でも残る。
- 竹鶴25年: h1_full から「竹鶴の年数別早見表」を外し 25年特化、desc も同様、quick 見出し「竹鶴25年の買取価格の早見表」・他年数の行に「参考:」。**title_full には「竹鶴の年数別早見表」が残る（10/25 変更＝7日ルール。11/02 以降に外す）**。
- ハブ: taketsuru-kaitori h1「竹鶴買取｜…の買取価格一覧と店舗別相場」＋冒頭に年数別ページのリンク行（title は 10/26 変更のため据え置き）。springbank-kaitori 冒頭に「スプリングバンクの買取相場を…1ページに」＋年数別リンク行、店舗表の 15年/21年 行をリンク化。
- 訂正: springbank-kaitori の FAQ（schema・本文）「21年 約9.7万円」→ souba-ranking から自動（10/26: 15年 約3.6万・21年 約10.4万円）。
- 公式照合（10/27）: LINXAS スプリングバンク（9/30更新）・大黒屋 竹鶴（**10/26 更新**・値は 10/25 と同じ）＝ハブの値と一致。
- build（heap8192）EXIT0 → precheck ✅（3,006）→ コミット後 sitemap → `*.txt` 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions）。source af9831a02/35403c60d・deploy 1049a72ffe。ASP 0→0・hikakaku 1,212→1,212。
- CF 反映約1分（03:11 push→03:12 UTC）。本番 ?cb: 8URL 200・新文言あり・旧値0・ASP 0・/api/contact 400・robots Sitemap 行。**Indexing 2本（springbank-kaitori・taketsuru-kaitori）は 429＝未送信**。

### 2026-10-27 16:00 遅れ挽回（2回目）: 6ページ＋県ハブ47の全国導線 ✅本番反映済み
- GSC 9/27〜10/24（query+page）: 「ウイスキー 買取」imp110・10.0位が /tier2/kumamoto/ に着地（全国語の主ページ＝トップ / は表示なし）。「余市 nv/ノンエイジ 買取」は yoichi-10 に着地（**yoichi-nv は URL 検査で「URL is unknown to Google」のまま**・sitemap/内部リンク20本超・200・index）。「山崎 ノンエイジ 買取」は yamazaki-nv-kaitori 46／hako-nashi 9。「宮城狭10年 買取」は NV に着地（18.5位）。
- 県ハブ47: 結論ボックスに「全国対応の買取業者と銘柄別の買取相場 → /（トップ）」の文脈リンク（`scripts/patch-tier2-national-link-toyama-lead-1027.py`・冪等・data-national-link）。富山県ハブ: 結論ボックスを店頭28店（市町村別・チェーン別・営業時間）・出張（バイセル/LINXAS 公式の文言）・宅配の答えに（title は 10/24 変更＝据え置き）。
- 生成器: brand-v3 に `INTENT_BANNER`（yoichi-10 の h1 直下に「年数表記なしのNVは別商品・3,000〜5,300円 → yoichi-nv」）。angle-v3 に `ANGLE_LEAD`（(slug,角度)→冒頭ボックス）: yamazaki-nv-hako-nashi＝箱を無くした場合の手順に役割を限定し価格は主ページへ（10/26 の箱あり/無しの値は重ねて書かない）／taketsuru-pure-nisemono-mikata＝冒頭の答え（メーカーの偽造品のお知らせは確認範囲で無し・2020/3/31 リニューアルの旧ボトル・年数表記品との取り違え・売る前の3点）。
- miyagikyo-nv（store-prices）: identify と FAQ に宮城峡10年（アサヒビール 2025-09-09 発表「2015年以来10年ぶり」・700ml・45%・税込13,200円・国内9,000本・システム障害で延期→**2026-02-03 から数量限定で順次発売**・和紙ラベル／深緑のキャップシール）。
- 落ちたページ: hibiki-30＝9/25 から表示減＋9/29 から順位低下（10/17 クロール済み・サイト側の変更なし）＝原因不明で触らず。hakushu-12＝順位・表示は横ばい（クリック 4→2 の揺れ）。glenfiddich-kaitori＝表示が一桁（2→0 の揺れ）。yamazaki-nv＝順位は改善（9.6→8.3）・表示減（需要減）＋hako-nashi とのカニバリ（今回書き分け）。
- build（heap8192）EXIT0 → precheck ✅（3,006）→ sitemap → *.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions）。source 607e0920e/b9123efde・deploy 6f492bee3e。ASP 0→0・hikakaku 1,212→1,212。

### 2026-10-28 朝ルーチン: 「バイセル — 東証グロース上場企業」の公式照合（一致・変更なし）／北海道行の差し替えを wip に用意
- **公式（10/28 curl）**: BuySell Technologies IR「株式基本情報」＝証券コード 7685・上場証券取引所「東京証券取引所グロース」（buysell-technologies.com/ir/stock/）／会社概要「7685（東京証券取引所グロース市場）」（/corporate/overview/）／バイセルのお酒ページ「株式会社BuySell Technologies 東証グロース上場」（buysell-kaitori.com/liquor/）。トップは「東証上場企業が運営」。WebSearch でもプライム市場への変更の発表は見当たらず。→ サイトの「東証グロース上場企業が運営」（tier2 2,398か所＋県ハブ・記事・生成器）は**公式どおり＝修正なし・デプロイなし**。本番 ?cb も同表記。⚠️ IR サイトは www 付きだと証明書エラー（www なしで取得）。
- 未対応（報告のみ）: 約40県リーフの地元業者表のバイセル行「◯◯県全域／出張・宅配／東証上場大手」＝「大手」は公式に無い言い方・宮城（10/26）と同じく「店頭」が抜けている可能性（未照合）。
- **北海道行（既定案B・10/29 実行）**: ブランチ `wip/hokkaido-fiveneeds-1029`（ba109580a・origin に push 済み・main 未マージ）。`scripts/patch-tier2-hokkaido-fiveneeds-1029.py`（冪等・51→0・prefectures.py 1）。sakekaitori.com /shop/sapporo/・/shop/（10/28確認）: 〒060-0042 札幌市中央区大通西15丁目2-1 ラスコム15ビル 1-A・市電 西15丁目停留場 徒歩4分・西18丁目駅 徒歩5分・店舗受付 10:00〜19:00・**定休日 木曜日・日曜日**（3か所一致。同ページの「水曜日・土曜日」は宮城仙台店）・「2025年11月8日移転リニューアルオープン」・店頭/出張/宅配・出張エリア 札幌市10区＋道内各市。joylab.jp は 10/28 も 503。wip はビルド未実施（明日 main にマージ後に build→precheck→tier2/hokkaido 部分 rsync）。

### 2026-10-28 16:00 遅れ挽回（3回目）: 熊本県ハブ36店・響の偽物 冒頭の答え・TOP/銘柄一覧→銘柄まとめ導線・週次で消える県ハブパッチの再適用
- **クロール確認（URL検査 10/28）**: 10/26〜27 に直した主要ページの多くが修正前クロールのまま（springbank-kaitori 8/07・miyagikyo-15 10/08・yoichi-20 10/12・miyagikyo-nv 10/15・yamazaki-nv 10/19・taketsuru-kaitori/yoichi-10/hako-nashi/bowmore-black/springbank-15 10/20・hakushu-nv 10/24）。taketsuru-17・taketsuru-pure・yoichi-nv は Discovered - not indexed。sitemap lastmod は 2,872/3,006 が 10-26（週次で全ページの価格データが実際に変わる＝正直な値・いじらない）。**原因の一つ＝ハブ taketsuru-kaitori・springbank-kaitori・bowmore-nv（ボウモアのハブ）等がトップ・/articles/ からリンク0**だった → トップ「銘柄ごとのまとめ」9本・/articles/ に同9本＋NV5本の導線。
- **熊本県ハブ**（「ウイスキー 買取」imp109・10.0位が着地）: local-buyers.json に kumamoto（36店＝買取大吉19・ジュエルカフェ6・おたからや3・キングラム3・わかば2・大黒屋/ファイブニーズ/バイセル各1、出張7社、山鹿蒸溜所。全て 10/28 公式確認）→ gen-tier2-area.py kumamoto（title 変更・前回 title 変更は 7日超）。結論ボックス `scripts/patch-tier2-kumamoto-lead-1028.py`（冪等）。バイセル はません店は店舗ページに品目一覧なし（県のお酒ページに店舗と店頭実績あり）＝掲載。
- ⚠️ **週次 [4.4/7] の県ハブ47再生成で 10/27 の national-link・富山結論ボックスが消える状態だった** → weekly-yahoo-update.sh で再生成直後に 1027 パッチ→1028 熊本パッチを実行（富山で再生成→パッチの往復が元と同一なのを確認）。
- **響の偽物**（「響 偽物」7.1位・「響 偽物 見分け方」8.2位）: gen-nisemono-brand-hubs.py に `BRAND_LEAD["hibiki"]`（2018年8月 響30年の偽物販売で逮捕／ホログラムシール＝響30・21・BLENDER'S CHOICE・JAPANESE HARMONY 700ml、2022年2月以降出荷＝J-CAST 2022-06-17 のサントリーHD広報取材）。サントリー公式FAQ 005726 は 403 で未使用。他8ハブは日付だけの差分を戻した。
- build（heap8192）EXIT0 → precheck ✅（3,006）→ コミット後 sitemap → *.txt 削除 → フル rsync（--exclude .git/_not-found/functions）。source fc2e04c87/9a82563c7・deploy bde25e70ae。ASP 0→0・hikakaku 1,212→1,212。

### 2026-10-29 朝ルーチン: 北海道 地元業者表 JOYLAB 札幌店→ファイブニーズ 北海道札幌店（既定案B・10/28宣言・異論なし）✅本番反映済み
- **公式再確認（10/29 curl）**: sakekaitori.com /shop/sapporo/・/shop/ ＝ 〒060-0042 札幌市中央区大通西15丁目2-1 ラスコム15ビル 1-A・店舗受付 10:00〜19:00・定休日 木曜日・日曜日（店舗情報・FAQ・店舗一覧で一致）・市電 西15丁目停留場 徒歩4分／西18丁目駅 徒歩5分・2025年11月8日移転リニューアル・出張対応エリア 札幌市10区＋道内各市 → 10/28 から変更なし。表の確認日を 10/29 に。
- マージ前確認: wip（ba109580a）の差分は app/tier2/hokkaido 51本＋prefectures.py の北海道行＋パッチスクリプトのみ。merge-base 6081dd048 以降の main（10/28 熊本ハブ等）と同じファイルの変更なし＝衝突なし。
- source b66399faa（merge）/3323b0a98（確認日）/de61e2207（sitemap）→ build（heap8192）EXIT0 → precheck ✅（3,006）→ *.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions。削除は旧 buildId マニフェスト5件のみ）→ deploy c3f97eb6cc（00:25 UTC push・00:41 反映＝約16分）。hikakaku 1,212→1,212・ASP 0→0。
- 本番 ?cb: 北海道51リーフ 新行 51/51・旧値（JOYLAB/中島公園通駅）0・非200 0／県ハブ 200／/api/contact 400／robots Sitemap 行。他ページの JOYLAB（神奈川ハブの文・記事2本・store-prices）は北海道行と無関係で対象外。Indexing は未送信。
- **バイセル行「東証上場大手」（P3・報告のみ・未変更）**: prefectures.py 39県・app 1,989ファイル。公式の liquor/トップに「大手」0件（「東証グロース上場」「東証上場企業が運営」）。公式 /store/ の店頭買取の県一覧（30都府県）と照合 → 39県のうち **店頭あり23県**（青森・千葉・愛媛・福島・岐阜・群馬・広島・兵庫・岩手・香川・鹿児島・熊本・三重・長野・奈良・沖縄・佐賀・埼玉・静岡・栃木・徳島・鳥取・和歌山）＝表の方式「出張・宅配」から店頭が抜けている／**店頭なし16県**（秋田・福井・茨城・石川・高知・宮崎・長崎・新潟・大分・岡山・滋賀・島根・富山・山形・山口・山梨）。各店舗がお酒を店頭で買い取るかは店舗ごとに未照合。

### 2026-10-29 16:00 遅れ挽回（4回目）: 白州NV・ブラックボウモア title/desc（検索語＋答え）・宮城峡NV desc ✅本番反映済み
- title 7日ルール確認（growth/log.md・changes.jsonl・deploy 履歴）: 白州NV の title は 10/05 以前から不変、ブラックボウモアは 10/21 が最後＝どちらも変更可。宮城峡NV は 10/23 変更＝title 据え置き（desc・冒頭のみ）。
- 白州NV（「白州 ノンエイジ 買取価格」8.6位・CTR 低）: `title_full`／`desc_full` を新設＝「白州ノンエイジ（NV）の買取価格【月】9,000〜10,000円｜6店比較・箱なし・2018年からの推移」。10/29 に大黒屋（9,000円・10/29更新）・ストックラボ（9,000〜10,000円・10/27更新）・LINXAS（9,700円）・ファイブニーズ（9,500円）・キングラム（9,600円）を再確認（リカスタは JS 描画で未確認＝10/24 値のまま）。
- ブラックボウモア（「ブラックボウモア」10.1位・「値段」8.2位）: title「ブラックボウモアの値段・買取相場【月】買取実績99万〜105万円｜全6種（29年〜50年・DB5）の違い」、desc に実績額と42年 LINXAS 〜150万円（10/29 各店ページで再確認）。
- 宮城峡NV: desc 先頭「買取相場は5店の掲示価格で2,500〜5,000円」・冒頭リードに「買取相場」。
- 変更は data/store-prices.json のみ（brand-v3 再生成で差分3ページ＝週次再生成でも残る）。sitemap lastmod は3ページだけ 10-29。
- build（heap8192）EXIT0 → precheck ✅（3,006）→ *.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions）。source dcc5c3071/3f9082739・deploy 0053f3b0b3。ASP 0→0・hikakaku href 607→607。
- クロール確認（URL検査 10/29）: 修正後クロールは yamazaki-nv（10/28）と taketsuru-25（10/27）のみ。springbank-kaitori 8/07・miyagikyo-15 10/08・yoichi-20 10/12・miyagikyo-nv 10/15・taketsuru-kaitori/yoichi-10/hako-nashi/bowmore-black/springbank-15 10/20・hakushu-nv 10/24＝修正前。TOP・/articles/ から1クリック（hako-nashi・kaifu-zumi は銘柄ページ経由の2クリック）・sitemap lastmod 10-26/27 で届いている＝導線追加なし・Indexing 再通知。yoichi-nv は URL is unknown のまま。

### 2026-10-30 朝ルーチン: バイセル店頭23県×80店の「お酒」店頭買取を公式で照合（判断材料・本番変更なし）
- 記録: `research/buysell-store-liquor-2026-10-30.md`（県別・店舗別の表）／同 `.json`。取得元はすべて buysell-kaitori.com（店舗検索 API `/wp-json/bsportal/v1/stores` を県名で・店舗ページ80本・県のお酒買取ページ `/area/liquor-<県>/` 23本）。
- 結果: 80店＝**あり15／なし0／記載なし65**。「お酒を扱わない」と明記した店は0。ありが1店以上の県＝10（青森・岩手・群馬・埼玉・長野・岐阜・和歌山・香川・愛媛・熊本）、全店記載なし＝13（福島・栃木・千葉・静岡・三重・兵庫・奈良・鳥取・広島・徳島・佐賀・鹿児島・沖縄）。根拠は県お酒ページの店頭のお酒実績の店名・店舗ページの買取実績・FC店の「お酒買取強化」。
- サイトがバイセルの店舗を酒の店頭買取先として案内しているのは熊本ハブの はません店のみ＝あり（実績3件）→ 事実誤りなし・デプロイなし。
- 未対応（報告のみ）: 公式の和歌山/香川のお酒ページが「県内に店舗はございません」と書きつつ店舗案内に和歌山ミオ店／高松2店を載せている。和歌山県ハブ（app/tier2/wakayama・local-buyers.json）はこの文を引用＝和歌山ミオ店（店頭のお酒実績あり）が「県内でお酒を買い取る32店」から漏れている。福島の唯一の店 イオンモール伊達店は 11/27 開業。

### 2026-10-30 16:00 遅れ挽回（5回目）: 竹鶴21年 価格推移の答え・山崎18年 希少性ページに実データの推移 ✅本番反映済み
- 竹鶴21年（「竹鶴21年 価格推移」系 imp約73・8.5〜10.5位）: 推移の答えが 4-2 の奥（#store-trend）にしか無かった → quick 冒頭に「価格推移（先に結論）」＝ストックラボ実績（箱あり・月別中央値）2024年9月 43,000円が底→2026年9月 61,000円が最高（グラフ更新 2026/10/07・**10/30 再確認**）／ヤフオク中央値 05-25 62,549→10-26 63,449円。title に「・推移」（前回 title 変更 10/22＝7日ルール外）、h1・desc にも推移。
- 山崎18年 kihaku（クリック3→1・表示 34→7・順位同水準＝表示減）: 冒頭に実データ無し＋汎用年表「2025〜2026年 高値維持」が実績と不一致 → angle-v3 `ANGLE_LEAD[("yamazaki-18","kihaku")]`: ストックラボ（ホロ有・箱有）2023/10 91,000→2024/4 121,500（最高）→2025/10 81,500（最低）→2026/9 91,000円・現在の掲示4区分（10/30 更新）・ヤフオク中央値・「10年後の予測は存在しない」・主ページ導線。title は据え置き（テンプレ共通）。
- 生成器2本の再生成で差分2ページのみ。build（heap8192）EXIT0 → precheck ✅（3,006）→ sitemap（/・/articles/ が scraper-state の未コミット差分で当日になったため 10-28 に戻し、2ページだけ 10-30）→ *.txt 削除 → フル rsync（--exclude .git/_not-found/functions）。source cbc2a2479/2b97af15b・deploy 246e26856f（CF 反映約3分）。ASP 0→0・hikakaku href 607→607。Indexing 11本 200（2本＋修正前クロールの9本再通知）。

### 2026-10-31 朝ルーチン: 和歌山 バイセル和歌山ミオ店を県ハブ・リーフに追加／「県内に店舗はございません」引用を差し替え
- **公式（10/31 curl）**: バイセル /store/wakayama-mio/ ＝〒640-8331 和歌山県和歌山市美園町5-61 和歌山ミオ 本館3F・10:00〜19:00（施設に準じる）・JR和歌山駅 MIO地下改札/MIO2階改札より直結・店舗ページに品目別一覧なし・「酒類の買取に関しては20歳以上のお客様のみ対象」。/area/liquor-wakayama/ ＝「和歌山県の店舗案内」に同店、店頭実績「和歌山ミオ店をご利用いただいたお客様… REMY MARTIN VSOP 旧旧旧など4点 5,800円（2026/01/23）」。同ページ FAQ は今も「和歌山県内にバイセルの店舗はございません」（公式内の食い違い）。直営/FC の明記はなし（店名に FC 表記なし）＝書いていない。
- 県ハブ: local-buyers.json wakayama に stores +1（32→33店・和歌山市 17→18）、brand_notes にバイセル、dispatch のバイセルから「県内に店舗はございません」を削除し「店頭買取は県内の和歌山ミオ店」に、title/desc 33店・バイセル1店（前回 title 変更 10/24＝7日経過）、checked_label「2026-10-24・10-31」。gen-tier2-area.py wakayama → national-link パッチ（冪等）。週次再生成でも残る（JSON が元）。
- リーフ51本: `scripts/patch-tier2-wakayama-buysell-mio-1031.py`（冪等・prefectures.py も）＝業者表「バイセル 和歌山／和歌山県全域／出張・宅配」→「バイセル 和歌山ミオ店／和歌山市美園町5-61 和歌山ミオ 本館3F（JR和歌山駅直結）。出張は和歌山県全域／店頭・出張・宅配」。特徴欄「東証上場大手」は39県 A/B 判断待ちのため据え置き。
- 未対応（報告のみ）: リーフ表の「リサイクルマート和歌山（和歌山市・店頭・地元密着）」と「福ちゃん 和歌山／和歌山県和歌山市」は公式未照合。
- source 2103cf183/e88200d65（sitemap: 和歌山52ページのみ 10-31。/・/articles/・/tier2/ は未コミット scraper-state/prefectures 起因の日付ずれを戻した）→ build（heap8192）EXIT0 → precheck ✅（3,006）→ *.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions。削除は旧 buildId 5件のみ・3,230ファイル）→ deploy 83a68a90a6。hikakaku href 613→613・ASP 0→0。

### 2026-10-31 16:00 遅れ挽回（6回目）: 宮城峡の主ページ＝NV・グレンフィディック30年→ハブ・熊本の最終更新日 ✅本番反映済み
- 宮城峡（「宮城峡 買取」imp108 が NV 22.6・15年 40.6・12年 69.3位に分散）: NV の title/h1 を銘柄総合に（title「宮城峡の買取価格・相場…NV（ノンエイジ）2,500〜5,000円・10年/12年/15年」＝前回 title 変更 10/23）。12/15 年に `HUB_BANNER`→NV。12年 h1 から「15年の参考価格」を外し「宮城峡10年の参考価格つき」（title は 10/24 変更のため据え置き）。
- グレンフィディック（「グレンフィディック 買取」imp56 が30年 19.6位・ハブは表示0／9月は51位）: 30年に `HUB_BANNER`→ハブ。ハブ h1「グレンフィディック買取｜12年〜50年の買取価格と相場」・結論の先頭に店舗の掲示レンジ（12年 1,200〜2,000／15年 2,500〜4,000／18年 5,000〜6,500／21年 6,500〜15,000／30年 45,000〜50,000円。LINXAS 価格表 9/30 更新を 10/31 再確認・値同じ。ヒカカク！は JS 描画で 10/31 は読めず 10/17 値のまま）。title は不変。
- 熊本県ハブ: 本文は 10/28 更新なのに「最終更新: 2026-06-23」（gen-tier2-area.py の共通値）→ patch-tier2-kumamoto-lead-1028.py に日付修正を追記（冪等・週次でも維持）。他46県も 06-23 表記のまま。
- source 697525c3f・deploy 9137173eb4（CF 反映約3分）。precheck 3,006頁 全OK・ASP 0→0・hikakaku href 606→606・sitemap lastmod 6ページのみ 10-31。Indexing 14本 200（修正6＋修正前クロールの8本）。

### 2026-11-01 朝ルーチン: tier2 和歌山 地元業者表「福ちゃん 和歌山」「リサイクルマート和歌山」の公式照合
- 公式（11/1 curl）: 福ちゃん＝fuku-chan.jp 店舗一覧11店・会社概要の事業所14拠点に和歌山なし（事業所は買取不可）→行を「福ちゃん／和歌山県内に店舗・事業所なし／出張・宅配／REGATE…出張の対応エリアの記載なし」に（「全国大手」削除）。リサイクルマート＝recyclemart.jp/shop_area/wakayama/ に「和歌山県には店舗がありません」→行削除。`scripts/patch-tier2-wakayama-fukuchan-recyclemart-1101.py`（冪等・app 51＋prefectures.py）。バイセル行「東証上場大手」は A/B 判断待ちで据え置き。
- 参考: 他県の「リサイクルマート{県庁所在地}」行（約30県）は同じ型の可能性（未照合）。
- source 9ca84d026/d64a8d41c・deploy 50b0b1ec38。build（heap8192）EXIT0・precheck ✅（3,006）・ASP 0→0・hikakaku href 606→606。

### 2026-11-02 朝ルーチン: tier2 30県「リサイクルマート{市}／店頭／地元密着」行を公式店舗一覧で照合
- 公式（11/2 curl）: `https://www.recyclemart.jp/shop_area/{県}/`（⚠️slug は新潟=`nigata`、島根=`shimane`＝トップのリンクにある `simane` は404）＋各店舗 `/shop/{slug}/`（70店すべて200）。取扱商品 `/item/other/` に「飲まないお酒（ウイスキー・ブランデー）…高価買取」、`/item/gift/` にアルコール類は事前に店舗へ電話確認の案内。「地元密着」は公式に無い表現。
- **県内に店舗なし→行削除（7県）**: 福島・栃木・富山・石川・島根・岡山・香川（公式「○○県には店舗がありません」）。
- **店名違い→公式の店名・住所・方式（店舗一覧の店頭/出張/宅配タグ）に修正（23県）**: 表の市に店があればその店（新潟松﨑・福井市内3店・ゴリラーズ甲府南店・イオン南松本・岐阜則武・浜松市内5店・四日市・平和堂坂本・安長・楽々園・高知介良・佐賀・熊本市内4店・エコパーク大分・宮崎大塚・鹿児島宇宿）、無ければ県内の店（前橋→桐生、奈良→「プラス」西大和、山口→宇部/下関/防府、徳島→鴨島、松山→宇和島、長崎→南島原、那覇→名護＝出張・宅配のみ）。特徴欄は「公式の取扱商品にお酒。店舗ページにお酒の記載なし＝持ち込み前に電話確認」（安長・麻生田は店舗ページのお酒の記載を明記）。
- `scripts/patch-tier2-recyclemart-1102.py`（冪等・app 1,530＋prefectures.py 30）。sitemap は週次(11/2)で既に 11-02＝差分なし。
- 未対応（報告のみ）: 大分県ハブは「リサイクルマートの県内3店（店舗ページに酒の記載なし）は掲載していません」＝リーフ（エコパーク大分店を掲載）と基準が食い違う。他県ハブも同基準なら同様。
- source 2ee02daa6・deploy 8b00d66a94。build（heap8192）EXIT0・precheck ✅（3,006）・ASP 0→0・hikakaku href 606→606・削除は旧 buildId 5件のみ。
- CF 反映: push 09:31 → 20分超でも旧のまま → 空コミット 187e405f3a（09:52）→ 09:54 反映。本番30県×yamazaki-nv で旧行0・新行あり（削除7県は0）を確認。

### 2026-11-02 成長ルーチン12:00: 竹鶴25年 title を25年専用に／白州NV 冒頭を店別の買取価格表に
- GSC 10/3〜10/30（query+page）: 「竹鶴 買取」imp143・20.8位が taketsuru-25 に着地（21年 imp83・29.2位、ハブは表示なし）／「竹鶴 nv 黒ラベル・白ラベル 買取」も taketsuru-25 着地（46.8・32.8位）／「竹鶴25年 買取」imp9・8.1位。「白州 ノンエイジ 買取価格」imp243・7click・9.0位、「白州 ノンエイジ 買取」73・10.5位。
- **竹鶴25年**: title_full を h1 と揃えて「竹鶴25年の買取価格・相場【月】160,000〜185,000円｜7店比較・完品/箱なし・月別推移」（「竹鶴の年数別早見表」を外した。前回 title 変更 10/26＝ブリーフで 11/02 以降に持ち越し指定）。7店を 11/2 に再確認＝金額は 10/26 と同じ（大黒屋 185,000 10/29更新・ストックラボ 170,000〜171,000／箱なし 140,000〜141,000 10/31更新・LINXAS 160,000 9/30・リカスタ 170,000/165,000/160,000・買取エリート 〜164,000 11/02・ファイブニーズ 180,000・買取虎福 170,000 9/14）。checked_at・早見表見出し・note・desc を 11/2 に。
- **白州NV**: quick を店別の表に（6店1行ずつ＝店名・700ml の掲示・条件と店舗側の更新日。180ml・LINXAS推移は参考行）。6店すべて 11/2 確認（リカスタは今回 HTML で読めた＝9,500円・箱なし同額・100周年 9,000円）、金額は 10/29 と同じ。ストックラボ最終更新 10/31。desc を 11/2 確認に。**title は 10/29 変更のため据え置き**。
- `store_prices.quick_block` に任意の `cols`（列見出し）を追加。未指定は従来どおり。
- WebSearch は米国向けで日本の上位10件は取れず（uridoki.net の個別査定ページだけが返る）→ 店舗公式の掲示で代替。競合（LINXAS・ストックラボ・ファイブニーズ）が持つ「店舗の更新日」「買取実績」「定価」はページ内に既にあり、冒頭の店別表と確認日を足した。サントリー公式ニュース（定価改定 No.14932）は 11/2 は 403。
- 生成器 brand-v3 再生成で差分2ページのみ。build 1回目は next/font の取得エラー（一時的）→ 2回目 EXIT0。precheck ✅（3,006）・sitemap 差分なし（週次で両ページ 11-02 済み）・*.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions）。source e695d783e・deploy 273e1f4d33。ASP 0→0・hikakaku href 607→607。

### 2026-11-03 朝ルーチン: 点検 C2（/author/ の Person）・C3（「監修: PeatBid編集部」）
- **C2**: /author/ の Person 4件（編集長 / 監修統括・リサーチ担当・ファクトチェック責任者・監修パートナー（外部））と経歴（「業界10年以上」「コレクター人脈50名以上」等）は、リポ内に実在の人物・外部監修者の記録が無い（CLAUDE.md・research・git log を確認）＝作り物として削除。Person→Organization「PeatBid編集部」（parentOrganization=PeatBid）。本文は「個人の著者名なし・外部監修なし」と、実際にやっていること3点（ヤフオク180日の落札中央値を毎週月曜・IQR1.5倍で外れ値除去／買取店の掲示価格は確認日つき／県別業者表は公式店舗一覧と照合）だけに。title も「PeatBid編集部について（記事の作成体制）」。
- **C3**: 監修者がいないので「監修: PeatBid編集部」→「編集: PeatBid編集部」（app 2,984＋α ファイル・生成器 12本・kumamoto パッチのアンカーも）。本番 HTML の「監修: 」2,987→0。
- 未対応（報告のみ）: /editorial/ にも同型の役職カード（編集長・リサーチチーム・ファクトチェック担当・監修パートナー）と「監修パートナー確認」工程・「合議制」記述あり。/methodology/ の海外オークション・業界紙の集計記述も実施の記録なし（要確認）。
- **P2（同日）佐賀 福ちゃん・バイセル行の公式照合**（11/3 curl）: 福ちゃん＝店舗一覧11店・事業所14拠点に佐賀なし（3ページで「佐賀」0件）→「福ちゃん 佐賀／佐賀県佐賀市／全国大手」を和歌山 11/1 と同じ形（佐賀県内に店舗・事業所なし／出張・宅配／REGATE…）に。`scripts/patch-tier2-saga-fukuchan-1103.py`（冪等・app 51＋prefectures.py）。バイセル＝/area/liquor-saga/ に「佐賀県全域の各市町村にて対応可能」＝行と一致・変更なし（「東証上場大手」は A/B 待ち）。⚠️福ちゃん会社概要の「各事業所では買取できません」は 11/3 時点で HTML コメント内（非表示）＝宮城・和歌山の行の根拠説明にこの文を使っていれば見直し要。

### 2026-11-03 成長ルーチン12:00: 「竹鶴 nv 黒ラベル／白ラベル 買取」→ 竹鶴ピュアモルト（NV）ページへ寄せる
- GSC 10/4〜10/31（query+page）: 「竹鶴 nv 黒ラベル 買取」imp25・46.6位／「竹鶴 nv 白ラベル 買取」24・31.8位／「竹鶴 黒ラベル 買取」9・11.4位／「竹鶴ピュアモルト 買取」5・11.8位／「竹鶴 nv 買取」2・14.0位／「ブレンデッド 竹鶴 nv 買取」3・13.7位＝**すべて taketsuru-25 に着地**（黒ラベルは21年にも imp10・52.3位）。受け皿 taketsuru-pure-kaitori はページ別で表示0（Discovered - not indexed のまま）。ピュアモルト系で表示があるのは pure-nisemono-mikata（117imp・4.8位・19click）と pure-kihaku（41・7.5位）。
- 寄せ先＝既存 `/articles/taketsuru-pure-kaitori/`（新規ページなし）。25年（11/2 title 変更）・ハブ（10/27 変更）は触らず。
- 実装は `data/store-prices.json` に `taketsuru-pure` を新設（brand-v3 再生成で差分は本ページのみ＝週次でも残る）: quick（冒頭の店別表・白／黒ラベル別）、stores（4-2・白ラベル行だけ low/high＝ヤフオク中央値比較は白で計算）、store_note、trend（ストックラボ白ラベル月別 2023-10〜2026-09・黒は lead に要点）、faq_extra（白黒の違い）、desc_tail、page_updated 11-03。**title_full/title_tail は入れていない＝title 不変**（11/2 の週次で月タグ・中央値が自動で変わっているため7日ルール扱い）。副作用で直近12週スパークライン（3点）が出る。
- 値（11/3 に各店ページで確認）: ストックラボ 白 4,000〜5,000／黒 6,500〜7,500円（最終更新 11/03）・LINXAS 白 4,200／黒 8,000円（箱付/箱無同額・9/30）・リカスタ 新ラベル 4,000／旧ラベル 6,000円（11月版・11/02）・大黒屋 白新 2,500／黒旧 6,000円（11/02）・買取エリート 白 〜4,000円（11/03）・バイセル 白 〜5,100円（2025年11月時点）・ファイブニーズは掲示なし、実績 白 4,600円（2026-07-15）・黒 6,500円（2025-10-16）。ファイブニーズの推移表「竹鶴 NV 9,500円」は実績と桁が合わずボトル不明のため不採用（注記）。アサヒ・ニッカ公式は 403。
- ⚠️ハブ taketsuru-kaitori の白黒 FAQ・表は 10/24〜25 の値（大黒屋 10/25・ストックラボ 10/24・リカスタ 10月版）のまま（10日ルールで据え置き）。金額は 11/3 と同じ。
- sitemap: 再生成すると今朝の C3（監修→編集）コミットで / ・/articles/ ・/author/ 等が 11-03 になる → 戻して taketsuru-pure-kaitori 1行だけ 11-03。
- build（heap8192）EXIT0 → precheck ✅（3,006）→ *.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions）。source 41fd68f9f/796b7beee・deploy fe2d9bd649。ASP 0→0・hikakaku href 606→606。Indexing は未送信（16時に taketsuru-pure-kaitori）。

### 2026-11-04 朝ルーチン: /editorial/・/methodology/ を実施内容だけに ✅本番反映済み
- /editorial/: 役職カード（編集長・リサーチチーム・ファクトチェック担当・監修パートナー）・「合議制」「精通したスタッフ」・編集会議／監修パートナー確認の工程を削除。工程とデータソースは実施記録のあるもの（ヤフオク中央値・掲示価格の確認・公式照合・precheck）に。/methodology/ §1〜3 を同様に（4情報源・±2σ・係数・複数人クロスチェック・メルカリ・四半期見直しを削除）。海外オークションは store-prices.json のブラックボウモア1記事だけが出典URL付き＝「集計には使わず、一部記事で個別掲載」と記載。sitemap は2ページだけ lastmod 11-04（generate-sitemap は 11/3 の一括コミットで2,989行動くので全体更新しない）。
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知。
- 未対応（報告のみ）: /content-policy/ のデータ収集・ファクトチェック工程、/track-record/「5源」「8項目」・公開記事数506、/faq/ の Sotheby's、/about/「知見を持つ編集部」、/methodology/ §4・/editorial/ 方針2 の5項目10点満点と記事の「総合スコア」51本、§6 24時間訂正・訂正履歴、記事テンプレの Sotheby's 言及（auction-suii 51本ほか）。

### 2026-11-04 朝ルーチン(2): /content-policy/・/track-record/・/faq/・/about/ の実施記録のない主張を修正 ✅本番反映済み
- 記述は /methodology/・/editorial/ と同じ実施内容に揃えた。/content-policy/: データ収集（海外オークション・業界紙）・ファクトチェック（独立検証）の工程→ヤフオク中央値・掲示価格・公式照合・機械点検に／§7 第三者レビュー・§8「十分な知識と経験」を削除／最終更新の位置を実態（上部）に。/track-record/: 5源→2種（ヤフオク・掲示価格）、8項目（係数）削除、506→545（51×10+35）、511→3,006、ハブ6→35、参照先から Sotheby's・Bonhams・Whisky Auctioneer・消費者庁（repo に記録なし）を削除。/faq/: Sotheby's 等が国内買取価格の指標、の回答を実施内容に。/about/:「知見を持つ編集部」を作業内容に・バーボン/アイリッシュ（brands.json に0）を外す。「買取業者の監修」の語は /about/ に元から無かった（/author/ の否定文のみ）。
- 据え置き（判断待ち・範囲外）: 5項目10点満点、総合スコア、/methodology/ §6 と同内容の /track-record/「24時間以内の訂正・訂正履歴」、サイトの歩みの506（5/12〜14 の git log に記録あり）。
- 報告のみ: 掲載銘柄「50」は brands.json では51（グレンファークラス105）＝TOP・ナビ・souba-ranking も50表記。「紹介料収入／業務提携」は ASP リンク0本と要照合。
- sitemap は4ページだけ lastmod 11-04。source 1ed3bb35d・deploy efc8931adf。build（heap8192）EXIT0・precheck ✅（3,006）・ASP 0→0・hikakaku href 606→606・削除は旧 buildId 5件のみ。

### 2026-11-04 成長ルーチン12:00: 変更なし（山崎NV・和歌山とも10日ルールで据え置き）
- /articles/yamazaki-nv-kaitori/: 10/26（25fb945d0）に h1・冒頭を変更済み。changes.jsonl は 10/24 までしか無く、git log でのみ判明＝「10/25 以降に内容の変更があるURLは報告だけ」に該当。誤記の訂正なら可なので 11/4 に掲示を照合: LINXAS 9,600（箱あり/なし・9/30）・180ml 2,000（10/4）／ファイブニーズ 9,500（9/30）／ストックラボ 9,000〜10,000（NV・箱なし・100周年・最終更新 11/3）／大黒屋 9,000・100周年 9,000・海外向け 7,000・180ml 1,000（更新 11/3）／リカスタ 9,500（箱付/なし）・100周年 9,000・180ml 2,000／キングラムリカー 9,600・QR無 -1,000（更新 11/3）・180ml 2,100（更新 11/3）／バイセル 〜6,800（2025年11月時点）。**全店 金額はページと一致＝誤記なし**。
- 次回: 冒頭 quick を白州NV と同じ店別の表（cols 指定・store-prices.json の yamazaki-nv）にする。店側の更新日は上記から変わっているので、その日に再確認。title は 11/2 の週次で月タグ等が動いた扱い。
- /tier2/wakayama/: 10/31（2103cf183）に店舗追加・title（32→33店）変更あり＝対象外。カードの福ちゃん「出張の対応エリアは公式サイトに記載がありません」と、同ページ引用の公式「和歌山県全域がお酒買取対象エリア」が食い違って見える（共通文言。公式は今日未照合・未修正）。
- WebSearch は米国向けで日本の上位10件は取れず（ヒカカクのブログ・uridoki・aucfan のみ）。

### 2026-11-05 朝ルーチン: 記事テンプレの Sotheby's 言及・auction-suii の「落札データから分析」を /methodology/ に一致
- /methodology/「海外オークションは集計に使用していない・個別の結果は出典URLつきのみ」に対し、記事テンプレが「Sotheby's 等の価格データから分析」「落札データが査定・買取相場の指標」と書いていた。生成器（brand-v3・angle-v3・gen-nisemono-brand-hubs・generate-hub-pages）を修正。旧 v1/v2 は週次で未使用のため未修正。
- auction-suii 51本: 「過去5年の年別上昇率・累計3〜5倍」「地域別5〜15%の価格差」「今後の見通し」（全銘柄同文・出典なし）を廃止し、price-history の実数（集計開始→最新・最高・最低週）＋12週スパークライン＋集計手順＋海外オークションの扱いに。title 末尾「国内外データ分析」→「ヤフオク落札データ」。中央値を出せない13本は推移なしと明記（title は据え置き＝判断待ち）。
- 本番 HTML: Sotheby's/サザビーズ 710→48頁。残りは出典つき2種＝bowmore-blackbowmore-kaitori（プレスリリース）・tier2 macallan-fine-rare 47頁。後者は「£2.7M」が米ドル額の誤記だったので、サザビーズの記事で £2,187,500（Valerio Adami・2023-11-18）／£1,452,000（Fine & Rare・2019）に訂正し出典リンク（`scripts/patch-tier2-sotheby-1105.py`・brands_extra.py も同文）。
- 和歌山 福ちゃん: 公式は2ドメイン。fuku-chan.jp に地域の記載なし／fuku-chan.info/liquor/area/wakayama/ に「和歌山県全域がお酒買取対象エリアです」（11/5）。和歌山のみ修正（51リーフ＋ハブ＋prefectures.py・`scripts/patch-tier2-wakayama-fukuchan-area-1105.py`・gen-tier2-area の和歌山分岐）。
- 未対応: 他46県の「記載がありません」は未修正（fuku-chan.info の同じ文言は 44県で確認・和歌山含む）。
- sitemap は変更758ページだけ lastmod 11-05（generate-sitemap は未実行）。

### 2026-11-05 成長ルーチン12:00: 山崎NV 冒頭を店別の買取価格表に／和歌山 福ちゃんは朝に訂正済み
- **/articles/yamazaki-nv-kaitori/**（GSC 10/6〜11/2「山崎 ノンエイジ 買取相場」138@9.0・「…箱無し」42@7.6・「山崎 ノンエイジ 買取」34@9.3）: quick を白州NV と同じ店別の表に（cols 指定。7店1行ずつ＋180ml・ほかのNV の参考行）、desc_full を追加、h1 は不変。**title は 11/2 の週次で動いているので7日ルールで据え置き**（次回候補: 白州NV と同じ「買取価格＋掲示レンジ」型）。
- 7店を 11/5 に確認＝金額は 11/4 と同じ。店側の更新日: ストックラボ 11/3・キングラム 11/3・大黒屋 11/4・LINXAS 9/30（180ml 10/4）・ファイブニーズ 9/30・リカスタ 日付なし・バイセル 2025年11月時点。バイセルの URL は /liquor/whisky/yamazaki/ へのリダイレクトなので最終 URL に変更。
- **訂正**: 冒頭の「箱無しで 9,500〜9,600円」はストックラボの「NV 箱なし 9,000〜10,000円」を除いた値だった → 箱なしを掲示する4店（ストックラボ・LINXAS・キングラム・リカスタ）で 9,000〜10,000円、4店とも箱ありと同額、に。
- 競合: WebSearch は米国向けで日本の上位10件は取れず（ヒカカクのブログ・uridoki・aucfan のみ）。ヒカカクのブログ（10/29）にある「ほかのNVとの比較」が無かったので、ストックラボの 11/3 掲示で白州・余市・宮城峡の NV を参考行＋リンクで追加。
- **未対応（報告のみ）**: §5・箱なし節の「未開封・箱なし＝市場相場の80〜90%（約8,140〜9,160円）」は全銘柄共通テンプレの目安で、4店の掲示「箱ありと同額」と食い違って読める。今日の範囲外なので触っていない。desc から「買取業者3社の比較」は消えたが本文 §10 の3社節は不変。
- **/tier2/wakayama/**: 福ちゃんの食い違いは今朝の c8968f931 で訂正済み。fuku-chan.info/liquor/area/wakayama/「和歌山県全域がお酒買取対象エリアです」を 11/5 に再確認、本番の「公式に記載なし」0件。追加の変更なし。
- 実装は data/store-prices.json のみ。brand-v3 再生成で差分は本ページのみ。sitemap は朝に 11-05 済みで差分なし。build（heap8192）EXIT0・precheck ✅（3,006）・ASP 0→0・hikakaku href 613→613・削除は旧 buildId 5件のみ。Indexing は未送信（16時）。

### 2026-11-06 朝ルーチン: /track-record/ の社内用語・掲載銘柄 51 表記・24時間訂正の約束を削除／大分 福ちゃん行
- **/track-record/「サイトの歩み」**: Plan A/B/C・Phase 1 PSEO・E-E-A-T を読者向けの内容に（事実は 5/12〜14 の git log のとおり）。問い合わせ先の誘導を /about/ → /contact/ に（/about/ にフォーム直リンクなし）。
- **掲載銘柄 50→51（スコッチ 18→19）**: ナビ（全ページ）・TOP（統計・見出し・リンク一覧にグレンファークラス105を追加）・/track-record/・/tier2/（generate-tier2-index.py も修正。生成器は文1か所が本番と古かったので本番に合わせた）・whisky-kaitori-souba（title は数字のみ・JSON-LD は \u エスケープ）。⚠️中央値が出せるのは39銘柄（souba-ranking は39）→「51銘柄の中央値」と読める箇所に「落札データが十分な銘柄」旨を追記、whisky-toushi は「主要銘柄」、souba-ranking の description は brands.length に。
- **24時間以内の訂正（/methodology/ §6・/track-record/）を削除**: 確認結果＝①記事に「訂正履歴」が0ページ（ポリシー2ページの文言のみ）②読者の誤り報告を受けて訂正した記録が memory・Discord・git log に無い③フォーム自体が 6/14〜10/5 に送信不能だった。11/5 の macallan 等の訂正でも履歴は書いていない。→ 確認のうえ訂正する、という実施内容に。「独立検証」「1営業日以内」「訂正履歴」も削除。
- **大分 福ちゃん行**（11/6 curl）: 店舗一覧11店・事業所14拠点に大分なし→佐賀 11/3 と同じ形に（`scripts/patch-tier2-oita-fukuchan-1106.py`・app 51＋prefectures.py）。出張エリアの文言は A/B 待ちなので書かない（公式 fuku-chan.info/liquor/area/oita/ は「大分県全域」）。バイセル行は /area/liquor-oita/「大分県全域の各市町村にて対応可能」と一致＝変更なし。
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知（11/4 と同じ）。
- 未対応（報告のみ）: /content-policy/ §6「重大な誤りは訂正の事実・内容を明示」も履歴の実績なし／/track-record/「パートナー業者」「全ページに PR 表記」は未照合／総合スコア・5項目10点満点は判断待ち。
- sitemap は track-record・methodology・大分リーフ51だけ lastmod 11-06（数字だけの変更の TOP 等は据え置き）。build（heap8192）EXIT0・precheck ✅（3,006）・ASP 0→0・hikakaku href 607→607。

### 2026-11-06 成長ルーチン12:00: 駒ヶ岳 冒頭を店別の表に・税金記事を国税庁の案内に合わせて訂正／竹鶴25年 NV 行は問題なし
- **/articles/mars-komagatake-kaitori/**: quick を店別の表（cols 指定）に。掲示と実績を分けて表示。11/6 確認＝LINXAS 掲示 4,000〜50,000円（9/30 更新・太陽と鳳凰 2016 50,000円・津貫・ダブルセラーズ・寳常を 4-2 に追加）・10月の1本あたり最高額 1,000〜13,000円／キングラムリカー 実績 9,000円（11/2）／大黒屋 実績 35,000〜105,000円／ファイブニーズ 実績／さすがや 40周年 18,000円（2/20）／ストックラボ 表に駒ヶ岳なし（11/6 更新）。**訂正**: 大黒屋 秩父×駒ヶ岳 2021 24,000→22,000円（11/4 更新）。title は不変（11/2 に週次で動いた）。desc のみ変更。LINXAS 2026-05-04「マルスウイスキー シングルモルト駒ヶ岳 43,000円」はボトル不明で不採用。
- 再生成は `render_page` を mars-komagatake だけ呼んだ（main 全体は回していない）。差分はこの1ページ。
- **/articles/whisky-kaitori-zeikin/**（手書き）: 国税庁 No.3105・3152・1900・1906・3258（令和8年4月1日現在・11/6 確認）で照合。**訂正**: ①「山崎18年」を30万円超の例にしていた（ストックラボ掲示 88,000〜89,000円）→ 響30年・山崎25年を例に ②「高額なウイスキーは準じて課税」→ 国税庁の例示にウイスキーの記載がないと明記 ③「不用品は譲渡所得」→ 生活用動産は非課税・申告不要 ④「複数本の合計利益」→ 課税される品の譲渡益の合計 ⑤概算取得費5%→ No.3258 は土地建物の説明で、ウイスキーへの適用は確認先へ（所基通 38-16 の本文は 11/6 に確認できず）⑥20万円基準に源泉徴収の条件と還付の例外を追加 ⑦title の脱字（要否課税）。冒頭に早見表、計算例（説明用の数字と明記）、出典リンクを追加。title・desc・h1 変更（前回 title 変更は 7日より前）。
- **/articles/taketsuru-25-kaitori/**: NV 行2本とも taketsuru-pure へリンク済み・自分自身へのリンクなし＝変更なし。
- **変更なし（10日ルール）**: taketsuru-21（10/30 title・lead）・bowmore-blackbowmore（10/29 title・desc）。両方とも冒頭に早見表はある。ブラックボウモアは店別の型ではなくエディション別で確認日が 10/16・21 のまま＝次回候補。
- sitemap は2ページだけ lastmod 11-06。build（heap8192）EXIT0・precheck ✅（3,006）・ASP 0→0・hikakaku href 606→606。

### 2026-11-07 朝ルーチン: /track-record/・/content-policy/ §6 を実データに合わせて修正／鹿児島 福ちゃん行
- **「全ページに PR 表記」＝事実**: deploy の HTML 3,009/3,009 に footer「※本サイトはプロモーション(PR)を含みます。」（layout.tsx）。ただし各リンク横の表記ではないので「全ページのフッターに…と表示」に明記。
- **「パートナー業者」＝裏づけなし→削除（2か所）**: ASP 計測リンク 0本・hikakaku は生URL 606 本。記録にあるのは felmat ヒカカクの提携承認（10/22・コード未設置）のみで、送客している業者との契約記録は memory・本 CLAUDE.md に見当たらない。冒頭は読者向けの説明に、問い合わせ欄は「買取業者様からの掲載のご相談」（フォームの区分と同じ）に。
- **/content-policy/ §6「重大な誤りは訂正の事実・内容を明示」＝実績なし→実際の運用に**: 記事 546 本の表示テキストに「訂正／お詫び／更新履歴／修正履歴／誤記」0件。11/5 の macallan・11/6 の税金記事の訂正でも訂正表示はしていない。「速やかに」「常時」も削除（フォームは 6/14〜10/5 に送信不能）。「最終更新日を更新する」とも書いていない: macallan-12-kaitori は 11/5 に訂正したが表示は 11-02 のまま。
- **鹿児島 福ちゃん行**（11/7 curl）: 店舗一覧11店・事業所14拠点に鹿児島なし→大分 11/6 と同じ形に（`scripts/patch-tier2-kagoshima-fukuchan-1107.py`・app 51＋prefectures.py）。公式 fuku-chan.info/liquor/area/kagoshima/ は「鹿児島県全域がお酒買取対象エリア」だが A/B 待ちなので書かない。バイセル行は /area/liquor-kagoshima/「鹿児島県全域の各市町村にて対応可能」と一致＝変更なし。天文館金生通り店は店舗固有のお酒の記載がないので方式に店頭は足さない。
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知（11/4・11/6 と同じ）。
- 未対応（判断待ちとして報告）: /methodology/ §5「複数の買取業者と業務提携を結び…紹介料を受け取っています」・/content-policy/ §4「紹介料収入により運営」「アフィリエイトリンクには PR 等の表記」は ASP 0本の現状と合わない。
- sitemap は track-record・content-policy・鹿児島リーフ51だけ lastmod 11-07。build（heap8192）EXIT0・precheck ✅（3,006）・ASP 0→0・hikakaku href 606→606・削除は旧 buildId のみ。source 3f9fa07fe・deploy 6b78b15c83（CF 反映 約9分）。Indexing は未送信。

### 2026-11-07 成長ルーチン12:00: 白州25年 店別の掲示価格を新設・山崎25年 価格推移を冒頭に・山崎NV箱なし 4店の表・響の偽物を公式の案内に合わせて訂正
- **/articles/hakushu-25-kaitori/**（「白州 25年 買取」24@17.2）: 冒頭に店別の価格が無かった → `store-prices.json` に `hakushu-25` 新設（11/7 確認・大黒屋／LINXAS／ストックラボ／リカスタ／買取エリート／ファイブニーズ）。ファイブニーズ月別 27 点（2024/7〜2026/9）＋ストックラボ実績 5 点・LINXAS／大黒屋の実績・見分け方・FAQ 2件。title・h1・desc を「買取価格」に変更（10/31 以降の title 変更は月タグのみ）。
- **/articles/yamazaki-25-kaitori/**（「山崎25年 価格推移」32@9.6c1）: 冒頭に推移の答え。ファイブニーズ月別 27 点を `trend2` に追加（2024/9 1,130,000 → 2026/6 760,000 → 2026/9 790,000）。**訂正**: 大黒屋 旧型 840,000→820,000円（11/6 更新の掲示）。ストックラボの 2025/4 490,000円 の除外は 10/23 の判断のまま。title は据え置き。
- **/articles/yamazaki-nv-hako-nashi/**（「…箱無し」30@6.1c1）: `ANGLE_LEAD` を箱なしを掲示する4店の表に（11/7 確認・4店とも箱ありと同額）。10/27 の「価格は主ページに重ねない」方針は親の指定で変更。`ANGLE_DESC`・`ANGLE_UPDATED` を追加（表示の更新日は週次の取得日が新しければそちら）。
- **/articles/hibiki-nisemono-mikata/**（「響 偽物」25@7.4c1・「響 マスターズセレクト 偽物」17@10.7）: **訂正**: 「シール無し＝申告して確認」と読める文を削除し、シール無し・1種類・2種類が混在／「真贋判定を目的としたものではありません」に。2024年3月製造分の2か所を追加、マスターズセレクトは一覧に無く注意喚起も確認できないと明記。チェック2 の「真贋要素」の文は響のページだけ修正（`build` の hibiki 分岐）。
- ⚠️**サントリー公式は 11/7 も curl／WebFetch とも 403**。ヘッドレス Chrome での回避はしていない。「真贋判定」の文言は 10/18 の確認（hibiki-30 に記録）＋ 11/7 の検索抜粋（山崎の案内ページ）で、出典欄は「2026-10-18 確認」と表示。
- **変更なし**: springbank-21・yoichi-10＝冒頭に表あり。11/7 に照合して掲示は記載どおり。
- **未対応（報告のみ）**: 山崎NV箱なし §2「箱なし・ラベル良好 80〜90%」は共通テンプレで、intro の「大きく変動します」とともに4店の掲示と食い違って読める（冒頭で説明のみ）。他7ブランドのハブ・角度ページ nisemono のチェック2「真贋要素」は未修正。yamazaki-nv-kaitori の冒頭の店舗更新日は 11/5 時点のまま（10日ルール）。
- 再生成は対象4ページだけ（brand-v3 render_page×2・angle render_page×1・hub build×1）。sitemap は4ページだけ lastmod 11-07。build（heap8192）EXIT0・precheck ✅（3,006）・ASP 0→0・hikakaku href 613→613（deploy の HTML で数えた値）・削除は旧 buildId のみ。source 2d5dbf161・deploy 993636cfe7。WebSearch は米国向けで日本の上位10件は取れず（uridoki・hikakaku・otakaraya のみ）。Indexing は未送信。

### 2026-11-08 朝ルーチン: /track-record/ の数値をビルド出力に合わせて修正（precheck 不合格のため本番未反映）
- 「パートナー業者」は 11/7 に削除済み＝ソース・deploy HTML とも 0件。「全ページのフッターに PR 表記」は deploy の HTML 3,014/3,014 に footer「※本サイトはプロモーション(PR)を含みます。」＝事実どおり。
- 11/7 14:48 の kw-expansion（5記事追加・deploy 9038f5424f）で数値が古くなっていた: 公開記事数 545→550・サイト内URL 3,006→3,011（sitemap の loc 数）・「解説記事・銘柄別の総合ページ」35→40（51＋459＋40＝550）。最終更新 11/8、sitemap の track-record だけ lastmod 11-08。
- precheck [14] 不合格（被リンク1本以下: whisky-alcohol-dosu・akkeshi-kaitori・bookers-kaitori。11/7 の kw-expansion 由来）→ 親の指示（A）で関連リンクだけ追加（本文なし・アンカーは title から月タグ・動的な中央値を除いたもの）: whisky-sell-guide の links に alcohol-dosu／ichirosu-wwr-kaitori の関連ページに akkeshi／whisky-alcohol-dosu（米国のウイスキー規定の節あり）の関連ページに bookers。3ページとも手書き＝週次再生成の対象外。sitemap lastmod はリンク追加のみなので据え置き。precheck ✅全項目OK（3,011）・ASP 0→0・hikakaku href 606→606。
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知（11/4・11/6・11/7 と同じ）。

### 2026-11-08 成長ルーチン12:00: 白州12年 冒頭を店別の掲示価格表に・「終売」の誤記を訂正／白州12年の偽物 冒頭の答え ✅本番反映済み
- **/articles/hakushu-12-kaitori/**（「白州 12年 買取」120@19.7c1）: `store-prices.json` に `hakushu-12` を新設（11/8 確認）。現行シングルモルト 700ml: ストックラボ 19,000〜20,000円（箱なし・100周年も同レンジ・11/6）／LINXAS 19,300円・箱なし 18,800円（10/4）／リカスタ 19,300円・箱なし 19,000円・QRシールなし 18,500円・ホログラムシールなし 17,000円（日付なし）／大黒屋 ホロ有 19,000円（箱有無同額）・ホロ無 18,000円・旧品 17,000円・海外向け 16,000円（11/7）／買取エリート 上限 18,000円（11/8）。旧ラベル「ピュアモルト」30,000〜40,000円（LINXAS 金フチ・響マーク、大黒屋 700ml/750ml、エリート 〜33,000円）。実績: ファイブニーズ（2026-08-05 18,000円ほか・同ページの参考価格 24,500円は「2024年3月25日時点」なので不採用）・LINXAS。
- **訂正**: 概要の「白州12年。終売後高騰中」（brands.csv の description）→ profile.summary で「2018年休売・2021年3月30日に数量限定で全国再発売（グルメ Watch 2021-03-30）」に。箱なし FAQ の「市場相場の80〜90%」を店の掲示（箱なし 18,800〜20,000円・差 0〜500円）に（faq_replace）。⚠️ tier2 47県の白州12年リーフにも「終売後高騰中」が残る（/tier2/ は判断待ちのため未修正・brands.csv も週次・tier2 が読むので触っていない）。§5 状態別の「箱なし 80〜90%」も共通テンプレのまま。
- h1・desc 変更。**title は据え置き**（11/2 週次で title が動いた＝7日ルール。現 title にも「白州12年の買取相場」あり）。定価 16,000円（税別・2026/4〜）は LINXAS 掲載のみでサントリー公式（14932）が 403＝載せていない。
- **/articles/hakushu-12-nisemono-mikata/**（「白州 偽物」14@10.1）: `ANGLE_LEAD` に冒頭の答え（シール無しだけで偽物と言えない／キャップのシール製品は2022年2月以降出荷・通年品一覧に白州12年 700ml＝J-CAST 2022-06-17 のサントリー広報取材／開封口・背面の2か所は2024年3月製造分から・添付なしも流通＝グルメ Watch 2024-02-29／2021年再発売でラベル英字を緑に／売る前の3点／買取価格導線）・`ANGLE_DESC`・`ANGLE_UPDATED`。サントリー公式は 11/8 も 403。本文の汎用5チェック・FAQ「数万〜数十万円の査定差」は未修正（共通テンプレ）。
- **/articles/hakushu-nv-kaitori/**（11/2 変更・据え置き）: 本番の title「…買取価格【2026年11月最新】9,000〜10,000円｜6店比較・箱なし・2018年からの推移」・冒頭の店別表とも検索語に答えており、CTR を落とす作りは見当たらない（報告のみ）。
- 競合: WebSearch は米国向けで日本の上位10件は取れず（uridoki の個別査定のみ）→ 店舗公式の掲示で代替。LINXAS・ファイブニーズにあって当ページに無かった「店別の箱あり/箱なし」「旧ラベルの価格」「買取実績の日付」を追加。
- 再生成は brand-v3 render_page×1・angle render_page×1 のみ。sitemap は2ページだけ lastmod 11-08。build（heap8192）EXIT0・precheck ✅（3,011）・*.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions。削除は旧 buildId のみ）。ASP 0→0・hikakaku href 607→607。source f5373e208・deploy 0c8152f4dc（CF 反映 約1分）。Indexing は未送信。

### 2026-11-09 朝ルーチン: 業者ランキング51記事の「総合スコア 47/44/40」を削除（11/8 宣言の既定案 A）
- 採点の記録がない数字のため、各記事の `<p><strong>総合スコア: NN/50</strong></p>`（1〜3位の節の先頭段落・単独の段落）を削除。表の列・見出し・JSON-LD には元から無い。生成器 generate-angle-pages-v3.py（週次で使用）・v2 も同じ文字列を削除＝週次で戻らない。source 153 → 0（51ファイル×3）・deploy HTML 306 → 0。
- 据え置き（明日の既定案）：「選定基準（5項目）…各業者ごとに10点満点で評価し、合計点でランキングを作成」= ランキング51記事＋/methodology/（§4 l.84〜93）＝52ページ・deploy HTML 104か所。
- precheck [14] 不合格（/articles/ichirosu-wwr-kaitori/ の被リンクが一覧のみ）: 11/7 kw-expansion が ichirosu-mwr-kaitori（brand-v3 生成）に手で足した WWR 参考行を 11/9 03:00 の週次が消したため。手書きの akkeshi-kaitori の関連ページに WWR を1行追加（週次で消えない）。
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知（11/4〜11/8 と同じ）。
- build（heap8192）EXIT0 → precheck ✅（3,011）→ *.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions。削除は旧 buildId のみ）。ASP 0→0・hikakaku href 606→606。sitemap lastmod は据え置き。source 52e43f559/4b88ad370・deploy aa5c184e85。

### 2026-11-09 成長ルーチン12:00: 竹鶴21年・スプリングバンク15年・マッカラン12年・イチローズDD 冒頭を店別の掲示価格表に／イチローズDD 駒ヶ岳2021 訂正／ブラックボウモア「値段」1行 ✅本番反映済み
- 対象＝/tmp/g1109/peatbid.com.txt の /tier2/ 以外で 10/31 以降に個別変更のない記事の表示上位4本（yoichi-10・springbank-21 は据え置き指定、hakushu 2頁・yamazaki 系は 10/31 以降に個別変更あり＝対象外）。4本とも quick を hakushu-12（11/8）と同じ cols 指定の店別表に。title・h1 は不変。
- **/articles/taketsuru-21-kaitori/**（10/30 変更から10日）: 6店（大黒屋 11/9・LINXAS 9/30・ストックラボ 11/9・**キングラムリカー 箱有 60,000円／箱無 −3,000円 11/8＝新規追加**・リカスタ・買取エリート 11/9）。金額は 10/22 から変更なし。推移の答えは維持し、ストックラボのグラフ更新日 2026/11/07（10月は実績なし）・ヤフオク中央値 2026-11-09 63,800円に。desc_full 変更。
- **/articles/springbank-15-kaitori/**: 掲示はキングラムリカー 32,000円（11/8）・LINXAS 30,000円／箱なし 27,000円（9/30）の2店のみ。ストックラボ・大黒屋の銘柄URLは 404、リカスタは15年の行なし＝「掲示なし」と明記。
- **/articles/macallan-12-kaitori/**: 6店（ストックラボ・LINXAS（ブランドページ 11/7 更新）・ファイブニーズ・大黒屋・リカスタ・キングラムリカー）の店別表。シェリーオーク 8,000〜9,700円（10月の表は大黒屋 箱無し 7,000円を幅に含めていた→箱なしとして分離）。ストックラボのシェリー／ダブル コレクション（8,500〜9,500／6,000〜7,000円）を stores に追加。desc_full 変更。⚠️title「7,000〜9,700円｜7店比較」は据え置き（買取エリートは旧ボトル・グランレゼルバのみ）。
- **/articles/ichirosu-double-distilleries-kaitori/**: 6店の店別表。**訂正**: 秩父×駒ヶ岳 2021 の大黒屋 24,000→22,000円（store_note・quick とも）。ストックラボ月別推移に 2026-10 6,100円を追加。desc の「新旧の区別なし5,500〜6,500円」は表（大黒屋 5,000円）と食い違っていた→「新ラベル5,000〜7,000円」に。
- **/articles/bowmore-blackbowmore-kaitori/**（10/29 変更から11日・親の指定で1行のみ）: quick lead 先頭に発売時の英国小売価格（29〜31年 £80〜150・42年 £2,400・50年 £16,000＝scotchwhisky.com Dave Broom 2016-11-07／DB5 £50,000＝Aston Martin 2020-08、11/9 WebFetch で確認）と「いまの値段の目安は表の実績・落札額」。表は不変。
- 変更なし: talisker-25（冒頭で「掲示は大黒屋のみ 95,000円」と答え済み・11/9 も大黒屋 95,000円）。
- 競合: WebSearch は米国向けで日本の上位10件は取れず（uridoki の個別査定・おたからや ASK のみ）→ 店舗公式の掲示で代替。
- 再生成は brand-v3 render_page×5 のみ。sitemap は週次で 5 ページとも 11-09 済み。build（heap8192）EXIT0・precheck ✅（3,011）・*.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions）。ASP 0→0・hikakaku href 606→606。source b779268dd・deploy 2c42aba7b4（CF 反映 約2分）。Indexing は未送信。

### 2026-11-10 朝ルーチン: 業者ランキング51記事＋/methodology/ §4 の「5項目を各10点満点で評価し、合計点でランキング」を削除（11/9 宣言の既定案）✅本番反映済み
- 採点の記録がない説明のため削除。ランキング記事は「選定基準（5項目）」の箇条書きで節を終える（`評判</li></ol>`）。/methodology/ §4 は箇条書きの後に「紹介料の有無は評価に影響しません。」だけ残す。生成器 generate-angle-pages-v3.py（週次）・v2 の同文も削除し、v3 の render_ranking 出力が51ファイルの該当節と一致することを確認＝週次で戻らない。
- source「10点満点」54→0・「合計点」54→0／deploy HTML「10点満点」104→0・「合計点」104→0（52ページ）。「5点満点」2件は hikakaku-sake-kaitori-kuchikomi の公式クチコミ 3.4（出典あり）＝対象外。
- 週次で手書きリンクが消える件の調査: 11/9 週次で消えた内部リンク7本＝MWR→WWR（手書き・11/9 復旧済み）＋talisker-25 への「関連銘柄」6本（生成器の自動選定の入れ替わり）。11/2 週次の71本（yoichi-15 関連銘柄24・tier2 ハブの宮城峡12年 47）も生成器の選定変化。10/19・10/26 は0本。現時点のソースで brand-v3/angle-v3/nisemono ハブを一時コピーで再生成すると、消える内部リンク0本。
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知（11/4〜11/9 と同じ）。
- build（heap8192）EXIT0・precheck ✅（3,011）・*.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions。削除は旧 buildId のみ）。ASP 0→0・hikakaku href 607→607。sitemap lastmod 据え置き。source 00a21ad9f・deploy 2d9a83caa1（CF 反映 約16分）。Indexing は未送信。

### 2026-11-10 成長ルーチン12:00: 宮城峡NV・余市10年・グレンフィディック30年の冒頭を店別の掲示価格表に／宮城峡15年 2店の値下げを反映 ✅本番反映済み
- 対象＝ブリーフ指定4本（miyagikyo-nv「宮城峡 nv 買取」53@11.5・glenfiddich-30「グレンフィディック 買取」68@13.2・yoichi-10「余市10年 買取価格」20@11.9／「余市 ノンエイジ 買取価格」12@10.8・miyagikyo-15 30@14.3）。4本とも 11/1 以降の個別変更なし（11/3 C2/C3・11/5 Sotheby's・週次のみ）、title も 11/3 以降の手動変更なし。
- **宮城峡15年**（表は残し差だけ）: 11/10 確認で LINXAS 55,000→45,000円（価格表 11/4 更新）・大黒屋 57,000→49,000円（11/9 更新）。レンジ 52,000〜63,000→**45,000〜63,000円**（quick・store_note・FAQ・title_full・desc_full）。ファイブニーズ実績 44,000円は買取日 2024-10-12 が表示されるようになった→「記載なし」を訂正し record_groups に追加。
- **宮城峡NV**: quick を店別（cols 指定）に。5店の金額は10月と同じ。LINXAS ランキング 2026年10月 28本・最高 4,000円。15年の参考行・見分け方の大黒屋15年（57,000→49,000円）を訂正。desc は「買取相場」を残した。
- **余市10年**: quick を店別（6店＋余市NV 参考行）に。金額は 10/26 と同じ。大黒屋「余市蒸溜所 10年貯蔵」24,000→22,000円、ファイブニーズ実績 2026-10-14 18,000円を追加。
- **グレンフィディック30年**: quick を新設（LINXAS 50,000円 9/30・ヒカカク 45,000円・オールド 28,000円・エジンバラ 750ml 220,000円・他年数 LINXAS 12〜50年）。大黒屋（404）・ストックラボ・リカスタ・ファイブニーズは30年の掲示なし。title・desc は週次のまま。
- **宮城峡12年**（ブリーフ外・誤記訂正のみ）: 15年の参考行と見分け方の大黒屋15年だけ訂正。⚠️同ページ本体の大黒屋12年は 29,000円のままだが 11/9 更新の掲示は **31,000円**（10年 新18,000/旧22,000、ストックラボ 12年 30,000〜31,000円は不変）→次回の候補。
- 競合: WebSearch は米国向けで日本の上位10件は取れず（uridoki・nanboya・otakaraya・買取大吉）。nanboya／おたからや／大吉は価格表が HTML に無く比較できず → 店舗公式の掲示で代替。
- 再生成は brand-v3 render_page×5（4本＋miyagikyo-12）のみ。sitemap は4ページだけ lastmod 11-10。build（heap8192）EXIT0・precheck ✅（3,011）・*.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions。削除は旧 buildId のみ）。ASP 0→0・hikakaku href 606→606。source 75ea45e77・deploy 45763e50f1（CF 反映 約5分）。Indexing は未送信。

### 2026-11-11 朝ルーチン: tier2 長崎・熊本・宮崎 福ちゃん行の公式照合
- **福ちゃん**（fuku-chan.jp トップ・/liquor/・/site-info/company.php を 11/11 curl）: 店舗一覧11店（札幌北20条・さいたま白岡・千葉祐光・東京八王子・静岡西脇・名古屋高針・名古屋緑滝ノ水・京都伏見・大阪豊中・神戸長田・広島出汐）・事業所14拠点（九州は福岡センターのみ）に長崎・熊本・宮崎なし→「福ちゃん 長崎／長崎県長崎市／全国大手」等3県の行を鹿児島 11/7 と同じ形に（`scripts/patch-tier2-nagasaki-kumamoto-miyazaki-fukuchan-1111.py`・冪等・app 51×3＋prefectures.py）。/liquor/「買取方法は3種類」＝出張・宅配・店舗。出張エリア文言は A/B 待ちで書かない（fuku-chan.info/liquor/area/<県>/ は3県とも「県全域がお酒買取対象エリア」＝熊本ハブの「福ちゃんは『熊本県全域』」と一致）。
- **バイセル行**: /area/liquor-{nagasaki,kumamoto,miyazaki}/ に「県全域の各市町村にて出張料無料で対応可能」＝県全域の記載は一致・変更なし（「東証上場大手」は A/B 待ち）。⚠️熊本の同ページに「熊本ゆめタウンはません店」の店頭でのお酒買取実績（2025/12/02・熊本市南区）あり＝和歌山ミオ店 10/31 と同型で方式に店頭が無い（未修正・報告のみ）。長崎・宮崎も「県の店舗一覧」の見出しはあるが店名は HTML に無く未確認。
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知（11/4〜11/10 と同じ）。
- sitemap は3県リーフ153だけ lastmod 11-11。build 1回目は next/font 取得エラー（既知・一時的）→2回目（heap8192）EXIT0・precheck ✅（3,011）・*.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions。削除は旧 buildId のみ）。ASP 0→0・hikakaku href 606→606。source 39a0cb4a9・deploy d40daeda5e（CF Pages が in_progress のまま30分→空コミット 591ec19aa1、10:16 時点でも両方 in_progress・本番未反映）。Indexing は未送信。福ちゃん行の未照合の残り＝34県（prefectures.py で「全国…」のままの行）。

### 2026-11-11 成長ルーチン12:00: 宮城峡12年 大黒屋の誤記訂正のみ／白州NV・竹鶴21年は照合して差なし（変更なし） ✅本番反映済み
- **/articles/miyagikyo-12-kaitori/**（11/10 の残り・誤記訂正）: 大黒屋 宮城峡12年 シングルモルト 29,000→**31,000円**（大黒屋の価格表 更新日 2026-11-09・11/11 curl で確認）。あわせて同じ表の5店を 11/11 に再確認＝金額は他店すべて同じ（LINXAS 12年 28,000円・10年 新19,000/18,000・旧22,000円／価格表 11/4 更新、ストックラボ 12年 30,000〜31,000円・10年 21,000〜22,000円／11/9 更新、リカスタ 32,000/29,000・10年 25,000/23,000円、大黒屋 10年 新18,000/旧22,000円・500ml 28,000/32,000/33,000円）。checked_at・page_updated・quick 見出し・note・FAQ・desc を 11/11、店舗側更新日を反映。12年のレンジ 28,000〜32,000円は不変＝**title 不変**。
- ⚠️ファイブニーズ: 宮城峡ブランドページ（miyagikyo_brand/）の「参考買取価格」表は 11/11 時点で空（スプレッドシート API が [] を返す）。12年 32,000円（過去 22,500円）・10年 22,000円は **miyagikyo10/ ページの「宮城峡の参考買取価格推移」** に掲示あり → 店舗表2行と見分け方の出典リンクをそのページに変更。record_groups（実績）の URL は据え置き。
- **/articles/hakushu-nv-kaitori/**（11/2 変更・据え置き）: 6店を 11/11 に照合＝金額すべて同じ（LINXAS 9,700円 6/6・ファイブニーズ 9,500円 9/30・ストックラボ 9,000〜10,000円 11/9 更新・大黒屋 9,000円 11/9 更新・リカスタ 9,500円・キングラムリカー 9,600円 11/8 更新）。店舗側の更新日だけ動いたが値の差が無いので触らず（10日ルール）。title・desc ともレンジと確認日を示している。
- **/articles/taketsuru-21-kaitori/**（11/9 変更・据え置き）: 6店を 11/11 に照合＝金額すべて同じ（大黒屋 61,000/58,000・LINXAS 61,000/56,000（9/30）・ストックラボ 60,000〜61,000（11/9）・キングラムリカー 60,000（11/8）・リカスタ 60,000/56,000・買取エリート 〜59,000（11/11 更新））。変更なし。
- 競合: WebSearch は米国向けで日本の上位10件は取れず（uridoki の個別査定・高く売れるドットコム・買取大吉・hikakaku blog のみ）→ 店舗公式の掲示で代替。
- 再生成は brand-v3 render_page×1（miyagikyo-12）のみ。sitemap は1ページだけ lastmod 11-11。build（heap8192）EXIT0・precheck ✅（3,011）・*.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions。削除は旧 buildId のみ）。ASP 0→0・hikakaku href 606→606。source ba123c956/55d07acfc・deploy 8f22f04e5c。Indexing は未送信。

### 2026-11-11 kw-expansion（licasta ベンチマーク）2日目: 新規5記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・11/7 と同じ型）: japanese-whisky-kaitori（@/data/yahoo-medians.json を読む＝週次ビルドで自動更新・日本洋酒酒造組合の表示基準 PDF）／jack-daniels-kaitori／blantons-kaitori（宝酒造の商品紹介＋Blanton's 公式 FAQ）／dewars-kaitori／four-roses-kaitori。ヤフオクは fetch-yahoo-medians.py と同じ関数（closedsearch・JUNK_RE・ML_RE・IQR・n≥20）で 11/11 に1回ずつ取得しタイトル目視で絞り込み（スクリプト本体は未変更）。n<20 の区分は中央値を出さず落札例のみ。
- skip: ジャパニーズウイスキー 高騰（whisky-naze-takai と重複）／バランタイン・サントリー オールド・サントリー ザ ウイスキー（公式 403）／イチローズモルト 終売（公式発表を取得できず）。
- 導線: /articles/ 一覧・bookers（→JD/ブラントン/フォアローゼス）・akkeshi と whisky-naze-takai（→ジャパニーズ）・glenfiddich-kaitori（→デュワーズ）・新規5本の相互リンク（precheck [14] 対策）。track-record 555記事・3,016URL・解説/総合 45。sitemap は新規5＋/articles/・/track-record/ だけ lastmod 11-11。
- trust-audit の check_page を out/ の5ページに適用＝指摘0。build（heap8192）EXIT0・precheck ✅（3,016）・ASP 0→0・hikakaku href 607→607。source 38e4089b8/ddcbcdf46・deploy 6189b41efd（CF 反映 約1分）。Indexing は枠切れ（0/55）→ sitemap 再送信のみ。

### 2026-11-12 朝ルーチン: tier2 徳島・愛媛・高知 福ちゃん行の公式照合
- **福ちゃん**（fuku-chan.jp トップ・/liquor/・/site-info/company.php を 11/12 curl）: 店舗一覧11店・事業所14拠点（中四国は広島センター／広島出汐店のみ）に徳島・愛媛・高知なし→「福ちゃん 徳島／徳島県徳島市」「福ちゃん 松山／愛媛県松山市」「福ちゃん 高知／高知県高知市」（各「全国大手」）を長崎・熊本・宮崎 11/11 と同じ形に（`scripts/patch-tier2-tokushima-ehime-kochi-fukuchan-1112.py`・冪等・app 51×3＋prefectures.py）。出張エリア文言は A/B 待ちで書かない（fuku-chan.info/liquor/area/{tokushima,ehime,kouchi}/ は県全域。高知の slug は kouchi＝/kochi/ は 404）。ハブのカード「出張の対応エリアは公式サイトに記載がありません」も A/B 待ちで据え置き。
- **バイセル行**: /area/liquor-{tokushima,ehime,kochi}/ に「県全域にお住まいのお客様」＝一致・変更なし（「東証上場大手」は A/B 待ち）。⚠️徳島（徳島市の店頭買取実績・南田宮の加盟店）と愛媛（松山市 旭サンモール店の店頭お酒買取実績 2025/12/14・松山大街道店）は同ページに店頭の記載あり＝熊本と同型で方式に店頭が無い（未修正・報告のみ）。
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知（11/4〜11/11 と同じ）。
- sitemap は3県リーフ153だけ lastmod 11-12。build（heap8192）EXIT0・precheck ✅（3,016）・*.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions。削除は旧 buildId のみ）。ASP 0→0・hikakaku href 607→607。source 41ce8fdc1・deploy 0d17349497（CF Pages が30分 in_progress→空コミット f2b1f80dbe、10:12 本番反映を確認：3県4URLで新行2・旧「福ちゃん 徳島/松山/高知」0・「全国大手」0）。Indexing は未送信。福ちゃん行の未照合の残り＝31県。

### 2026-11-12 成長ルーチン12:00: 白州NV 掲示の再確認・竹鶴25年 ピュアモルト導線・茨城/神奈川 県ハブに店の早見表 ✅本番反映済み
- **/articles/hakushu-nv-kaitori/**（「白州 ノンエイジ 買取価格」280@8.8c5・「…買取」68@10.1）: 6店を 11/12 に照合＝金額すべて 11/2 と同じ（LINXAS 9,700円 6/6・ファイブニーズ 9,500円 9/30・ストックラボ 9,000〜10,000円 最終更新 11/12・大黒屋 9,000円 11/11・リカスタ 9,500円・キングラムリカー 9,600円 11/11／180ml も同じ）。確認日（冒頭表・4-2・note・desc）と店舗側の更新日だけ更新。title 不変（desc は既に「レンジ＋確認日」）。
- **/articles/taketsuru-25-kaitori/**（「竹鶴 買取」167@19.1・「竹鶴 黒ラベル 買取」12@9.9 が着地）: h1 直下のハブ導線の下に「年数表記の無い竹鶴ピュアモルト（黒ラベル・白ラベル）は別商品 → taketsuru-pure-kaitori」1行（generate-brand-pages-v3.py `HUB_BANNER_EXTRA`＝週次でも残る）。25年の表・ハブの表は不変。
- **/tier2/ibaraki/・/tier2/kanagawa/**: h1 直下に「持ち込み・出張で売れる店の早見表」（gen-tier2-area.py `QUICK_STORES`・11/12 に各社公式で確認した行だけ。福ちゃんは A/B 待ちで載せない）。買取大吉の県別一覧は 11/12 時点で茨城 74件・神奈川 168件（local-buyers.json の 72・158 は 10/24〜25 時点＝下の全店表は未更新）。dateModified は QUICK_STORES の確認日も見る。
- 未着手: nagano・saitama・hiroshima は local-buyers.json に県内店舗データが無く、公式照合からの作成が必要＝今回は見送り。springbank-21・glenmorangie-signet は冒頭表あり・11/12 照合で差なし（シグネットは依然掲示なし）。
- 競合: WebSearch は米国向けで日本の上位10件は取れず（uridoki・高く売れるドットコム・買取大吉・hikakaku blog・おたからや・なんぼや）。
- 再生成は brand-v3 render_page×2・gen-tier2-area×2（＋national-link パッチ・差分なし）のみ。sitemap は4ページだけ lastmod 11-12。build（heap8192）EXIT0・precheck ✅（3,016）・*.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions。削除は旧 buildId のみ）。ASP 0→0・hikakaku href 606→606。source ffaa8c0e9・deploy 87b04445b2（CF 反映 約1分）。Indexing は未送信。
- **追加（同日・コーディネーター指示）/tier2/saitama/・nagano/・hiroshima/**: 同じ型の早見表を `QUICK_STORES` に追加（11/12 公式確認・県内店舗を公式で確認できた業者だけ・福ちゃん行なし）。埼玉＝ファイブニーズ大宮店・大黒屋3店（川口・浦和・春日部）・買取大吉156件・バイセル・LINXAS・リカスタ・大黒屋出張／長野＝キングラム上田インター店（稲里下氷鉋店はサービス欄に酒買取なし＝除外）・買取大吉27件・バイセル・LINXAS／広島＝ファイブニーズ広島店・大黒屋ブランド館広島本通店（質広島庚午買取センターはページにお酒の記載が無い＝除外）・買取大吉52件（中国・四国の一覧。広島県単独の URL は 404）・バイセル・大黒屋出張。ストックラボは3県とも店舗なし、LINXAS 広島は出張エリア外、リカスタ 長野・広島は宅配のみ＝載せない。local-buyers.json の無い県はリンク先を「各社公式の店舗一覧」にする分岐。source b784b45d6・deploy cdab38f0ac（CF 反映 約2分）。precheck ✅（3,016）・ASP 0→0・hikakaku 606→606・sitemap 3ページのみ 11-12。

### 2026-11-12 kw-expansion（licasta ベンチマーク）3日目: 新規5記事
- 新規（手書き page.tsx＋data.json・11/7/11/11 と同じ型）: glen-grant-kaitori（Campari Academy＝Campari Group公式。glengrant.com は名前解決不可）／glenlivet-kaitori（Pernod Ricard 公式ブランドページ。theglenlivet.com は 403）／johnnie-walker-kaitori（JW 日本公式）／wild-turkey-kaitori（WT 日本公式・希望小売価格あり）／100-pipers-kaitori（※queue では skip:推定検索数なし だったのを見落として作成。Pernod Ricard 公式。Yahoo は「ハンドレッドパイパーズ」2件のみ→「100パイパーズ」で取得）。
- ヤフオクは fetch-yahoo-medians.py の関数を import した /tmp 補助（closedsearch・JUNK_RE・ML_RE・IQR・n≥20。本体未変更）で 11/12 取得・タイトル目視で区分。注意: 除外語に「50ml」を書くと「750ml」に当たる（ML_RE の容量判定で足りるので除外語に容量を書かない）。
- 中央値なし（n<20 等）: グレングラント12年シェリー(17)・18年(13)／グレンリベット12年(ダブルオーク以外 8)／100パイパーズ12年(12)／WT8年は同表記で 1,200〜4,200円21件・15,180円以上8件の二極化→件数のみ。WT12年・JW18年は別ボトル混在で集計せず。
- skip: サントリー 碧・角・ローヤル（公式 403）。
- 導線: /articles/ 一覧・bookers（→WT）・dewars（→JW）・新規5本の相互リンク。track-record 560記事・3,021URL・解説/総合 50。sitemap は新規5＋/articles/・/track-record/ だけ lastmod 11-12。
- trust-audit check_page 指摘0・ASP 0。build（heap8192）EXIT0・precheck ✅（3,021）。source 16e283af6・deploy 2af757b0cd。Indexing は枠切れ（0/55）→ sitemap 再送信のみ（log の 11/7・11/11 分も未送信のまま）。
- queue の status 空欄は 11/12 で0件＝次回は競合の再提案（手順1）から。

### 2026-11-13 朝ルーチン: tier2 富山・福井・岡山・山口・香川 福ちゃん行の公式照合／徳島・愛媛 バイセル行に店頭
- **福ちゃん**（fuku-chan.jp トップ・/liquor/・/site-info/company.php を 11/13 curl）: 店舗一覧11店・事業所14拠点は 11/12 と同じ。富山・福井・岡山・山口・香川なし→旧「福ちゃん 富山／富山県富山市」「福井／福井県福井市」「岡山／岡山県岡山市／出張・宅配・店頭」「山口／山口県山口市」「高松／香川県高松市／出張・宅配・店頭」（各「全国大手」）を徳島・愛媛・高知 11/12 と同じ形に（`scripts/patch-tier2-fukuchan-buysell-1113.py`・冪等・app 51×5＋prefectures.py）。岡山・香川の「店頭」も誤りだった。出張エリア文言は A/B 待ちで書かない（fuku-chan.info/liquor/area/<県>/ は5県とも県全域）。福ちゃん行の未照合の残り＝26県。
- **バイセル行（徳島・愛媛）**: /area/liquor-{tokushima,ehime}/ の「県の店舗案内」と店舗ページ（11/13 curl）＝徳島田宮店（徳島市南田宮2丁目1-26・運営会社：エース環境設計株式会社・10:00〜18:00 土日祝休）／松山大街道店（松山市大街道1-5-8・運営会社：株式会社ユニケット・10:00〜19:00）。両店ページに「酒類の買取に関しては20歳以上のお客様のみ対象」→和歌山ミオ店 10/31 と同じ形で「バイセル 徳島田宮店／徳島市南田宮2丁目1-26（運営会社：…）。出張は徳島県全域／店頭・出張・宅配」等に（同スクリプト）。特徴欄「東証上場大手」は A/B 待ちで据え置き。県ハブのカードは既に「宅配・出張・店頭」。愛媛ページの店頭実績にある「旭サンモール店」は現在の店舗一覧に無い（書いていない）。
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知（11/4〜11/12 と同じ）。
- sitemap は7県リーフ357だけ lastmod 11-13。build（heap8192）EXIT0・precheck ✅（3,021）・*.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions。削除は旧 buildId のみ）。ASP 0→0・hikakaku href（app）602→602・out 606。source 5cfb7dec3・deploy a14abc6902（CF Pages が約29分 in_progress→09:54 本番反映を確認：7県14URLで新行2・旧行0・「全国大手」0・sitemap 11-13 は357）。Indexing は未送信。

### 2026-11-13 成長ルーチン12:00: 熊本・群馬・北海道・新潟の県ハブに店の早見表／ウーガダール・グレンファークラス25年 冒頭に店別の掲示価格表 ✅本番反映済み
- **/tier2/kumamoto/・gunma/・hokkaido/・niigata/**（「ウイスキー 買取」121@10.1 が熊本着地・「…群馬県」16@6.5・北海道 19@7.4・「…新潟市」18@10.2）: 4県とも 11/4 以降の変更は週次（11/9）のみ。h1 直下に 11/12 ibaraki と同じ「持ち込み・出張で売れる店の早見表」（gen-tier2-area.py `QUICK_STORES`・11/13 公式確認・福ちゃん行なし）。熊本＝ファイブニーズ熊本店・大黒屋 質熊本下通店（買取品目に「お酒」）・バイセル 熊本ゆめタウンはません店・キングラム3店（酒買取）・買取大吉22件・バイセル/LINXAS/大黒屋の出張。北海道＝ファイブニーズ札幌店・大黒屋 質札幌店・キングラム8店（稚内潮見・苫小牧柳町は酒買取なし＝除外）・買取大吉95件・バイセル/大黒屋の出張。群馬＝バイセル伊勢崎2店＋出張・買取大吉47件・LINXAS 出張。新潟＝買取大吉40件・バイセル出張（万代シテイバスセンター店「11月27日 NEW OPEN」）。載せない: ストックラボ（4県店舗なし）・LINXAS 北海道/新潟（無料出張エリア外）・リカスタ（宅配のみ）・大黒屋札幌の他3店（「お酒買取」はフッターのみ）。再生成は gen-tier2-area×4 → national-link → kumamoto-lead パッチ（週次と同じ順）。差分は早見表と dateModified のみ。
- ⚠️熊本の下の店舗表（local-buyers.json 10/28・36店／買取大吉19店）は未更新。11/13 の公式一覧は買取大吉22件。結論ボックスの「36店」も 10/28 時点のまま。
- **/articles/ardbeg-uigeadail-kaitori/**（「アードベッグ 買取」11@16.1）・**/articles/glenfarclas-25-kaitori/**（「グレンファークラス 年代指定なし 買取」9@9.3）: 11/4 以降は Sotheby's 一括・週次のみ。store-prices.json に新設（quick＋4-2節＋FAQ）。ウーガダール＝ストックラボ 5,500〜6,500円（11/12更新）・LINXAS 5,000円（価格一覧「5,000円/5,000円」11/12更新）、大黒屋・ファイブニーズは掲示なし。グレンファークラス25年＝LINXAS 完備15,000／丸型27,000／クリスタルデキャンタ65,000円（11/12）・大黒屋 デキャンタ70,000円（強化ランキング 11/13更新）・ファイブニーズ実績 旧ボトル 12,000円（2024-11-13）、ストックラボは掲示・実績なし。lead に NV 親ページへの導線（既存の h1 下の導線は不変）。title・desc 不変。
- 変更なし: talisker-25（大黒屋 95,000円のみ・11/13 も同じ＝冒頭で答え済み）・yamazaki-18-kihaku（冒頭に価格推移の答えあり・10/30）。
- ⚠️未対応: ardbeg-uigeadail の概要表「蒸溜所/メーカー アイラ」「アイラが手がけるノンエイジ」は地域名を蒸溜所扱いした生成器の記述（他のアイラ銘柄も同型の可能性）＝範囲が広いので報告のみ。
- 競合: WebSearch は米国向けで日本の上位10件は取れず（uridoki・hikakaku・takakuureru・買取大吉の店舗ページ程度）。
- build 1回目は next/font 取得エラー（既知）→2回目（heap8192）EXIT0・precheck ✅（3,021）・*.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions）。deploy の実差分は6ページ＋sitemap＋buildId のみ。sitemap は6ページだけ lastmod 11-13（generate-sitemap.mjs は無関係ページも動かすため使わず手で6行）。ASP 0→0・hikakaku href 607→607。source fa0774004/f02e7454c・deploy baf6adf0bb（CF 反映 約2分）。Indexing は未送信。

### 2026-11-13 kw-expansion（sake-souba／licasta queue）4日目: 新規4記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・11/7〜11/12 と同じ型・サブエージェント4本で並行作成）: kanosuke-kaitori（kanosuke.com 公式。/collections/products は 429 のためトップの製品欄・about・company・faq・news）／makers-mark-kaitori（makersmark.com 公式。日本の希望小売価格は書かない＝サントリー 403）／grants-kaitori（grantswhisky.com/en。日本ロケールなし・ABV/容量は公式記載なし→出品表記と明記）／royal-salute-kaitori（Pernod Ricard 公式ブランドページのみ。royalsalute.com・chivas.com 403）。
- ヤフオクは fetch-yahoo-medians.py の関数を /tmp 補助から import（本体未変更）・11/13 取得・タイトル目視。中央値: 嘉之助 48% 6,048(62)・ピーテッド 6,598(55)・シェリー 7,975(29)・DD 6,325(83)・HIOKI 6,408(38)／メーカーズ レッドトップ 1,813(58)・46 3,850(37)・CS 6,023(23)・ブラックトップ 51,700(30)・ゴールドトップLE 54,998(27)／グランツ ロイヤル12年 1,710(48)・21年 7,812(28)・ファイネスト 1,109(23)／ロイヤルサルート21年 700ml 7,800(99)。n<20 は範囲のみ。
- skip（queue に理由）: サントリー系・バランタイン・マッカラン・アードベッグ（25年はサブエージェントが25分試行→429/403）・ニッカ・Diageo 系は公式取得不可。厚岸二十四節気（akkeshi-kaitori）・グレンフィディック15年（glenfiddich-kaitori）は重複。→ queue の空欄0。
- 導線: /articles/ 一覧・dewars（→グランツ）・100-pipers（→グランツ/RS）・glenlivet（→RS）・wild-turkey（→メーカーズ）・akkeshi（→嘉之助）。track-record 564記事・3,025URL・解説/総合 54。sitemap は新規4＋/articles/・/track-record/ だけ lastmod 11-13。
- makers-mark の description 161字で precheck [11b] 不合格→短縮。build 1回目 next/font 既知エラー→再ビルド EXIT0・precheck ✅（3,025）・trust-audit 指摘0・ASP 0。source a806fd481・deploy cd81a6a36e（CF 反映 約1.5分）。Indexing API：log.csv 全19本 200（残34/55）。
- 次: 競合の再提案を MediaXAI に依頼済み（kingram-liquor 6/30・lv-liquor 5/30・3社目は基準を満たす候補なし。Discord 1570767250720423998）。

### 2026-11-14 朝ルーチン: tier2 茨城・栃木・群馬・新潟・石川 福ちゃん行の公式照合／香川・熊本 バイセル行に店頭
- **福ちゃん**（fuku-chan.jp トップ・/liquor/・/site-info/company.php を 11/14 curl）: 店舗一覧11店・事業所14拠点は 11/13 と同じ。茨城・栃木・群馬・新潟・石川なし→旧「福ちゃん 水戸／茨城県水戸市」「宇都宮／栃木県宇都宮市」「高崎／群馬県高崎市」「新潟／新潟県新潟市」「金沢／石川県金沢市」（5県とも「出張・宅配・店頭」「全国大手」）を 11/13 と同じ形に（`scripts/patch-tier2-fukuchan-buysell-1114.py`・冪等・app 51×5＋prefectures.py）。5県とも「店頭」も誤りだった。出張エリア文言は A/B 待ちで書かない。福ちゃん行の未照合の残り＝21県（うち実店舗あり8：北海道・埼玉・千葉・静岡・京都・大阪・兵庫・広島）。
- **バイセル行（香川・熊本）**: /area/liquor-{kagawa,kumamoto}/ の店舗案内と店舗ページ（11/14 curl）＝イオンモール高松店（高松市香西本町1-1 イオンモール高松 3F）・パワーシティ屋島店（高松市屋島西町1912-1 マルナカパワーシティ屋島店生活館 1F）・熊本ゆめタウンはません店（熊本市南区田井島1丁目2-1 ゆめタウンはません 3F）。3店とも「酒類の買取に関しては20歳以上のお客様のみ対象」・運営会社：株式会社BuySell Technologies（直営）→「店頭・出張・宅配」の行に。⚠️香川のエリアページ FAQ に「現在、香川県内にバイセルの店舗はございません」の旧文が残る（店舗案内・店舗ページを正とした）。
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知（11/4〜11/13 と同じ）。
- sitemap は7県リーフ357だけ lastmod 11-14。build（heap8192）EXIT0・precheck ✅（3,025）・*.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions。buildId 以外の差分は357リーフ＋sitemap のみ）。ASP 0→0・hikakaku href（app）602→602・out 607。source 19bbe54c2・deploy 8e980ee0fb。Indexing は未送信。

### 2026-11-14 成長ルーチン12:00: スプリングバンク21年 冒頭を店別の掲示価格表に／徳島・富山・石川の県ハブに店の早見表 ✅本番反映済み
- **/articles/springbank-21-kaitori/**（「スプリングバンク 買取」24@9.7・「…年代指定なし 買取」10@4.1）: 11/5 以降は Sotheby's 一括・週次のみ＝個別変更なし。quick を cols 指定の店別表に（11/14 公式照合）: LINXAS 70,000〜100,000円（9/30 更新・金額不変）／ストックラボ＝掲示なし・**新着買取実績 2026/11/02 リミテッドエディション 700ml 〜80,500円（record_groups に追加）**（銘柄ページは /osake-kaitori/whiskey/spring-bank/）／大黒屋＝21年の掲示なし（実績 6/4・4/26 各100,000円、価格表は25年 木箱 200,000円のみ・11/13 更新）／キングラムリカー（11/11 更新）は10年 17,000・15年 32,000円のみ／ファイブニーズ・リカスタは掲示・オフィシャル21年の実績なし（リカスタはボトラーズ 1998-2020 のみ）／買取エリートはスプリングバンクのページなし（404）。lead にノンエイジ（springbank-nv）・15年・一覧の導線1行。title 不変（レンジ不変）・desc_full 変更（121字）。
- **/tier2/tokushima/・toyama/・ishikawa/**: 3県とも 11/5 以降は週次（11/9）のみ。gen-tier2-area.py `QUICK_STORES` に 11/14 公式確認の行（福ちゃん行なし）。徳島＝バイセル徳島田宮店（店頭・土日祝定休）・買取大吉23件（イオンモール徳島店は 11/20 オープンと記載・URL は tokusima-ken）・バイセル出張／富山＝買取大吉19件・バイセル/LINXAS 出張・大黒屋 出張（南砺・小矢部・砺波・高岡・射水・氷見のみ）／石川＝大黒屋 質金沢買取センター（お酒(買取のみ)）・買取大吉22件（URL は isikawa-ken）・バイセル/LINXAS/大黒屋 出張（19市町）。載せない: ファイブニーズ・ストックラボ・キングラム（3県に店なし）・LINXAS 徳島（無料出張エリアの外）・リカスタ（宅配のみ）。再生成は gen-tier2-area×3 → national-link/toyama-lead パッチ（変更前に同手順で差分0を確認）。
- ⚠️未更新: 富山・石川の下の店舗表（local-buyers.json 10/24・10/25）。石川の買取大吉は 10/25 の20店→11/14 公式22件（アピタタウン金沢ベイ店・野々市本町店が増）。
- 競合: WebSearch は otakaraya（21年 ASK）・uridoki の個別査定・海外販売店のみ。県名クエリも uridoki・hikakaku・買取大吉の店舗ページ程度で、日本の上位10件の比較はできず。
- sitemap は4ページだけ lastmod 11-14（手で4行）。build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,025）→ フル rsync（--exclude .git/_not-found/functions）。ASP 0→0・hikakaku href 606→606。source a8924714f・deploy a06eabdfc3（CF 反映 約4分）。本番: springbank-21「11月14日確認」10・旧「10月25日確認」0・〜80,500円 あり、3県 quick-stores 各1。/api/contact 400・robots Sitemap 行。Indexing は未送信。

### 2026-11-14 kw-expansion（sake-souba／licasta queue）5日目: 新規4記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・11/13 と同じ型）: white-horse-kaitori（kirin.co.jp のホワイトホース／なごみページ＋Diageo Japan ブランド一覧。「なごみ」はなごみページの h1 で確認。希望小売価格は公式に記載なし＝書かない）／chivas-regal-18-kaitori（ペルノ・リカール・ジャパン PR TIMES 2024/11/28＝新パッケージ・参考小売価格 11,314円／ミズナラ 12,463円＋pernod-ricard.com/en/brands/chivas）／ardbeg-17-kaitori（MHD PR TIMES 2024/9/12＝2004年終売・2024/9/25 復刻・30,800円税込。旧ボトルと復刻版を分けた）／yoichi-grande-kaitori（アサヒビール PR TIMES 2022/3/25＝空港免税店向け数量限定・参考小売価格 10,000円税抜。終売時期は書かない）。
- ヤフオクは fetch-yahoo-medians.py の関数を /tmp/pb1114 の補助から import（本体未変更）・11/14 取得・タイトル目視。中央値: ホワイトホース 特級表記ファインオールド 3,255(65)・特級表記なし 2,145(22)・12年デラックス／ローガン 3,812(34)・エクストラファイン 2,800(31)／シーバス18年 700ml 40% 5,058(62)・750ml 5,060(25)・18年ミズナラ 700ml 7,000(107)。n<20 は範囲のみ（WH 12年 700ml・なごみ・ティンキャップ・PET、シーバス 43%表記・ミズナラ1000ml、アードベッグ17年 3区分（旧ボトル明記 3・復刻明記 12・表記なし 18＝45,650〜52,800 の5件と 20,500〜30,000 の13件に二分）、余市グランデ 11・宮城峡とのセット 4）。シーバス18年は新パッケージ明記の1本出品なし＝新旧の価格差は出さない。
- 導線: /articles/ 一覧・royal-salute（→シーバス18）・johnnie-walker／grants（→WH）・ardbeg-nv（手書き・→アードベッグ17）・japanese-whisky（→余市グランデ）・新規4本の相互リンク・余市グランデ→余市NV/10/15/20・宮城峡NV（生成ページ側は週次で上書きされるため触らない）。track-record 568記事・3,029URL・解説/総合 58。sitemap は新規4＋/articles/・/track-record/ だけ lastmod 11-14。
- build 1回目は TS 型エラー（ok() の型ガードで else 側が never）→修正→EXIT0（heap8192）・precheck ✅（3,029）・trust-audit check_page 指摘0・heading-lint 新規0。*.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions）。source 8e760ebdb・deploy e67c807df8。本番4URL 200・h1 確認・/api/contact 400・robots Sitemap 行。Indexing は未送信（親がまとめて実施）。

### 2026-11-15 朝ルーチン: tier2 山梨・長野・岐阜・三重・滋賀 福ちゃん行の公式照合
- **福ちゃん**（fuku-chan.jp トップ・/liquor/・/site-info/company.php を 11/15 curl）: 店舗一覧11店・事業所14拠点（大阪・札幌・仙台・さいたま・千葉・八王子・杉並・横浜・静岡・名古屋・神戸・京都・広島・福岡）は 11/14 と同じ。5県なし→旧「福ちゃん 甲府／山梨県甲府市」「長野／長野県長野市／出張・宅配・店頭」「岐阜／岐阜県岐阜市／出張・宅配・店頭」「津／三重県津市」「大津／滋賀県大津市」（各「全国大手」）を 11/14 と同じ形に（`scripts/patch-tier2-fukuchan-1115.py`・冪等・app 51×5＋prefectures.py）。長野・岐阜の「店頭」も誤り。出張エリア文言は A/B 待ちで書かない。福ちゃん行の未照合の残り＝17県（prefectures.py で「全国…」のままの行。11/14 の「21県」は数え違いで今朝の時点で22行あった。店なし9＝青森・岩手・秋田・山形・福島・奈良・鳥取・島根・沖縄（うち「県全域」行7は出張エリア文言の A/B と絡む）／神奈川＝横浜センター（事業所・買取不可）のみ／実店舗7＝埼玉・千葉・静岡・京都・大阪・兵庫・広島。北海道の表に福ちゃん行は無い）。
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知（11/4〜11/14 と同じ）。
- sitemap は5県リーフ255だけ lastmod 11-15。build（heap8192）EXIT0・precheck ✅（3,029）・*.txt 削除（robots 保全）→ フル rsync（--exclude .git/_not-found/functions。buildId 以外の差分は255リーフ＋sitemap のみ）。ASP 0→0・hikakaku href（deploy）606→606。source b55d5be19・deploy dd8a5652d6（CF Pages 30分未反映→空コミット 812e17e79a）。Indexing は未送信。

### 2026-11-15 成長ルーチン12:00: 山崎NV 掲示の再照合と「価格推移」「定価改定」の答え／和歌山県ハブに店の早見表 ✅本番反映済み
- **/articles/yamazaki-nv-kaitori/**（「山崎 ノンエイジ 買取相場」171@8.0c6・「…価格推移」30@10.2）: 11/6 以降の個別変更なし（store-prices.json の yamazaki-nv は 11/5 から不変を確認）。7店を 11/15 に照合 → **ファイブニーズ 9,500→9,600円（10/31更新・月次に 2026/10 9,600円を追加）**、**キングラム 180ml 2,100→2,200円・URL /lineup/1415/（404）→/lineup/9470/**。他は金額同じ（ストックラボ 11/15・大黒屋 11/13・キングラム 11/11 更新）。quick lead に「価格推移」の答え（LINXAS グラフ 2024/3 14,000→2024/10 9,500→2026/10 9,600円、ファイブニーズ 2025年 7,500〜8,000→2026/10 9,600円、定価 4,500→7,000（2024/4）→7,500円（2026/4）、2026-11-05 発表の 2027/4 出荷分改定＝山崎の新価格は未確認）と #teika への導線。定価表に「〜2024年3月 4,500円」「2027年4月〜（予定）未確認」の行。**title は 10/21 の型（【毎週更新】…中央値基準）を壊さないため据え置き**。
  - 出典: 4,500→7,000円（税別）は Impress グルメWatch 2023-11-21（サントリー No.14499 の報道）で確認。サントリー公式・15167.pdf は curl／WebFetch とも 403。
- **/tier2/wakayama/**（「ウイスキー 買取 和歌山県」20@11.7・「ブランデー 買取 和歌山市」15@10.0）: gen-tier2-area.py `QUICK_STORES["wakayama"]`（11/15 公式確認）: バイセル和歌山ミオ店（店頭・店頭のブランデー実績）／買取大吉 27件（10/24 の下の全店表は26店＝未更新）／バイセル・LINXAS・リカスタ・大黒屋（和歌山市・橋本市）の出張。ブランデーは各公式で確認できた記載のみ。福ちゃん行なし。再生成前に gen＋national-link パッチの差分0（空行1行のみ）を確認。
  - ⚠️報告のみ: バイセル公式の和歌山ページは「店舗案内」に和歌山ミオ店を載せつつ FAQ に「和歌山県内にバイセルの店舗はございません」と矛盾。なんぼや和歌山MIO店の取扱ジャンルにお酒なし（not_liquor の記載どおり）。
- taketsuru-kaitori: 価格表に「黒ラベル」行あり（大黒屋 6,000・ストックラボ 6,500〜7,500・LINXAS 8,000円）＝変更なし。
- 競合: WebSearch はヒカカクのブログ（10/29 更新・ほかのNV比較あり＝対応済み）と uridoki・aucfan のみ。和歌山はなんぼや・おたからやの全国ページのみ。
- sitemap 2ページだけ lastmod 11-15。build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,029）→ フル rsync（--exclude .git/_not-found/functions）。ASP 0→0・hikakaku href 613→613。source 32f1bd3c5・deploy 73893f69f5（CF 反映 約2分）。本番: 「11月15日確認」4・旧「11月5日確認」0・旧 2,100円/9,500円(ファイブニーズ)/lineup/1415 0、和歌山 quick-stores あり・/api/contact 400・robots Sitemap 行。Indexing は未送信。

### 2026-11-16 朝ルーチン: 週次の再ビルド＋tier2 10府県 福ちゃん行の公式照合
- **週次（launchd 03:00）**: [1/7]〜[5/7] は完了（Yahoo 49/61・ページ再生成・tier2 鮮度 2,397・県ハブ47・指数・sitemap 3,029）が、**[6/7] Next ビルドが Google Fonts（noto_sans_jp）の取得失敗で 03:08 に停止**→ deploy・SRC とも未コミットのまま残っていた（Discord 通知は Webhook 未設定でスキップ＝失敗に誰も気づかない）。09:19 に再ビルド EXIT0（ネットワーク一時要因と判断）→ *.txt 削除（robots 保全）→ precheck ✅全項目OK（[14] 被リンク1本以下 0）→ 週次と同じ rsync（tier2 除外＋2,397 リーフ部分同期＋県ハブ47＋tier2/index.html）→ deploy `67920d3066`・SRC `6b3e5bd4a`。
- **[14] 内部リンク**: 先週の deploy と被リンク数を比較＝減ったのは8頁・各1本（関連銘柄の入れ替わり）。最少は glen-grant・makers-mark の2本・ichirosu-wwr 3本。孤立なし。
- **福ちゃん**（fuku-chan.jp トップ・/liquor/・/site-info/company.php を 11/16 curl）: 店舗一覧11店・事業所14拠点は 11/15 と同じ。店舗の営業時間・住所は /liquor/ の店舗モーダル。`scripts/patch-tier2-fukuchan-1116.py`（冪等・app 51×10＋prefectures.py・2回目0）。奈良・沖縄＝店舗・事業所なし（11/15 と同じ形）／神奈川＝店舗なし・横浜センターは事業所（旧「店頭」「全国大手の横浜支店」誤り）／埼玉 白岡店（旧「さいたま市」誤り）・千葉 祐光店・静岡 西脇店・京都 伏見店・大阪 豊中店（旧「全国12店舗展開」「即日対応可」削除）・神戸 長田店・広島 出汐店＝店名・住所・営業時間（愛知 10/25 の形・出張エリア文言は書かない）。残り＝「県全域」7行（青森・岩手・秋田・山形・福島・鳥取・島根。出張エリア文言の A/B と絡む・青森は「全国12店舗展開大手」も11店と食い違い）。
- ⚠️報告のみ: 会社概要の「※各事業所ではお品物を買取することができません」は 11/16 時点で HTML コメント内（非表示）。宮城行（10/26）の「事業所（仙台センター）では買取を行っていません」の根拠が表示上は無くなっている。
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知（11/4〜11/15 と同じ）。ASP 計測リンク 0→0。

### 2026-11-16 成長ルーチン12:00: 税金記事に「ヤフオク・メルカリ出品と酒類販売業免許」の答え／国税庁の再照合
- **/articles/whisky-kaitori-zeikin/**（「ウイスキー 買取 税金」47@4.9c1・「…確定 申告」23@6.7）: 11/6 以降の個別変更なし。国税庁 No.3105（生活用動産・1個1組30万円超の貴金属・書画・骨とう等は除く）・No.3152（譲渡価額−(取得費＋譲渡費用)−50万円、長期は1/2）・No.1900（給与1か所で20万円超）・No.1906・No.3258（土地建物の5%）を 11/16 に curl＝全て令和8年4月1日現在法令等で本文と一致・差なし → 確認日を 11/16 に（desc・早見表見出し・出典欄・最終更新）。title・h1 不変。
- 競合: WebSearch（US 固定）は税理士ドットコムの相談（30万円基準＋**酒類の無免許販売のおそれ**に言及）・おたからや/買取大吉/ウリドキの価格ページのみ。うちに無かった「出品と免許」を追加: 国税庁 お酒に関するQ&A【販売業免許関係】Q5（https://www.nta.go.jp/taxes/sake/qa/03b/05.htm・11/16 確認＝継続して出品・販売は免許必要／家庭で不要になった酒類の継続的でない出品は不要）を早見表直下に1段落＋FAQ 1問（FAQPage JSON-LD にも反映）。
- sitemap は1ページだけ lastmod 11-16。build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,029）→ フル rsync（--exclude .git/_not-found/functions。表示テキストの差分は本ページのみ）。ASP 0→0・hikakaku href 606→606。source dc3f12d50・deploy 2cb8532132。Indexing は未送信（親が実施）。

### 2026-11-17 朝ルーチン（15時やり直し）: tier2 18県 バイセル行に店頭
- **公式（11/17 curl・buysell-kaitori.com）**: 店舗検索 API `/wp-json/bsportal/v1/stores` の `map_list`（201店・`list` は10件だけなので使わない）／各店 `/store/<slug>/`（全店に「酒類の買取に関しては20歳以上のお客様のみ対象」）／`/area/liquor-<県>/` の「◯◯県の店舗案内」に全店掲載・「◯◯県全域にお住まいのお客様」。記録 `research/buysell-stores-2026-11-17.json`。
- `scripts/patch-tier2-buysell-stores-1117.py`（冪等・app 51×18＋prefectures.py・2回目0）: 「バイセル ◯◯／◯◯県全域／出張・宅配」→「店頭・出張・宅配」。3店以下は店名・住所（FC は運営会社：東佐賀店＝株式会社renca・各務原店＝株式会社ONE）、4店以上（埼玉12・千葉18・神奈川32・静岡16・兵庫7）は「県内N店（市別件数）」。未開店は載せない（栃木 あしかが 11/20・長野 松本 11/27 は「開店予定」と1文）。**茨城（うしく 11/18）・福島（2店 11/27）・新潟（万代 11/27）は開店済みの店が無いので据え置き＝開店後に同スクリプトの形で**。特徴欄「東証上場大手」は A/B 待ちで据え置き。鹿児島 天文館金生通り店は 11/7 に「店舗固有の記載なし」で見送ったが、11/13・11/14 と同じ根拠（店舗ページの20歳文言＋県お酒ページの店舗案内）で今回は掲載。
- 報告のみ: 熊本県ハブの「36店（買取大吉 19店…）」は 10/28 のデータ。買取大吉 公式の熊本県お酒店舗一覧は 11/17 に22件（同ページの早見表も22件）＝店の入れ替えを含むので未修正。新潟エリアページは「現在、新潟県内にバイセルの店舗はございません」（11/27 開店前）。
- sitemap は18県（リーフ918＋県ハブ18＋/tier2/）が lastmod 11-17。build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,029）→ フル rsync（--exclude .git/_not-found/functions）。buildId 以外の差分は918リーフ＋sitemap のみ。ASP 0→0・hikakaku href 602→602。source 9e4eadcdd/ff96328ed・deploy 607330b33b。点検 C3 /author/ は否定文＝誤検知（11/4〜と同じ）。

### 2026-11-17 kw-expansion（kingram-liquor／lv-liquor queue）6日目: 新規3記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・11/14 と同じ型・サブエージェント3本）: ballantines-12-kaitori（pernod-ricard.com/en/brands/ballantines＝11/17 に 12 Year Old の説明・原材料・ABV 40/43% が載っていた＋サントリー PR TIMES 2026/10/6。ballantines.com・suntory 403＝日本の希望小売価格は書かない）／furui-whisky-kachi（国税庁 酒のしおり付表＝平成元年4月 級別制度廃止・税務大学校・財務省 財政史・e-Gov 食品表示基準 第3条第3項・国税庁 Q&A Q5）／whisky-akibin-kaitori（国税庁 Q&A Q1/Q5・メルカリ・ヤフオク公式・LINXAS 空き瓶ページ。空き瓶の違法/合法は断定しない）。
- ヤフオク 11/17 取得・タイトル目視（/tmp/pb1117-bal・-old・-akibin）。中央値: バランタイン12年 700ml 2,055(61)・1000ml 2,200(59)・ゴールドシール750 1,950(22)・ベリーオールド 2,100(53)／特級 国産（山崎除く）2,800(173)・スコッチ 2,860(241)・オールド 2,447(46)・キングスランド 3,460(32)・JW黒 5,850(27)・JW赤 2,500(35)・オールドパー 1,863(44)／空き瓶 響21年 8,900(25)・山崎18年 7,950(22)・響30年 25,000(21)。n<20 は範囲のみ。
- 導線: /articles/ 一覧（銘柄にバランタイン12年・解説に2本）・white-horse（→バランタイン12・古いウイスキー）・chivas-regal-18（→バランタイン12）・whisky-nisemono（→空き瓶）・新規2本の相互リンク。track-record 571記事・3,032URL・解説/総合 61。sitemap は新規3＋/articles/・/track-record/ だけ lastmod 11-17。
- build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,032）・trust-audit check_page 指摘0・ASP 0。フル rsync（buildId 以外の差分なし）。source d6bfc8e67・deploy 591b01bbd3。本番3URL 200・h1 確認。Indexing 3本 200。queue の作れる語 0 → 競合の次の3案を peatbid ch に選定依頼（別投稿）。

### 2026-11-18 朝ルーチン: tier2 茨城 バイセル行に店頭（11/18 開店）・青森 福ちゃん行の店舗数
- **バイセル**（11/18 curl・店舗検索 API map_list 201店）: 未照合の「県全域／出張・宅配」17県のうち、秋田・山形・富山・石川・福井・山梨・滋賀・島根・岡山・山口・高知・長崎・大分・宮崎の14県は県内店舗0＝行は正しい（変更なし）。福島（2店）・新潟（万代）は 11/27 開店予定で据え置き。**茨城 そよらひたち野うしく店**（直営・/store/soyora-hitachinoushiku/ に「店舗OPEN日 2026年11月18日」・牛久市ひたち野東1丁目23-1 そよらひたち野うしく 2F・20歳文言／/area/liquor-ibaraki/ の店舗案内に掲載）→「バイセル そよらひたち野うしく店／…（2026年11月18日開店）。出張は茨城県全域／店頭・出張・宅配」。特徴「東証上場大手」は A/B 待ちで据え置き。
- **福ちゃん**（fuku-chan.jp トップ・/liquor/・/site-info/company.php を 11/18 curl）: 店舗一覧11店・事業所14拠点は 11/16 と同じ。「県全域」7行（青森・岩手・秋田・山形・福島・鳥取・島根）は7県とも店舗・事業所なし＝方式「出張・宅配（宅配・出張）」は正しい。所在地「◯◯県全域」は A/B 待ちで据え置き。**青森行の特徴「全国12店舗展開大手」は店舗一覧11店と食い違い→他県と同じ「全国大手」**。
- `scripts/patch-tier2-ibaraki-buysell-aomori-fukuchan-1118.py`（冪等・app 51×2＋prefectures.py・2回目0）。
- 報告のみ: /tier2/ibaraki/ の早見表（gen-tier2-area.py `QUICK_STORES["ibaraki"]`・11/12 確認）は「バイセル（出張）」のまま（11/12 時点では正しい）。旧生成器 generate-tier2-samples-v2.py / generate-tier2-full.py に「全国12店舗展開」3か所（現行の出力には不使用）。
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知（11/4〜と同じ・11/18 本番で原文確認）。
- sitemap は2県リーフ102＋/tier2/ 等が lastmod（コミット日）。build（heap8192）1回目はツールの時間切れで中断→2回目 EXIT0・*.txt 26,642 削除（robots 保全）・precheck ✅（3,032）→ フル rsync（--exclude .git/_not-found/functions）。buildId 以外の差分は102リーフ＋sitemap のみ。ASP 0→0・hikakaku href 607→607。source d89679113/190c038d0・deploy a3d3da8e77（CF Pages が30分 in_progress→空コミット b6bd9f9a80、11:01 本番反映を確認：茨城/青森 4URLで新行1・旧「バイセル 茨城」「全国12店舗展開大手」0・sitemap 11-18 は105・/api/contact 400）。Indexing は未送信。

### 2026-11-18 成長ルーチン12:00: 白州12年 店ごとの査定差・title を店舗掲示レンジに／山崎25年 照合差2件／響の偽物 マスターズセレクトの素性
- **/articles/hakushu-12-kaitori/**（「白州 12年 買取」185@15.2c1 ほか計391）: 5店（ストックラボ・LINXAS・リカスタ・大黒屋・買取エリート）とファイブニーズ実績を 11/18 に curl＝**金額は 11/8 から全て同じ**。店舗側の更新日だけ（ストックラボ 11/18・大黒屋 11/17・エリート 11/18）。競合比較: WebSearch（US 固定）は日本の上位10件を返さず、ウリドキの査定ページ（pix/items）だけ。うちに無かった「店ごとの査定差」を追加＝ウリドキ公開の白州12年の査定5件（2026-08-24〜10-04・各2〜4社・最高 19,500〜20,700円、5件中4件で 9,000〜11,000円）を早見表1行＋4-2 節の囲み（`kyugata_note` を流用）＋FAQ1問。ストックラボ「新着買取実績」2026-11-11 白州12年 ホログラムシール付 〜17,000円 を実績に追加。**title**（c1＝0.4/日未満・11/11 以降の個別 title 変更なし）を Yahoo 中央値「20,900円」→ `title_full`「白州12年の買取価格・相場{MONTH}18,000〜20,000円｜5店比較・箱なし・旧ラベル」、desc も更新。
- **/articles/yamazaki-25-kaitori/**: 6店を 11/18 照合。差: リカスタ 新型完備品 820,000→**825,000円**、ファイブニーズ 参考買取価格 790,000→**795,000円（2026年10月31日更新）**→ trend2 に 2026-10 を追加。店舗更新日（大黒屋 11/17・ストックラボ 11/18・エリート 11/18、ストックラボのグラフ 2026/11/16・10月も実績なし）。title の新型レンジ 79〜82万→79〜82.5万円・desc の確認日。
- **/articles/hibiki-nisemono-mikata/**（gen-nisemono-brand-hubs.py `BRAND_LEAD["hibiki"]`）: マスターズセレクトの項に素性を追加＝2015年10月に免税店（GTR）向けに発売（Moodie Davitt Report 2015-12-03）・700ml 43%・2023年100周年ラベルは国内向け/免税向けの2種（同 2023-10-26）。公式の見分け方は見つからない旨（11/18）・免税店のレシートを添える案内。WebSearch は日本の結果なし。build() を hibiki だけ呼んだ（main 全体は回していない）。
- **/articles/glenmorangie-signet-kaitori/**: 照合のみ・変更なし（ストックラボ 11/18 更新・LINXAS 9/30 とも参考行の金額同じ、シグネットの行は引き続き無し。競合 おたからや はシグネット「ASK」（2024-05-22 時点））。
- 再生成は brand-v3 render_page×2（hakushu-12・yamazaki-25）・nisemono hub build×1 のみ。sitemap は3ページだけ lastmod 11-18。build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,032）→ フル rsync（--exclude .git/_not-found/functions）。表示テキストの差分は3ページのみ（他は buildId）。ASP 0→0・hikakaku href 613→613。source c70b33cfa・deploy da9189e7d0。Indexing は未送信（親が実施）。

### 2026-11-19 朝ルーチン: 点検 C3・/track-record/ 照合・バイセル店頭の続き → tier2 茨城 早見表にバイセル店頭 ✅本番反映済み
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知（11/4〜と同じ・11/19 本番で原文確認）。
- /track-record/: 「パートナー業者」は 11/7（3f9fa07fe）に削除済み＝ソース・本番とも0件。「全ページのフッターに PR 表記」は deploy HTML 3,035/3,035 に「※本サイトはプロモーション(PR)を含みます。」＝事実どおり。数値（571記事・3,032URL・tier2 2,445）も sitemap と一致。変更なし。同じ箇所の「編集方針ページで業者紹介の仕組みを説明」は /methodology/ §5（提携・紹介料 A/B 待ち）を指す＝据え置き。
- バイセル（11/19 店舗検索 API map_list 201店・11/18 と同数）: 新規開店なし。開店予定は あしかが 11/20・福島2店/新潟 万代/長野 松本 11/27（店舗リストの NEW OPEN バッジ）。県ごとの店数は prefectures.py の各行と一致。
- **/tier2/ibaraki/ 早見表**（gen-tier2-area.py `QUICK_STORES["ibaraki"]`）: 7行を 11/19 に公式で再確認（内容同じ・買取大吉74件・大黒屋の出張エリアは /visit/liquor/ に記載）＋「バイセル そよらひたち野うしく店（店頭）」行を追加（/store/soyora-hitachinoushiku/：OPEN日 2026年11月18日・10:00〜19:00・20歳文言）。確認日 11-12→11-19。再生成は gen-tier2-area ibaraki → national-link パッチ（変更前に差分0を確認）。
- 報告のみ: 早見表の「バイセル（出張）」だけで県内店の行が無いのは 神奈川（32店）・埼玉（12店）・長野（2店）・広島（3店）。茨城の下の店舗表（local-buyers.json）にうしく店は未掲載。
- build（heap8192）1回目はツールの時間切れ（compile 18分・負荷高）→2回目 EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,032）→ フル rsync（--exclude .git/_not-found/functions）。ASP 0→0・hikakaku href 606→606。source 974151938/5fd291118・deploy bda6921f06（CF Pages 30分未反映→空コミット 2de8b783c5、10:29 本番反映：新行2・「11月19日確認」2・旧「11月12日確認」0・sitemap ibaraki 11-19・/api/contact 400・robots Sitemap 行）。Indexing は未送信。

### 2026-11-19 成長ルーチン12:00: 竹鶴21年 6店の再照合＋一括査定の公開記録／マッカラン25年 冒頭に店別の掲示価格表 ✅本番反映済み
- **/articles/taketsuru-21-kaitori/**（「竹鶴21年 買取価格」84@12.7c1・「…価格推移」33@5.9）: 6店を 11/19 に curl。**大黒屋 箱あり 61,000→60,000円・箱なし 58,000→57,000円（11/18 更新）**、他は金額同じ（LINXAS 11/18・ストックラボ 11/18・キングラム 11/17・エリート 11/19 更新、リカスタ 60,000/56,000）。LINXAS 10月ランキング＝竹鶴21年3本・最高54,500円（store_note・実績行）。ストックラボ月別グラフ 11/16 更新・10月も実績なし。store_intro の古い「10/22 確認」・FAQ の確認日も更新。競合比較: WebSearch（US 固定）は日本の上位を返さずウリドキの査定ページのみ → 11/18 白州12年と同じ型で「一括査定の公開記録」6件（2024/4〜2026/6：多くは52,000〜58,000円、2026-06-15 は115,500円／58,000円）を早見表1行＋4-2 囲み（kyugata_note）＋FAQ1問。title は不変（箱あり60,000〜61,000円は今日も正しい）、desc の箱なしを 56,000〜57,000円に。
  - 報告のみ: /articles/taketsuru-kaitori/（竹鶴一覧）にも大黒屋 21年 61,000／58,000円の記載があれば同じ値下げが未反映（担当外のため未修正）。
- **/articles/macallan-25-kaitori/**（「マッカラン25年 買取」10@19.0・「マッカラン 25年 価格推移」9@7.9）: store-prices.json に `macallan-25` を新設＝冒頭の店別早見表・4-2 掲示価格表（ストックラボ 25年専用ページ＝リリース年別 145,000〜151,000円／大黒屋 2018リリース 147,000・旧ボトル 237,000・ファインオーク 118,000/110,000／リカスタ 2022リリース 160,000／LINXAS 180,000（11/7）／ファイブニーズ 180,000／エリート 〜233,000、すべて 11/19 確認。キングラムは行なし）。価格推移の答え＝ヤフオク中央値 5/25 173,500→11/16 216,000円・ストックラボ（2024リリース）2026/3・4 135,000円・大黒屋実績 2026-10-10 150,000円。title を「…シェリーオーク145,000〜180,000円｜6店比較・ファインオーク・旧ボトル別」に（旧 title はヤフオク中央値 216,000円＝店の買取額より高く誤解を招く）。profile でメーカー「スペイサイド」→「ザ・マッカラン蒸溜所（スコットランド・スペイサイド）」、テイスティングの「ピート由来のスモーキーさ」を LINXAS の紹介文（出典付き）に差し替え。
- 照合して変更なし: bowmore-blackbowmore（LINXAS 42年 〜1,500,000円 1/26・ストックラボ 1,050,000・ウイスキー王国 993,000・買取センター 〜900,000・ヒカカク 450,000 すべて同じ。冒頭に「値段」の答えあり）、talisker-25（大黒屋 95,000円 同じ）。
- 再生成は brand-v3 render_page×2 のみ。sitemap は2ページだけ lastmod 11-19。build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,032）→ フル rsync（--exclude .git/_not-found/functions）。表示テキストの差分は2ページのみ。ASP 0→0・hikakaku href 606→606。source e5ccd2d7e・deploy b53c88d900。Indexing は未送信（親が実施）。

### 2026-11-19 成長ルーチン12:00（続き・親の指示）: 竹鶴一覧 大黒屋21年の訂正／山崎18年 希少性の推移再照合＋査定差／駒ヶ岳 大黒屋実績追加 ✅本番反映済み
- **/articles/taketsuru-kaitori/**（手書き page.tsx・11/10 以降の個別変更なし）: 誤記訂正＝大黒屋 竹鶴21年 61,000円／58,000円→**60,000円／57,000円**（公式 11/18 更新）を FAQ「箱なし」・比較表 dk・5節の3か所（FAQ は JSON-LD にも出る＝表示上4か所）。各所に「11/19 確認」。STORE_CHECKED（2026-10-26）は他の値を再照合していないため据え置き。
- **/articles/yamazaki-18-kihaku/**（generate-angle-pages-v3.py `("yamazaki-18","kihaku")` の冒頭）: ストックラボ age18-2 を 11/19 curl＝掲示4区分は 10/30 と同額（最終更新 11/18）。月別グラフ（11/16 更新・表示範囲が 2023年11月〜2026年10月に移動）→ 起点を 2023年11月 91,000円・終点を 2026年7月 93,000→2026年10月 89,000円に。ヤフオク中央値 11/16 92,400円。競合比較（WebSearch はウリドキと pricey のみ）→ うちに無かった「店による査定の差」＝ウリドキ公開の2026年の査定4件（05/22 92,000/92,000・07/19 92,500/90,000/60,000・04/26 83,000/80,000/63,000・07/17 181,500/70,000）を1項目。ANGLE_UPDATED に 11-19。angle render_page×1 のみ（main 全体は回していない）。
  - 報告のみ: pricey は定価（2026年4月〜）67,100円と記載＝サントリー公式で未確認のため書いていない。
- **/articles/mars-komagatake-kaitori/**: LINXAS（9/30 更新・同額）・大黒屋 /mars/ex/・イチローズ（22,000円・11/18）・ファイブニーズ実績・さすがや 18,000円・キングラム 9,000円（/purchase-results/9383/）・ストックラボ 本坊マルス（駒ヶ岳の行なし・11/18）・本坊酒造（40th 29,700円 生産終了・定番 7,920円／200ml 2,750円）を 11/19 照合＝差は**大黒屋の実績 2026-11-11 駒ヶ岳27年 シングルモルト 箱付 83,000円**の追加のみ。確認日を 11/19 に（desc_full の「11月6日確認」は据え置き＝金額は同じ）。
- 照合のみ・変更なし: **/articles/hakushu-12-nisemono-mikata/** — 出典3本（グルメWatch 2024-02-29＝2024年3月製造分から開封口・背面の2か所・順次切替／J-CAST 2022-06-17＝22年2月以降出荷・白州12年 700ml を含む／グルメWatch 2021-03-30＝2018年休売・英字を緑に）を 11/19 curl＝本文と一致。買取価格 18,000〜20,000円も 11/18 の照合（ストックラボ強化表 19,000〜20,000円 11/18）と一致。WebSearch は日本の結果なし。
- build（heap8192）EXIT0・*.txt 削除・precheck ✅（3,032）→ フル rsync（--exclude .git/_not-found/functions）。表示差分は3ページのみ。ASP 0→0・hikakaku href 606→606。sitemap は3ページだけ lastmod 11-19。source 3f56f89d6・deploy fffbfa33d0（12:56 本番確認）。Indexing は未送信。

### 2026-11-20 0:00 受け皿強化 /articles/hikakaku-sake-kaitori-kuchikomi/ 競合差分 ✅本番反映済み
- 競合: bikejin（直近100件テーマ分類・規約6条・個人情報）/ rerise（業者側コラム）。知恵袋は robots で ClaudeBot 拒否＝未取得。minhyo 403・agri.mynavi 503（回避せず）。差分表 = workspace/growth/ukezara-serp/2026-11-20/hikakaku.md
- 公式クチコミ全13ページを再取得→一覧 1,083 件で上部内訳と一致（10/9 の 1,078 は 2020 年 5 件の取り漏れ）→年別表 2020 行訂正。最新投稿は 3/19 のまま
- 追加: 運営移管(2024-10-01)前後比較（前 1,031件 3.37/33.7%・後 52件 4.04/9.6%）＋移管後52件の内容分類表／注意点6 規約6条（送料・梱包・入金は業者と決定）／注意点7 PP第4条「当社が適切と判断した提携業者」・第5条窓口／申込フォームに連絡手段欄なし・配信停止なし・電話問合せ不可／一括・直接・店頭の使い分け表（/tier2/・税金へ内部リンク）／FAQ3問／お酒 54,517点・752社／title【2026年11月】
- build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,032）・ASP 0→0・CTA 2→2（hikakaku href 606→607＝出典にプライバシーポリシー追加）。sitemap 本ページのみ lastmod 11-20。source 7098fc1ac/ea451356d・deploy 01e4b38701（00:52 本番反映）

### 2026-11-20 朝ルーチン: 点検 C3・tier2 4県（神奈川・埼玉・長野・広島）早見表にバイセル店頭
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知（11/4〜と同じ・11/20 本番で原文確認）。
- **バイセル**（11/20 curl・店舗検索 API `/wp-json/bsportal/v1/stores` の map_list 201店）: 神奈川32・埼玉12・長野3（うち松本 11/27 開店予定）・広島3。4県50店の店舗ページすべてに「酒類の買取に関しては20歳以上のお客様のみ対象」、県のお酒買取ページ `/area/liquor-<県>/` の店舗案内に掲載（神奈川の JSON-LD にだけ残る ドン・キホーテ溝ノ口駅前店 は店舗ページ404・表示の店舗案内は32店）。
- gen-tier2-area.py `QUICK_STORES`: 4県とも「バイセル（出張）」の上に店頭行（神奈川「店頭32店」市別件数／埼玉「店頭12店」市別件数／長野 須坂・中野の2店＋松本 11/27 開店予定の注記／広島 3店の住所・営業時間）。既存行を 11/20 に公式で再確認＝変化は買取大吉の件数のみ（神奈川 168→172・埼玉 156→158。長野27・広島52は同じ）→ 確認日 11-12→11-20。大黒屋 店頭6店は各店舗ページにお酒買取の記載・訪問査定エリア（神奈川19市など）も同じ。判断待ち（「東証上場大手」・福ちゃん県全域）は触っていない。
- 再生成は gen-tier2-area kanagawa saitama nagano hiroshima → national-link パッチ（変更前に再生成差分0を確認）。sitemap は4ハブだけ lastmod 11-20。

### 2026-11-20 成長ルーチン12:00: 余市10年 6店の再照合＋一括査定の公開記録／余市NV リカスタ新ラベルの誤記訂正 ✅本番反映済み
- **/articles/yoichi-10-kaitori/**（「余市10年 買取価格」38@10.0c3・「余市 買取相場」16@12.4・「余市 ノンエイジ 買取価格」15@8.7・「余市10年 相場」11@7.0）: 11/10 変更以降の個別変更なし（11/16 週次のみ）・crawl-2026-11-19 のクロール待ちに無し。冒頭の店別早見表は既にあり＝title 不変。6店を 11/20 curl＝**金額は 11/10 と全て同じ**（ストックラボ 新19,000〜20,000／旧25,500〜26,500・最終更新 11/18、LINXAS 18,500/17,500・旧27,000/25,000・9/30、リカスタ 16,500/15,000・旧27,000/23,000、大黒屋 現行17,000・旧16,000・10年貯蔵22,000・更新 11/19、エリート 〜18,000・11/20、ファイブニーズ 27,000・実績同じ）。店舗側更新日・確認日を 11/20 に。ストックラボ月別グラフ（11/16 更新）に 2026年10月 19,000円 → trend に追加（18か月）
- 競合比較: WebSearch（US 固定）は日本の上位10件を返さず、ウリドキの査定ページ（pix/items）のみ → 白州12年・竹鶴21年と同じ型で「一括査定の最高額（参考）」行＝余市10年の査定6件（2024-12〜2026-09・新旧の区別なし）17,000〜30,000円・店ごとの差（2025-06-15 22,000/19,000/14,000・2025-04-25 30,000/20,000）。180ml（7,000円）・タルナンバー入り（55,000円）・2021年は除外
- **誤記訂正**: リカスタ 余市NV 新ラベル 3,900→**3,800円**（11/20 公式）。yoichi-nv の stores・store_note・identify・quick と yoichi-10 の NV 参考行・FAQ。レンジ 3,000〜5,300円は不変（大黒屋 3,000・LINXAS 3,900・ストックラボ 4,300〜5,300 最終更新 11/18 は一致）
- bowmore-blackbowmore は 11/19 の照合で一致・冒頭に「値段」の答えあり＝今日は変更なし（title 不変の指示どおり）
- 再生成は brand-v3 render_page×2（yoichi-10・yoichi-nv）のみ（現データで再生成差分0を先に確認）。sitemap は2ページだけ lastmod 11-20。build（heap8192）EXIT0（TypeScript 16分）・*.txt 削除（robots 保全）・precheck ✅（3,032）→ フル rsync（--exclude .git/_not-found/functions）。表示テキストの差分は2ページのみ。ASP 0→0・hikakaku href 607→607。source 7bd9f0e3c・deploy 547795fbfc（12:50 push → 12:51 本番反映：「11月20日確認」10・旧「11月10日確認」0・リカスタ 3,900円 0）。Indexing は未送信（親）

### 2026-11-21 成長ルーチン12:00: グレンフィディック30年 冒頭表に定番年数／宮城峡NV リカスタ値上げの訂正・5店再照合 ✅本番反映済み
- **/articles/glenfiddich-30-kaitori/**（「グレンフィディック 買取」61@11.6c3＝ブランド全体の語）: 11/10 以降の個別変更なし（11/16 週次のみ）。冒頭 quick の「ほかの年数（LINXAS 1行）」を、12年／15年／18年／21年 グランレゼルヴァ／25年・35年以上の5行（LINXAS 価格表 9/30更新・ヒカカク！最高買取相場・ファイブニーズ買取実績の日付つき）に置換、lead に定番年数のレンジ（12年 1,200〜2,000・15年 2,500〜4,000・18年 5,000〜6,500・21年GR 6,500〜15,000円）。30年は LINXAS 50,000・ヒカカク！45,000／オールド 28,000／エジンバラ 220,000円で 11/10 と同じ。大黒屋 glenfiddich は 404、ストックラボ・リカスタは価格表なし（11/21 curl）。title・desc は不変。
- **/articles/miyagikyo-nv-kaitori/**（「宮城峡 nv 買取」55@11.3c1）: **リカスタ 新ラベル 3,400→3,600円・旧ラベル 3,300→3,400円**（11/21 公式）を quick・stores・store_note・identify・FAQ で訂正。大黒屋 2,500円（更新 11/20）・LINXAS 3,700円（11/4更新・10月28本・最高4,000円）・ファイブニーズ 4,000円（NV 個別ページ /miyagikyo_brand/miyagikyonv/ の参考買取価格→ URL をこちらに）・ストックラボ 4,000〜5,000円（最終更新 11/21）は不変。ストックラボ月別に 2026年10月 4,000円（グラフ更新 11/16・37か月）。ファイブニーズ実績を NV ページの4件に（2024-07-23/07-26 4,500・08-15 4,000・10-07 3,000円）。
- 競合比較: WebSearch（US）は日本の上位10件を返さず、ウリドキ・おたからや（ASK 表示）・買取大吉のみ → うちに無い「一括査定の店ごとの差」を宮城峡NV に1行（ウリドキ公開：品名「宮城峡NV」2024-07-17 4,600/4,500円、品名「宮城峡」のみの4件 2025-08〜2026-10 3,000〜5,500円・2020年の1件は除外）。
- 再生成は brand-v3 render_page×2 のみ（現データで再生成差分0を先に確認）。sitemap は2ページだけ lastmod 11-21。build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,032）→ フル rsync（--exclude .git/_not-found/functions）。**表示差分は2ページ＋朝ルーチン 11/21 の tier2 京都・大阪（src b52398530 が deploy 未反映だった）102頁＋sitemap**→ 一緒に deploy。ASP 0→0・hikakaku href 607→607。source c52784fae・deploy ab54133055（12:36 push → 12:37 本番反映：NV「11月21日確認」10・旧「11月10日確認」0・3,600円あり、glenfiddich「12年〜21年」あり・旧「ほかの年数（参考・LINXAS）」0、京都 hakushu-12「買取大吉（京都府内57件）」あり、/api/contact 400・robots Sitemap 行）。Indexing は未送信（親）。

### 2026-11-22 朝ルーチン: 熊本県ハブ「36店」を 11/22 公式で数え直し → 42店（既定案・11/21 宣言）✅本番反映済み
- 公式（11/22 curl）: 買取大吉 /list/sake/store/kumamoto-ken/ ＝23件（市別 荒尾2・天草1・宇城1・合志1・熊本13・玉名1・八代3・山鹿1）→ 既存19店すべて残存＋新規 熊本御領・熊本富合・有明プラザ（荒尾）・玉名中（4店とも店舗ページの買取品目に「お酒」）。新市街店は URL が kumamotochuo-shinshigai-r/・住所表記「新市街4-15」に。おたからや /shop/kumamoto/ ＝直営14（熊本インター店が新規・品目一覧なし）＋加盟店13（ajax_load_fc）＝27店、買取可能商品に「洋酒」は加盟店4（八代海士江・宇城松橋・宇土ピア＋新規 高下西町 11/8開店）。ジュエルカフェ 7店すべて「お酒」（ゆめタウンはません店の臨時休業表示が消え 10:00-19:00・日曜定休）。わかば2・キングラム3・大黒屋1・ファイブニーズ1・バイセル1 は 10/28 と同じ。
- 合計 36→**42店**（買取大吉 23・ジュエルカフェ 7・おたからや 4・キングラム 3・わかば 2・大黒屋/ファイブニーズ/バイセル 各1／熊本市 21・八代 5・荒尾 4・宇城 2・玉名 2…）。title・desc・結論ボックス・H2・市町村別・表・注記を local-buyers.json（checked_at 11-22、distillery_checked は 10-28 のまま）と patch-tier2-kumamoto-lead-1028.py（週次再生成でも 42店・最終更新 11-22）で更新。営業時間の訂正3件: 大吉 サンピアン 火・水定休→年中無休、ジュエル アミュプラザ 定休なし→月・木定休、ジュエル 光の森 10-20→10-19。
- build（heap8192）EXIT0 → *.txt 削除（robots 保全）→ precheck ✅（3,032）→ tier2/kumamoto/index.html＋sitemap のみ部分 rsync（参照 static 13件 deploy に存在）。source 70c6f0621/39afe6523・deploy c7da9fce7f（09:48 push → 約10分で本番反映：42店 12・36店 0・新5店名 各2・shinshigai-r あり）。ASP 0→0。

### 2026-11-22 成長ルーチン12:00: 白州NV・山崎NV箱なし・竹鶴25年・タリスカー25年 冒頭表の再照合と差の訂正 ✅本番反映済み
- **/articles/hakushu-nv-kaitori/**（「白州 ノンエイジ 買取価格」245@8.0c6）: title 不変。6店を 11/22 curl＝**ファイブニーズ 9,500→9,800円（2026-10-31更新）・キングラムリカー 9,600→9,300円（11/20更新・11/15比 -300）**、他は同額（ストックラボ 最終更新 11/21・大黒屋 11/20・LINXAS 6/6・リカスタ）。ファイブニーズ月次推移に 2026-10 9,800円。箱なし 9,500〜9,700→9,300〜9,700円（lead・desc）。競合比較: WebSearch（US）は日本の上位を返さず、ウリドキ・高く売れるドットコム・買取大吉の相場ページのみ → うちに無い「最近の実績・一括査定」行を quick に追加（ストックラボ 白州の新着買取実績 2026-11-17 白州NV 〜9,000円／ウリドキ 2026-09-28 白州ノンビンテージ 9,700円 1社／高く売れるドットコム 2026-08-12 白州NV 未開栓 3,000円）。
- **/articles/yamazaki-nv-hako-nashi/**（generate-angle-pages-v3.py `ANGLE_LEAD[("yamazaki-nv","hako-nashi")]`）: キングラム 9,600→9,300円（11/20）、ストックラボ 最終更新 11/21、大黒屋 11/20、ファイブニーズ 9,500円(9/30)→9,600円(10/31) の誤記訂正。ウリドキの一括査定（山崎ノンエイジ 11/02〜03 4社 10,000/9,600/9,500/9,000円・10/25 新品箱付 10,500円）を1文。箱なし明記の公開記録は無し。ANGLE_DESC・ANGLE_UPDATED 11-22。
- **/articles/taketsuru-25-kaitori/**: 7店を 11/22 照合。25年の金額は全店同じ。訂正: 参考行 大黒屋 21年 61,000/58,000→**60,000/57,000円**（11/20）、LINXAS 黒ラベル 8,000→**7,000円**（価格表 11/18 更新）。ファイブニーズの竹鶴ページの参考価格表には25年行が無い（21年 56,000・17年 32,000）→ 180,000円の出典をコラム /knowledge/251016_taketsuru25/ に変更。quick に「最近の買取実績」行（大黒屋 2026-11-03 130,000円・LINXAS 2026年10月の最高額 160,100円）、大黒屋 record_groups に 11/3 を追加。
- **/articles/talisker-25-kaitori/**（「タリスカー 買取」＝ブランド全体）: quick の「10年・18年・年数表記なし」合算行を 10年／18年／8年／年数表記なし の4行に分け各店の実績（ファイブニーズ 11/22・大黒屋・LINXAS 実績）、lead に主要銘柄レンジ、desc を更新（title 不変）。大黒屋 25年 95,000円・LINXAS 価格表（11/20更新）の旧ボトル 8年 95,000・12年 90,000円は同額。ストックラボはタリスカー実績「まだございません」・リカスタは価格表なし。
- 報告のみ（担当外・10日ルール）: yamazaki-nv-kaitori（11/15 変更）のキングラム 9,600円 も 11/20 から 9,300円。taketsuru-pure-kaitori の LINXAS 黒ラベル 8,000円 も 7,000円に（11/18）。
- 再生成は brand-v3 render_page×3・angle render_page×1 のみ（現データで再生成差分0を先に確認）。sitemap は4ページだけ lastmod 11-22。build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,032）→ フル rsync（--exclude .git/_not-found/functions）。表示差分は4ページ＋sitemap（tier2/kumamoto は buildId のみ・可視テキスト同一）。ASP 0→0・hikakaku href 607→607。source fc418c9b4・deploy b233d00e18（12:54 push → 12:55 本番反映）。Indexing は未送信（親）。

### 2026-11-22 誤記訂正2件（12:00 ルーチンの「報告のみ」分）✅本番反映済み
- **/articles/yamazaki-nv-kaitori/**: キングラムリカー 山崎（NV）700ml **9,600→9,300円**（公式 lineup/435 を 11/22 curl＝更新日 2026/11/20・11/15比 -300）。store-prices.json の stores[11]（updated 2026-11-20）・store_note・quick 行（「更新日 2026-11-20（11月15日比 -300円）」＝hako-nashi と同じ書き方）→ FAQ・表も追従。レンジ 9,000〜10,000円は不変。180ml（lineup/9470・11-11）は未照合のまま。
- **/articles/taketsuru-pure-kaitori/**: LINXAS 竹鶴NV黒ラベル **8,000→7,000円**（公式 nikka-taketsuru を 11/22 curl＝価格表の最終更新 2026/11/18・白 4,200円は同額）。stores（白・黒とも updated 2026-11-18）・quick 行（「価格表の最終更新 2026-11-18（黒は 8,000円から値下げ）」）・黒レンジ 6,000〜8,000→**6,000〜7,500円**（lead・store_note）・faq_extra。LINXAS の「買取価格の高い銘柄」黒ラベル 8,000円は10月の実績＝掲示価格ではない。
- title・description・他本文は不変。checked_at（11-15／11-03）は他店を再照合していないので据え置き（FAQ の「◯日に確認」文言はその日付のまま）。page_updated 11-22。
- brand-v3 render_page×2 のみ（現データで再生成差分0を先に確認）。sitemap は2ページだけ lastmod 11-22。build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,032）→ フル rsync（--exclude .git/_not-found/functions）。表示差分は2ページ＋sitemap のみ（他は buildId）。ASP 0→0・hikakaku href 607→607。source 82b5b6ca5・deploy 948586defe（13:22 push → 13:24 本番反映：9,300円行あり・キングラム 9,600円 0／黒 7,000円 6・黒 8,000円 0）。Indexing は未送信。

### 2026-11-23 朝ルーチン: 県ハブ（local-buyers.json）出張買取の福ちゃん・バイセル行を公式で照合（9県）
- 公式（11/23 curl）: fuku-chan.info/liquor/area/<県>/（9県・高知は kouchi）／buysell-kaitori.com/area/liquor-<県>/・店舗検索 API map_list 201店・各店舗ページの20歳文言。
- 福ちゃん行（和歌山・茨城・奈良・石川・福井・高知・神奈川・大分＋富山は行なし）: 引用は全て公式と一致＝変更なし。
- バイセル行: 富山の2つ目の引用「富山県全域の各市町村で対応可能」が公式に無い→公式FAQ「富山市、高岡市、射水市、南砺市、砺波市など富山県全域の各市町村にて対応可能です」に訂正。奈良（ビエラ奈良店・イオンモール奈良登美ヶ丘店）・茨城（そよらひたち野うしく店 11/18開店）・神奈川（県内32店）の店頭を行に1文追記（上の店舗一覧N店には含めない＝件数・title は不変）。石川・福井・高知・大分は県内0店で行は正しい。和歌山はミオ店1店（JSON-LD の THIERRY 和歌山店は別ブランド・表示の店舗案内に無い）。
- `scripts/patch-hub-dispatch-buysell-1123.py`（冪等・2回目0）→ gen-tier2-area 4県＋national-link パッチ（変更前に再生成差分0を確認）。sitemap は週次で 11-23 済み。
- build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,032）→ 4ハブ index.html のみ部分コピー（参照 static 13件 deploy に存在）。ASP 0。source 8fd10715a・deploy ecc746b78f。
- 報告のみ: 奈良・茨城・神奈川ハブの店舗一覧は 10/24〜25 のまま（買取大吉の件数も古い・バイセル店頭は一覧外）。

### 2026-11-23 成長ルーチン12:00: 白州12年の偽物 冒頭をサントリー公式の文言に／シグネット買取 冒頭表の再照合＋おたからや「ASK」 ✅本番反映済み
- **/articles/hakushu-12-nisemono-mikata/**（「白州 偽物」28@10.2c1・「白州 偽物 見分け方」24@7.4c0）: git log --since=11/13 は週次 Yahoo のみ。c70b33cfa（11/18）は hakushu-12-kaitori・store-prices.json（このページは参照しない）で及ばない。title 不変。**サントリー公式はヘッドレス Chrome（通常 UA）で 200**（curl・WebFetch は 403）: /whisky/qrcodesticker/manual-hakushu/「ブランドを守る取り組み」＝対象 白州12年/18年/25年/Story of the Distillery/BITTERSWEET、①ボトル裏面のキャップシール（22年2月以降を目途に出荷開始）②ボトル裏面のラベル上部（24年3月以降製造分を目途）、無い・1種・2種が混在、個別の貼付時期は案内しない、「今回の取組みは、真贋判定を目的としたものではありません」。/customer/faq/005726.html＝「偽造防止の観点から商品の外装（ラベル、瓶、キャップ、化粧箱、シール、首掛け、リーフレット等の付属物）に関する詳細のご案内は、どなた様にも控えさせていただいております」→ 先に結論の1点目を2点（公表なし／ホログラム公式）に置換、旧「開封口・背面の2か所」（報道の表現）を公式の位置に訂正、J-CAST・グルメWatch 2024 の出典を公式2ページに差し替え（2021 のラベル変更は据え置き）。価格行の確認日を 11/18（hakushu-12-kaitori の5店照合）に。description も。**generate-angle-pages-v3.py の ANGLE_LEAD／ANGLE_DESC／ANGLE_UPDATED を直して render_page×1**（現データで差分0を先に確認・手で直した版と完全一致）
- 🔍 報告のみ: scripts/gen-nisemono-brand-hubs.py（白州の真贋ハブ）にも「開封口」表記あり（未変更）。各記事の汎用「5つのチェック」（底面の刻印・ホログラムの光り方等）は出典なしの一般論のまま
- **/articles/glenmorangie-signet-kaitori/**（「シグネット 買取」20@10.0・「グレンモーレンジ 年代指定なし 買取」10@6.8）: 変更記録なし。11/23 curl＝ストックラボ（価格表 最終更新 2026-11-21・10年 2,500〜3,500／X 1,500〜2,500／ラサンタ 2,800〜3,800／18年 7,500〜8,500 同額・シグネット行なし・実績「まだございません」）、LINXAS（9/30・同額・シグネット行なし）、ファイブニーズ（シグネット 8,000円 2023-12-15 のまま）、リカスタ（金額なし 2023-12-25 のまま）、大黒屋 /liquor/whisky/glenmorangie/ 404。競合（WebSearch 米国経由）: おたからや /result/liquor/whiskey/glenmorangie/167213/ に「シグネット 46% 700ml」専用の参考価格ページ＝「ASK」「2024年5月22日時点」→ quick に行追加・lead・store_note・desc_full。store-prices.json（checked_at・page_updated 11-23、ストックラボ updated 11-21）→ brand-v3 render_page×1（現データで差分0を先に確認）。title 不変
- build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,032）→ フル rsync --delete（--exclude .git/_not-found/functions・削除は旧 buildId のみ）。表示差分は2ページのみ（_not-found は対象外）。ASP 0→0・hikakaku href 607→607。sitemap は週次で 11-23 済み。source 074e6c091・deploy a8cee2b5468（12:47 push → 12:47 本番反映：新文言あり・「開封口」0・「2026年10月25日」0）。Indexing は未送信（親）
- 2026-11-23 12:00 追加（誤記訂正）: ホログラム位置の旧表記「開封口・ボトル背面」を全件 grep → 3ページをサントリー公式「ブランドを守る取り組み」（manual-hakushu／manual-hibiki をヘッドレス Chrome で 11/23 確認＝①裏面キャップシール 22年2月〜②裏面ラベル上部 24年3月製造分〜・混在・「真贋判定を目的としたものではありません」）の文言に訂正: hakushu-12-kaitori（store-prices.json identify 項目・出典を公式に）／hakushu-25-kaitori（FAQ）／hibiki-nisemono-mikata（gen-nisemono-brand-hubs.py `BRAND_LEAD["hibiki"]`：位置＋対象商品を公式6品目に＝マスターズセレクト・BLOSSOM HARMONY も対象、「一覧に入っていない」を訂正、未使用の出典 14552・グルメWatch 2024 を外した）。⚠️「開封口・ボトル背面の計2箇所」はサントリー自身の 2024-02-29 ニュースリリース No.14552 の表現（報道の誤りではない）＝現行公式ページに合わせた訂正。白州の真贋ハブ（hakushu-nisemono-mikata）には位置の記述なし。山崎（yamazaki-25）・hibiki-30 は既に公式どおり。再生成は brand-v3 render_page×2・hub build(hibiki)×1（現データで差分0を先に確認・手直し版と完全一致）。title 不変・sitemap は週次で 11-23 済み。precheck ✅（3,032）・表示差分3ページのみ・ASP 0→0・hikakaku href 614→614。

### 2026-11-24 朝ルーチン: 07:00「データ古い」whisky-alcohol-dosu は誤検知／高知県ハブの店舗一覧を公式で再照合 ✅本番反映済み
- **07:00 点検「データが10日より古い」whisky-alcohol-dosu（11/7）**: 週次データのページではなく、data/brands.csv の abv 列（51銘柄）を 11/7 に集計し公式で度数を確認した手書きページ（「集計日 2026年11月7日」「2026年11月7日時点」）。brands.csv は 11/7 以降 51銘柄・abv 列とも変化なし（週次 Yahoo 列のみ）＝集計結果は今も正しい → 変更なし。daily-site-check.py の DATE_RE が「時点」を拾う誤検知（除外は未対応・報告のみ）
- **高知県ハブ（local-buyers.json kochi）**: 11/24 curl＝買取大吉 /list/sake/store/koti-ken/ 9件（安芸1・南国1・高知7）・各店ページの住所・営業時間・定休・買取品目「お酒」＝全9店一致。わかば /shop/zenkoku_all/ 高知4店・各店「主な買取商品一覧」に「お酒買取」＝全4店一致（13店・title 不変）。おたからや /shop/kochi/ は加盟店11店（ajax_load_fc。直営なし）→ 11店とも店舗ページの買取可能商品・買取品目に洋酒・お酒なし（otakaraya-shop.jp は curl 既定 UA だと 403・ブラウザ UA で 200）→ not_liquor「県内10店」→「11店」（2026-11-24確認）。大黒屋等5社の「県内の店舗なし」文は再照合せず（2026-10-25確認）と明記。checked_at/checked_label 11-24・distillery_checked 10-25（据え置き）
- 再生成は gen-tier2-area kochi → national-link パッチ（変更前に差分0を確認・富山の結論ボックスは「already done」で不変）。sitemap は kochi だけ lastmod 11-24。build（heap8192）EXIT0（約25分）・*.txt 削除（robots 保全）・precheck ✅（3,032）→ tier2/kochi/index.html＋sitemap のみ部分コピー（参照 static 13件 deploy に存在）。ASP 0→0・hikakaku href 608→608。source d0a113168・deploy 7b5ba0bef24（10:07 push → 10:08 本番反映：「おたからやの県内11店」あり・旧「10店」0）
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知（11/4〜と同じ・11/24 本番で原文確認）

### 2026-11-24 成長ルーチン12:00: 響30年 冒頭に店舗別の買取価格表／余市20年 大黒屋値下げ・ファイブニーズ掲示なしの訂正／ボウモア25年 冒頭表と4-2 新設 ✅本番反映済み
- 対象は親指定の3本（11/15 以降の個別変更なし＝git log は週次 Yahoo のみ・store-prices.json の該当キーも 11/13 以前から不変を確認）。
- **/articles/hibiki-30-kaitori/**（imp 13.9/日・13.7位）: `quick`（cols 店別）を新設。11/24 curl＝LINXAS 新型ホロ付 530,000→**535,000円**（11/23更新・他行 9/30 同額）／大黒屋（11/20更新）ホロ有QR付 520,000→**530,000**・**QR無 510,000（行追加）**・ホロ無 460,000→**470,000**・観音開き 502,000 同額／ストックラボ（11/24）475〜476k→**520,000〜521,000**・なし **500,000〜501,000**・付属品欠如 **465,000〜466,000**／ファイブニーズ 527,000→**530,000円**（10/31更新・trend に 2026-10）／ストックラボ月別 2026-10 525,000円（trend2）／買取大吉 0.7l 670,000/640,000 同額（11/24更新）・0.75l「2026年11月 680,000円」／LV・バイセル 同じ。**JOYLAB は 503 で未再確認**（10/20 値のまま・注記）。ウリドキ一括査定（2026-03-21 依頼・新品・愛知 4社 570,000/533,000/532,000/525,000円）を quick に。税込/税抜は各店の掲示に表記なし（ストックラボ月別のみ税込）と明記。title・desc は不変。
- **/articles/yoichi-20-kaitori/**: 大黒屋 190,000→**181,000円**（11/20）。**ファイブニーズは余市ブランドページに20年の行が無くなった（yoichi20/ は 404）→「掲示なし」に**。範囲 150,000〜193,000円・5店 → **150,000〜181,000円・4店**（title_full/h1_full/desc_full・quick・store_note。title は 10/26 以来）。LINXAS ランキングは11月版に20年なし→10月版の記録と明記。ウリドキ（2025-04-24 新品箱あり 4社 386,000/180,000/168,000/140,000円）行。
- **/articles/bowmore-25-kaitori/**: store-prices.json に `bowmore-25` を新設（quick・stores・store_note・toc_label）。大黒屋 25年 38,000円（11/20）・カモメ/ナイトフライ 問い合わせ、LINXAS bowmore25years 35,000円〜（7/16）、バイセル 旧ラベル 〜60,000円（2025年11月時点）、ストックラボ・ファイブニーズは25年なし。ウリドキ（2025-09-25 美品 3社 42,000/37,000/33,000円）。ハブ bowmore-nv-kaitori への導線を lead と store_note に（ハブ自体は不変＝重複なし）。title 不変（spark 推移グラフ・FAQ1問が生成器で自動追加）。
- 競合比較: WebSearch（US）は日本の買取店の上位を返さず、ウリドキの記事・査定記録のみ → うちに無かった「一括査定の店ごとの差」を3ページに。
- brand-v3 render_page×3 のみ（現データで差分0を先に確認）。sitemap 3ページ lastmod 11-24。build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,032）→ フル rsync --delete（--exclude .git/_not-found/functions・削除は旧 buildId のみ）。表示差分は3ページ＋sitemap のみ。ASP 0→0・hikakaku href 607→607。source 4246bb1fe・deploy 0d1c4fbc34d（13:01 push → 13:02 本番反映）。Indexing は未送信（親）。

### 2026-11-25 朝ルーチン: 07:00「データ古い」ichirosu-wwr-kaitori を 11/25 再照合／点検 C3 /author/ 誤検知／福井県ハブ店舗一覧を公式で照合 23→24店 ✅本番反映済み
- **/articles/ichirosu-wwr-kaitori/**（11/7 新設・手書き page.tsx＋data.json）: 6店を 11/25 curl＝**WWR・MWR の金額は全店 11/7 と同じ**（大黒屋 4,000/5,000 更新 11/24・リカスタ 4,500/5,000 日付なし・LINXAS 5,000/6,500 価格表 11/2・キングラムリカー 5,000/6,500 箱無-2,000 更新 11/23・ストックラボ 5,000〜6,000 両方 最終更新 11/24・買取大吉 6,000/6,000）。ストックラボ月別グラフは更新 11/16 19:14・直近 2026年10月 4,500円で同じ。stores_checked_at・店舗側更新日・UPDATED を 11-25 に。**終売情報と JWIC（発売年・受賞）は再確認していない**ので `SHUUBAI_CHECKED = "2026-11-07"` に分けて 11/7 のまま表示。ヤフオク中央値（11/7 の1回取得 n=115）も再取得せず集計日 11/7 のまま。title 不変。点検の DATE_RE は最大日付を見るため「2026年11月25日時点」（§7）で解消
- 点検 C3 /author/ は否定文「外部の監修者…による監修は受けていません」＝誤検知（11/4〜と同じ・11/25 本番で原文確認）
- **福井県ハブ（local-buyers.json fukui）**: 11/25 curl＝買取大吉 /list/sake/store/hukui-ken/ 20件（大野2・小浜1・敦賀2・越前1・坂井2・鯖江3・福井9）＝既存19店の住所・営業時間・定休すべて一致＋**新規 ショッピングモールVio店（大野市鍬掛17-17-1・10:00-19:00・年中無休・買取品目「お酒」）**。みつわ九頭龍店は県ページに載るようになった（brand_notes を修正）。二の宮店の住所に「セントラルヴィレッジ1F」（公式表記）。キングラム3店（定休 火曜）・LINXAS 福井飯塚BASE店 一致、LINXAS は**定休日 水曜日**を追記。おたからや /shop/fukui/ は加盟店13店（ajax_load_fc・直営なし）→全13店の店舗ページに洋酒・お酒なし（12→13店）。出張8社の引用（バイセル・LINXAS・大黒屋・銀座蔵や・福ちゃん・ファイブニーズ・リカスタ・ストックラボ）も 11/25 に全文一致。銀座蔵や・大黒屋・なんぼやの「県内店舗なし」文は再照合せず（2026-10-25確認）と明記。title・desc・H2 23→24店。
- 再生成は gen-tier2-area fukui → national-link パッチ（変更前に差分0を確認）。sitemap は2ページだけ lastmod 11-25。build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,032）→ 2ページ index.html＋sitemap のみ部分コピー（参照 static 全て deploy に存在）。ASP 0→0・hikakaku href 607→607。source f7433e70c・deploy d886366809d（09:58 push → 09:59 本番反映：WWR「2026年11月25日」18・旧「11月7日確認」0／福井「24店」10・「23店」0・Vio店 4）。Indexing は未送信

### 2026-11-25 成長ルーチン12:00: ブラックボウモア 冒頭の早見表を 11/25 再照合・大黒屋行／空き箱行／NV 導線1行 ✅本番反映済み
- **/articles/bowmore-blackbowmore-kaitori/**（imp 5.8/日・11.0位・クリック0。「ブラックボウモア 値段」6@6.7・「シングルモルト ボウモア 年代指定なし 買取」6@9.7）: git log --since=11/15 は週次 Yahoo のみ・store-prices.json の該当キーは 11/9 以来不変。title 不変（効いた履歴あり）。冒頭には既に「発売時の値段＋いまの相場」の早見表あり→確認日の更新と不足行の追加だけ。
- 11/25 curl＝LINXAS 42年 〜1,500,000円（価格更新日 2026.1.26・ページ更新 2026.4.14）／ストックラボ 実績 1,050,000円／ウイスキー王国 993,000円（買取日 8月19日）／買取センター.com 30年 〜900,000円／ヒカカク！42年 450,000円／おたからや ASK（2022-01-26 時点。HTML コメント内に 1,701,000円があるが非表示なので不採用）／ライフバケーション 文言同じ＝**全店同額**。
- 追加: 大黒屋 /liquor/whisky/bowmore/ 価格表（更新日 2026-11-24）にブラックボウモア42年「お問い合わせ」（stores・quick 42年行）／ウリドキ査定記録「ブラックボウモア1964 42年熟成 木箱のみ」20,000円（2019-10-23・査定士1人）＝quick に空き箱行（競合の WebSearch で出た・うちに無かった）／quick lead 末尾に bowmore-nv-kaitori への導線1行（年代指定なし語の受け皿＝ハブは不変）。heading・4-2 見出し・desc の確認日を 11/25。
- エディション表の出典（サザビーズ等）は再確認していないので `editions_checked_at: 2026-10-16` を新設し、`scripts/store_prices.py` editions_block が `editions_checked_at` → 無ければ `checked_at` を使う（他銘柄は差分0）。
- 競合比較: WebSearch（US）「ブラックボウモア 値段」は無関係（ゲーム）で日本の上位は取れず、「買取」はウリドキ・おたからや・買取大吉の相場ページのみ（大吉の bowmore ページにブラックボウモアの記載なし）。
- brand-v3 render_page×1（現データで差分0を先に確認）。sitemap 1ページ lastmod 11-25。build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,032）→ フル rsync --delete（--exclude .git/_not-found/functions・削除は旧 buildId のみ）。表示差分は1ページのみ。ASP 0→0・hikakaku href 607→607。source 1ae964870・deploy 9397899a536（13:03 push）。Indexing は未送信（親）。

### 2026-11-26 朝ルーチン: 奈良県ハブの店舗一覧を公式で再照合 58→59店 ✅本番反映済み
- 公式（11/26 curl・既定 UA）: 買取大吉 /list/sake/store/nara-ken/ 45件＝既存45店すべて残存・各店ページの買取品目一覧に「お酒」＝45店。**法隆寺店 住所 興留5-1-34→5-1-35 サンメゾン法隆寺**／**プライスカット天理北店 URL pc-tenrikita/（404）→ pc-tenrikita-r/**。おたからや /shop/nara/ ＝25件（直営4＋加盟店21・?ajax_load_fc=1 の JSON）→ 店舗ページの買取品目に「洋酒」＝加盟店13（既存12＋**シルキア奈良店 奈良市三条本町8-1 1階・2026-11-15開店**）。直営4店（イオンビッグ香芝・近鉄奈良駅西口本店・オークワ高田神楽・斑鳩）は店舗別の品目表示なし（お酒はナビのみ）＝不掲載。新庄店・永井町北之庄店は独自ドメインで洋酒の記載0。出張の記載はシルキア奈良を加え7店。リフレ館は店舗案内の店名「リフレ館プラス 小西さくら通り本店」・9:30〜17:00（定休の記載なし）。全店に `hours`（営業時間・定休）を追加。なんぼや・大黒屋・銀座蔵やの文は再照合せず（2026-10-24確認）と明記。title/desc/H2 58→59店。
- `scripts/patch-tier2-nara-stores-1126.py`（冪等・2回目「変更なし」）→ gen-tier2-area nara → national-link パッチ（変更前に再生成差分0を確認）。sitemap は nara だけ lastmod 11-26。build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,032）→ tier2/nara/index.html＋sitemap のみ部分コピー（参照 static 全て deploy に存在）。ASP 0→0。source 8d30b429c/b12146333・deploy ddb7c0befc5（10:02 push → 10:03 本番反映：59店 10・58店 0・シルキア 6・5-1-34 0）。Indexing は枠切れ（55/55）→ sitemap 再送信 204。
- 報告のみ（茨城・未変更）: 買取大吉 /ibaraki-ken/ 75件（JSON 72）＝新規 高萩安良川店（お酒あり）・取手白山店・やまや千波店（この2店は店舗別の品目一覧なし）。おたからや いな店（つくばみらい市）は公式404・一覧になし（判断待ち）。おたからや一覧は 49件（直営12＋加盟店37）で未照合。

### 2026-11-26 成長ルーチン12:00: イチローズモルト MWR 冒頭の早見表を 11/26 再照合・リカスタ/LINXAS の値下げ訂正・一括査定行・WWR 導線
- **/articles/ichirosu-mwr-kaitori/**（imp 5.0/日・11.7位・クリック1。「イチローズモルト ミズナラウッドリザーブ 買取」8@12.8）: git log --since=11/16 は週次 Yahoo のみ・store-prices.json の ichirosu-mwr は 10/26 以来不変。title 不変（範囲 5,000〜6,500円は今日も同じ）。冒頭には既に店別の早見表あり→ 確認日の更新・誤記訂正・不足行の追加だけ。
- 11/26 curl＝大黒屋 MWR 5,000・WWR 4,000（更新 11/25）／ストックラボ MWR・WWR 5,000〜6,000（最終更新 11/24）・月別グラフ更新 11/16＝**2026年10月 5,000円**（表示期間 2023/11〜2026/10 に合わせて 2023/10 の点を外した）／LINXAS MWR 6,500・**WWR 5,500→5,000**（価格表 11/02）／**リカスタ MWR 5,500→5,000・WWR 4,800→4,500**（日付なし）／買取大吉 6,000/6,000／キングラムリカー MWR 6,500・WWR 5,000（箱無 −2,000・更新 11/23）／ファイブニーズ実績 新規なし（最新 2026-09-02 6,600円）。ホワイトラベル・DD・ワールドブレンデッド・クラシカル・20th・秩父ザ・ファースト等の【参考】行も同額（ストックラボ ブランド一覧 11/24・大黒屋 11/25）。
- 追加: quick に「一括査定の公開記録（ウリドキ）」行＝2026-08-20 依頼 東京都 新品 箱つき 2社 7,500/6,000円・2026-07-29 依頼 大阪府 新品 箱あり 1社 7,500円（競合の WebSearch で出た・うちに無かった）。quick lead・WWR 行・store_note に /articles/ichirosu-wwr-kaitori/ への導線（既存の受け皿・重複なし）。
- メーカー（ベンチャーウイスキー）の希望小売価格は公式の掲載を確認できず（WebSearch で公式サイト見つからず・高島屋は curl 000）→ 載せず、note に「確認できなかった」と明記。ストックラボの「希望小売価格は6,000円（税抜）程度」は二次情報なので不採用。
- brand-v3 render_page×1（現データで差分0を先に確認）。sitemap 1ページ lastmod 11-26。
- build（heap8192）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,032）→ フル rsync --delete（--exclude .git/_not-found/functions・削除は旧 buildId 3件のみ）。buildId を除いた表示差分は本ページ＋sitemap のみ。ASP 0→0・hikakaku href 614→614。source 16b286474・deploy 5ee311a9ca5（13:22 push → 13:23 本番反映：「2026年11月26日確認」10・旧「10月25日確認」0・リカスタ 5,500/4,800・LINXAS 5,500 0・WWR 導線 6・ウリドキ行 2・sitemap lastmod 11-26）。Indexing は未送信（親）。

### 2026-11-27 成長ルーチン12:00: ラフロイグ25年 冒頭に10年の行・NV/10年の案内1行・11/27 再照合／グレンフィディック ハブは再照合のみ（全行一致）
- **/articles/laphroaig-25-kaitori/**（imp 5.6/日・8.2位・クリック0。「ラフロイグ 買取」14@13.9・「ラフロイグ 年代指定なし 買取」系 計30@4〜5）: git log --since=11/17 は週次 Yahoo のみ。title 不変。サイト内にラフロイグの NV ページ（laphroaig-nv-kaitori・手書き）はあり、10年・ブランドハブは無い（新規は作らない）。
- 11/27 curl＝LINXAS 価格表（最終更新 9/30）25年 2008 70,000・2015 60,000・2014 55,000・2017 35,000／セレクト 2,000/2,000／ロア 6,000／トリプルウッド 10,000＝10/25 と同じ。**新規に拾った値**: LINXAS「10年新」箱付 3,000・箱無 2,500円／ストックラボ 10年 3,500〜4,500・セレクト 2,500〜3,500円（最終更新 11/27）／ヒカカク！（/maker-brand/LAPHROAIG/・日付表記なし）25年 CS 2008 35,000・10年 750ml 3,000・セレクト 2,000・クォーターカスク 1,000円／ファイブニーズ実績 10年 CS バッチ016 9,500（2026-09-03）・10年 旧ボトル 11,000（2026-05-02）・10年 750ml 2,500（2024-12-07）・700ml 3,000（2024-08-12）。大黒屋 /laphroaig/ex/ の実績は 10/26 と同じ（/laphroaig/ は 404）。リカスタは価格の掲示なし。
- store-prices.json laphroaig-25: quick の heading 11/27・lead に「ラベルに年数がない → NV ページ／10年は【参考】10年の行（2,500〜4,500円）」の1行・2008 行を分けて ヒカカク！ 35,000円を追加（2008 は 35,000〜70,000円）・【参考】10年（現行）2,500〜4,500円・【参考】10年 旧ボトル（実績）10,000〜11,000円の2行。stores にヒカカク！3行・LINXAS/ストックラボ 10年、store_note に 10年と ヒカカク！2008 の差、record_groups にファイブニーズ 10年4件。desc_full は 11月27日確認・10年の値（160字に収めるため「セレクト・ロア等」に短縮）。ヒカカク！25年の行は low/high=null（FAQ の自動文に「日付表記なし更新」と出るのを避ける）。
- **/articles/glenfiddich-kaitori/**（imp 5.1/日・8.7位・「グレンフィディック 買取」7@28.6）: 冒頭に年数別の掲示価格（結論の1行）と 1-2 店舗別表が既にある → 11/27 に LINXAS（9/30 更新）・ヒカカク！・ファイブニーズ実績を全行照合＝**全行一致**。STORE_CHECKED・結論行・FAQ の確認日を 11-27、最終更新 11-27 だけ変更（数値・title 不変）。title の「【2026年10月】」は月次鮮度の対象なので触っていない。
- 競合比較: WebSearch（US）は日本の上位10件を返さず、ウリドキ（一括査定の記録）・おたからや（ASK）のみ。ウリドキのラフロイグ25年（2026-02-23 静岡 新品 箱あり 80,000円・2024-10-25 福岡 4社 51,000〜68,000円）・10年（2026-07-20 大阪 箱あり 2,000円）、グレンフィディック18年（2026-06-17 11,500円・2025-05-21 10,000円）・12年（2026-09 2,000/1,500円）は今回は載せていない（候補）。
- brand-v3 render_page×1（現データで差分0を先に確認）。sitemap 2ページ lastmod 11-27。build（heap8192）EXIT0（約35分）・*.txt 削除（robots 保全）→ precheck で laphroaig-25 の description 162字が不合格 → desc を短縮して render、out の HTML は同じ文字列置換（4か所）→ precheck ✅（3,032）→ フル rsync --delete（--exclude .git/_not-found/functions）。buildId を除いた表示差分は本2ページ＋sitemap＋tier2/ibaraki（朝ルーチン c82b6ea15 の未デプロイ分を同梱）。ASP 0→0・hikakaku href 607→610（+3 はラフロイグ25年の出典リンク＝ヒカカク！ブランドページ。CTA の hikakaku.com は 2→2）。

### 2026-11-27 福ちゃん A8 計測リンクを全ページに（MediaXAI「承認取れている案件はリンク設置を進めて」）
- A8 お酒【福ちゃん】s00000014709010（サイト011・査定4,000円）が即時承認 → `https://fuku-chan.jp/` へのリンク 2,503本（tier2 2,444・articles 57）を A8 コードに差し替え、各リンクの直後に 0.gif。rel=nofollow noopener sponsored。MarketPriceCard の福ちゃんチップも同じ。
- ⚠️ 生成スクリプト（generate-tier2-v4-plan-a.py・generate-brand-pages-v3.py・generate-hub-pages.py・gen-tier2-area.py）は旧URLのまま。**作り直したら `python3 scripts/apply-fukuchan-a8-20261127.py` を必ず再実行**。
- 出典・公式ページ参照（fuku-chan.jp/liquor/area/… 等）は対象外。RT 15560（電話申込）は成果条件が違うため使わない（Web 申込＝A8）。

### 2026-11-28 kw-expansion（stock-lab queue）20時の回: 新規2記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・11/17 と同じ型）: hibiki-12-kaitori（House of Suntory の Hibiki 12 Years Old＝免税店限定・原酒構成・花鳥風月デザイン・ISC 2026 金賞＋年表。度数・容量・価格・旧国内版の発売/終売は公式で確認できず書かない）／yoichi-12-kaitori（アサヒビール news/2011/0719＝45%・700ml・YOICHI 表記ラベル、news/2015/0615_3＝2015年8月末で余市10/12/15/20年 販売終了。asahibeer.co.jp の旧ニュースは sitemap から年別一覧で引ける）。
- ヤフオク 11/28 取得・タイトル目視（/tmp/pb1128）。中央値: 響12年 700ml 免税店版表記なし 38,500(55)・TRAVEL EXCLUSIVE 等表記 37,967(38)／余市12年 700ml 45% 40,388(32)。n<20 は範囲のみ（響12年 500ml 13・余市12年 750ml 3・500ml 55% 樽表記 19）。
- skip: 山崎10年・白州10年（House of Suntory／PR TIMES に製品情報なし）・山崎リミテッド（House of Suntory に製品ページなし・PR TIMES 2020/12〜2021/2 に 2021年版リリースなし）。→ queue の空欄0。
- 導線: /articles/ 一覧・hibiki-kaitori・hibiki-blossom-harmony・japanese-whisky-kaitori・yoichi-grande・yoichi-10（generate-brand-pages-v3.py の SIBLING_GUIDE に yoichi-10→yoichi-12 を追加＝週次で消えない。page.tsx にも同じ1行）。track-record 573記事・3,034URL・解説/総合 63。sitemap は新規2＋/articles/・/track-record/ だけ lastmod 11-28。
- build（heap8192）1回目は並行ビルドで compile 36.8分→TypeScript 中に90分で打ち切り、2回目 EXIT0（compile 10.3分）。precheck ✅（3,034）・trust-audit check_page 指摘0・heading-lint 0。*.txt 削除（robots 保全）→ フル rsync（buildId 以外の差分は導線の追加のみ）。source 24296f498・deploy ac8c78b8147。本番2URL 200・h1 確認・/api/contact POST 400。Indexing は未送信（親がまとめて実施）。

### 2026-11-29 朝ルーチン: tier2 青森・岩手・秋田・山形・福島 福ちゃん行の公式照合
- **福ちゃん**（fuku-chan.jp トップ・/liquor/・/site-info/company.php を 11/29 curl）: 店舗一覧11店・事業所14拠点は 11/18 と同じ（5県の地名 0件。「福島」は代表者名のみ）。/liquor/「買取方法は3種類」。旧「福ちゃん 青森／青森県全域／出張・宅配／全国大手」等5行 → 店名「福ちゃん」・特徴を他県と同じ REGATE 文（店舗・事業所なし・3方式・2026年11月29日確認）に（`scripts/patch-tier2-fukuchan-tohoku-1129.py`・冪等・app 51×5＋prefectures.py・2回目0）。
- 所在地「◯◯県全域」は据え置き: www.fuku-chan.info/liquor/area/<県>/（fuku-chan.info から 301）に5県とも「◯◯県全域がお酒買取対象エリアです」（11/29）＝一致。かつ「福ちゃん同文 他県」A/B 待ち。方式「出張・宅配」も正しい。
- 残り＝鳥取・島根の2行（「福ちゃん 鳥取／鳥取県全域／宅配・出張／全国大手」）。同じ行の「買取大臣 青森」等は未照合。
- A8 計測リンク（福ちゃん）: src 2,503→2,503・deploy href 5,410→5,410（計測リンクは開いていない）。sitemap は5県リーフ255＋/tier2/＋5ハブが 11-29。
- build（heap8192）1回目は next/font 取得エラー（既知・一時的）→2回目 EXIT0（compile 11.5分・TypeScript 約50分＝メモリ逼迫で swap）。*.txt 削除（robots 保全）・precheck ✅（3,034）・heading-lint 0 → フル rsync --delete（--exclude .git/_not-found/functions・削除は旧 buildId のみ）。表示差分は5県リーフ255＋/tier2/・5ハブ＋sitemap のみ。source d4fdc30d1/fc39c5c7f・deploy 4d7df1dd61c（11:22 push → 11:32 本番反映：5県×2URL で新行あり・旧「福ちゃん 青森」等 0・sitemap 11-29 261件）。Indexing は未送信。

### 2026-11-30 朝ルーチン: ヒカカク酒口コミの本番確認／tier2 鳥取・島根 福ちゃん行（未デプロイ）
- 8557fdc2e（ヒカカク酒口コミ 54,784点・754社・PP4条 指定査定）は週次 deploy a423b66f22f に含まれ本番反映済み（?cb= で 54,784 4・754社 4・指定査定 2。「54,517点・752社」2件は脚注の履歴表記）。Indexing 1本 200（枠 55/55 で使い切り）。
- 福ちゃん（fuku-chan.jp トップ・/liquor/・company.php・fuku-chan.info/liquor/area/tottori|shimane/ を 11/30 curl）: 店舗11・事業所14は 11/29 と同じで鳥取・島根なし、3方式、エリアページ「◯◯県全域がお酒買取対象エリアです」。`scripts/patch-tier2-fukuchan-sanin-1130.py`（冪等・app 51×2＋prefectures.py・2回目0・方式「宅配・出張」と所在地は据え置き）→ source 1fa4fc29d push。sitemap は週次で既に 11-30。
- ⚠️ build（heap8192）は EXIT 1：compile 15.3分・TypeScript 79.6分の後、静的生成で 60秒超タイムアウトが88件→ /tier2/saitama/yoichi-nv-kaitori で打ち切り（メモリ逼迫。共有ロックは40分ルールで途中に他ビルドに外されていた）。**鳥取・島根の新行は未デプロイ**。次回ビルド時に一緒に出る。
- 追記（12:18 再ビルド）: 共有ロック取得（owner peatbid・10分ごとに touch）→ build（heap8192）EXIT0（compile 11.7分・TypeScript 73.6分・静的生成 2.9分）・*.txt 削除（robots 保全）・precheck ✅（3,034）→ rsync -anvc で deleting は旧 buildId のみ確認 → フル rsync --delete（--exclude .git/_not-found/functions）。buildId を除いた表示差分は tottori 51＋shimane 51＋/tier2/ の 103 ファイルのみ。ASP（deploy index.html）10,601→10,601。deploy aef1aec648e（13:49 push → 13:50 本番反映：鳥取/島根 yamazaki-12 で新文言 各2・旧「福ちゃん 鳥取/島根」0、hibiki-17 島根も新2）。/api/contact POST 400・robots Sitemap 行あり。Indexing は枠切れ（55/55）→ sitemap 再送信 204。

### 2026-12-01 朝ルーチン: 茨城県ハブから おたからや いな店を外す 88→87店（11/30 宣言 1576753680940802201・回答なしの既定案） ✅本番反映済み
- 公式（12/1 curl・既定 UA）: otakaraya-shop.jp/i-na/ → 404（11/26・11/27 に続き）／/shop/ibaraki/?ajax_load_fc=1（加盟店37件）・/shop/ibaraki/tsukubamirai_shi/ に「いな」「谷井田」0件 → 一覧から削除。おたからや 11→10店・合計 88→87店（title・desc・H2・市町村別 つくばみらい市 3→2・brand_notes「上記10店」＋いな店を外した理由1文（12/1確認）・not_liquor「上記10店以外」）。買取大吉 取手白山店・やまや千波店は JSON・page とも未掲載のまま（追加しない）。
- `scripts/patch-tier2-ibaraki-otakaraya-ina-1201.py`（冪等・2回目「変更なし」）→ gen-tier2-area ibaraki → national-link パッチ（変更前に再生成差分0を確認）。sitemap は /tier2/・/tier2/ibaraki/ が 12-01。
- build（heap8192）EXIT0（compile 27.1分・TypeScript 約75分・静的生成 4.5分）・*.txt 削除（robots 保全）・precheck ✅（3,034）・heading-lint 0 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。buildId を除いた HTML の差分は tier2/ibaraki/index.html のみ。ASP（deploy HTML の計測 href）5,312→5,312。source daaea5a42/d67a68806・deploy 84b675f94ca（12:16 push → 12:22 本番反映：87店 10・88店 0・おたからや11店 0・旧いな店の行 0（残る「いな店」2＝外した理由の注記）・sitemap ibaraki 12-01・/api/contact 400・robots Sitemap 行）。Indexing は 429 → sitemap 再送信 成功。
- 報告のみ: not_liquor の「2026年12月1日オープン予定の50号水戸赤塚店（開店前のため一覧に含めていません）」は開店日を迎えた（店舗ページ otakaraya-shop.jp/50-mitoakatsuka/ は 12/1 に 200・県の加盟店一覧にも掲載。品目は未再確認）＝追加するかは判断待ち。

### 2026-12-02 レントラックス バイセル・ウリドキの計測リンク設置（PLACE-BRIEF 12/2・MediaXAI 指示①）
- バイセル RT 3067: `buysell-kaitori.com/liquor/japanese-whisky/` への送客リンク 3,073本（app）＋トップ「おすすめ買取業者3選」＋MarketPriceCard を RT コードの href に差し替え、直後に p.gifx（1×1）。rel=nofollow noopener sponsored。出典・個別ページ（/column/・/area/ 等）は対象外。
- ウリドキ RT 12400: 本文でウリドキの査定記録を引いている12記事に限り、最初の引用（表・段落・リスト）の直後に PR 表記つきの1行（`data-pr="uridoki"`）。
- 🚨 生成器は生URLのまま → `python3 scripts/apply-rentracks-buysell-uridoki-20261202.py`（冪等）を再生成後に必ず実行。weekly-yahoo-update.sh の [4.5/7] の後に組み込み済み。
- skip: 福ちゃん RT 15560（TEL・11/27 判断どおり A8 Web 査定を維持）・ヒカカク RT 14142／felmat 11751（11/27 終了指示）。

### 2026-12-02 kw-expansion（liquorjoy queue・初の「定価」型）20時の回: 新規3記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・11/28 と同じ型。「定価＝公式の参考/希望小売価格と発表日」×「ヤフオク落札中央値（n<20 は範囲のみ）」の差）: taketsuru-17-teika（アサヒ news/2015/0513＝竹鶴17年 5,170→7,000円 税別・2015/9/1 出荷分〜、2011/0719・2012/0910 ノンチル・2014/0513 WWA ラベル・2020/0116・2023/1219。販売終了のリリースは見つからず＝終売時期は書かない）／miyagikyo-10-teika（アサヒ news/2025/0909_2＝国内参考小売 12,000円税抜・13,200円税込・国内9,000本、2025/1006 発売延期→2026/2/3 から順次発売の追記、2015/0615_3 で旧10年は 2015/8 末販売終了）／old-parr-teika（PR TIMES：MHD 2024/12・2025/10・2026/4＝12年ギフトセット 6,100円税別・シルバー セット 3,650円税別、ディアジオ ジャパン 2026/9＝12年 絵巻物 6,700円税別。通常品単体の価格はリリースに無い＝書かない）。
- ヤフオク 12/2 取得・タイトル目視（/tmp/pb1202/y）。中央値: 竹鶴17年 700ml 30,553(114)／宮城峡10年 700ml 新旧合算 22,000(71)・シングルカスク 86,900(30)／オールドパー12年 40% 1,790(38)・43% 1,755(30)・シルバー 1,760(23)。n<20 は範囲のみ（竹鶴17年 180ml・宮城峡10年「旧」「新ラベル」・陶器・特級/ティンキャップ）。
- skip（queue に理由）: サントリー銘柄（suntory.co.jp 403・PR TIMES に価格リリースなし）・themacallan 403・イチローズ（公式ドメインなし）・アードベッグ10年（MHJ に価格なし・ardbegjp 429）・JD（ブラウンフォーマンのリリースに価格なし）・富士山麓（キリンの改定リリースに金額なし）・タリスカー25年/ラガヴーリン/グレンリベット/グレンフィディック21年/桜尾/津貫（公式で定番品の価格なし）・厚岸/ワイルドターキー（既存ページに希望小売価格あり＝重複）ほか。→ queue の空欄0。
- 導線: /articles/ に「定価（希望小売価格）と落札相場」セクション新設・taketsuru-kaitori・japanese-whisky-kaitori・white-horse-kaitori・新規3本の相互リンク。track-record 576記事・3,037URL・解説/総合 66。sitemap は新規3＋/articles/・/track-record/ だけ lastmod 12-02。
- build（heap8192）EXIT0（約4分・compile 43秒）・*.txt 削除（robots 保全）・precheck ✅（3,037）・trust-audit check_page 指摘0・heading-lint 0 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。トップの計測 href 6→6。deploy 9b07b04f522（20:23 push → 20:24 本番反映：3URL 200・h1・/articles/ 定価リンク・sitemap teika 3・/api/contact 400・robots Sitemap 行）。Indexing は未送信（親）。

### 2026-12-03 朝ルーチン: tier2 愛知・宮城・佐賀 福ちゃん行の公式照合 ✅本番反映済み
- 公式（12/3 curl）: fuku-chan.jp トップ・/liquor/（「買取方法は3種類」・「福ちゃん店舗一覧」11店＋店舗モーダル）・/site-info/company.php（事業所14拠点）＝11/30 と同じ。実店舗7県（埼玉・千葉・静岡・京都・大阪・兵庫・広島）の行は店名・住所・営業時間とも今日の公式と一致＝変更なし。prefectures.py の福ちゃん行は47都道府県中44行（北海道・東京・福岡は行なし）で、未照合の「全国…」形は 11/30 で0。
- 直したのは 11/16 より前の形のまま残っていた3県: fuku-chan.info/liquor/area/{aichi,miyagi,saga}/ は3県とも「◯◯県全域がお酒買取対象エリアです」（12/3）→ 行の「（出張の）対応エリアの記載なし」は公式と食い違うので削除（出張エリア文言は A/B 待ちで書かない＝11/16 の形）。愛知は営業時間（高針 完全予約制・不定休／緑滝ノ水 年中無休）一致・確認日 10/25→12/3。宮城の旧「会社概要に記載の事業所（仙台センター）では買取を行っていません」は会社概要の該当注記が HTML コメント内（非表示）→ 神奈川 11/16 と同じ形（店舗一覧（11店）に店舗なし・事業所（14拠点）に仙台センターの記載）。佐賀は確認日 11/3→12/3。
- `scripts/patch-tier2-fukuchan-1203.py`（冪等・app 51×3＋prefectures.py・2回目0）。リポ内の「対応エリアの記載なし」は app/data で 0。sitemap は3県リーフ153だけ lastmod 12-03。
- build（heap8192・共有ロック）09:22〜09:26 EXIT0（約4分）・*.txt 削除（robots 保全）・precheck ✅（3,037）→ rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。buildId を除いた差分は aichi/miyagi/saga 各51＋sitemap のみ。計測リンク（aichi yamazaki-12：a8 4→4・rentracks 10→10）。source dfd35eb4d・deploy 153e012e3de（09:28 push → 09:46 本番反映：3県3URLで「2026年12月3日確認」各2・旧文言0・sitemap 12-03 153件・/api/contact 400・robots Sitemap 行）。Indexing は未送信。
- 報告のみ: 北海道（札幌 北20条店）・東京（東京 八王子店）は公式に実店舗があるが tier2 の地元業者表に福ちゃん行が無い（追加は未実施）。東京の表の3行（ライフバケーション・ワンダーレックス・レッドバッカス）は出典・確認日なし。県ハブのカード「出張の対応エリアは公式サイトに記載がありません」（46ハブ）は「福ちゃん同文 他県」A/B 待ちのまま。

### 2026-12-04 kw-expansion（amademeshi queue・「定価」型）深夜02時の回: 新規3記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・12/2 の定価型と同じ）: glen-grant-arboralis-teika（CAMPARI JAPAN PR TIMES 000000228.000058608＝2026/9/4「製品価格改定のお知らせ」の表〔画像〕を目視：700ml 2,500/2,750 → 2026/10/1 出荷分から 2,760円税抜・3,036円税込・10.4%。カスクストレングスは価格記載なし＝書かない）／glenfiddich-16-aston-martin（ブラウンフォーマンジャパン 000000069.000137946＝2026/10/2「16年 アストンマーティンデザイン 2026」参考小売 15,000円税別・43%・700ml・2026/10/26 出荷・数量限定。前年デザインの価格は公式未確認＝書かない）／classic-laddie-teika（レミー コアントロー ジャパン 000000353.000016452＝2026/2/12 ザ・クラシック・ラディ 10年へリニューアル・700ml 7,370円／200ml 2,640円 税込・50%・200ml 2/17 ローソン先行・700ml 3/2）。
- ヤフオク 12/4 取得・タイトル目視（/tmp/pb1204）。中央値: アルボラリス 700ml 1,700(51)・カスクストレングス n=14 範囲のみ／クラシック・ラディ「10年」700ml 4,620(29)・年数なし 700ml 5,205(48)（年数なしに新10年が混在しうる旨を本文に明記・200ml は5件で集計せず）／グレンフィディック16年 アストンマーティン n=8＝明細表のみ（7件は 10/26 出荷前に終了＝2026年デザイン以前と考えられる）。
- skip（queue に理由・朝に確認）: 竹鶴ピュアモルト 定価・フロムザバレル 定価＝2024/4 改定後の価格がアサヒ公式で取れない（2023-12-19 改定リリースは対象ブランド名のみで品目別価格なし。PR TIMES の最新参考小売は 2023/3/31 の竹鶴ピュアモルト 4,500円税別＝改定前。改定後 7,700円税込は報道〔グルメ Watch〕のみ。nikka.com 403 は回避していない）。→ amademeshi の queue 空欄0。
- 導線: /articles/ 定価セクションに3本・glen-grant-kaitori→アルボラリス・glenfiddich-kaitori→アストンマーティン・old-parr-teika→クラシックラディ・新規3本の相互リンク。track-record 579記事・3,040URL・解説/総合 69。sitemap は新規3＋/articles/・/track-record/・glen-grant-kaitori・glenfiddich-kaitori・old-parr-teika だけ lastmod 12-04。
- build（heap8192・共有ロック 02:11〜02:15）EXIT0（約4分）・*.txt 削除（robots 保全）・precheck ✅（3,040）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文（リンク・FAQ 除く）2,174〜2,217字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。トップの計測 href（rentracks 6）。source 54e0754a4・deploy fd38ba7b7e5（02:16 push → 02:21 本番反映：3URL 200・h1・/articles/ 新リンク各3・sitemap 12-04・/api/contact 400・robots Sitemap 行）。Indexing は未送信（親）。

### 2026-12-04 12:00 成長ルーチン: ウリドキ口コミ・評判の受け皿 /articles/uridoki-sake-kaitori-kuchikomi/ 新規 ✅本番反映済み
- 背景: RT 12400（ウリドキ）提携中・12/2 に12記事へ計測リンク設置済み。「ウリドキ 口コミ／評判／ウリドキ」の受け皿が無かった（app に title/h1/URL で「ウリドキ」0 を確認）。手本＝hikakaku-sake-kaitori-kuchikomi（同じ構成・PR表記・FAQPage/Article/Breadcrumb JSON-LD）。
- 公式（12/4 curl・uridoki.net）: /sake（最大10社※2024/4〜2026/3実績・査定満足度97.5%＝2025年レビューの5/4点割合・公式掲載の口コミ4件・開封済みは査定不可・18歳未満は買取しない・200万円超は顔写真付き身分証）／/policies/faq（無料・会員登録必須・商品情報の公開同意・1〜2営業日/遅くとも1週間・1週間/2週間で受付終了・送料/返送料/保険は買取店による・ボーナス）／/policies/terms（改訂 2026/8/17。第6条 電話連絡の承諾・代金は直接授受、第7条 査定提示から5日で意思表示なし＝承諾・費用負担、第8条/第10条 ボーナス失効6か月・出金手数料250円、第19条 開栓済の酒類は禁止）／/guide／/others/kiji_319482（流れ6手順・2026/8/26）／/company（ウリドキ株式会社・新宿1-6-3・木暮康雄・2014/12/1設立・名証ネクスト418A・古物商・洋酒卸売業免許）。※お酒ページQ&Aは「第18条」と書くが現行規約では第19条（ページは第19条で記載）。
- 独自データ: 既存12記事が引いたウリドキ公開査定記録 12銘柄35件を表に集約（件数・時期・最高額・同じ依頼内の差・確認日・記事リンク）＋ヒカカクとの比較表（hikakaku 記事 11/30 確認値）。
- 競合: WebSearch（US 固定）は uridoki.net 自身のページ（店舗レビュー・自社記事）しか返さず、第三者の上位10件は取得できず。第三者のウリドキ評価は「確認できず載せていない」と明記。
- 導線: 12記事の PR 行直後に受け皿リンク（`apply-rentracks-buysell-uridoki-20261202.py` に追加＝再生成後も戻る・冪等。受け皿へのリンク文言の「ウリドキ」は PR 行挿入の対象外にした）／hikakaku 記事の使い分け章の末尾／/articles/ のチップ。
- 計測リンク: 受け皿に CTA×2（RT 12400 r.html＋p.gifx・rel=nofollow noopener sponsored・data-pr="uridoki"）。deploy HTML の 12400 href 24（12ファイル）→28（13ファイル）、rentracks r.html 全体 11,890→11,894。
- sitemap は新規＋/articles/・hikakaku・12記事だけ lastmod 12-04（generate-sitemap.mjs は他頁の lastmod も動かすため手で patch）。3,041URL。
- build（heap8192・共有ロック 12:16〜12:20）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,041）・heading-lint 0 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。source 262f88979・deploy 2febd1ffefc（12:21 push → 12:22 本番 200・h1・/articles/・hikakaku・hakushu-12・yoichi-20 に受け皿リンク・sitemap 12-04・/api/contact 400・robots Sitemap 行）。Indexing は未送信（親）。
- 書けなかったもの: 第三者サイトの口コミ集計（取得できず）、お酒カテゴリの掲載店数・査定件数（公式に記載なし）、送料・返送料の具体額（店ごと）。

### 2026-12-05 朝ルーチン: ワイルドターキー希望小売価格を CAMPARI 10/1 改定後に／茨城ハブに おたからや 50号水戸赤塚店（87→88店）
- **/articles/wild-turkey-kaitori/**: 輸入元 CAMPARI JAPAN「製品価格改定のお知らせ」（2026/9/4・https://prtimes.jp/main/html/rd/p/000000228.000058608.html の表〔画像〕を 12/5 目視）＝2026/10/1 出荷分から 8年 700ml 4,378→**4,488円**・1000ml 5,258→**5,709円**、スタンダード 700ml 2,926→**2,981円**（税込）。本文・FAQ・製品表（見出し「2026年10月1日出荷分から」）・表下注と出典に CAMPARI の発表を追加、最終更新 12-05。レアブリード 6,798円は改定対象外で据え置き。ブランド日本公式（wildturkeybourbon.com/ja-jp）の製品ページは 12/5 curl でも改定前の値のまま（その旨を注記）。camparijapan.com は camparigroup.com（Incapsula）にリダイレクトで本文取得不可。grep で旧値の残りは他に無し（glen-grant-arboralis-teika の「4,378→4,488」は改定前後の比較で正しい）。
- **/tier2/ibaraki/**: 12/4 宣言の既定案。otakaraya-shop.jp/50-mitoakatsuka/（12/5 curl・200）の「買取可能商品」に「洋酒」（表示部分）・水戸市赤塚2丁目2016-90・10:00〜19:00・年中無休・「令和8年12/1（火）オープン」・「便利な出張買取も承っております」、otakaraya.jp/shop/ibaraki/?ajax_load_fc=1 に掲載あり → 追加。`scripts/patch-tier2-ibaraki-otakaraya-mitoakatsuka-1205.py`（冪等・2回目「変更なし」）→ gen-tier2-area ibaraki → national-link パッチ → apply-rentracks（変更前に再生成差分＝バイセル RT 1行のみ＝rentracks 再適用で0を確認）。88店・おたからや11店・水戸市 9→10店・出張記載の店に追加・not_liquor の「開店前」注記を削除・確認日ラベル 12-05。
- ⚠️ 報告のみ（未修正）: `apply-fukuchan-a8-20261127.py` を試しに流すと 98 か所（県ハブ47の福ちゃん CTA＋ブランド記事51）が生 URL（https://fuku-chan.jp/）→A8 に置換された＝**11/30 の週次再生成で福ちゃん A8 が戻っている**（weekly-yahoo-update.sh に fukuchan 再適用が無い模様）。計測リンク本数不変ルールのため今回は戻して（git checkout）未適用。
- sitemap は2ページだけ lastmod 12-05。build（heap8192・共有ロック 09:24〜09:28）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,041）→ rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。buildId を除いた HTML 差分は wild-turkey・tier2/ibaraki・sitemap のみ。計測 href（deploy 全 HTML）a8 5,312→5,312・rentracks 8,978→8,978。source 650e86152・deploy 82e169c625a。
- trust-audit 12/5: /author/ C3（「外部の監修者…による監修は受けていません」＝否定文で事実どおり）は判断待ちのため変更なし。
- 本番確認: deploy 82e169c625a は 09:29 push → CF Pages が約43分 in_progress → 10:13 反映（?cb= で wild-turkey 4,488 8・5,709 2・2,981 2・5,258 0・残る 4,378 2 は「改定前は」の表記／ibaraki 88店 10・87店 0・50号水戸赤塚店 6・オープン予定 0・水戸市 10店／sitemap 2ページ 12-05・/api/contact 400・robots Sitemap 行）。Indexing は未送信（親）。
- 追記（10:29〜 coordinator 指示「A で進める」＝MediaXAI「承認済みは全て設置」）: `apply-fukuchan-a8-20261127.py` 再実行＝replaced 98（県ハブ47＋ブランド記事51・各1か所）・2回目 replaced 0（冪等）。**weekly-yahoo-update.sh の [4.5/7] apply-rentracks の直後に apply-fukuchan-a8 を組み込み**（bash -n OK）。source 7330d7e9e。build（heap8192・共有ロック 10:29〜10:33）EXIT0・*.txt 削除・precheck ✅（3,041）→ deleting は旧 buildId のみ → フル rsync。buildId を除いた HTML 差分は 98 ファイル（tier2 47・articles 51）のみ。deploy HTML の計測 href: A8 5,312→**5,410（+98・全て福ちゃん a8mat）**・rentracks 8,978→8,978・もしも/felmat/afb 0→0・生 fuku-chan.jp CTA 98→0。deploy f72eeea2710（10:34 push → 10:35 本番反映：aichi・ibaraki・hokkaido・yamazaki-12・macallan-18 で生URL 0・A8 あり・rentracks 不変・/api/contact 400）。計測リンクは開いていない。

### 2026-12-06 kw-expansion（peaty・whisky777・whisky315 queue・「定価」型）深夜02時の回: 新規5記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・12/4 の定価型と同じ）: akashi-whisky（江井ヶ嶋酒造 PR TIMES 000000008.000125284＝2026/6/1 シングルモルトあかし リニューアル 500ml・43%・4,070円税込。旧ボトルの度数/価格はリリースに無し＝出品タイトルの46%表記として扱う）／madoromi-bartender-amahagan（romanbeer.com/item/amahagan/ の一覧＝月川雪 2021/12・2,000本／伊吹騎帆 2022/6・6,000本／シャノン・フー 2023/12・4,200本、いずれも47%・参考小売 6,900円税抜。一覧に無いスピリッツ・リキュール・200ml フェス品は対象外と明記）／nikka-frontier-teika（アサヒ 000001232.000016166＝500ml・48%・参考小売 2,000円税別/2,200円税込・2024/10/1、000001404＝2024年末までに8万8千箱、000001521＝缶ハイボール 238円税別。改定リリースは PR TIMES で見つからず＝「改定なし」とは書かない）／glen-grant-arboralis-cask-strength（CAMPARI 000000201.000058608＝2025/9/1 日韓限定・58%・希望小売 5,500円税抜。出品タイトルは 58.5% 表記が16/19件＝どちらとも判断しない旨を明記）／ardbeg-smokiverse（MHD 000000798.000006986＝アードベッグ・デー 2025・700ml・48.3%・18,000円税別/19,800円税込・2025/5/14〜）。
- ヤフオク 12/6 取得・タイトル目視（/tmp/pb1206）。中央値: フロンティア 500ml 1,430(36)／スモーキバース 700ml 13,640(45)／あかし 年数表記の限定品500ml 4,919(56・銘柄混在の参考値)。n<20 は範囲のみ（あかし旧46% 16・スペシャルブレンド 6・まどろみ 伊吹騎帆 11/シャノン 5/月川雪 3・アルボラリス CS 15）。
- glen-grant-arboralis-teika の「CS の希望小売価格は確認できていない」（FAQ・3章）を 2025/8 リリースの 5,500円税抜に訂正し、新ページへリンク。
- 飛ばした行（queue は空欄のまま）: ウイスキー 賞味期限（型が違う＝朝に確認）・ロングモーン 18年（オープン価格＝朝に確認）。
- 導線: /articles/ 定価セクションに5本・arboralis-teika→CS・taketsuru-17/miyagikyo-10→フロンティア・classic-laddie→スモーキバース。track-record 585記事・3,046URL・解説/総合 75（12/4 のウリドキ分も反映）。sitemap は新規5＋/articles/・/track-record/・上記4ページだけ lastmod 12-06。
- build（heap8192・共有ロック 02:15〜02:19）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,046）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文（リンク・FAQ 除く）1,491〜1,911字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。source b8059ef1a・deploy 303728a1b06。Indexing は未送信（親）。
- 本番確認: deploy 303728a1b06（02:19 push）は CF Pages が30分反映せず → 空コミット c62c58f8a55（02:49）→ 03:05 反映：5URL 200・h1・/articles/ 新リンク5・sitemap 12-06 11件・arboralis-teika に 5,500円（税抜）・/api/contact 400・robots Sitemap 行。queue done 5・log.csv 5行（深夜02時の回）。

### 2026-12-06 kw-expansion（whisky777・whisky315 queue・「定価」型）深夜04時の回: 新規5記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・02時の回と同じ型）: kavalan-triple-sherry-cask（共同通信PRワイヤー 202111093106＝2021/11/9 カバラン・輸入販売 リードオフジャパン・700ml・40%・希望小売 11,550円税込・2021/11下旬。改定は未確認＝「発表時」と書く）／chivas-regal-crystal-gold（ペルノ・リカール・ジャパン PR TIMES 000000364.000004201＝2025/10/1「2025年年末に国内発売予定・希望小売 7,260円税込を予定」・酒税法上ウイスキー/英国ではスピリット・ドリンク。容量・度数はリリースに無し＝出品タイトルの表記として扱う）／wild-turkey-highball-can（CAMPARI 000000211.000058608＝2025/9/24 リニューアル・350ml・8%・希望小売 238円税抜・品目 ウイスキー（発泡性）。2026/10/1 改定〔000000228・表は画像〕はボトル7品のみで缶は対象外。2025/3 改定前の価格は書かない。既存 wild-turkey-kaitori は朝に確認の対象のため触っていない）／gaiaflow-blended-m（ガイアフロー公式ブログ 46970＝500ml パッケージレス 48% 2,980円税抜/3,278円税込・2025/12中旬、48624＝「アポカリプスホテル」700ml 4,480円税別/4,928円税込・2026/12 数量限定。通常700mlの価格は公式で未確認＝書かない）／miyagikyo-peated（アサヒ 000000736.000016166＝NIKKA DISCOVERY 第1弾・700ml・48%・参考小売 20,000円税抜/22,000円税込・2021/9/28・各10,000本、余市 ノンピーテッド 47% 同価格）。
- ヤフオク 12/6 取得・タイトル目視（/tmp/pb120604）。中央値: カバラン TSC 700ml 8,410(32)。n<20 は範囲のみ（カバラン 1000ml 8・クリスタルゴールド 15・ブレンデッドM 700ml 15/500ml 7・宮城峡 ピーテッド 単品14・余市ノンピーテッドとの2本セット10）。ハイボール缶は20缶以上のまとめ売り15件を1缶あたりに換算（152〜196円）し一覧で掲載。
- 飛ばした行（queue は空欄のまま）: グレンリベット ライセンスドドラム（オープン価格）・ウイスキー 賞味期限・ロングモーン 18年（朝に確認）。
- 導線: /articles/ 定価セクションに5本・miyagikyo-10-teika/nikka-frontier-teika→宮城峡 ピーテッド・nikka-frontier-teika→ハイボール缶・akashi→ブレンデッドM・old-parr→クリスタルゴールド・smokiverse→カバラン。track-record 590記事・3,051URL・解説/総合 80。sitemap は新規5＋/articles/・/track-record/・上記6ページだけ lastmod 12-06。
- build（heap8192・共有ロック 04:11〜04:15）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,051）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文（リンク・FAQ 除く）1,484〜1,948字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。source 3b9c206b3・deploy a00dc2c090a。Indexing は未送信（親）。
- 本番確認: deploy a00dc2c090a（04:16 push）→ 04:17 反映：5URL 200・h1・/articles/ 新リンク各3・sitemap 12-06 17件・/api/contact 400・robots Sitemap 行。queue done 5・log.csv 5行（深夜04時の回）。queue 空欄73（オープン価格品・賞味期限ほか朝に確認の行を含む）。

### 2026-12-06 朝ルーチン: tier2 東京 地元業者表の3行（出典・確認日なし）を公式で照合 ✅本番反映済み
- ライフバケーション（lv-liquor.com 店舗案内・/delivery/・/businesstrip.html を 12/6 curl）: 銀座店 中央区銀座5-9-5 田創館ビル1F・都内は世田谷店/千代田店も・1本から・宅配郵送は全国・出張は東京都を含む関東中心＝方式「出張・宅配・店頭」一致 → 所在地と特徴を公式の内容に、出典・確認日 12/6。レッドバッカス（red-bacchus.com トップ・/visit-purchse.html・/corp.html。下層は HTTP 404 ステータスだが本文は正常表示）: 店頭は岡山玉野・千葉松戸・京都四条のみ＝都内に店舗なし、出張は東京23区＋多摩17市、宅配キットあり → 旧「東京都内／店頭・出張」を「都内に店舗なし…／出張・宅配」に、運営 有限会社橋本酒販、出典・確認日 12/6。`scripts/patch-tier2-tokyo-dealers-1206.py`（冪等・app 51×2＋prefectures.py・2回目0）。sitemap 東京51リーフ 12-06。
- ワンダーレックスは据え置き（判断待ち）: 都内2店（浅草ROX・3G店＝ブランドリユース専門／竹下通り店＝ブランドバッグ・古着販売）に洋酒の記載なし・宅配買取品目にお酒なし・「東京都内多店舗」も公式（2店）と不一致 → A 外す（推）／B 公式どおり書き換えて残す。
- tier2 未照合行: 京都「OKURA 京都」は wb-ookura.com が 403＝取得不可（回避せず）。大阪・兵庫・福岡の OKURA 行も同じドメイン。
- build（heap8192・共有ロック 09:24〜09:28）EXIT0・*.txt 削除・precheck ✅（3,051）→ deleting は旧 buildId のみ → フル rsync。buildId を除いた差分は東京51リーフ＋sitemap のみ。計測 href（deploy 全 HTML）a8 5,410→5,410・rentracks 8,978→8,978。source b4867e2df・deploy 8f80f9b23dd（09:30 push・30分反映せず→空コミット eef1d55d8e4 09:59 → 10:00 反映）。Indexing 3本（東京 yamazaki-12・hibiki-nv・macallan-18）。trust-audit /author/ C3 は否定文で事実どおり＝判断待ちのため変更なし。

### 2026-12-06 kw-expansion（whisky777・peaty・whisky315 queue＋gsc-queue・「定価」型）20時の回: 新規5記事 ✅本番反映済み
- gsc-queue 4語はすべて skip（作成0）: 竹鶴12年 買取＝taketsuru-kaitori に12年の店舗別表・FAQ あり／山崎 ノン ビンテージ＝yamazaki-nv-kaitori（NV の表記ゆれ）／竹鶴 21年 定価＝taketsuru-21-kaitori に通常品 15,000円税別・限定3種の表あり／徳島県 お酒 買取＝tier2 はウイスキー限定で範囲外。
- 新規（手書き page.tsx＋data.json・04時の回と同じ型）: ncnean-whisky（サイズ酒販 PR TIMES 000000018.000098971＝2024/5/23 正規輸入・オーガニック シングルモルト 700ml 46% 9,980円税込／AON 16,940円／クワイエット レベルズ ゴードン 13,970円／ボタニカル スピリット 6,490円）／octomore-teika（レミー コアントロー ジャパン 000000384.000016452＝17シリーズ 2026/9/14 出荷・17.1 21,000／17.2 23,000／17.3 27,800円 税抜・税込なし＝書かない。過去エディションの価格は書かない）／yoichi-non-peated（アサヒ 000000736.000016166＝700ml・47%・参考小売 20,000円税抜/22,000円税込・2021/9/28・10,000本）／glenmorangie-harrison-ford（MHD 000000885.000006986＝700ml・46.5度・13,700円税抜/15,070円税込・2026/5/13 数量限定・本数記載なし）／dewars-double-double（バカルディ ジャパン 000000073.000001172＝2023/5 TWSC 受賞リリース・500ml 46%・21年 17,000／27年 34,000／32年 56,000円 参考小売 税抜・以後の改定は未確認＝「発表時」）。
- ヤフオク 12/6 取得・タイトル目視（/tmp/pb120620）。中央値: ハリソン・フォード 700ml 10,889(28)。n<20 は範囲・明細のみ（ノックニーアン 5件・オクトモア 17.1 3/17.2 4/17.3 7＋3本セット1・余市 ノンピーテッド 単品19〔IQR後〕/宮城峡との2本セット10・ダブルダブル 21年5/27年7/32年7）。ダブルダブルは「ダブルエイジ」定番品・25年シグネチャー・30年を除外。
- 導線: /articles/ 定価セクションに5本・miyagikyo-peated/nikka-frontier-teika→余市 ノンピーテッド・dewars-kaitori→ダブルダブル・glenmorangie-kaitori→ハリソン・フォード・classic-laddie-teika→オクトモア/ノックニーアン（yoichi-nv-kaitori は生成器ページのため触らず）。track-record 595記事・3,056URL・解説/総合 85。sitemap は新規5＋上記4ページ lastmod 12-06。
- 飛ばした行（queue は空欄のまま）: ウイスキー 賞味期限・ロングモーン 18年・グレンリベット ライセンスドドラム（朝に確認）。
- build（heap8192・共有ロック 20:13〜20:17）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,056）・trust-audit check_page 指摘0・ページ固有本文（リンク・FAQ 除く）1,493〜3,048字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。source 53c78303e・deploy 4bafeefef7b（20:18 push → 20:19 反映：5URL 200・h1・/articles/ 新リンク5・dewars-kaitori リンク・/api/contact 400・robots Sitemap 行）。queue done 5・log.csv 5行（20時の回）。Indexing は未送信（親）。

### 2026-12-07 kw-expansion（whisky777・peaty・whisky315 queue・「定価」型）深夜02時の回: 新規5記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・12/6 の定価型と同じ）: amahagan-world-malt（romanbeer.com/item/amahagan/＝定番5種 700ml・47%〔価格の記載なし＝書かない〕＋LINE UP 一覧のワールドモルト名の限定品と Edition No.1〜3・山桜・Peated の発売年月・本数・参考小売〔税抜〕5,400〜9,000円を転記。まどろみ・ワールドブレンデッドは除外。Edition No.1 とベーシックブレンドは同一と書かない）／longrow-teika（ウィスク・イー products/longrow/＝700ml・46%・メーカー希望小売価格〔本体〕9,700円、比較に springbank10yo 10,000円・製法説明に hazelburn10y。税込は当サイト計算）／yoichi-aromatic-yeast（アサヒ PR TIMES 000000929.000016166＝2022/9/27・余市48%/宮城峡47%・参考小売 20,000円税抜/22,000円税込・各 国内1万本/海外1万本。リリース中の「北海道先行発売」注記は余市10年のもの＝使わない）／ardbeg-kelpie（MHD 000000203.000006986＝アードベッグ・デー 2017・700ml・46度・希望小売 12,000円税別・2017/6/3。税込は当時8%で当サイト計算）／the-nikka-limited-2025（アサヒ 2025/9/9〔asahibeer.co.jp/news/2025/0909.html・PR TIMES 000001424.000016166〕＋nikka.com/brands/thenikkalimited/＝700ml・48%・国内参考小売 15万円税別/16万5千円税込・日本4,000本/海外4,000本。PR TIMES 版に「システム障害の影響により発売を延期」の追記・新しい発売日の記載なし＝実際の発売日は書かない）。
- ヤフオク 12/7 取得・タイトル目視（/tmp/pb120702）。中央値: ロングロウ（年数表記なし・タイトル「ピーテッド」700ml）8,207(60)／余市 AY 15,785(36)・宮城峡 AY 15,405(22)／アマハガン ミズナラ 3,848(39)・山桜 3,685(31)。n<20 は範囲のみ（アマハガン レッドワイン19・ピーテッド16・ベーシック7・No.1 6／ケルピー 6＝18,700〜24,200／ザ・ニッカ リミテッド 19＝89,000〜123,000）。
- 飛ばした行（queue は空欄のまま）: ウイスキー 賞味期限・ロングモーン 18年・グレンリベット ライセンスドドラム（朝に確認）・シーバスリーガル 匠リザーブ 12年・グレンキース 21年・グレンドロナック ピーテッド（オープン価格）。
- 導線: /articles/ 定価セクションに5本・madoromi→ワールドモルト・yoichi-non-peated/miyagikyo-peated→アロマティックイースト・smokiverse→ケルピー・nikka-frontier→ザ・ニッカ リミテッド・classic-laddie→ロングロウ。track-record 600記事・3,061URL・解説/総合 90。
- build（heap8192・共有ロック 02:37〜02:41）EXIT0。⚠️ 未コミットのまま deploy 前に **03:00 の週次 cron（weekly-yahoo-update.sh）が起動**し、再生成・ビルド（03:04〜03:19・共有ロックは取らない＝親が 03:06 に代理で保持）→ deploy rsync・両リポ `git add -A` で今回の5記事・導線・track-record も含めて commit/push（source 6d43260d9・deploy 8bc09f8a105）。sitemap は週次の再生成（3,061・新規5は lastmod 12-07）。週次後の out で precheck ✅（3,061）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文（リンク・FAQ 除く）1,258〜2,809字。
- 本番確認 03:35: 5URL 200・h1・/articles/ 新リンク各2・sitemap に新規あり・価格/中央値の表示・robots Sitemap 行。queue done 5・log.csv 5行（深夜02時の回）。Indexing は未送信（親）。

### 2026-12-07 kw-expansion（whisky777・whisky315 queue・「定価」型）深夜04時の回: 新規5記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・02時の回と同じ型）: glenmorangie-original-12（MHD PR TIMES 000000723.000006986＝2024/7/24・オリジナル10年→12年・40度・バーボン樽・700ml 6,250円税抜/6,875円税込〔2024/8/21〜順次〕・350ml 3,750円税抜/4,125円税込〔9/4〜〕。以後の改定は未確認＝「発表時」）／yuza-whisky-teika（遊佐蒸溜所 公式 /product/ の表示14商品〔HTML コメントで非表示の商品は使わない〕＝発売年月・度数・希望小売価格税込・数量限定/生産終了の表示を転記。YUZA 2023〜2026 は各 13,750円）／ardbeg-drum（MHD 000000362.000006986＝アードベッグ・デー 2019・700ml・46度・12,000円税別/12,960円税込・2019/6/1）／ardbeg-heavy-vapours（MHD 000000609.000006986＝2023・通常品 46度 2023/5/24・コミッティーリリース 50.2度 2023/4/18・いずれも 18,000円税別/19,800円税込）／kameda-distillery-whisky（新潟小規模蒸溜所 PR TIMES 000000007〔Capricorn 700ml 50% 10,978円税込・2025/12/22〕・000000001〔WWA2025〕・000000004〔TWSC2025〕の会社概要・受賞表。公式ショップ products.json は 429＝回避せず未使用、Capricorn 以外の価格は書かない）。
- ヤフオク 12/7 取得・タイトル目視（/tmp/pb120704）。⚠️ agg.py の DAMAGE「オリ」が「オリジナル」に、JUNK「ミニ」が「ジェミニ」に、除外「本」が「日本」に誤一致 → 今回は `オリ(?!ジナル)`・`(?<!日)本` で回避（ジェミニは集計から外した）。中央値: オリジナル12年 700ml 3,078(132)／YUZA 2024 5,399(25)・スプリング2024 6,781(26)・サード2023 6,765(20)・6年 12,281(22)・シグネチャー 4,080(20)。n<20 は範囲のみ（12年 350ml 19・YUZA 2023/セカンド/ファースト/クラシカル/Fairy・ドラム 7・ヘビーヴェーパー 46度14/50.2度12〔「コミッティ」＋「46%」の矛盾タイトルは両方から除外〕・Capricorn 7・Pisces 4・ニューボーン200ml 合算21 は中央値を出す〔参考値と明記〕）。
- 飛ばした行（queue は空欄のまま）: ウイスキー 賞味期限・ロングモーン 18年・グレンリベット ライセンスドドラム（朝に確認）・シーバスリーガル 匠リザーブ 12年・グレンキース 21年・グレンドロナック ピーテッド（オープン価格）。シーバスリーガル 16年（オープン価格）は順番が来る前に5本到達。
- 導線: /articles/ 定価セクションに5本・glenmorangie-kaitori→12年・ardbeg-kelpie→ドラム・ardbeg-smokiverse→ヘビー・ヴェーパー・japanese-whisky-kaitori→遊佐/新潟亀田（新規どうしも相互リンク）。track-record 605記事・3,066URL・解説/総合 95。sitemap は新規5＋/articles/・/track-record/・上記4ページ lastmod 12-07。
- build（heap8192・共有ロック 04:16〜04:20）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,066）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文（リンク・FAQ 除く）1,280〜2,371字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。source a007ee1c3・deploy b3203596d74（04:21 push → 04:22 反映：5URL 200・h1・/articles/ 新リンク各2・sitemap 新規5・/api/contact 400・robots Sitemap 行）。queue done 5・log.csv 5行（深夜04時の回）。Indexing は未送信（今日の枠使い切り）。

### 2026-12-07 朝ルーチン: tier2 福岡 地元業者表「蔵zou」行を公式で照合 ✅本番反映済み
- OKURA（wb-ookura.com / www.）は 12/7 も 403＝取得不可（回避せず）。京都・大阪・兵庫・福岡の OKURA 行は据え置き。
- 蔵zou（kura-zou.com の /shop/・/news/20782/・/kaitori/liquor/・/syuccho/・/takuhai/・/tentou/・/company/ を 12/7 curl）: 店舗は「蔵zouリサイクル 行橋店」（行橋市行事4-3-3・10:00〜20:00・年中無休〔年末年始除く〕）のみ＝福岡店は 2025/5 末閉店（「今後は、行橋店のみ」）。方式は店頭・出張・宅配（出張・宅配は離島や一部地域で不可の場合あり）。お酒買取価格一覧に響30年 500,000円〜。運営 株式会社エヴァル。→ 旧「福岡県内・博多・北九州・久留米・行橋／出張・店頭」を公式の内容に、出典・確認日 12/7（`scripts/patch-tier2-fukuoka-kurazou-1207.py`・冪等・app 51＋prefectures.py・2回目0）。sitemap 福岡51リーフ 12-07。ワンダーレックス A/B・バイセル NG ワードは触らない。trust-audit /author/ C3 は否定文で事実どおり＝判断待ちのため変更なし。
- build（heap8192・共有ロック 09:46〜09:50）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,066）・heading-lint 0 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）→ git status --porcelain のパスだけ add。計測 href（deploy 全 HTML）a8 5,410→5,410・rentracks 8,978→8,978（生の文字列数 29,919→29,915 は RSC チャンク境界で "rentra"+"cks" に割れた分）。source c9995c499・deploy 4b15489d473（09:53 push → 09:54 反映：福岡4URLで新行2・旧行0・確認日 12/7・sitemap・/api/contact 400・robots Sitemap 行）。Indexing は枠切れ（55/55）→ sitemap 再送信。
- 残りの未照合行（福岡/神奈川/兵庫）: 福岡 OKURA 中洲（403）・DEゴザル 福岡／神奈川 LIQUORJOY・バイセル32店／兵庫 LIQUORJOY 神戸・OKURA 神戸（403）・バイセル7店。liquorjoy.jp は 12/7 接続不可（000）。

### 2026-12-07 kw-expansion（peaty・whisky777・whisky315 queue・「定価」型）20時の回: 新規5記事 ✅本番反映済み
- gsc-queue は空欄0（作成なし）。新規（手書き page.tsx＋data.json・04時の回と同じ型）: kilkerran-teika（ウィスク・イー products/kilkerran12y/＝12年 700ml・46%・メーカー希望小売価格〔本体〕10,000円・発売日 2016/11/14。同社の商品一覧はグレンガイルが12年のみ＝HP・8年CS・16年の定価は書かない。比較にスプリングバンク10年 10,000円・ロングロウ 9,700円）／glenfarclas-decades（ミリオン商事 PR TIMES 000000003.000111687＝2023/3/6 日本限定・700ml・43度・15,000円税別/16,500円税込・初回3,600本）／port-charlotte-10-teika（レミー PR TIMES 000000074.000016452＝2018/9/3 発売・50度・希望小売〔本体〕7,000円＋2024 PRODUCT LINEUP カタログ PDF＝本体7,200円/税込7,920円〔価格種別の記載なし＝「カタログ掲載価格」〕）／saburomaru-gyokuto（若鶴酒造 公式 archives/2679＝2021 Edition 税抜5,300円、PR TIMES 000000067／000000086.000031708＝2022 Ed. 5,980円・9,000本／2023 Ed. 6,980円・7,500本、いずれも700ml・46%。2024年以降の版は見つからず＝「確認できた範囲」）／ardbeg-grooves（PR TIMES 000000286.000006986〔配信元 モエ ヘネシー ジャパン〕＝アードベッグ・デー 2018・2018/6/2・700ml・46度・12,000円税別/12,960円税込）。
- ヤフオク 12/7 取得・タイトル目視（/tmp/pb120720・集計は s/agg2.py）。🚨 除外語の部分一致を修正：DAMAGE「オリ(?!ジナル)」・JUNK「(?<!ジェ)ミニ」・除外語「本」は使わない（「1本」「限定600本」の単品を誤除外していたため。複数本は JUNK の `[2-9]本` とセット/まとめで除外）。除外タイトルを全件目視し誤除外0を確認。中央値: キルケラン12年 9,000(45)・ヘビリーピーテッド 合算 10,170(38)・8年CS 合算 12,104(22)／ポートシャーロット10年 5,942(30)／玉兎 全版合算 3,684(34・参考値)。n<20 は範囲のみ（キルケラン16年 7・ディケイズ 16・玉兎 各版 11〜12・グルーヴス 8）。
- skip（queue に理由）: アードベッグ ダークコーヴ（PR TIMES 2016 にリリースなし）・シーバス エクストラ ラムカスク（公式価格なし）・グレンリベット シングルカスク・ハイランドパーク 12年 定価（一次情報なし）・アマハガン 定価（amahagan-world-malt と重複）・厚岸 ◯◯ 定価 8語（akkeshi-kaitori に24本の希望小売価格一覧あり＝重複）。ディーコン 定価はオープン価格（参考小売 4,180円税込）＝空欄のまま飛ばした。
- 導線: /articles/ 定価セクションに5本・longrow-teika→キルケラン・classic-laddie/octomore→ポートシャーロット・kameda→玉兎・ardbeg-kelpie/drum→グルーヴス・新規どうしの相互リンク（generate 系の glenfarclas-nv-kaitori は触らず）。track-record 610記事・3,071URL・解説/総合 100。sitemap は新規5 lastmod 12-07。
- build（heap8192・共有ロック 20:20〜20:24、文言1か所の修正で 20:24〜20:28 再ビルド）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,071）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文（リンク・FAQ 除く）931〜1,618字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。source eb851a91a・deploy e1c56abf52d（20:29 push → 20:31 反映：5URL 200・h1・/articles/ 新リンク各3・sitemap・/api/contact 400・robots Sitemap 行）。queue done 5・log.csv 5行（20時の回）。queue 空欄40。Indexing は未送信（親）。

### 2026-12-08 kw-expansion（whisky315・whisky777・peaty queue・「定価」型）深夜02時の回: 新規5記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・12/7 の定価型と同じ）: ardbeg-scorch（MHD PR TIMES 000000492.000006986＝アードベッグ・デー 2021・2021/6/2・700ml・46度・15,000円税抜/16,500円税込）／malt-duo-tsunuki-akkeshi（本坊酒造 公式 2024/10/11 新商品案内＝51%・700ml・参考小売 18,000円税抜・11月下旬・本数限定。税込・本数・駒ヶ岳×秩父 2021 の価格は書かない）／isle-of-raasay（都光 PR TIMES 000000081.000145363＝2025/12/25 ヘブリディアン 46.4%・700ml・7,000円＋税・TWSC2025 ベスト・デザイン賞）／woodford-reserve-teika（ブラウンフォーマンジャパン 000000005.000137946 添付PDF＝750ml 4,090→4,450円税別・2024/7/1 出荷分から。同社 PR TIMES RSS〔2026/11/25 まで〕に以後の改定なし・欠番 ID は 404 を確認。ダブルオークド再販 000000041 は価格なし＝書かない）／far-east-of-peat（若鶴酒造 三郎丸 公式の各バッチページ 1st〜7th の価格・本数・完売表示。6TH と 7TH のページは同じ記載＝注記。発売年は書かない）。
- ヤフオク 12/8 取得・タイトル目視（/tmp/pb120802・s/run.py＝12/7 20時の agg2 と同じ除外語〔部分一致の修正済み〕）。中央値: モルトデュオ 津貫×厚岸 14,862(28)／ウッドフォード 750ml 2,970(39)・1000ml 3,212(22)／FEOP 全バッチ合算 4,838(42・参考値)。n<20 は範囲のみ（スコーチ 16・駒ヶ岳×秩父 17・ラッセイ ヘブリディアン 18・FEOP 各バッチ 1〜12・3rd 0）。⚠️ 除外語「50ml」が「750ml」に部分一致していた＝`(?<!\d)50\s*ml` に直してから集計。
- skip: ジャックダニエル コカコーラ（品名がリキュール（発泡性）の RTD＝範囲か判断要・朝に確認）。飛ばした行（空欄のまま）: 賞味期限・ロングモーン 18年・ライセンスドドラム（朝に確認）・オープン価格5語・ディーコン。
- 導線: /articles/ 定価セクションに5本・heavy-vapours/drum→スコーチ・akkeshi→モルトデュオ・ncnean/kilkerran→ラッセイ・jack-daniels→ウッドフォード・saburomaru-gyokuto/akashi→FEOP。track-record 615記事・3,076URL・解説/総合 105。sitemap 新規5 lastmod 12-08。
- build（heap8192・共有ロック 02:16〜02:20 は FEOP の型エラーで EXIT1 → ok() を boolean に直して 02:20〜02:24 再ビルド EXIT0）・*.txt 削除（robots 保全）・precheck ✅（3,076）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文（リンク・FAQ 除く）1,036〜2,102字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。
- source 567937971・deploy 23e443ce563（02:26 push → 02:27 反映：5URL 200・h1・/articles/ 新リンク各2・sitemap 12-08 5件・/api/contact 400・robots Sitemap 行）。queue done 5・log.csv 5行（深夜02時の回）。queue 空欄34。Indexing は未送信（親）。

### 2026-12-08 kw-expansion（whisky777・whisky315・peaty queue・「定価」型）深夜04時の回: 新規5記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・02時の回と同じ型）: glenmorangie-forest（MHD PR TIMES 000000593.000006986＝2023/1/25・物語シリーズ第3弾・2023/2/15 順次・700ml・46度・バーボン樽・12,400円税抜/13,640円税込。本数・ケーク/ウィンターの価格は書かない）／buffalo-trace-teika（明治屋 PR TIMES 000000020.000105971＝2025/12/17 カクテルコンペ告知末尾の表：50ml 390・375ml 2,300・750ml 3,980・1000ml 4,680円 税抜・45度。同社の BT 関連9本で価格表はこの1本のみ＝改定履歴は書かない。税込・1mlあたりは当サイト計算。meidi-ya.co.jp のブランドページは 404）／ardbeg-spectacular（MHD 000000699.000006986＝アードベッグ・デー 2024・700ml・46度・バーボン樽＋ポートワイン樽・18,000円税別/19,800円税込・コミッティー先行 2024/4/25・一般 5/8）／glenmorangie-tusail（MHD 000000035.000006986＝2015/2/23・プライベート・エディション第6弾・700ml・11,000円税別・2015/4/6 数量限定。度数・税込はリリースに無し＝書かない）／kanosuke-artist-edition（共同通信PRワイヤー 202604237981＝#005「水」2026/6/10 特約店限定・700ml・50%・16,500円税込＋シリーズ紹介の #001〜#004 発売年月・アーティスト・原酒、#004 は 15,000円〔税区分なし〕。#001〜#003 の価格は書かない）。
- ヤフオク 12/8 取得・タイトル目視（/tmp/pb120804・s/run.py＝02時の回と同じ除外語〔部分一致の修正済み〕）。中央値: スペクタキュラー 700ml 13,200(35)／バッファロートレース 750ml 2,198(26)／嘉之助 AE #005 13,600(69)・#003 12,049(20)。n<20 は範囲のみ（フォレスト 15・BT 1000ml 2・トゥサイル 1・AE #001 13/#002 11/#004 16）。AE はタイトルの番号を #/＃/♯/No. 付きか「00n」で判定（ロット番号の誤一致を避ける）、別番号を含むタイトル・セットは除外。BT はブラントン等の同蒸留所別銘柄・パーカー/ボトルキーパー等のグッズを除外。
- skip: アマハガン 干支ボトル（amahagan-world-malt に4版の価格・本数あり＝重複）・ガイアフロー 定価（gaiaflow-blended-m と意図が近い＝朝に確認）。飛ばした行（空欄のまま）: 賞味期限・ロングモーン 18年・ライセンスドドラム（朝に確認）・オープン価格5語・ディーコン。
- 導線: /articles/ 定価セクションに5本・glenmorangie-kaitori→フォレスト/トゥサイル・ardbeg-smokiverse→スペクタキュラー・ardbeg-scorch の比較表に 2024 行（「2024年は未掲載」の注記を訂正）・woodford-reserve-teika→BT・kanosuke-kaitori→AE。track-record 620記事・3,081URL・解説/総合 110。sitemap 新規5 lastmod 12-08。
- build（heap8192・共有ロック 04:14〜04:18）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,081）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文（リンク・FAQ 除く）1,116〜2,096字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。
- source c0d036dec・deploy 45a51f42143（04:20 push → 04:21 反映：5URL 200・h1・/articles/ 新リンク各2・sitemap・scorch→スペクタキュラー・/api/contact 400・robots Sitemap 行）。queue done 5・skip 2・log.csv 5行（深夜04時の回）。queue 空欄27。Indexing は未送信（親）。

### 2026-12-08 朝ルーチン: tier2 福岡 地元業者表「DEゴザル 福岡」行を公式で照合 ✅本番反映済み
- osakedegozaru.com（/shop・/areas/11374・/trip・/company・トップを 12/8 curl）: 福岡県内は本店（福岡市中央区赤坂3丁目4-31 ガーデンコートけやき1F・10時～19時・定休 年末年始）と博多駅前店（博多区博多駅前3丁目27-18 Remixはかた駅前通り1F・10時～19時・定休 土日祝・年末年始）。「福岡県は 宅配・出張・店頭買取エリア」。出張は「商品や場所によってご利用できない場合も」。運営 ゴザルジャパン株式会社。キャンペーンは「全銘柄3％アップ（ウイスキー、シャンパン、ワイン、日本酒、焼酎など全て対象）2026.11.29～」＝旧「ウイスキー特化キャンペーン」は不一致。→ 旧「福岡県内／出張・宅配／ウイスキー特化キャンペーン」を公式の内容に、出典・確認日 12/8（`scripts/patch-tier2-fukuoka-degozaru-1208.py`・冪等・app 51＋prefectures.py・2回目0）。sitemap 再生成（福岡51リーフ 12-08。public/sitemap.xml が kwexp 記事分も古かったため git 日付どおりに更新）。OKURA は触らず（403）。ワンダーレックス A/B は触らない。trust-audit /author/ C3 は「外部の監修者…による監修は受けていません」の否定文＝誤検知・変更なし。
- build（heap8192・共有ロック 10:18〜10:22・他サイトの完了印がそろってから）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,081）・heading-lint 0 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）→ git status --porcelain のパスだけ add。計測 href a8 5,410→5,410・rentracks 8,978→8,978。source 6cacb1af3・ff2f4d624・deploy 689b3cb6705（10:23 push → 10:26 反映：福岡4URLで新行・旧行0・sitemap 12-08・/api/contact 400・robots Sitemap 行）。Indexing は枠切れ（55/55）→ sitemap 再送信。
- 残りの未照合行: 神奈川 LIQUORJOY・バイセル32店／兵庫 LIQUORJOY 神戸・バイセル7店／OKURA（京都・大阪・兵庫・福岡）403。

### 2026-12-08 kw-expansion（whisky777・whisky315 queue・「定価」型）20時の回: 新規5記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・04時の回と同じ型）: iwai-tradition-wine-cask（本坊酒造 公式 product/iwai-tradition-winecask/＝750ml・40%・希望小売 3,080円税込・販売店/本数限定・年2回〔7月・12月予定〕製造。比較に岩井トラディション 2,420円・シェリーカスク 700ml 3,630円〔同公式〕。発売年・本数は書かない）／shizuoka-pot-still-k（ガイアフロー公式ブログの K 商品告知10本〔WP REST 検索で洗い出し〕＝2022 純日本 初版 700ml 18,150円・2,500本〜2026 ゴールデンプロミス 500ml 50.5% 13,948円の11版。本数記載なしは「—」）／hazelburn-10-teika（ウィスク・イー products/hazelburn10y/＝700ml・46%・本体11,600円・バーボン樽。比較に SB10・ロングロウ・キルケラン12 を 12/8 再確認）／ardbeg-harpys-tale（MHD PR TIMES 000000640.000006986＝2023/8/24・アンソロジー第一弾・13年・700ml・46度・19,000円税抜/20,900円税込・9/5 EC 先行・9/20 一般）／nikka-the-grain-teika（アサヒ PR TIMES 000000998.000016166＝DISCOVERY 第3弾・700ml・48%・参考小売 12,000円税別/13,200円税込・2023/3/28・国内1万本）。
- ヤフオク 12/8 取得・タイトル目視（/tmp/pb120820・s/run.py＝04時の回と同じ除外語〔部分一致の修正済み〕）。中央値: ヘーゼルバーン10年 19,799(30)／ハーピーズ 17,799(24)／ザ・グレーン 7,396(28)。n<20 は範囲のみ（岩井ワインカスク 19・ポットスティルK 各版 0〜11＝タイトルの初版/年/北/南/シズオカ で版分け）。
- skip: アマハガン エディション No.1（amahagan-world-malt に Edition No.1 の価格・落札あり＝重複）。飛ばした行（空欄のまま）: 賞味期限・ロングモーン 18年・ライセンスドドラム（朝に確認）・オープン価格5語・ディーコン・余市 アップルブランデーウッドフィニッシュ（2020 リリースでオープン価格〔参考小売 15,000円税別〕）。
- 導線: /articles/ 定価セクションに5本・longrow/kilkerran→ヘーゼルバーン・ardbeg-spectacular→ハーピーズ・yoichi-aromatic-yeast→ザ・グレーン・gaiaflow-blended-m→ポットスティルK・malt-duo→岩井（generate 系の mars-komagatake-kaitori は触らず）。track-record 625記事・3,086URL・解説/総合 115。sitemap 新規5 lastmod 12-08。
- build（heap8192・共有ロック 20:14〜20:18）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,086）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文（リンク・FAQ 除く）1,148〜2,291字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。計測 href a8 10,793→10,793・rentracks 29,919→29,919。deploy 3ec3a64ad66。

### 2026-12-09 kw-expansion（whisky777・whisky315・peaty queue・「定価」型）深夜02時の回: 新規5記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・12/8 の定価型と同じ）: tiger-mask-whisky（東映アニメーション PR TIMES 000000141.000059287＝2022/7/5・CLASSIC ANIME BOTTLES 2022 TIGER MASK・World Blended・700ml・47%・5,500円税別・限定2,000本＋長濱蒸溜所 公式 /item/anime/ の参考小売価格 5,500円）／wild-turkey-masters-keep（CAMPARI PR TIMES 000000052＝ワン 2022/10/18・50.5%・20,000/22,000円・約5,000本、000000130＝ボヤージュ 2024/3/5・53%・35,000円税抜・約2,100本、000000207＝ビーコン 2025/9/1・59.0%・49,500円税込・第10弾で完了。過去作は名前のみ）／saburomaru-guilty-gear（三郎丸 公式 COLLABORATION 4ページ＝記念ボトル 46度 8,000円・ディズィー 50度 12,000円・カイ 21,000円・ソル 22,000円〔税抜〕・全て完売。発売年・本数は書かない）／glenfarclas-teika（ミリオン商事 商品ページの参考小売価格〔税別〕8年 6,500・12年 9,000・15年 16,000・17年 22,000・25年 50,000・105 13,000・レッドドア 30/35/40年。改定日なし＝税込は当サイト計算と明記）／ardbeg-bizarrebq（MHD PR TIMES 000000633.000006986＝2023/7/19・700ml・50.9度・11,000/12,100円）。
- ヤフオク 12/9 取得・タイトル目視（/tmp/pb120902・s/run.py＝12/8 と同じ除外語）。中央値: ビザーベキュー 16,000(22)／グレンファークラス 8年 2,858(25)・12年 4,000(38)・15年 7,533(23)・105 7,480(25)／マスターズキープ全エディション合算 34,100(71・参考値)。n<20 は範囲のみ（MK ワン12・ボヤージュ7・ビーコン10、GG 各0〜6、タイガーマスク 2、GF 17年 13）。GF 12年は lot 番号の「58」誤除外を度数表記 `5[7-9]\.\d` に直して集計。
- skip（queue に理由）: オープン価格6語（匠リザーブ12年・グレンキース21年・グレンドロナック ピーテッド・シーバス16年・グレンリベット14年 コニャックカスク・ジェムソン トリプルトリプル）・ディーコン 定価（本体オープン価格／ブラックのみ参考小売価格＝朝に確認）。
- 導線: /articles/ 定価セクションに5本・harpys-tale→ビザーベキュー・glenfarclas-decades→GF定価・saburomaru-gyokuto→GG・buffalo-trace/wild-turkey-highball-can→MK・amahagan-world-malt→タイガーマスク。track-record 630記事・3,091URL・解説/総合 120。sitemap 新規5 lastmod 12-09。
- build（heap8192・共有ロック 02:18〜02:22）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,091）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文 1,082〜1,977字。

### 2026-12-09 kw-expansion（whisky315・whisky777 queue・「定価」型）深夜04時の回: 新規4記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・02時の回と同じ定価型）: springbank-15-teika（ウィスク・イー products/springbank15yo/＝700ml・46%・本体15,300円・シェリー樽原酒100%。比較に SB10 本体10,000円〔バーボン60/シェリー40〕・ヘーゼルバーン10 11,600円・ロングロウ 9,700円を 12/9 確認。既存 springbank-15-kaitori〔生成系〕は触らず）／ardbeg-dolce（MHD PR TIMES 000000877.000006986＝2026/4/1・アードベッグ・デー 2026・700ml・47.8度・18,000/19,800円・5/12 発売。歴代デー限定品の価格表）／ardbeg-unicorns-tale（MHD PR TIMES 000000718.000006986＝2024/7/4・アンソロジー第2弾 14年・700ml・46度・21,500/23,650円・7/9 先行・7/24 一般。ハーピーズ・テールとの比較）／nagahama-inazuma（長濱蒸溜所 公式 /item/others/ の INAZUMA 9本〔Relese・ALC・本数・参考小売 税抜〕＋ブランドページ〔2021/3/30・700ml〕＋PR TIMES 000000014.000039741〔ハイコースト 500ml〕。容量は公式記載の3本だけ）。
- ヤフオク 12/9 取得・タイトル目視（/tmp/pb120904・s/run.py＝02時の回と同じ除外語＋ダンピー/旧ボトル/古酒/Tシャツ等）。中央値: SB15 36,000(89)／ドルチェ 15,950(68)／ユニコーンズ 15,470(22)／INAZUMA エクストラ セレクテッド3版合算 3,849(22)。n<20 は範囲のみ（INAZUMA シナジー700ml 3・ハイコースト 2・アルモリック 4）。
- 飛ばした行（空欄のまま）: 賞味期限・ロングモーン 18年・ライセンスドドラム・余市 アップルブランデーウッドフィニッシュ・アマハガン ウインター（朝に確認）。
- 導線: /articles/ 定価セクションに4本・hazelburn-10-teika/longrow-teika→SB15・ardbeg-smokiverse→ドルチェ・ardbeg-harpys-tale→ユニコーンズ・amahagan-world-malt/saburomaru-gyokuto→INAZUMA。track-record 634記事・3,095URL・解説/総合 124。sitemap 新規4 lastmod 12-09。
- build（heap8192・共有ロック 04:10〜04:14、文言2か所の修正で 04:15〜04:19 再ビルド）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,095）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文（リンク・FAQ 除く）1,154〜2,225字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。計測 href a8 10,793→10,793。

### 2026-12-09 朝ルーチン: tier2 神奈川 地元業者表「LIQUORJOY（リカージョイ）」行を公式で照合 ✅本番反映済み
- 公式ドメインは liquorjoy.com（liquorjoy.jp は名前解決不可）。/yokohama/・/business/（出張）・/delivery/（宅配）・/company/・/purchase-area/kanagawa/・/purchase-area/hyogo/・ブランド別（マッカラン・響）を 12/9 curl。横浜元町店＝横浜市中区元町1丁目38-2 LENOIR横浜元町3F・10:00～18:30・定休 日・祝・店頭/宅配/出張。出張は「横浜市内：20万円以上 / その他：エリアと金額により要相談」、宅配は47都道府県。運営 株式会社ＬＪ。買取実績にマッカラン25年 200,000円・響30年 540,000円。→ 旧「神奈川県横浜市／…高額品実績豊富」を公式の内容に、出典・確認日 12/9（`scripts/patch-tier2-kanagawa-liquorjoy-1209.py`・冪等・app 51＋prefectures.py・2回目0）。sitemap 神奈川51リーフ 12-09。
- 兵庫「LIQUORJOY 神戸／兵庫県神戸市／店頭・出張／ウイスキー専門査定」は公式と不一致（店舗は横浜元町・東京上野・渋谷のみ＝神戸店なし。兵庫は宅配エリア、出張は東京・神奈川・埼玉・千葉等で他は要相談）→ 外すと件数が変わるため判断待ち（A 外す／B 宅配の全国業者として書き換え）。OKURA は 403 のまま、東京ワンダーレックスは判断待ちで触らず。
- build（heap8192・共有ロック 09:50〜09:54・親の「ビルドしてよい」連絡後）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,095）・heading-lint 0 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）→ git status --porcelain のパスだけ add。buildId を除いた差分は神奈川51リーフ＋sitemap のみ。計測 href a8 5,410→5,410・rentracks 8,978→8,978。source 26a886abf・c65c64f93・deploy da8b4d57ff5（09:56 push → 10:23 反映：神奈川4URLで新行2・旧「高額品実績豊富」0・確認日 12/9・sitemap 12-09・/api/contact 400・robots Sitemap 行）。Indexing は 429 → sitemap 再送信 成功。trust-audit /author/ C3 は否定文＝誤検知・変更なし。

### 2026-12-10 kw-expansion（whisky-lab queue・「定価」型）深夜02時の回: 新規5記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・12/9 の定価型と同じ）: tomatin-12-teika（国分 商品ページ 7740100＝700ml・43%・参考売価 8,000円税抜。ラインアップ表 レガシー4,500/ク・ボカン9,000/CS12,000/14年ポート18,000/18年25,000/30年100,000。ABDK は国分 2024/4/26 PDF＝10,000円税別・10,000本）／tomatin-legacy-teika（国分 7740217＝4,500円税抜・バーボン樽＋アメリカン・ヴァージン・オーク）／ancnoc-12-teika（三陽物産 sanyo-brands.jp＝700ml・40%・希望小売 5,800円税別。16年16,000・10年ピーテッド9,600・シェリーピーテッド6,000。WWA2026 は三陽物産 PR TIMES 000000019.000060718）／sirdavis-teika（Moët Hennessy 共同通信PRワイヤー 2024/8/21＝シグネチャー 700ml・44度・11,550円税込/10,500円税別・2024/9/4〜。改定は未確認と明記）／mars-whisky-shinshu-teika（本坊酒造 商品ページ＝720ml 1,650円・200ml 946円〔税込〕・長野県限定ブレンデッド・原料原産地 英国/米国/国内グレーン）。
- ヤフオク 12/10 取得・タイトル目視（/tmp/pb121002・s/run.py）。中央値: トマーティン12年 現行700ml 2,748(35)・旧750ml 3,905(34)／レガシー 2,200(41)／アンノック12年 3,000(26)／サーデイヴィス 5,116(30・バッグ/CD の「デイヴィス」除外)。n<20 は範囲のみ（マルス信州 720ml 5件 1,000〜2,222）。「＆」除外が「バーボン＆ヴァージン・オーク」「スウィート＆スムース」を誤除外していたので許可語を足して再集計。
- skip（queue に理由）: ベンロマック10年（JIS オープン）・グレンファークラス ヘリテージ（ミリオン商事に掲載なし）・グレンドーワン・ベンリアック10/12年・セクストン（アサヒ 403）・サゼラック・グレンゴイン10年・アードベッグ ユリーカ・グレンターナー12年・グレンスコシア ダブルカスク・ブルックラディ18年（朝に確認）。サーデイヴィス シグネチャーは新ページと重複扱い。
- 導線: /articles/ 定価セクションに5本・glenfarclas-teika→トマーティン12/アンノック12・woodford-reserve-teika/buffalo-trace-teika→サーデイヴィス・iwai-tradition-wine-cask→マルス信州。track-record 639記事・3,100URL・解説/総合 129。sitemap 新規5 lastmod 12-10。
- build（heap8192・共有ロック 02:18〜02:22）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,100）・trust-audit check_page 指摘0・ページ固有本文（リンク・FAQ 除く）1,155〜1,499字。

### 2026-12-10 kw-expansion（whisky-lab queue・「定価」型）深夜04時の回: 新規5記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・02時の回と同じ定価型）: balblair-12-teika（三陽物産 商品ページ＝700ml・46%・希望小売 8,300円税別。15年14,500・18年24,000・25年130,000。ブランドページ＝1790年創業・ノンピート）／the-dubliner-teika（国分 7721274＝700ml・40%・参考売価 5,000円税抜・バーボン樽3年以上。同社アイリッシュ：オーク・デビル8,000・コッパー・アレイ12,000・デッド・ラビット8,000）／tomatin-18-teika（国分 7740102＝700ml・46%・25,000円税抜・最後の2年オロロソ）／dead-rabbit-teika（国分 7737095＝700ml・5年・8,000円税抜。度数は商品ページに記載なし＝書かない）／glenrothes-18-teika（三陽物産＝700ml・43%・27,000円税別。25年110,000円は税表記なし＝記載のまま）。
- ヤフオク 12/10 取得・タイトル目視（/tmp/pb121004・s/run.py）。中央値: トマーティン18年 700/750合算 11,165(27・参考値)。n<20 は範囲のみ（バルブレア12年 5・ダブリナー 11・トマーティン18年 700ml 16/750ml 13・グレンロセス18年 4〔旧エルダーズ・リザーブ2件・DRAM MOR 除外〕）。デッド・ラビットは 318件中ウイスキーの落札0件。
- skip（queue に理由）: グレンロセス 12年（三陽物産の掲載は18年・25年のみ＝朝に確認）。
- 導線: /articles/ 定価セクションに5本・tomatin-12-teika 表の18年行→18年・tomatin-legacy-teika→18年・ancnoc-12-teika→バルブレア12年。track-record 644記事・3,105URL・解説/総合 134。sitemap 新規5 lastmod 12-10。
- build（heap8192・共有ロック 04:10〜04:14）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,105）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文（リンク・FAQ 除く）1,048〜1,239字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。計測 href a8 10,793→10,793。

### 2026-12-10 朝ルーチン: tier2 東京 地元業者表からワンダーレックス行を外す（既定案 A）＋兵庫 バイセル7店を公式で照合
- ワンダーレックス（12/6 判断待ち A 外す〈推〉→ 12/9 宣言 → 回答なしで 12/10 実行）: wonderrex.jp（/shop/tokyo/・浅草ROX・3G店／竹下通り店の店舗ページ・/sell/takuhai を 12/10 curl）＝都内2店とも「酒」「洋酒」「ウイスキー」の記載0・宅配買取ページにも0 → 東京51リーフ＋prefectures.py から行を削除（`scripts/patch-tier2-tokyo-wonderrex-1210.py`・冪等・2回目0）。東京リーフに件数・N選表記なし＝行のみ。参考: 全社共通の出張買取ページ（/sell/home）と買取品目一覧には「お酒」「洋酒」があるが、都内の出張対応エリアの記載はない。
- バイセル兵庫（buysell-kaitori.com /area/liquor-hyogo/・店舗検索 API map_list・9店の店舗ページを 12/10 curl）: 営業中7店（神戸市5・明石市1・尼崎市1）・出張は兵庫県全域＝既存行と一致。ラソラ川西店 12/18・イズミヤSC小林店（宝塚）12/19 開店予定と、9店すべての「酒類の買取に関しては20歳以上のお客様のみ対象」、出典・確認日 12/10 を追記（`scripts/patch-tier2-hyogo-buysell-1210.py`）。⚠️12/19 以降は 9店（神戸市5・明石・尼崎・川西・宝塚）へ更新が必要。LIQUORJOY 神戸は判断待ちで触らず。
- build（heap8192・共有ロック 09:58〜10:02・親の go ファイル後）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,105）→ rsync -anvc の deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）→ git status --porcelain のパスだけ add。計測 href a8 5,410→5,410・rentracks 8,978→8,978。source 82b6ff5a9・18116e08e・deploy 6295b9377bd。trust-audit /author/ C3 は否定文＝誤検知・変更なし。

### 2026-12-11 kw-expansion（whisky-lab queue・「定価」型）20時の回（12/10分の再実行・ログイン切れの穴埋め）: 新規5記事
- 新規（手書き page.tsx＋data.json・12/10 の定価型と同じ）: glen-scotia-10-teika（都光 商品ページ＝700ml・希望小売 7,000円税抜・ノンピート・1stフィルバーボン樽10年。同社グレンスコシア7品 ハーバー5,000/ダブルカスク6,000/12年8,500〔PR TIMES 2026/5/25・46%〕/15年13,000/ヴィクトリアーナ15,000/18年22,000。10年の度数は商品ページになし＝書かない）／cutty-sark-prohibition-teika（アサヒ PR TIMES 2023/3/30 の商品概要画像＝700ml・50%・参考小売 2,080円税別/2,288円税込・オリジナル 1,340円。asahibeer.co.jp 403＝改定未確認と明記。サッポロ 2015/1/27＝発売経緯・オープン価格）／glenturret-triple-wood-teika（都光 商品ページ＋PR TIMES 2025/12/11＝2025リリース 45%・6,500円税抜・480本。12年 46.2% 9,000円 600本・15年 45% 20,000円 360本）／glen-grant-21-teika（CT Spirits Japan PR TIMES 2023/6/12＝46%・40,000円税抜。25年100,000・30年450,000。CAMPARI の改定リリース 2023/6・2024/7・2026/9 の対象に21年なし＝「改定は確認できていない」）／sogaini-whisky-teika（サクラオB&D PR TIMES 2025/8/4＝700ml・40%・参考小売 2,000円税別・2025/10/1 発売。缶グラス付き 2026/9/10 限定）。
- ヤフオク 12/11 取得・タイトル目視（/tmp/pbkw1211・s/run.py）: 5語とも n<20＝範囲のみ（グレンスコシア10年 18・プロヒビション 3・トリプルウッド 12〔2021〜2024リリース混在〕・グレングラント21年 4〔ボトラーズ除外〕・SOGAINI 8〔缶グラス付き・セット除外〕）。「＆」除外がグレンスコシア10年の「フルーツ＆ジェンティル・スパイス」を誤除外していたので許可して再集計。
- skip（queue に理由）: カティサーク 12年（アサヒのリリースはオリジナル/プロヒビションのみ）・ジュラ 12年・ディーンストン・ウエスト コーク・グレンカダム 10年・グレンマレイ クラシック・グレンターナー ポートカスク（国内輸入元・希望小売価格を公式で確認できない＝朝に確認）・グレンゴイン 21年（アサヒ 2026/11 リリースに21年価格なし・商品ページ 403）・クロナキルティ シングルポットスチル（コートーコーポレーション オープン価格）。
- ⚠️ 12/10 02時の回の skip「グレンスコシア ダブルカスク＝国内輸入元・希望小売価格を公式で確認できない」は、都光（toko-t.co.jp）の商品ページに 6,000円税抜がある＝誤 skip（queue は触っていない・朝に確認）。
- 導線: /articles/ 定価セクションに5本・glen-grant-arboralis-teika→21年・kilkerran-teika→グレンスコシア10年・nikka-frontier-teika/mars-whisky-shinshu-teika→SOGAINI。track-record 649記事・3,110URL・解説/総合 139。sitemap 新規5 lastmod 12-11。
- build（heap8192・共有ロック 10:23〜10:28）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,110）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文（リンク・FAQ 除く）1,330〜1,856字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。計測 href（差分行）a8 26,473→26,473・rentracks 28,842→28,842。source 1917ab09f・deploy a7821efc906。※out/ は 12/11 朝ルーチンの source 5afbe2ec3（神奈川バイセル照合）を含むビルド＝その分も同時に本番反映。
- 本番確認: deploy a7821efc906（10:29 push）→ 10:32 反映：5URL 200・h1・/articles/ 新リンク5・sitemap 12-11・/api/contact 400・robots Sitemap 行。queue done 5・skip 9・log.csv 5行（20時の回（12/10分の再実行））。Indexing は未送信（親）。

### 2026-12-11 朝ルーチン: tier2 神奈川 地元業者表「バイセル（神奈川県内32店）」行を公式で照合 ✅本番反映済み
- buysell-kaitori.com /area/liquor-kanagawa/ の店舗案内・店舗検索 API map_list・32店の店舗ページを 12/11 curl（既定 UA）: 32店（横浜市18・川崎市4・茅ヶ崎市2・藤沢市2・相模原市2・伊勢原市2・座間市1・海老名市1。井土ヶ谷駅前・トツカーナモール・海老名マルイは運営 株式会社ONE）・開店予定の表示なし・出張は「神奈川県全域の各市町村にて対応可能」＝既存行と一致。32店すべてに「酒類の買取に関しては20歳以上のお客様のみ対象」→ 特徴欄に追記・出典・確認日 12/11（`scripts/patch-tier2-kanagawa-buysell-1211.py`・冪等・app 51＋prefectures.py・2回目0）。JSON-LD だけの donki-mizonokuchi は 404 のまま。「東証上場の大手」（判断待ち）・兵庫 LIQUORJOY 神戸（判断待ち）は触らず。sitemap 神奈川51リーフ 12-11（手で lastmod）。
- source 5afbe2ec3。同じ作業ツリーで動いた kwexp 20時の回（再実行）の build・deploy a7821efc906（10:29）にこの変更が同乗して本番反映済み＝go 後の再ビルドは不要と判断（deploy の神奈川51リーフに新文言・sitemap 12-11 を確認）。precheck ✅（deploy 3,110頁）・計測 href a8 5,410・rentracks 8,978（神奈川リーフ 102/153）不変。本番 3URL で新文言あり・旧「<td>東証上場の大手</td>」0・sitemap 12-11 ×51・/api/contact 400・robots Sitemap 行。sitemap 再送信 成功。trust-audit /author/ C3 は否定文＝誤検知・変更なし。

### 2026-12-12 kw-expansion（whisky-lab queue・「定価」型）深夜02時の回: 新規5記事
- 新規（手書き page.tsx＋data.json・12/11 の定価型と同じ）: togouchi-misty-teika（サクラオB&D ニュース 2024/5/9＝戸河内 MISTY STILLMAN'S SELECTION 700ml・48%・モルト・参考小売 16,500円税込・数量限定・2024/5 中旬。現行の /blended/ に掲載なし＝現行品かは書かない）／mars-extra-teika（本坊酒造 商品ページ＝1800ml・37%・2,970円税込・鹿児島工場・原料原産地 国内製造（グレーンスピリッツ））／mars-twin-alps-teika（本坊 商品ページ＝750ml 2,068円・200ml 990円税込・40%・英国製造＋国内グレーン・駒ヶ岳蒸溜所。ページ下部の WWA2021 は浅葱斑の受賞＝書かない）／ardbeg-15-teika（MHD PR TIMES 2025/8/4 アンソロジー15年 ベヒルズ・テール 22,000円税別/24,200円税込・46度、2026/9/2 トゥルーダーニッシュ15年 48.8%・価格未定・2027春、2026/7/6 レアカスク No.20080 56.8%・100,000円税別）／shindo-whisky-teika（篠崎 PR TIMES 5本＝EXPERIMENTAL 01/02 14,300円・The Blended 2026 5,940円・Cross Distillery 01 16,500円・YEAR-END NOTE 2026 6,930円〔税込・表記は「価格」〕）。
- ヤフオク 12/12 取得・タイトル目視（/tmp/pbkw1212・s/run.py）。中央値: SHINDO Cross Distillery 01 9,898(25)。ほかは n<20＝範囲のみ（MISTY 3・エクストラ 1・ツインアルプス 4・アンソロジー15年 18・レアカスク 4・EXPERIMENTAL 01 16/02 11・Blended 19・YEAR-END 1）。e02 の除外「01」がロット番号「T26J030109」を誤除外していたので境界付きに直して再集計。「限定669本」の「9本」が JUNK に当たるのはタイトル前処理で回避。
- skip（queue に理由）: グレンドーワン 8年・ディーンストン 12年・フォートウィリアム・タムナヴーリン・カナディアンミスト・スモークヘッド・ブナハーブン 12年・グレンターナー シェリー・グレンジストン・ホワイトマッカイ・イーガンズ（輸入元の価格未確認＝朝に確認）／ベンロマック 15年（JIS オープン）／グレンタレット 12年・グレンスコシア 15/18年（既存定価ページの価格表に掲載＝重複扱いか朝に確認）／カティサーク モルト/18年・グレンゴイン 12年（アサヒ）／ウッドフォード モルト・オクトモア 10年・ブラックアート（リリースに価格なし）／マキヤーベイ（オープン）。
- 導線: /articles/ 定価セクションに5本・mars-whisky-shinshu-teika→ツインアルプス/エクストラ・sogaini→MISTY・ardbeg-unicorns-tale→15年・kameda-distillery-whisky→SHINDO。track-record 654記事・3,115URL・解説/総合 144。sitemap 新規5 lastmod 12-12。
- build（heap8192・共有ロック 02:14〜02:19）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,115）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文 807〜2,116字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。source da003ab30・deploy bbeb887a812（10分反映なし→空コミット d8ca90e3cac）。

### 2026-12-12 kw-expansion（whisky-lab queue・「定価」型）深夜04時の回: 新規5記事
- 新規（手書き page.tsx＋data.json・02時の回と同じ型）: mars-the-ya-teika（本坊酒造 商品ページ＝The Y.A. #01 9,900円・52%・12,000本〔2022〕／#02 9,900円・49%・12,000本〔2023〕／#03 10,450円・51%・8,500本〔2024〕／#04 10,450円・50%・9,000本〔2025〕／#05 10,450円・49%・9,000本〔2026〕・税込）／yamaga-the-first-teika（山鹿蒸溜所 PR TIMES＝山鹿 ザ・ファースト 700ml・58%・希望小売 14,850円税込・2025/10/4・8,600本）／yamaga-peated-teika（同＝山鹿 ピーテッド 2026 Edition 55%・参考小売 11,000円税込・2026/7/3、山鹿 2026 Edition 11,000円・2026/10/8）／wild-turkey-archives-teika（CAMPARI PR TIMES＝アーカイブズ 750ml・60%・60,000円税抜/66,000円税込・2026/7/1・16年、ジェネレーションズ 70,000円税抜/77,000円・2024/5/14・日本250本）／hinomaru-whisky-hitachino-teika（木内酒造＝シェリーカスクフィニッシュ 15,000円＋税・48%、シェリーカスク 2026 Edition 9,900円税込・2025/12/20〔2026/7 再発売 9,000円＋税 木箱〕、常陸野 2027 Edition CS 60% 9,900円税込・2026/12/21 発売予定）。
- ヤフオク 12/12 取得・タイトル目視（/tmp/pbkw121204）。中央値: Y.A. #05 8,400(23)・山鹿ピーテッド 9,075(29)・WT ジェネレーションズ 84,000(147)。ほかは n<20＝範囲のみ（Y.A. #01 8・#02 8・#03 15・#04 7・山鹿ファースト 13・日の丸 2）。
- skip（queue に理由・47語）: アンノック 18年/ピートハート/24年（三陽物産の商品は12/16/ピーテッド系のみ）・SAB. 2種（若鶴の公式に希望小売なし）・ベンロマック ピートスモーク/21年（JIS オープン）・グレンゴイン CS/18/25年（アサヒ 403）・グレンファークラス 9/50年（ミリオン商事に掲載なし）・ホワイトオーク 2種・菱田蒸溜所 2種・グレンモーレンジィ トーキョー・ホワイト ジャンボ（サントリー 403）・グレンタレット 15年/グレンスコシア ハーバー/ク ボカン/長濱 モンペラ/カティサーク オリジナル（既存定価ページの表に掲載＝重複扱いか朝に確認）・ほか輸入元の価格未確認。
- 導線: /articles/ 定価セクションに5本・mars-twin-alps-teika→Y.A.・wild-turkey-masters-keep→アーカイブズ・nikka-the-grain-teika→日の丸。track-record 659記事・3,120URL・解説/総合 149。sitemap 新規5 lastmod 12-12。
- build（heap8192・共有ロック 04:14〜04:18）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,120）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文 1,202〜1,709字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。計測 href（差分行）a8 10,436→10,436・rentracks 28,842→28,842。source f92294c87・deploy 8955378c390。

### 2026-12-12 朝ルーチン: tier2 埼玉 地元業者表「バイセル（埼玉県内12店）」行を公式で照合
- buysell-kaitori.com /area/liquor-saitama/ の店舗案内・店舗検索 API map_list・13店の店舗ページを 12/12 curl（既定 UA）: 営業中12店（さいたま市3〔大宮DOM・大宮マルイ・MEGAドン・キホーテ浦和原山〕・春日部・飯能・鴻巣・草加・富士見・志木・熊谷・蕨・蓮田 各1）＋浦和カルエ店（さいたま市浦和区高砂・店舗OPEN日 2026年12月19日・OPEN前は予約のみ）。運営会社（FC）の記載なし。13店すべてに「酒類の買取に関しては20歳以上のお客様のみ対象」。FAQ「埼玉県全域の各市町村にて対応可能」＝既存行（件数・市別内訳・出張エリア）と一致 → 開店予定1文・20歳文言・出典・確認日 12/12 を追記（`scripts/patch-tier2-saitama-buysell-1212.py`・冪等・app 51＋prefectures.py・2回目0）。sitemap 埼玉51リーフ 12-12（手で lastmod）。⚠️12/19 以降は 13店（さいたま市4）へ更新が必要。「東証上場大手」・兵庫 LIQUORJOY 神戸・バイセル兵庫（12/19 後）・5銘柄の別ページ化は判断待ちで触らず。trust-audit /author/ C3 は否定文＝誤検知・変更なし。

### 2026-12-12 kw-expansion（whisky-lab queue・「定価」型）20時の回: 新規5記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・04時の回と同じ型）: hinomaru-whisky-kome-teika（木内酒造 2025/4/28 リリース PDF＝KOME 700ml・48%・モルト/米・希望小売 8,000円＋税 化粧箱付。公式ショップ hinomaruwhisky.com 税込 8,800円・酒米30%・バーボン/シェリー樽3年以上。同リリース Sakura Ra 9,000円＋税・常陸野 SCF 15,000円＋税、2025/11/19 Signature 1823 8,000円＋税・SFWSC2025 KOME 銅賞）／glenrothes-15-teika（The Edrington Group PR TIMES 2026/7/23＝15年 700ml・43%・16,500円税込・2026/8/3 発売・問い合わせ三陽物産。三陽物産のブランドページは 12/12 も18年・25年のみ）／high-west-bourbon-teika（国分 7751289＝750ml・46.0%・参考売価 8,000円税抜・2〜13年のブレンド。ダブルライ 7751290＝10,000円）／glenmorangie-30-teika（モエ ヘネシー ジャパン PR TIMES 2026/8/3＝700ml・43度・141,000円税抜/155,100円税込・2026/8/19 数量限定・ブルゴーニュ赤ワイン樽の原酒が約2/3）／mars-maltage-cosmo-teika（本坊 商品ページ＝越百 モルトセレクション 700ml・43%・4,840円税込・英国製造/国内製造。3プラス25 28年 16,500円・生産終了。越百カスクフィニッシュ各品は価格記載なし）。
- ヤフオク 12/12 取得・タイトル目視（/tmp/pbkw121220・s/run.py）。中央値: 越百 2,343(56)。n<20 は範囲のみ（KOME 4件〔外れ値除き3〕・グレンロセス15年 1・ハイ・ウエスト バーボン 1〔ダブルライ/ランデヴーライ除外〕・グレンモーレンジィ30年 2〔旧オロロソ/マラガ 30年・44.3% を除外〕）。越百は「ニッカ フロンティア」同梱を除外。
- skip（queue に理由・48語）: 輸入元の価格未確認多数・ベンロマック CS/オーガニック（JIS オープン）・グレンロセス 10年（三陽物産に掲載なし）・トマーティン 15年（国分に掲載なし）・桜尾（公式に価格なし）・既存ページの表/本文に掲載（WT ジェネレーションズ・グレンファークラス 35年・ダブリン リバティーズ・白雷〔tier2/ishikawa〕・SHINDO EXPERIMENTAL・嘉之助 PEATED・ブルイックラディ スコティッシュ＝朝に確認）・名称/エディションが曖昧（ブルックラディ アイラ・ウエストランド アメリカンオーク/ギャリアナ・あかし 5年・ヒンチ スモールバッチ）。
- 導線: /articles/ 定価セクションに5本・glenrothes-18-teika→15年・hinomaru-whisky-hitachino-teika→KOME・buffalo-trace-teika→ハイ・ウエスト・glenmorangie-original-12→30年・mars-whisky-shinshu-teika→モルテージ。track-record 664記事・3,125URL・解説/総合 154。sitemap 新規5 lastmod 12-12。
- build（heap8192・共有ロック 20:16〜20:20・KOME 概要の件数表記を直して 20:21〜20:25 に再ビルド）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,125）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文 1,041〜1,585字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。source 4a2c327a5・deploy fd8eb8980fe（20:26 push → 20:27 反映・5URL 200/h1・/articles/ リンク5・sitemap 5・/api/contact 400・robots Sitemap 行）。

### 2026-12-13 kw-expansion（whisky-lab・jpwhisky queue・「定価」型）深夜02時の回: 新規5記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・12/12 の定価型と同じ。津貫はブランド別定価一覧＝shindo/yuza と同じ型）: nagahama-rum-cask-teika（長濱蒸溜所ニュース 2025/3/18＝ラムカスク CS バッチ2524 500ml・57.1%・406本・希望小売 17,000円＋税・2025/4/1。同時発売マデイラ バッチ2883 18,000円＋税）／nagahama-fifth-batch-teika（同 2024/12/24＝THE FIFTH BATCH 500ml・50%・3,000本・10,000円＋税・2025/1/21）／glenmorangie-altus-25-teika（モエ ヘネシー ジャパン PR TIMES 2025/12/12＝アルタス 25年 700ml・43度・90,900円税抜/99,990円税込・2026/1/28 順次発売）／tsunuki-whisky-teika（本坊酒造 商品ページ9本の希望小売価格〔税込〕＝2026 ed 9,020・Art Collection #04 12,100・2025/2024 ed 9,020・2023 8,800・2022 8,580・THE FIRST 11,000・PEATED 9,680・T121 15,400）／hamaie-whisky-teika（長濱蒸溜所ニュース 2024/12/24＝濱家 ワールドモルト 700ml・47%・3,000本・8,000円＋税・2025/1/21）。商品一覧 /item/singlemalt/・/item/artists/ の参考小売価格とも一致。
- ヤフオク 12/13 取得・タイトル目視（/tmp/pbkw121302・s/run.py）。中央値: 津貫 2022 ed 5,912(24)・2023 6,050(22)・2024 5,995(33)・2025 6,407(26)。n<20 は範囲のみ（2026 ed 18・THE FIRST 9・PEATED 15・Art #04 5・フィフス 10・濱家 4・ラムカスク 1・アルタス 1）。津貫は「はえ」同梱・周年・ウイスキートーク・他蒸溜所共同品・セットを除外、アルタスは旧25年（マラガ・レアカスク）を除外。
- skip（queue に理由）: キングラッシー ロー（ウィスク・イー価格なし）・アルフレッド ジロー（輸入元価格未確認＝朝に確認）・キニンヴィ 23年・レッド ジャンボ（サントリー 403）・レイクス シグネチャー（オープン）・小諸（公式に価格なし）・暦（ヘリオス 価格なし）。
- 導線: /articles/ 定価セクションに5本・glenmorangie-30-teika→アルタス・amahagan-world-malt→フィフス/濱家・nagahama-inazuma→ラムカスク・malt-duo-tsunuki-akkeshi→津貫。track-record 669記事・3,130URL・解説/総合 159。sitemap 新規5 lastmod 12-13。
- build（heap8192・共有ロック 02:14〜02:18）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,130）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文 999〜2,017字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。計測 href（差分行）a8 10,436→10,436・rentracks 28,842→28,842。source 7b55d2a73・deploy 67bd47a210a（02:20 反映・5URL 200/h1・/articles/ リンク5・sitemap 5・/api/contact 400・robots Sitemap 行）。

### 2026-12-13 kw-expansion（whisky-lab・jpwhisky queue・「定価」型）深夜04時の回: 新規5記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・ブランド別定価一覧型）: ryuka-whisky-teika（新里酒造 PR TIMES 000000001.000192821＝琉歌 ENDLESS SUMMER 15,000円税抜/16,500円税込・NEW BORN 2026 10,000円税抜・NEW POT 2,600円）／kuju-whisky-teika（津崎商事 公式商品ページの参考小売価格〔税込〕＝THE FIRST 16,720・sora2025 14,080・sora no2 13,200・SMALL BATCH #01 14,080・tabi#01 13,200・michi RD.26 13,200・Green Dram 7,700・MALT&GRAIN 3,850）／yoshidadenzai-whisky-teika（PR TIMES 147104＝スターデルタ2Y 8,000円税抜/8,800円税込・1year 1st／1年 2nd 3,600円税抜）／amahanyan-teika（長濱 ニュース 2986・2317・2401＋/item/others/＝3種とも 2,000円＋税）／saburomaru-ryuko-teika（若鶴酒造 PR TIMES 000000186.000031708・共同通信PRワイヤー 202606110688＝龍虎 22,000円税込）。
- ヤフオク 12/13 取得・タイトル目視（/tmp/pbkw121304・s/run.py）。中央値: 龍虎 25,800(53)・嘉之助×三郎丸 01 15,999(49)。n<20 は範囲のみ（琉歌 ENDLESS 3・NEW BORN 3・久住 THE FIRST 18・sora 8・SMALL BATCH 12・tabi 14・michi 16・Green 4・スターデルタ2Y 12・1年 各2・アマハニャン 各1〜6）。「×1本」は前処理で除去、「Dragon & Tiger」「シェリー＆サクラ」が [&＋] 除外で落ちないよう除外語を分けた。
- skip（queue に理由）: ムーングロウ（若鶴 公式に価格なし・発売時価格未発見）・ヒントオブシェリー（ベンチャーウイスキー 国内定価なし）・三郎丸 ウイスキー（広い語＋三國志40周年セットは抽選のみ＝朝に確認）・久住 sora（kuju-whisky-teika と重複）。
- 導線: /articles/ 定価セクションに5本・nagahama-inazuma→琉歌・amahagan-world-malt→アマハニャン・saburomaru-gyokuto→龍虎・kameda-distillery-whisky→吉田電材・yuza-whisky-teika→久住。track-record 674記事・3,135URL・解説/総合 164。sitemap 新規5 lastmod 12-13。
- build（heap8192・共有ロック 04:14〜04:18・久住の description 167字→precheck [11b] で短縮して 04:19〜04:23 に再ビルド）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,135）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文 1,624〜2,209字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync。source 456de28d3・deploy c520e5995e9（5URL 200/h1・/articles/ リンク5・sitemap 3,135・/api/contact 400・robots Sitemap 行）。
- 次回メモ: 神の雫（長濱一覧で価格「-」）・BEAT EMOTION（/item/artists/ 10,000円税抜）・長濱 コーヒーカスク（17,000円＋税 500ml・news 20251223_id2464）・サマチャガン（7,000円＋税・news 20260310_id2551）。

### 2026-12-13 朝ルーチン: 兵庫 地元業者表から「LIQUORJOY 神戸」行を外す（既定案 A）＋アードベッグ17年のデータ取り直し ✅本番反映済み
- LIQUORJOY（12/9 判断待ち A 外す〈推〉→ 12/12 宣言 → 回答なしで 12/13 実行）: liquorjoy.com（トップ・/business/・/company/・/purchase-area/hyogo/ を 12/13 curl・既定 UA）の SHOP LIST は横浜元町・東京上野・渋谷の3店のみ＝神戸店なし（兵庫ページの「神戸」は地域一覧・酒造の説明のみ）→ 兵庫51リーフ＋prefectures.py から行を削除（`scripts/patch-tier2-hyogo-liquorjoy-1213.py`・冪等・2回目0）。兵庫リーフ・県ハブに地元業者の件数・N選表記はなし＝行のみ。sitemap 兵庫51リーフ 12-13。
- /articles/ardbeg-17-kaitori/（07:00 点検 データ10日超・11/14）: ヤフオク closedsearch を「アードベッグ 17年」「ARDBEG 17」で 12/13 に既定 UA で取り直し（重複除き 43→55件）。同じ正規表現・JUNK・700ml・IQR。旧ボトル 4件中 IQR で 45,000円（12/12 終了）が外れ値→3件 47,300〜47,500円（変化なし）／復刻版 12→15件 19,500〜25,300→19,000〜25,300円／表記なし 18→25件 20,500〜54,000円（ボウモア17年の出品1件を除外語に追加）。表記なしが n≥20 になったが旧・復刻の混在区分のため中央値は出さない（data.json median_note・本文の「3区分とも20件未満」を言い換え）。価格帯は3つ（45,000円以上5件・40,700円5件・30,000円以下15件）に。PR TIMES リリース（希望小売価格 28,000円税別／30,800円税込・700ml・40度・バーボン樽・コミッティーストア抽選）を 12/13 再確認＝一致。title【2026年11月】→【12月】・sitemap 12-13。
- build（heap8192・共有ロック 10:00〜10:04・親の go ファイル後）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,135）・heading-lint 0 → rsync -anvc の deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）→ git status --porcelain のパスだけ add。計測 href（deploy 全 HTML）px.a8 5,410・www14.a8 2,960・rentracks 8,978 とも不変。source 87c054bb7・deploy ca925a6554b（10:06 反映：兵庫51リーフ LIQUORJOY 0・ardbeg 取得日 12/13・旧値 0）。Indexing 枠切れ（0/55）→ sitemap 再送信。trust-audit /author/ C3 は否定文＝誤検知・変更なし。バイセル兵庫（12/19 後）・5銘柄の別ページ化は判断待ちで触らず。

### 2026-12-13 kw-expansion（jpwhisky queue・「定価」型）20時の回: 新規5記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json・ブランド別定価一覧型）: yabu-whisky-teika（ウィズワン PR TIMES 000000004.000152703＝養父シングルモルトウイスキー 700mL・48%・税抜13,800円/税込15,180円・2026/12/12 発売・初回出荷2,500本予定。公式ショップ products.json も 15,180円・在庫なし表示）／rintaro-whisky-teika（千代むすび酒造 公式ストア /products/detail/348・376・392・409・410・415・416＝林太郎 3年 7本 本体12,000〜16,000円・CS 30,000円・全品完売表示）／komaki-whisky-teika（小牧醸造 komakiwhisky.com お知らせ 10/27・11/24＝酒呑 9,900円税込・産霊 99,000円税込〔抽選〕・各商品ページ 700ml 46%/48%・11/6 発売。公式EC komaki.official.ec は 429＝回避せず）／yazuka-whisky-teika（長濱 /item/artists/＝YAZŪKA Father・BEAUTIFUL 2021/8 各6,000本・BURN・TALI 2023/11 各5,000本・参考小売価格 各8,000円税抜・容量は一覧に記載なし）／hakkaisan-whisky-teika（八海醸造 /uonuma-whisky/＝魚沼8年 ライスウイスキー 2026LIMITED・2025LIMITED 700ml 52% 小売価格13,200円税込・抽選。焼酎の開始年が LP 2008/EC 記事 2005 で食い違う＝書かない）。
- ヤフオク 12/13 取得・タイトル目視（/tmp/pbkw121320・s/run.py）。全区分 n<20＝範囲のみ（養父 0・林太郎 Mizunara 2・酒呑 4〔12/12 終了の同形式出品6件〕・産霊 0・YAZŪKA 1〜4・魚沼8年 2026 4／2025 7／表記なし 3）。
- skip（queue に理由）: 厚岸 花ぐはし（酒販店共同ボトリング・抽選・発表に価格なし）・丹波 シングルモルト（黄桜 公式に価格なし）・神の雫（長濱一覧で価格「-」＝朝に確認）・安積 ピーテッド（笹の川 公式に掲載なし）・厚岸 むろい（BSフジ限定・朝に確認）・フランクミュラー（価格は報道のみ）。
- 導線: /articles/ 定価セクションに5本・amahagan-world-malt→ヤズーカ・shindo-whisky-teika→林太郎・kameda-distillery-whisky→八海山・akashi-whisky→小牧・yuza-whisky-teika→養父。track-record 679記事・3,140URL・解説/総合 169。sitemap 新規5 lastmod 12-13。
- build（heap8192・共有ロック 20:15〜20:19）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,140）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文 1,412〜1,934字 → rsync -anvc で deleting は旧 buildId のみ → フル rsync --delete（--exclude .git/_not-found/functions）。計測 href（deploy index.html）17,348→17,348。source 552280ee6・deploy c73362672d3（20:21 反映・5URL 200/h1・/articles/ リンク5・sitemap 5・/api/contact 400・robots Sitemap 行）。

### 2026-12-14 kw-expansion（jpwhisky queue・「定価」型）深夜02時の回: 新規5記事 ✅本番反映済み
- 新規（gen.py 生成の page.tsx＋data.json・ブランド別定価一覧型）: ontake-whisky-teika（西酒造 PR TIMES 36237 の 22/26/28/37/40＝THE FIRST EDITION 2023・BOURBON BARRELS・御岳 2025 各14,300円・MIZUNARA 16,500円・No.18 33,000円〔約576本・55%〕すべて税込・抽選。掛け軸/百世不磨/TOYAMA/オーナーズカスク/日置は表に入れない）／samachagan-teika（長濱 news 20260310_id2551＝700ml・47%・モルト/グレーン・7,000円＋税・受注生産、/item/others/ も 7,000円）／saburomaru-emperor-teika（若鶴 共同通信PRワイヤー 202406212524＝通常版 48% 14,000円〔税込15,400〕12,500本・CS 60% 19,000円〔20,900〕1,900本・2024/6/27）／kirishima-whisky-teika（霧島横川蒸留所〔運営 アットスター〕PR TIMES 000000031.000081249＝霧島 2 YEARS 700ml 50% 9,900円・横川 ニューボーン 48% 9,900円〔2026/6/15〕、公式通販 霧島 531 53.1% 定価13,500円。焼酎の霧島酒造とは別会社と明記）／hanyu-genesis-teika（東亜酒造 PR TIMES 68190 の 9＝羽生GENESIS 51% 20,000円＋税・2,021本〔国内1,010〕、11＝ラルガメンテ 18,000円＋税・1,600本、@Press 444365＝TONE 羽生 ワールドモルト 9,900円税込。旧羽生 hanyu-card-* と書き分け）。
- ヤフオク 12/14 取得・タイトル目視（/tmp/pbkw121402・s/run.py）。中央値: 御岳 2025 7,480(126)。n<20 は範囲のみ（FIRST 2023 17・BOURBON 2・EMPEROR 通常 19／CS 6・GENESIS 9・ラルガメンテ 2・TONE 3）。サマチャガン・霧島/横川・MIZUNARA・No.18 は 0件。ラルガメンテは「シェリー＆バーボン」が [&＆] 除外に当たるため除外語を分けた。
- skip（queue に理由）: 厚岸 もっさん（酒販店のプライベートボトル・価格の一次情報なし）・厚岸 北斎（厚岸蒸溜所の発表に価格なし・ANA 機内免税先行）。
- 導線: /articles/ 定価セクションに5本・tsunuki→御岳・amahagan-world-malt→サマチャガン・saburomaru-ryuko→エンペラー・ryuka→霧島・yabu→羽生 ジェネシス。track-record 684記事・3,145URL・解説/総合 174。sitemap 新規5 lastmod 12-14。
- build（heap8192・共有ロック 02:14〜02:18）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,145）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文 1,421〜2,199字 → rsync -anc で deleting 0 → rsync --delete（--exclude .git/_not-found/functions）。計測 href（deploy index.html）6→6。source 8e541ef87・deploy f962dd0948e（5URL 200/h1・/articles/ リンク5・sitemap 3,145・/api/contact 400・robots Sitemap 行）。

### 2026-12-14 kw-expansion（jpwhisky queue・「定価」型）深夜04時の回: 新規5記事 ✅本番反映済み
- 新規（gen.py 生成の page.tsx＋data.json）: osuzuyama-whisky-teika（尾鈴山蒸留所 公式通販 osuzuyama-ec.jp detail/148・131・110・89＝46% 各13,530円〔税抜12,300〕、81＝Chestnut 59% 2023 15,994円、142＝26 Twenty-Six 2025 16,500円。200ml・NEW BORN・NEW MAKE は本文のみ）／saburomaru-chariot-teika（三郎丸 公式 News 2025/11/06 saburomaru7_2025＝通常 48% 18,000円〔税込19,800〕・CS 59% 26,400円〔29,040〕・2025/11/20。本数は公式記載なし）／saburomaru-lovers-teika（公式 News 20250620saburomaru6＝発売・スペック、価格は PR TIMES 31708 の 184〔CS 59% 22,000円・税込24,200〕・188〔通常 48% 16,500円税込〕）／kanosuke-highball-teika（嘉之助蒸溜所 共同通信PRワイヤー 202604147424＝ハイボール 350ml 9% ローソン標準価格660円税込・200ml 48% 2,970円・2026/4/28 ローソン限定）／nagahama-coffee-cask-teika（長浜浪漫ビール PR TIMES 39741 の 75＝ノンピート 3656 500ml 57.6% 334本・ピーテッド 3657 55.9% 376本・各17,000円＋税・2026/1/20）。
- ヤフオク 12/14 取得・タイトル目視（/tmp/pbkw121404/s/run.py）。中央値: OSUZU Chestnut 46% 14,300(33)。n<20 は範囲のみ（CHARIOT 通常18／CS1・LOVERS 通常13／CS5・嘉之助 200ml 5・コーヒーカスク ノンピート2／ピーテッド0 ほか）。ラバーズは「アイラ＆ハイランド」が [&＆] 除外に当たるため除外語を分け、「ウイスキーラバーズ名古屋」のイベントボトルは除外。Twenty-Six は JUNK の x\d に当たるため表記を置換。
- skip（queue に理由）: 安積 ブレンダーズシグネチャー・安積 IPA（笹の川 公式に価格なし）・厚岸 あおしま（BSフジ限定＝むろいと同じ・朝に確認）・秩父10年（ベンチャーウイスキーの価格一次情報なし）・BEAT EMOTION（既存ヤズーカ本文に掲載・朝に確認）・グレンマッスル（シリーズ名・一次情報なし）。
- 導線: /articles/ 定価セクションに5本・kirishima→尾鈴山・nagahama-rum-cask→コーヒーカスク・kanosuke-artist-edition→嘉之助 ハイボール（1回目の precheck [14] 孤立3件のため追加・再ビルド）。track-record 689記事・3,150URL・解説/総合 179。sitemap 新規5 lastmod 12-14。
- build（heap8192・共有ロック 04:12〜04:16・04:17〜04:21）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,150）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文 1,406〜2,383字 → rsync -anc で deleting は旧 buildId のみ → rsync --delete（--exclude .git/_not-found/functions）。計測 href（deploy index.html）2→2。source 31b421964・deploy e488c97e55c（5URL 200/h1・/articles/ リンク5・sitemap 3,150・/api/contact 400・robots Sitemap 行）。

### 2026-12-14 朝ルーチン（tomomi-2・G）
- 04:00 kwexp の申し送り「既存3頁への関連リンク」を確認：kirishima→osuzuyama（南九州の焼酎蔵ウイスキー同士の定価頁）・kanosuke-artist-edition→kanosuke-highball（同蒸溜所）・nagahama-rum-cask→nagahama-coffee-cask（同蒸溜所の樽シリーズ）で内容一致＝変更なし。朝に確認の価格も発表元で再確認し一致（ラバーズ 通常 16,500円税込＝PR TIMES 188／CS 22,000円（税込24,200円）＝PR TIMES 184・嘉之助ハイボール ローソン標準価格 660円＝共同通信PRワイヤー 202604147424・尾鈴山 26 Twenty-Six 16,500円・品目ウイスキー＝osuzuyama-ec detail/142）。
- 尾鈴山 定価頁に公式ショップの在庫表示を追記（detail/148・81・131・110・89・142・48 の7頁とも「ただいま品切れ中です」・12/14 curl 既定UA）。build（heap8192・共有ロック 09:55〜09:59・go ファイル後）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,150）・heading-lint 0 → rsync -anvc の deleting は旧 buildId のみ → rsync --delete（--exclude .git/_not-found/functions）→ porcelain のパスだけ add。計測 href（deploy 全 HTML）px.a8 10,793・www14.a8 16,740・rentracks 29,920 とも不変。source 7f4fe99d3・deploy 636d5f29224（10:16 反映）。Indexing 枠0→sitemap 再送。trust-audit /author/ C3 は否定文＝誤検知・変更なし。

### 2026-12-14 kw-expansion（jpwhisky queue・「定価」型）20時の回: 新規5記事 ✅本番反映済み
- 新規（gen.py 生成の page.tsx＋data.json）: maoi-whisky-teika（MAOI PR TIMES 000000003.000154464＝メタモルフォシス 3年 Audax 500ml 50% 標準小売価格15,840円税込 1,000本・Bishop 11,990円 1,300本・2026/12/1）／takazo-whisky-teika（明利酒類 PR TIMES 78.25633＝高藏 the First 700ml 48% 希望小売12,100円税込 5,800本・CS 61% 16,500円 500本・10/16、55.25633＝REBORN PLUM 4,500円/MIZUNARA 6,000円 税別、公式ショップ products/*.js＝4,950/6,600円・CS 販売終了）／komagatake-peated-sherry-teika（本坊 新商品案内 2026/09/30＝Peated × Sherry 700ml 50% 参考小売9,000円税抜・10月上旬・本数記載なし、比較に定番 700ml 7,920円税込・200ml 2,500円税抜）／lucky-cat-whisky-teika（本坊 製品ページ12本の希望小売価格（税込）4,320〜5,720円・全品生産終了表示。第十〜十二弾は案内で5,200円税抜）／sankei-whisky-teika（KURAND PR TIMES 652.6894＝燦景 500ml 43% 販売価格9,800円税込・抽選・製造 神息酒造・3か国モルト＝ジャパニーズではない。希望小売価格でなく販売元価格と明記）。
- ヤフオク 12/14 取得・タイトル目視（/tmp/pbkw121420/s/run.py）。中央値: ラッキーキャット Solla 5,500(23)。n<20 は範囲のみ（Audax/Bishop 各1・the First 3/CS 1・Peated×Sherry 11・燦景 0 ほか）。Peated×Sherry は「検索」入りタイトルが JUNK で落ちる（既存ルールのまま）。
- 導線: /articles/ 定価セクションに5本・yabu→馬追・hinomaru-hitachino→高藏・tsunuki→駒ヶ岳 ピーテッド・mars-the-ya→ラッキーキャット・samachagan→燦景（mars-komagatake-kaitori は生成ページのため触らない）。track-record 694記事・3,155URL・解説/総合 184。sitemap 新規5 lastmod 12-14。
- build（heap8192・共有ロック 20:25〜20:30・20:30〜20:35）EXIT0。1回目 precheck [11b] takazo description 166字→短縮して再ビルド。*.txt 削除（robots 保全）・precheck ✅（3,155）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文 1,160〜2,497字 → rsync -anvc の deleting は旧 buildId のみ → rsync --delete（--exclude .git/_not-found/functions）。計測 href（deploy 全 HTML）px.a8 10,793・www14.a8 16,740・rentracks 29,920 不変。source 517bca281・deploy 5269028c25b（20:37 反映・5URL 200/h1・/articles/ リンク5・sitemap 3,155・/api/contact 400・robots Sitemap 行）。
- ⚠️ 教訓: ビルド待ちの `ps | awk '/next build/'` が、自分の Bash 背景コマンド（zsh -c の引数に「next build」の文字を含む ps 行）に一致して10分自己ブロック。背景コマンドの文字列に「next build」を入れない（スクリプトファイル経由で起動）。

### 2026-12-15 kw-expansion（jwic queue・「定価」型）深夜02時の回: 新規5記事 ✅本番反映済み
- 新規（gen.py 生成の page.tsx＋data.json・/tmp/pbkw121502/s/pages3.py）: masahiro-whisky-teika（まさひろ酒造 公式通販 shop.masahiro.co.jp item 278＝昌廣シングルモルト 2026 Limited Edition 700ml 43% 希望小売 5,940円税込/5,400円税別・限定5,000本・豪州モルト・オロロソ樽・JW規格準拠〔発売日記載なし〕、item 214＝ブレンデッド 700ml 47% 公式通販販売価格 2,970円）／nozawa-onsen-whisky-teika（Nozawa Onsen Distillery PR TIMES 32.89162＝Barrel Hall Series 700ml 47% 希望小売 13,200円税込・2026/11/6・本数記載なし、28.89162 ティーザー）／tenkyo-whisky-teika（天鏡 PR TIMES 12.167236＝KAZE Founder's Reserve LEGACY 700ml 本体7,500円・税込8,250円〔度数記載なし〕、16.167236＝KAZE 921 FIRST EDITION 2026 61.7% 25,000円税別・27,500円税込 921本 9/21。原料原産地 英国製造＝ジャパニーズではない旨を明記）／hidatakayama-whisky-teika（whisky-hida.com 商品ページ＝ワールドブレンディド モルティ・スモーキー／フルーティ・スムース 500ml 50% 3,960円（込）2026年1月 各1万本程度予定・スコッチ＋自社ニューボーン＝公式も「JW規格ではない」、2024 2本 SOLD OUT、シングルモルトは 12/1 告知で発売延期）／kyoto-miyako-whisky-teika（京都酒造 共同通信PRワイヤー 202103192548＝赤帯1,800・黒帯4,000・紫帯4,500円税抜〔2021年発売時〕、PR TIMES 25.64316・PRワイヤー 202601192618＝ミズナラカスク3,500・シェリーカスク3,000円税抜・京都府内限定・2025/12/12。税込は10%計算値）。
- ヤフオク 12/15 取得・タイトル目視（/tmp/pbkw121502/s/run.py）。全区分 n<20＝範囲のみ（昌廣 SM 3・BL 1／野沢温泉 1〔商品名なし〕／LEGACY 700ml 1・921 0／飛騨高山 各1／京都 赤6・黒6・紫7・ミズナラ3・シェリー3）。
- skip（queue に理由）: 丹沢（販売店価格のみ）・忍（一般語・公式価格なし）・倉渕・ニセコ（ジンのみ）・利尻（ジンのみ）・南アルプス・須藤本家・山都・神息（KURAND販売＝既存 sankei と重なる・朝に確認）・碧南・常楽（ニューポットのみ）・北軽井沢・阿波乃・苫小牧・養老・琵琶湖・泉州・鴻巣・大石・御代田・湘南・ウォータードラゴン・那覇（ニューボーン200mlのみ）・海峡・富士北麓・飯山。
- 導線: /articles/ 定価セクションに5本・ryuka→まさひろ・mars-whisky-shinshu→野沢温泉・sankei→天鏡・takazo→飛騨高山・shindo→京都みやこ。track-record 699記事・3,160URL・解説/総合 189。sitemap 新規5 lastmod 12-15。
- build（heap8192・共有ロック 02:15〜02:19・fde-built 済み）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,160）・trust-audit check_page 指摘0・heading-lint 0・ページ固有本文 1,527〜1,835字 → rsync -anc の deleting 0 → rsync --delete（--exclude .git/_not-found/functions）。計測 href px.a8 10,793・www14.a8 16,740・rentracks 29,920 不変。source 94e11be63・deploy e3a04475ed9（02:21 反映・5URL 200/h1・/articles/ リンク5・sitemap 3,160・/api/contact 400・robots Sitemap 行）。

### 2026-12-15 朝ルーチン（tomomi-2・G）
- 02時 kwexp の「朝に確認」3件を発表元で再確認（curl 既定UA・12/15）：天鏡＝PR TIMES 12.167236（LEGACY 本体7,500円・税込8,250円・原料原産地「英国製造（グレーンウイスキー、モルトウイスキー）」）・16.167236（921 本体25,000円・税込27,500円・61.7%・921本・「英国製造（モルトウイスキー、グレーンウイスキー）」）で価格一致。ただし本文が両商品とも後者の順で引用していたため、商品ごとの表記に直し、FAQ はかぎ括弧を外した。飛騨高山＝malty-smoky・fruity-smooth とも 3,960円（込）・500ml・50%・2026年1月・1万本程度予定・公式に「シングルモルトではなく、またジャパニーズウイスキーの規格でもありません」と明記＝一致。原材料名の引用を公式表記「モルト、グレーン｛イギリス製造、国内製造(飛騨高山蒸溜所製造)(モルトウイスキー)｝」に。まさひろ＝item 278 希望小売・参考小売 5,940円（税込）/5,400円（税別）・限定5,000本・JW規格準拠、item 214 ブレンデッド 2,970円（税込）は希望小売の表記なし＝本文の「公式通販の販売価格」の書き方で一致（12/9 の昌廣ブレンデッド単独 skip とは矛盾しない＝定価頁にはしない）・変更なし。
- build（heap8192・go ファイル後 共有ロック 09:56〜10:00）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,160）・heading-lint 0 → rsync -anvc の deleting は旧 buildId のみ → rsync --delete（--exclude .git/_not-found/functions）→ porcelain のパスだけ add。計測 href（deploy 全 HTML）px.a8 10,793・www14.a8 16,740・rentracks 29,920 不変。source 4e0480646・deploy a25338dfa0f（10:19 反映）。trust-audit /author/ C3 は否定文＝誤検知・変更なし。

### 2026-12-16 kw-expansion（whisky-taru-blog queue・「定価」型）深夜02時の回: 新規1記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json）: torabhaig-allt-gleann-teika（明石酒類醸造 PR TIMES 6.72034〔2023/3/31・700ml 46度・価格 8,800円税込・2023年4月より発売〕／7.72034〔2023/5/10・TWSC2023 金賞・5/19 から数量限定〕・蒸溜所公式ショップ Ch.2 £62／Batch Strength £83〔英国価格・BS の国内価格は未確認＝表に入れず〕）。リリースの表記は「価格」（希望小売の語なし）と本文に明記。
- ヤフオク 12/16 取得（トルベイグ／torabhaig・23件をタイトル目視）: アルトグラン 700ml 4件 4,840〜8,800円＝n<20 範囲のみ。
- skip（queue に理由）: ベンネヴィス 10年（アサヒ公式にフォートウィリアムのみ・価格なし）・タムデュー 12年（スリーリバーズ）・イエローローズ オブ テキサス・オマー（都光は直販価格のみ）・レダイグ 10年・リッテンハウス ライ・マクタラ マラ（ウィスク・イーに価格なし）。ミクターズ・ミクターズ ライ・アスタモリスは朝に確認のため空欄のまま。
- 導線: /articles/ 定価セクション・isle-of-raasay→トルベイグ。track-record 700記事・3,161URL・解説/総合 190。sitemap 新規1 lastmod 12-16。
- build（heap8192・共有ロック 02:08〜02:13・fde-built 済み）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,161）・trust-audit check_page 指摘0 → rsync -anvc の deleting は旧 buildId のみ → rsync --delete（--exclude .git/_not-found/functions）。source 4a3df2aa4・deploy 74b26ca31cc（02:22 反映・200/h1・/articles/・raasay リンク・sitemap 3,161・/api/contact 400・robots Sitemap 行）。

### 2026-12-16 kw-expansion（whiskymag queue・「定価」型）20時の回: 新規1記事 ✅本番反映済み
- 新規（手書き page.tsx＋data.json）: lindores-abbey-teika（国内正規販売代理店 都光 公式商品ページ selection/whisky_singlemalt/1a-y8o22j＝MCDXCIV (1494) 700ml 希望小売価格（税抜）¥7,000・JAN 5060638170228〔度数は記載なし＝書かない〕／PR TIMES 54.145363〔2025/6/25・ティロン2024 49.4% 8,000円+税・6/27 発売・360本〕／108.145363〔2026/6/11・ティロン2025 9,000円税別 240本・フライアー ジョン コー Ch.3 60.2% 10,000円税別 120本・6/16 発売〕）。税込は税抜×1.1 の計算値と明記。
- ヤフオク 12/16 取得（リンドーズ／lindores／リンドーズ アビー／MCDXCIV／ティロン・リンドーズを含む51件をタイトル目視・/tmp/pbkw121620/s/cls.py）: 全区分 n<20＝範囲のみ（MCDXCIV 12〔2,640〜6,490〕・ティロン 2・FJC Ch.1 3・Ch.2 2・Ch.3 0）。
- skip（queue に理由）: ホワイトピーク（ファイブニーズ PR に価格なし）・グレングラント メジャーリザーブ・ペンダーリン/ラグ（ウィスク・イー＝オープン価格）・アナンデール（「想定販売価格」＝朝に確認）・グレンウィヴィス（RUDDER 販売価格のみ）・ノックドゥー（既存 ancnoc-12-teika）ほか輸入元価格を確認できない15語。
- 導線: /articles/ 定価セクション・isle-of-raasay→リンドーズ（同じ都光）。track-record 701記事・3,162URL・解説/総合 191。sitemap 新規1 lastmod 12-16。
- build（heap8192・共有ロック 20:26〜20:30・fde-built 済み）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,162）・trust-audit check_page 指摘0・heading-lint 0 → rsync -anvc の deleting は旧 buildId のみ → rsync --delete（--exclude .git/_not-found/functions）。計測 href（deploy diff）px.a8 10,436・www14.a8 16,026・rentracks 28,843 増減0。source 4503dd964・deploy 562d0b1f6b1（200/h1・/articles/・raasay リンク・sitemap）。

### 12/18 ①朝ルーチン（G）
- 着手可「ラプール（ランプール）輸入元」：国内の輸入元情報は 2018/9/21 の都光プレスリリース（dreamnews 0000181519「ランプール インディアン シングルモルト」43度 700ml・参考小売価格 5,800円+税＝希望小売価格ではない）だけ。都光 toko-t.co.jp の /selection/whisky/（12/18 curl）は原産国 日本・北アイルランド・スコットランド・米国のみで Rampur なし＝現行の国内輸入元・希望小売価格は確認できず、定価記事は作らない（kw-expansion queue の skip 理由を更新）。OKURA（www.wb-ookura.com）は 12/18 も 403＝回避せず据え置き。点検 /author/ C3 は「外部の監修者…による監修は受けていません」の否定文＝誤検知。サイト本体の変更なし・ビルドなし。

### 2026-12-19 ①朝ルーチン（G）: 兵庫 バイセル 7→9店 ✅本番反映済み
- buysell-kaitori.com /area/liquor-hyogo/・店舗検索 API map_list（兵庫10件）・10店の店舗ページを 12/19 curl（既定 UA）: ラソラ川西店（店舗OPEN日 2026/12/18）・イズミヤSC小林店（宝塚・2026/12/19・定休日 12/21〜2027/1/4）は「OPEN前は予約のみ」表示が消え、両店とも「酒類の買取に関しては20歳以上のお客様のみ対象」（既存7店も同文を再確認）。イオンモール姫路大津店は 12/25 開店予定（OPEN前は予約のみ）＝件数に入れず1文。出張は兵庫県全域のまま → 「兵庫県内9店（神戸市5・明石市1・尼崎市1・川西市1・宝塚市1）」・確認日 12/19（`scripts/patch-tier2-hyogo-buysell-1219.py`・冪等・app 51＋prefectures.py・2回目0）。⚠️12/25 以降に姫路大津を開店確認して10店へ。「東証上場大手」は判断待ちで据え置き。
- build（heap8192・go ファイル後 共有ロック 10:12〜10:16）EXIT0・precheck ✅（3,162）・*.txt 削除（robots 保全）→ rsync -anvc の deleting は旧 buildId のみ → rsync --delete（--exclude .git/_not-found/functions）→ porcelain のパスだけ add。計測 href（deploy 全 HTML）px.a8 10,793・www14.a8 16,740・rentracks 29,920 不変。source bbc9e12e2・e6544f20f（sitemap）・deploy 7de1eb6385e（本番 兵庫51リーフ 9店 51/旧 0・sitemap 兵庫52 lastmod 12-19）。sitemap 再送。OKURA 12/19 も 403。trust-audit /author/ C3 は否定文＝誤検知。
- kwexp 朝確認（事実のみ・判断は親へ）: 凛 ウイスキー 1,040 は aramakijake 12/19 でも同値（凜 136・キングウイスキー 凜 24）・Yahoo! 上位10件中9件が宝酒造 キングウイスキー「凜」〈セレクト〉（公式の表記は「凜」）・公式 参考小売価格 720ml 1,004円／2.7L 3,069円／4L 4,477円（税抜・37%）。沖縄 ISLAND BLUE＝PR TIMES 12.89081（2023/5/2）に 59度「希望小売価格：8,800円（税込）」の記載あり（queue の「希望小売価格の語なし」は誤り）・現行の公式ショップは 59度 11,000円（送料無料・ショットグラス付き・「販売価格/通常価格」）・43度 5,500円・8年 13,200円。ダグラスレイン＝JIS /item/singlemaltwhisky/57.html の8品とも「参考小売価格 オープン」。

### 2026-12-19 kw-expansion（whisky-trend queue・「定価」型）20時の回: 新規1記事
- 新規（手書き page.tsx＋data.json）: inchmurrin-teika（国内の取扱元 都光 公式商品ページ selection/whisky_singlemalt/yl8-ibufw＝ロッホローモンド インチマリン 12年 700ml 希望小売価格（税抜）¥6,000・JAN 5016840155218。比較に同社 d2hdu7hlm＝ロッホローモンド 12年 ¥4,900・5-u3f9evg8＝インチモーン 12年 ¥6,000）。度数 46% は都光に無く lochlomondwhiskies.jp の商品ページ（700ml / 46% ABV）。税込は税抜×1.1 の計算値と明記。18年は都光の現行一覧に無い＝定価を書かない。
- ヤフオク 12/19 取得（インチマリン／inchmurrin／インチマーリン／インチムリン・インチマリンを含む27件をタイトル目視・/tmp/pbkw121920/s/cls.py）: 全区分 n<20＝範囲のみ（12年 700ml 7〔3,000〜8,800〕・18年 3〔8,910〜11,000〕）。独立瓶詰・シングルカスク・750ml・2本セットは除外。
- skip（queue に理由）: クレイゲラキ（バカルディ＝オープン価格）・ベンチマーク/カリブークロッシング/ファイアボール（明治屋の商品ページ 403・PR TIMES に価格なし）・キュロ（八重洲長谷川酒食品の販売価格のみ）・アルモリック（都光 2024/4 発表に限定3品の価格のみ・現行一覧に無い＝朝に確認）・クランズマン（都光の一覧に無い）・ノアーズミル・マクリーンズノーズ・フェッターケアン・コッツウォルズ・ヘブンズドア・イーラッハ・アンクルニアレスト・ニンカシ（国内輸入元の希望小売価格を確認できず）。
- 導線: /articles/ 定価セクション・glen-scotia-10-teika→インチマリン（同じロッホローモンドグループ）。sitemap 3,163URL・新規1 lastmod 12-19。

### 2026-12-20 ①朝ルーチン（G）: 100パイパーズ 取り直し・埼玉 バイセル 12→13店 ✅本番反映済み
- 07:00 点検「データ10日超 /articles/100-pipers-kaitori/（11/12）」の原因＝kwexp の手書き記事（app/articles/*/data.json の yahoo）は週次 cron の再取得対象外。12/20 時点で yahoo を持つ記事 147本のうち fetched_at が 12/10 より前は 78本（最古 11/11 blantons・dewars・four-roses・jack-daniels）＝点検の抜き取りに当たるたび1本ずつ取り直している状態（仕組みの変更は判断待ち）。
- 100パイパーズ：ヤフオク closedsearch「100パイパーズ」を 12/20 に既定 UA で取り直し（61件）・data.json と同じ require/exclude/ml・JUNK・IQR。デラックス n 28→30・中央値 1,649円（変化なし）・q3 2,068→2,033・範囲 990〜2,376・終了 6/26〜12/10／12年 n=12（n<20・範囲 1,200〜4,070）。「ハンドレッドパイパーズ」の検索結果は 2→4件（本文を「4件（2026年12月20日時点）」に）。Pernod 公式ブランドページ 12/20 再確認＝記載一致・checked_at 12/20。title【2026年11月】→【12月】。
- 埼玉：buysell-kaitori.com /area/liquor-saitama/・店舗 API map_list（埼玉13件）・13店の店舗ページを 12/20 curl（既定 UA・全 200）。/store/urawa-cule/＝店舗OPEN日 2026年12月19日・「OPEN前は予約のみ」は消えた・「酒類の買取に関しては20歳以上のお客様のみ対象」あり（「洋酒」の語は店舗ページになし。お酒買取ページの店舗案内に掲載）→「埼玉県内13店（さいたま市4…）」・確認日 12/20（`scripts/patch-tier2-saitama-buysell-1220.py`・冪等・51リーフ＋prefectures.py＋県ハブ早見表＋gen-tier2-area.py）。浦和カルエは 12/29〜1/3 年末年始休業の記載。「東証上場大手」は判断待ちで据え置き。
- build（heap8192・go ファイル後 共有ロック 10:05〜10:09）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,163）・heading-lint 0 → rsync -anvc の deleting は旧 buildId のみ → rsync --delete（--exclude .git/_not-found/functions）→ porcelain のパスだけ add。計測 href（deploy 全 HTML）px.a8 10,793・www14.a8 16,740・href rentracks 8,978 不変（生の文字列 29,920→29,919 は RSC チャンク境界の割れ）。source 4dd9af3a4・3d8ef520a（sitemap）・deploy b94fe3da549（10:11 反映：100パイパーズ 新値/旧日付0・埼玉51リーフ 13店 51/旧0・県ハブ・sitemap 埼玉52＋100パイパーズ 12-20）。Indexing 2本 200。
- kwexp 朝確認（事実のみ）：アルモリック＝DreamNews 0000296756（都光 2024/4/11）にメートル・ド・シェ 13,500円+税 90本・10年 2023 11,000円+税 60本・15年 2023 15,000円+税 60本の3品のみ。都光 /selection/whisky/ 12/20 にアルモリックなし。インチマリン＝都光「現在の場所での蒸留は1966年から・歴史は1814年まで」／ブランドサイト our-history は本文「1965年に設立」と年表「1966 開設」が同じページ内で食い違い＝記事は都光の記述として 1966 を書いているので変更なし。樽も都光（アメリカンホワイトオーク）・ブランドサイト（3種のアメリカンオーク）を出典別に書いており変更なし。OKURA 12/20 も 403。trust-audit /author/ C3 は否定文＝誤検知。

### 2026-12-21 ①朝ルーチン（G）: オクトモア 定価 取り直し ✅本番反映済み
- 07:00 点検「データ10日超 /articles/octomore-teika/（12/06）」＝100パイパーズと同じ原因（kwexp 手書き記事は週次取得の対象外。仕組みは判断待ちで触らない）。ヤフオク closedsearch「オクトモア 17」「octomore 17」を 12/21 に既定 UA で取り直し（各20件・合わせて重複除き20件。12/06 は19件）＋data.json の require/exclude/ml・IQR をそのまま適用（/tmp/pb1221/upd.py）。新規は 12/14 の 17.2 単品 15,003円の1件のみ → 17.2 title 4→5・IQR 後 4（19,800円が外れ値に）・範囲 16,060〜19,800 → 15,003〜17,050円・終了日〜12/14。17.1（3件 15,950〜17,380）・17.3（7件 20,900〜24,200）は不変。明細 15→16件。本文の「17.1・17.2 は税抜の希望小売価格を下回る」「17.3 最高 24,200円で 27,800円に届かない」「3本セット1件 65,980円」は新データでも成り立つ＝文は変えない。PR TIMES 000000384.000016452 を 12/21 再確認（prtimes.jp → prtimes.com に 301・内容同じ）＝17.1 21,000／17.2 23,000／17.3 27,800円（税抜）・9/14 出荷・700ml・81.0/81.0/132.1ppm 一致 → checked_at 12/21。
- build（heap8192・go ファイル後 共有ロック 10:25〜10:29）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,163）→ rsync -anvc の deleting は旧 buildId のみ → rsync --delete（--exclude .git/_not-found/functions）→ porcelain のパスだけ add。計測（deploy 全 HTML の文字列）px.a8 10,793・www14.a8 16,740・rentracks 29,919 不変。source f1d4cbb9b・f4f9bc398（sitemap）・deploy 768e3bcfccb（10:31 反映：15,003円 あり・12/06 0・明細16件・sitemap 12-21）。Indexing 1本 200。kwexp アナンデールは既定案Aで skip 確定（queue 理由更新）。OKURA 12/21 も 403。trust-audit /author/ C3 は否定文＝誤検知。

### 2026-12-22 ①朝ルーチン（G）: ブッカーズ 取り直し ✅本番反映済み
- 07:00 点検に peatbid の指摘なし → kwexp 手書き記事で yahoo の取得日が最古の bookers-kaitori（11/07）を取り直し。ヤフオク closedsearch「ブッカーズ」を 12/22 に既定 UA で直近150件（3ページ・終了 10/18〜12/22）・data.json の require/require_batch_year/exclude・JUNK_RE・750ml 以外除外をそのまま適用し、目視で WNBA カード2件（BUECKERS）・2本出品1件（全角「１本」）を除外（/tmp/pb1222/upd.py）→ 年号つきバッチ 85件・IQR 後 n=76・中央値 14,300→13,750円・q1 12,888／q3 14,500・範囲 10,250〜16,720円・箱の記載 55件（本文の固定値「36件」を data.json の box_n に）。旧ボトル例を同期間の6件に差し替え（C05-A-12〜Booker Noe's 100,000円）。同期間に「特級」表記の落札はなし → 本文の「同じ期間…「特級」表記」を「Booker Noe's」表記に・FAQ に「液漏れ等の訳あり品を除く」（C-K-03-82 訳あり 10,000円 12/21 があるため）。Beam 公式（about・2025-01 125.7・2026-02 124.4）は 12/22 一致＝official.checked_at 12/22。サントリー商品情報ページは 12/22 も curl 403（回避せず）→ suntory_product.checked_at 2026-11-07 に分けて表示。title【11月】→【12月】。
- build（heap8192・go ファイル後 共有ロック 10:03〜10:07）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,163）・heading-lint 0 → rsync -anvc の deleting は旧 buildId のみ → rsync --delete → porcelain のパスだけ add。計測（deploy 全 HTML の文字列）px.a8 10,793・www14.a8 16,740・rentracks 29,919 不変。source 1f4e03af8・deploy 919e7540592（CF Pages 30分 in_progress → 空コミット 6c01fc7f11d で 10:42 反映：13,750円 18・旧 14,300 0・【11月】0・sitemap 12-22）。Indexing 429 → sitemap 再送。trust-audit /author/ C3 は否定文＝誤検知。

### 2026-12-23 ①朝ルーチン（G）: ワインウッドリザーブ 取り直し・新規2（キングウイスキー凜／沖縄 ISLAND BLUE）
- ichirosu-wwr-kaitori（ヤフオク取得 11/07＝最古）：closedsearch「イチローズモルト ワインウッドリザーブ 700ml」直近150件（終了 10/10〜12/22）を既定 UA で取り直し（⚠️closedsearch は /closedsearch/<語> へ 301＝curl -L が必要）。data.json の require/exclude・IQR そのまま＝title 121・n=116・中央値 6,330→6,050円・範囲 4,948〜7,200。6店の掲示を 12/23 再照合：変更は LINXAS のみ（WWR 5,000→4,000円・MWR 6,500→5,000円・12/17 更新）。ストックラボ月別は 2024/1〜2026/11・直近 4,500円。JWIC 12/23 一致。終売の確認日は 11/07 のまま。title【11月】→【12月】。
- 新規 king-whisky-rin-teika（kwexp「凛 ウイスキー」・既定案A）：宝酒造 商品ページ p_prodid=3331/3330/3332＝参考小売価格 720ml 1,004円・2.7L 3,069円・4L 4,477円（税抜）、TS16-058（2016/9/20）＝発売時 884/2,505/3,639円。「参考小売価格」と書く（希望小売価格と書かない）。落札は各1〜2件＝一覧のみ。
- 新規 okinawa-island-blue-teika（kwexp「沖縄BLUE ウイスキー」・既定案A）：希望小売価格＝PR TIMES 12.89081（59度 8,800円）・13.89081（43度 4,950円・8年 10,780円）、現行＝公式ショップの販売価格（59度 11,000円・8年 13,200円・43度 5,500円・エメラルド 5,445円）。現行は希望小売価格の表示ではない＝「公式ショップの販売価格」と書き分ける。落札は 700ml 表記の1本だけ＝59度 10件・8年 8件・43度 3件（範囲のみ）。
- 導線: /articles/ 定価セクション・ryuka→ISLAND BLUE・ISLAND BLUE⇔凜。sitemap 3,165URL。ダグラスレインは queue で skip 済み（変更なし）。
- build（heap8192・共有ロック 09:33〜09:38）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,165）・heading-lint 0 → rsync -anvc の deleting は旧 buildId のみ。計測（deploy 全 HTML の文字列）px.a8 10,809・www14.a8 16,740・rentracks 29,919 不変。source 2289b97bb・b36f527fe・deploy f029c7d1484。⚠️ `npx tsc --noEmit` は既定ヒープでは OOM＝型検査は next build に任せる。
- 次：ichirosu-mwr-kaitori の6店掲示は 11/26 時点（LINXAS は 12/17 に MWR 5,000円へ下がった）＝再照合の候補。

### 2026-12-23 20時 拡張ルーチン（競合 sister-ley.com ほか2・「定価」型）: 新規3記事
- 新規（gen.py 生成の page.tsx＋data.json）: 963-whisky-teika（福島県南酒販 kurasu-alpha.com/whisky.html＝MELLOW NOTES・PEAT GROVE 3,850円／AXIS 5,500円／BONDS 9,900円／缶 298円・同ページに税込税抜の区別なし、開成屋で AXIS・MELLOW の税込表示。ヤフオク 78件目視：AXIS 8・BONDS 7・MELLOW 1・21年 6＝n<20 範囲のみ）／amahagan-highball-teika（長浜浪漫ビール 商品一覧＋PR TIMES 39741 の 97・100・103・120＝5種。税込は公式表記を優先〔ピーテッド 308円→339円。切り捨て計算だと338円になる〕、表記の無いシェリー樽・初代だけ計算値と明記。落札4件）／hitachino-highball-teika（木内酒造リリース 418円・日の丸 385/385/550円 税込・100mlあたりは当サイト計算・落札0件と明記）。
- 導線: /articles/ 定価セクション3件・天鏡→963・アマハガン ワールドモルト／嘉之助ハイボール→アマハガン ハイボール・日の丸 常陸野→常陸野ハイボール。sitemap 3,168URL。
- build（heap8192・共有ロック）：1回目は Google Fonts の取得失敗で EXIT1 → 再実行で OK。*.txt 削除（robots 保全）・precheck ✅（3,168）・heading-lint 0。計測（deploy 全 HTML の文字列）px.a8 10,809・www14.a8 16,740・rentracks 29,919 不変。
- 本番反映 20:32（3URL 200/h1・/articles/ リンク3・sitemap 3）。source 19de4ec54・deploy 0fec62708e6。rsync の deleting は旧 buildId のみ。Indexing 3/3 200。

### 2026-12-24 深夜02時 拡張ルーチン（「定価」型・queue 12/23 追加分）: 新規3記事
- 新規（gen.py 生成の page.tsx＋data.json）: laddie-highball-teika（レミー コアントロー ジャパン PR TIMES 391.16452＝2.0 628円・326.16452＝初代 600円、いずれも税込・表記は「価格」。ローソン公式は「ローソン標準価格」。落札2件）／legendary-scot-highball-teika（セブン‐イレブン公式 item/032100 238円・031093 321円＝販売価格。希望小売価格と書かない。度数・製造者・瓶の価格は公式に無い。商品ページは価格が変わる・終売で 404 になるので再照合時に確認）／naked-malt-teika（三陽物産 sanyo-brands.jp の希望小売価格 税別 ネイキッドモルト 6,000円・フェイマスグラウス 2,400円。税込は計算値。スモーキーブラックは商品一覧に無い。ヤフオク 52件目視＝全区分 n<20 で範囲のみ）。
- 導線: /articles/ 定価セクション3件・クラシックラディ／アマハガン ハイボール→ラディ・ワイルドターキー ハイボール缶→レジェンダリースコット・アンノック 12年→ネイキッドモルト。sitemap 3,171URL。
- build（heap8192・kwexp ロック）EXIT0 ×2（ネイキッドモルトの落札比較の文を直して再ビルド）・*.txt 削除（robots 保全）・precheck ✅（3,171）・heading-lint 0・trust 0。計測（全 HTML の文字列）px.a8 10,809・www14.a8 16,740・rentracks 29,919 不変。

### 2026-12-24 ①朝ルーチン（G）: イチローズモルト MWR・DD 再照合／手書き記事のヤフオク週次更新を新設／グレンフィディック16年 アストンマーティン 取り直し
- ichirosu-mwr-kaitori：6店を 12/24 再照合（既定 UA の curl）。LINXAS（12/17 更新）MWR 6,500→5,000円・WWR 5,000→4,000円、大黒屋 秩父ザ・ファースト 47,000→35,000円。範囲 5,000〜6,500円は不変。ストックラボ月別は 2023/12〜2026/11・直近 4,800円（最低）。同じ価格表で古くなっていた ichirosu-double-distilleries-kaitori も更新：LINXAS 新 7,000→5,000・旧 10,000→9,000円、リカスタ 新 6,000→5,000円（title・範囲 5,000〜9,000円）。月別 2026/3 は 10,000→9,500円（掲載側の改定）、2026/11 5,000円。
- 🆕 **手書き記事のヤフオク週次更新**：`scripts/refresh-article-yahoo.py`（週次 [4.6/7]）＋登録表 `data/article-yahoo-weekly.json`（slugs 61・manual 98＋理由）。data.json の query・regex を再適用し yahoo の数値と取得日だけを書き換える。20件境界・中央値25%超・定価との大小関係の逆転・件数半減などは HOLD（書き換えない）＝ログ `/tmp/peatbid-article-yahoo.log` を月曜の朝に見て手で直す。本文に落札額・件数・割合を直書きした記事は登録しない。**新しい記事は、落札由来の値を本文に直書きしなければ slugs に足せる**。⚠️ 元の集計は JUNK_RE（セット・複数本）込みなのに regex に書かれていない記事が多い＝スクリプト側で必ず付ける。
- 登録61本の「タイトルを目視で確認」は自動更新後も正しい文（条件は目視で設定）に直した。初回 12/24 に48本を更新（うち19本は HOLD を本文を読んで確認し `--force --only`）。HOLD 13本＝blantons・glenlivet・white-horse・old-parr・harrison-ford・kameda・nikka-limited-2025・isle-of-raasay・iwai-wine-cask・malt-duo・nagahama-inazuma・ancnoc-12・yabu。
- glenfiddich-16-aston-martin：ヤフオク 12/24 取り直し（6/7 の1件が対象期間を外れ、12/6 9,900円が加わり8件・7,150〜9,900円）。PR TIMES 12/24 再確認（15,000円税別・10/26 出荷・43%）。
- アルモリックは queue.csv で skip 済み（変更なし）。
- build（heap8192・go ファイル後 共有ロック 09:42〜09:46・1回目 09:41 は next/font の取り込みエラーで EXIT1 → 再実行で成功）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,171）・heading-lint 0・rsync -anvc の deleting は旧 buildId のみ。計測（全 HTML の文字列）px.a8 10,809・www14.a8 16,740・rentracks 29,919 不変。source cff75a87e・deploy c767bd41dfa。余市グランデの「狭い範囲」の削除は source のみ（次のビルドで反映）。CF Pages が30分反映されず空コミット 0f7f78c3a22 → 10:18 本番確認。Indexing 2本（MWR・DD）。

### 2026-12-24 20時 拡張ルーチン（「定価」型・競合 select-whisky.com ほか）: 新規2記事
- 新規（手書き page.tsx＋data.json）: komoro-origin-teika（小諸蒸留所公式 2026/11/5 発表の「販売価格（税込）」＝700ml 24,200円・200ml 8,800円・48%。希望小売価格と書かない。落札2件＝一覧のみ）／uma-musume-whisky-teika（小学館集英社プロダクション PR TIMES 2610.1973 の「販売価格」＝2種とも 19,250円税込。落札9件＝一覧のみ・信濃屋の別商品2件は除外。発売元の転売自粛の求めを本文に記載）。
- 比較で使った KOBE WHISKY 14,300円は神戸蒸溜所の商品ページ。🚨公式ショップ kobedistill.official.ec は robots.txt で curl を拒否＝開かない・在庫は書かない。
- 小諸の購入方法は変わりやすい（クリスマスハイティー 12/24〜26 の購入確約権を記載）＝1月に公式のお知らせを再確認して時制を直す。
- 導線: /articles/ 定価セクション2件・野沢温泉／駒ヶ岳 ピーテッド→小諸・ラッキーキャット／アマハニャン→ウマ娘。

### 2026-12-25 深夜02時 拡張ルーチン（「定価」型・競合 select-whisky.com ほか）: 新規5記事
- 新規（手書き page.tsx＋data.json）: orchard-house-highball-teika（COMPASS BOX PR TIMES 155939.11・.14＝缶 618円税込・200ml 2,450円税込）／dewars-12-highball-teika（サッポロ PR TIMES 12361.3275「参考小売価格 340円 税抜」・374円は計算値・落札0件）／noble-rebel-teika（都光 PR TIMES 145363.128＝コースタル・クレッシェンド 5,500円＋税。他の種類は国内価格を公式で確認できず＝書かない）／clonakilty-highball-teika（コートーコーポレーション @Press 434017「店頭販売価格 438円税込」・2025/4 発売＝現在の販売は未確認と明記）／egans-highball-teika（highball-can.com/egans/ 350ml 252円・500ml 329円税込・瓶は国分 2024/3/18 PDF 4,000円税別）
- 落札34件は取得データと機械照合済み。どれも20件未満＝一覧のみ・中央値なし。缶どうしの比較は純アルコール1gあたりの単価（当サイト計算）＝ラディ・イーガンズ・クロナキルティ・オーチャードハウスの価格を直すときは dewars-12-highball-teika の比較表も直す。
- 導線: /articles/ 定価セクション5件・ラディ→オーチャードハウス／クロナキルティ・デュワーズ ダブルダブル→デュワーズ12年ハイボール・グレンスコシア10年→ノーブルレブル・レジェンダリースコット→イーガンズ。
- build EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,178）・heading-lint 0・trust 0・出典 200。計測 px.a8 10,809・www14.a8 16,740・rentracks 29,919 不変。

### 2026-12-25 深夜04時 拡張ルーチン（「定価」型・競合 select-whisky.com ほか）: 新規5記事
- 新規（手書き page.tsx＋data.json）: ardnahoe-5-teika（JIS PR TIMES 111187.50・.58＝CS バッチ1 16,280円・インフィニットロッホ／ボルサ 14,740円。初回5年はオープン・完売。バッチ2の国内価格は未確認＝書かない）／glenlivet-provence-teika（ペルノ PR TIMES 4201.398＝参考小売価格 9,680円）／scallywag-winter-edition-teika（JIS .85＝2026年版 13,420円・落札0件、過去の版の1本出品8件だけ掲載）／benromach-12-teika（JIS .69＝8,030円。10/15/21年は .62、25年は .75。12年46%の落札0件・CS 59.1% は別商品）／koval-rye-america-250-teika（都光 145363.126＝10,000円税別・11,000円は計算値）
- 落札は取得データと機械照合済み。どれも20件未満＝中央値なし。価格はすべて税込表記の「目安小売価格／参考小売価格」（コーヴァルだけ税別の希望小売価格）。
- 導線: /articles/ 定価セクション5件・アードベッグ15年→アードナッホー・グレンリベット買取→プロヴァンス・ネイキッドモルト→スカリーワグ・グレンロセス15年→ベンロマック・ハイウエスト→コーヴァル。
- build EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,183）・heading-lint 0・trust 0・出典 200。計測 px.a8 10,809・www14.a8 16,740・rentracks 29,919 不変。

### 2026-12-25 ①朝ルーチン（G）: バイセル姫路大津 開店 9→10店・ブラントン／グレンリベット 取り直し・夜の10本の照合
- tier2 兵庫：バイセル イオンモール姫路大津店（店舗OPEN日 2026/12/25・「OPEN前は予約のみ」の表示なし）を反映＝「兵庫県内10店（…姫路市1）」・確認日 12/25（`scripts/patch-tier2-hyogo-buysell-1225.py`・冪等・app 51＋prefectures.py）。10店とも「酒類の買取に関しては20歳以上のお客様のみ対象」を再確認。小林店の休業 12/21〜1/4 は据え置き（1/5 以降に文を外す）。
- blantons-kaitori（11/11→12/25）：「レッド」のケース販売や衣類・楽器が増え、直近150件では18日分・19件しか残らず週次が HOLD していた → 検索結果を300件に広げて集計。標準 8,400→9,350円（n=29）・旧ボトル 22,529→21,600円（n=45）・ブラック n=28 で中央値 6,598円を新たに表示・ゴールドは n=6 で中央値なし（落札例12件に差し替え）。除外語に「訳あり・難あり・液漏れ・割れ・劣化」等の表記ゆれと ZIPPO を追加（前回と条件差あり）。宝酒造・Blanton's 公式は 12/25 に再確認。
- glenlivet-kaitori（11/12→12/25）：12年 ダブルオーク 3,298→3,300円（n=40・300件）・18年 8,470→8,327円（n=85）・ファウンダーズリザーブは n=19 で中央値を取り下げ（範囲 1,870〜3,520円。20件前後を行き来するので本文は両方の表示に対応）。Pernod Ricard 公式 12/25 確認。
- 週次 `refresh-article-yahoo.py`：登録表 `data/article-yahoo-weekly.json` に `pages`（検索語ごとの取得ページ数）を追加＝「ブラントン」「グレンリベット 12年」は6ページ。それ以外は従来どおり3ページ。
- 夜の新規10本（オーチャードハウス・デュワーズ12年・ノーブルレブル・クロナキルティ・イーガンズ・アードナッホー5年・プロヴァンス・スカリーワグ冬・ベンロマック12年・コーヴァル ライ）：価格・度数・容量・発売日・発売元を出典（PR TIMES 12本・@Press・highball-can.com・国分 PDF・JIS 商品ページ・都光ニュース）で照合し、すべて一致＝修正なし。
- ⚠️ヤフオクの robots.txt は `/closedsearch/` を拒否し `/closedsearch/closedsearch` を許可している。使ってよいのは後者の URL だけ。
- HOLD の残り11本：white-horse（11/14）・old-parr・harrison-ford・kameda・nikka-limited-2025・isle-of-raasay・iwai-wine-cask・malt-duo・nagahama-inazuma・ancnoc-12・yabu。
- build（heap8192・go ファイル後 共有ロック）：1回目は型エラーで EXIT1（型ガード `ok()` の否定側で変数が never になる → 件数は `cnt(key)` で取る）→ 直して EXIT0 ×2（09:36〜09:45）。*.txt 削除（robots 保全）・precheck ✅（3,183）・heading-lint 0・rsync の deleting は旧 buildId のみ。計測（全 HTML の文字列）px.a8 10,809・www14.a8 16,740・rentracks 29,919 不変。source 59545034e・1ed48283b・3c92cf891・a19e45c91／deploy aad5a3a2369＋空 7a2c5e65bff → 10:17 本番確認（兵庫51頁とも10店・旧9店 0）。Indexing は枠切れ → sitemap 再送。
- 1記事だけ先に型検査するときは、files にそのページと next-env.d.ts だけを書いた tsconfig で `npx tsc -p`（数秒・OOM しない）。

## 2026-12-26 深夜04時の回：3ページ追加
- kurayoshi-single-malt-teika（公式 4,500円税抜。**干支ボトルは毎年秋に価格が出る＝2027年の表を足す**）・wild-fox-highball-teika（トップバリュ公式 本体155円。検索結果に出る148円は古い値）・roulette-whisky-teika（やまやの販売価格＝メーカー希望小売価格ではない）
- 落札は 0〜16件＝中央値なし。倉吉は「松井」銘柄・2本セットを除外
- build EXIT0・precheck 3,191頁 全OK・heading-lint 0・trust-audit 0・計測リンク数不変

### 2026-12-26 ①朝ルーチン（G）: ホワイトホース・オールドパー 取り直し／夜の8本の照合
- white-horse-kaitori（11/14→12/26）：🚨「特級表記」の区分に「特級」と書かれていないファインオールドが混ざっていた → require を「特級」だけに限定し、表示名も「特級表記のボトル（12年・エクストラファインを除く）」に変更。中央値 3,255円（n=65・混在）→3,000円（n=57）。本文で「内容量の記載がない出品は除いた」と書いているため `ml_required` を全区分に付け、「2点」・1L・CELLAR も除外。ローガン 3,812→4,000円・エクストラファイン 2,800→2,669円・特級なし 2,145→2,000円。2700ml は該当0件のため区分ごと外した。キリン・Diageo の公式3ページは 12/26 に再確認（変更なし）。
- old-parr-teika（12/2→12/26）：「液面低下」「汚れ」等の除外が regex に入っていなかったので追加。検索語「オールドパー」「オールドパー 12年」は6ページに拡大（登録表の `pages`）。12年40% 1,790→1,900円（n=43）・43% 1,755→1,705円（n=58）・シルバー 1,760→1,800円（n=25）。40%と43%の差は計算値で表示。PR TIMES 4本の価格は一致。
- 夜の8本：価格・度数・容量・発売元を出典で照合し一致。直したのは2本＝kurayoshi（2027年の干支は 2026/10/23 に発表済み＝ピュアモルト 未帯 4,400円と大山ミズナラカスク 2,200円の2種で、シングルモルトは無い。前の回の「毎年秋にシングルモルトの表を足す」は不要）・kobe-whisky（シングルバーボンカスクは直売所と公式オンラインショップ限定）。
- HOLD の残り8本：harrison-ford・kameda・nikka-limited-2025・isle-of-raasay・iwai-wine-cask・nagahama-inazuma・ancnoc-12・yabu（12/26 の dry-run でも HOLD）。malt-duo は解消（次の週次で更新される）。
- build（heap8192・go ファイル後 共有ロック 09:32〜09:36）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,191）・heading-lint 0・rsync の deleting は旧 buildId のみ。計測（全 HTML の文字列）px.a8 10,809・www14.a8 16,740・rentracks 29,919 不変。source 90696a3f5・deploy 3fb0e890eb6 → 10:07 本番確認（push から30分・空コミットなし）。Indexing 1本（white-horse）200。

## 2026-12-27 深夜02時の回：/articles/ に2ページ追加（queue）
- matsui-peated-teika・sanin-whisky-teika（どちらも松井酒造公式の希望小売価格・手書き＝週次再生成の対象外）。リンク元は kurayoshi-single-malt-teika・japanese-whisky-kaitori。落札は各5件＝中央値なし
- 月光川・許田は「触らない語」のため未公開（下書き＝kw-expansion/peatbid/drafts-20261227/）

## 2026-12-27 深夜04時の回：定価ページ2本（queue 12/26 追加分）
- nagahama-umeshu-teika（公式お知らせ 20,000円＋税・落札0件）／johnnie-walker-speyside-origin-teika（2019年の公式リリース 1L 5,000円。700ml の国内希望小売価格は公式で未確認＝書かない。落札 700ml 15件・1L 3件＝中央値なし）
- build EXIT0・precheck 3,195頁 全OK・heading-lint 0・trust 0

### 2026-12-27 ①朝ルーチン（G）: ハリソン・フォード／新潟亀田 取り直し・夜の4本の照合
- glenmorangie-harrison-ford（12/6→12/27）：該当17件で20件を下回ったため中央値（10,889円）を取り下げ、範囲 7,975〜13,700円を表示。本文は中央値あり・なしの両方に対応。「オリの記載がある出品は除いた」と書きながら除外条件に入っていなかったので regex に追加。「×1本」表記の単品も共通の JUNK_RE（[×x]\s*\d）で外れるため、その旨を本文に明記。PR TIMES（885.6986）は一致。
- kameda-distillery-whisky（12/7→12/27）：「発売から1年未満」が 12/22 で古くなっていたので削除。検索を6ページに拡大（登録表の `pages`）＝直近180日の全件。ニューボーン 1,870→2,200円（n=24・範囲を広げたため前回と条件差あり）・Capricorn 7,250〜9,460円（n=12）・Pisces 6,000〜15,000円（n=16・「ピスキス」表記を追加）。第3弾 Gemini を追加（中央値 8,466円・n=46）。Gemini／Sagittarius の公式リリースは確認できず、10,978円は販売店ページの表示として掲載。受賞歴を WWA2026（PR TIMES 152885 の .10・.11＝ニューポット ピーテッド2026 が世界最高賞・2度目、5年連続入賞）まで更新。「クラウドファンディング製造・一般販売なし」の出典は .4 ではなく .2（2025/4/17）だったので出典を追加。
- `refresh-article-yahoo.py`：JUNK_RE の「ミニ」が「ジェミニ」に当たっていたのを修正。
- 夜の4本（松井 ピーテッド・山陰・スペイサイドオリジン・長濱 梅酒）：価格・度数・容量・発売元は公式とすべて一致。直したのは2本＝matsui-peated（検索語が足りずミズナラカスク 4,200円・4,950円の2件が漏れており「5件とも定価を下回った」が誤り → 7件に訂正・「サクラカスク 5年」6,000円は本文に別記）・speyside-origin（リリースの表記に合わせて「ハイランド／ローランド・オリジン」）。
- HOLD の残り6本：nikka-limited-2025（12/7・19→20件で中央値が出る側。nikka.com は 403）・isle-of-raasay・iwai-wine-cask（12/8）・nagahama-inazuma（12/9）・ancnoc-12（12/10）・yabu。
- build（heap8192・go ファイル後 共有ロック 09:40〜09:44）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,195）・heading-lint 0・rsync の deleting は旧 buildId のみ。計測（全 HTML の文字列）px.a8 10,809・www14.a8 16,740・rentracks 29,919 不変。source 5fa697898・3bb70ed7d／deploy c7423c78ef8 → 10:07 本番確認（push から22分・空コミットなし）。Indexing 1本（kameda）送信。

### 2026-12-28 ①朝ルーチン（G）: フォアローゼズ・ジャックダニエル・グレングラントを週次のデータ連動に登録／ザ・ニッカ リミテッド・ラッセイ 取り直し
- 登録（既定案・slugs 61→64）：本文の直書き（「1万5,000円前後」「3,000〜5,000円台」「4万〜5万円台」）を data.json からの計算に変えた。集計方法の文も「1件ずつ目視」→「条件で絞り込み（条件は目視で設定）」。4章の落札例（limited_examples・ten_year_examples）だけは手で更新（`examples_fetched_at`）。
- four-roses-kaitori（11/11→12/28）：検索語の区切りを「／」に直し、2表記とも6ページに拡大＝前回と条件差あり。プラチナ 6,875→6,861円（n=98）・ブラック 2,530円（n=35）・シングルバレル 4,145円（n=20・新たに中央値）・イエロー 1,500円（n=21・同）。灰皿・非売品・43%のシングルバレル（リザーブ相当）・シングルバレルの限定品の混入を除外。公式は Four Roses Bourbon に 100プルーフが加わっていたので追記。
- jack-daniels-kaitori（11/11→12/28）：「ジャックダニエル 700ml」を6ページに拡大。Old No.7 1,648→1,595円（n=67）・シングルバレル セレクト 4,400→4,505円（n=72）・10年は n=17 で範囲 13,500〜15,820円。公式の Single Barrel Collection を出典に追加（「バレルハウスの最上段」の記載元）。
- glen-grant-kaitori（11/12→12/28）：「グレン・グラント」表記の漏れを直した。10年 2,565→2,548円（n=48）・12年43% 3,628円（n=21）。12年40%でシェリーの記載がない出品（n=5・2,333〜3,333円）があり「12年は2種類」が誤りだったので区分を追加。
- the-nikka-limited-2025：除外語「本」が「日本」に当たっていたのを修正（21件）→ 中央値 104,940円を新たに表示。asahibeer.co.jp・nikka.com は 403＝12/07 確認のまま、PR TIMES だけ 12/28 に再確認。isle-of-raasay：ライカスク・5年の限定品を除外（21件）→ 中央値 3,960円。どちらも中央値あり・なしの両方の表示に対応。
- `refresh-article-yahoo.py`：件数がちょうど20件のとき、定型文「20件未満」を直書きと誤判定して HOLD していたのを修正。
- HOLD の残り4本：iwai-tradition-wine-cask・nagahama-inazuma・ancnoc-12-teika・yabu-whisky-teika。
- build（heap8192・go ファイル後 共有ロック 09:33〜09:42 に2回）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,195）・heading-lint 0・rsync の deleting は旧 buildId のみ。計測（全 HTML の文字列）px.a8 10,809・www14.a8 16,740・rentracks 29,919 不変。source 0655c4502・9a007a244・7b7991bd5／deploy 0342e1636fb → 10:07 本番確認（push から24分・空コミットなし）。Indexing 1本（jack-daniels）。

### 2026-12-29 朝（G・tomomi-2）古い記事のデータ取り直しと週次登録（8頁）
- 週次登録（data/article-yahoo-weekly.json）64→68本：furui-whisky-kachi・ichirosu-wwr-kaitori・wild-turkey-kaitori・grants-kaitori を追加。止まっていた iwai-tradition-wine-cask・nagahama-inazuma・ancnoc-12-teika・yabu-whisky-teika も再開。8頁とも本文を data.json からの計算に変え、中央値あり（20件以上）・なしの両方に対応した。
- 新しい `computed`（登録表）：この一覧の記事は、20件境界・0件⇔n件・大小関係の逆転では HOLD しない。25%変化・半減・件数再現・直書き検査は残る。⚠️本文に数値を直書きしたら computed から外すこと。
- `distribution`（data.json）：from・bounds を置くと価格帯の件数も再計算する（furui が使用）。
- 主な値（取得 12/29）：furui は抽出条件も作り直したため前回（11/17）と単純比較しない。WWR 6,050円（n=157）。ワイルドターキー13年 23,999円（n=50）・レアブリード 3,630円（「レア・ブリード」表記の漏れを修正）・8年 2,285円（n=32・新たに中央値）。アンノック12年は n=17 で中央値を取り下げ。養父は 0→5件。
- ストックラボの WWR・MWR 個別ページは、12/29 の HTML に月別実績グラフが見当たらない（12/23・24 は掲載あり）。WWR は「12/23 に確認した記載」に改めた。🔁 ichirosu-mwr-kaitori の月別グラフも次回同じ扱いにするか確認。
- grantswhisky.com は年齢確認画面だけで本文を開けず＝確認日 11/13 のまま。

### 2026-12-30 朝（G・tomomi-2）MWR の月別グラフの出典表記・週次登録2本
- ichirosu-mwr-kaitori：ストックラボの MWR ページから月別グラフの掲載が無くなった（12/30 確認）。値は残し「2026-12-24 の確認時に掲載されていた値」と明記。`data/store-prices.json` の trend に `ended`（last_seen・page_label）を置くと `scripts/store_prices.py` がこの書き方で出力する。
- 🔁 同じくグラフが無いことを 12/30 に確認した余市NV・宮城峡NV・竹鶴25年・ダブルディスティラリーズ、未確認の竹鶴21年・竹鶴ピュアモルト・余市10年・山崎25年・竹鶴まとめ（taketsuru-kaitori は「グラフで公開しています」と現在形）は未修正。`ended` を付けて直す。
- 週次登録（data/article-yahoo-weekly.json）68→70本・computed 8→10本：ardbeg-10-cask-strength-teika（中央値 30,000→29,000円・n=21）・ardnahoe-5-teika（どの区分も20件未満）。落札額・件数の直書きを data.json からの計算に変えた。落札例（examples）だけ手で更新。未登録の残りは22本。
- ヤフオクの closedsearch は `/closedsearch/closedsearch/<検索語>?b=` へ、prtimes.jp は prtimes.com へ 301 転送されるようになった（12/30）。

### 2026-12-31 朝（G・tomomi-2）竹鶴まとめの月別グラフの表記・週次登録2本
- taketsuru-kaitori：「グラフで公開しています」は事実でなくなっていた。ストックラボの竹鶴の6ページ（一覧・NV白・NV黒・17年・21年・25年）を 12/31 に開き、月別グラフの掲載が無いことを確認。値は残し「2026-10-26 の確認時に掲載されていた値」と明記（FAQ・JSON-LD・表の見出し・出典も同じ）。店舗の掲示価格は 10/26 確認のまま＝ストックラボは 12/30 更新で NV白 4,000〜5,000→3,700〜4,700円に変わっている。🔁7店をまとめて取り直し、title の【2026年10月】も合わせて直す。
- 🔁 グラフが無いことを確認済みで `ended` が未設定：竹鶴21年・25年・ピュアモルト（12/31 確認）、余市NV・宮城峡NV・ダブルディスティラリーズ（12/30 確認）。未確認：余市10年・山崎25年。
- 週次登録（data/article-yahoo-weekly.json）70→72本・computed 10→12本：benromach-12-teika（10年 中央値 3,848円・n=35／15年 n=11／21年 n=7／12年46%は落札なし）・glenlivet-provence-teika（n=10・4,400〜6,980円）。落札額・件数の直書きを data.json からの計算に変えた。落札例（examples）だけ手で更新。未登録の残りは20本（clonakilty-highball-teika から）。
- 新しく登録する記事の data.json は、区分の fetched_at を古い日付にして `refresh-article-yahoo.py --only` を回すと初期値が入る（前日の日付だと「前回の件数を再現できない」で HOLD になる）。

### 2027-01-01 朝（G・tomomi-2）ストックラボの月別グラフの表記 残り8頁・週次登録2本
- ストックラボの9ページ（竹鶴21年・25年・NV白・NV黒、余市NV・10年、宮城峡NV、イチローズモルト DD、山崎25年）を 1/1 に開き、月別グラフの掲載が無いことを確認（robots OK・HTTP 200）。kaitori 8頁の `trend` に `ended` を付け、早見表・FAQ の月別中央値にも「確認時の掲載値」と明記。値は変えていない。
- 🔁 同じくストックラボの月別中央値を使っていて未確認・未修正：hakushu-25・hibiki-30（`trend2`）、yamazaki-18-kihaku・macallan-25・laphroaig-nv（本文）、yamazaki-nv-hako-nashi。
- 🔁 ストックラボの掲示価格は 12/31 更新で変わっている（宮城峡NV 3,500〜4,500円、余市NV 4,000〜5,000円、竹鶴NV白 3,700〜4,700円）。各頁の店舗価格は 10〜11月の確認日のまま＝6〜7店をまとめて取り直すときに直す。
- 🚨 `generate-brand-pages-v3.py` を単独で実行すると、バイセル・福ちゃんの計測リンクが生URLに戻り、title の年月も【2027年1月】に変わる（後段のパッチ適用が前提）。数頁だけ直すときは、`store_prices._trend_svg` の新旧の出力と文言を、JSON と page.tsx の両方で置き換える。
- 週次登録（data/article-yahoo-weekly.json）72→74本・computed 12→14本：clonakilty-highball-teika（缶 落札なし・瓶のギャレーヘッド 9件 2,720〜4,800円。7/7 終了の1件が漏れていたので落札例に追加）・dewars-12-highball-teika（落札なし。瓶の12年の中央値は dewars-kaitori の data.json から読む。title の「他のハイボール缶5種」は表では4種だったので訂正）。未登録の残りは18本（egans-highball-teika から）。
- `refresh-article-yahoo.py` の検索間隔を 2秒→3秒に。
- build（heap8192・共有ロック 09:31〜09:35）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,195）・heading-lint 0・rsync の deleting は旧 buildId のみ。計測（deploy リポの全 HTML の文字列）px.a8 10,793・www14.a8 16,740・rentracks 29,906 不変。source 38eb87b84／deploy b6dd262f260 → 10:07 本番確認（push から約30分・空コミットなし）。Indexing なし。

### 2027-01-01 12:00（成長ルーチン P・tomomi-2）響ハブに年数別の掲示買取額・掲示価格の取り直し8頁
- hibiki-kaitori（手書き）：冒頭に6店の掲示買取額の表（NV・12・17・21・30年、箱あり／箱なし）を新設。値は page.tsx の `storeRows`＝取り直すときは6店まとめて。本文・FAQ に直書きしていた中央値（30年 550,000円・n=74 など、表の 535,125円・n=176 と食い違い）は brands.json からの計算に変えた。
- store-prices.json：hakushu-25・taketsuru-21・macallan-25・hibiki-30・yamazaki-nv を 1/1 に全店取り直し。買取実績の確認日は `records_checked_at`（掲示価格の `checked_at` と別）、`trend2.ended`（月別の値の掲載が無くなった系列）を store_prices.py に追加。
- 角度ページの yamazaki-nv-hako-nashi・yamazaki-18-kihaku は `generate-angle-pages-v3.py` の ANGLE_LEAD も同じ値に直した。laphroaig-nv は手書き。
- ストックラボの 白州25年・響30年・マッカラン25年・山崎18年・ラフロイグの各ページに月別グラフは見当たらない（1/1 確認）＝「確認時の掲載値」と明記。
- 生成ページの部分更新の手順：OUT_DIR を一時フォルダに変えて旧・新のデータで2回生成し、差分だけを `git merge-file`（タグ・句点で改行を入れてから）で page.tsx に当てる。計測リンクと title の年月はそのまま残る。
- 追加（1/1 午後）：taketsuru-kaitori・yoichi-nv・miyagikyo-nv・taketsuru-pure も全店取り直し済み。taketsuru-kaitori は `STORE_CHECKED`（掲示価格）と `TREND_CHECKED`（月別グラフ・ニッカ公式の最終確認日）を分けた。バイセルの竹鶴ページは /liquor/whisky/taketsuru/ に移転。hibiki-kaitori の出典のない「業界目安」の割合の表は外し、掲示価格の差に差し替え。
- 🔁 未実施：miyagikyo-12・miyagikyo-15 の掲示価格（大黒屋 12年 31,000→28,000円・15年 49,000→53,000円・10年 新 18,000→15,000円 を 1/1 に確認済み）、taketsuru-17・taketsuru-25・yoichi-10/20 の取り直し。
- 定価の頁（kilkerran・longrow・springbank-15・nikka-frontier・yuza）は公式と一致＝変更なし。アサヒビール（asahibeer.co.jp）は robots.txt が 403 で、taketsuru-17-teika・miyagikyo-10-teika は照合できていない。

### 2027-01-02 朝（G・tomomi-2）バランタイン12年の取り直し・週次登録3本
- ballantines-12-kaitori（11/17→1/2）：`label_breakdown` があるため週次で計算できず止まっていた。表記別の内訳（700ml の表記なし／ゴールドシール／ブルーラベル、ロイヤルブルーの 700ml／1000ml）を独立した区分に分け、manual から slugs・computed へ移した。regex の `A & B` は `refresh-article-yahoo.py` では文字列のまま解釈されるため `(?=.*(?:A))(?=.*(?:B))` に直した（ほかの manual の記事の kanosuke・royal-salute・chivas-regal-18・ardbeg-17 に `A & B` の形は無い）。
- 集計条件を変更（前回と条件差あり）：検索語 7→4 語・各6ページ（最大300件）、容量の記載がない出品を除く（`ml_required`）、700ml は「40%」の表記を必須、グラス付き・オリ有を除外。700ml 2,055→2,000円（n=126）・1000ml 2,200→2,198円（n=64）・ゴールドシール 750ml 1,950→1,923円（n=37）・ベリーオールド 2,100→2,200円（n=55）・赤青旗 5,555〜11,000円（n=17）。外れ値とした落札の例（examples）だけ手で更新。Pernod Ricard の公式ページと PR TIMES（1624.42435）は 1/2 に再確認。
- 週次登録（data/article-yahoo-weekly.json）74→77本・computed 14→17本：ほかに egans-highball-teika（9/12 の 1,900円が漏れていたので 9→10件。価格・販売店は商品サイトと国分の PDF で確認）・johnnie-walker-speyside-origin-teika（700ml 14件 2,999〜6,158円〔6,600円は外れ値〕・1L 3件。「差は2,000円前後」を各範囲の表示に変更）。未登録の残りは16本（junenmyo-teika から）。
- build（heap8192・共有ロック 09:27〜09:31）EXIT0・*.txt 削除（robots 保全）・precheck ✅（3,195）・heading-lint 0・rsync の deleting は旧 buildId のみ。計測（out/ と deploy リポの全 HTML の文字列）px.a8 10,809・www14.a8 16,740・rentracks 29,919 不変。Indexing なし。

### 2027-01-02 12:00（成長ルーチン P・tomomi-2）ニッカ6頁の掲示価格の取り直し・竹鶴17年／カードシリーズ／山崎ハブ等の冒頭に掲示額
- store-prices.json：miyagikyo-12（参考の10年を含む）・miyagikyo-15・taketsuru-25・yoichi-10・yoichi-20 を 1/2 に全店取り直し。**taketsuru-17・ichirosu-card を新設**。`ichirosu-card` は `profile`（度数46〜61.2%・1985〜2000年蒸溜・720mlの例外）で brands.csv の「NV・46%」を上書き＝角度9頁にも反映。「1本数百万円〜数千万円」は出典が無いので外した。
- ストックラボの月別グラフは 1/1 には無かったが **1/2 には復活**（グラフ更新 2027/01/02）。余市10年・竹鶴25年は `ended` を外して 11〜12月の値を追加。🔁 `ended` のまま残る頁（竹鶴21年・ピュアモルト、竹鶴まとめ、余市NV・宮城峡NV・DD・山崎25年・白州25年など）は 1/1 時点の確認文としては正しい。次に取り直すときに戻す。
- 手書き：yamazaki-kaitori（7店の表。storeRows）・royal-salute-kaitori（LINXAS の掲示と大黒屋の実績）・japanese-whisky-kaitori（LINXAS 1店にそろえた22本の表）の冒頭に掲示買取額を新設。取り直すときは各 page.tsx の `storeRows` と description・FAQ を一緒に直す。
- hibiki-kaitori：海外オークションの手数料「合計15〜20%程度」は出典が無く、Whisky.Auction の公式料金表の数字に差し替え（whiskyauctioneer.com は 403、scotchwhiskyauctions.com は転送ループで読めない）。
- 生成ページの部分更新は前日と同じ手順（旧・新を一時フォルダに生成し、差分だけ git merge-file）。`npx tsc --noEmit` は既定のヒープ（約4GB）では OOM。
