import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-13 新規「久住 ウイスキー」定価の受け皿（kw-expansion jpwhisky・深夜04時の回・手書き＝週次再生成の対象外）。
// shindo-whisky-teika・tsunuki-whisky-teika と同じブランド別定価一覧の型（queue「久住 sora」もこのページで受ける）。
// 価格は久住蒸溜所（有限会社津崎商事）公式の各商品ページ「参考小売価格（税込）」のみ（2026-12-13 確認）:
//   THE FIRST 58% 16,720／sora2025 50% 14,080／sora no2 52% 13,200／SMALL BATCH #01 51% 14,080／tabi#01 53% 13,200／michi RD.26 50% 13,200（以上 700ml シングルモルト）
//   Green Dram 46% 7,700（ブレンデッドモルト）／MALT & GRAIN 46% 3,850（大分県限定・ハイボール用）
//   PR TIMES: tabi#01 2026/7/15＝参考小売価格 12,000円（税抜）・2026/7/31 発売／お披露目会 2025/4/25＝THE FIRST 2025/4/23 出荷開始／Green Dram リニューアル 2025/2/27＝2/28 出荷・3年以上の自社原酒に変更／NEW BORN#5 2024/11/14＝200ml・55%・2,300本・税別4,500円・ニューボーン最終
//   発売日が公式に無い商品は「—」。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。ウイスキートーク福岡・JAL・酒販店や団体向けの限定ボトル・ニューボーンは除外。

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
const fetchedAt = Y["first"]?.fetched_at ?? "2026-12-13";
const rawN = Y["first"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "first", name: "シングルモルト久住 THE FIRST", spec: "700ml・58%", n: "—", price: "16,720円", rel: "2025年4月23日出荷", src: "first" },
  { key: "sora25", name: "シングルモルト久住 sora2025", spec: "700ml・50%", n: "—", price: "14,080円", rel: "—", src: "sora2025" },
  { key: null, name: "シングルモルト久住 sora no2", spec: "700ml・52%", n: "—", price: "13,200円", rel: "—", src: "sorano2" },
  { key: "smallbatch", name: "シングルモルト久住 SMALL BATCH #01", spec: "700ml・51%", n: "—", price: "14,080円", rel: "—", src: "smallbatch" },
  { key: "tabi", name: "シングルモルト久住 tabi#01", spec: "700ml・53%", n: "—", price: "13,200円", rel: "2026年7月31日", src: "tabi" },
  { key: "michi", name: "シングルモルト久住 michi RD.26", spec: "700ml・50%", n: "—", price: "13,200円", rel: "—", src: "michi" },
  { key: "green", name: "グリーンドラム（ブレンデッドモルト）", spec: "700ml・46%", n: "—", price: "7,700円", rel: "2025年2月28日出荷（現行バッチ）", src: "green" },
  { key: null, name: "MALT & GRAIN（大分県限定）", spec: "700ml・46%", n: "—", price: "3,850円", rel: "—", src: "mg" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "久住 ウイスキーの定価｜シングルモルト久住 THE FIRST 16,720円ほか8本の参考小売価格とヤフオクの落札",
  description: "大分県の久住蒸溜所の「シングルモルト久住」の参考小売価格を公式の商品ページでまとめました。THE FIRSTは16,720円、sora2025は14,080円、tabi#01・michi RD.26は13,200円（いずれも税込・700ml）。ヤフオクの落札額も掲載。",
  alternates: { canonical: "/articles/kuju-whisky-teika/" },
};

