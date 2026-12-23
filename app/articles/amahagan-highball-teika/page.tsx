import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-23 新規「アマハガン ハイボール」の受け皿（kw-expansion queue・20時の回）。手書き＝週次再生成の対象外。ボトルは /articles/amahagan-world-malt/ が主役。
// 価格・度数・発売月は長浜浪漫ビールの商品一覧（参考小売価格・税抜）と同社の PR TIMES（希望小売価格）。2026-12-23 確認。
// 神の雫・俺のアマハガンの2種は商品一覧に載っていない＝PR TIMES のみ。
// ⚠️ 缶の落札は4件だけ＝中央値なし・一覧のみ。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

const cans: { name: string; rel: string; abv: string; price: number; place: string; src: string }[] = [
  { name: "ピーテッド原酒ブレンド", rel: "2026年11月24日", abv: "8%", price: 308, place: "コンビニ先行・12月8日から全国（数量限定）", src: off.peated },
  { name: "俺のアマハガン", rel: "2026年7月21日", abv: "8%", price: 298, place: "ファミリーマート限定（数量限定）", src: off.ore },
  { name: "シェリー樽原酒ブレンド", rel: "2026年6月2日", abv: "8%", price: 298, place: "コンビニ先行・6月23日から全国（数量限定）", src: off.sherry },
  { name: "エディション神の雫", rel: "2026年4月28日", abv: "8%", price: 328, place: "ファミリーマート限定（数量限定）", src: off.kami },
  { name: "アマハガン ウイスキーハイボール 缶", rel: "2025年4月", abv: "7%", price: 298, place: "—", src: off.list },
];
// 税込は各リリースの表記を優先（ピーテッドは公式が339円）。表記の無い2種だけ計算
const officialInTax: Record<number, number> = { 308: 339, 298: 327, 328: 360 };
const inTax = (v: number) => officialInTax[v] ?? Math.floor((v * 110) / 100);

export const metadata: Metadata = {
  title: "アマハガン ハイボール缶の定価｜全5種の希望小売価格・発売日・違い",
  description: "長濱蒸溜所のアマハガン ハイボール缶（350ml）の価格を、製造元の発表でまとめました。最新のピーテッド原酒ブレンドは308円（税込339円）、シェリー樽原酒ブレンドと2025年4月の初代は298円です。5種の発売日・度数・原材料の違いも比較できます。",
  alternates: { canonical: "/articles/amahagan-highball-teika/" },
};

