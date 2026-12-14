import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-12 新規「SHINDO ウイスキー」定価の受け皿（kw-expansion whisky-lab・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は株式会社篠崎（新道蒸溜所・福岡県朝倉市）の PR TIMES リリースの「価格」のみ（2026-12-12 確認。リリースの表記は「価格」＝希望小売価格とは書かない）:
//   000000007（2025/6/11）EXPERIMENTAL 01＝シングルモルト・700ml・50%・生産10,000本・14,300円（税込）・2025/6/14 発売
//   000000008（2026/2/27）EXPERIMENTAL 02＝シングルモルト・700ml・48%・14,300円（税込）・2026/2/27 発売
//   000000009（2026/6/12）The Blended 2026 - Non Peated＝ブレンデッド・700ml・46%・5,940円（税込）・2026/6/15 発売
//   000000010（2026/10/15）Cross Distillery 01＝新潟亀田蒸溜所とのブレンデッドモルト・700ml・50%・16,500円（税込）・2026/10/15 発売
//   000000012（2026/12/11）YEAR-END NOTE 2026＝ブレンデッド・700ml・46%・6,930円（税込）・2026/12/10 数量限定
//   EXPERIMENTAL FOR CORES・百世不磨・カスクオーナー等はリリースなし＝価格は書かない（落札集計からも除外）。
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
const fetchedAt = Y["e01"]?.fetched_at ?? "2026-12-12";
const yc = Y["cd"];
const medC = ok(yc) ? yenFmt(yc.median as number) : null;

const ROWS: { key: string; name: string; price: number }[] = [
  { key: "e01", name: "SHINDO EXPERIMENTAL 01", price: 14300 },
  { key: "e02", name: "SHINDO EXPERIMENTAL 02", price: 14300 },
  { key: "bl", name: "SHINDO The Blended 2026 - Non Peated", price: 5940 },
  { key: "cd", name: "SHINDO Cross Distillery 01", price: 16500 },
  { key: "yn", name: "SHINDO YEAR-END NOTE 2026", price: 6930 },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "SHINDO（新道蒸溜所）ウイスキーの定価｜EXPERIMENTAL 01・02 14,300円ほか5本の価格とヤフオクの落札",
  description: "福岡県朝倉市の新道蒸溜所（株式会社篠崎）のウイスキー「SHINDO」の価格を、各リリースの記載でまとめました。EXPERIMENTAL 01・02は14,300円、The Blended 2026は5,940円、Cross Distillery 01は16,500円（いずれも税込）。ヤフオクの落札額も掲載しています。",
  alternates: { canonical: "/articles/shindo-whisky-teika/" },
};

