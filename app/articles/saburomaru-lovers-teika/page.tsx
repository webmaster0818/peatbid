import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-14 新規「三郎丸 ラバーズ」定価の受け皿（kw-expansion jpwhisky・深夜04時の回・手書き＝週次再生成の対象外）。
// saburomaru-emperor-teika・saburomaru-chariot-teika と同じ定価型。
// 発売: 三郎丸蒸留所 公式ニュース 2025/06/20「三郎丸Ⅵ 6月26日発売」（スペック・抽選のみ。価格の記載なし）。
// 価格は若鶴酒造の PR TIMES のみ（2026-12-14 確認）:
//   000000184.000031708（2026/5/22 TWSC2026）＝カスクストレングス 700ml・59%・希望小売 22,000円（税込24,200円）・発売日 2025年6月26日・国内完売
//   000000188.000031708（SFWSC2026）＝通常版 700ml・48%・希望小売 16,500円（税込）
//   本数は若鶴の一次情報に記載なし＝書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。「ウイスキーラバーズ名古屋」のイベントボトルは別物＝除外。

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
const fetchedAt = Y["std"]?.fetched_at ?? "2026-12-14";
const rawN = Y["std"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "std", name: "三郎丸Ⅵ THE LOVERS（通常版）", spec: "700ml・48%", n: "—", price: "15,000円（税込16,500円）", rel: "2025年6月26日", src: "pr_sf" },
  { key: "cs", name: "三郎丸Ⅵ THE LOVERS カスクストレングス", spec: "700ml・59%", n: "—", price: "22,000円（税込24,200円）", rel: "2025年6月26日", src: "pr_twsc" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "三郎丸 ラバーズの定価｜三郎丸Ⅵ THE LOVERSは税込16,500円・カスクストレングス24,200円",
  description: "若鶴酒造・三郎丸蒸留所のシングルモルト「三郎丸Ⅵ THE LOVERS（ザ ラバーズ）」の価格を若鶴酒造の発表でまとめました。通常版は希望小売価格16,500円（税込）、カスクストレングスは22,000円（税込24,200円）です。ヤフオクの落札額も掲載しています。",
  alternates: { canonical: "/articles/saburomaru-lovers-teika/" },
};

