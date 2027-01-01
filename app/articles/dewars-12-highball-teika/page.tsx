import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";
import bottle from "../dewars-kaitori/data.json";

// 2026-12-25 新規（kw-expansion queue・深夜02時の回）。
// 2027-01-01 ヤフオクを取り直し、週次の対象（scripts/refresh-article-yahoo.py・computed）に登録。落札由来の値はすべて data.json からの計算（20件以上／未満の両方に対応）。瓶の値は dewars-kaitori の data.json から読む。
// 価格はサッポロビールの PR TIMES「参考小売価格 340円 ※税抜価格」。税込374円は当サイトの計算。比較表の各価格は各記事の公式出典と同じ。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
type Agg = { label: string; fetched_at: string; end_date_from: string | null; end_date_to: string | null; filtered_n: number; median: number | null; q1: number | null; q3: number | null; min: number | null; max: number | null; insufficient: boolean };
const Y = data.yahoo as unknown as Record<string, Agg>;
const rangeOf = (a: Agg) => (a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : null);
const medOf = (a: Agg) => (!a.insufficient && a.median && a.filtered_n >= 20 ? a.median : null);
const periodOf = (a: Agg) => (a.end_date_from && a.end_date_to ? `${fmtDate(a.end_date_from)}〜${fmtDate(a.end_date_to)}` : "—");
const can = Y.can;
const canMed = medOf(can);
const canRange = rangeOf(can);
const b12 = (bottle.yahoo as unknown as Record<string, Agg>)["12"];
const b12Med = medOf(b12);
const b12Range = rangeOf(b12);

export const metadata: Metadata = {
  title: "デュワーズ12年ハイボールの値段は340円（税抜）｜他のハイボール缶4種と比較",
  description: "サッポロビールが2026年11月17日に発売した「デュワーズ12年ハイボール」の参考小売価格は、350mlで340円（税抜）です。純アルコール量1gあたりの価格で、他のハイボール缶と比べました。",
  alternates: { canonical: "/articles/dewars-12-highball-teika/" },
};