const faqs = [
  {
    q: "SHINDO ウイスキーの定価はいくらですか？",
    a: "株式会社篠崎のリリースに記載された価格（税込・700ml）は、EXPERIMENTAL 01と02がいずれも14,300円、The Blended 2026 - Non Peatedが5,940円、Cross Distillery 01が16,500円、YEAR-END NOTE 2026が6,930円です。",
  },
  {
    q: "どこで造られていますか？",
    a: "福岡県朝倉市の株式会社篠崎（SHINDO LAB）が運営する新道蒸溜所です。EXPERIMENTAL 01は、2025年6月に蒸溜所のファーストリリースとして発売されたシングルモルトジャパニーズウイスキーです。",
  },
  {
    q: "Cross Distillery 01とは何ですか？",
    a: "異なる蒸溜所との原酒交換から生まれる「CROSS DISTILLERY シリーズ」の第一弾で、新潟亀田蒸溜所とのコラボレーションによるブレンデッドモルトジャパニーズウイスキーです。2026年10月15日に発売されました。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: yc && ok(yc)
      ? `当サイトが ${fetchedAt} に集計した Cross Distillery 01 の落札中央値は${medC}（n=${yc.filtered_n}件）でした。ほかの4本は20件未満のため範囲だけを掲載しています。`
      : `当サイトの集計（${fetchedAt}）では、どの商品も20件に届かないため中央値は出していません。`,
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
  { id: "teika", label: "1. SHINDO ウイスキーの価格一覧" },
  { id: "line", label: "2. 各商品の特徴" },
  { id: "souba", label: "3. ヤフオクでの落札と価格の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function ShindoWhiskyTeikaPage() {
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
            <li><span className="text-foreground">SHINDO ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">SHINDO（新道蒸溜所）ウイスキーの定価｜発売された5本の価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>シングルモルトの<strong>EXPERIMENTAL 01・02はいずれも14,300円（税込）</strong>です。</li>
              <li>ブレンデッドの<strong>The Blended 2026 - Non Peatedは5,940円</strong>、<strong>YEAR-END NOTE 2026は6,930円</strong>（いずれも税込）です。</li>
              <li>新潟亀田蒸溜所とのブレンデッドモルト<strong>Cross Distillery 01は16,500円（税込）</strong>です。</li>
              <li>価格はいずれも株式会社篠崎の PR TIMES リリースの記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. SHINDO ウイスキーの価格一覧</h2>
          <p>
            「SHINDO」は、福岡県朝倉市の株式会社篠崎（SHINDO LAB）が運営する新道蒸溜所のウイスキーです。
            同社が PR TIMES で発売を告知した5本の価格を、発売順に並べました。容量はいずれも700mlです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>種類</th><th>度数</th><th>価格（税込）</th><th>発売日</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>EXPERIMENTAL 01</strong></td><td>シングルモルト</td><td>50%</td><td>14,300円</td><td>2025/6/14</td></tr>
                <tr><td><strong>EXPERIMENTAL 02</strong></td><td>シングルモルト</td><td>48%</td><td>14,300円</td><td>2026/2/27</td></tr>
                <tr><td><strong>The Blended 2026 - Non Peated</strong></td><td>ブレンデッド</td><td>46%</td><td>5,940円</td><td>2026/6/15</td></tr>
                <tr><td><strong>Cross Distillery 01</strong></td><td>ブレンデッドモルト</td><td>50%</td><td>16,500円</td><td>2026/10/15</td></tr>
                <tr><td><strong>YEAR-END NOTE 2026</strong></td><td>ブレンデッド</td><td>46%</td><td>6,930円</td><td>2026/12/10（数量限定）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※株式会社篠崎の各リリース（2025/6/11・2026/2/27・2026/6/12・2026/10/15・2026/12/11）の「価格」より（{off.checked_at}確認）。リリースの表記は「価格」で、「希望小売価格」とは書かれていません。
          </p>
          <p>
            このほか、オークションには「EXPERIMENTAL FOR CORES」や「百世不磨」、カスクオーナー向けのボトルなども出品されていますが、価格を記載したリリースが見つからないため、この表には載せていません。
          </p>

          <h2 id="line">2. 各商品の特徴</h2>
          <p>
            EXPERIMENTAL 01は蒸溜所のファーストリリースで、生産本数は10,000本、度数は加水による変化も楽しめるよう50%に設定したと説明されています。
            約9か月後のEXPERIMENTAL 02は、熟度を増した原酒をヴァッティングした新作で、度数は48%です。
          </p>
          <p>
            The Blended 2026 - Non Peatedは蒸溜所初のブレンデッドジャパニーズウイスキーで、リリースでは発売前に国際的なコンペティションでGOLDを受賞したとされています。
            Cross Distillery 01は、異なる蒸溜所との原酒交換から生まれる「CROSS DISTILLERY シリーズ」の第一弾で、新潟亀田蒸溜所とのブレンデッドモルトです。
            新潟亀田蒸溜所のウイスキーの価格は<Link href="/articles/kameda-distillery-whisky/" className={linkCls}>新潟亀田蒸溜所のウイスキー</Link>のページにまとめています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と価格の差</h2>
          <p>
            ヤフオクの落札済みオークションを「SHINDO ウイスキー」「新道蒸溜所」「SHINDO EXPERIMENTAL」「SHINDO Blended」で検索し、重複を除いた{Y["e01"]?.raw_n}件のタイトルを1件ずつ確認しました。
            ニューメイク・ジン・ラム、EXPERIMENTAL FOR CORES、亀田蒸溜所側の「KAMEDA85 feat. SHINDO」、百貨店やイベントの限定品、セットは別の商品として除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>価格（税込）</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {ROWS.map((r) => {
                  const a = Y[r.key];
                  if (!a) return null;
                  return (
                    <tr key={r.key}>
                      <td><strong>{r.name}</strong></td>
                      <td>{yenFmt(r.price)}</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満の区分は中央値を出していません。
          </p>
          <p>
            件数が20件を超えたのはCross Distillery 01だけで、落札中央値は{medC ?? "集計中"}と、価格（16,500円）の約6割でした。
            EXPERIMENTAL 01・02の落札は6,600〜9,075円で、価格（14,300円）を下回っています。
            The Blended 2026は4,000〜5,000円台が中心で、価格（5,940円）と同額で終わった出品もありました。
            発売から間もない商品が多く、出品が続いている間は落札額が動きやすい点にご注意ください。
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
            <li>株式会社篠崎「<a href={off.prtimes_e01} className={linkCls} rel="noopener" target="_blank">新道蒸溜所より、初となるシングルモルトジャパニーズウイスキー「SHINDO EXPERIMENTAL 01」が、6月14日(土) 全国一斉発売！</a>」（2025/6/11・PR TIMES）</li>
            <li>株式会社篠崎「<a href={off.prtimes_e02} className={linkCls} rel="noopener" target="_blank">シングルモルト・ジャパニーズウイスキー「SHINDO EXPERIMENTAL 02」。2月27日(金)より全国一斉発売。</a>」（2026/2/27・PR TIMES）</li>
            <li>株式会社篠崎「<a href={off.prtimes_blended} className={linkCls} rel="noopener" target="_blank">新道蒸溜所、初のブレンデッドジャパニーズウイスキー「SHINDO The Blended 2026 - Non Peated」を6月15日（月）に全国一斉発売</a>」（2026/6/12・PR TIMES）</li>
            <li>株式会社篠崎「<a href={off.prtimes_cross} className={linkCls} rel="noopener" target="_blank">CROSS DISTILLERY シリーズ第一弾、新潟亀田蒸溜所との原酒交換から生まれたウイスキーを発売</a>」（2026/10/15・PR TIMES）</li>
            <li>株式会社篠崎「<a href={off.prtimes_yearend} className={linkCls} rel="noopener" target="_blank">新道蒸溜所、一年の熟成と探究を振り返る「SHINDO YEAR-END NOTE 2026」を12月10日より数量限定発売。</a>」（2026/12/11・PR TIMES）</li>
            <li>いずれも{off.checked_at}確認。ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/rintaro-whisky-teika/" className={linkCls}>林太郎 ウイスキー（千代むすび酒造）の定価</Link></li>
              <li><Link href="/articles/kameda-distillery-whisky/" className={linkCls}>新潟亀田蒸溜所のウイスキー</Link></li>
              <li><Link href="/articles/togouchi-misty-teika/" className={linkCls}>戸河内 MISTYの定価</Link></li>
              <li><Link href="/articles/kyoto-miyako-whisky-teika/" className={linkCls}>京都みやこ ウイスキー（京都ウイスキー 西陣織）の定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
