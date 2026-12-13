import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-13 新規「三郎丸 龍虎」定価の受け皿（kw-expansion jpwhisky・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は発売時のリリースのみ（2026-12-13 確認）:
//   ・若鶴酒造 PR TIMES 2026/6/11（000000186.000031708）＝三郎丸 龍虎 ～DOUBLE DISTILLERY～ SABUROMARU×KANOSUKE ブレンデッドモルト・ジャパニーズウイスキー 700ml・50%・希望小売価格 22,000円（税込）・2026/6/18 数量限定発売・公式オンラインは抽選（6/11〜6/17）
//     2本セット（龍虎＋嘉之助コラボ01）44,000円（税込）・60セット・大正蔵ショップ
//   ・嘉之助蒸溜所 共同通信PRワイヤー 2026/6/11＝嘉之助コラボレーションシリーズ01 KANOSUKE×SABUROMARU 700ml・50%・22,000円（税込）・2026/6/18
//   税抜は当サイトの計算（消費税10%）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。2本セット・他銘柄との詰め合わせは除外。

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
const fetchedAt = Y["ryuko"]?.fetched_at ?? "2026-12-13";
const rawN = Y["ryuko"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "ryuko", name: "三郎丸 龍虎 ～DOUBLE DISTILLERY～ SABUROMARU×KANOSUKE", spec: "700ml・50%", n: "—", price: "22,000円（税込）", rel: "2026年6月18日", src: "pr_ryuko" },
  { key: "k01", name: "嘉之助コラボレーションシリーズ01 KANOSUKE×SABUROMARU", spec: "700ml・50%", n: "—", price: "22,000円（税込）", rel: "2026年6月18日", src: "pr_k01" },
  { key: null, name: "SABUROMARU×KANOSUKE コラボレーション2本セット", spec: "700ml×2本", n: "60セット", price: "44,000円（税込）", rel: "—", src: "pr_ryuko" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "三郎丸 龍虎の定価｜22,000円（税込）・700ml 50% と嘉之助コラボ01・ヤフオクの落札中央値",
  description: "三郎丸蒸留所（若鶴酒造）と嘉之助蒸溜所の初コラボ「三郎丸 龍虎 ～DOUBLE DISTILLERY～」の希望小売価格は22,000円（税込）、2026年6月18日発売です。対になる嘉之助コラボレーションシリーズ01の価格と、ヤフオクの落札中央値をまとめました。",
  alternates: { canonical: "/articles/saburomaru-ryuko-teika/" },
};

