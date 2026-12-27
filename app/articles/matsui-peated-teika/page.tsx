import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-27 新規（kw-expansion queue・深夜02時の回）。手書き＝週次再生成の対象外。
// 価格は松井酒造の公式商品ページ（希望小売価格・税抜/税込の両記載）。落札はピーテッド単品2件・サクラ1件・ミズナラ4件＝中央値なし（12/27 朝に検索語を増やし、ミズナラの2件を追加）。「サクラカスク 5年」6,000円は別仕様の可能性があり本文だけに記載。2本セット・3点・まとめ売り・「倉吉」銘柄は除外。12/10 の出品は題名が48%（公式の現行は43%）。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "松井 ピーテッドの定価は4,950円｜サクラ・ミズナラとの違いと落札額",
  description: "シングルモルト「松井 ピーテッド」の希望小売価格は700mlで4,950円（税込）です。200ml・50mlの価格、同じ価格のサクラカスク・ミズナラカスクとの違い、43%と48%の表記、ヤフオクでの落札額をまとめました。",
  alternates: { canonical: "/articles/matsui-peated-teika/" },
};

const faqs = [
  {
    q: "松井 ピーテッドの定価はいくらですか？",
    a: "700mlの希望小売価格は4,500円（税込4,950円）です。200mlは税込1,496円、50mlは税込660円です。",
  },
  {
    q: "松井 ピーテッドとサクラカスク、ミズナラカスクの値段は違いますか？",
    a: "700mlの希望小売価格は、3種類とも税込4,950円です。違いは香りで、ピーテッドは煙の香り、ほかの2つは熟成に使う樽の木の香りが特徴です。",
  },
  {
    q: "松井 ピーテッドの度数は何%ですか？",
    a: "公式サイトでは43%です。中古の出品には48%と書かれたものもあるため、ラベルで確認してください。",
  },
  {
    q: "松井と倉吉は同じウイスキーですか？",
    a: "どちらも松井酒造の商品ですが、別の銘柄です。シングルモルト700mlの希望小売価格は、どちらも税込4,950円です。",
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
  { id: "teika", label: "1. 容量別の希望小売価格" },
  { id: "chigai", label: "2. サクラカスク・ミズナラカスクとの違い" },
  { id: "dosu", label: "3. 43%と48%の表記" },
  { id: "souba", label: "4. ヤフオクでの落札額" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function MatsuiPeatedTeikaPage() {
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
            <li><span className="text-foreground">松井 ピーテッドの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">松井 ピーテッドの定価｜サクラカスク・ミズナラカスクとの違いと落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>希望小売価格は700mlで4,950円（税込）</strong>です。200mlは1,496円、50mlは660円です。</li>
              <li>サクラカスク、ミズナラカスクも同じ価格です（{off.checked_at}確認）。</li>
              <li>ヤフオクでは、ピーテッドの700ml 1本が2件とも3,000円で落札されていました。</li>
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

          <h2 id="teika">1. 容量別の希望小売価格</h2>
          <p>
            「松井 ピーテッド」は、鳥取県の松井酒造がつくるシングルモルトウイスキーです。3つの容量があり、公式サイトに希望小売価格が載っています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>税抜</th><th>税込</th><th>100mlあたり</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>700ml</strong></td><td>4,500円</td><td><strong>4,950円</strong></td><td>約707円</td></tr>
                <tr><td>200ml</td><td>1,360円</td><td>1,496円</td><td>748円</td></tr>
                <tr><td>50ml</td><td>600円</td><td>660円</td><td>1,320円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※松井酒造の公式サイト（{off.checked_at}確認）によります。100mlあたりは、税込価格をもとにした当サイトの計算です。
          </p>
          <p>
            200mlと700mlでは、100mlあたりの差が約41円しかありません。煙の香りが好みに合うか分からない場合は、1,496円の200mlから試しても割高になりにくい設定です。
          </p>

          <h2 id="chigai">2. サクラカスク・ミズナラカスクとの違い</h2>
          <p>
            「松井」のシングルモルトには、ピーテッドのほかにサクラカスクとミズナラカスクがあります。3種類とも700mlは4,950円、度数は43%です。価格では選べないため、香りの違いで決めます。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>特徴（公式サイトの説明より）</th><th>向いている人</th></tr>
              </thead>
              <tbody>
                <tr><td>ピーテッド</td><td>ピート麦芽を使用。フルーティな甘さと、スモーキーなピート香</td><td>煙の香りがあるウイスキーを飲みたい</td></tr>
                <tr><td>サクラカスク</td><td>サクラ材の樽で熟成。ほのかに甘い桜の香り</td><td>甘い香りを楽しみたい</td></tr>
                <tr><td>ミズナラカスク</td><td>ミズナラ材の樽で熟成。ほのかに甘く、爽やかな熟成香</td><td>国産の木材で熟成した香りを試したい</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※「向いている人」は、公式サイトの説明をもとに当サイトがまとめました。
          </p>
          <p>
            ピートは、麦芽を乾かすときに燃やす泥炭のことです。この煙が、焚き火や薬品にたとえられる香りのもとになります。松井酒造には「倉吉」というシングルモルトもありますが、別の商品です。違いは<Link href="/articles/kurayoshi-single-malt-teika/" className={linkCls}>倉吉シングルモルトの定価</Link>で説明しています。
          </p>

          <h2 id="dosu">3. 43%と48%の表記</h2>
          <p>
            公式サイトにあるピーテッドの度数は43%です。一方、ヤフオクの出品には、題名に「48%」と書かれたものがありました。ミズナラカスクの出品にも、48%と書かれた例があります。
          </p>
          <p>
            公式サイトには、48%の商品の説明はありません。手元のボトルを調べるときや、中古で買うときは、ラベルの度数を確かめてください。売る場合も、度数が見える写真を付けると、別の商品と間違われにくくなります。
          </p>

          <h2 id="souba">4. ヤフオクでの落札額</h2>
          <p>
            2026年7月から12月に終わった、「松井」のシングルモルト700mlの1本ずつの出品です。複数本のセットは除きました。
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
            7件のうち6件は希望小売価格の4,950円を下回り、残る1件は同じ4,950円でした。ピーテッドの3,000円は、定価の約6割です。現在も販売されている商品なので、未開栓でも、定価を超える値は期待しにくいと考えられます。
          </p>
          <p>
            このほか、題名に「松井 サクラカスク 5年」と書かれた出品が、12月8日に6,000円で落札されています。公式サイトのサクラカスクには「5年」の表記がなく、別の商品の可能性があるため、表には入れていません。
          </p>
          <p>
            売却を考える場合は、送料や手数料を引いた金額で比べます。ほかの国産ウイスキーもあるなら、まとめて査定に出すほうが手間を減らせます。相場の一覧は<Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link>にあります。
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
            <li>松井酒造 <a href={off.pe} className={linkCls} rel="noopener" target="_blank">「松井 ピーテッド」</a>・<a href={off.sa} className={linkCls} rel="noopener" target="_blank">「松井 サクラカスク」</a>・<a href={off.mi} className={linkCls} rel="noopener" target="_blank">「松井 ミズナラカスク」</a>（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/kurayoshi-single-malt-teika/" className={linkCls}>倉吉シングルモルトの定価</Link></li>
              <li><Link href="/articles/sanin-whisky-teika/" className={linkCls}>マツイウイスキー 山陰の値段</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
