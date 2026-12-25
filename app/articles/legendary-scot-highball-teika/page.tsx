import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-24 新規「レジェンダリースコット」の受け皿（kw-expansion queue・深夜02時の回）。手書き＝週次再生成の対象外。
// 価格はセブン‐イレブン公式の商品ページ（本体価格・税込）のみ。2026-12-24 確認。希望小売価格の表記ではない＝「販売価格」と書く。
// 度数・製造者・瓶の価格は公式ページに記載なし＝書かない。⚠️ 落札は引換券が中心で件数も少ない＝中央値なし・一覧のみ。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

const cans: { name: string; ml: number; ex: number; inc: number; src: string }[] = [
  { name: "レジェンダリースコットハイボール 350ml", ml: 350, ex: 238, inc: 261.8, src: off.c350 },
  { name: "レジェンダリースコットハイボール 500ml", ml: 500, ex: 321, inc: 353.1, src: off.c500 },
  { name: "トリスハイボール缶 9% 濃いめ 350ml", ml: 350, ex: 194, inc: 213.4, src: off.tris },
  { name: "ブラックニッカクリア ハイボール缶 350ml", ml: 350, ex: 190, inc: 209, src: off.nikka },
  { name: "サントリー プライム ハイボール 350ml", ml: 350, ex: 165, inc: 181.5, src: off.prime },
];
const per100 = (r: { inc: number; ml: number }) => ((r.inc / r.ml) * 100).toFixed(1);

export const metadata: Metadata = {
  title: "レジェンダリースコットの値段｜セブンのハイボール缶は350ml 261円・500ml 353円",
  description: "セブン‐イレブンで販売されている「レジェンダリースコットハイボール」の価格を公式の商品ページで確認しました。350mlは238円（税込261.80円）、500mlは321円（税込353.10円）です。同店の他のハイボール缶との比較や、ヤフオクの落札例も掲載しています。",
  alternates: { canonical: "/articles/legendary-scot-highball-teika/" },
};

