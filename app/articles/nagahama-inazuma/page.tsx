import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-09 新規「長濱 イナズマ」受け皿（kw-expansion whisky777・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は長濱蒸溜所（長浜浪漫ビール）公式のみ（2026-12-09 確認）:
//   ・商品一覧 /item/others/ の INAZUMA 9本（Relese・ALC・詰口本数・参考小売価格〔税抜〕・販売国）
//   ・ブランドページ /whisky/other-whisky/inazuma/（2021/3/30 発売・シナジーブレンド 700ml 47% 700本 15,000円＋税／エクストラ セレクテッド 700ml 47% 6,000本 6,900円＋税）
//   ・PR TIMES 000000014.000039741（ハイコースト×長濱 シナジーブレンド 2024/10/1・500ml・50%・700本・参考小売 10,000円＋税）
//   容量は公式に記載のある3本だけ書く（他は「—」）。一覧の発売年月は「Relese」欄の年月。
// 2026-12-29 公式2ページ・PR TIMES 再確認（変更なし）。20件以上・未満の両方の表示に対応（週次・computed）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。エディション別に集計し、n<20 は範囲のみ。

type Agg = {
  label: string;
  query: string;
  fetched_at: string;
  end_date_from: string | null;
  end_date_to: string | null;
  raw_n: number;
  title_filtered_n: number;
  filtered_n: number;
  median: number | null;
  q1: number | null;
  q3: number | null;
  min: number | null;
  max: number | null;
  insufficient: boolean;
};

const Y = data.yahoo as unknown as Record<string, Agg>;
const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const ok = (a: Agg | undefined): boolean => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const es = Y["es"];
const esMed = ok(es) ? yenFmt(es.median as number) : null;
const fetchedAt = es?.fetched_at ?? data.official.checked_at;
const ES_EX = 6900; // エクストラ セレクテッド 参考小売価格（税抜）
const ES_IN = 7590; // 当サイト計算（消費税10%）

const editions = [
  { rel: "2021年3月", name: "INAZUMA ブレンデッドモルト ジャパニーズウイスキー シナジーブレンド（三郎丸蒸留所と原酒交換）", ml: "700ml", abv: "47%", n: "700本", price: 15000, area: "日本" },
  { rel: "2021年3月", name: "INAZUMA ワールド ブレンデッドモルトウイスキー エクストラ セレクテッド", ml: "700ml", abv: "47%", n: "6,000本", price: 6900, area: "日本" },
  { rel: "2021年11月", name: "INAZUMA エクストラ セレクテッド エディション No.2", ml: "—", abv: "47%", n: "6,000本", price: 6900, area: "日本" },
  { rel: "2022年5月", name: "INAZUMA ワールド ブレンデッドウイスキー エクストラ セレクテッド エディション No.3", ml: "—", abv: "47%", n: "6,000本", price: 6900, area: "日本" },
  { rel: "2022年5月", name: "INAZUMA ブレンデッドモルト ジャパニーズウイスキー シナジーブレンド エディション No.3", ml: "—", abv: "47%", n: "600本", price: 15000, area: "日本" },
  { rel: "2024年10月", name: "長濱蒸溜所×ハイコースト蒸溜所 ブレンデッドモルト INAZUMA シナジーブレンド", ml: "500ml", abv: "50%", n: "700本", price: 10000, area: "日本／海外" },
  { rel: "2024年10月", name: "アルモリック×長濱蒸溜所 ブレンデッドモルト INAZUMA シナジーブレンド スタイル クリームブリュレ", ml: "—", abv: "50%", n: "1,000本", price: 10000, area: "日本／海外" },
  { rel: "2024年10月", name: "長濱蒸溜所×アルモリック ブレンデッドモルト INAZUMA シナジーブレンド スタイル ジャパニーズ", ml: "—", abv: "50%", n: "1,000本", price: 10000, area: "日本／海外" },
  { rel: "2026年10月", name: "琉歌×長濱 INAZUMA ブレンデッドモルト ジャパニーズウイスキー SECOND BATCH", ml: "—", abv: "50%", n: "—", price: 15000, area: "沖縄限定" },
];

