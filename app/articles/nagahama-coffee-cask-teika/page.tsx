import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-14 新規「長濱 コーヒーカスク」定価の受け皿（kw-expansion jpwhisky・深夜04時の回・手書き＝週次再生成の対象外）。
// nagahama-rum-cask-teika・nagahama-fifth-batch-teika と同じ定価型。
// 価格は長浜浪漫ビール株式会社の PR TIMES 000000075.000039741（2025/12/23）のみ（2026-12-14 確認）:
//   ノンピート カスクストレングス バッチ3656 500ml・57.6%・334本・17,000円＋税／ピーテッド カスクストレングス バッチ3657 500ml・55.9%・376本・17,000円＋税
//   2026/1/20 数量限定発売・東北萬国社（萬國珈琲）創業65周年・2度目の共同開発。コーヒー豆を貯蔵したバーボン樽で約3か月後熟。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。ラムコーヒーリキュールは除外。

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
const off = data.official as Record<string, string>;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const ok = (a: Agg | undefined): boolean => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const fetchedAt = Y["np"]?.fetched_at ?? "2026-12-14";
const rawN = Y["np"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "np", name: "シングルモルト長濱 コーヒーカスク ノンピート カスクストレングス バッチ3656", spec: "500ml・57.6%", n: "334本", price: "17,000円（税込18,700円）", rel: "2026年1月20日", src: "pr" },
  { key: "pt", name: "シングルモルト長濱 コーヒーカスク ピーテッド カスクストレングス バッチ3657", spec: "500ml・55.9%", n: "376本", price: "17,000円（税込18,700円）", rel: "2026年1月20日", src: "pr" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "長濱 コーヒーカスクの定価｜ノンピート・ピーテッドともに17,000円＋税（500ml）",
  description: "長濱蒸溜所と東北萬国社（萬國珈琲）の共同企画「シングルモルト長濱 コーヒーカスク」の価格を発売時のリリースでまとめました。ノンピート（57.6%・334本）とピーテッド（55.9%・376本）は、いずれも500ml・希望小売価格17,000円＋税です。",
  alternates: { canonical: "/articles/nagahama-coffee-cask-teika/" },
};

