import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-23 新規「凛 ウイスキー」の受け皿（kw-expansion queue の hold・12/22 宣言の既定案A）。手書き＝週次再生成の対象外。
// 公式の表記は「凜」（宝酒造 キングウイスキー「凜」〈セレクト〉）。価格は宝酒造の商品ページと 2016/9/20 のニュースリリースのみ（2026-12-23 確認）。
// 宝酒造の表記は「参考小売価格」（税抜の当社参考価格）＝希望小売価格とは書かない。税込・100ml換算・上昇率は当サイトの計算値。
// ⚠️ 落札は各容量 1〜2件＝中央値なし・1件ずつ掲載。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;
const inTax = (v: number) => Math.round((v * 110) / 100);

type Row = { name: string; ml: number; price: number; price2016: number; src: string };
const rows: Row[] = [
  { name: "720ml（びん）", ml: 720, price: 1004, price2016: 884, src: off.p720 },
  { name: "2.7L（エコペット）", ml: 2700, price: 3069, price2016: 2505, src: off.p2700 },
  { name: "4L（エコペット）", ml: 4000, price: 4477, price2016: 3639, src: off.p4000 },
];
const per100 = (r: Row) => Math.round((r.price / r.ml) * 100);
const up = (r: Row) => (((r.price - r.price2016) / r.price2016) * 100).toFixed(1);

export const metadata: Metadata = {
  title: "凛（凜）ウイスキーの定価｜720ml 1,004円・2.7L・4Lの参考小売価格（宝酒造）",
  description: "宝酒造のキングウイスキー「凜」〈セレクト〉の参考小売価格を、公式の商品ページで確認しました。720mlは1,004円、2.7Lは3,069円、4Lは4,477円（いずれも税抜）です。2016年発売時との差、100mlあたりの価格、ヤフオクの落札例も載せています。",
  alternates: { canonical: "/articles/king-whisky-rin-teika/" },
};