const faqs = [
  {
    q: "三郎丸 龍虎の定価はいくらですか？",
    a: "若鶴酒造の発表では、三郎丸 龍虎 ～DOUBLE DISTILLERY～ SABUROMARU×KANOSUKE（700ml・50%）の希望小売価格は22,000円（税込）です。",
  },
  {
    q: "いつ発売されましたか？",
    a: "2026年6月18日に数量限定で発売されました。若鶴酒造の公式オンラインショップでは、6月11日〜17日に抽選の申し込みを受け付けました。",
  },
  {
    q: "嘉之助コラボレーションシリーズ01とは何が違いますか？",
    a: "同じ原酒交換から生まれた対の商品です。龍虎は三郎丸のヘビリーピーテッド原酒が主体、嘉之助コラボ01は嘉之助のメローな原酒が主体です。どちらも700ml・50%・22,000円（税込）です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、龍虎の落札中央値は${ok(Y["ryuko"]) ? yenFmt(Y["ryuko"].median as number) : "—"}（${Y["ryuko"]?.filtered_n ?? 0}件）、嘉之助コラボ01は${ok(Y["k01"]) ? yenFmt(Y["k01"].median as number) : "—"}（${Y["k01"]?.filtered_n ?? 0}件）でした。`,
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
  { id: "teika", label: "1. 三郎丸 龍虎の定価と商品情報" },
  { id: "line", label: "2. 龍虎と嘉之助コラボ01の違い" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function SaburomaruRyukoTeikaPage() {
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
            <li><span className="text-foreground">三郎丸 龍虎の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">三郎丸 龍虎の定価｜三郎丸×嘉之助 DOUBLE DISTILLERYの価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>三郎丸 龍虎 ～DOUBLE DISTILLERY～ の希望小売価格は22,000円（税込）</strong>です（700ml・50%・税抜20,000円は当サイト計算）。</li>
              <li>2026年6月18日に数量限定で発売され、若鶴酒造の公式オンラインショップは抽選販売でした。</li>
              <li>同時に嘉之助蒸溜所から「嘉之助コラボレーションシリーズ01」（22,000円・税込）が出ています。</li>
              <li>価格は若鶴酒造・嘉之助蒸溜所の発売時のプレスリリースによります（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 三郎丸 龍虎の定価と商品情報</h2>
          <p>
            「三郎丸 龍虎」は、富山県砺波市の三郎丸蒸留所（若鶴酒造株式会社）が、鹿児島県日置市の嘉之助蒸溜所と原酒を交換して造ったブレンデッドモルト・ジャパニーズウイスキーです。両蒸留所の発売時の発表で確認できた価格を一覧にしました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>希望小売価格</th><th>発売</th></tr>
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
            ※龍虎と2本セットは若鶴酒造のプレスリリース（PR TIMES・2026年6月11日）、嘉之助コラボレーションシリーズ01は嘉之助蒸溜所のプレスリリース（共同通信PRワイヤー・2026年6月11日）の記載です。2本セットは若鶴酒造 大正蔵ショップでの販売とされています。
          </p>
          <p>
            龍虎は国内の直営店・オンラインと海外で販売され、若鶴酒造の公式オンラインショップ「私と、ALC.」では2026年6月11日〜17日に抽選の申し込みを受け付けました。嘉之助コラボ01も公式オンラインショップは抽選販売で、嘉之助蒸溜所のショップでは龍虎との2本セットが販売されました。
          </p>

          <h2 id="line">2. 龍虎と嘉之助コラボ01の違い</h2>
          <p>
            三郎丸蒸留所はヘビリーピーテッドのスモーキーな原酒、嘉之助蒸溜所はノンピートのメローな原酒を特徴とする蒸留所で、どちらも2017年から本格的にウイスキー造りに取り組んできたと発表されています。龍虎は、三郎丸のヘビリーピーテッドモルトをバーボン樽や焙煎樽などで熟成した原酒に、嘉之助のノンピート・バーボン樽熟成原酒をバッティングしたもので、三郎丸のスモーキーさが軸になっています。
          </p>
          <p>
            嘉之助コラボレーションシリーズ01は、同じ原酒交換から生まれた「対」の商品で、テーマは「Mellow Meets Peated」です。嘉之助のやわらかな酒質を主体に、三郎丸のピート香を重ねたもので、度数・容量・価格は龍虎と同じ700ml・50%・22,000円（税込）です。ラベルの龍と虎の絵は金沢市のアマヤギ堂ジュン氏によるものと紹介されています。
          </p>
          <p>
            三郎丸蒸留所の他の商品は<Link href="/articles/saburomaru-gyokuto/" className={linkCls}>三郎丸 玉兎の定価</Link>や<Link href="/articles/saburomaru-guilty-gear/" className={linkCls}>三郎丸 ギルティギアの定価</Link>、嘉之助蒸溜所の商品は<Link href="/articles/kanosuke-kaitori/" className={linkCls}>シングルモルト嘉之助の買取相場</Link>で扱っています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「三郎丸 龍虎」「龍虎 ウイスキー」「SABUROMARU KANOSUKE」「嘉之助 三郎丸」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本セット、他の銘柄との詰め合わせ、キーワードを並べただけの出品は除いています。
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
            龍虎は落札が20件を超え、中央値は希望小売価格（22,000円）を上回っていました。発売直後の6月中旬〜下旬は28,000〜35,000円の落札が多く、夏以降は2万円台前半〜半ばに落ち着いています。対の嘉之助コラボ01は中央値が希望小売価格を下回り、同じ価格で出た2本でも落札額に差が出ています。
          </p>
          <p>
            2本セットの落札は4万円台が中心です。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>若鶴酒造「<a href={off.pr_ryuko} className={linkCls} rel="noopener" target="_blank">三郎丸蒸留所×嘉之助蒸溜所 初コラボレーション「三郎丸 龍虎」発売</a>」（PR TIMES・2026年6月11日）</li>
            <li>嘉之助蒸溜所「<a href={off.pr_k01} className={linkCls} rel="noopener" target="_blank">「嘉之助コラボレーションシリーズ」が始動、「01 KANOSUKE×SABUROMARU」が数量限定発売</a>」（共同通信PRワイヤー・2026年6月11日）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/saburomaru-gyokuto/" className={linkCls}>三郎丸 玉兎の定価</Link></li>
              <li><Link href="/articles/saburomaru-emperor-teika/" className={linkCls}>三郎丸Ⅳ THE EMPEROR（エンペラー）の定価</Link></li>
              <li><Link href="/articles/saburomaru-guilty-gear/" className={linkCls}>三郎丸 ギルティギアの定価</Link></li>
              <li><Link href="/articles/kanosuke-kaitori/" className={linkCls}>シングルモルト嘉之助の買取相場</Link></li>
              <li><Link href="/articles/far-east-of-peat/" className={linkCls}>ファーイーストオブピートの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
