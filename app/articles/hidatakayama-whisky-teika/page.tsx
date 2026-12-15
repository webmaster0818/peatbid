import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-15 新規「飛騨高山 ウイスキー」定価の受け皿（kw-expansion jwic・深夜02時の回・手書き＝週次再生成の対象外）。
// tenkyo-whisky-teika・sankei-whisky-teika と同じ定価型（英国製造の原酒を含む＝ジャパニーズではない旨を明記）。
// 価格は飛騨高山蒸溜所（有限会社舩坂酒造店）の公式サイト whisky-hida.com のみ（2026-12-15 確認）:
//   /products/malty-smoky/・/products/fruity-smooth/＝ワールドブレンディドウイスキー 500ml・50%・価格 3,960円（込）・販売開始 2026年1月・各10,000本程度を予定・
//   原材料 モルト、グレーン（イギリス製造、国内製造〔飛騨高山蒸溜所製造〕（モルトウイスキー））・「シングルモルトではなくジャパニーズウイスキーの規格でもない」と明記。
//   /products/＝2024 MALTY・SALTY／SWEET・SHERRY 500ml・50%・¥3,960（SOLD OUT）。シングルモルトは 2026/12/1 のお知らせで発売延期（12月下旬予定だった）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。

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
const off = data.official as Record<string, string>;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const ok = (a: Agg | undefined): boolean => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const fetchedAt = Y["msm"]?.fetched_at ?? "2026-12-15";
const rawN = Y["msm"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "msm", name: "ワールドブレンディドウイスキー モルティ・スモーキー", spec: "500ml・50%", n: "10,000本程度（予定）", price: "3,960円", rel: "2026年1月", src: "ms" },
  { key: "fsm", name: "ワールドブレンディドウイスキー フルーティ・スムース", spec: "500ml・50%", n: "10,000本程度（予定）", price: "3,960円", rel: "2026年1月", src: "fs" },
  { key: "msa", name: "ワールドブレンディドウイスキー 2024 モルティ・ソルティ（販売終了）", spec: "500ml・50%", n: "—", price: "3,960円", rel: "2024年", src: "list" },
  { key: "ssh", name: "ワールドブレンディドウイスキー 2024 スウィート・シェリー（販売終了）", spec: "500ml・50%", n: "—", price: "3,960円", rel: "2024年", src: "list" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "飛騨高山 ウイスキーの定価｜飛騨高山蒸溜所 ワールドブレンディド 3,960円（税込）とシングルモルトの発売時期",
  description: "岐阜県高山市の飛騨高山蒸溜所（舩坂酒造店）のウイスキーの価格を、公式サイトでまとめました。ワールドブレンディド「モルティ・スモーキー」「フルーティ・スムース」は各3,960円（税込・500ml）です。シングルモルトは発売延期中です。",
  alternates: { canonical: "/articles/hidatakayama-whisky-teika/" },
};

