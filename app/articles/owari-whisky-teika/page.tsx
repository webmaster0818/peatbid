import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-26 新規（kw-expansion queue・深夜02時の回）。手書き＝週次再生成の対象外。
// 価格は東海酒造の公式サイト（税抜の希望価格）＝税込は10%で当サイト計算と明記。落札はロイヤルモルト2件のみ＝中央値なし。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "尾張ウイスキーの値段｜6種類の希望価格と買える場所【愛知県限定】",
  description: "愛知県内だけで販売される「尾張ウイスキー」の希望価格を、6種類まとめて比べました。スタンダードは税抜1,800円、最上位のロイヤルモルトは税抜5,000円です。種類ごとの違いと、ヤフオクで落札された金額も掲載しています。",
  alternates: { canonical: "/articles/owari-whisky-teika/" },
};

const faqs = [
  {
    q: "尾張ウイスキーはどこで買えますか？",
    a: "愛知県内の酒販店などで販売されています。公式サイトに取り扱い店舗の一覧があります。",
  },
  {
    q: "尾張ウイスキーの定価はいくらですか？",
    a: "公式サイトの希望価格は、スタンダードが税抜1,800円、ロイヤルモルトが税抜5,000円です。",
  },
  {
    q: "尾張ウイスキーはジャパニーズウイスキーですか？",
    a: "公式サイトの今回確認したページには、原酒の産地の記載がありません。産地を重視する場合は、ラベルか東海酒造への問い合わせで確認してください。",
  },
  {
    q: "受賞歴はありますか？",
    a: "ロイヤルモルトは、IWSC2026 と ISC2026 でシルバーを受賞したと、公式の商品ページに書かれています。",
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
  { id: "teika", label: "1. 6種類の希望価格" },
  { id: "chigai", label: "2. 種類の選び方と買える場所" },
  { id: "souba", label: "3. ヤフオクでの落札額" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function OwariWhiskyTeikaPage() {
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
            <li><span className="text-foreground">尾張ウイスキーの値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">尾張ウイスキーの値段｜6種類の希望価格・違いと買える場所</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>スタンダードは税抜1,800円（税込1,980円）</strong>です。東海酒造の公式サイトの希望価格です。</li>
              <li>全6種類で、最上位のロイヤルモルトは税抜5,000円（税込5,500円）です。</li>
              <li>販売は愛知県内に限られます（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 6種類の希望価格</h2>
          <p>
            尾張は、名古屋市の東海酒造が2025年3月10日に発売したウイスキーです。同社は2024年7月に設立されました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>種類</th><th>税抜</th><th>税込</th><th>度数</th><th>原料</th></tr>
              </thead>
              <tbody>
                <tr><td>スタンダード</td><td>1,800円</td><td>1,980円</td><td>40%</td><td>グレーン・モルト</td></tr>
                <tr><td>シェリーカスク</td><td>2,500円</td><td>2,750円</td><td>40%</td><td>グレーン・モルト</td></tr>
                <tr><td>ミズナラカスク</td><td>3,000円</td><td>3,300円</td><td>43%</td><td>グレーン・モルト</td></tr>
                <tr><td>エクスバーボン</td><td>4,000円</td><td>4,400円</td><td>43%</td><td>グレーン・モルト</td></tr>
                <tr><td>ハイクラスモルト</td><td>4,500円</td><td>4,950円</td><td>43%</td><td>モルト</td></tr>
                <tr><td>ロイヤルモルト</td><td>5,000円</td><td>5,500円</td><td>43%</td><td>モルト</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※容量はすべて700mlです。税抜価格は東海酒造の公式サイト（{off.checked_at}確認）、税込価格は消費税10%として当サイトが計算しました。店頭の価格は店によって異なります。
          </p>

          <h2 id="chigai">2. 種類の選び方と買える場所</h2>
          <p>
            上の4種類は、モルトとグレーンを混ぜたブレンデッドウイスキーです。シェリーカスクとミズナラカスクは、それぞれの樽で仕上げています。ハイクラスモルトとロイヤルモルトは、モルトだけを使っています。
          </p>
          <p>
            スモーキーな味が好みなら、ピートの効いた原酒を使うロイヤルモルトが候補です。土産に気軽な1本を選ぶなら、ハイボール向きと紹介されているスタンダードが手ごろです。
          </p>
          <p>
            販売店は、公式サイトの<a href={off.shop} className={linkCls} rel="noopener" target="_blank">取り扱い店舗一覧</a>で確認できます。名古屋駅の周辺にある店も載っています。在庫は店ごとに違うため、来店の前に問い合わせると確実です。
          </p>

          <h2 id="souba">3. ヤフオクでの落札額</h2>
          <p>
            「尾張 ウイスキー」で検索し、2026年7月から12月に終わった出品を確認しました。尾張の商品は2件だけです。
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
            どちらもロイヤルモルトで、希望価格の税込5,500円の4割以下で落札されています。2件だけで相場は判断できませんが、県内限定という理由だけで高く売れるとは考えにくい結果です。未開栓で手元にある場合は、ほかの酒とまとめて査定に出すほうが、送料や手間の負担を抑えられます。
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
            <li>東海酒造 <a href={off.std} className={linkCls} rel="noopener" target="_blank">「尾張 スタンダード」</a>・<a href={off.royal} className={linkCls} rel="noopener" target="_blank">「尾張 ロイヤルモルト」</a>・<a href={off.shop} className={linkCls} rel="noopener" target="_blank">「取り扱い店舗一覧」</a>（{off.checked_at}確認）</li>
            <li><a href={off.news} className={linkCls} rel="noopener" target="_blank">東海酒造「愛知県限定ウイスキー」6種類の案内</a>（2025年9月30日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/kamiji-whisky-teika/" className={linkCls}>神路 ウイスキーの値段</Link></li>
              <li><Link href="/articles/komoro-origin-teika/" className={linkCls}>KOMORO ORIGINの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
