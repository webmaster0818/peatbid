import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-26 新規（kw-expansion queue・深夜04時の回）。手書き＝週次再生成の対象外。
// 価格は松井酒造の公式商品ページ（希望小売価格・税抜/税込の両記載）。干支ボトルは松井酒造のプレスリリース3本（共同通信PRワイヤー）。落札は通常3件・干支13件＝中央値なし。午ボトルは同じ題名の6件（3,628円×3・3,298円×3）を本文に書き、表は代表のみ。2本セット・まとめ売り・「松井」銘柄は除外。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "倉吉シングルモルトの定価は4,950円｜ピュアモルトとの違いと落札額",
  description: "松井酒造「倉吉」シングルモルトの希望小売価格は700mlで4,950円（税込）です。3,960円のピュアモルトとの違い、8年・12年・18年の価格、干支ボトルの定価、ヤフオクで実際に落札された金額をまとめました。",
  alternates: { canonical: "/articles/kurayoshi-single-malt-teika/" },
};

const faqs = [
  {
    q: "倉吉シングルモルトの定価はいくらですか？",
    a: "700mlの希望小売価格は4,500円（税込4,950円）です。50mlは600円（税込660円）です。",
  },
  {
    q: "倉吉のシングルモルトとピュアモルトは何が違いますか？",
    a: "シングルモルトは1つの蒸溜所のモルト原酒だけを使います。ピュアモルトは、一般に複数の蒸溜所のモルト原酒を混ぜたものも含みます。700mlの希望小売価格は、シングルモルトが990円高い設定です。",
  },
  {
    q: "倉吉シングルモルトはどこで買えますか？",
    a: "公式サイトでは限定流通商品とされ、取り扱いについては問い合わせるよう案内されています。",
  },
  {
    q: "倉吉シングルモルトは何年熟成ですか？",
    a: "公式の商品ページに、熟成年数の記載はありません。8年・12年・18年の表示があるのは、ピュアモルトです。",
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
  { id: "teika", label: "1. 倉吉シリーズの希望小売価格" },
  { id: "chigai", label: "2. シングルモルトとピュアモルトの見分け方" },
  { id: "eto", label: "3. 干支ボトルの定価" },
  { id: "souba", label: "4. ヤフオクでの落札額" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function KurayoshiSingleMaltTeikaPage() {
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
            <li><span className="text-foreground">倉吉シングルモルトの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">倉吉シングルモルトの定価｜ピュアモルトとの違い・干支ボトルの価格と落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>希望小売価格は700mlで4,950円、50mlで660円（いずれも税込）</strong>です。</li>
              <li>名前の似た「倉吉 ピュアモルト」は3,960円で、別の商品です（{off.checked_at}確認）。</li>
              <li>ヤフオクの落札額は、通常ボトルの3件が1,500〜2,750円でした。</li>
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

          <h2 id="teika">1. 倉吉シリーズの希望小売価格</h2>
          <p>
            「倉吉」は、鳥取県の松井酒造がつくるウイスキーです。ラベルに倉吉と書かれた商品は複数あり、価格の差も大きいため、まず一覧で確認します。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>税抜</th><th>税込</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>シングルモルト</strong></td><td>4,500円</td><td><strong>4,950円</strong></td></tr>
                <tr><td>ピュアモルト</td><td>3,600円</td><td>3,960円</td></tr>
                <tr><td>ピュアモルト シェリーカスク</td><td>4,000円</td><td>4,400円</td></tr>
                <tr><td>ピュアモルト 8年</td><td>7,500円</td><td>8,250円</td></tr>
                <tr><td>ピュアモルト 12年</td><td>10,000円</td><td>11,000円</td></tr>
                <tr><td>ピュアモルト 18年</td><td>25,000円</td><td>27,500円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※すべて700ml・43%です。松井酒造の公式サイト（{off.checked_at}確認）の希望小売価格によります。
          </p>
          <p>
            シングルモルトには、年数の表示がありません。公式サイトは「限定流通商品」としており、扱う店を知りたい場合は、松井酒造への問い合わせが必要です。
          </p>

          <h2 id="chigai">2. シングルモルトとピュアモルトの見分け方</h2>
          <p>
            シングルモルトは、1つの蒸溜所のモルト原酒だけを使ったウイスキーです。公式サイトは、広大な自然の中で蒸溜した原酒を、大山の深層天然水で仕上げたと説明しています。ピュアモルトは、一般に、モルト原酒だけを混ぜたものを指し、複数の蒸溜所の原酒を使えます。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th></th><th>シングルモルト</th><th>ピュアモルト</th></tr>
              </thead>
              <tbody>
                <tr><td>商品名の表示</td><td>シングルモルトウイスキー</td><td>ピュアモルトウイスキー</td></tr>
                <tr><td>700mlの希望小売価格</td><td>4,950円</td><td>3,960円</td></tr>
                <tr><td>ほかの容量</td><td>50ml（660円）</td><td>200ml（1,188円）、50ml（495円）</td></tr>
                <tr><td>年数の表示</td><td>なし</td><td>なしのほか、8年・12年・18年</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            同じ松井酒造の「松井」も、シングルモルトのシリーズです。「倉吉蒸溜所」と書かれているため、検索や査定では混同しやすくなります。瓶の正面にある商品名を確かめてください。
          </p>

          <h2 id="eto">3. 干支ボトルの定価</h2>
          <p>
            2024年から2026年の干支では、シングルモルトの限定ボトルが発売されました。年によって価格が異なります。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>年</th><th>商品</th><th>希望小売価格（税込）</th></tr>
              </thead>
              <tbody>
                <tr><td>2024年（辰）</td><td>シングルモルトウイスキー倉吉 辰ボトル</td><td>11,000円</td></tr>
                <tr><td>2025年（巳）</td><td>倉吉シングルモルトウイスキー SNAKE LIMITED EDITION</td><td>11,000円</td></tr>
                <tr><td>2026年（午）</td><td>シェリーカスクフィニッシュ倉吉 干支ボトル2026</td><td>5,500円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※松井酒造の各年のプレスリリース（{off.checked_at}確認）によります。
          </p>
          <p>
            同じ年に、4,400円のピュアモルトも発売されています。「干支の倉吉」だけでは区別できないため、シングルモルトの表示を見てください。2027年（未）の干支ボトルとして発表されたのは、4,400円のピュアモルト「倉吉 未帯 2027 Special Release」と、2,200円のブレンデッド「大山ミズナラカスク 干支ラベル」の2種類です。このリリースにシングルモルトは含まれていません。
          </p>

          <h2 id="souba">4. ヤフオクでの落札額</h2>
          <p>
            2026年7月から12月に終わった、700mlの1本ずつの出品です。2本セットとまとめ売り、「松井」の商品は除きました。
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
            通常ボトルは3件とも、希望小売価格の6割以下でした。干支ボトルも、定価を確認できた2024〜2026年の3種類では、定価を上回った例がありません。午ボトルは表のほかに、7月25日に3,628円で3件、7月27日に3,298円で3件落札されています。辰ボトルは6,598〜11,000円で、ほかの年より高い結果です。
          </p>
          <p>
            限定品という理由だけで、買ったときの金額に近い値が付くとは限りません。売るときは、箱と付属品をそろえ、通常ボトルか干支ボトルか、何年のものかを伝えると、取り違えを防げます。
          </p>

          <h2 id="faq">5. よくある質問</h2>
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

          <h2 id="sources">6. 出典・集計方法</h2>
          <ul className="text-sm">
            <li>松井酒造 <a href={off.sm} className={linkCls} rel="noopener" target="_blank">「シングルモルトウイスキー 倉吉」</a>・<a href={off.pm} className={linkCls} rel="noopener" target="_blank">「ピュアモルトウイスキー 倉吉」</a>・<a href={off.sh} className={linkCls} rel="noopener" target="_blank">「シェリーカスク」</a>・<a href={off.y8} className={linkCls} rel="noopener" target="_blank">「8年」</a>・<a href={off.y12} className={linkCls} rel="noopener" target="_blank">「12年」</a>・<a href={off.y18} className={linkCls} rel="noopener" target="_blank">「18年」</a>（{off.checked_at}確認）</li>
            <li>松井酒造 プレスリリース <a href={off.p24} className={linkCls} rel="noopener" target="_blank">2024年（辰）</a>・<a href={off.p25} className={linkCls} rel="noopener" target="_blank">2025年（巳）</a>・<a href={off.p26} className={linkCls} rel="noopener" target="_blank">2026年（午）</a>・<a href={off.p27} className={linkCls} rel="noopener" target="_blank">2027年（未）</a>（共同通信PRワイヤー掲載・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/owari-whisky-teika/" className={linkCls}>尾張ウイスキーの値段</Link></li>
              <li><Link href="/articles/kamiji-whisky-teika/" className={linkCls}>神路 ウイスキーの値段</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/matsui-peated-teika/" className={linkCls}>松井 ピーテッドの定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