const faqs = [
  {
    q: "レジェンダリースコットハイボールの値段はいくらですか？",
    a: "セブン‐イレブンの商品ページでは、350mlが238円（税込261.80円）、500mlが321円（税込353.10円）です（2026年12月24日確認）。",
  },
  {
    q: "レジェンダリースコットはどこで買えますか？",
    a: "セブン‐イレブンの公式サイトに、350ml缶と500ml缶が掲載されています。販売地域は全国ですが、取り扱いのない店舗もあります。",
  },
  {
    q: "350mlと500mlはどちらが割安ですか？",
    a: "100mlあたりの税込価格は、350mlが約74.8円、500mlが約70.6円です。500mlのほうが約4円安くなります。",
  },
  {
    q: "瓶のレジェンダリースコットの定価はいくらですか？",
    a: "当サイトが確認した範囲では、700ml瓶の価格を載せた公式ページは見つかりませんでした（2026年12月24日時点）。",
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
  { id: "teika", label: "1. 350ml・500mlの価格" },
  { id: "hikaku", label: "2. 他のハイボール缶との比較" },
  { id: "souba", label: "3. ヤフオクでの落札例" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function LegendaryScotHighballTeikaPage() {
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
            <li><span className="text-foreground">レジェンダリースコットの値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">レジェンダリースコットの値段｜セブン‐イレブンのハイボール缶の価格</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>350ml缶は238円（税込261.80円）、500ml缶は321円（税込353.10円）</strong>です。</li>
              <li>価格は、セブン‐イレブンの公式サイトの商品ページによります（{off.checked_at}確認）。販売地域は全国です。</li>
              <li>100mlあたりでは500ml缶のほうが約4円割安です。</li>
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

          <h2 id="teika">1. 350ml・500mlの価格</h2>
          <p>
            レジェンダリースコットは、セブン‐イレブンで販売されているスコッチウイスキーの商品名です。公式サイトには、炭酸で割ったハイボール缶が2サイズ掲載されています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>本体価格</th><th>税込価格</th><th>100mlあたり（税込）</th></tr>
              </thead>
              <tbody>
                {cans.slice(0, 2).map((r) => (
                  <tr key={r.name}>
                    <td><a href={r.src} className={linkCls} rel="noopener" target="_blank">{r.ml}ml</a></td>
                    <td>{yenFmt(r.ex)}</td>
                    <td>{r.inc.toFixed(2)}円</td>
                    <td>約{per100(r)}円</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※セブン‐イレブンの商品ページ（{off.checked_at}確認）によります。100mlあたりの価格は当サイトの計算です。地域により価格や規格が異なる場合があります。
          </p>
          <p>
            税込価格に小数があるのは、商品ごとに消費税を加えて表示しているためです。会計では本体価格の合計に消費税を計算し、1円未満を切り捨てます。1本だけ買う場合の支払額は、350mlが261円、500mlが353円です。
          </p>
          <p>
            この価格は店頭での販売価格で、メーカーの希望小売価格ではありません。アルコール度数と製造者は商品ページに記載がないため、缶の表示をご確認ください。
          </p>

          <h2 id="hikaku">2. 他のハイボール缶との比較</h2>
          <p>セブン‐イレブンの公式サイトに載っているウイスキーのハイボール缶と、税込価格を比べました。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>本体価格</th><th>税込価格</th><th>100mlあたり（税込）</th></tr>
              </thead>
              <tbody>
                {cans.map((r) => (
                  <tr key={r.name}>
                    <td><a href={r.src} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{yenFmt(r.ex)}</td>
                    <td>{r.inc.toFixed(2)}円</td>
                    <td>約{per100(r)}円</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※各商品ページ（{off.checked_at}確認）によります。同店で扱うすべてのハイボール缶を載せた表ではありません。</p>
          <p>
            レジェンダリースコットの350ml缶は、トリスの濃いめより本体価格で44円、ブラックニッカクリアより48円高い設定です。コンビニで買えるハイボール缶でも、アイラ島の原酒を使ったローソンの<Link href="/articles/laddie-highball-teika/" className={linkCls}>ザ・ラディ・ハイボール</Link>は1缶628円（税込）で、価格帯が大きく異なります。
          </p>

          <h2 id="souba">3. ヤフオクでの落札例</h2>
          <p>
            ヤフオクの落札済みオークションを「レジェンダリースコット」などで検索したところ、該当は{Y.raw_n}件でした。他銘柄との5本セットを除いた8件は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>出品の内容</th><th>落札額</th><th>終了日</th></tr>
              </thead>
              <tbody>
                {Y.sold.map((s) => (
                  <tr key={s.label + s.end}>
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
            取引の多くは、店頭で商品と交換する引換券です。瓶の落札は1件だけで、220円でした。件数が少なく相場とは言えませんが、高値で取引される例は確認できませんでした。お酒の買取店に出す際は、ほかの銘柄と合わせて査定を依頼する方法があります。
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
            <li>セブン‐イレブン 商品のご案内 <a href={off.c350} className={linkCls} rel="noopener" target="_blank">レジェンダリースコットハイボール350ml</a>・<a href={off.c500} className={linkCls} rel="noopener" target="_blank">同500ml</a>（{off.checked_at}確認）</li>
            <li>セブン‐イレブン 商品のご案内 <a href={off.tris} className={linkCls} rel="noopener" target="_blank">トリスハイボール缶9%濃いめ</a>・<a href={off.nikka} className={linkCls} rel="noopener" target="_blank">ブラックニッカクリア ハイボール缶</a>・<a href={off.prime} className={linkCls} rel="noopener" target="_blank">サントリー プライム ハイボール</a>（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/laddie-highball-teika/" className={linkCls}>ザ・ラディ・ハイボールの価格</Link></li>
              <li><Link href="/articles/wild-turkey-highball-can/" className={linkCls}>ワイルドターキー ハイボール缶の定価</Link></li>
              <li><Link href="/articles/amahagan-highball-teika/" className={linkCls}>アマハガン ハイボール缶の定価</Link></li>
              <li><Link href="/articles/hitachino-highball-teika/" className={linkCls}>常陸野ハイボールの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/egans-highball-teika/" className={linkCls}>イーガンズ ハイボールの値段</Link></li>
              <li><Link href="/articles/wild-fox-highball-teika/" className={linkCls}>ワイルドフォックス ハイボールの値段</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