const faqs = [
  {
    q: "久住 ウイスキーの定価はいくらですか？",
    a: "久住蒸溜所の公式商品ページの参考小売価格（税込・700ml）は、THE FIRSTが16,720円、sora2025とSMALL BATCH #01が14,080円、sora no2・tabi#01・michi RD.26が13,200円です。ブレンデッドモルトのグリーンドラムは7,700円、大分県限定のMALT & GRAINは3,850円です。",
  },
  {
    q: "久住 soraの価格はいくらですか？",
    a: "sora2025（50%）は14,080円、sora no2（52%）は13,200円です（いずれも税込・700ml・参考小売価格）。",
  },
  {
    q: "どこで造られていますか？",
    a: "大分県竹田市久住町の久住蒸溜所です。運営は有限会社津崎商事で、通販部門の「洋酒専門店TSUZAKI」でも販売されています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、THE FIRSTが${range(Y["first"])}（${Y["first"]?.filtered_n ?? 0}件）、michi RD.26が${range(Y["michi"])}でした。いずれも20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. 久住 ウイスキーの参考小売価格一覧" },
  { id: "line", label: "2. 久住蒸溜所と各シリーズの特徴" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function KujuWhiskyTeikaPage() {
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
            <li><span className="text-foreground">久住 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">久住 ウイスキーの定価｜シングルモルト久住 8本の参考小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>久住蒸溜所の最初のシングルモルト<strong>「久住 THE FIRST」は16,720円</strong>（税込・700ml・58%）です。</li>
              <li><strong>sora2025・SMALL BATCH #01は14,080円、sora no2・tabi#01・michi RD.26は13,200円</strong>（いずれも税込）です。</li>
              <li>定番のブレンデッドモルト「グリーンドラム」は7,700円、大分県限定の「MALT & GRAIN」は3,850円（税込）です。</li>
              <li>価格はいずれも久住蒸溜所の公式商品ページの「参考小売価格（税込）」です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 久住 ウイスキーの参考小売価格一覧</h2>
          <p>
            「久住（くじゅう）」は、大分県竹田市久住町の久住蒸溜所（運営：有限会社津崎商事）が造るシングルモルトのブランドです。久住蒸溜所の公式サイトの商品ページに載っている8本の参考小売価格を一覧にしました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>参考小売価格（税込）</th><th>発売</th></tr>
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
            ※久住蒸溜所の各商品ページの「参考小売価格（税込）」「度数」「容量」より（{off.checked_at}確認）。発売・出荷日は津崎商事のプレスリリースに記載があるものだけを書いています。本数は公式に記載がないため「—」にしています。
          </p>
          <p>
            同じシリーズの中でも価格は分かれていて、カスクストレングスで瓶詰めした最初の「THE FIRST」が最も高く、季節の空をテーマにした「sora」、シェリー樽主体の少量限定「SMALL BATCH」は14,080円、「tabi」「michi」と「sora no2」は13,200円です。tabi#01はプレスリリースでは参考小売価格12,000円（税抜）と発表されていて、税込の13,200円と一致します。
          </p>

          <h2 id="line">2. 久住蒸溜所と各シリーズの特徴</h2>
          <p>
            久住蒸溜所は、津崎商事が運営する大分県唯一のウイスキー専業蒸溜所です。熟成3年未満の原酒を詰めた「ニューボーン」を2024年11月の第5弾（200ml・55%・2,300本・税別4,500円）まで発売したのち、2025年4月18日に最初のシングルモルト「シングルモルト久住 THE FIRST」のお披露目会を開き、4月23日から全国の特約店へ出荷しました。
          </p>
          <p>
            THE FIRSTはバーボン樽を軸に、リフィル樽やシェリー樽の原酒を重ねたカスクストレングス（58%）です。その後のシリーズは、季節の「久住の空」を切り取る「sora」（sora2025はピーテッド原酒を含む複数の原酒、sora no2はバーボンバレルとミディアムシェリー樽の原酒に少量のピーテッド原酒を加えたライトピーテッド）、ノンピートのバーボンバレルやリフィル樽を主体にその年の久住らしさを追う「michi」、個性の強い原酒も使ってバランスを取る「tabi」（2026年7月31日発売）、シェリーカスク主体の「SMALL BATCH」に分かれています。
          </p>
          <p>
            「グリーンドラム」は蒸溜所唯一の定番ボトルで、自社のモルト原酒と、久住で詰め替えて追加熟成した海外の原酒をブレンドしたブレンデッドモルトです。2025年2月のリニューアルで、自社原酒を熟成3年以上のものに切り替えたと発表されています。「MALT & GRAIN」は、大分県産大麦の原酒を一部に使ったハイボール向けのブレンデッドウイスキーで、大分県限定の販売です。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「久住 ウイスキー」「シングルモルト久住」「久住蒸溜所」「久住 sora」「グリーンドラム ウイスキー」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本以上のセット、ニューボーン、ウイスキートーク福岡・JAL向け・酒販店の記念ボトルなどの限定品は除いています。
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
            どの商品も20件に届かないため中央値は出していませんが、落札額はおおむね参考小売価格を下回っています。THE FIRSTは6,000〜14,000円台、michi RD.26は7,300〜9,600円台、tabi#01は7,700〜11,600円台でした。最も件数の多いTHE FIRSTでも、参考小売価格（16,720円）を超えた落札は確認できませんでした。
          </p>
          <p>
            一方、ウイスキートーク福岡向けの「Dragons & Clouds」や、247本限定の「百世不磨 HERITAGE CUT」などの限定ボトルは1万円台後半〜2万円台で落札されていますが、公式の商品ページに価格が載っていないため表には入れていません。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>久住蒸溜所 公式「<a href={off.products} className={linkCls} rel="noopener" target="_blank">商品一覧</a>」および各商品ページ（リンクは1章の表）（{off.checked_at}確認）</li>
            <li>津崎商事 プレスリリース（PR TIMES）「<a href={off.pr_tabi} className={linkCls} rel="noopener" target="_blank">シングルモルト久住 tabi#01 を7月31日発売</a>」「<a href={off.pr_first} className={linkCls} rel="noopener" target="_blank">シングルモルト久住お披露目会</a>」「<a href={off.pr_green} className={linkCls} rel="noopener" target="_blank">Green Dram リニューアル</a>」「<a href={off.pr_nb5} className={linkCls} rel="noopener" target="_blank">KUJU NEW BORN#5</a>」</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/tsunuki-whisky-teika/" className={linkCls}>津貫 ウイスキーの定価</Link></li>
              <li><Link href="/articles/yuza-whisky-teika/" className={linkCls}>遊佐 ウイスキー（YUZA）の定価</Link></li>
              <li><Link href="/articles/shindo-whisky-teika/" className={linkCls}>SHINDO ウイスキーの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
