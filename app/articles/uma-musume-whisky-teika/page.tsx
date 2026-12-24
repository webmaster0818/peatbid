import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-24 新規「ウマ娘 ウイスキー」の受け皿（kw-expansion queue・20時の回）。手書き＝週次再生成の対象外。
// 価格・本数・抽選は小学館集英社プロダクションの PR TIMES（2026/9/11）。2026-12-24 確認。
// ⚠️ 落札9件＝中央値なし・一覧のみ。信濃屋の別商品2件（10/18）は対象外。発売元が転売目的の購入をしないよう求めている旨を本文に残す。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "ウマ娘ウイスキーの定価｜ドリームジャーニー・エピファネイア各19,250円と落札例",
  description: "『ウマ娘 プリティーダービー』ラベル・ウイスキー2種の価格を公式発表で確認しました。ドリームジャーニー（グレンエルギン2009）、エピファネイア（オルトモア2013）とも19,250円（税込）です。中身と本数、抽選販売の内容、ヤフオクの落札例も掲載しています。",
  alternates: { canonical: "/articles/uma-musume-whisky-teika/" },
};

const faqs = [
  {
    q: "ウマ娘ウイスキーの定価はいくらですか？",
    a: "ドリームジャーニー・ラベル、エピファネイア・ラベルとも、700mlで19,250円（税込）です。",
  },
  {
    q: "ウマ娘ウイスキーの中身は何ですか？",
    a: "ドリームジャーニーはグレンエルギン2009（16年・51.6%）、エピファネイアはオルトモア2013（12年・52.4%）です。どちらもスコッチのシングルモルトです。",
  },
  {
    q: "ウマ娘ウイスキーは今も買えますか？",
    a: "抽選の受付は2026年10月4日に終了しました。再販売の有無は、発表には書かれていません。",
  },
  {
    q: "何本作られましたか？",
    a: "総本数は、ドリームジャーニーが300本、エピファネイアが296本です。",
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
  { id: "teika", label: "1. 2種類の価格と中身" },
  { id: "chusen", label: "2. 抽選販売の内容" },
  { id: "souba", label: "3. ヤフオクでの落札例" },
  { id: "chui", label: "4. 売買するときの注意" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function UmaMusumeWhiskyTeikaPage() {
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
            <li><span className="text-foreground">ウマ娘ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ウマ娘ウイスキーの定価｜2種類の価格・中身とヤフオクの落札例</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>ドリームジャーニー、エピファネイアとも1本19,250円（税込）</strong>です。2本そろえると38,500円になります。</li>
              <li>中身は、グレンエルギン2009（16年）とオルトモア2013（12年）です。</li>
              <li>抽選販売の受付は、2026年10月4日に終わりました。</li>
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

          <h2 id="teika">1. 2種類の価格と中身</h2>
          <p>
            『ウマ娘 プリティーダービー』ラベル・ウイスキーは、小学館集英社プロダクションのウイスキー専門サイト「WHISKY MEW」が2026年9月に発表した商品です。ウイスキー評論家の山岡秀雄氏が選んだスコッチのシングルモルトに、2人のウマ娘のラベルを付けています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ラベル</th><th>中身</th><th>熟成年数</th><th>度数</th><th>総本数</th><th>価格（税込・700ml）</th></tr>
              </thead>
              <tbody>
                <tr><td>ドリームジャーニー</td><td>グレンエルギン2009</td><td>16年</td><td>51.6%</td><td>300本</td><td>19,250円</td></tr>
                <tr><td>エピファネイア</td><td>オルトモア2013</td><td>12年</td><td>52.4%</td><td>296本</td><td>19,250円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※小学館集英社プロダクションの発表（2026年9月11日付・{off.checked_at}確認）の「販売価格」です。
          </p>
          <ul>
            <li><strong>グレンエルギン2009</strong>: 2009年6月蒸留。オロロソシェリーの樽で仕上げの熟成をしたタイプ</li>
            <li><strong>オルトモア2013</strong>: 2013年10月蒸留。ポートワインの樽を使ったタイプ</li>
          </ul>
          <p>
            価格は同じですが、グレンエルギンのほうが熟成年数は4年長くなっています。どちらの蒸溜所も、スコットランドのスペイサイド地方にあります。
          </p>

          <h2 id="chusen">2. 抽選販売の内容</h2>
          <p>販売はWHISKY MEWのサイトでの抽選でした。</p>
          <ul>
            <li><strong>受付期間</strong>: 2026年9月25日12:00〜10月4日23:59</li>
            <li><strong>抽選で販売した本数</strong>: グレンエルギン2009が248本、オルトモア2013が242本</li>
            <li><strong>申し込みの上限</strong>: 1人各2本まで</li>
          </ul>
          <p>
            総本数から抽選分を引くと、グレンエルギンは52本、オルトモアは54本になります。この分の扱いは、発表に書かれていません。
          </p>

          <h2 id="souba">3. ヤフオクでの落札例</h2>
          <p>
            ヤフオクの落札済みオークションを「ウマ娘 ウイスキー」などで検索し、この2種類に当たる{Y.raw_n}件を確認しました。同じ検索で見つかった別のウイスキー2件は除いています。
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
            2本セットと分かる5件は50,000円〜68,000円で、定価の合計38,500円を上回りました。1本ずつの落札は各1件です。ドリームジャーニーは34,000円、エピファネイアは21,000円で、定価との差に開きがあります。
          </p>
          <p>
            いずれも発売から間もない10月〜11月の取引です。件数が少ないため、現在の相場とは限りません。
          </p>

          <h2 id="chui">4. 売買するときの注意</h2>
          <p>
            発売元は、転売を目的とした購入をしないよう求めています。また、オークションなどで二次購入した商品については、品質と安全性を保証しないとしています。中古で買う場合は、未開栓か、液面が下がっていないか、箱や付属品があるかを写真で確認してください。
          </p>
          <p>
            手元の1本を手放すときは、キャラクターのラベルを評価するかどうかで査定額が変わることがあります。お酒の買取店を選ぶ際は、<Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link>も参考にしてください。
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
            <li>小学館集英社プロダクション 2026年9月11日「<a href={off.release} className={linkCls} rel="noopener" target="_blank">『ウマ娘 プリティーダービー』ラベル・ウイスキー 9月25日(金)より抽選販売受付開始！</a>」（PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/lucky-cat-whisky-teika/" className={linkCls}>マルス ラッキーキャットの定価</Link></li>
              <li><Link href="/articles/amahanyan-teika/" className={linkCls}>アマハニャンの定価</Link></li>
              <li><Link href="/articles/glen-grant-21-teika/" className={linkCls}>グレングラント21年の定価</Link></li>
              <li><Link href="/articles/komoro-origin-teika/" className={linkCls}>KOMORO ORIGINの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
