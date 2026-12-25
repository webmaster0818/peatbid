import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-23 新規「963 ウイスキー」の受け皿（kw-expansion queue・sister-ley/you-whisky の棚卸し・20時の回）。手書き＝週次再生成の対象外。
// 価格は福島県南酒販の公式ページ（kurasu-alpha.com/whisky.html）の記載。同ページに税込/税抜と「希望小売価格」の表示はない＝「公式ページの価格」と書く。
// AXIS・MELLOW NOTES は、公式ページからリンクされた同社のショップ「開成屋」で同じ金額が税込表示（2026-12-23 確認）。
// ⚠️ 落札は各銘柄 20件未満＝中央値なし・範囲のみ。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

const lineup: { name: string; kind: string; abv: string; price: number; note: string }[] = [
  { name: "MELLOW NOTES（メロウノーツ）", kind: "ワールドブレンデッド", abv: "46%", price: 3850, note: "バーボン樽の原酒が中心。赤ワイン樽なども使用" },
  { name: "PEAT GROVE（ピートグローヴ）", kind: "ワールドブレンデッド", abv: "46%", price: 3850, note: "複数のピーテッドモルトをブレンド" },
  { name: "AXIS（アクシス）", kind: "ワールドブレンデッド", abv: "46%", price: 5500, note: "シリーズの中心になる銘柄。バーボン樽と複数のシェリー樽の原酒を使用" },
  { name: "BONDS（ボンズ）", kind: "ブレンデッドモルト", abv: "50%", price: 9900, note: "5種類の樽の原酒をブレンド。一部に長期熟成モルトを使用" },
];

export const metadata: Metadata = {
  title: "963 ウイスキーの定価｜AXIS 5,500円・BONDS 9,900円など4種の価格とヤフオク落札額",
  description: "福島県郡山市の963ウイスキーの価格を、企画・販売元の福島県南酒販の公式ページで確認しました。MELLOW NOTESとPEAT GROVEは3,850円、AXISは5,500円、BONDSは9,900円（各700ml）です。4種の違いと、ヤフオクの落札額も載せています。",
  alternates: { canonical: "/articles/963-whisky-teika/" },
};