const faqs = [
  {
    q: "飛騨高山 ウイスキーの定価はいくらですか？",
    a: "飛騨高山蒸溜所の公式サイトでは、ワールドブレンディドウイスキー「モルティ・スモーキー」「フルーティ・スムース」（各500ml・50%）の価格は3,960円（税込）です。",
  },
  {
    q: "飛騨高山蒸溜所のシングルモルトはいつ発売されますか？",
    a: "2026年12月下旬に発売予定でしたが、2026年12月1日のお知らせで延期が発表されました。発売時期は確定次第、改めて案内するとされています。",
  },
  {
    q: "ジャパニーズウイスキーですか？",
    a: "ワールドブレンディドウイスキーは、スコッチウイスキーをベースに自社のニューボーンを配合したものです。公式サイトでも、ジャパニーズウイスキーの規格には当たらないと明記されています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、モルティ・スモーキーが${range(Y["msm"])}（${Y["msm"]?.filtered_n ?? 0}件）、フルーティ・スムースが${range(Y["fsm"])}（${Y["fsm"]?.filtered_n ?? 0}件）でした。20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. 飛騨高山蒸溜所のウイスキーの価格" },
  { id: "line", label: "2. ワールドブレンディドの原酒とシングルモルトの発売時期" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function HidatakayamaWhiskyTeikaPage() {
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
            <li><span className="text-foreground">飛騨高山 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">飛騨高山 ウイスキーの定価｜飛騨高山蒸溜所のワールドブレンディドの価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>ワールドブレンディドウイスキー「モルティ・スモーキー」「フルーティ・スムース」は各3,960円（税込）</strong>です（500ml・50%）。</li>
              <li>2026年1月に販売が始まり、製造本数は各10,000本程度の予定と案内されています。</li>
              <li>飛騨高山蒸溜所のシングルモルトは2026年12月下旬の発売予定でしたが、12月1日のお知らせで延期になりました。</li>
              <li>価格は飛騨高山蒸溜所の公式サイトの記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 飛騨高山蒸溜所のウイスキーの価格</h2>
          <p>
            「飛騨高山 ウイスキー」で探されているのは、岐阜県高山市の飛騨高山蒸溜所のウイスキーです。高山市の酒蔵、有限会社舩坂酒造店が運営する岐阜県初のウイスキー蒸溜所で、2023年3月に開所しました。公式サイトに掲載されている商品の価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>価格（税込）</th><th>発売</th></tr>
              </thead>
              <tbody>
                {LINEUP.map((r) => (
                  <tr key={r.name}>
                    <td><a href={off[r.src]} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{r.spec}</td>
                    <td>{r.n}</td>
                    <td>{r.price}</td>
                    <td>{r.rel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※価格・本数・販売開始時期は飛騨高山蒸溜所の公式サイトの商品ページの記載です。2026年発売の2本は「3,960円（込）」と税込で示されています。2024年の2本は商品一覧の表示（SOLD OUT）です（{off.checked_at}確認）。
          </p>
          <p>
            現在販売されているのは、2026年1月に発売されたワールドブレンディドウイスキー2本です。価格はどちらも3,960円で、容量・度数も同じです。2024年に出たファーストリリースの2本（モルティ・ソルティ、スウィート・シェリー）は、公式サイトで SOLD OUT と表示されています。
          </p>
          <p>
            飛騨高山蒸溜所の名を冠するシングルモルトは、2026年12月下旬に発売する予定でした。12月1日のお知らせで、品質の向上を目指して熟成期間をもう少し設けるため、発売を延期すると発表されています。新しい発売時期は確定次第案内するとされています。
          </p>

          <h2 id="line">2. ワールドブレンディドの原酒とシングルモルトの発売時期</h2>
          <p>
            公式サイトの説明によると、ワールドブレンディドウイスキーは5年以上熟成させたスコッチウイスキー（モルト・グレーン）をベースに、飛騨高山蒸溜所で造ったニューボーンを配合したものです。2026年の2本は、自社蒸留の原酒を初めて使ったブレンデッドと説明されています。モルティ・スモーキーにはピーテッド原酒、フルーティ・スムースにはノンピート原酒を使っています。
          </p>
          <p>
            原材料名の表示は「モルト、グレーン｛イギリス製造、国内製造(飛騨高山蒸溜所製造)(モルトウイスキー)｝」です。公式サイトでも、飛騨高山蒸溜所のシングルモルトではなく、ジャパニーズウイスキーの規格にも当たらない商品だと明記されています。国産シングルモルトの定価と比べる場合は、この点を区別して見てください。
          </p>
          <p>
            飛騨高山蒸溜所は、2007年に廃校となった小学校の校舎を活用した蒸溜所です。蒸溜所見学ツアー（要予約）や、樽単位で原酒を購入できる樽オーナー制度も設けています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「飛騨高山蒸溜所」「飛騨高山 ウイスキー」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。セット・ミニボトルは除き、500mlの単品だけを数えています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>定価</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {LINEUP.filter((r) => r.key).map((r) => {
                  const a = Y[r.key as string];
                  if (!a) return null;
                  return (
                    <tr key={r.key}>
                      <td><strong>{a.label}</strong></td>
                      <td>{r.price}</td>
                      <td>{ok(a) ? yenFmt(a.median as number) : "データ不足（n<20）"}</td>
                      <td>n={a.filtered_n}件</td>
                      <td>{range(a)}</td>
                      <td>{fmtDate(a.end_date_from)}〜{fmtDate(a.end_date_to)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満の区分は中央値を出していません。範囲は極端な値（四分位範囲の外側）を除いた値です。
          </p>
          <p>
            取得時点で、落札はモルティ・スモーキー、フルーティ・スムース、2024年のスウィート・シェリーが各1件でした。いずれも公式価格の3,960円を下回る額で落札されていますが、1件では相場とはいえないため、参考として見てください。
          </p>
          <p>
            当サイトでは、落札データが20件以上集まった段階で中央値を掲載します。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>飛騨高山蒸溜所「<a href={off.ms} className={linkCls} rel="noopener" target="_blank">ワールドブレンディドウイスキー モルティ・スモーキー</a>」「<a href={off.fs} className={linkCls} rel="noopener" target="_blank">フルーティ・スムース</a>」（公式サイト・{off.checked_at}確認）</li>
            <li>飛騨高山蒸溜所「<a href={off.list} className={linkCls} rel="noopener" target="_blank">商品情報</a>」（公式サイト・{off.checked_at}確認）</li>
            <li>飛騨高山蒸溜所「<a href={off.news} className={linkCls} rel="noopener" target="_blank">ジャパニーズシングルモルト発売延期に関するお知らせ</a>」（2026年12月1日）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/tenkyo-whisky-teika/" className={linkCls}>天鏡 ウイスキーの定価</Link></li>
              <li><Link href="/articles/sankei-whisky-teika/" className={linkCls}>燦景 ウイスキーの価格</Link></li>
              <li><Link href="/articles/kyoto-miyako-whisky-teika/" className={linkCls}>京都みやこ ウイスキーの定価</Link></li>
              <li><Link href="/articles/takazo-whisky-teika/" className={linkCls}>高藏 ウイスキーの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
