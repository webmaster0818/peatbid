import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-25 新規（kw-expansion queue・深夜04時の回）。
// 2026-12-31 ヤフオクを取り直し、週次の対象（scripts/refresh-article-yahoo.py・computed）に登録。落札由来の値はすべて data.json からの計算（20件以上／未満の両方に対応）。落札例（examples）だけは手で更新する。
// 価格はジャパンインポートシステム PR TIMES の「目安小売価格」：12年 8,030円（2026/9/3）、10/15/21年（2026/7/10）、25年 81,730円（.75）。12年 46%の落札は0件・カスクストレングス 59.1%は別商品。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
type Agg = { label: string; fetched_at: string; end_date_from: string | null; end_date_to: string | null; filtered_n: number; median: number | null; q1: number | null; q3: number | null; min: number | null; max: number | null; insufficient: boolean };
const Y = data.yahoo as unknown as Record<string, Agg>;
const rangeOf = (a: Agg) => (a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : null);
const medOf = (a: Agg) => (!a.insufficient && a.median && a.filtered_n >= 20 ? a.median : null);
const y10 = Y.y10;
const y12 = Y.y12;
const med10 = medOf(y10);
const P10 = 6380; // 10年の目安小売価格（税込）

export const metadata: Metadata = {
  title: "ベンロマック 12年の定価は8,030円｜10年・15年・21年・25年との価格比較",
  description: "2026年9月に登場した「ベンロマック 12年」の目安小売価格は8,030円（税込）です。シェリー樽100%で熟成した新しい定番品の特徴と、10年6,380円から25年81,730円までの価格の違い、ヤフオクの落札状況をまとめました。",
  alternates: { canonical: "/articles/benromach-12-teika/" },
};

const faqs = [
  {
    q: "ベンロマック 12年の定価はいくらですか？",
    a: "目安小売価格は8,030円（税込）です。容量は700ml、度数は46%です。",
  },
  {
    q: "いつ発売されましたか？",
    a: "2026年9月3日に発表され、9月7日から全国の酒販店へ出荷が始まりました。",
  },
  {
    q: "12年は限定品ですか？",
    a: "出荷は数量限定ですが、輸入元は「これからの定番商品」と説明しています。",
  },
  {
    q: "スモーキーなウイスキーですか？",
    a: "輸入元は、繊細なスモークが重なると紹介しています。",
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
  { id: "teika", label: "1. 12年の価格と定番品の比較" },
  { id: "chigai", label: "2. 10年との違い" },
  { id: "souba", label: "3. ヤフオクでの落札額" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function Benromach12TeikaPage() {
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
            <li><span className="text-foreground">ベンロマック 12年の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ベンロマック 12年の定価｜新しい定番の価格と10年・15年との違い</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>目安小売価格は8,030円（税込）</strong>です。10年より1,650円高い設定です。</li>
              <li>2026年9月7日から、全国の酒販店へ数量限定で出荷されています。</li>
              <li>容量は700ml、度数は46%。シェリー樽だけで12年熟成しています（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 12年の価格と定番品の比較</h2>
          <p>
            ベンロマックは、スコットランドのスペイサイドにある蒸留所です。軽いスモークを残した造りで知られています。定番品の目安小売価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品（700ml）</th><th>度数</th><th>目安小売価格（税込）</th><th>熟成1年あたり</th></tr>
              </thead>
              <tbody>
                <tr><td>10年</td><td>43%</td><td>6,380円</td><td>638円</td></tr>
                <tr><td>12年</td><td>46%</td><td>8,030円</td><td>約669円</td></tr>
                <tr><td>15年</td><td>43%</td><td>16,060円</td><td>約1,071円</td></tr>
                <tr><td>21年</td><td>43%</td><td>40,700円</td><td>約1,938円</td></tr>
                <tr><td>25年</td><td>46%</td><td>81,730円</td><td>約3,269円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※輸入元・ジャパンインポートシステムのプレスリリース（{off.checked_at}確認）によります。熟成1年あたりの金額は当サイトの計算です。10年・15年・21年は2026年7月10日、12年は9月3日、25年は10月22日の発表にある価格です。
          </p>
          <p>
            12年の1年あたりの金額は10年とほとんど変わりません。15年になると約2倍の価格になるため、熟成の長さと価格のつり合いでは12年が選びやすい位置にあります。
          </p>

          <h2 id="chigai">2. 10年との違い</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>10年</th><th>12年</th></tr>
              </thead>
              <tbody>
                <tr><td>樽</td><td>シェリー樽とバーボン樽が主体</td><td>シェリー樽100%</td></tr>
                <tr><td>樽の使用回数</td><td>ファーストフィル</td><td>ファーストフィル</td></tr>
                <tr><td>度数</td><td>43%</td><td>46%</td></tr>
                <tr><td>冷却ろ過</td><td>発表に記載なし</td><td>なし（ノンチルフィルタード）</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            12年は、フルーツケーキやラズベリー、オレンジのような風味と紹介されています。シェリー樽の甘さを求めるなら12年、軽い味わいと価格を優先するなら10年が候補です。
          </p>

          <h2 id="souba">3. ヤフオクでの落札額</h2>
          <p>
            {y12.filtered_n > 0
              ? `12年（46%）の1本ずつの落札は${y12.filtered_n}件で、${medOf(y12) ? `中央値は${yenFmt(medOf(y12) as number)}` : `落札額は${rangeOf(y12)}`}です（${y12.fetched_at}取得）。`
              : `12年（46%）の1本ずつの落札は、確認できませんでした（${y12.fetched_at}取得）。`}
            「12年 カスクストレングス」は名前が似ていますが、度数の異なる別の商品です。
          </p>
          <p>
            終了から180日以内の出品を、題名の年数ごとに集計しました。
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
            ※取得日 {y10.fetched_at}。極端に離れた金額を除いた集計で、件数が20件に届かない商品は中央値を出していません。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。複数本のセット、旧ボトル、蒸留年を表示した限定品は除いています。
          </p>
          {med10 ? (
            <p>
              10年の中央値は{yenFmt(med10)}で、目安小売価格の6,380円{med10 < P10 ? "を下回ります" : med10 > P10 ? "を上回ります" : "と同じです"}。12年を売る場合も、目安小売価格の8,030円を超える査定を前提にせず、複数の店で比べてください。
            </p>
          ) : (
            <p>
              12年を売る場合は、目安小売価格の8,030円を超える査定を前提にせず、複数の店で比べてください。
            </p>
          )}
          <p>10年の落札例は次のとおりです（{data.examples_fetched_at}取得）。</p>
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
            <li>ジャパンインポートシステム プレスリリース <a href={off.pr} className={linkCls} rel="noopener" target="_blank">「ベンロマック12年」登場</a>（2026年9月3日）・<a href={off.award} className={linkCls} rel="noopener" target="_blank">定番レンジの受賞と価格</a>（2026年7月10日）・<a href={off.y25} className={linkCls} rel="noopener" target="_blank">「ベンロマック25年」が登場</a>（いずれもPR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {y10.fetched_at}）。題名の条件で絞り込んでいます（条件は目視で設定）。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glenrothes-15-teika/" className={linkCls}>グレンロセス 15年の定価</Link></li>
              <li><Link href="/articles/balblair-12-teika/" className={linkCls}>バルブレア 12年の定価</Link></li>
              <li><Link href="/articles/tomatin-12-teika/" className={linkCls}>トマーティン 12年の定価</Link></li>
              <li><Link href="/articles/glenlivet-provence-teika/" className={linkCls}>グレンリベット 12年 プロヴァンスの値段</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
