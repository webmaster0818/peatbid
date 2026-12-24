import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-13 新規「アマハニャン」定価の受け皿（kw-expansion jpwhisky・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は長濱蒸溜所（長浜浪漫ビール）公式のみ（2026-12-13 確認）:
//   ・ニュース 2025/8/28（20250828_id2317）＝アマハニャン 桜カスクブレンド 200ml・47%・グレーン/モルト・希望小売価格 2,000円＋税・2025/9/2 お披露目会で先行販売・9/3 から店頭で通常販売・オンライン販売なし
//   ・ニュース 2025/10/6（20251006_id2401）＝「アマハニャン」再販 10/8・バッチ2
//   ・ニュース 2026/10/6（20261006_id2986）＝第3弾 ミズナラカスクブレンド 200ml・47%・2,000円＋税・2026/10/20 発売・県内お土産店/リカーマウンテン県内一部/ここ滋賀/長浜浪漫ビール店頭・オンライン販売なし
//   ・商品一覧 /item/others/ ＝シェリー＆サクラカスクブレンド 47%・参考小売価格（税抜）2,000円・Relese 2026年3月（発売時のニュースは見つからない＝発売日は一覧の年月のみ・容量は書かない）
//   税込は当サイトの計算（消費税10%）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。2本・3本セット、ハンドフィルは除外。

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
const fetchedAt = Y["mizu"]?.fetched_at ?? "2026-12-13";
const rawN = Y["mizu"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "mizu", name: "アマハニャン ミズナラカスクブレンド（第3弾）", spec: "200ml・47%", n: "—", price: "2,000円＋税", rel: "2026年10月20日", src: "news_mizu" },
  { key: "sherry", name: "アマハニャン シェリー＆サクラカスクブレンド（第2弾）", spec: "—・47%", n: "—", price: "2,000円＋税", rel: "2026年3月", src: "item_others" },
  { key: "sakura", name: "アマハニャン 桜カスクブレンド（第1弾）", spec: "200ml・47%", n: "—", price: "2,000円＋税", rel: "2025年9月2日", src: "news_sakura" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "アマハニャンの定価｜長濱蒸溜所×ひこにゃん 3種とも2,000円＋税（200ml）とヤフオクの落札額",
  description: "長濱蒸溜所と彦根市のキャラクター「ひこにゃん」のコラボウイスキー「アマハニャン」の希望小売価格を、長濱蒸溜所の発表でまとめました。桜カスクブレンド・シェリー＆サクラカスクブレンド・ミズナラカスクブレンドはいずれも2,000円＋税。販売店とヤフオクの落札額も掲載しています。",
  alternates: { canonical: "/articles/amahanyan-teika/" },
};

