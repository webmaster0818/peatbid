import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-24 新規「フェイマスグラウス ネイキッドモルト」の受け皿（kw-expansion queue・深夜02時の回）。手書き＝週次再生成の対象外。「フェイマスグラウス スモーキー」もこのページで答える。
// 価格は日本の販売元・三陽物産（sanyo-brands.jp）の商品ページの希望小売価格（税別）のみ。2026-12-24 確認。税込は当サイト計算。
// スモーキーブラックは三陽物産の商品一覧に無い＝定価を書かない。
// ⚠️ 落札は全区分 20件未満＝中央値なし・範囲のみ。セット・空瓶・傷あり・容量の記載なしは除外（タイトル目視）。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;
const NAKED = 6000;
const GROUSE = 2400;
const inTax = (v: number) => Math.floor((v * 110) / 100);

export const metadata: Metadata = {
  title: "ネイキッドモルトの定価は6,000円（税別）｜旧ネイキッドグラウスとの違いと落札額",
  description: "フェイマスグラウスから生まれたネイキッドモルト（700ml・40%）の希望小売価格は6,000円（税別）です。販売元の三陽物産の商品ページで確認しました。旧名ネイキッドグラウスとの関係、スモーキーブラックの扱い、ヤフオクの落札額もまとめています。",
  alternates: { canonical: "/articles/naked-malt-teika/" },
};

