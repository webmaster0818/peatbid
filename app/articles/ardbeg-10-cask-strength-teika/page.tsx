import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-26 新規（kw-expansion queue・深夜02時の回）。手書き＝週次再生成の対象外。
// 発売時の価格14,300円は発売時の報道2媒体（Pen・Qetic）。公式 ardbegjp.com は 403（接続確認画面）＝回避せず出典にしない。「完売」は公式で確認できないため書かない。落札は 700ml・10年 CS のみ21件＝中央値あり。度数43%と書かれた1件（10/24・27,500円）とラフロイグ混在1件は除外。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "アードベッグ 10年 カスクストレングスの定価と相場｜14,300円と落札額",
  description: "「アードベッグ 10年 カスクストレングス」の発売時の価格は14,300円（税込）です。2026年2月24日に会員向けの限定品として発売されました。ヤフオクの落札21件の中央値3万円と、通常の10年との違いをまとめています。",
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
    a: "店ごとに異なり、公表されている金額は確認していません。目安として、ヤフオクの落札額の中央値は3万円（21件・2026年12月26日取得）です。",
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
              <li>ヤフオクの落札額の中央値は{yenFmt(Y.median)}です（{Y.n}件・{off.checked_at}取得）。発売時のおよそ2倍にあたります。</li>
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
            2026年6月末から12月に終わった出品のうち、題名に「10年 カスクストレングス」とある1本ずつの出品を集計しました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>出品の内容</th><th>落札額</th><th>終了日</th></tr>
              </thead>
              <tbody>
                {Y.sold.map((s, i) => (
                  <tr key={i}>
                    <td>{s.label}</td>
                    <td>{yenFmt(s.price)}</td>
                    <td>{fmtDate(s.end)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {Y.fetched_at}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。中央値は {yenFmt(Y.median)}（{Y.n}件）です。
          </p>
          <p>
            落札額は25,300〜33,000円です。7月は3万円台が続きましたが、9月中旬は25,300〜28,611円に下がり、12月は25,848〜30,400円でした。同じ商品でも、時期によって数千円の差があります。
          </p>
          <p>
            件数には、買取業者とみられる出品も含まれます。個人が業者に売る場合の買取額は、販売の費用と利益を差し引くため、落札額より低くなります。
          </p>

          <h2 id="uru">3. 売るときに確認したいこと</h2>
          <p>
            「カスクストレングス」と名の付くアードベッグは、この商品だけではありません。1樽ずつ瓶詰めした「シングルカスク」や「ハウスリザーブ 21年」も、カスクストレングスと書かれて出品されています。2026年7月以降の落札額は、2010年代に蒸留されたシングルカスクが8万円台から10万円台、ハウスリザーブ 21年が13万円台から16万円台でした。金額が大きく違うため、査定を頼むときは、年数と度数を正確に伝えてください。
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
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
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
