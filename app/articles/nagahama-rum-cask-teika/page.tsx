import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-13 新規「長濱 ラムカスク」定価の受け皿（kw-expansion whisky-lab・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は長濱蒸溜所（長浜浪漫ビール）公式のみ（2026-12-13 確認）:
//   ・ニュース 2025/3/18（20250318_id1958）＝シングルカスクシリーズ 2025 の2種・2025/4/1 数量限定発売
//     ラムカスク カスクストレングスバッチ 2524：500ml・57.1%・406本・希望小売価格 17,000円＋税。2020/5 蒸溜のピーテッド原酒→アイラクォーターカスク 2年3か月→2022/8 ラムカスクへリフィル・合計4年5か月
//     マデイラカスク カスクストレングス バッチ 2883：500ml・57.2%・296本・希望小売価格 18,000円＋税。2019 蒸溜のヘビリーピーテッド→バーボンバレル 4年2か月→マデイラ約1年半・合計5年8か月
//   ・商品一覧 /item/singlemalt/（Relese 2025年4月・参考小売価格〔税抜〕17,000円）
//   税込は当サイトの計算（消費税10%）。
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
const y = Y["rum"];
const fetchedAt = y?.fetched_at ?? "2026-12-13";
const P_EX = 17000; // 希望小売価格（税抜）
const P_IN = 18700; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "長濱 ラムカスクの定価｜希望小売価格17,000円＋税（500ml・406本）とヤフオクの落札額",
  description: "シングルモルト長濱 ラムカスク カスクストレングスバッチ 2524（500ml・57.1%・406本）の定価は、長濱蒸溜所の発表で希望小売価格17,000円＋税、2025年4月1日数量限定発売です。熟成の経緯、同時発売のマデイラカスクとの違い、ヤフオクの落札額をまとめています。",
  alternates: { canonical: "/articles/nagahama-rum-cask-teika/" },
};

