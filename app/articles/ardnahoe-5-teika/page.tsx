import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-25 新規（kw-expansion queue・深夜04時の回）。手書き。
// 2026-12-30 ヤフオクを取り直し、週次の対象（scripts/refresh-article-yahoo.py・computed）に登録。落札由来の値はすべて data.json からの計算（20件以上／未満の両方に対応）。落札例（examples）だけは手で更新する。輸入元の3ページも 12/30 に再確認（PR TIMES は prtimes.com へ転送されるようになったため URL を更新）。
// 5年ファーストリリースは輸入元サイトで「参考小売価格オープン」・完売。カスクストレングス バッチ1（16,280円）と、インフィニットロッホ／ボルサ（14,740円）は輸入元 PR TIMES の「目安小売価格」。バッチ2の国内価格は公式で未確認＝書かない。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
type Agg = { label: string; fetched_at: string; end_date_from: string | null; end_date_to: string | null; filtered_n: number; median: number | null; q1: number | null; q3: number | null; min: number | null; max: number | null; insufficient: boolean };
const Y = data.yahoo as unknown as Record<string, Agg>;
const rangeOf = (a: Agg) => (a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : null);
const medOf = (a: Agg) => (!a.insufficient && a.median && a.filtered_n >= 20 ? a.median : null);
const f1 = Y.first;

export const metadata: Metadata = {
  title: "アードナッホー 5年の値段｜カスクストレングスは16,280円・初回品は完売",
  description: "アイラモルト「アードナッホー 5年」の価格を、輸入元の発表をもとにまとめました。カスクストレングス バッチ1の目安小売価格は16,280円（税込）、2024年の初回リリースは完売です。ヤフオクの落札額と定番2種の価格も掲載しています。",
  alternates: { canonical: "/articles/ardnahoe-5-teika/" },
};

