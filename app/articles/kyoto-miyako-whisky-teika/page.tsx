import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-15 新規「京都みやこ ウイスキー」定価の受け皿（kw-expansion jwic・深夜02時の回・手書き＝週次再生成の対象外）。
// shindo-whisky-teika・takazo-whisky-teika と同じブランド別定価一覧の型。
// 価格は京都酒造株式会社（京都みやこ蒸溜所）の発表のみ（2026-12-15 確認）:
//   共同通信PRワイヤー 202103192548（2021/3/19）＝西陣織 赤帯 700ml 40% 1,800円（税抜）／黒帯 700ml 46% 4,000円（税抜）／紫帯 700ml 43% 4,500円（税抜）＝発売時の価格。
//   PR TIMES 000000025.000064316（2025/11/27）＝西陣織 ミズナラカスク 700ml 43% 希望小売 3,500円（税抜）／シェリーカスク 700ml 40% 3,000円（税抜）・京都府内限定・2025/12/12・原材料 モルト・グレーン（国内製造）。
//   共同通信PRワイヤー 202601192618（2026/1/20）＝同2本の希望小売価格（同額）を再掲。税込は10%で当サイトが計算。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。セット・200ml は除外。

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
const fetchedAt = Y["aka"]?.fetched_at ?? "2026-12-15";
const rawN = Y["aka"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "aka", name: "京都ウイスキー 西陣織 赤帯", spec: "700ml・40%", n: "—", price: "1,800円（税込1,980円）", rel: "2021年3月", src: "pr21" },
  { key: "kuro", name: "京都ウイスキー 西陣織 黒帯", spec: "700ml・46%", n: "—", price: "4,000円（税込4,400円）", rel: "2021年3月", src: "pr21" },
  { key: "mura", name: "京都ウイスキー 西陣織 紫帯", spec: "700ml・43%", n: "—", price: "4,500円（税込4,950円）", rel: "2021年3月", src: "pr21" },
  { key: "mizu", name: "京都ウイスキー 西陣織 ミズナラカスク", spec: "700ml・43%", n: "—（京都府内限定）", price: "3,500円（税込3,850円）", rel: "2025年12月12日", src: "pr25" },
  { key: "sher", name: "京都ウイスキー 西陣織 シェリーカスク", spec: "700ml・40%", n: "—（京都府内限定）", price: "3,000円（税込3,300円）", rel: "2025年12月12日", src: "pr25" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "京都みやこ ウイスキーの定価｜京都ウイスキー 西陣織 赤帯・黒帯・紫帯とミズナラ・シェリーカスクの価格",
  description: "京都府京丹波町の京都みやこ蒸溜所（京都酒造）の「京都ウイスキー 西陣織」シリーズの価格を、メーカーの発表でまとめました。ミズナラカスクは3,500円、シェリーカスクは3,000円（税抜・700ml・京都府内限定）です。",
  alternates: { canonical: "/articles/kyoto-miyako-whisky-teika/" },
};