const faqs = [
  {
    q: "アマハガン ハイボールの値段はいくらですか？",
    a: "350mlの希望小売価格は、最新のピーテッド原酒ブレンドが308円（税込339円）、シェリー樽原酒ブレンドが298円（税抜）です。店頭価格は販売店によって異なります。",
  },
  {
    q: "アマハガン ハイボールはどこで買えますか？",
    a: "ピーテッド原酒ブレンドは、2026年11月24日にコンビニエンスストアで先行発売され、12月8日から数量限定で全国発売されています。コンビニには取り扱いのない店舗もあります。",
  },
  {
    q: "アルコール度数は何%ですか？",
    a: "2025年4月発売の初代は7%、2026年に発売された4種類は8%です。",
  },
  {
    q: "アマハガン ハイボールは何種類ありますか？",
    a: "製造元の商品一覧と発表で確認できるのは5種類です（2026年12月23日時点）。初代、エディション神の雫、シェリー樽原酒ブレンド、俺のアマハガン、ピーテッド原酒ブレンドの順に発売されました。",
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
  { id: "teika", label: "1. 5種類の価格と発売日" },
  { id: "about", label: "2. 中身の違い" },
  { id: "souba", label: "3. ヤフオクでの落札例" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function AmahaganHighballTeikaPage() {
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
            <li><span className="text-foreground">アマハガン ハイボール缶の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">アマハガン ハイボール缶の定価｜5種類の希望小売価格と中身の違い</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>最新の「ピーテッド原酒ブレンド」は希望小売価格308円（税抜）、税込339円</strong>です（350ml・8%）。</li>
              <li>2026年6月の「シェリー樽原酒ブレンド」と、2025年4月の初代は298円（税抜）です。</li>
              <li>5種類の中で最も高いのは「エディション神の雫」の328円（税込360円）です。</li>
              <li>価格は、製造元の長浜浪漫ビール株式会社（長濱蒸溜所）の発表によります（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 5種類の価格と発売日</h2>
          <p>
            アマハガンのハイボール缶は、滋賀県長浜市の長濱蒸溜所を運営する長浜浪漫ビールが販売しています。これまでに発売された350ml缶を、新しい順に並べました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>発売</th><th>度数</th><th>希望小売価格（税抜）</th><th>税込</th><th>販売先</th></tr>
              </thead>
              <tbody>
                {cans.map((r) => (
                  <tr key={r.name}>
                    <td><a href={r.src} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{r.rel}</td>
                    <td>{r.abv}</td>
                    <td>{yenFmt(r.price)}</td>
                    <td>{yenFmt(inTax(r.price))}</td>
                    <td>{r.place}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※各商品のプレスリリースと、同社の商品一覧（{off.checked_at}確認）によります。商品一覧では「参考小売価格」と表記されています。シェリー樽原酒ブレンドと初代の税込価格は、当サイトの計算（10%・1円未満切り捨て）です。初代の販売先は、商品一覧に記載がありません。
          </p>
          <p>
            希望小売価格の幅は、税抜298円から328円までの30円です。ピーテッド原酒ブレンドは、約5か月前に出たシェリー樽原酒ブレンドより10円高く設定されています。
          </p>

          <h2 id="about">2. 中身の違い</h2>
          <ul>
            <li><strong>ピーテッド原酒ブレンド</strong>: 複数の海外原酒に、長濱蒸溜所で蒸留した2種類のピーテッドモルト原酒をブレンド</li>
            <li><strong>俺のアマハガン</strong>: 飲食店を運営する「俺の株式会社」との共同企画。赤ワイン樽で熟成した原酒を軸に、スモーキーな原酒をごく少量使用</li>
            <li><strong>シェリー樽原酒ブレンド</strong>: 海外原酒に、長濱蒸溜所のシェリー樽熟成のモルト原酒をブレンド</li>
            <li><strong>エディション神の雫</strong>: 漫画『神の雫』に登場するシャトー・モンペラの樽で後熟した原酒を使用</li>
          </ul>
          <p>
            原材料にも違いがあります。2026年発売の4種類のうち、「俺のアマハガン」はモルト、グレーン、炭酸だけです。ほかの3種類には、国内製造のスピリッツも使われています。ウイスキーと炭酸だけの缶を選びたい場合は、缶の原材料名を確認してください。
          </p>
          <p>
            瓶のアマハガンの価格と種類は、<Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価と相場</Link>にまとめています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札例</h2>
          <p>
            ヤフオクの落札済みオークションを「アマハガン ウイスキーハイボール」「AMAHAGAN ハイボール」「長濱蒸溜所 ハイボール」などで検索し、{Y.raw_n}件のタイトルを確認しました。アマハガンのハイボール缶を含む落札は次の4件です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>出品の内容</th><th>落札額</th><th>終了日</th></tr>
              </thead>
              <tbody>
                {Y.sold.map((s) => (
                  <tr key={s.label}>
                    <td>{s.label}</td>
                    <td>{yenFmt(s.price)}</td>
                    <td>{fmtDate(s.end)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {Y.fetched_at}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が少ないため、中央値は出していません。8本セットは陸・翠・白州など他社の缶を含みます。
          </p>
          <p>
            缶の取引は少なく、賞味期間も540日と決まっています。値上がりを見込んで保管する商品には向きません。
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
            <li>長浜浪漫ビール株式会社「<a href={off.list} className={linkCls} rel="noopener" target="_blank">アマハガン」商品一覧</a>（発売月・度数・参考小売価格・{off.checked_at}確認）</li>
            <li>長浜浪漫ビール株式会社 プレスリリース <a href={off.peated} className={linkCls} rel="noopener" target="_blank">ピーテッド原酒ブレンド 缶</a>（2026年11月10日）・<a href={off.ore} className={linkCls} rel="noopener" target="_blank">俺のアマハガン ウイスキーハイボール 缶</a>・<a href={off.sherry} className={linkCls} rel="noopener" target="_blank">シェリー樽原酒ブレンド 缶</a>（2026年5月19日）・<a href={off.kami} className={linkCls} rel="noopener" target="_blank">エディション神の雫 缶</a>（2026年4月23日）（いずれも{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価と相場</Link></li>
              <li><Link href="/articles/kanosuke-highball-teika/" className={linkCls}>嘉之助 ハイボールの定価</Link></li>
              <li><Link href="/articles/wild-turkey-highball-can/" className={linkCls}>ワイルドターキー ハイボール缶の定価</Link></li>
              <li><Link href="/articles/nagahama-fifth-batch-teika/" className={linkCls}>長濱 ザ・フィフス バッチの定価</Link></li>
              <li><Link href="/articles/laddie-highball-teika/" className={linkCls}>ザ・ラディ・ハイボールの価格</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}