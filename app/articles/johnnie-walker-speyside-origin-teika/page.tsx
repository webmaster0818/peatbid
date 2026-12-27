import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-27 新規（kw-expansion queue・深夜04時の回）。手書き＝週次再生成の対象外。
// 価格は2019/7/2 のジョニーウォーカー公式リリース（共同通信PRワイヤー）＝1L・5,000円・世界の一部の旅行者向け店舗。700ml の国内の希望小売価格は公式で確認できず＝書かない。アイラ オリジンはキリンの2021/10/14 リリース（オープン価格）。落札は単品700ml 15件・1L 3件＝中央値なし。2本以上のセット・4本/6本・シェリーエディションとの組は除外。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "ジョニーウォーカー スペイサイドオリジンの値段｜1Lは5,000円",
  description: "「ジョニーウォーカー ブラックラベル スペイサイド・オリジン」は、2019年に1リットル5,000円の希望小売価格で発売されました。700mlの定価が分からない理由、ほかの産地との違い、ヤフオクの落札額18件をまとめました。",
  alternates: { canonical: "/articles/johnnie-walker-speyside-origin-teika/" },
};

const faqs = [
  {
    q: "ジョニーウォーカー スペイサイドオリジンの定価はいくらですか？",
    a: "2019年の発売時、1リットルの希望小売価格は5,000円でした。700mlの国内での希望小売価格は、公式の資料では確認できませんでした。",
  },
  {
    q: "スペイサイドオリジンとアイラオリジンの違いは何ですか？",
    a: "使っている原酒の産地です。スペイサイドは軽くてフルーティー、アイラはスモーキーな余韻が特徴とされています。",
  },
  {
    q: "スペイサイドオリジンはどの蒸溜所の原酒を使っていますか？",
    a: "公式のリリースでは、カーデュとグレンダランの2つの蒸溜所が挙げられています。",
  },
  {
    q: "スペイサイドオリジンはヤフオクでいくらで落札されていますか？",
    a: "2026年7月から12月の落札では、700mlが2,999〜6,600円、1リットルが6,325〜8,250円でした。",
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
  { id: "teika", label: "1. 発売時の価格" },
  { id: "chigai", label: "2. オリジンシリーズ4種類の違い" },
  { id: "souba", label: "3. ヤフオクでの落札額" },
  { id: "uru", label: "4. 売る前に確認すること" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function JohnnieWalkerSpeysideOriginTeikaPage() {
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
            <li><span className="text-foreground">スペイサイドオリジンの値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ジョニーウォーカー スペイサイドオリジンの値段｜発売時の価格と落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>2019年の発売時、<strong>1リットルの希望小売価格は5,000円</strong>でした。旅行者向けの店で売られた商品です。</li>
              <li>700mlの国内での希望小売価格は、公式の資料では確認できませんでした（{off.checked_at}確認）。</li>
              <li>ヤフオクの落札額は、700mlが2,999〜6,600円（15件）、1リットルが6,325〜8,250円（3件）でした。</li>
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

          <h2 id="teika">1. 発売時の価格</h2>
          <p>
            スペイサイド・オリジンは、「ジョニーウォーカー ブラックラベル オリジンシリーズ」の1つです。2019年7月、世界各地の旅行者向けの店で限定発売されました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>希望小売価格</th><th>確認できた資料</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1,000ml</strong></td><td><strong>5,000円</strong></td><td>2019年7月のジョニーウォーカーのプレスリリース</td></tr>
                <tr><td>700ml</td><td>確認できず</td><td>国内向けの価格を示す公式資料が見つからない</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※{off.checked_at}に確認しました。5,000円はシリーズ共通の価格で、税込か税別かの記載はありません。
          </p>
          <p>
            中古や並行輸入の店で見かける700mlの値段は、その店が決めた販売価格です。1リットルの5,000円を700mlに換算すると3,500円ですが、容量が違えば価格の付け方も変わるため、700mlの定価としては使えません。
          </p>

          <h2 id="chigai">2. オリジンシリーズ4種類の違い</h2>
          <p>
            シリーズの4種類は、スコットランドの産地ごとに分かれています。それぞれ、その産地のウイスキーだけでつくられています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>種類</th><th>産地</th><th>公式リリースが挙げる特徴</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>スペイサイド・オリジン</strong></td><td>スペイサイド</td><td>軽くてフルーティー。青りんごや果樹園の果物の風味</td></tr>
                <tr><td>ハイランド・オリジン</td><td>ハイランド</td><td>豊かな味わい</td></tr>
                <tr><td>ローランド・オリジン</td><td>ローランド</td><td>甘い風味</td></tr>
                <tr><td>アイラ・オリジン</td><td>アイラ島</td><td>スモーキーな余韻</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            スペイサイド・オリジンについて、公式のリリースはカーデュとグレンダランの2つの蒸溜所を挙げています。通常のブラックラベルが複数の産地の原酒を混ぜるのに対し、1つの産地の個性を楽しむ商品といえます。
          </p>
          <p>
            アイラ・オリジンは、2021年11月にキリンビールが700mlを国内で数量限定発売しました。このときの価格は「オープン価格」です。希望小売価格がないため、アイラの定価からスペイサイドの700mlの価格を推測することもできません。
          </p>

          <h2 id="souba">3. ヤフオクでの落札額</h2>
          <p>
            2026年7月から12月に終わった、スペイサイド・オリジンの1本ずつの出品です。ほかの種類との2本セットや、まとめ売りは除きました。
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
            700mlは15件のうち10件が4,000円台です。箱があると書かれた3件は2,999円、4,910円、6,600円に分かれ、箱の有無だけでは決まりませんでした。1リットルは3件とも、発売時の5,000円を上回っています。
          </p>
          <p>
            アイラ・オリジンとの2本セットは、9月9日に15,000円、12月17日に16,000円で落札されました。別の2本セットには8,600円の例もあり、差が大きいため、セットなら必ず高く売れるとはいえません。
          </p>

          <h2 id="uru">4. 売る前に確認すること</h2>
          <p>
            最初に、容量を見てください。700mlと1リットルでは、落札額に2,000円前後の差があります。題名や写真で容量が分からないと、700mlとして扱われるおそれがあります。
          </p>
          <ul className="list-disc list-inside text-sm space-y-1">
            <li>容量：700mlか1,000mlか</li>
            <li>種類：SPEYSIDE・HIGHLANDS・LOWLANDS・ISLAY のどれか</li>
            <li>状態：未開栓か、箱があるか、液面が下がっていないか</li>
          </ul>
          <p>
            1本だけでは、送料や手数料を引くと手元に残る額が小さくなります。ほかのジョニーウォーカーもあるなら、まとめて査定に出すと手間を減らせます。種類ごとの金額は<Link href="/articles/johnnie-walker-kaitori/" className={linkCls}>ジョニーウォーカーの買取</Link>で確認できます。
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
            <li>ジョニーウォーカー プレスリリース <a href={off.pr} className={linkCls} rel="noopener" target="_blank">「ジョニーウォーカー・ブラックラベル・オリジンシリーズ」</a>（2019年7月・共同通信PRワイヤー掲載・{off.checked_at}確認）</li>
            <li>キリンビール ニュースリリース <a href={off.ki} className={linkCls} rel="noopener" target="_blank">「ジョニーウォーカー ブラックラベル 12年 アイラ オリジン」</a>（2021年10月14日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/johnnie-walker-kaitori/" className={linkCls}>ジョニーウォーカーの買取</Link></li>
              <li><Link href="/articles/old-parr-teika/" className={linkCls}>オールドパーの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
