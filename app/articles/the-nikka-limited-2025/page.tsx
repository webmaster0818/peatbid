import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-07 新規「ザ ニッカ リミテッド 2025」受け皿（kw-expansion whisky777・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格・仕様はアサヒビールのリリース（2025/9/9・asahibeer.co.jp と PR TIMES 000001424.000016166）とニッカ公式の商品ページのみ：
//   ザ・ニッカ リミテッド＝700ml・48%・日本4,000本／海外4,000本・国内の参考小売価格 15万円（税別）/16万5,000円（税込）・発売日「11月5日」。
//   PR TIMES 掲載版の冒頭に「サイバー攻撃に起因するシステム障害の影響により、本商品の発売を延期します」の注記あり（新しい発売日の記載なし）。
//   → 実際の発売日は書かない（公式で確認できないため）。ニッカ公式の商品ページは参考小売価格（税抜）150,000円・700ml・48%（2026-12-07 確認）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。件数は20件前後を行き来するため、本文は中央値あり・なしの両方に対応（2026-12-28）。
//    asahibeer.co.jp・nikka.com は 12/28 に 403（robots.txt も読めない）＝再確認は PR TIMES だけ。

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
const ok = (a: Agg | undefined): a is Agg => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const y = Y["700"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-07";

const P_EX = 150000; // 国内の参考小売価格（税別）
const P_IN = 165000; // 国内の参考小売価格（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "ザ・ニッカ リミテッド 2025の定価｜参考小売価格16万5,000円（税込）・国内4,000本とヤフオク落札額",
  description: "ザ・ニッカ リミテッドは、ニッカウヰスキーの新旧チーフブレンダーが手がけた数量限定のブレンデッドウイスキーで、700ml・48%・国内の参考小売価格15万円（税別）・16万5,000円（税込）、国内4,000本です。ヤフオクの落札額と比べています。",
  alternates: { canonical: "/articles/the-nikka-limited-2025/" },
};

