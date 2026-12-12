import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-12 新規「グレンモーレンジィ 30年」定価の受け皿（kw-expansion whisky-lab・20時の回・手書き＝週次再生成の対象外）。
// 価格はモエ ヘネシー ジャパンの PR TIMES リリース（2026/8/3・000000913.000006986）の「商品概要」のみ:
//   グレンモーレンジィ 30年 700ml・43度・バーボン樽＋ブルゴーニュ産赤ワイン樽（原酒の約3分の2を15年以上）・希望小売価格 141,000円（税抜）/155,100円（税込）・2026/8/19 数量限定発売。
//   12年は同社 2024/7/24 リリース＝6,250円（税抜）（glenmorangie-original-12 と同じ出典）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。旧品（オロロソ／マラガ カスクフィニッシュ 30年・44.3%）は除外。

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
const y = Y["30"];
const fetchedAt = y?.fetched_at ?? "2026-12-12";
const P_EX = 141000; // 希望小売価格（税抜）
const P_IN = 155100; // 希望小売価格（税込・リリース記載）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "グレンモーレンジィ 30年の定価｜希望小売価格141,000円（税抜）・2026年8月発売とヤフオクの落札額",
  description: "グレンモーレンジィ 30年（700ml・43度）の定価は、モエ ヘネシー ジャパンのリリースで希望小売価格141,000円（税抜）／155,100円（税込）、2026年8月19日数量限定発売です。ブルゴーニュ産赤ワイン樽の原酒、12年との価格差、旧30年との違い、ヤフオクの落札額をまとめています。",
  alternates: { canonical: "/articles/glenmorangie-30-teika/" },
};