const faqs = [
  {
    q: "三郎丸 ラバーズの定価はいくらですか？",
    a: "若鶴酒造の発表では、三郎丸Ⅵ THE LOVERS（通常版・700ml・48%）の希望小売価格は16,500円（税込）、カスクストレングス（700ml・59%）は22,000円（税込24,200円）です。",
  },
  {
    q: "いつ発売されましたか？",
    a: "2025年6月26日に発売されました。若鶴酒造のオンラインショップ「私と、ALC.」では、通常版とカスクストレングスのセットが会員限定で抽選販売されました。カスクストレングスは国内完売と発表されています。",
  },
  {
    q: "どんな味のウイスキーですか？",
    a: "2020年蒸留のハイランドピートの原酒と、2021年蒸留のアイラピートの原酒を合わせたシングルモルトです。2種類のピートの個性を組み合わせたスモーキーなボトルとして発表されています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、通常版が${range(Y["std"])}（${Y["std"]?.filtered_n ?? 0}件）、カスクストレングスが${range(Y["cs"])}（${Y["cs"]?.filtered_n ?? 0}件）でした。いずれも20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. 三郎丸Ⅵ THE LOVERSの価格" },
  { id: "line", label: "2. THE LOVERSの特徴と受賞歴" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function SaburomaruLoversTeikaPage() {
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
            <li><span className="text-foreground">三郎丸 ラバーズの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">三郎丸 ラバーズの定価｜三郎丸Ⅵ THE LOVERSの希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>三郎丸Ⅵ THE LOVERS（通常版）は希望小売価格16,500円（税込）</strong>です（700ml・48%）。</li>
              <li><strong>カスクストレングスは22,000円（税込24,200円）</strong>です（700ml・59%）。</li>
              <li>2020年蒸留のハイランドピートと2021年蒸留のアイラピートの原酒を合わせたシングルモルトで、2025年6月26日に発売されました。</li>
              <li>カスクストレングスはTWSC2026で最高金賞を受け、若鶴酒造は国内分を完売と発表しています（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 三郎丸Ⅵ THE LOVERSの価格</h2>
          <p>
            「三郎丸 ラバーズ」は、富山県砺波市の若鶴酒造 三郎丸蒸留所が「三郎丸シリーズ」の7作目として出したシングルモルト「三郎丸Ⅵ（シックス）THE LOVERS（恋人）」です。若鶴酒造の発表に載っている2種類の価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>希望小売価格（税抜）</th><th>発売</th></tr>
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
            ※通常版の価格は若鶴酒造のプレスリリース（SFWSC2026の受賞発表）の「希望小売価格 16,500円（税込）」、カスクストレングスは同社のプレスリリース（TWSC2026の受賞発表）の記載です。通常版の税抜価格は税込16,500円から計算した値です。本数は発表に書かれていないため「—」にしています（{off.checked_at}確認）。
          </p>
          <p>
            発売時の公式ニュース（2025年6月20日）では、若鶴酒造のオンラインショップ「私と、ALC.」で、通常版とカスクストレングスを1本ずつ組み合わせたセットの会員限定抽選（2025年6月26日12時〜7月2日23時59分）を行うと案内されています。
          </p>
          <p>
            通常版とカスクストレングスの差は税込で7,700円です。シリーズの前作・三郎丸Ⅴ THE HIEROPHANTの通常版は15,400円（税込）、次作の三郎丸Ⅶ THE CHARIOTの通常版は19,800円（税込）と発表されています。
          </p>

          <h2 id="line">2. THE LOVERSの特徴と受賞歴</h2>
          <p>
            公式ニュースによると、THE LOVERSは2020年に蒸留した「陸」のハイランドピートの原酒と、2021年に蒸留した「海」のアイラピートの原酒を合わせたシングルモルトです。異なる個性を結びつけることをテーマにしており、酵母はエール酵母とウイスキー酵母を使い、2025年に瓶詰めされました。蒸留には鋳造製ポットスチル「ZEMON」が使われています。
          </p>
          <p>
            若鶴酒造の発表では、カスクストレングスが東京ウイスキー＆スピリッツコンペティション（TWSC）2026の洋酒部門で最高金賞を受け、サンフランシスコ・ワールド・スピリッツ・コンペティション2026でもダブルゴールドを受賞しました。通常版も同コンペティションで金賞を受けています。
          </p>
          <p>
            オークションには「ウイスキーラバーズ名古屋」というイベント向けの三郎丸蒸留所のボトル（ラムカスクやグラッパカスクのフィニッシュ）も出品されています。名前は似ていますが、三郎丸Ⅵ THE LOVERSとは別の商品です。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「三郎丸 ラバーズ」「三郎丸 LOVERS」「三郎丸 Ⅵ」「三郎丸 VI」で検索し、重複を除いた{rawN}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。2本以上のセット、ほかの銘柄との組み合わせ、「ウイスキーラバーズ名古屋」のイベントボトル、度数の表記が矛盾する出品は除いています。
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
            通常版は1万2,000円台〜1万4,000円台の落札が中心で、税込の希望小売価格16,500円を下回っています。件数が20件に届かないため、中央値は出していません。
          </p>
          <p>
            カスクストレングスは2万2,000円台〜2万9,000円台で、税込24,200円の前後でした。受賞の発表後も大きく上回ってはいませんが、件数が少ないため目安として見てください。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>三郎丸蒸留所「<a href={off.news} className={linkCls} rel="noopener" target="_blank">シングルモルト三郎丸シリーズ最新作「三郎丸Ⅵ」 6月26日発売</a>」（公式サイト News・2025年6月20日）</li>
            <li>若鶴酒造「<a href={off.pr_twsc} className={linkCls} rel="noopener" target="_blank">「三郎丸Ⅵ THE LOVERS カスクストレングス」がTWSC2026最高金賞</a>」（PR TIMES・2026年5月22日）</li>
            <li>若鶴酒造「<a href={off.pr_sf} className={linkCls} rel="noopener" target="_blank">「サンフランシスコ・ワールド・スピリッツ・コンペティション2026」でも最高金賞を2商品受賞</a>」（PR TIMES）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/saburomaru-chariot-teika/" className={linkCls}>三郎丸 チャリオットの定価</Link></li>
              <li><Link href="/articles/saburomaru-emperor-teika/" className={linkCls}>三郎丸 エンペラーの定価</Link></li>
              <li><Link href="/articles/saburomaru-ryuko-teika/" className={linkCls}>三郎丸 龍虎の定価</Link></li>
              <li><Link href="/articles/saburomaru-gyokuto/" className={linkCls}>三郎丸 玉兎の定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/junenmyo-teika/" className={linkCls}>十年明の値段</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