const faqs = [
  {
    q: "長濱 コーヒーカスクの定価はいくらですか？",
    a: "長浜浪漫ビールの発表では、ノンピート（バッチ3656）とピーテッド（バッチ3657）のどちらも、500mlで希望小売価格17,000円＋税です。",
  },
  {
    q: "何本造られましたか？",
    a: "ボトリング本数はノンピートが334本、ピーテッドが376本と発表されています。",
  },
  {
    q: "どんな造りのウイスキーですか？",
    a: "萬國珈琲のコーヒー豆を貯蔵してロースト香を移したバーボン樽で、長濱蒸溜所のモルト原酒を約3か月間後熟させたシングルモルトです。度数はノンピートが57.6%、ピーテッドが55.9%です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、ノンピートが${range(Y["np"])}（${Y["np"]?.filtered_n ?? 0}件）でした。ピーテッドの落札は見つかっていません。件数が少ないため中央値は出していません。`,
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
  { id: "teika", label: "1. 長濱 コーヒーカスク2種の価格" },
  { id: "line", label: "2. コーヒーカスクの造りと2種類の違い" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function NagahamaCoffeeCaskTeikaPage() {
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
            <li><span className="text-foreground">長濱 コーヒーカスクの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">長濱 コーヒーカスクの定価｜ノンピートとピーテッドの希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>長濱 コーヒーカスクは、ノンピート・ピーテッドとも希望小売価格17,000円＋税</strong>です（500ml・カスクストレングス）。</li>
              <li>ノンピート（バッチ3656）は57.6%・334本、ピーテッド（バッチ3657）は55.9%・376本です。</li>
              <li>東北萬国社（萬國珈琲）の創業65周年を記念した共同企画で、2026年1月20日に数量限定で発売されました。</li>
              <li>価格は長浜浪漫ビールが発売前に配信したプレスリリースの記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 長濱 コーヒーカスク2種の価格</h2>
          <p>
            「長濱 コーヒーカスク」は、滋賀県長浜市の長濱蒸溜所（長浜浪漫ビール株式会社）と、山形市のコーヒーロースター東北萬国社（萬國珈琲）が共同で開発したシングルモルトです。発売時のリリースに載っている2種類の価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>希望小売価格（税抜）</th><th>発売</th></tr>
              </thead>
              <tbody>
                {LINEUP.map((r) => (
                  <tr key={r.name}>
                    <td><a href={off[r.src]} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{r.spec}</td>
                    <td>{r.n}</td>
                    <td>{r.price}</td>
                    <td>{r.rel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※価格・本数・度数は長浜浪漫ビールのプレスリリース（2025年12月23日・PR TIMES）の記載です。税込価格は10%で計算した値です（{off.checked_at}確認）。
          </p>
          <p>
            2種類は同じ価格・同じ容量で、違いは原酒がピーテッドかノンピートかという点です。どちらも加水せずに瓶詰めしたカスクストレングスで、容量は長濱蒸溜所の限定品に多い500mlです。
          </p>
          <p>
            リリースでは、今回が長濱蒸溜所と東北萬国社の2度目の共同開発商品と紹介されています。商品に関する問い合わせ先は、長濱蒸溜所の販売代理店である株式会社都光と案内されています。
          </p>

          <h2 id="line">2. コーヒーカスクの造りと2種類の違い</h2>
          <p>
            リリースによると、萬國珈琲のコーヒー豆を貯蔵してロースト香を移した2種類のバーボン樽に、長濱蒸溜所のピーテッドとノンピートのモルト原酒をそれぞれ入れ、約3か月間後熟させています。
          </p>
          <p>
            テイスティングコメントでは、ノンピートは濃密なエスプレッソとダークチョコレートの香りに、バーボン樽由来のバニラやカラメルの甘さが重なると紹介されています。ピーテッドは、コーヒーのロースト香に長濱モルトの穏やかなピートスモークが加わり、コーヒーの苦味とスモーキーさが長く残ると説明されています。
          </p>
          <p>
            長濱蒸溜所は2016年に長濱浪漫ビールの施設内で稼働した、国内最小規模のクラフト蒸溜所です。アランビック型の小さなポットスチルで、樽の種類を変えた限定品を数多く出しています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「長濱 コーヒーカスク」「長濱 コーヒー」「長濱 COFFEE」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。コーヒーリキュールなどのウイスキー以外の商品は除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>定価</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {LINEUP.filter((r) => r.key).map((r) => {
                  const a = Y[r.key as string];
                  if (!a) return null;
                  return (
                    <tr key={r.key}>
                      <td><strong>{a.label}</strong></td>
                      <td>{r.price}</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満の区分は中央値を出していません。範囲は極端な値（四分位範囲の外側）を除いた値です。
          </p>
          <p>
            ノンピートは2件の落札で、1万4,000円台〜1万8,000円台でした。税込の希望小売価格18,700円の前後ですが、件数が少ないため目安として見てください。ピーテッドは今回の期間に落札が見つかりませんでした。
          </p>
          <p>
            334本・376本と本数が少ないため、オークションへの出品自体があまり多くありません。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>長浜浪漫ビール株式会社「<a href={off.pr} className={linkCls} rel="noopener" target="_blank">長濱蒸溜所 × 東北萬国社 共同企画「香りの共演」東北萬国社創業65周年記念「コーヒーカスクウイスキー」2種を同時発売</a>」（PR TIMES・2025年12月23日）</li>
            <li>長濱蒸溜所 <a href={off.home} className={linkCls} rel="noopener" target="_blank">公式サイト（ウイスキー）</a>（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/nagahama-rum-cask-teika/" className={linkCls}>長濱 ラムカスクの定価</Link></li>
              <li><Link href="/articles/nagahama-fifth-batch-teika/" className={linkCls}>長濱 フィフスの定価</Link></li>
              <li><Link href="/articles/nagahama-inazuma/" className={linkCls}>長濱 INAZUMAの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/nagahama-umeshu-teika/" className={linkCls}>長濱 梅酒の定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
