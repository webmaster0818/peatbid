import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-23 新規「常陸野ハイボール」の受け皿（kw-expansion queue・20時の回）。手書き＝週次再生成の対象外。ボトルは /articles/hinomaru-whisky-hitachino-teika/・-kome-teika/ が主役。
// 価格は木内酒造のニュースリリース（参考小売価格・税込。ウイスキペディア版だけ「小売価格」の表記）。2026-12-23 確認。
// ⚠️ 缶の落札は 315件中0件＝相場の表は作らない。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

const cans: { name: string; rel: string; ml: number; abv: string; price: number; src: string }[] = [
  { name: "常陸野ハイボール", rel: "2025年4月下旬（リニューアル）", ml: 355, abv: "6%", price: 418, src: off.hitachino },
  { name: "日の丸ハイボール シングルカスクセレクション（シェリーカスク・さくらカスク・バーボンバレルの3種）", rel: "2026年3月下旬・数量限定", ml: 280, abv: "8%", price: 385, src: off.single },
  { name: "日の丸ウイスキー クラフトカスクハイボール エレガントシェリー", rel: "2025年7月上旬・数量限定", ml: 355, abv: "7%", price: 385, src: off.sherry },
  { name: "日の丸ハイボール ウイスキペディア LIMITED EDITION", rel: "2025年4月29日・数量限定", ml: 355, abv: "7%", price: 550, src: off.wikipedia },
];
const per100 = (r: { price: number; ml: number }) => Math.round((r.price / r.ml) * 100);

export const metadata: Metadata = {
  title: "常陸野ハイボールの定価｜355ml缶は参考小売価格418円・日の丸ハイボールとの違い",
  description: "木内酒造の「常陸野ハイボール」の価格を公式発表で確認しました。355ml缶の参考小売価格は418円（税込）です。同社の「日の丸ハイボール」など限定缶の価格・度数・原材料と、100mlあたりの価格も比較しています。",
  alternates: { canonical: "/articles/hitachino-highball-teika/" },
};

