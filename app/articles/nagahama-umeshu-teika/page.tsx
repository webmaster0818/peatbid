import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-27 新規（kw-expansion queue・深夜04時の回）。手書き＝週次再生成の対象外。
// 価格は長濱浪漫ビールの公式お知らせ（2024/1/23・希望小売価格 20,000円＋税）。税込22,000円は消費税10%での計算値。ヤフオクは「長濱＋梅酒」の該当0件＝落札額の表なし。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "長濱 梅酒の定価は20,000円（税別）｜700本限定のウイスキー梅酒",
  description: "「長濱 梅酒 SINGLE MALT WHISKY BASE LIQUEUR」の希望小売価格は500mlで20,000円（税別）です。長濱蒸溜所とチョーヤ梅酒の共作で、瓶詰めは700本。中身、100mlあたりの価格、売る前に確認したいことをまとめました。",
  alternates: { canonical: "/articles/nagahama-umeshu-teika/" },
};

const faqs = [
  {
    q: "長濱 梅酒の定価はいくらですか？",
    a: "500mlの希望小売価格は20,000円（税別）です。消費税10%を加えると22,000円になります。",
  },
  {
    q: "長濱 梅酒はウイスキーですか？",
    a: "シングルモルトウイスキーに梅と砂糖を加えた梅酒です。商品名にはリキュールを意味する LIQUEUR と入っています。アルコール分は19%です。",
  },
  {
    q: "長濱 梅酒は何本つくられましたか？",
    a: "公式のお知らせでは、瓶詰めの本数は700本です。",
  },
  {
    q: "長濱 梅酒はどこがつくっていますか？",
    a: "長濱蒸溜所がウイスキーをつくり、チョーヤ梅酒が梅を漬けて熟成しました。",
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
  { id: "teika", label: "1. 定価と商品の内容" },
  { id: "nakami", label: "2. 普通の梅酒と何が違うか" },
  { id: "hikaku", label: "3. ウイスキーとして見たときの価格" },
  { id: "souba", label: "4. ヤフオクでの落札額と売る前の確認" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function NagahamaUmeshuTeikaPage() {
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
            <li><span className="text-foreground">長濱 梅酒の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">長濱 梅酒の定価｜チョーヤと共作したウイスキー梅酒の中身と売る前の確認点</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>希望小売価格は500mlで20,000円（税別）</strong>です。消費税10%を加えると22,000円になります。</li>
              <li>2024年2月20日に発売され、瓶詰めされたのは700本です（公式のお知らせ・{off.checked_at}確認）。</li>
              <li>ヤフオクの落札済みの出品に、この商品は見つかりませんでした。</li>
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

          <h2 id="teika">1. 定価と商品の内容</h2>
          <p>
            正式な商品名は「長濱 梅酒 SINGLE MALT WHISKY BASE LIQUEUR」です。滋賀県の長濱蒸溜所と、チョーヤ梅酒が共同でつくりました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>内容</th></tr>
              </thead>
              <tbody>
                <tr><td>希望小売価格</td><td><strong>20,000円（税別）</strong></td></tr>
                <tr><td>税込の金額</td><td>22,000円（税率10%での計算）</td></tr>
                <tr><td>容量</td><td>500ml</td></tr>
                <tr><td>アルコール分</td><td>19%</td></tr>
                <tr><td>原材料</td><td>梅（和歌山県産）、ウイスキー、砂糖</td></tr>
                <tr><td>瓶詰めの本数</td><td>700本</td></tr>
                <tr><td>発売日</td><td>2024年2月20日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※長濱浪漫ビールのお知らせ（2024年1月23日付、{off.checked_at}確認）によります。税込の金額は当サイトの計算です。
          </p>
          <p>
            発売時の販売場所は、長濱浪漫ビールの店舗と公式オンラインショップでした。今も在庫があるかどうかは、公式の窓口で確認してください。
          </p>

          <h2 id="nakami">2. 普通の梅酒と何が違うか</h2>
          <p>
            違いは、梅を漬けるお酒にあります。この商品は、長濱蒸溜所のシングルモルトウイスキーに梅を漬けています。使った原酒は、バーボン樽で熟成したものと、スウェーデンオークの樽で熟成したものの2種類です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>工程</th><th>内容</th></tr>
              </thead>
              <tbody>
                <tr><td>原酒</td><td>2種類の樽の原酒を混ぜ、水を加えずにチョーヤ梅酒へ出荷</td></tr>
                <tr><td>梅</td><td>和歌山県みなべ町清川地区の南高梅。熟度80%以上の4Lサイズ</td></tr>
                <tr><td>熟成</td><td>梅を漬けて、専用タンクで1年以上</td></tr>
                <tr><td>味わい（公式の説明）</td><td>ウイスキーの熟成香と梅の香り。ほろ苦さと樽の香りが残る</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            ウイスキーを使っていますが、梅と砂糖を加えたお酒なので、商品名にも「LIQUEUR（リキュール）」と入っています。買取に出すときは、ウイスキーではなく梅酒・リキュールとして伝えるほうが確実です。
          </p>

          <h2 id="hikaku">3. ウイスキーとして見たときの価格</h2>
          <p>
            税込22,000円を500mlで割ると、100mlあたり4,400円です。一般的な700mlの瓶に置き換えると、30,800円に相当します。
          </p>
          <p>
            価格が高い理由を、公式のお知らせは説明していません。お知らせから分かるのは、シングルモルトを原酒に使っていること、漬けてから1年以上熟成していること、700本しか瓶詰めしていないことです。同じ蒸溜所のウイスキーの価格は、<Link href="/articles/nagahama-coffee-cask-teika/" className={linkCls}>長濱 コーヒーカスクの定価</Link>と<Link href="/articles/nagahama-fifth-batch-teika/" className={linkCls}>長濱 フィフスバッチの定価</Link>で確認できます。
          </p>

          <h2 id="souba">4. ヤフオクでの落札額と売る前の確認</h2>
          <p>
            「長濱 梅酒 ウイスキー」「長濱蒸溜所 チョーヤ 梅酒 SINGLE MALT」で落札済みの出品を検索しましたが、この商品の落札は見つかりませんでした（取得日 {Y.fetched_at}）。取引の例がないため、当サイトでは相場を示せません。
          </p>
          <p>
            買取店に見てもらう場合は、次の点を伝えると、ほかの梅酒と取り違えられにくくなります。
          </p>
          <ul className="list-disc list-inside text-sm space-y-1">
            <li>正式な商品名と、500mlであること</li>
            <li>700本の限定品で、希望小売価格が20,000円（税別）だったこと</li>
            <li>未開栓かどうか、箱や付属品があるか</li>
            <li>液面の高さと、ラベルの傷や汚れ</li>
          </ul>
          <p>
            希望小売価格は、発売したときの値段です。買取額を約束するものではありません。落札の例が少ない商品ほど店によって評価が分かれるため、複数の店で金額を聞いてから決めるのが安全です。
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
            <li>長濱浪漫ビール <a href={off.nw} className={linkCls} rel="noopener" target="_blank">「長濱 梅酒 SINGLE MALT WHISKY BASE LIQUEUR」新発売のお知らせ</a>（2024年1月23日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/nagahama-coffee-cask-teika/" className={linkCls}>長濱 コーヒーカスクの定価</Link></li>
              <li><Link href="/articles/nagahama-rum-cask-teika/" className={linkCls}>長濱 ラムカスクの定価</Link></li>
              <li><Link href="/articles/nagahama-fifth-batch-teika/" className={linkCls}>長濱 フィフスバッチの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