const faqs = [
  {
    q: "グレンモーレンジィ 30年の定価はいくらですか？",
    a: `モエ ヘネシー ジャパンの2026年8月3日のリリースでは、グレンモーレンジィ 30年（700ml・43度）の希望小売価格は${yenFmt(P_EX)}（税抜）／${yenFmt(P_IN)}（税込）です。2026年8月19日から数量限定で発売されています。`,
  },
  {
    q: "どのような樽で熟成されていますか？",
    a: "リリースでは、原酒の約3分の2に、15年以上にわたりブルゴーニュ産の赤ワイン樽で熟成した原酒を使い、バーボン樽で熟成した原酒と組み合わせたと説明されています。",
  },
  {
    q: "以前出品されていた「オロロソ」「マラガ」の30年とは違いますか？",
    a: "ヤフオクには、オロロソ カスク フィニッシュ（44.3%）やマラガ カスク フィニッシュの30年も出品されています。いずれも2026年8月発売の30年とは樽・度数が異なる旧商品のため、このページの落札の集計からは除いています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトが ${fetchedAt} に確認した2026年発売の30年（700ml・43%）の落札は${y?.filtered_n ?? 0}件で、金額は${range(y)}でした。件数が少ないため中央値は出していません。`,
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
  { id: "teika", label: "1. グレンモーレンジィ 30年の定価と商品情報" },
  { id: "lineup", label: "2. 12年との価格の差と旧30年" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function Glenmorangie30TeikaPage() {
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
            <li><span className="text-foreground">グレンモーレンジィ 30年の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレンモーレンジィ 30年の定価｜希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>グレンモーレンジィ 30年の希望小売価格は<strong>700ml {yenFmt(P_EX)}（税抜）／{yenFmt(P_IN)}（税込）</strong>です（モエ ヘネシー ジャパンのリリース、2026年8月19日数量限定発売）。</li>
              <li>定番ラインアップで最長熟成の商品と案内されており、原酒の約3分の2にブルゴーニュ産赤ワイン樽の原酒を使っています。</li>
              {y && <li>ヤフオクで確認できた2026年発売の30年の落札は{y.filtered_n}件で、金額は{range(y)}でした（20件未満のため中央値は出していません）。</li>}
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

          <h2 id="teika">1. グレンモーレンジィ 30年の定価と商品情報</h2>
          <p>
            グレンモーレンジィは、1843年にスコットランドのハイランド地方で生まれたシングルモルトです。
            日本ではモエ ヘネシー ジャパンが取り扱い、2026年8月19日に「グレンモーレンジィ 30年」を数量限定で発売しました。
            リリースでは、定番ラインアップの中で最も長い熟成年数の商品と位置づけられています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>グレンモーレンジィ 30年</td></tr>
                <tr><th>容量・度数</th><td>700ml・43度</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税抜）／{yenFmt(P_IN)}（税込）</td></tr>
                <tr><th>発売日</th><td>2026年8月19日（水）数量限定</td></tr>
                <tr><th>熟成樽</th><td>バーボン樽、ブルゴーニュ産赤ワイン樽</td></tr>
                <tr><th>販売先</th><td>全国の酒類販売店、モエ ヘネシー公式ECサイト</td></tr>
                <tr><th>取扱い</th><td>モエ ヘネシー ジャパン株式会社</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※モエ ヘネシー ジャパン「グレンモーレンジィ 30年」2026年8月19日(水)より数量限定発売（PR TIMES、2026年8月3日）の商品概要より（{off.checked_at}確認）。
          </p>
          <p>
            リリースによると、原酒の約3分の2は、希少なブルゴーニュ産赤ワイン樽で15年以上熟成した原酒です。
            最高蒸留・製造責任者のビル・ラムズデン博士は、ラズベリーやチェリーのアロマから熟した桃や砂糖漬けのオレンジへ続く味わいとコメントしています。
            色合いは赤褐色で、余韻にはアニスシードやクミン、クローブを思わせるスパイスが挙げられています。
          </p>

          <h2 id="lineup">2. 12年との価格の差と旧30年</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>希望小売価格（税抜）</th><th>出典</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>グレンモーレンジィ 30年</strong>（このページ）</td><td>700ml・43度</td><td>141,000円</td><td>2026/8/3 リリース</td></tr>
                <tr><td><Link href="/articles/glenmorangie-original-12/" className={linkCls}>グレンモーレンジィ オリジナル 12年</Link></td><td>700ml・40度</td><td>6,250円（発表時）</td><td>2024/7/24 リリース</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※いずれもモエ ヘネシー（旧 MHD モエ ヘネシー ディアジオ）の PR TIMES リリースより（{off.checked_at}確認）。12年の発表後の価格改定は確認していません。</p>
          <p>
            30年の希望小売価格は、定番の12年の約23倍です。
            なお、グレンモーレンジィには以前から「30年」と表記された商品があり、ヤフオクではオロロソ カスク フィニッシュ（44.3%）やマラガ カスク フィニッシュの30年も出品されています。
            これらは2026年発売の30年とは樽・度数が異なる別の商品です。売却や購入の際は、ラベルの度数（43%）と箱の表記で見分けてください。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「グレンモーレンジ 30年」「グレンモーレンジィ 30」「glenmorangie 30」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            旧商品のオロロソ・マラガのカスクフィニッシュ（合わせて3件）と空箱のセットを除くと、2026年発売の30年（700ml・43%）は{y?.title_filtered_n ?? 0}件でした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>グレンモーレンジィ 30年</strong>（700ml・43%）</td>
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
            2件の落札（{range(y)}）は、いずれも税込の希望小売価格（{yenFmt(P_IN)}）に近い水準でした。
            高額品で件数が少ないため、1件ごとの状態（箱の有無・未開栓かどうか）が金額に大きく影響します。
            売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
            グレンモーレンジの買取価格は<Link href="/articles/glenmorangie-kaitori/" className={linkCls}>グレンモーレンジ買取価格</Link>のページで扱っています。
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
            <li>モエ ヘネシー ジャパン「<a href={off.prtimes_30} className={linkCls} rel="noopener" target="_blank">ラインナップ史上最長熟成の30年が誕生 グレンモーレンジィ 30年 2026年8月19日(水)より数量限定発売</a>」（PR TIMES、2026年8月3日・{off.checked_at}確認）</li>
            <li>MHD モエ ヘネシー ディアジオ「<a href={off.mhd_2024_0724} className={linkCls} rel="noopener" target="_blank">グレンモーレンジィ オリジナル 12年</a>」リリース（PR TIMES、2024年7月24日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glenmorangie-original-12/" className={linkCls}>グレンモーレンジ 12年の定価</Link></li>
              <li><Link href="/articles/glenmorangie-altus-25-teika/" className={linkCls}>グレンモーレンジィ アルタス 25年の定価</Link></li>
              <li><Link href="/articles/glenmorangie-kaitori/" className={linkCls}>グレンモーレンジ買取価格</Link></li>
              <li><Link href="/articles/ardbeg-15-teika/" className={linkCls}>アードベッグ 15年の定価</Link></li>
              <li><Link href="/articles/glenrothes-15-teika/" className={linkCls}>グレンロセス 15年の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
