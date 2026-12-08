import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-09 新規「タイガーマスク ウイスキー」受け皿（kw-expansion whisky777・深夜02時の回・手書き＝週次再生成の対象外）。
// 製品情報は次の2つのみ（12/9 curl）：
//   東映アニメーション PR TIMES 000000141.000059287（2022/7/5）＝CLASSIC ANIME BOTTLES 2022 TIGER MASK・長浜浪漫ビールから発売・
//     価格 5,500円（税別）・World Blended Whisky・700ml・47%・限定2,000本・ブレンディング＝長濱蒸溜所ブレンダー屋久佑輔氏＋静谷和典氏・
//     アイラのスモーキー原酒の空樽に長濱蒸溜所所有のブレンデッドスコッチを詰めて熟成した原酒も使用・ip-spirits で200本コースター付
//   長濱蒸溜所 公式 商品ラインナップ（/item/anime/）＝Release 2022年7月・ALC 47%・詰口本数 2,000本・参考小売価格（税抜）5,500円
// ⚠️ 落札額は data.json（ヤフオク落札の実測値・タイトル目視）のみ。n<20 のため範囲のみ。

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
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const y = Y["700"];
const fetchedAt = y?.fetched_at ?? "2026-12-09";

const P_EX = 5500; // 価格（税別）
const P_IN = 6050; // 税込（当サイト計算・10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "タイガーマスク ウイスキーの定価｜長濱蒸溜所 CLASSIC ANIME BOTTLES 2022（5,500円税別・2,000本）とヤフオク落札額",
  description: "長濱蒸溜所と東映アニメーションの共同企画「CLASSIC ANIME BOTTLES 2022 TIGER MASK」は、2022年7月発売のワールドブレンデッドウイスキー（700ml・47%・限定2,000本）で、価格は5,500円（税別）です。原酒の構成とヤフオクの落札額をまとめました。",
  alternates: { canonical: "/articles/tiger-mask-whisky/" },
};

