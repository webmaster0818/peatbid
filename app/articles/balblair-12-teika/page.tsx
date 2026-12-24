import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-10 新規「バルブレア 12年」定価の受け皿（kw-expansion whisky-lab・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は輸入元・三陽物産の商品ページのみ（2026-12-10 確認）:
//   バルブレア 12年 700ml・46%・希望小売価格 8,300円（税別）。15年 14,500円・18年 24,000円・25年 130,000円（いずれも税別・700ml・46%）。
//   ブランドページ：1790年創業・ノンピート・ポットスチル2基・8人のチーム・かつてバランタインの主要原酒。商品ページ：2019年にラインナップ一新。
//   発売日・価格改定日の記載なし＝書かない。税込は当サイト計算（×1.1）。
//   ヤフオクは n=5＝中央値なし・範囲のみ。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。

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
const y = Y["700"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-10";

const P_EX = 8300; // 希望小売価格（税別）
const P_IN = 9130; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "バルブレア 12年の定価｜希望小売価格8,300円（税別）と15年・18年・25年、ヤフオクの落札額",
  description: "バルブレア 12年（700ml・46%）の定価は、輸入元・三陽物産の商品ページで希望小売価格8,300円（税別）です。15年・18年・25年の希望小売価格と、ヤフオクでの単品の落札額の範囲をまとめています。",
  alternates: { canonical: "/articles/balblair-12-teika/" },
};

