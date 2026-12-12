import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-13 新規「濱家 ウイスキー」定価の受け皿（kw-expansion jpwhisky・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は長濱蒸溜所（長浜浪漫ビール）公式の発売時ニュースのみ（2026-12-13 確認）:
//   ・ニュース 2024/12/24（20241224_id1786）＝ジャパニーズ コメディアン ウイスキー 濱家 ワールドモルト 700ml・47%・3,000本・希望小売価格 8,000円＋税・2025/1/21 数量限定発売
//     長濱蒸溜所チーフブレンダー屋久佑輔とかまいたちの濱家隆一氏が共同でブレンドしたワールドブレンデッドモルト。赤ワイン樽熟成の原酒がキーモルト・余韻にスモーキーなアクセント
//   ・商品一覧 /item/artists/（Relese 2025年1月・3,000本・参考小売価格〔税抜〕8,000円）
//   税込は当サイトの計算（消費税10%）。人物の紹介は発表の範囲だけ（コメントの引用・評価は書かない）。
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
const y = Y["hm"];
const fetchedAt = y?.fetched_at ?? "2026-12-13";
const P_EX = 8000; // 希望小売価格（税抜）
const P_IN = 8800; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "濱家 ウイスキーの定価｜ジャパニーズ コメディアン ウイスキー 濱家 ワールドモルト 8,000円＋税とヤフオクの落札額",
  description: "長濱蒸溜所の「ジャパニーズ コメディアン ウイスキー 濱家 ワールドモルト」（700ml・47%・3,000本）の定価は、発売時の発表で希望小売価格8,000円＋税、2025年1月21日数量限定発売です。どんなウイスキーか、ヤフオクの落札額をまとめています。",
  alternates: { canonical: "/articles/hamaie-whisky-teika/" },
};

const faqs = [
  {
    q: "濱家 ウイスキーの定価はいくらですか？",
    a: `長濱蒸溜所の発表では、ジャパニーズ コメディアン ウイスキー 濱家 ワールドモルト（700ml・47%）の希望小売価格は${yenFmt(P_EX)}＋税です。税込に直すと${yenFmt(P_IN)}です（当サイトの計算）。`,
  },
  {
    q: "どこが造っていますか？",
    a: "滋賀県長浜市の長濱蒸溜所（長浜浪漫ビール株式会社）です。同蒸溜所のチーフブレンダーと、お笑いコンビ・かまいたちの濱家隆一氏が共同でブレンドしたと発表されています。",
  },
  {
    q: "何本発売されましたか？",
    a: "ボトリング本数は3,000本で、2025年1月21日から数量限定で発売されました。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトが ${fetchedAt} に確認した落札は${y?.filtered_n ?? 0}件で、金額は${range(y)}でした。件数が少ないため中央値は出していません。`,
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
  { id: "teika", label: "1. 濱家 ウイスキーの定価と商品情報" },
  { id: "blend", label: "2. どんなウイスキーか" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function HamaieWhiskyTeikaPage() {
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
            <li><span className="text-foreground">濱家 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">濱家 ウイスキーの定価｜ジャパニーズ コメディアン ウイスキー 濱家 ワールドモルトの価格と落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>ジャパニーズ コメディアン ウイスキー 濱家 ワールドモルトの希望小売価格は<strong>700ml {yenFmt(P_EX)}＋税</strong>（税込{yenFmt(P_IN)}・当サイト計算）です。</li>
              <li>度数は47%、ボトリング本数は3,000本で、2025年1月21日から数量限定で発売されました。</li>
              <li>長濱蒸溜所（滋賀県長浜市）が造るワールドブレンデッドモルトです。</li>
              {y && <li>ヤフオクで確認できた落札は{y.filtered_n}件で、金額は{range(y)}でした（20件未満のため中央値は出していません）。</li>}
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

          <h2 id="teika">1. 濱家 ウイスキーの定価と商品情報</h2>
          <p>
            「濱家 ウイスキー」として検索されているのは、長濱蒸溜所が2025年1月に発売した「ジャパニーズ コメディアン ウイスキー 濱家 ワールドモルト」です。
            発売時に長濱蒸溜所が公表した製品情報は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>ジャパニーズ コメディアン ウイスキー 濱家 ワールドモルト</td></tr>
                <tr><th>容量・度数</th><td>700ml・47%</td></tr>
                <tr><th>ボトリング本数</th><td>3,000本</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}＋税（税込{yenFmt(P_IN)}・当サイト計算）</td></tr>
                <tr><th>発売日</th><td>2025年1月21日（火）数量限定</td></tr>
                <tr><th>原材料</th><td>モルト</td></tr>
                <tr><th>製造</th><td>長濱蒸溜所（長浜浪漫ビール株式会社）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※長濱蒸溜所のニュース（2024年12月24日）の製品情報より（{off.checked_at}確認）。公式の商品一覧（アーティストコラボ）でも参考小売価格（税抜）は8,000円、本数は3,000本と記載されています。
          </p>

          <h2 id="blend">2. どんなウイスキーか</h2>
          <p>
            発表によると、長濱蒸溜所のチーフブレンダーと、お笑いコンビ・かまいたちの濱家隆一氏が共同でブレンドしたワールドブレンデッドモルトです。
            ワインの風味を加えたいという考えから、赤ワイン樽で熟成した原酒をキーモルトにし、余韻に適度なスモーキーさが出るよう試作を重ねたと説明されています。
          </p>
          <p>
            蒸溜所のテイスティングコメントでは、色は「煌びやかなルビーカラー」、香りはチョコレートやイチジク、ナッツ、ドライフルーツ、味わいはシナモンや焼き菓子を思わせる温かみと、余韻のタンニンやオレンジのような柑橘のアクセントが挙げられています。
          </p>
          <p>
            長濱蒸溜所は、ほかにもアーティストとの共同企画のウイスキーを出しています。
            同じ蒸溜所のワールドモルトの定番は<Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価</Link>、シングルモルトの限定品は<Link href="/articles/nagahama-fifth-batch-teika/" className={linkCls}>長濱 ザ・フィフス バッチの定価</Link>で扱っています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「濱家 ウイスキー」「濱家 ワールドモルト」「コメディアン ウイスキー」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>濱家 ワールドモルト</strong>（700ml・47%）</td>
                    <td>{ok(y) ? yenFmt(y.median as number) : "データ不足（n<20）"}</td>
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
            4件のうち3件は3,850〜4,400円で、税込の希望小売価格（{yenFmt(P_IN)}）の半分ほどでした。
            9,700円で終わった1件もありますが、件数が少なく、相場として扱える水準ではありません。
            売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
            ジャパニーズウイスキー全般の売り方は<Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link>にまとめています。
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
            <li>長濱蒸溜所「<a href={off.news_hamaie} className={linkCls} rel="noopener" target="_blank">かまいたちの濱家氏自らブレンドレシピを考案したブレンデッドモルトウイスキー「ジャパニーズ コメディアン ウイスキー 濱家 ワールドモルト」を数量限定でボトリング。2025年1月21日(火)より新発売</a>」（2024年12月24日・{off.checked_at}確認）</li>
            <li>長濱蒸溜所「<a href={off.item_artists} className={linkCls} rel="noopener" target="_blank">商品一覧 アーティストコラボ</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価</Link></li>
              <li><Link href="/articles/nagahama-fifth-batch-teika/" className={linkCls}>長濱 ザ・フィフス バッチの定価</Link></li>
              <li><Link href="/articles/tiger-mask-whisky/" className={linkCls}>タイガーマスク ウイスキー</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