const faqs = [
  {
    q: "963 ウイスキーの定価はいくらですか？",
    a: "福島県南酒販の公式ページでは、700mlのMELLOW NOTESとPEAT GROVEが3,850円、AXISが5,500円、BONDSが9,900円です（2026年12月23日確認）。",
  },
  {
    q: "963の読み方と名前の由来は？",
    a: "公式の説明では、ブランド名の「963」は、ウイスキーを熟成・ブレンドする福島県郡山市の郵便番号に由来します。",
  },
  {
    q: "963 ウイスキーはどこが造っていますか？",
    a: "企画・販売は福島県南酒販株式会社、製造は笹の川酒造株式会社です。どちらも福島県郡山市の会社です。",
  },
  {
    q: "963はジャパニーズウイスキーですか？",
    a: "公式ページでは、MELLOW NOTES・PEAT GROVE・AXISを「ワールドブレンデッド ウイスキー」、BONDSを「ブレンデッド モルト ウイスキー」と表記しています。世界のウイスキー原酒を選んで熟成・ブレンドしているという説明もあり、「ジャパニーズウイスキー」の表記はありません。",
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
  { id: "teika", label: "1. 963 ウイスキーの価格" },
  { id: "about", label: "2. 4種類の違い" },
  { id: "souba", label: "3. ヤフオクでの落札額" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function Whisky963TeikaPage() {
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
            <li><span className="text-foreground">963 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">963 ウイスキーの定価｜4種類の価格・違いとヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>MELLOW NOTESとPEAT GROVEは3,850円、AXISは5,500円、BONDSは9,900円</strong>です（いずれも700ml）。</li>
              <li>価格は、企画・販売元の福島県南酒販株式会社の公式ページの記載です（{off.checked_at}確認）。</li>
              <li>350mlのハイボール缶は298円（数量限定）です。</li>
              <li>ヤフオクの落札額は、AXISとBONDSのどちらも公式ページの価格を下回っています。</li>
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

          <h2 id="teika">1. 963 ウイスキーの価格</h2>
          <p>
            963 ウイスキーは、福島県郡山市の酒類卸・福島県南酒販が企画・販売し、同じ郡山市の笹の川酒造が製造しているシリーズです。公式ページに価格が掲載されている700mlボトルは4種類です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>銘柄</th><th>種類</th><th>度数</th><th>公式ページの価格（700ml）</th></tr>
              </thead>
              <tbody>
                {lineup.map((r) => (
                  <tr key={r.name}>
                    <td><strong>{r.name}</strong></td>
                    <td>{r.kind}</td>
                    <td>{r.abv}</td>
                    <td>{yenFmt(r.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※福島県南酒販の公式ページ（{off.checked_at}確認）の記載です。同ページに税込・税抜の区別はありません。公式ページからリンクされている同社のショップ「開成屋」では、AXISの5,500円とMELLOW NOTESの3,850円が税込価格として表示されています。
          </p>
          <p>
            700mlのほかに、350mlのハイボール缶「963 BLENDED WHISKY HIGHBALL」（7%）が298円で掲載されています。数量限定の商品です。
          </p>

          <h2 id="about">2. 4種類の違い</h2>
          <ul>
            {lineup.map((r) => (
              <li key={`n-${r.name}`}><strong>{r.name}</strong>: {r.note}</li>
            ))}
          </ul>
          <p>
            4種類とも着色をせず、冷却ろ過も行っていません。現在のシリーズは2024年6月にリニューアルされたものです。ヤフオクでは「赤ラベル」と書かれた旧ボトルや21年などの長期熟成品も出品されていますが、これらの価格は現在の公式ページに載っていません。
          </p>
          <p>
            公式ページでは、4種類のうちBONDSだけが、モルト原酒のみを合わせた「ブレンデッドモルト」とされています。度数も50%で、ほかの3種類の46%より高くなっています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札額</h2>
          <p>
            ヤフオクの落札済みオークションを「963 ウイスキー」「963 AXIS」「963 BONDS」などで検索し、重複を除いた{Y.raw_n}件のタイトルを確認しました。車両部品など無関係の出品を除き、700mlボトル1本の出品だけを数えています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>銘柄</th><th>公式ページの価格</th><th>落札額の範囲</th><th>件数</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {Y.rows.map((a) => (
                  <tr key={a.label}>
                    <td><strong>{a.label}</strong></td>
                    <td>{yenFmt(a.teika as number)}</td>
                    <td>{a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`}</td>
                    <td>n={a.n}件</td>
                    <td>{a.from === a.to ? fmtDate(a.from) : `${fmtDate(a.from)}〜${fmtDate(a.to)}`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {Y.fetched_at}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。いずれも20件未満のため、中央値は出していません。BONDSには、タイトルの度数が46%と書かれた出品も含みます。PEAT GROVEは1本だけの落札がありませんでした。
          </p>
          <p>
            現行の4種類は、公式ページの価格より安く落札されています。一方、現在の公式ページに載っていない「963 21年」（58%）は{Y.limited[0].n}件の落札があり、{yenFmt(Y.limited[0].min)}〜{yenFmt(Y.limited[0].max)}でした。売る場合は、ラベルの熟成年数と度数を確認し、現行品と分けて査定を受けてください。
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
            <li>福島県南酒販株式会社 KURASU_alpha「<a href={off.home} className={linkCls} rel="noopener" target="_blank">963 WHISKY</a>」（価格・度数・ブランド名の由来・{off.checked_at}確認）</li>
            <li>福島県南酒販のショップ「開成屋」 <a href={off.shopAxis} className={linkCls} rel="noopener" target="_blank">963 AXIS</a>・<a href={off.shopMellow} className={linkCls} rel="noopener" target="_blank">963 MELLOW NOTES</a>（税込表示・企画販売元と製造元・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/tenkyo-whisky-teika/" className={linkCls}>天鏡 ウイスキーの定価</Link></li>
              <li><Link href="/articles/king-whisky-rin-teika/" className={linkCls}>キングウイスキー「凜」の定価</Link></li>
              <li><Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価と相場</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/kobe-whisky-teika/" className={linkCls}>KOBE WHISKYの値段</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}