const faqs = [
  {
    q: "凛 ウイスキーの定価はいくらですか？",
    a: "宝酒造の商品ページでは、キングウイスキー「凜」〈セレクト〉の参考小売価格は720mlが1,004円、2.7Lエコペットが3,069円、4Lエコペットが4,477円です（いずれも税抜・2026年12月23日確認）。税込に直すと720mlは1,104円です。",
  },
  {
    q: "凛はどこのウイスキーですか？",
    a: "宝酒造株式会社のウイスキーです。商品名は「キングウイスキー『凜』〈セレクト〉」で、公式の表記は「凛」ではなく「凜」です。",
  },
  {
    q: "度数と原材料は？",
    a: "宝酒造の商品ページでは、アルコール度数は37%、原材料はモルト、グレーン、ブレンド用アルコール（国内製造）と記載されています。",
  },
  {
    q: "「凜」と「凜〈セレクト〉」は違うものですか？",
    a: "〈セレクト〉は2016年11月22日に発売された商品です。宝酒造の発表では、それまでのキングウイスキー「凜」に使う原酒に新たに選んだ原酒を加えたもので、従来の「凜」720ml・2.7L・4Lは〈セレクト〉の発売をもって終売とされています。",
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
  { id: "teika", label: "1. 「凜」〈セレクト〉の参考小売価格" },
  { id: "about", label: "2. 「凜」〈セレクト〉について" },
  { id: "souba", label: "3. ヤフオクでの落札例" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function KingWhiskyRinTeikaPage() {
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
            <li><span className="text-foreground">キングウイスキー「凜」の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">凛（凜）ウイスキーの定価｜宝酒造 キングウイスキー「凜」〈セレクト〉の参考小売価格</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>キングウイスキー「凜」〈セレクト〉の720mlは参考小売価格1,004円（税抜）</strong>、税込換算で{yenFmt(inTax(1004))}です。</li>
              <li>2.7Lエコペットは3,069円、4Lエコペットは4,477円（いずれも税抜）です。</li>
              <li>価格は製造元の宝酒造株式会社の商品ページの記載です（{off.checked_at}確認）。</li>
              <li>2016年11月の発売時は720mlが884円、2.7Lが2,505円、4Lが3,639円（税抜）でした。</li>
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

          <h2 id="teika">1. 「凜」〈セレクト〉の参考小売価格</h2>
          <p>
            「凛 ウイスキー」として知られているのは、宝酒造のキングウイスキー「凜」〈セレクト〉です。宝酒造の商品ページには720ml・2.7L・4Lの3つの容量が掲載されており、参考小売価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>参考小売価格（税抜）</th><th>税込換算</th><th>100mlあたり（税抜）</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name}>
                    <td><a href={r.src} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{yenFmt(r.price)}</td>
                    <td>{yenFmt(inTax(r.price))}</td>
                    <td>約{per100(r)}円</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※宝酒造の商品ページの価格は、消費税抜きの同社の参考価格です。税込換算（10%）と100mlあたりの価格は当サイトの計算です。販売店によって売値は異なります（{off.checked_at}確認）。
          </p>
          <p>
            100mlあたりでは、720mlが約{per100(rows[0])}円、2.7Lが約{per100(rows[1])}円、4Lが約{per100(rows[2])}円で、容量が大きいほど割安です。
          </p>
          <h3>2016年の発売時との比較</h3>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>2016年11月の発売時</th><th>現在</th><th>差</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={`d-${r.name}`}>
                    <td>{r.name}</td>
                    <td>{yenFmt(r.price2016)}</td>
                    <td>{yenFmt(r.price)}</td>
                    <td>+{yenFmt(r.price - r.price2016)}（約{up(r)}%）</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※いずれも税抜の参考小売価格です。発売時の価格は宝酒造の2016年9月20日のニュースリリースによります。その間の改定の時期と回数は確認していません。
          </p>

          <h2 id="about">2. 「凜」〈セレクト〉について</h2>
          <p>
            「凜」〈セレクト〉は、宝酒造が2016年11月22日に全国で発売したウイスキーです。同社の発表によると、それまで販売していたキングウイスキー「凜」の原酒に、新たに選定した原酒をブレンドし、よりすっきりとした後味にしたものです。従来の「凜」720ml・2.7L・4Lは、〈セレクト〉の発売をもって終売とされています。
          </p>
          <ul>
            <li><strong>品目</strong>: ウイスキー</li>
            <li><strong>アルコール度数</strong>: 37%</li>
            <li><strong>原材料</strong>: モルト、グレーン、ブレンド用アルコール（国内製造）</li>
            <li><strong>容器</strong>: 720mlはびん、2.7Lと4LはPET</li>
          </ul>
          <p>
            原材料にブレンド用アルコールが含まれる点が、モルトとグレーンのウイスキーだけを使う銘柄との違いです。日本洋酒酒造組合が定める「ジャパニーズウイスキー」の表示の自主基準は、<Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link>のページで説明しています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札例</h2>
          <p>
            ヤフオクの落札済みオークションを「キングウイスキー 凜」「キングウイスキー 凛」などで検索し、{Y.raw_n}件のタイトルを確認しました。「凜（凛）」を含む出品は{Y.rin_n}件で、ほかの銘柄との組み合わせ3件を除いた6件は次のとおりです。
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
            ※取得日 {Y.fetched_at}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満のため、中央値は出していません。〈セレクト〉の表記は出品タイトルによります。
          </p>
          <p>
            1本ずつの落札は、720mlが930円、2.7Lが1,540円、4Lが3,100円で、いずれも参考小売価格を下回っています。落札額からは手数料と送料がかかるため、容量の大きいペットボトルは送料も含めて手取りを確認してください。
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
            <li>宝酒造株式会社 商品情報 キングウイスキー「凜」〈セレクト〉<a href={off.p720} className={linkCls} rel="noopener" target="_blank">720ml</a>・<a href={off.p2700} className={linkCls} rel="noopener" target="_blank">2.7Lエコペット</a>・<a href={off.p4000} className={linkCls} rel="noopener" target="_blank">4Lエコペット</a>（参考小売価格・度数・原材料・{off.checked_at}確認）</li>
            <li>宝酒造株式会社 ニュースリリース 2016年9月20日「<a href={off.news2016} className={linkCls} rel="noopener" target="_blank">キングウイスキー「凜(りん)」＜セレクト＞ 新発売</a>」（発売日・発売時の参考小売価格・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/akashi-whisky/" className={linkCls}>あかし ウイスキー</Link></li>
              <li><Link href="/articles/okinawa-island-blue-teika/" className={linkCls}>沖縄 ISLAND BLUEの価格</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
