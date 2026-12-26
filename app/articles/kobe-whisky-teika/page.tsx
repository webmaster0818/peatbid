import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-26 新規（kw-expansion queue・深夜02時の回）。手書き＝週次再生成の対象外。
// 価格は神戸蒸溜所の公式サイト。本数・免税店限定品はグロースターズのプレスリリース（2026/10/27・財経新聞掲載）。落札5件＝中央値なし。シングルモルトなのに題名が59%の2件は、公式の度数（47%）と合わないと本文に明記。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "KOBE WHISKYの値段｜神戸蒸溜所の1st edition 2種の定価と落札額",
  description: "神戸蒸溜所の初めてのウイスキー「KOBE WHISKY 1st edition」の価格は、シングルモルトが14,300円、シングルバーボンカスクが19,800円（いずれも税込）です。2種類の違いと、発売後にヤフオクで落札された金額をまとめました。",
  alternates: { canonical: "/articles/kobe-whisky-teika/" },
};

const faqs = [
  {
    q: "KOBE WHISKYの定価はいくらですか？",
    a: "SINGLE MALT 1st edition が14,300円、SINGLE BOURBON CASK 1st edition が19,800円です（いずれも税込）。",
  },
  {
    q: "KOBE WHISKYはどこで買えますか？",
    a: "神戸蒸溜所の公式サイトに、予約・購入ページへの案内があります。蒸溜所には直売所もあります。シングルバーボンカスクの販売は、直売所と公式オンラインショップに限られます。",
  },
  {
    q: "KOBE WHISKYはジャパニーズウイスキーですか？",
    a: "公式サイトは「神戸蒸溜所初のジャパニーズウイスキー」と紹介しています。神戸市内で蒸留し、3年間熟成した原酒を使っています。",
  },
  {
    q: "六甲山のウイスキーと同じ蒸溜所ですか？",
    a: "別の蒸溜所です。「KOBE WHISKY」は神戸蒸溜所、「六甲山」は六甲山蒸溜所の商品です。",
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
  { id: "teika", label: "1. 2種類の定価" },
  { id: "chigai", label: "2. どちらを選ぶか" },
  { id: "souba", label: "3. ヤフオクでの落札額" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function KobeWhiskyTeikaPage() {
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
            <li><span className="text-foreground">KOBE WHISKYの値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">KOBE WHISKY 1st editionの値段｜2種類の定価とヤフオクでの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>シングルモルトは14,300円、シングルバーボンカスクは19,800円（いずれも税込）</strong>です。</li>
              <li>2026年11月16日に発売された、神戸蒸溜所の最初のウイスキーです。</li>
              <li>ヤフオクの落札額は、5件とも定価を下回っています（{off.checked_at}取得）。</li>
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

          <h2 id="teika">1. 2種類の定価</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>価格（税込）</th><th>度数</th><th>樽</th></tr>
              </thead>
              <tbody>
                <tr><td>SINGLE MALT 1st edition</td><td>14,300円</td><td>47%</td><td>バーボン樽を中心に、シェリー樽・サクラ樽を含む15樽</td></tr>
                <tr><td>SINGLE BOURBON CASK 1st edition</td><td>19,800円</td><td>59%</td><td>バーボン樽1樽（Cask no.11）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※容量はどちらも700mlです。神戸蒸溜所の公式サイト（{off.checked_at}確認）によります。
          </p>
          <p>
            製造元のプレスリリースによると、シングルバーボンカスクは200本の限定です。このほか、免税店限定のシングルモルト（16,000円・2,000本）もあります。
          </p>
          <p>
            神戸蒸溜所は、神戸市北区の大沢町にあります。阪神・淡路大震災の影響で使われなくなっていた蒸留釜を再び動かし、2022年に開所しました。神戸蒸溜所の酒には、ブランデーやジンもあります。検索や査定のときは、「KOBE WHISKY」と「1st edition」の表示を確かめてください。
          </p>

          <h2 id="chigai">2. どちらを選ぶか</h2>
          <p>
            シングルモルトは、15樽を混ぜて度数を47%に調整しています。サクラ樽の原酒も使い、香りの華やかさを出したと説明されています。蒸溜所の標準的な味を知りたい人に向きます。
          </p>
          <p>
            シングルバーボンカスクは、選んだ1樽を水で薄めず、冷却ろ過もせずに瓶詰めしたものです。同じ味は二度とつくれない1本で、度数の高い濃い味が好みの人に向きます。どちらも熟成は3年ほどと若く、年数の長い銘柄とは価格の意味が異なります。
          </p>

          <h2 id="souba">3. ヤフオクでの落札額</h2>
          <p>
            2026年11月の発売から12月24日までに終わった、1st edition の出品です。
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
            ※取得日 {Y.fetched_at}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が少ないため、中央値は出していません。
          </p>
          <p>
            シングルモルトは8,900〜9,636円で、定価の6割から7割ほどです。シングルバーボンカスクも13,970円と14,330円で、定価の7割ほどでした。発売から間もなく、件数も5件だけなので、相場が固まったとはいえません。
          </p>
          <p>
            なお、12月19日のシングルモルト2件は、題名の度数が59%となっていました。公式の表示は47%です。購入や査定の際は、題名だけで判断せず、ラベルの写真で度数を確認してください。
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
            <li><a href={off.site} className={linkCls} rel="noopener" target="_blank">神戸蒸溜所「KOBE WHISKY」</a>・<a href={off.news} className={linkCls} rel="noopener" target="_blank">「お知らせ」</a>（{off.checked_at}確認）</li>
            <li><a href={off.pr} className={linkCls} rel="noopener" target="_blank">株式会社グロースターズ プレスリリース「KOBE WHISKY 1st edition 発売」</a>（2026年10月27日・財経新聞掲載・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/komoro-origin-teika/" className={linkCls}>KOMORO ORIGINの定価</Link></li>
              <li><Link href="/articles/kamiji-whisky-teika/" className={linkCls}>神路 ウイスキーの値段</Link></li>
              <li><Link href="/articles/kanosuke-kaitori/" className={linkCls}>嘉之助の買取相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