const faqs = [
  {
    q: "ザ・ニッカ リミテッドの定価はいくらですか？",
    a: `アサヒビールが2025年9月9日に発表したリリースでは、ザ・ニッカ リミテッド（700ml・48%）の国内の参考小売価格は${yenFmt(P_EX)}（税別）、${yenFmt(P_IN)}（税込）です。ニッカウヰスキーの商品ページにも参考小売価格（税抜）150,000円と記載されています。`,
  },
  {
    q: "何本販売されましたか？",
    a: "リリースの販売本数は、日本4,000本・海外4,000本の計8,000本です。オーセンティックバーやホテルバー、百貨店などを中心に販売すると記載されています。",
  },
  {
    q: "発売日はいつですか？",
    a: "2025年9月9日のリリースでは国内の発売日は11月5日とされていましたが、PR TIMESに掲載されたリリースの冒頭には、サイバー攻撃に起因するシステム障害の影響により発売を延期する旨が追記されています。延期後の発売日は公式の情報で確認できなかったため、当サイトでは掲載していません。",
  },
  {
    q: "ザ・ニッカ リミテッドはヤフオクでいくらで落札されていますか？",
    a: y
      ? `当サイトの集計（取得日 ${fetchedAt}）では、700mlの単品の${med ? `落札中央値は${med}（${y.filtered_n}件・範囲 ${range(y)}）でした。` : `落札額は${range(y)}（${y.filtered_n}件）でした。20件に満たないため中央値は出していません。`}`
      : "落札データを集計中です。",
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
  { id: "teika", label: "1. ザ・ニッカ リミテッドの定価（参考小売価格）" },
  { id: "blend", label: "2. 新旧チーフブレンダーと使われた原酒" },
  { id: "souba", label: "3. ヤフオクの落札額と定価の比較" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function TheNikkaLimited2025Page() {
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
            <li><span className="text-foreground">ザ・ニッカ リミテッド 2025</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ザ・ニッカ リミテッド 2025の定価｜国内4,000本の参考小売価格とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>ザ・ニッカ リミテッドの国内の参考小売価格は<strong>700ml {yenFmt(P_EX)}（税別）・{yenFmt(P_IN)}（税込）</strong>です（2025年9月9日 アサヒビール発表）。</li>
              <li>販売本数は<strong>日本4,000本・海外4,000本</strong>の数量限定です。</li>
              {y && (
                <li>
                  {med
                    ? <>ヤフオクの700ml単品の落札中央値は<strong>{med}</strong>（{y.filtered_n}件・範囲 {range(y)}）</>
                    : <>ヤフオクの700ml単品の落札額は<strong>{range(y)}</strong>（{y.filtered_n}件・中央値は20件未満のため非掲載）</>}
                  {y.max && y.max < P_IN ? "で、税込の参考小売価格を下回っています。" : "です。"}
                </li>
              )}
              <li>掲載している落札額は<strong>落札された市場価格</strong>です。業者の買取額はここから手数料等を引いた水準になります。</li>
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

          <h2 id="teika">1. ザ・ニッカ リミテッドの定価（参考小売価格）</h2>
          <p>
            アサヒビールとニッカウヰスキーは2025年9月9日、ブレンデッドウイスキー「ザ・ニッカ」ブランドから『ザ・ニッカ リミテッド』を日本と海外で計8,000本販売すると発表しました。
            リリースの商品概要は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>ザ・ニッカ リミテッド</td></tr>
                <tr><th>容量・度数</th><td>瓶700ml・48%</td></tr>
                <tr><th>国内の参考小売価格</th><td>{yenFmt(P_EX)}（税別）／{yenFmt(P_IN)}（税込）</td></tr>
                <tr><th>販売本数</th><td>日本4,000本・海外4,000本</td></tr>
                <tr><th>発売日</th><td>発表時は11月5日（PR TIMES 掲載版に発売延期の追記あり・延期後の日付は記載なし）</td></tr>
                <tr><th>主な販売先</th><td>オーセンティックバー、ホテルバー、百貨店など</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※アサヒビールのリリース（2025年9月9日・同社サイトと PR TIMES）とニッカウヰスキーの商品ページより（{off.checked_at}確認・PR TIMES 掲載版は{off.prtimes_checked_at}に再確認）。参考小売価格は特約店・販売店の価格設定を拘束するものではないと記載されています。
          </p>
          <p>
            商品名に年の表記はありませんが、ヤフオクの出品タイトルでは「ザ・ニッカ リミテッド 2025」「プレミアム・ブレンデッド・ウイスキー リミテッド 2025」と書かれることが多く、当サイトでは同じ商品（700ml・48%）として扱っています。
          </p>

          <h2 id="blend">2. 新旧チーフブレンダーと使われた原酒</h2>
          <p>
            リリースによると、ザ・ニッカ リミテッドはブレンド技術の継承に焦点を当て、2024年までチーフブレンダーを務めた尾崎裕美氏と、2025年に就任した井関潤治氏の2人がつくったブレンデッドウイスキーです。
            宮城峡蒸溜所のモルト、2025年に創業200周年を迎えたベン・ネヴィス蒸溜所のモルトの古酒、余市蒸溜所のモルト、門司工場とさつま司蒸溜蔵のウイスキーなどを使っています。
          </p>
          <p>
            ニッカウヰスキーの商品ページでは、水楢（ミズナラ）新樽のモルトや、熱帯の果実の香りがする余市モルトなども特徴として挙げられています。黒のボトルと黒い和紙ラベルが外観の目印です。
          </p>

          <h2 id="souba">3. ヤフオクの落札額と定価の比較</h2>
          <p>
            ヤフオクの落札済みオークションを3つの検索語（「ザ・ニッカ リミテッド」「ザ ニッカ リミテッド」「ニッカ リミテッド 2025」）で検索し、重複を除いた{y?.raw_n}件の出品タイトルを確認しました。
            700mlの単品だけを残し、空き瓶を除いたうえで、IQR（四分位範囲の1.5倍）で外れ値を除いています。{med ? "" : "件数が20件に満たないため、中央値は出さずに範囲だけを掲載します。"}
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>ザ・ニッカ リミテッド</strong>（700ml・48%）</td>
                    <td>{med ?? "データ不足（n<20）"}</td>
                    <td>n={y.filtered_n}件</td>
                    <td>{range(y)}</td>
                    <td>{fmtDate(y.end_date_from)}〜{fmtDate(y.end_date_to)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大150件です。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。
          </p>
          {y && y.max && y.min && (
            <p>
              {med ? `落札中央値は、税込の参考小売価格の約${Math.round(((y.median as number) / P_IN) * 100)}%です。` : ""}
              集計した落札額の上限（{yenFmt(y.max)}）は、税込の参考小売価格（{yenFmt(P_IN)}）の約{Math.round((y.max / P_IN) * 100)}%、下限（{yenFmt(y.min)}）は約{Math.round((y.min / P_IN) * 100)}%でした。
              {y.max < P_IN ? "集計した範囲では、定価を上回る取引は見られませんでした。" : ""}高額品のため、売却の際は複数の業者の査定額を比べてください。
            </p>
          )}

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>付属品をそろえる</strong>: 出品タイトルには「箱」「外箱」「冊子」付きと書かれたものが多くあります。付属品の有無は査定の申込みに書いてください。</li>
            <li><strong>ほかの「ザ・ニッカ」と区別する</strong>: 定番の「ザ・ニッカ」とは別の限定品です。黒のボトル・黒い和紙ラベルと度数（48%）を伝えると特定しやすくなります。</li>
            <li><strong>ニッカのほかの銘柄も確認する</strong>: 相場は<Link href="/articles/taketsuru-kaitori/" className={linkCls}>竹鶴の買取価格</Link>や<Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取価格</Link>にまとめています。手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>をご覧ください。</li>
          </ul>

          <h2 id="faq">5. よくある質問</h2>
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

          <h2 id="sources">6. 出典・集計方法</h2>
          <ul className="text-sm">
            <li>アサヒビール「<a href={off.asahi_2025_0909} className={linkCls} rel="noopener" target="_blank">『ザ・ニッカ リミテッド』11月5日数量限定発売</a>」（2025年9月9日・{off.checked_at}確認）</li>
            <li>アサヒビール「<a href={off.prtimes_2025_0909} className={linkCls} rel="noopener" target="_blank">『ザ・ニッカ リミテッド』11月5日数量限定発売</a>」（2025年9月9日・PR TIMES 掲載版・発売延期の追記を含む・{off.prtimes_checked_at}確認）</li>
            <li>ニッカウヰスキー「<a href={off.nikka_brand} className={linkCls} rel="noopener" target="_blank">ザ・ニッカ リミテッド</a>」商品ページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/nikka-frontier-teika/" className={linkCls}>ニッカ フロンティアの定価と落札相場</Link></li>
              <li><Link href="/articles/miyagikyo-10-teika/" className={linkCls}>宮城峡10年の定価と落札相場</Link></li>
              <li><Link href="/articles/yoichi-aromatic-yeast/" className={linkCls}>余市 アロマティックイーストの定価と落札相場</Link></li>
              <li><Link href="/articles/taketsuru-17-teika/" className={linkCls}>竹鶴17年の定価と落札相場</Link></li>
              <li><Link href="/articles/taketsuru-kaitori/" className={linkCls}>竹鶴の買取価格</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
