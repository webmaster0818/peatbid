import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-27 新規（kw-expansion queue・深夜02時の回）。手書き＝週次再生成の対象外。
// 価格は松井酒造の公式商品ページ（希望小売価格）。落札は通常ボトル単品5件＝中央値なし。2本セット（飲みくらべ・山桜・富士山麓・日置）は表から除外し、同銘柄2本の1件だけ本文に書いた。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "マツイウイスキー 山陰の値段は1,595円｜バーボンバレルとの違いと落札額",
  description: "松井酒造のブレンデッドウイスキー「山陰」の希望小売価格は、700mlで1,595円（税込）です。2,530円の「山陰 バーボンバレル」、198円のハイボール缶との違い、1杯あたりの費用、ヤフオクでの落札額をまとめました。",
  alternates: { canonical: "/articles/sanin-whisky-teika/" },
};

const faqs = [
  {
    q: "マツイウイスキー 山陰の値段はいくらですか？",
    a: "700mlの希望小売価格は1,450円（税込1,595円）、50mlは300円（税込330円）です。",
  },
  {
    q: "山陰と山陰 バーボンバレルは何が違いますか？",
    a: "樽と度数、価格が違います。バーボンバレルはバーボン樽で熟成し、度数は43%、700mlの希望小売価格は税込2,530円です。",
  },
  {
    q: "マツイウイスキー 山陰はどこのウイスキーですか？",
    a: "鳥取県の松井酒造が販売しています。モルトとグレーンの原酒を使うブレンデッドウイスキーです。",
  },
  {
    q: "山陰のハイボール缶はいくらですか？",
    a: "350ml缶の希望小売価格は180円（税込198円）です。度数は7%です。",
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
  { id: "teika", label: "1. 山陰シリーズの希望小売価格" },
  { id: "chigai", label: "2. 通常の山陰とバーボンバレルの違い" },
  { id: "highball", label: "3. 瓶と缶、ハイボール1杯の費用" },
  { id: "souba", label: "4. ヤフオクでの落札額" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function SaninWhiskyTeikaPage() {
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
            <li><span className="text-foreground">マツイウイスキー 山陰の値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">マツイウイスキー 山陰の値段｜バーボンバレル・ハイボール缶との違いと落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>希望小売価格は700mlで1,595円、50mlで330円（いずれも税込）</strong>です。</li>
              <li>「山陰 バーボンバレル」は2,530円で、度数も43%と高めです（{off.checked_at}確認）。</li>
              <li>ヤフオクでは、700ml 1本が500〜760円で落札されていました（5件）。</li>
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

          <h2 id="teika">1. 山陰シリーズの希望小売価格</h2>
          <p>
            「山陰」は、鳥取県の松井酒造が販売するブレンデッドウイスキーです。瓶が2種類と、ハイボールの缶があります。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量</th><th>度数</th><th>税抜</th><th>税込</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>山陰</strong></td><td>700ml</td><td>40%</td><td>1,450円</td><td><strong>1,595円</strong></td></tr>
                <tr><td>山陰</td><td>50ml</td><td>40%</td><td>300円</td><td>330円</td></tr>
                <tr><td>山陰 バーボンバレル</td><td>700ml</td><td>43%</td><td>2,300円</td><td>2,530円</td></tr>
                <tr><td>マツイハイボール「山陰」</td><td>350ml缶</td><td>7%</td><td>180円</td><td>198円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※松井酒造の公式サイト（{off.checked_at}確認）の希望小売価格によります。実際の販売価格は店によって異なります。
          </p>

          <h2 id="chigai">2. 通常の山陰とバーボンバレルの違い</h2>
          <p>
            どちらもモルトとグレーンの原酒を混ぜたウイスキーです。価格の差は935円で、熟成に使う樽と度数が異なります。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th></th><th>山陰</th><th>山陰 バーボンバレル</th></tr>
              </thead>
              <tbody>
                <tr><td>樽</td><td>ホワイトオーク</td><td>バーボン樽</td></tr>
                <tr><td>香り（公式の説明）</td><td>ほのかなバニラ、洋ナシ</td><td>洋ナシのような香りに、樽の甘み</td></tr>
                <tr><td>度数</td><td>40%</td><td>43%</td></tr>
                <tr><td>700mlの税込価格</td><td>1,595円</td><td>2,530円</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            公式サイトは通常の山陰を「スムーズで軽快な口当たり」、バーボンバレルを「より味わい深くリッチな香り」と説明しています。炭酸で割って気軽に飲むなら通常の山陰、香りも楽しみたいならバーボンバレルが候補になります。
          </p>

          <h2 id="highball">3. 瓶と缶、ハイボール1杯の費用</h2>
          <p>
            瓶の山陰を30ml使うと、1杯分のウイスキー代は約68円です。40mlでは約91円になります（いずれも税込1,595円から計算。炭酸水と氷を除く）。
          </p>
          <p>
            198円の缶は、作る手間がかからない代わりに、中身が異なります。缶の原材料には、ウイスキーと炭酸のほか、食物繊維と酸味料が書かれています。ウイスキーと炭酸だけで飲みたい場合は、瓶を選んでください。
          </p>
          <p>
            ほかのハイボール缶の価格は、<Link href="/articles/legendary-scot-highball-teika/" className={linkCls}>レジェンダリースコット ハイボールの値段</Link>で比べています。
          </p>

          <h2 id="souba">4. ヤフオクでの落札額</h2>
          <p>
            2026年8月から11月に終わった、通常の山陰700mlの1本ずつの出品です。ほかの銘柄とのセットは除きました。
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
            5件とも、希望小売価格の半額以下でした。送料を加えると、店で買うのと変わらない金額になる場合もあります。買う側も、売る側も、1本だけの取引では得をしにくい商品です。
          </p>
          <p>
            通常の山陰とバーボンバレルの2本セットは、2026年9月17日に4,020円で落札されました。2本の希望小売価格の合計は4,125円です。使わない瓶が何本かある場合は、価格の高い銘柄と一緒に査定を依頼する方法があります。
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
            <li>松井酒造 <a href={off.sa} className={linkCls} rel="noopener" target="_blank">「山陰」</a>・<a href={off.bb} className={linkCls} rel="noopener" target="_blank">「山陰 バーボンバレル」</a>・<a href={off.hb} className={linkCls} rel="noopener" target="_blank">マツイハイボール「山陰」</a>（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/matsui-peated-teika/" className={linkCls}>松井 ピーテッドの定価</Link></li>
              <li><Link href="/articles/kurayoshi-single-malt-teika/" className={linkCls}>倉吉シングルモルトの定価</Link></li>
              <li><Link href="/articles/legendary-scot-highball-teika/" className={linkCls}>レジェンダリースコット ハイボールの値段</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