const rows: { key: string; label: string }[] = [
  { key: "es", label: "エクストラ セレクテッド（初回・No.2・No.3 合算／700ml・47%）" },
  { key: "sy7", label: "シナジーブレンド（初回・No.3／700ml・47%）" },
  { key: "hc", label: "シナジーブレンド ハイコースト（500ml・50%）" },
  { key: "ar", label: "シナジーブレンド アルモリック2種（500ml・50%）" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `長濱 INAZUMA（イナズマ）の定価｜公式一覧9本の参考小売価格と${esMed ? `ヤフオク落札中央値${esMed}` : "ヤフオクの落札額"}`,
  description: `長濱蒸溜所のブレンデッドウイスキー「INAZUMA（イナズマ）」の参考小売価格を、公式の商品一覧に掲載された9本（2021〜2026年）で一覧にしました。エクストラ セレクテッドのヤフオク${esMed ? `落札中央値（${esMed}）` : `落札額（${range(es)}）`}とエディション別の落札範囲も掲載しています。`,
  alternates: { canonical: "/articles/nagahama-inazuma/" },
};

const faqs = [
  {
    q: "INAZUMA（イナズマ）の定価はいくらですか？",
    a: "エディションによって異なります。長濱蒸溜所の公式商品一覧では、エクストラ セレクテッド（初回・No.2・No.3）が参考小売価格6,900円（税抜）、海外の蒸溜所と組んだ2024年のシナジーブレンド3本が10,000円（税抜）、2021年・2022年のシナジーブレンドと2026年の琉歌×長濱 SECOND BATCH が15,000円（税抜）です。",
  },
  {
    q: "INAZUMAという名前の由来は何ですか？",
    a: "公式のブランドページでは、商品名は県名の「滋」という漢字に由来すると説明されています。あわせて、古来より農耕との関わりが深く、五穀豊穣をもたらすとされる「稲妻」にちなんだ名前と紹介されています。",
  },
  {
    q: "最初のINAZUMAはどの蒸溜所との共同商品ですか？",
    a: "2021年3月30日発売の初回2本は、富山県の三郎丸蒸留所とのモルト原酒交換で造られました。シナジーブレンドは長濱蒸溜所のノンピートモルト原酒と三郎丸蒸留所のピーテッドモルト原酒、エクストラ セレクテッドはそこに海外産モルト原酒を加えています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: es && ok(es)
      ? `当サイトが ${fetchedAt} に集計したエクストラ セレクテッド（700ml・初回とNo.2・No.3の合算）の落札中央値は${esMed}（n=${es.filtered_n}件・範囲${range(es)}）でした。ほかのエディションは20件に届かず、範囲のみ掲載しています。`
      : `当サイトが ${fetchedAt} に集計したエクストラ セレクテッド（700ml・初回とNo.2・No.3の合算）の落札は${es?.filtered_n ?? 0}件で、範囲は${range(es)}でした。どのエディションも20件に届かないため、中央値は出していません。`,
  },
];

function FaqSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      }}
    />
  );
}

