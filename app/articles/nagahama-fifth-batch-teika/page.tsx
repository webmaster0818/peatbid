import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-13 新規「長濱 フィフス」定価の受け皿（kw-expansion whisky-lab・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は長濱蒸溜所（長浜浪漫ビール）公式のみ（2026-12-13 確認）:
//   ・ニュース 2024/12/24（20241224_id1780）＝シングルモルト長濱 ザ・フィフス バッチ 500ml・50%・3,000本・希望小売価格 10,000円＋税・2025/1/21 発売
//     自社蒸溜原酒のみのシングルモルト第5弾（前作＝2024/4 の THE Mont-Pérat BATCH）。2020 蒸溜のノンピート原酒→アイラクォーター樽・KOVAL樽 約2年8か月→2023/8 からスペイン産オロロソシェリーホグスヘッドで約1年後熟
//   ・商品一覧 /item/singlemalt/（Relese 2025年1月・参考小売価格〔税抜〕10,000円・販売国 日本/海外）
//   税込は当サイトの計算（消費税10%）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。Mont-Pérat・SIXTH 等との複数本出品は除外。

type Agg = {
  label: string;
  query: string;
  fetched_at: string;
  end_date_from: string | null;
  end_date_to: string | null;
  raw_n: number;
  title_filtered_n: number;
  filtered_n: number;
  median: number | null;
  q1: number | null;
  q3: number | null;
  min: number | null;
  max: number | null;
  insufficient: boolean;
};

const Y = data.yahoo as unknown as Record<string, Agg>;
const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const ok = (a: Agg | undefined): boolean => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const y = Y["fifth"];
const fetchedAt = y?.fetched_at ?? "2026-12-13";
const P_EX = 10000; // 希望小売価格（税抜）
const P_IN = 11000; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "長濱 ザ・フィフス バッチの定価｜希望小売価格10,000円＋税（500ml・3,000本）とヤフオクの落札額",
  description: "シングルモルト長濱 ザ・フィフス バッチ（THE FIFTH BATCH・500ml・50%・3,000本）の定価は、長濱蒸溜所の発表で希望小売価格10,000円＋税、2025年1月21日発売です。自社蒸溜原酒だけの第5弾としての位置づけ、熟成の経緯、ヤフオクの落札額をまとめています。",
  alternates: { canonical: "/articles/nagahama-fifth-batch-teika/" },
};

