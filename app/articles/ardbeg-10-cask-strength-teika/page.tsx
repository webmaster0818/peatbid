import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-26 新規（kw-expansion queue・深夜02時の回）。手書き。
// 2026-12-30 ヤフオクを取り直し、週次の対象（scripts/refresh-article-yahoo.py・computed）に登録。落札由来の値はすべて data.json からの計算（20件以上／未満の両方に対応）。落札例（examples）だけは手で更新する。
// 発売時の価格14,300円は発売時の報道2媒体（Pen・Qetic）。公式 ardbegjp.com は 403（接続確認画面）＝回避せず出典にしない。「完売」は公式で確認できないため書かない。度数43%と書かれた出品とラフロイグ混在の出品は除外。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
type Agg = { label: string; fetched_at: string; end_date_from: string | null; end_date_to: string | null; filtered_n: number; median: number | null; q1: number | null; q3: number | null; min: number | null; max: number | null; insufficient: boolean };
const Y = data.yahoo as unknown as Record<string, Agg>;
const rangeOf = (a: Agg) => (a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : null);
const medOf = (a: Agg) => (!a.insufficient && a.median && a.filtered_n >= 20 ? a.median : null);
const c = Y.cs10;
const med = medOf(c);
const range = rangeOf(c);
const P_IN = 14300; // 発売時の価格（税込）
const souba = med
  ? `ヤフオクの落札額の中央値は${yenFmt(med)}（${c.filtered_n}件・${c.fetched_at}取得）`
  : range
    ? `ヤフオクの落札額は${range}（${c.filtered_n}件・${c.fetched_at}取得）`
    : `ヤフオクの落札は確認できず（${c.fetched_at}取得）`;

export const metadata: Metadata = {
  title: "アードベッグ 10年 カスクストレングスの定価と相場｜14,300円と落札額",
  description: `「アードベッグ 10年 カスクストレングス」の発売時の価格は14,300円（税込）です。2026年2月24日に会員向けの限定品として発売されました。${med ? `ヤフオクの落札額の中央値${yenFmt(med)}` : "ヤフオクの落札額"}と、通常の10年との違いをまとめています。`,
  alternates: { canonical: "/articles/ardbeg-10-cask-strength-teika/" },
};