const faqs = [
  {
    q: "アマハニャンの定価はいくらですか？",
    a: "長濱蒸溜所の発表では、桜カスクブレンド・シェリー＆サクラカスクブレンド・ミズナラカスクブレンドの3種とも、希望小売価格は2,000円＋税（税込2,200円）です。",
  },
  {
    q: "どこで買えますか？",
    a: "第3弾の発表では、滋賀県内のお土産小売店、リカーマウンテンの県内一部店舗、ここ滋賀（東京）、長浜浪漫ビールの店頭で販売するとされています。第1弾・第3弾の発表には、オンラインショップでの販売はないと記載されています。",
  },
  {
    q: "容量と度数は？",
    a: "桜カスクブレンドとミズナラカスクブレンドは200ml・47%です。シェリー＆サクラカスクブレンドは公式の商品一覧に47%とあり、容量の記載はありません。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、ミズナラカスクブレンドが${range(Y["mizu"])}、シェリー＆サクラカスクブレンドが${range(Y["sherry"])}でした。いずれも20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. アマハニャンの希望小売価格一覧" },
  { id: "line", label: "2. アマハニャンとは・販売店" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function AmahanyanTeikaPage() {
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
            <li><span className="text-foreground">アマハニャンの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">アマハニャンの定価｜長濱蒸溜所×ひこにゃん コラボウイスキー3種の価格と落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>アマハニャンは<strong>3種とも希望小売価格2,000円＋税</strong>（税込2,200円・当サイト計算）です。</li>
              <li>第1弾の桜カスクブレンド（2025年9月）、第2弾のシェリー＆サクラカスクブレンド（2026年3月）、第3弾のミズナラカスクブレンド（2026年10月20日）が出ています。</li>
              <li>容量は200ml、度数は47%です（第2弾は一覧に容量の記載がありません）。</li>
              <li>第1弾・第3弾はオンラインショップでの販売はなく、滋賀県内のお土産店や長浜浪漫ビールの店頭などで販売されています。</li>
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

          <h2 id="teika">1. アマハニャンの希望小売価格一覧</h2>
          <p>
            「アマハニャン」は、滋賀県長浜市の長濱蒸溜所（長浜浪漫ビール株式会社）が、彦根市のご当地キャラクター「ひこにゃん」と組んで出しているウイスキーです。長濱蒸溜所の発売時のニュースと公式の商品一覧で、3種の価格を確認しました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>希望小売価格</th><th>発売</th></tr>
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
            ※第1弾・第3弾は長濱蒸溜所のニュース（2025年8月28日・2026年10月6日）の「希望小売価格 2,000円＋税」、第2弾は公式の商品一覧（その他のウイスキー）の「参考小売価格（税抜）2,000円」です（{off.checked_at}確認）。第2弾の発売時期は一覧の「Relese 2026年3月」によります。
          </p>
          <p>
            第1弾の桜カスクブレンドは2025年9月2日の「お披露目会」で先行販売され、翌3日から長浜浪漫ビールの店頭で通常販売が始まりました。一度完売したのち、2025年10月8日にバッチ2として再販されています。
          </p>

          <h2 id="line">2. アマハニャンとは・販売店</h2>
          <p>
            アマハニャンは、長濱蒸溜所のワールドブレンデッドウイスキー「アマハガン」の名前と、ひこにゃんを掛け合わせたシリーズで、原材料はグレーンとモルトです。第1弾の桜カスクブレンドは、柔らかく甘い桜の香りがあると長濱蒸溜所のテイスティングコメントで説明されています。第3弾のミズナラカスクブレンドは、竹生島で熟成したバーボン樽原酒と長濱の熟成庫で育てたミズナラ樽原酒に、海外の原酒をブレンドしたものです。第3弾のラベルには、滋賀おでんの「赤こんにゃく」を持つひこにゃんが描かれています。
          </p>
          <p>
            第3弾の販売先は、発表によると滋賀県内のお土産小売店、リカーマウンテンの県内一部店舗、「ここ滋賀」（東京）、長浜浪漫ビールの店頭で、オンラインショップでの販売はありません（第1弾の発表にも同じ記載があります）。ネットオークションでは定価を上回る落札も見られます（3章）。
          </p>
          <p>
            同じ長濱蒸溜所の700mlの商品は、<Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルト</Link>や<Link href="/articles/hamaie-whisky-teika/" className={linkCls}>濱家 ウイスキー</Link>の定価ページで扱っています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「アマハニャン」「ひこにゃん ウイスキー」「アマハニャン 桜」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本・3本のセット、蒸溜所限定のハンドフィル、空き瓶は除いています。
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
            単品の落札は少なく、ミズナラカスクブレンドが6件（3,980〜7,500円）、シェリー＆サクラカスクブレンドが4件（2,200〜4,050円）、桜カスクブレンドが1件でした。どれも税込の定価（2,200円）を上回る落札が中心ですが、件数が少ないため中央値は出していません。
          </p>
          <p>
            実際には3種をまとめた「3本セット」の出品が多く、1万円前後で落札されています。売却を考える場合は、落札額から手数料・送料を差し引いた手取りで比べてください。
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
            <li>長濱蒸溜所「<a href={off.news_mizu} className={linkCls} rel="noopener" target="_blank">コラボレーション第3弾「アマハニャン ミズナラカスクブレンド」が登場</a>」（2026年10月6日）</li>
            <li>長濱蒸溜所「<a href={off.news_sakura} className={linkCls} rel="noopener" target="_blank">「アマハニャン 桜カスクブレンド」お披露目会＆限定販売会開催のお知らせ</a>」（2025年8月28日）・「<a href={off.news_resale} className={linkCls} rel="noopener" target="_blank">アマハニャン再販のお知らせ</a>」（2025年10月6日）</li>
            <li>長濱蒸溜所 商品一覧「<a href={off.item_others} className={linkCls} rel="noopener" target="_blank">その他のウイスキー</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価</Link></li>
              <li><Link href="/articles/hamaie-whisky-teika/" className={linkCls}>濱家 ウイスキーの定価</Link></li>
              <li><Link href="/articles/nagahama-inazuma/" className={linkCls}>長濱 INAZUMAの定価</Link></li>
              <li><Link href="/articles/nagahama-fifth-batch-teika/" className={linkCls}>長濱 ザ・フィフス バッチの定価</Link></li>
              <li><Link href="/articles/uma-musume-whisky-teika/" className={linkCls}>ウマ娘ウイスキーの定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