const faqs = [
  {
    q: "常陸野ハイボールの値段はいくらですか？",
    a: "木内酒造の発表では、355ml缶の参考小売価格は418円（税込）です。2025年4月下旬からのリニューアル品の価格です。",
  },
  {
    q: "常陸野ハイボールの度数と原材料は？",
    a: "アルコール分は6%です。原材料はモルト、小麦、炭酸で、木内酒造が国内の蒸溜所で造ったウイスキーだけを使っています。",
  },
  {
    q: "日の丸ハイボールとの違いは何ですか？",
    a: "「日の丸ハイボール」は、日の丸ウイスキーの原酒を使った数量限定の缶です。度数は7〜8%で、常陸野ハイボールの6%より高めです。",
  },
  {
    q: "日の丸ハイボールは今も買えますか？",
    a: "日の丸ウイスキーの公式オンラインショップでは、2026年12月23日時点で、ウイスキペディア版とシングルカスクセレクション3種がいずれも売り切れです。酒販店の在庫は各店にご確認ください。",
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
  { id: "teika", label: "1. 木内酒造のハイボール缶の価格" },
  { id: "about", label: "2. 中身の違い" },
  { id: "souba", label: "3. ヤフオクでの取引" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function HitachinoHighballTeikaPage() {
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
            <li><span className="text-foreground">常陸野ハイボールの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">常陸野ハイボールの定価｜木内酒造のハイボール缶の価格と違い</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>常陸野ハイボール（355ml缶）の参考小売価格は418円（税込）</strong>です。アルコール分は6%です。</li>
              <li>2026年3月発売の「日の丸ハイボール シングルカスクセレクション」は、280ml缶で385円（税込）です。</li>
              <li>価格は、製造元の木内酒造株式会社のニュースリリースの記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 木内酒造のハイボール缶の価格</h2>
          <p>
            常陸野ハイボールは、茨城県那珂市の木内酒造が造る缶入りハイボールです。2019年に発売され、2025年4月下旬からリニューアル品に切り替わりました。同社が「日の丸」の名前で出した限定缶と合わせて、発表時の価格をまとめました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>発売</th><th>容量</th><th>度数</th><th>価格（税込）</th><th>100mlあたり</th></tr>
              </thead>
              <tbody>
                {cans.map((r) => (
                  <tr key={r.name}>
                    <td><a href={r.src} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{r.rel}</td>
                    <td>{r.ml}ml</td>
                    <td>{r.abv}</td>
                    <td>{yenFmt(r.price)}</td>
                    <td>約{per100(r)}円</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※木内酒造のニュースリリース（{off.checked_at}確認）の記載です。ウイスキペディア LIMITED EDITIONは「小売価格」、ほかは「参考小売価格」と表記されています。100mlあたりの価格は当サイトの計算です。店頭価格は販売店によって異なります。
          </p>
          <p>
            シングルカスクセレクションは1本の価格がエレガントシェリーと同じ385円ですが、容量は280mlです。100mlあたりで比べると、約{per100(cans[1])}円と約{per100(cans[2])}円の差があります。
          </p>

          <h2 id="about">2. 中身の違い</h2>
          <ul>
            <li><strong>常陸野ハイボール</strong>: モルトウイスキーと、国産小麦を使ったグレーンウイスキーをブレンド</li>
            <li><strong>シングルカスクセレクション</strong>: 1つの樽の原酒だけを使用。シェリー、さくら、バーボンの3種類</li>
            <li><strong>エレガントシェリー</strong>: バーボン樽の原酒を中心に、シェリー樽とさくら樽の原酒をブレンド。モルト原酒だけを使用</li>
            <li><strong>ウイスキペディア LIMITED EDITION</strong>: BSフジの番組との共同企画。3年以上熟成させた、米・小麦のグレーン原酒とモルト原酒をブレンド</li>
          </ul>
          <p>
            どの商品も品目は「ウイスキー（発泡性）」で、原材料はウイスキーの原料と炭酸だけです。瓶のウイスキーの価格は、<Link href="/articles/hinomaru-whisky-hitachino-teika/" className={linkCls}>日の丸ウイスキー 常陸野の定価</Link>にまとめています。
          </p>

          <h2 id="souba">3. ヤフオクでの取引</h2>
          <p>
            ヤフオクの落札済みオークションを「常陸野ハイボール」「日の丸ウイスキー ハイボール」「常陸野 ハイボール 缶」で検索し、{Y.raw_n}件のタイトルを確認しました。木内酒造のハイボール缶の落札は見つかりませんでした（取得日 {Y.fetched_at}）。
          </p>
          <p>
            缶のハイボールは中古の取引がほとんどないため、買取相場は示していません。飲む予定のない缶がある場合は、賞味期限を確認したうえで、お酒の買取店に取り扱いの有無を問い合わせてください。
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
            <li>木内酒造株式会社 ニュースリリース 2025年3月25日「<a href={off.hitachino} className={linkCls} rel="noopener" target="_blank">「常陸野ハイボール缶」がリニューアル</a>」、2025年4月25日「<a href={off.wikipedia} className={linkCls} rel="noopener" target="_blank">日の丸ハイボール ウイスキペディア LIMITED EDITION</a>」、2025年7月11日「<a href={off.sherry} className={linkCls} rel="noopener" target="_blank">クラフトカスクハイボール エレガントシェリー</a>」、2026年3月12日「<a href={off.single} className={linkCls} rel="noopener" target="_blank">日の丸ハイボール シングルカスクセレクション</a>」（いずれも{off.checked_at}確認）</li>
            <li>木内酒造株式会社 <a href={off.product} className={linkCls} rel="noopener" target="_blank">常陸野ハイボール 商品ページ</a>、日の丸ウイスキー <a href={off.shop} className={linkCls} rel="noopener" target="_blank">公式オンラインショップ</a>（在庫の表示・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/hinomaru-whisky-hitachino-teika/" className={linkCls}>日の丸ウイスキー 常陸野の定価</Link></li>
              <li><Link href="/articles/hinomaru-whisky-kome-teika/" className={linkCls}>日の丸ウイスキー KOMEの定価</Link></li>
              <li><Link href="/articles/amahagan-highball-teika/" className={linkCls}>アマハガン ハイボール缶の定価</Link></li>
              <li><Link href="/articles/kanosuke-highball-teika/" className={linkCls}>嘉之助 ハイボールの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}