const faqs = [
  {
    q: "京都みやこ ウイスキーの定価はいくらですか？",
    a: "京都酒造株式会社の発表では、京都ウイスキー 西陣織 ミズナラカスク（700ml・43%）の希望小売価格は3,500円、シェリーカスク（700ml・40%）は3,000円（いずれも税抜）です。赤帯・黒帯・紫帯は、2021年の発表時に1,800円・4,000円・4,500円（税抜）でした。",
  },
  {
    q: "どこで買えますか？",
    a: "ミズナラカスクとシェリーカスクは京都府内限定の販売です。赤帯・黒帯・紫帯の販売店は、京都酒造にお問い合わせください。",
  },
  {
    q: "赤帯・黒帯・紫帯の違いは何ですか？",
    a: "赤帯はモルトとグレーンのブレンド（40%）、黒帯はバーボンウイスキーとモルトのブレンドをバーボン樽で熟成させたもの（46%）、紫帯は複数のモルト原酒のブレンド（43%）です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、紫帯が${range(Y["mura"])}（${Y["mura"]?.filtered_n ?? 0}件）、黒帯が${range(Y["kuro"])}（${Y["kuro"]?.filtered_n ?? 0}件）、赤帯が${range(Y["aka"])}（${Y["aka"]?.filtered_n ?? 0}件）でした。20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. 京都ウイスキー 西陣織シリーズの価格" },
  { id: "line", label: "2. 5本の違いと京都府内限定の2本" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function KyotoMiyakoWhiskyTeikaPage() {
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
            <li><span className="text-foreground">京都みやこ ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">京都みやこ ウイスキーの定価｜京都ウイスキー 西陣織シリーズ5本の価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>西陣織 ミズナラカスクは希望小売価格3,500円、シェリーカスクは3,000円（いずれも税抜・700ml）</strong>です。2025年12月12日発売の京都府内限定品です。</li>
              <li>最初に発売された赤帯・黒帯・紫帯（2021年3月）は、発表時の価格が1,800円・4,000円・4,500円（税抜）です。</li>
              <li>5本とも西陣織をラベルに使った「京都ウイスキー」シリーズです。</li>
              <li>価格は京都酒造株式会社の発表（共同通信PRワイヤー・PR TIMES）の記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 京都ウイスキー 西陣織シリーズの価格</h2>
          <p>
            「京都みやこ ウイスキー」で探されているのは、京都府船井郡京丹波町の京都みやこ蒸溜所が出している「京都ウイスキー」です。運営会社の京都酒造株式会社（2019年8月設立）は、京都府で初めてのウイスキー蒸溜所と説明しています。発表に載っている価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>価格（税抜・税込）</th><th>発売</th></tr>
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
            ※価格は京都酒造株式会社の発表の記載で、いずれも税抜です。税込は消費税10%で当サイトが計算した値です。赤帯・黒帯・紫帯は2021年3月19日の発表時の価格で、現在の価格と異なる場合があります（{off.checked_at}確認）。
          </p>
          <p>
            ミズナラカスクとシェリーカスクは、2025年11月27日に発表された京都府内限定の商品で、12月12日に発売されました。継続的に販売する定番商品と位置づけられています。2026年1月20日の発表でも、同じ希望小売価格（3,500円・3,000円、税抜）が示されています。
          </p>
          <p>
            赤帯・黒帯・紫帯は、蒸溜所が2021年3月に最初に発売した3本です。発表時の価格は赤帯1,800円、黒帯4,000円、紫帯4,500円（税抜）で、その後の価格改定の発表は確認できていません。購入時は販売店の表示を確認してください。
          </p>

          <h2 id="line">2. 5本の違いと京都府内限定の2本</h2>
          <p>
            2021年の発表によると、赤帯はモルトウイスキーとグレーンウイスキーをブレンドしたもの、黒帯はアメリカンオークの新樽で熟成させたバーボンウイスキーとモルトウイスキーをブレンドし、さらにバーボン樽で熟成させたもの、紫帯は複数のモルト原酒をブレンドしたものです。度数は赤帯40%、黒帯46%、紫帯43%と分かれています。
          </p>
          <p>
            ミズナラカスクは日本原産のミズナラ樽で、シェリーカスクはシェリー樽で後熟（フィニッシュ）させた商品です。原材料の表示は、どちらも「モルト・グレーン（国内製造）」です。ミズナラカスクはカートン入り、シェリーカスクはカートンなしと案内されています。
          </p>
          <p>
            5本ともラベルには京都の伝統工芸品である西陣織を使っています。蒸溜所には5,000Lのポットスチル2基と1,000Lのポットスチル1基、計3基が導入されていると説明されています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「京都ウイスキー」「京都 ウイスキー 西陣織」「京都みやこ蒸溜所」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本以上のセットや200mlのベビーボトル、別の銘柄は除き、700mlの単品だけを帯の色・樽の種類ごとに数えています。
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
            取得時点で、どの区分も落札は3〜7件でした。紫帯は3,000円台、赤帯は1,800〜1,980円の落札が中心です。黒帯は、京都府内への配送に限った出品で1,000円前後の落札が続いた一方、3,000円台の落札もあり、幅が大きくなっています。
          </p>
          <p>
            ミズナラカスク・シェリーカスクの落札は、税込の希望小売価格とほぼ同じ額でした。いずれも20件未満のため中央値は出していません。当サイトでは、落札データが20件以上集まった段階で中央値を掲載します。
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
            <li>京都酒造株式会社「<a href={off.pr25} className={linkCls} rel="noopener" target="_blank">【新商品】京都みやこ蒸溜所から京都の新たな“定番ウイスキー”2種が誕生</a>」（PR TIMES・2025年11月27日・{off.checked_at}確認）</li>
            <li>京都酒造株式会社「<a href={off.pr26} className={linkCls} rel="noopener" target="_blank">【好評発売中】京都ウイスキーミズナラ＆シェリーカスク</a>」（共同通信PRワイヤー・2026年1月20日）</li>
            <li>京都酒造株式会社「<a href={off.pr21} className={linkCls} rel="noopener" target="_blank">【京都初のウイスキー蒸溜所 京みやこ蒸溜所から発売開始】</a>」（共同通信PRワイヤー・2021年3月19日）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/shindo-whisky-teika/" className={linkCls}>SHINDO ウイスキーの定価</Link></li>
              <li><Link href="/articles/takazo-whisky-teika/" className={linkCls}>高藏 ウイスキーの定価</Link></li>
              <li><Link href="/articles/hidatakayama-whisky-teika/" className={linkCls}>飛騨高山 ウイスキーの定価</Link></li>
              <li><Link href="/articles/yoshidadenzai-whisky-teika/" className={linkCls}>吉田電材 ウイスキーの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