const faqs = [
  {
    q: "タイガーマスク ウイスキーの定価はいくらですか？",
    a: "2022年7月5日に東映アニメーションが PR TIMES で配信したリリースでは、価格は5,500円（税別）です。長濱蒸溜所の公式サイトの商品ラインナップでも、参考小売価格（税抜）5,500円と記載されています。",
  },
  {
    q: "何本販売されましたか？",
    a: "リリースでは製造本数は限定2,000本です。長濱蒸溜所の公式サイトでも詰口本数は2,000本となっています。",
  },
  {
    q: "どのようなウイスキーですか？",
    a: "リリースによると内容は World Blended Whisky（700ml・47%）で、長濱蒸溜所が保有するモルト原酒とグレーン原酒で構成されています。ブレンディングは長濱蒸溜所のブレンダーと、新宿のバー「新宿ウイスキーサロン」のオーナーバーテンダーが担当しました。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && y.filtered_n > 0
      ? `当サイトが ${fetchedAt} に集計した単品の落札は${y.filtered_n}件（${range(y)}）でした。20件に届かないため、中央値は出していません。`
      : "当サイトの集計期間中に、単品の落札は見つかりませんでした。",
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
  { id: "teika", label: "1. タイガーマスク ウイスキーの定価と商品概要" },
  { id: "blend", label: "2. 原酒の構成とブレンドの考え方" },
  { id: "souba", label: "3. ヤフオクの落札額と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function TigerMaskWhiskyPage() {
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
            <li><span className="text-foreground">タイガーマスク ウイスキー</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">タイガーマスク ウイスキーの定価｜長濱蒸溜所 CLASSIC ANIME BOTTLES 2022 の価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>価格は<strong>700ml 5,500円（税別）</strong>です（2022年7月5日のリリース・長濱蒸溜所 公式の参考小売価格も同額）。</li>
              <li>アルコール度数47%の<strong>ワールドブレンデッドウイスキー</strong>で、<strong>限定2,000本</strong>です。</li>
              {y && y.filtered_n > 0 && <li>ヤフオクの単品の落札は{y.filtered_n}件（{range(y)}）で、中央値は出していません。</li>}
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

          <h2 id="teika">1. タイガーマスク ウイスキーの定価と商品概要</h2>
          <p>
            「CLASSIC ANIME BOTTLES 2022 TIGER MASK」は、長濱蒸溜所と東映アニメーションの共同企画として、長浜浪漫ビール株式会社から発売されたウイスキーです。
            昔懐かしいアニメ作品のラベルをコンセプトにしたシリーズで、ラベルには1969年から1971年にかけて放送されたアニメのキャラクターが描かれています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>CLASSIC ANIME BOTTLES 2022 TIGER MASK</td></tr>
                <tr><th>種類</th><td>World Blended Whisky（ワールドブレンデッドウイスキー）</td></tr>
                <tr><th>容量・度数</th><td>700ml・47%</td></tr>
                <tr><th>価格</th><td>{yenFmt(P_EX)}（税別）／税込 {yenFmt(P_IN)}（当サイト計算）</td></tr>
                <tr><th>製造本数</th><td>限定2,000本</td></tr>
                <tr><th>発売</th><td>2022年7月（長濱蒸溜所 公式の Release 表記）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※2022年7月5日のリリース（PR TIMES）と長濱蒸溜所 公式の商品ラインナップより（{off.checked_at}確認）。税込は税別価格に消費税10%を加えた当サイトの計算です。
            リリースによると、東映アニメーション音楽出版が運営する通販サイトでは、数量限定（200本）でオリジナルコースター付きの販売も行われました。
          </p>

          <h2 id="blend">2. 原酒の構成とブレンドの考え方</h2>
          <p>
            リリースでは、中身は長濱蒸溜所が保有するモルト原酒とグレーン原酒で構成され、ブレンディングは長濱蒸溜所のブレンダー（屋久佑輔氏）と、東京・新宿のバー「新宿ウイスキーサロン」のオーナーバーテンダー静谷和典氏が手がけたと説明されています。
          </p>
          <p>
            コンセプトは「優しさと元悪役レスラーの二面性を持ち合わせるウイスキー」です。モルト原酒を軸に甘みと優しさを表し、
            アイラ島で強くスモーキーな原酒が入っていた空樽に、長濱蒸溜所が所有するブレンデッドスコッチを詰めて熟成した原酒も構成に加えています。
          </p>
          <p>
            長濱蒸溜所はほかにもアニメ・ゲームとのコラボボトルを出しており、公式の商品ラインナップでは同じ「アニメ・ゲーム」の分類に並んでいます。
            同蒸溜所の定番品・限定品の価格は<Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価</Link>にまとめています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「タイガーマスク ウイスキー」「タイガーマスク 長濱」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            ほかの銘柄との3本セットは除き、タイガーマスクの単品だけを数えています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>件数</th><th>落札額の範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>CLASSIC ANIME BOTTLES 2022 タイガーマスク</strong>（700ml・47%）</td>
                    <td>n={y.filtered_n}件</td>
                    <td>{range(y)}</td>
                    <td>{y.filtered_n > 0 ? `${fmtDate(y.end_date_from)}〜${fmtDate(y.end_date_to)}` : "—"}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。20件未満のため中央値は出していません。
          </p>
          <p>
            集計した落札は2件で、高いほう（5,100円）も税別の価格（5,500円）を下回りました。
            落札は限られた件数のため、売却を考える場合は複数の買取業者の査定額と比べることをおすすめします。売却の手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。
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
            <li>東映アニメーション「<a href={off.toei_2022_0705} className={linkCls} rel="noopener" target="_blank">アニメ「タイガーマスク」ラベルのウイスキーが発売！！東映アニメーション音楽出版のECサイトでは特典付で販売！！</a>」（2022年7月5日・PR TIMES・{off.checked_at}確認）</li>
            <li>長濱蒸溜所（長浜浪漫ビール）「<a href={off.romanbeer_anime} className={linkCls} rel="noopener" target="_blank">商品ラインナップ アニメ・ゲーム</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価と相場</Link></li>
              <li><Link href="/articles/madoromi-bartender-amahagan/" className={linkCls}>まどろみバーメイドの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取価格</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