const faqs = [
  {
    q: "長濱 ザ・フィフス バッチの定価はいくらですか？",
    a: `長濱蒸溜所の発表では、シングルモルト長濱 ザ・フィフス バッチ（500ml・50%）の希望小売価格は${yenFmt(P_EX)}＋税です。税込に直すと${yenFmt(P_IN)}です（当サイトの計算）。`,
  },
  {
    q: "いつ、何本発売されましたか？",
    a: "2025年1月21日に発売され、ボトリング本数は3,000本です。公式の商品一覧では、販売国は日本と海外とされています。",
  },
  {
    q: "「フィフス」とは何の5番目ですか？",
    a: "長濱蒸溜所が自社で蒸溜した原酒だけをヴァッティングしたシングルモルトの第5弾という意味です。前作は2024年4月に発売された「THE Mont-Pérat BATCH」です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトが ${fetchedAt} に確認したザ・フィフス バッチ1本での落札は${y?.filtered_n ?? 0}件で、金額は${range(y)}でした。20件に届かないため中央値は出していません。`,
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
  { id: "teika", label: "1. 長濱 ザ・フィフス バッチの定価と商品情報" },
  { id: "cask", label: "2. 熟成の経緯と味わい" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function NagahamaFifthBatchTeikaPage() {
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
            <li><span className="text-foreground">長濱 ザ・フィフス バッチの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">長濱 ザ・フィフス バッチの定価｜希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>シングルモルト長濱 ザ・フィフス バッチの希望小売価格は<strong>500ml {yenFmt(P_EX)}＋税</strong>（税込{yenFmt(P_IN)}・当サイト計算）です。</li>
              <li>度数は50%、ボトリング本数は3,000本で、2025年1月21日に発売されました。</li>
              <li>長濱蒸溜所の自社蒸溜原酒だけを使ったシングルモルトの第5弾です。</li>
              {y && <li>ヤフオクで確認できた1本での落札は{y.filtered_n}件で、金額は{range(y)}でした（20件未満のため中央値は出していません）。</li>}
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

          <h2 id="teika">1. 長濱 ザ・フィフス バッチの定価と商品情報</h2>
          <p>
            長濱蒸溜所は、1996年開業の長濱浪漫ビールの20周年記念事業として、2016年に同じ施設内で稼働したクラフト蒸溜所です。
            「ザ・フィフス バッチ（THE FIFTH BATCH）」は、この蒸溜所で造った原酒だけをヴァッティングしたシングルモルトの5作目にあたります。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>シングルモルト長濱 ザ・フィフス バッチ</td></tr>
                <tr><th>容量・度数</th><td>500ml・50%</td></tr>
                <tr><th>ボトリング本数</th><td>3,000本</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}＋税（税込{yenFmt(P_IN)}・当サイト計算）</td></tr>
                <tr><th>発売日</th><td>2025年1月21日（火）</td></tr>
                <tr><th>原材料</th><td>モルト</td></tr>
                <tr><th>製造</th><td>長濱蒸溜所（長浜浪漫ビール株式会社）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※長濱蒸溜所のニュース（2024年12月24日）の商品詳細より（{off.checked_at}確認）。公式の商品一覧でも参考小売価格（税抜）は10,000円、発売は2025年1月と記載されています。
          </p>

          <h2 id="cask">2. 熟成の経緯と味わい</h2>
          <p>
            発表によると、2020年に蒸溜したノンピート原酒をアイラクォーター樽とKOVAL樽に詰めて約2年8か月熟成し、2023年8月からスペイン産のオロロソシェリーホグスヘッド樽で約1年間の後熟を行っています。
            それぞれの原酒の熟成を見極めてからヴァッティングしたと説明されています。
          </p>
          <p>
            テイスティングコメントでは、色は深みのあるアンバー、香りはオレンジや白桃の果実味に、杏子飴やカステラ、メープルシロップをかけたホットケーキを思わせる甘さが続くとされています。
            味わいはなめらかで、ナツメグやクローブのようなアクセントの後、オロロソ樽由来のドライなタンニンが余韻に残ると紹介されています。
          </p>
          <p>
            同じ蒸溜所が2025年4月に出したカスクストレングスの限定品は<Link href="/articles/nagahama-rum-cask-teika/" className={linkCls}>長濱 ラムカスクの定価</Link>で、ワールドモルトのアマハガンは<Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価</Link>で扱っています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「長濱 フィフス」「長濱 FIFTH」「長濱 ザ・フィフス」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            THE Mont-Pérat BATCH や THE SIXTH BATCH との2〜3本セットの出品を除くと、ザ・フィフス バッチ1本（500ml・50%）の落札は{y?.title_filtered_n ?? 0}件でした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>長濱 ザ・フィフス バッチ</strong>（500ml・50%）</td>
                    <td>{ok(y) ? yenFmt(y.median as number) : "データ不足（n<20）"}</td>
                    <td>n={y.filtered_n}件</td>
                    <td>{range(y)}</td>
                    <td>{fmtDate(y.end_date_from)}〜{fmtDate(y.end_date_to)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満のため中央値は出していません。
          </p>
          <p>
            落札額は1万1千円前後から1万4千円前後に多く、税込の希望小売価格（{yenFmt(P_IN)}）と同じくらいか、やや上の水準でした。
            一方で7千円台で終わった出品もあり、1件ごとの差は大きくなっています。
            売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
            ジャパニーズウイスキー全般の売り方は<Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link>にまとめています。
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
            <li>長濱蒸溜所「<a href={off.news_fifth} className={linkCls} rel="noopener" target="_blank">長濱蒸溜所の自社蒸留原酒のみをヴァッティングしたシングルモルト第5弾「シングルモルト長濱 THE FIFTH BATCH」2025年1月21日(火)より新発売</a>」（2024年12月24日・{off.checked_at}確認）</li>
            <li>長濱蒸溜所「<a href={off.item_singlemalt} className={linkCls} rel="noopener" target="_blank">商品一覧 シングルモルト</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/nagahama-rum-cask-teika/" className={linkCls}>長濱 ラムカスクの定価</Link></li>
              <li><Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価</Link></li>
              <li><Link href="/articles/nagahama-inazuma/" className={linkCls}>長濱 イナズマの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