const faqs = [
  {
    q: "バルブレア 12年の定価はいくらですか？",
    a: `輸入元の三陽物産の商品ページでは、バルブレア 12年（700ml・46%）の希望小売価格は${yenFmt(P_EX)}（税別）です。消費税10%を加えると${yenFmt(P_IN)}になります（税込額は当サイトの計算）。`,
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した単品の落札中央値は${med}（n=${y.filtered_n}件）でした。`
      : `当サイトが ${fetchedAt} に確認した単品の落札は${y?.filtered_n ?? 0}件で、金額は${range(y)}でした。20件に届かないため中央値は出していません。`,
  },
  {
    q: "バルブレアにヴィンテージ表記のボトルがあるのはなぜですか？",
    a: "三陽物産の商品ページでは、12年・15年・18年は「2019年よりラインナップが一新された」コア・アイテムと説明されています。ヤフオクでは年数表記の現行品のほか、蒸溜年を表記した以前のボトルや、ボトラーズ（独立瓶詰業者）のバルブレアも出品されています。このページの落札の集計には、現行の「12年」表記の単品だけを含めています。",
  },
  {
    q: "バルブレアはピートの効いたウイスキーですか？",
    a: "三陽物産のブランドページでは、バルブレアは「ハイランド流のノンピートで、とてもフルーティーな味わいが特長」と紹介されています。",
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
  { id: "teika", label: "1. バルブレア 12年の定価と商品情報" },
  { id: "lineup", label: "2. 15年・18年・25年の希望小売価格" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function Balblair12TeikaPage() {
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
            <li><span className="text-foreground">バルブレア 12年の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">バルブレア 12年の定価｜希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>バルブレア 12年の希望小売価格は<strong>700ml {yenFmt(P_EX)}（税別）</strong>です（輸入元・三陽物産の商品ページ、{off.checked_at}確認）。</li>
              <li>同じシリーズの15年は14,500円、18年は24,000円、25年は130,000円（いずれも税別）です。</li>
              {y && <li>ヤフオクで確認できた単品の落札は{y.filtered_n}件で、金額は{range(y)}でした（20件未満のため中央値は出していません）。</li>}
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

          <h2 id="teika">1. バルブレア 12年の定価と商品情報</h2>
          <p>
            バルブレアは、スコットランドのハイランド地方にある1790年創業の蒸溜所です。
            三陽物産のブランドページによると、蒸溜所は8人のチームとポットスチル2基で運営され、ラベル貼りまで蒸溜所の手で行われています。
            かつてはバランタインの主要原酒として使われていたため、シングルモルトとしては市場にあまり出回らなかったと紹介されています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>バルブレア 12年（Balblair 12 years old）</td></tr>
                <tr><th>容量・度数</th><td>700ml・46%</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税別）／税込 {yenFmt(P_IN)}（当サイト計算）</td></tr>
                <tr><th>熟成</th><td>アメリカンオークのバーボン樽と「ダブルファイヤード製法」のアメリカンオーク樽</td></tr>
                <tr><th>仕様</th><td>ナチュラルカラー・ノンチルフィルタード</td></tr>
                <tr><th>原産地</th><td>スコットランド（ハイランド）</td></tr>
                <tr><th>輸入元</th><td>三陽物産株式会社</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※三陽物産「バルブレア 12年」商品ページより（{off.checked_at}確認）。発売日・価格改定日は記載がないため掲載していません。
          </p>
          <p>
            商品ページでは、12年の特長としてバーボン樽由来のクリーミーなバニラ香と力強い味わいが挙げられています。
            15年・18年はバーボン樽で熟成した後にファーストフィルのシェリー樽で後熟しており、シェリー樽を使わない点が12年との違いです。
          </p>

          <h2 id="lineup">2. 15年・18年・25年の希望小売価格</h2>
          <p>三陽物産の商品ページに掲載されているバルブレア4品を、希望小売価格（税別）の順に並べました。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>熟成の樽（商品ページの記載）</th><th>希望小売価格（税別）</th><th>12年との差</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>バルブレア 12年</strong>（このページ）</td><td>バーボン樽・アメリカンオーク樽</td><td>8,300円</td><td>—</td></tr>
                <tr><td>バルブレア 15年</td><td>バーボン樽→ファーストフィルのシェリー樽で後熟</td><td>14,500円</td><td>+6,200円</td></tr>
                <tr><td>バルブレア 18年</td><td>バーボン樽→ファーストフィルのシェリー樽で後熟</td><td>24,000円</td><td>+15,700円</td></tr>
                <tr><td>バルブレア 25年</td><td>バーボン樽→スパニッシュオーク樽</td><td>130,000円</td><td>+121,700円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※いずれも700ml・46%。三陽物産の各商品ページより（{off.checked_at}確認）。</p>
          <p>
            12年から15年へは約1.7倍、18年へは約2.9倍の価格です。
            同じ三陽物産が扱うハイランドのシングルモルトでは、<Link href="/articles/ancnoc-12-teika/" className={linkCls}>アンノック 12年</Link>（5,800円・税別）よりも2,500円高い価格設定です。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「バルブレア 12年」「バルブレア12年」「balblair 12」で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            ほかの銘柄との2本セット、空き瓶、ボトラーズ（トンプソン・ブラザーズの2011年蒸溜の12年）を除くと、現行の12年の単品は{y?.title_filtered_n ?? 0}件でした。外れ値はIQR（四分位範囲の1.5倍）で除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>バルブレア 12年</strong>（700ml・46%）</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満のため中央値は出していません。
          </p>
          <p>
            単品の落札は件数が少なく、金額は{range(y)}でした。いずれも税込換算の希望小売価格（{yenFmt(P_IN)}）の半分以下です。
            同じ期間には、スペイバーン 10年やハイランドパーク 12年などと組み合わせた2本セットの落札も単品と同じくらいの件数がありました（このページの集計には含めていません）。
            売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
          </p>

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
            <li>三陽物産「<a href={off.sanyo_balblair12} className={linkCls} rel="noopener" target="_blank">バルブレア 12年</a>」商品ページ（{off.checked_at}確認）</li>
            <li>三陽物産「<a href={off.sanyo_balblair15} className={linkCls} rel="noopener" target="_blank">15年</a>」「<a href={off.sanyo_balblair18} className={linkCls} rel="noopener" target="_blank">18年</a>」「<a href={off.sanyo_balblair25} className={linkCls} rel="noopener" target="_blank">25年</a>」商品ページ（{off.checked_at}確認）</li>
            <li>三陽物産「<a href={off.sanyo_brand} className={linkCls} rel="noopener" target="_blank">バルブレア蒸溜所</a>」ブランドページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ancnoc-12-teika/" className={linkCls}>アンノック 12年の定価</Link></li>
              <li><Link href="/articles/glenrothes-18-teika/" className={linkCls}>グレンロセス 18年の定価</Link></li>
              <li><Link href="/articles/tomatin-12-teika/" className={linkCls}>トマーティン 12年の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
