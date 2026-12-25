import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-26 新規（kw-expansion queue・深夜04時の回）。手書き＝週次再生成の対象外。
// 価格はトップバリュ公式の商品ページ（本体価格＝イオングループ標準小売価格）。検索結果の要約には旧価格148円が出るが、12/26 に開いたページは155円。ヤフオクは該当0件＝落札額の表なし。度数7%は公式ページに表記なし→純アルコール量19.6gから計算と明記。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "ワイルドフォックス ハイボールの値段は170円｜トップバリュ缶の中身と比較",
  description: "トップバリュの「WildFox ブレンデッドウィスキーハイボール」は、350mlで本体価格155円（税込170.50円）です。香料や甘味料を使わない中身、通常のウィスキーハイボールとの違い、瓶のワイルドフォックスで作る場合の費用を比べました。",
  alternates: { canonical: "/articles/wild-fox-highball-teika/" },
};

const faqs = [
  {
    q: "ワイルドフォックス ハイボールの値段はいくらですか？",
    a: "350ml缶の本体価格は155円、税込170.50円です。イオングループの標準小売価格で、店舗や地域によって異なる場合があります。",
  },
  {
    q: "ワイルドフォックス ハイボールの度数は何%ですか？",
    a: "公式サイトに度数の記載はありません。1缶の純アルコール量19.6gから計算すると、約7%です。正確な表示は缶で確認してください。",
  },
  {
    q: "ワイルドフォックスはどこのウイスキーですか？",
    a: "イオンのトップバリュの商品です。原料のウイスキーは、スコットランドでつくられています。",
  },
  {
    q: "ワイルドフォックス ハイボールはどこで買えますか？",
    a: "イオングループの店舗で販売されています。公式サイトは、一部に取り扱いのない店舗があると案内しています。",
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
  { id: "teika", label: "1. 缶の価格と中身" },
  { id: "hikaku", label: "2. トップバリュの別のハイボール缶との違い" },
  { id: "bin", label: "3. 瓶のワイルドフォックスで作る場合" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function WildFoxHighballTeikaPage() {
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
            <li><span className="text-foreground">ワイルドフォックス ハイボールの値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ワイルドフォックス ハイボールの値段｜トップバリュ缶の中身と瓶で作る場合との比較</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>350ml缶は本体価格155円（税込170.50円）</strong>です。イオングループの標準小売価格です。</li>
              <li>中身はウイスキーと炭酸だけで、香料と甘味料は使っていません。</li>
              <li>店舗や地域によって価格が異なる場合があります（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 缶の価格と中身</h2>
          <p>
            ワイルドフォックス（WildFox）は、イオンのプライベートブランド「トップバリュ」のウイスキーです。瓶のほかに、炭酸で割った缶が販売されています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>内容</th></tr>
              </thead>
              <tbody>
                <tr><td>本体価格</td><td>155円（税込170.50円）</td></tr>
                <tr><td>容量</td><td>350ml</td></tr>
                <tr><td>原材料</td><td>モルト、グレーン（スコットランド製造のブレンデッドウイスキー）、炭酸</td></tr>
                <tr><td>純アルコール量</td><td>1缶19.6g（計算すると約7%）</td></tr>
                <tr><td>エネルギー・糖質</td><td>140kcal・0g</td></tr>
                <tr><td>製造</td><td>神奈川柑橘果工株式会社</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※トップバリュ公式サイトの商品ページ（{off.checked_at}確認）によります。度数は、純アルコール量をもとにした当サイトの計算です。
          </p>
          <p>
            公式サイトの紹介文は「香料や甘味料を一切使わず、炭酸のみで仕上げたハイボール」です。甘さのない味を探している人に向きます。
          </p>

          <h2 id="hikaku">2. トップバリュの別のハイボール缶との違い</h2>
          <p>
            トップバリュには、名前のよく似た「ウィスキーハイボール」もあります。価格の差は本体価格で10円ですが、中身は異なります。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th></th><th>WildFox ハイボール</th><th>ウィスキーハイボール</th></tr>
              </thead>
              <tbody>
                <tr><td>本体価格（税込）</td><td>155円（170.50円）</td><td>145円（159.50円）</td></tr>
                <tr><td>ウイスキー以外の原材料</td><td>炭酸</td><td>レモンスピリッツ、食物繊維、水あめ、炭酸、香料、酸味料</td></tr>
                <tr><td>糖質（1缶）</td><td>0g</td><td>9.5g</td></tr>
                <tr><td>エネルギー（1缶）</td><td>140kcal</td><td>176kcal</td></tr>
                <tr><td>純アルコール量</td><td>19.6g</td><td>19.6g</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            アルコールの量は同じです。糖質を控えたい人や、ウイスキーと炭酸だけの味が好みの人は WildFox、レモンの風味や甘さがほしい人は「ウィスキーハイボール」が選びやすいでしょう。
          </p>

          <h2 id="bin">3. 瓶のワイルドフォックスで作る場合</h2>
          <p>
            瓶の「Wild Fox ブレンデッドスコッチウイスキー」は、700mlで本体価格980円（税込1,078円）です。ウイスキー60mlを使うと、1杯分は約92円になります（炭酸水と氷を除く当サイトの計算）。
          </p>
          <p>
            炭酸水を別に買っても、続けて飲むなら瓶のほうが安く作れます。缶は、量を決めて飲みたいときや、外で飲むときに便利です。
          </p>
          <p>
            ヤフオクの落札済みオークションを「ワイルドフォックス ウイスキー」「WildFox トップバリュ」で検索しましたが、該当する商品の落札は見つかりませんでした（取得日 {Y.fetched_at}）。
          </p>
          <p>
            店頭で手に入る価格帯の商品のため、未開栓で余っている場合も、売却額は期待しにくいと考えられます。コンビニのハイボール缶の価格は、<Link href="/articles/legendary-scot-highball-teika/" className={linkCls}>レジェンダリースコット ハイボールの値段</Link>で比べています。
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
            <li>トップバリュ <a href={off.hb} className={linkCls} rel="noopener" target="_blank">「WildFox ブレンデッドウィスキーハイボール」</a>・<a href={off.wh} className={linkCls} rel="noopener" target="_blank">「ウィスキーハイボール」</a>・<a href={off.bt} className={linkCls} rel="noopener" target="_blank">「Wild Fox ブレンデッドスコッチウイスキー」</a>（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/legendary-scot-highball-teika/" className={linkCls}>レジェンダリースコット ハイボールの値段</Link></li>
              <li><Link href="/articles/laddie-highball-teika/" className={linkCls}>ザ・ラディ・ハイボールの値段</Link></li>
              <li><Link href="/articles/wild-turkey-highball-can/" className={linkCls}>ワイルドターキー ハイボール缶の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