const faqs = [
  {
    q: "デュワーズ12年ハイボールの値段はいくらですか？",
    a: "350ml缶の参考小売価格は340円（税抜）です。消費税10%を加えると374円になります。",
  },
  {
    q: "いつ発売されましたか？",
    a: "2026年11月17日に、全国で数量限定で発売されました。",
  },
  {
    q: "アルコール度数は何%ですか？",
    a: "7%です。350ml缶1本の純アルコール量は19.6gと発表されています。",
  },
  {
    q: "コンビニ限定の商品ですか？",
    a: "発表では発売地域が「全国」とだけ書かれており、販売店の限定はありません。取り扱いは店舗によって異なります。",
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
  { id: "teika", label: "1. 価格と商品の内容" },
  { id: "hikaku", label: "2. 他のハイボール缶との比較" },
  { id: "souba", label: "3. 瓶の相場とヤフオクの状況" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function Dewars12HighballTeikaPage() {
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
            <li><span className="text-foreground">デュワーズ12年ハイボールの値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">デュワーズ12年ハイボールの値段｜参考小売価格と他のハイボール缶との比較</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>350ml缶の参考小売価格は340円（税抜）</strong>です。消費税10%を加えると374円になります。</li>
              <li>2026年11月17日に全国で発売されました。数量限定です。</li>
              <li>度数は7%、純アルコール量は19.6gです（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 価格と商品の内容</h2>
          <p>
            デュワーズ12年の原酒を使ったハイボール缶です。輸入元のバカルディ ジャパンではなく、サッポロビールが価格を発表しています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>内容</th></tr>
              </thead>
              <tbody>
                <tr><td>参考小売価格</td><td>340円（税抜）／374円（税込・当サイト計算）</td></tr>
                <tr><td>容量・度数</td><td>350ml・7%</td></tr>
                <tr><td>純アルコール量</td><td>19.6g</td></tr>
                <tr><td>発売日・地域</td><td>2026年11月17日・全国</td></tr>
                <tr><td>販売数量</td><td>数量限定（本数の発表なし）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※サッポロビールのプレスリリース（2026年11月16日付・{off.checked_at}確認）によります。
          </p>
          <p>
            参考小売価格は目安の金額で、店頭の価格は店によって変わります。
          </p>

          <h2 id="hikaku">2. 他のハイボール缶との比較</h2>
          <p>
            缶によって度数が違うため、1本の値段だけでは割安かどうかを判断しにくくなります。そこで、純アルコール量1gあたりの価格を計算しました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品（350ml）</th><th>度数</th><th>税込価格</th><th>純アルコール量</th><th>1gあたり</th></tr>
              </thead>
              <tbody>
                <tr><td><Link href="/articles/egans-highball-teika/" className={linkCls}>イーガンズ ハイボール</Link></td><td>8%</td><td>252円</td><td>22.4g</td><td>約11.3円</td></tr>
                <tr><td>デュワーズ12年ハイボール</td><td>7%</td><td>374円</td><td>19.6g</td><td>約19.1円</td></tr>
                <tr><td><Link href="/articles/clonakilty-highball-teika/" className={linkCls}>クロナキルティ ハイボール</Link></td><td>7%</td><td>438円</td><td>19.6g</td><td>約22.3円</td></tr>
                <tr><td><Link href="/articles/laddie-highball-teika/" className={linkCls}>ザ・ラディ・ハイボール2.0</Link></td><td>9%</td><td>628円</td><td>25.2g</td><td>約24.9円</td></tr>
                <tr><td><Link href="/articles/orchard-house-highball-teika/" className={linkCls}>オーチャードハウス ハイボール</Link></td><td>8%</td><td>618円</td><td>22.4g</td><td>約27.6円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※純アルコール量は「容量×度数×0.8」で当サイトが計算しました（デュワーズは発表値）。価格は各社の発表にあるもので、「希望小売価格」「店頭販売価格」など表記はそれぞれ異なります。
          </p>
          <p>
            5種の中では2番目に低い単価です。12年熟成の原酒を使った缶としては、手に取りやすい価格といえます。
          </p>

          <h2 id="souba">3. 瓶の相場とヤフオクの状況</h2>
          <p>
            ヤフオクの落札済みオークションを「デュワーズ 12年 ハイボール」などで検索し、終了から180日以内に1本ずつ出品されたものを集計しています（取得日 {can.fetched_at}）。
            {canRange
              ? `この缶の落札は${can.filtered_n}件で、落札額は${canRange}${canMed ? `、中央値は${yenFmt(canMed)}` : ""}です。${canMed ? "" : "件数が20件に届かないため、中央値は出していません。"}`
              : "この缶の落札は見つかりませんでした。そのため、落札額の目安は出していません。"}
          </p>
          <p>
            瓶のデュワーズ12年（700ml）は、{b12Med ? `落札額の中央値が${yenFmt(b12Med)}` : b12Range ? `落札額が${b12Range}` : "落札なし"}です（{b12.filtered_n}件・{b12.fetched_at}取得）。ほかの年数は<Link href="/articles/dewars-kaitori/" className={linkCls}>デュワーズの買取相場</Link>で確認できます。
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
            <li>サッポロビール プレスリリース <a href={off.pr} className={linkCls} rel="noopener" target="_blank">「デュワーズ12年ハイボール」11月17日(火)数量限定発売</a>（PR TIMES・2026年11月16日・{off.checked_at}確認）</li>
            <li>比較した缶の価格の出典は、各商品の記事に載せています。</li>
            <li>ヤフオク 落札済みオークション検索（缶は {can.fetched_at}、瓶は {b12.fetched_at} 取得）。題名の条件で絞り込んでいます（条件は目視で設定）。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/dewars-kaitori/" className={linkCls}>デュワーズの買取相場</Link></li>
              <li><Link href="/articles/dewars-double-double/" className={linkCls}>デュワーズ ダブルダブルの定価</Link></li>
              <li><Link href="/articles/orchard-house-highball-teika/" className={linkCls}>オーチャードハウス ハイボール缶の値段</Link></li>
              <li><Link href="/articles/kanosuke-highball-teika/" className={linkCls}>嘉之助 ハイボールの定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