const faqs = [
  {
    q: "アードナッホー 5年の定価はいくらですか？",
    a: "カスクストレングス バッチ1の目安小売価格は16,280円（税込）です。2024年に出た最初の5年はオープン価格で、定価は決まっていません。",
  },
  {
    q: "アードナッホー 5年はまだ買えますか？",
    a: "輸入元の商品ページでは、最初の5年は完売で、現地の生産も終わったと案内されています。酒販店の店頭在庫やオークションで探すことになります。",
  },
  {
    q: "インフィニットロッホは5年熟成ですか？",
    a: "輸入元の商品ページに、熟成年数の記載はありません。",
  },
  {
    q: "どこの国のウイスキーですか？",
    a: "スコットランドのアイラ島です。ハンターレイン社が所有しています。",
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
  { id: "teika", label: "1. 2種類の「5年」と定番品の価格" },
  { id: "chigai", label: "2. どれを選ぶか" },
  { id: "souba", label: "3. ヤフオクでの落札額" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function Ardnahoe5TeikaPage() {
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
            <li><span className="text-foreground">アードナッホー 5年の値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">アードナッホー 5年の値段｜2種類の5年の価格と、ヤフオクでの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>5年 カスクストレングス バッチ1の目安小売価格は16,280円（税込）</strong>です。2026年4月に出荷されました。</li>
              <li>最初に出た5年（50%）はオープン価格で、輸入元の在庫は完売しています。</li>
              <li>今の定番「インフィニットロッホ」と「ボルサ」は、どちらも14,740円（税込）です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 2種類の「5年」と定番品の価格</h2>
          <p>
            アードナッホーは、アイラ島で9番目にできた蒸留所です。ラベルに「5年」と書かれた商品は複数あり、値段も中身も異なります。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>度数</th><th>目安小売価格（税込）</th><th>輸入元の在庫</th></tr>
              </thead>
              <tbody>
                <tr><td>5年（ファーストリリース）</td><td>50%</td><td>オープン価格</td><td>完売・現地の生産も終了</td></tr>
                <tr><td>5年 カスクストレングス バッチ1</td><td>60.9%</td><td>16,280円</td><td>在庫なし（2026年6月8日時点）</td></tr>
                <tr><td>インフィニットロッホ</td><td>50%</td><td>14,740円</td><td>—</td></tr>
                <tr><td>ボルサ</td><td>50%</td><td>14,740円</td><td>—</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※容量はすべて700mlです。輸入元・ジャパンインポートシステムのプレスリリースと商品ページ（{off.checked_at}確認）によります。商品ページでは、インフィニットロッホとボルサの参考小売価格も「オープン」と表示されています。
          </p>
          <p>
            ヤフオクには「カスクストレングス バッチ2」（61.0%）の出品もあります。国内の価格を輸入元の発表で確認できなかったため、表には入れていません。
          </p>

          <h2 id="chigai">2. どれを選ぶか</h2>
          <p>
            最初の5年は、バーボン樽とオロロソシェリー樽の原酒を組み合わせたものです。カスクストレングス バッチ1は、ファーストフィル（ウイスキーを初めて詰める）のバーボン樽だけを使い、加水せずに瓶詰めしています。ピートの強さは40PPMです。
          </p>
          <p>
            今から定番品を買うなら、選択肢はインフィニットロッホとボルサです。ボルサは原酒の過半がオロロソシェリー樽で、甘みとスパイスを求める人に向きます。どちらも熟成年数の表示はありません。
          </p>
          <p>
            同じく新しい蒸留所のピートの効いた銘柄では、<Link href="/articles/torabhaig-allt-gleann-teika/" className={linkCls}>トルベイグ アルトグランの定価</Link>もまとめています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札額</h2>
          <p>
            終了から180日以内に落札された1本ずつの出品を、商品ごとに集計しました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>件数</th><th>中央値</th><th>落札額の範囲</th><th>終了日</th></tr>
              </thead>
              <tbody>
                {Object.values(Y).map((a) => (
                  <tr key={a.label}>
                    <td>{a.label}</td>
                    <td>{a.filtered_n}件</td>
                    <td>{medOf(a) ? yenFmt(medOf(a) as number) : "—"}</td>
                    <td>{rangeOf(a) ?? "落札なし"}</td>
                    <td>{a.end_date_from && a.end_date_to ? `${fmtDate(a.end_date_from)}〜${fmtDate(a.end_date_to)}` : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {f1.fetched_at}。極端に離れた金額を除いた集計で、件数が20件に届かない商品は中央値を出していません。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>
          <p>
            同じ「5年」でも、版によって落札額は異なります。売るときは、バッチ番号と度数を伝えてください。
          </p>
          <p>5年 ファーストリリースの直近の落札例は次のとおりです（{data.examples_fetched_at}取得・上の集計で除いた金額を含みます）。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>落札例</th><th>落札額</th><th>終了日</th></tr>
              </thead>
              <tbody>
                {data.examples.map((s, i) => (
                  <tr key={i}>
                    <td>5年 ファーストリリース 50%</td>
                    <td>{yenFmt(s.price)}</td>
                    <td>{fmtDate(s.end)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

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
            <li>ジャパンインポートシステム プレスリリース <a href={off.cs} className={linkCls} rel="noopener" target="_blank">カスクストレングス バッチ1の入荷</a>（2026年4月13日）・<a href={off.isc} className={linkCls} rel="noopener" target="_blank">ISC2026の受賞と商品概要</a>（2026年6月8日）（いずれもPR TIMES・{off.checked_at}確認）</li>
            <li><a href={off.item} className={linkCls} rel="noopener" target="_blank">ジャパンインポートシステム「アードナッホー」商品ページ</a>（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {f1.fetched_at}）。題名の条件で絞り込んでいます（条件は目視で設定）。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/torabhaig-allt-gleann-teika/" className={linkCls}>トルベイグ アルトグランの定価</Link></li>
              <li><Link href="/articles/ardbeg-15-teika/" className={linkCls}>アードベッグ 15年の定価</Link></li>
              <li><Link href="/articles/port-charlotte-10-teika/" className={linkCls}>ポートシャーロット 10年の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
