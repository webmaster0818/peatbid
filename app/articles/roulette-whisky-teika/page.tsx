import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-26 新規（kw-expansion queue・深夜04時の回）。手書き＝週次再生成の対象外。
// 価格は酒のやまや公式「やまやドライブスルー」の商品ページ（麹町半蔵門店を選んだ表示）。輸入者がやまやである点は公式ページに記載がないため書かない。落札はピーテッド1件のみ。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "ルーレット ウイスキーの値段｜やまやの2種類の価格と選び方【インド産】",
  description: "酒のやまやで販売されているインド産ウイスキー「ルーレット」の値段をまとめました。750mlで、アンピーテッドは1,280円（参考税込1,408円）、ピーテッドは1,780円（同1,958円）です。2種類の違いと、ヤフオクで落札された例も掲載しています。",
  alternates: { canonical: "/articles/roulette-whisky-teika/" },
};

const faqs = [
  {
    q: "ルーレットはどこの国のウイスキーですか？",
    a: "インド産です。やまやの商品ページに、原産はインドと書かれています。",
  },
  {
    q: "ルーレット ウイスキーの値段はいくらですか？",
    a: "やまやの通販ページでは、アンピーテッドが1,280円（参考税込1,408円）、ピーテッドが1,780円（同1,958円）です。どちらも750mlです。",
  },
  {
    q: "ルーレットの度数は何%ですか？",
    a: "アンピーテッド、ピーテッドとも40%です。",
  },
  {
    q: "ルーレットはどこで買えますか？",
    a: "酒のやまやで扱われています。店舗によって在庫が異なるため、やまやドライブスルーで店舗を選んで確認できます。",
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
  { id: "teika", label: "1. 2種類の販売価格" },
  { id: "chigai", label: "2. アンピーテッドとピーテッドの選び方" },
  { id: "souba", label: "3. ヤフオクでの落札例" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function RouletteWhiskyTeikaPage() {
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
            <li><span className="text-foreground">ルーレット ウイスキーの値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ルーレット ウイスキーの値段｜アンピーテッドとピーテッドの違いと選び方</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>アンピーテッドは1,280円（参考税込1,408円）</strong>です。</li>
              <li><strong>ピーテッドは1,780円（参考税込1,958円）</strong>です。</li>
              <li>どちらもインド産で、750ml・40%です（酒のやまやの通販ページ、{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 2種類の販売価格</h2>
          <p>
            ルーレット（ROULETTE）は、酒のやまやで扱われているインド産のウイスキーです。やまやの通販ページでは「カジュアルウィスキー」に分類されています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>本体価格</th><th>参考税込価格</th><th>700mlに換算（税込）</th></tr>
              </thead>
              <tbody>
                <tr><td>アンピーテッド</td><td>1,280円</td><td>1,408円</td><td>約1,314円</td></tr>
                <tr><td>ピーテッド</td><td>1,780円</td><td>1,958円</td><td>約1,827円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※やまやドライブスルーの商品ページ（{off.checked_at}確認）によります。店舗によって取り扱いと価格が異なる場合があります。700mlの金額は当サイトの計算です。
          </p>
          <p>
            一般的なウイスキーの瓶は700mlですが、ルーレットは750mlです。ほかの商品と価格を比べるときは、容量をそろえると差が分かりやすくなります。
          </p>
          <p>
            これは店の販売価格です。メーカーの希望小売価格は、確認したページに載っていません。
          </p>

          <h2 id="chigai">2. アンピーテッドとピーテッドの選び方</h2>
          <p>
            ピートは、麦芽を乾かすときに使う泥炭のことです。ピートを焚いた麦芽を使うと、煙のような香りが付きます。商品名の「ピーテッド」はこの香りがあるもの、「アンピーテッド」はないものを指します。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>選ぶ基準</th><th>アンピーテッド</th><th>ピーテッド</th></tr>
              </thead>
              <tbody>
                <tr><td>煙の香り</td><td>なし</td><td>あり</td></tr>
                <tr><td>価格</td><td>500円安い</td><td>500円高い</td></tr>
                <tr><td>向く人</td><td>くせの少ない1本を試したい人</td><td>スモーキーなハイボールが好きな人</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            初めてなら、安いアンピーテッドから試すと負担が少なくて済みます。瓶の見た目だけで判断せず、ラベルの「PEATED」「UNPEATED」の表示を確かめてください。
          </p>

          <h2 id="souba">3. ヤフオクでの落札例</h2>
          <p>
            「ルーレット ウイスキー」「ROULETTE ウイスキー インド」で検索したところ、2026年7月から12月に終わった出品で、該当は1件だけでした。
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
            1円から始まった出品で、店の本体価格の半額以下です。1件では相場を判断できませんが、買った金額より高く売ることは期待しにくい商品です。未開栓で余っている場合は、ほかのお酒とまとめて査定に出す方法があります。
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
            <li>酒のやまや（やまやドライブスルー）<a href={off.un} className={linkCls} rel="noopener" target="_blank">「ルーレット アンピーテッド ウイスキー 750ml」</a>・<a href={off.pe} className={linkCls} rel="noopener" target="_blank">「ルーレット ピーテッド ウイスキー 750ml」</a>（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/kurayoshi-single-malt-teika/" className={linkCls}>倉吉シングルモルトの定価</Link></li>
              <li><Link href="/articles/wild-fox-highball-teika/" className={linkCls}>ワイルドフォックス ハイボールの値段</Link></li>
              <li><Link href="/articles/legendary-scot-highball-teika/" className={linkCls}>レジェンダリースコット ハイボールの値段</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