const faqs = [
  {
    q: "ネイキッドモルトの定価はいくらですか？",
    a: "日本の販売元である三陽物産の商品ページでは、700ml・40.0%の希望小売価格は6,000円（税別）です。10%の消費税を加えると6,600円になります（当サイトの計算）。",
  },
  {
    q: "ネイキッドグラウスとネイキッドモルトは違うお酒ですか？",
    a: "ネイキッドモルトは、製造元のエドリントンが「ネイキッドグラウス」の名前とボトルを改めた商品です。2021年に新しい名前になりました。",
  },
  {
    q: "フェイマスグラウスとの違いは何ですか？",
    a: "ネイキッドモルトは、モルト原酒だけを合わせたブレンデッドモルトです。フェイマスグラウスは、モルト原酒とグレーン原酒を合わせたブレンデッドウイスキーで、希望小売価格は2,400円（税別）です。",
  },
  {
    q: "フェイマスグラウス スモーキーブラックの定価はいくらですか？",
    a: "三陽物産のブランドサイトの商品一覧には掲載がなく、国内の希望小売価格は確認できませんでした（2026年12月24日時点）。",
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
  { id: "teika", label: "1. 希望小売価格と商品情報" },
  { id: "chigai", label: "2. フェイマスグラウス・旧名との違い" },
  { id: "souba", label: "3. ヤフオクの落札額" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function NakedMaltTeikaPage() {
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
            <li><span className="text-foreground">ネイキッドモルトの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ネイキッドモルトの定価｜フェイマスグラウスとの価格差とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>ネイキッドモルト（700ml・40%）の希望小売価格は6,000円（税別）</strong>です（販売元・三陽物産の商品ページ、{off.checked_at}確認）。</li>
              <li>同じ販売元のフェイマスグラウスは2,400円（税別）で、2.5倍の価格差があります。</li>
              <li>ヤフオクの700mlの落札額は{yenFmt(Y.rows[0].min)}〜{yenFmt(Y.rows[0].max)}（{Y.rows[0].n}件）で、すべて定価を下回りました。</li>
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

          <h2 id="teika">1. 希望小売価格と商品情報</h2>
          <p>
            ネイキッドモルトは、スコットランドのエドリントンが手がけるブレンデッドモルトウイスキーです。日本では三陽物産が販売し、同社のブランドサイトに価格と仕様が載っています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>ネイキッドモルト（Naked Malt）</td></tr>
                <tr><th>容量・度数</th><td>700ml・40.0%</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(NAKED)}（税別）／税込 {yenFmt(inTax(NAKED))}（当サイト計算）</td></tr>
                <tr><th>原産国</th><td>スコットランド</td></tr>
                <tr><th>原酒</th><td>マッカラン、ハイランドパーク、グレンロセスのモルト原酒</td></tr>
                <tr><th>仕上げの樽</th><td>ファーストフィルのオロロソシェリーカスク</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※三陽物産の<a href={off.naked} className={linkCls} rel="noopener" target="_blank">商品ページ</a>と<a href={off.brand} className={linkCls} rel="noopener" target="_blank">ブランドページ</a>（{off.checked_at}確認）によります。発売日と価格改定日は記載がありません。</p>

          <h2 id="chigai">2. フェイマスグラウス・旧名との違い</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>種類</th><th>希望小売価格（税別）</th><th>税込（計算値）</th></tr>
              </thead>
              <tbody>
                <tr><td><a href={off.naked} className={linkCls} rel="noopener" target="_blank">ネイキッドモルト</a></td><td>ブレンデッドモルト</td><td>{yenFmt(NAKED)}</td><td>{yenFmt(inTax(NAKED))}</td></tr>
                <tr><td><a href={off.grouse} className={linkCls} rel="noopener" target="_blank">フェイマスグラウス</a></td><td>ブレンデッドウイスキー</td><td>{yenFmt(GROUSE)}</td><td>{yenFmt(inTax(GROUSE))}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※いずれも700ml・40.0%。三陽物産の商品ページ（{off.checked_at}確認）によります。</p>
          <ul>
            <li><strong>ネイキッドグラウス</strong>: ネイキッドモルトの旧名です。2021年に<a href={off.rename} className={linkCls} rel="noopener" target="_blank">エドリントンが名前とボトルを変更</a>しました。旧ラベルの瓶は、今もオークションに出品されています</li>
            <li><strong>スモーキーブラック</strong>: フェイマスグラウスの派生商品です。三陽物産の商品一覧には掲載がなく、国内の希望小売価格は確認できませんでした</li>
          </ul>

          <h2 id="souba">3. ヤフオクの落札額</h2>
          <p>
            ヤフオクの落札済みオークションを「ネイキッドモルト」「ネイキッドグラウス」などで検索し、重複を除いた{Y.raw_n}件のタイトルを確認しました。セット、空瓶、傷のある瓶、容量の記載がない出品を除き、1本単位の落札だけを数えています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札額の範囲</th><th>件数</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {Y.rows.map((r) => (
                  <tr key={r.label}>
                    <td>{r.label}</td>
                    <td>{yenFmt(r.min)}〜{yenFmt(r.max)}</td>
                    <td>{r.n}件</td>
                    <td>{fmtDate(r.from)}〜{fmtDate(r.to)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {Y.fetched_at}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。いずれも20件未満のため、中央値は出していません。
          </p>
          <p>
            700mlで比べると、現行のネイキッドモルトは9件中7件が4,000円未満でした。旧名のネイキッドグラウスは最も安い落札でも{yenFmt(Y.rows[2].min)}で、おおむね旧名のほうが高く落札されています。売却を考えている場合は、ラベルがどちらの名前かを確認し、査定時に伝えてください。
          </p>
          <p>
            スモーキーブラックの単品の落札は、次の{Y.smoky.length}件でした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>出品の内容</th><th>落札額</th><th>終了日</th></tr>
              </thead>
              <tbody>
                {Y.smoky.map((s) => (
                  <tr key={s.label + s.end}>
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
            <li>三陽物産 <a href={off.naked} className={linkCls} rel="noopener" target="_blank">ネイキッドモルト 商品ページ</a>・<a href={off.brand} className={linkCls} rel="noopener" target="_blank">ブランドページ</a>・<a href={off.grouse} className={linkCls} rel="noopener" target="_blank">フェイマスグラウス 商品ページ</a>（{off.checked_at}確認）</li>
            <li>The Whiskey Wash <a href={off.rename} className={linkCls} rel="noopener" target="_blank">Naked Grouse Blended Whisky Rebranded As Naked Malt</a>（エドリントンの発表を伝える英語記事・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ancnoc-12-teika/" className={linkCls}>アンノック 12年の定価</Link></li>
              <li><Link href="/articles/balblair-12-teika/" className={linkCls}>バルブレア 12年の定価</Link></li>
              <li><Link href="/articles/cutty-sark-prohibition-teika/" className={linkCls}>カティサーク プロヒビションの定価</Link></li>
              <li><Link href="/articles/macallan-kaitori/" className={linkCls}>マッカランの買取相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/scallywag-winter-edition-teika/" className={linkCls}>スカリーワグ ウインターエディションの値段</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