const faqs = [
  {
    q: "長濱 ラムカスクの定価はいくらですか？",
    a: `長濱蒸溜所の発表では、シングルモルト長濱 ラムカスク カスクストレングスバッチ 2524（500ml・57.1%）の希望小売価格は${yenFmt(P_EX)}＋税です。税込に直すと${yenFmt(P_IN)}です（当サイトの計算）。`,
  },
  {
    q: "何本発売されましたか？",
    a: "ボトリング本数は406本で、2025年4月1日から数量限定で発売されました。シングルカスクシリーズ 2025 として、マデイラカスク バッチ 2883 と同時に発売されています。",
  },
  {
    q: "どのように熟成されていますか？",
    a: "2020年5月に長濱蒸溜所で蒸溜したピーテッド原酒を、アイラクォーターカスクで2年3か月熟成し、2022年8月にラムカスクへ詰め替えてさらに熟成しています。合計の熟成期間は4年5か月です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトが ${fetchedAt} に確認したラムカスク バッチ 2524 の落札は${y?.filtered_n ?? 0}件で、金額は${range(y)}でした。件数が少ないため中央値は出していません。`,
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
  { id: "teika", label: "1. 長濱 ラムカスクの定価と商品情報" },
  { id: "madeira", label: "2. 同時発売のマデイラカスクとの違い" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function NagahamaRumCaskTeikaPage() {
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
            <li><span className="text-foreground">長濱 ラムカスクの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">長濱 ラムカスクの定価｜希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>シングルモルト長濱 ラムカスク カスクストレングスバッチ 2524の希望小売価格は<strong>500ml {yenFmt(P_EX)}＋税</strong>（税込{yenFmt(P_IN)}・当サイト計算）です。</li>
              <li>度数は57.1%、ボトリング本数は406本で、2025年4月1日から数量限定で発売されました。</li>
              <li>ピーテッド原酒をアイラクォーターカスクからラムカスクへ詰め替え、合計4年5か月熟成しています。</li>
              {y && <li>ヤフオクで確認できたバッチ 2524 の落札は{y.filtered_n}件で、金額は{range(y)}でした（20件未満のため中央値は出していません）。</li>}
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

          <h2 id="teika">1. 長濱 ラムカスクの定価と商品情報</h2>
          <p>
            「長濱 ラムカスク」は、滋賀県長浜市の長濱蒸溜所（長浜浪漫ビール株式会社）が、シングルカスクシリーズ 2025 として発売したカスクストレングスのシングルモルトです。
            正式な商品名は「シングルモルト長濱 ラムカスク カスクストレングスバッチ 2524」で、加水せずにボトリングされています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>シングルモルト長濱 ラムカスク カスクストレングスバッチ 2524</td></tr>
                <tr><th>容量・度数</th><td>500ml・57.1%</td></tr>
                <tr><th>ボトリング本数</th><td>406本</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}＋税（税込{yenFmt(P_IN)}・当サイト計算）</td></tr>
                <tr><th>発売日</th><td>2025年4月1日（火）数量限定</td></tr>
                <tr><th>熟成</th><td>2020年5月蒸溜のピーテッド原酒／アイラクォーターカスク 2年3か月 → 2022年8月にラムカスクへ詰め替え／合計4年5か月</td></tr>
                <tr><th>製造</th><td>長濱蒸溜所（長浜浪漫ビール株式会社）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※長濱蒸溜所のニュース（2025年3月18日）の製品情報より（{off.checked_at}確認）。公式の商品一覧でも参考小売価格（税抜）は17,000円、発売は2025年4月と記載されています。
          </p>
          <p>
            発表では、ラム樽に由来するみずみずしくフルーティーな香味が特徴とされています。
            テイスティングコメントでは、香りにブラウンシュガーやキャラメル、バナナ、熟したレーズン、味わいにバナナや黒糖のような甘さと、ピーテッド原酒由来の塩キャラメルを思わせる風味が挙げられています。
            スモーキーさは「主張し過ぎない」程度と説明されています。
          </p>

          <h2 id="madeira">2. 同時発売のマデイラカスクとの違い</h2>
          <p>同じ日に発売されたシングルカスクシリーズ 2025 のもう1本と並べると、次のとおりです。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>希望小売価格（税抜）</th><th>原酒・熟成</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>ラムカスク バッチ 2524</strong>（このページ）</td><td>500ml・57.1%</td><td>406本</td><td>17,000円</td><td>ピーテッド・合計4年5か月</td></tr>
                <tr><td>マデイラカスク バッチ 2883</td><td>500ml・57.2%</td><td>296本</td><td>18,000円</td><td>ヘビリーピーテッド・合計5年8か月</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※長濱蒸溜所のニュース（2025年3月18日）より（{off.checked_at}確認）。</p>
          <p>
            マデイラカスクは、2019年に蒸溜したヘビリーピーテッド原酒をバーボンバレルで4年2か月熟成した後、マデイラワインの樽で約1年半後熟させたものです。
            ラムカスクより熟成が長く、本数が少ない分、希望小売価格は1,000円高く設定されています。
            同じ蒸溜所の定番に近いシングルモルトの価格は<Link href="/articles/nagahama-fifth-batch-teika/" className={linkCls}>長濱 ザ・フィフス バッチの定価</Link>で、ワールドモルトの価格は<Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガンの定価</Link>のページで扱っています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「長濱 ラムカスク」「長濱 ラム カスク」「NAGAHAMA RUM CASK」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            ほかの樽（PXシェリー・レッドワイン・アイラクォーターなど）の長濱やセット出品を除くと、ラムカスク バッチ 2524（500ml・57.1%）の落札は{y?.title_filtered_n ?? 0}件でした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>長濱 ラムカスク バッチ 2524</strong>（500ml・57.1%）</td>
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
            確認できた1件（{range(y)}）は、税込の希望小売価格（{yenFmt(P_IN)}）を下回っていました。
            406本の限定品で出品自体が少なく、1件だけでは相場とは言えません。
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
            <li>長濱蒸溜所「<a href={off.news_rum} className={linkCls} rel="noopener" target="_blank">長濱蒸溜所シングルカスクシリーズ 2025 フルーティーなアロマ纏う「ラムカスク」 ジューシー且つ濃厚な「マデイラカスク」 2025 年 4 月 1 日(火)より2種同時限定発売</a>」（2025年3月18日・{off.checked_at}確認）</li>
            <li>長濱蒸溜所「<a href={off.item_singlemalt} className={linkCls} rel="noopener" target="_blank">商品一覧 シングルモルト</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/nagahama-fifth-batch-teika/" className={linkCls}>長濱 ザ・フィフス バッチの定価</Link></li>
              <li><Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価</Link></li>
              <li><Link href="/articles/nagahama-inazuma/" className={linkCls}>長濱 イナズマの定価</Link></li>
              <li><Link href="/articles/nagahama-coffee-cask-teika/" className={linkCls}>長濱 コーヒーカスクの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