const faqs = [
  {
    q: "アードベッグ 10年 カスクストレングスの定価はいくらですか？",
    a: "発売時の価格は14,300円（税込）です。2026年2月24日に、アードベッグ コミッティーストア限定で発売されました。",
  },
  {
    q: "通常のアードベッグ 10年との違いは何ですか？",
    a: "通常の10年は水を加えて46%に調整します。カスクストレングスは水を加えず、61.7%のまま瓶詰めしています。",
  },
  {
    q: "買取価格はいくらですか？",
    a: `店ごとに異なり、公表されている金額は確認していません。参考として、${souba}です。`,
  },
  {
    q: "今後も発売されますか？",
    a: "再発売の予定は、確認した資料に記載がありません。",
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
  { id: "teika", label: "1. 発売時の価格と商品の内容" },
  { id: "souba", label: "2. ヤフオクでの落札額" },
  { id: "uru", label: "3. 売るときに確認したいこと" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function Ardbeg10CaskStrengthTeikaPage() {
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
            <li><span className="text-foreground">アードベッグ 10年 カスクストレングス</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">アードベッグ 10年 カスクストレングスの定価と、ヤフオクの落札相場</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>発売時の価格は14,300円（税込）</strong>です。2026年2月24日に数量限定で発売されました。</li>
              <li>{souba}です。{med ? `発売時の価格の約${(med / P_IN).toFixed(1)}倍にあたります。` : ""}</li>
              <li>度数は61.7%です。通常の「アードベッグ 10年」（46%）とは別の商品です。</li>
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

          <h2 id="teika">1. 発売時の価格と商品の内容</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>内容</th></tr>
              </thead>
              <tbody>
                <tr><td>価格</td><td>14,300円（税込）</td></tr>
                <tr><td>発売日</td><td>2026年2月24日</td></tr>
                <tr><td>販売場所</td><td>アードベッグ コミッティーストア限定</td></tr>
                <tr><td>容量・度数</td><td>700ml・61.7%</td></tr>
                <tr><td>樽</td><td>アメリカンオークのバーボン樽</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※発売時の報道（{off.checked_at}確認）によります。
          </p>
          <p>
            「アードベッグ コミッティー」は、ブランドの公式ファンクラブです。会員向けのストアで、数量を限って販売されました。
          </p>
          <p>
            中身は、定番の10年を水で薄めずに瓶詰めしたものです。原酒の一部は、通常より高い約70%の度数で樽に詰められています。コミッティー向けの商品のなかで、もっとも度数が高いと紹介されました。
          </p>

          <h2 id="souba">2. ヤフオクでの落札額</h2>
          <p>
            終了から180日以内の出品のうち、題名に「10年 カスクストレングス」とある1本ずつの出品を集計しました。名前の似た限定品も、同じ条件で並べています。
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
            ※取得日 {c.fetched_at}。極端に離れた金額を除いた集計で、件数が20件に届かない商品は中央値を出していません。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。度数を43%と記載した10年の出品は、商品を特定できないため除いています。
          </p>
          {med && c.q1 && c.q3 ? (
            <p>
              10年 カスクストレングスは、落札の中央の半数が{yenFmt(c.q1)}〜{yenFmt(c.q3)}に収まっています。
            </p>
          ) : null}
          <p>直近の落札例は次のとおりです（{data.examples_fetched_at}取得）。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>落札例</th><th>落札額</th><th>終了日</th></tr>
              </thead>
              <tbody>
                {data.examples.map((s, i) => (
                  <tr key={i}>
                    <td>10年 カスクストレングス 700ml</td>
                    <td>{yenFmt(s.price)}</td>
                    <td>{fmtDate(s.end)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            件数には、買取業者とみられる出品も含まれます。個人が業者に売る場合の買取額は、販売の費用と利益を差し引くため、落札額より低くなります。
          </p>

          <h2 id="uru">3. 売るときに確認したいこと</h2>
          <p>
            「カスクストレングス」と名の付くアードベッグは、この商品だけではありません。1樽ずつ瓶詰めした「シングルカスク」や「ハウスリザーブ 21年」も、カスクストレングスと書かれて出品されています。{rangeOf(Y.sc) && rangeOf(Y.house) ? `落札額は、2010年代に蒸留されたシングルカスクが${rangeOf(Y.sc)}、ハウスリザーブ 21年が${rangeOf(Y.house)}です（${Y.sc.fetched_at}取得）。` : ""}商品によって金額が異なるため、査定を頼むときは、年数と度数を正確に伝えてください。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>確認する場所</th><th>この商品の表示</th></tr>
              </thead>
              <tbody>
                <tr><td>年数</td><td>10年（TEN）</td></tr>
                <tr><td>度数</td><td>61.7%</td></tr>
                <tr><td>容量</td><td>700ml</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            通常の10年と取り違えられると、安く見積もられるおそれがあります。ほかの限定品の価格は、<Link href="/articles/ardbeg-15-teika/" className={linkCls}>アードベッグ 15年の定価</Link>でもまとめています。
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
            <li><a href={off.pen} className={linkCls} rel="noopener" target="_blank">Pen Online「アードベッグ史上最高度数の61.7%」</a>（2026年2月10日・{off.checked_at}確認）</li>
            <li><a href={off.qetic} className={linkCls} rel="noopener" target="_blank">Qetic「アードベッグ 10年 カスクストレングスを数量限定で発売」</a>（2026年2月27日・{off.checked_at}確認）</li>
            <li><a href={off.mynavi} className={linkCls} rel="noopener" target="_blank">マイナビニュース「アードベッグ 10年 カスクストレングス 限定発売」</a>（2026年2月6日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {c.fetched_at}）。題名の条件で絞り込んでいます（条件は目視で設定）。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ardbeg-15-teika/" className={linkCls}>アードベッグ 15年の定価</Link></li>
              <li><Link href="/articles/ardbeg-uigeadail-kaitori/" className={linkCls}>アードベッグ ウーガダールの買取相場</Link></li>
              <li><Link href="/articles/ardbeg-corryvreckan-kaitori/" className={linkCls}>アードベッグ コリーヴレッカンの買取相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