const tocItems = [
  { id: "teika", label: "1. INAZUMA 9本の参考小売価格" },
  { id: "series", label: "2. 原酒交換から生まれたシリーズの成り立ち" },
  { id: "souba", label: "3. ヤフオクの落札額と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function NagahamaInazumaPage() {
  return (
    <>
      <FaqSchema />
      <div className="max-w-3xl mx-auto px-4 py-10 md:py-16">
        <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
          <ol className="flex items-center gap-1">
            <li><Link href="/" className="hover:text-amber-dark transition-colors">ホーム</Link></li>
            <li className="breadcrumb-sep" />
            <li><Link href="/articles/" className="hover:text-amber-dark transition-colors">銘柄一覧</Link></li>
            <li className="breadcrumb-sep" />
            <li><span className="text-foreground">長濱 INAZUMA（イナズマ）</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">長濱 INAZUMA（イナズマ）の定価｜エディション別の参考小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>長濱蒸溜所の公式商品一覧に、INAZUMAは<strong>2021〜2026年の9本</strong>が掲載されています（{off.checked_at}確認）。</li>
              <li>参考小売価格（税抜）は<strong>6,900円・10,000円・15,000円</strong>の3段階です。</li>
              {esMed && es && <li>最も本数の多いエクストラ セレクテッド（各6,000本）のヤフオク落札中央値は<strong>{esMed}</strong>（n={es.filtered_n}件）で、参考小売価格の税込換算（{yenFmt(ES_IN)}）の約{Math.round(((es.median as number) / ES_IN) * 100)}%でした。</li>}
              {!esMed && es && es.min && es.max && <li>最も本数の多いエクストラ セレクテッド（各6,000本）のヤフオクの落札は<strong>{es.filtered_n}件・{range(es)}</strong>でした（20件未満のため中央値は出していません）。</li>}
              <li>掲載している価格は発売時のものです。現在の店頭価格や在庫は確認していません。</li>
            </ul>
          </div>

          <div className="bg-cream/40 border border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-semibold text-ink mb-2">目次</p>
            <ul className="text-sm space-y-1 list-disc list-inside text-warm-gray">
              {tocItems.map((t) => (
                <li key={t.id}><a href={`#${t.id}`} className={linkCls}>{t.label}</a></li>
              ))}
            </ul>
          </div>

          <h2 id="teika">1. INAZUMA 9本の参考小売価格</h2>
          <p>
            INAZUMA（イナズマ）は、滋賀県長浜市の長濱蒸溜所（長浜浪漫ビール）が、ほかの蒸溜所の原酒と組み合わせて造るブレンデッドウイスキーのシリーズです。
            公式の商品一覧（その他のウイスキー）に掲載されている9本を、発売年月の順に並べました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>発売</th><th>商品名</th><th>容量・度数</th><th>本数</th><th>参考小売価格（税抜）</th><th>販売</th></tr>
              </thead>
              <tbody>
                {editions.map((e) => (
                  <tr key={e.name}>
                    <td>{e.rel}</td>
                    <td>{e.name}</td>
                    <td>{e.ml === "—" ? e.abv : `${e.ml}・${e.abv}`}</td>
                    <td>{e.n}</td>
                    <td>{yenFmt(e.price)}</td>
                    <td>{e.area}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※長濱蒸溜所 公式「商品紹介（その他）」の Relese・ALC・詰口本数・参考小売価格（税抜）・販売国より（{off.checked_at}確認）。容量は公式のブランドページ（2021年の2本）と2024年のリリース（ハイコースト）に記載があるものだけ掲載しています。
            琉歌×長濱 SECOND BATCH の本数は一覧に記載がありません。
          </p>
          <p>
            価格は組み合わせによって分かれています。海外産モルト原酒を加えたエクストラ セレクテッドは3回とも6,900円・6,000本で、シリーズの中で最も手に取りやすい設定です。
            2021年・2022年のシナジーブレンドと、2026年に沖縄限定で出た琉歌×長濱は15,000円、2024年にスウェーデンのハイコースト蒸溜所・アルモリックと組んだ3本は10,000円です。
          </p>

          <h2 id="series">2. 原酒交換から生まれたシリーズの成り立ち</h2>
          <p>
            公式のブランドページによると、最初のINAZUMAは富山県の三郎丸蒸留所とのモルト原酒交換で実現した「ブレンデッドモルト ジャパニーズウイスキー」で、2021年3月30日に発売されました。
            シナジーブレンドは長濱蒸溜所のノンピートモルト原酒と三郎丸蒸留所のピーテッドモルト原酒、エクストラ セレクテッドはそこに海外産モルト原酒を加えた構成です。
            ラベルには琵琶湖の自然と、砺波市のシンボルであるヒヨドリが描かれています。
          </p>
          <p>
            2024年10月1日に発売されたハイコースト蒸溜所とのシナジーブレンドは、ハイコースト蒸溜所のバーボン樽原酒と、長濱蒸溜所のピートタイプのバーボン樽原酒・シェリークォーター樽原酒を使い、両蒸溜所のブレンダーが共同でレシピを造ったと、長浜浪漫ビールのリリースで説明されています。
            ラベルにはスウェーデンの国鳥クロウタドリと、琵琶湖の水鳥コハクチョウが描かれています。
          </p>
          <p>
            長濱蒸溜所のほかの限定品は<Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルト</Link>、三郎丸蒸留所の限定品は<Link href="/articles/saburomaru-gyokuto/" className={linkCls}>三郎丸 玉兎</Link>にまとめています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「INAZUMA ウイスキー」「イナズマ 長濱」「INAZUMA 長濱」「イナズマ ウイスキー」で検索し、重複を除いた{es?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            タイトルの商品名でエディションを分け、2本以上のセット、他銘柄との組み合わせ、リキュールの「スペシャルクロスオーバー」は除いています。外れ値はIQR（四分位範囲の1.5倍）で除きました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>エディション</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {rows.map(({ key, label }) => {
                  const a = Y[key];
                  if (!a) return null;
                  return (
                    <tr key={key}>
                      <td>{label}</td>
                      <td>{ok(a) ? yenFmt(a.median as number) : "データ不足（n<20）"}</td>
                      <td>n={a.filtered_n}件</td>
                      <td>{range(a)}</td>
                      <td>{fmtDate(a.end_date_from)}〜{fmtDate(a.end_date_to)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。エクストラ セレクテッドは、初回・No.2・No.3 の価格と本数が同じため合算しています。
          </p>
          {es && ok(es) && es.max && es.q1 && es.q3 && (
            <p>
              エクストラ セレクテッドの落札中央値（{esMed}）は、参考小売価格の税込換算（{yenFmt(ES_IN)}・当サイト計算）の約{Math.round(((es.median as number) / ES_IN) * 100)}%でした。
              中央の半分（第1四分位〜第3四分位）は{yenFmt(es.q1)}〜{yenFmt(es.q3)}です。外れ値を除いた最高額は{yenFmt(es.max)}で、税抜の参考小売価格（{yenFmt(ES_EX)}）{es.max < ES_EX ? "に届いていません" : "以上でした"}。
              ほかのエディションは件数が少なく、相場を判断できる段階ではありません。売却を考える場合は、買取業者の査定額もあわせて確認することをおすすめします。
            </p>
          )}
          {es && !ok(es) && es.min && es.max && (
            <p>
              エクストラ セレクテッドの落札額（{range(es)}）は、参考小売価格の税込換算（{yenFmt(ES_IN)}・当サイト計算）の約{Math.round((es.min / ES_IN) * 100)}〜{Math.round((es.max / ES_IN) * 100)}%でした。
              どのエディションも件数が少なく、相場を判断できる段階ではありません。売却を考える場合は、買取業者の査定額もあわせて確認することをおすすめします。
            </p>
          )}

          <h2 id="faq">4. よくある質問</h2>
          <div className="space-y-3 not-prose">
            {faqs.map((f) => (
              <details key={f.q} className="bg-white border border-warm-border rounded-xl overflow-hidden">
                <summary className="flex items-center justify-between p-5 font-medium text-sm">
                  <span>{f.q}</span>
                </summary>
                <div className="px-5 pb-5 text-sm text-warm-gray leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>

          <h2 id="sources">5. 出典・集計方法</h2>
          <ul className="text-sm">
            <li>長濱蒸溜所（長浜浪漫ビール）「<a href={off.romanbeer_others} className={linkCls} rel="noopener" target="_blank">商品紹介 その他</a>」（{off.checked_at}確認）</li>
            <li>長濱蒸溜所（長浜浪漫ビール）「<a href={off.romanbeer_inazuma} className={linkCls} rel="noopener" target="_blank">INAZUMA イナズマ</a>」ブランドページ（{off.checked_at}確認）</li>
            <li>長浜浪漫ビール「<a href={off.prtimes_highcoast_2024} className={linkCls} rel="noopener" target="_blank">北欧蒸溜所ハイコースト×長濱蒸溜所「INAZUMA(イナズマ) シナジーブレンド」2024年10月1日(火)より限定発売</a>」（PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{es?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価</Link></li>
              <li><Link href="/articles/ryuka-whisky-teika/" className={linkCls}>琉歌 ウイスキー（新里酒造）の定価</Link></li>
              <li><Link href="/articles/nagahama-rum-cask-teika/" className={linkCls}>長濱 ラムカスクの定価</Link></li>
              <li><Link href="/articles/tiger-mask-whisky/" className={linkCls}>タイガーマスク ウイスキーの定価</Link></li>
              <li><Link href="/articles/saburomaru-gyokuto/" className={linkCls}>三郎丸 玉兎の定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取価格</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
