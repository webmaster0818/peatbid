import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-25 新規（kw-expansion queue・深夜04時の回）。
// 2026-12-31 ヤフオクを取り直し、週次の対象（scripts/refresh-article-yahoo.py・computed）に登録。落札由来の値はすべて data.json からの計算（20件以上／未満の両方に対応）。落札例（examples）だけは手で更新する。
// 価格はペルノ・リカール・ジャパン PR TIMES（2026/10/5）「オープン価格/参考小売価格9,680円（税込）」。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
type Agg = { label: string; fetched_at: string; end_date_from: string | null; end_date_to: string | null; filtered_n: number; median: number | null; q1: number | null; q3: number | null; min: number | null; max: number | null; insufficient: boolean };
const Y = data.yahoo as unknown as Record<string, Agg>;
const rangeOf = (a: Agg) => (a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : null);
const medOf = (a: Agg) => (!a.insufficient && a.median && a.filtered_n >= 20 ? a.median : null);
const c = Y.pv;
const med = medOf(c);
const range = rangeOf(c);
const P_REF = 9680; // 参考小売価格（税込）
const souba = med
  ? `ヤフオクの落札額の中央値は${yenFmt(med)}（${c.filtered_n}件・${c.fetched_at}取得）`
  : range
    ? `ヤフオクの落札額は${range}（${c.filtered_n}件・${c.fetched_at}取得）`
    : `ヤフオクの落札は確認できず（${c.fetched_at}取得）`;

export const metadata: Metadata = {
  title: "グレンリベット 12年 プロヴァンスの値段｜参考小売価格9,680円と落札額",
  description: `「ザ・グレンリベット 12年 プロヴァンス・エディション」の参考小売価格は9,680円（税込）です。2026年10月19日に発売された限定品の中身と、${range ? `ヤフオクで実際に落札された${range}の内訳` : "ヤフオクの落札状況"}をまとめました。`,
  alternates: { canonical: "/articles/glenlivet-provence-teika/" },
};

const faqs = [
  {
    q: "グレンリベット 12年 プロヴァンスの定価はいくらですか？",
    a: "オープン価格のため、定価はありません。メーカーは参考小売価格を9,680円（税込）と発表しています。",
  },
  {
    q: "いつ発売されましたか？",
    a: "2026年10月19日です。この日がメーカーの出荷開始日で、店頭に並ぶ日は店によって異なります。",
  },
  {
    q: "アルコール度数は何%ですか？",
    a: "40%です。容量は700mlです。",
  },
  {
    q: "売るといくらになりますか？",
    a: `${souba}です。買取店の提示額ではないため、売る場合は複数の店に査定を依頼してください。`,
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
  { id: "naka", label: "2. 通常の12年との違い" },
  { id: "souba", label: "3. ヤフオクでの落札額" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function GlenlivetProvenceTeikaPage() {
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
            <li><span className="text-foreground">グレンリベット 12年 プロヴァンスの値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレンリベット 12年 プロヴァンス・エディションの値段｜参考小売価格とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>参考小売価格は9,680円（税込）</strong>です。正式にはオープン価格で、店ごとに値段が違います。</li>
              <li>2026年10月19日に数量限定で発売されました。容量は700ml、度数は40%です。</li>
              <li>{souba}です。</li>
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
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>内容</th></tr>
              </thead>
              <tbody>
                <tr><td>参考小売価格</td><td>9,680円（税込）</td></tr>
                <tr><td>価格の扱い</td><td>オープン価格</td></tr>
                <tr><td>発売日</td><td>2026年10月19日（メーカー出荷開始日）</td></tr>
                <tr><td>容量・度数</td><td>700ml・40%</td></tr>
                <tr><td>販売先</td><td>全国の酒販店、Amazonなどの通販、飲食店</td></tr>
                <tr><td>販売数量</td><td>数量限定（本数の発表なし）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※ペルノ・リカール・ジャパンのプレスリリース（2026年10月5日付・{off.checked_at}確認）によります。
          </p>
          <p>
            オープン価格は、メーカーが希望小売価格を決めない方式です。参考小売価格の9,680円は目安なので、買う前に複数の店の値段を比べてください。
          </p>

          <h2 id="naka">2. 通常の12年との違い</h2>
          <p>
            違いは仕上げに使う樽です。プロヴァンス・エディションは、次の3種類のフランスワインの樽で後熟しています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>樽</th><th>発表されている風味</th></tr>
              </thead>
              <tbody>
                <tr><td>シャトー・セント・マルガリートの白ワイン樽</td><td>シトラスと花の香り</td></tr>
                <tr><td>リヴザルト樽</td><td>ナッツのような風味とスパイス</td></tr>
                <tr><td>ソーテルヌ樽</td><td>マーマレードやクレームブリュレ</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            グレンリベットがフランス産の白ワイン樽を使うのは、これが初めてです。後熟の期間は発表されていません。
          </p>

          <h2 id="souba">3. ヤフオクでの落札額</h2>
          <p>
            終了から180日以内の出品のうち、題名に「プロヴァンス」とある1本ずつの出品を集計しました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>件数</th><th>中央値</th><th>落札額の範囲</th><th>終了日</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>{c.filtered_n}件</td>
                  <td>{med ? yenFmt(med) : "—"}</td>
                  <td>{range ?? "落札なし"}</td>
                  <td>{c.end_date_from && c.end_date_to ? `${fmtDate(c.end_date_from)}〜${fmtDate(c.end_date_to)}` : "—"}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {c.fetched_at}。極端に離れた金額を除いた集計で、件数が20件に届かない場合は中央値を出していません。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>
          {c.min && c.max ? (
            <p>
              {c.max < P_REF
                ? "集計した落札は、すべて参考小売価格の9,680円を下回っています。参考小売価格に近い金額で買った場合、売値が買値を下回る可能性があります。"
                : c.min > P_REF
                  ? "集計した落札は、すべて参考小売価格の9,680円を上回っています。"
                  : "落札額は出品によって異なり、参考小売価格の9,680円に届かない例と、9,680円以上の例があります。"}
            </p>
          ) : null}
          <p>落札例は次のとおりです（{data.examples_fetched_at}取得）。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>出品の内容</th><th>落札額</th><th>終了日</th></tr>
              </thead>
              <tbody>
                {data.examples.map((s, i) => (
                  <tr key={i}>
                    <td>{s.label}</td>
                    <td>{yenFmt(s.price)}</td>
                    <td>{fmtDate(s.end)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            落札例のうち、12月16日以降に終わった分は、10月から11月に終わった分より低い金額です。
          </p>
          <p>
            通常の12年や18年の落札額は<Link href="/articles/glenlivet-kaitori/" className={linkCls}>グレンリベットの買取相場</Link>で確認できます。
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
            <li>ペルノ・リカール・ジャパン プレスリリース <a href={off.pr} className={linkCls} rel="noopener" target="_blank">「ザ・グレンリベット 12年 プロヴァンス・エディション」限定発売</a>（PR TIMES・2026年10月5日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {c.fetched_at}）。題名の条件で絞り込んでいます（条件は目視で設定）。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glenlivet-kaitori/" className={linkCls}>グレンリベットの買取相場</Link></li>
              <li><Link href="/articles/glenrothes-15-teika/" className={linkCls}>グレンロセス 15年の定価</Link></li>
              <li><Link href="/articles/benromach-12-teika/" className={linkCls}>ベンロマック 12年の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
