import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-14 新規「嘉之助 ハイボール」価格の受け皿（kw-expansion jpwhisky・深夜04時の回・手書き＝週次再生成の対象外）。
// 定価型（gen.py）。缶の価格表示の考え方は wild-turkey-highball-can と同じ（発表元の価格のみ）。
// 価格は嘉之助蒸溜所（小正嘉之助蒸溜所株式会社）の共同通信PRワイヤー 202604147424（2026/4/15）のみ（2026-12-14 確認）:
//   嘉之助シングルモルト ハイボール 350ml・9%・品目 ウイスキー（発泡性）・ローソン標準価格 660円（税込）・2026/4/28 発売・ローソン限定（ローソンストア100除く・約14,000店）
//   販売者 Jリカー・製造所 株式会社チェリオ中部／嘉之助シングルモルト 200ml・48%・ローソン標準価格 2,970円（税込）・ローソン先行販売
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。缶は単品の落札がない（3缶セット1件のみ＝表に入れない）。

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
const fetchedAt = Y["mini"]?.fetched_at ?? "2026-12-14";
const rawN = Y["mini"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: null, name: "嘉之助シングルモルト ハイボール 350ml", spec: "350ml・9%", n: "—", price: "660円", rel: "2026年4月28日", src: "pr" },
  { key: "mini", name: "嘉之助シングルモルト ミニボトル 200ml", spec: "200ml・48%", n: "—", price: "2,970円", rel: "2026年4月28日", src: "pr" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "嘉之助 ハイボールの定価｜嘉之助シングルモルト ハイボール350mlはローソン標準価格660円（税込）",
  description: "嘉之助蒸溜所初のハイボール缶「嘉之助シングルモルト ハイボール 350ml」の価格を蒸溜所の発表でまとめました。ローソン限定で2026年4月28日に発売され、ローソン標準価格は660円（税込）です。同時に出た200mlのミニボトルは2,970円です。",
  alternates: { canonical: "/articles/kanosuke-highball-teika/" },
};

const faqs = [
  {
    q: "嘉之助 ハイボールの値段はいくらですか？",
    a: "嘉之助蒸溜所の発表では、「嘉之助シングルモルト ハイボール 350ml」のローソン標準価格は660円（税込）です。",
  },
  {
    q: "どこで買えますか？",
    a: "全国の酒類を扱うローソン（ローソンストア100を除く）で、ローソン限定商品として2026年4月28日から販売されています。",
  },
  {
    q: "アルコール度数と中身は何ですか？",
    a: "アルコール分は9%で、原材料はモルト（モルトウイスキー）と炭酸です。品目は「ウイスキー（発泡性）」と記載されています。",
  },
  {
    q: "ミニボトルの値段はいくらですか？",
    a: "同時に展開された「嘉之助シングルモルト」200ml（48%）は、ローソン標準価格2,970円（税込）です。",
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
  { id: "teika", label: "1. 嘉之助シングルモルト ハイボールの価格" },
  { id: "line", label: "2. ハイボール缶の中身とミニボトル" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function KanosukeHighballTeikaPage() {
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
            <li><span className="text-foreground">嘉之助 ハイボールの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">嘉之助 ハイボールの定価｜嘉之助シングルモルト ハイボール缶の価格と販売店</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>嘉之助シングルモルト ハイボール 350mlのローソン標準価格は660円（税込）</strong>です（アルコール分9%）。</li>
              <li>2026年4月28日に、全国の酒類を扱うローソン（ローソンストア100を除く）でローソン限定商品として発売されました。</li>
              <li>同時に<strong>嘉之助シングルモルトの200mlミニボトル（48%）が2,970円（税込）</strong>で展開されました。</li>
              <li>価格は嘉之助蒸溜所が発売前に配信したプレスリリースの記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 嘉之助シングルモルト ハイボールの価格</h2>
          <p>
            「嘉之助 ハイボール」は、鹿児島県日置市の嘉之助蒸溜所（小正嘉之助蒸溜所株式会社）が出した、ブランド初のハイボール缶「嘉之助シングルモルト ハイボール 350ml」です。発売時のリリースに載っている価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>ローソン標準価格（税込）</th><th>発売</th></tr>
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
            ※価格・発売日は嘉之助蒸溜所のプレスリリース（2026年4月15日・共同通信PRワイヤー）の「ローソン標準価格」です。ローソン以外の店の価格は、各店の表示をご確認ください（{off.checked_at}確認）。
          </p>
          <p>
            リリースによると、ハイボール缶とミニボトルはどちらも全国の酒類取扱いローソン店舗（約14,000店・2026年3月末時点、「ローソンストア100」を除く）で販売されます。ハイボール缶はローソン限定、ミニボトルはローソンでの先行販売と書かれています。
          </p>
          <p>
            660円は350ml缶としては高めの価格ですが、中身はシングルモルトウイスキーと炭酸だけで、アルコール分は9%です。ミニボトルの2,970円は、700mlの定番ボトルを手に取る前に味を確かめたい人向けのサイズとして案内されています。
          </p>

          <h2 id="line">2. ハイボール缶の中身とミニボトル</h2>
          <p>
            製品情報では、ハイボール缶の品目は「ウイスキー（発泡性）」、原材料名は「モルト、炭酸」、原料原産地名は「国内製造（モルトウイスキー）」です。エネルギーは100mlあたり51kcalで、販売者はJリカー、製造所は株式会社チェリオ中部と記載されています。
          </p>
          <p>
            嘉之助蒸溜所は、焼酎蔵の小正醸造の4代目・小正芳嗣氏が2017年に開いた蒸溜所です。ベースになっている定番品「嘉之助シングルモルト」は、焼酎のリチャー樽で熟成した原酒をキーモルトにしていて、リリースではサンフランシスコ・ワールド・スピリッツ・コンペティションで3年連続のゴールドを受けたと紹介されています。
          </p>
          <p>
            パッケージには、蒸溜所のある日置市・吹上浜の夕日の風景がデザインされています。リリースでは、発売にあわせてBSフジ「ウイスキペディア」で2026年5月3日・10日に新商品の背景を紹介する放送予定も案内されていました。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「嘉之助 ハイボール」「嘉之助 200ml」「嘉之助 缶」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。ハイボール缶は単品での落札がなく、3缶セットが1件あっただけのため、表にはミニボトル（200ml・48%）だけを載せています。蒸溜所限定・ニューボーン・コンポーネントシリーズなどの別の200mlや、セットの出品は除いています。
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
            嘉之助シングルモルトの200mlミニボトルは、1,100円台〜2,000円の落札で、ローソン標準価格2,970円を下回っていました。件数が少ないため、中央値は出していません。
          </p>
          <p>
            ハイボール缶は日常的に飲まれる商品で、オークションでの取引はほとんどありません。買取店の多くはボトルのウイスキーを主な対象としているため、缶の買取可否は各店にご確認ください。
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
            <li>嘉之助蒸溜所「<a href={off.pr} className={linkCls} rel="noopener" target="_blank">KANOSUKE初のハイボール缶をローソン限定で、2026年4月28日（火）より全国発売</a>」（共同通信PRワイヤー・2026年4月15日）</li>
            <li>嘉之助蒸溜所 <a href={off.home} className={linkCls} rel="noopener" target="_blank">公式サイト</a>（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/kanosuke-kaitori/" className={linkCls}>嘉之助の買取相場</Link></li>
              <li><Link href="/articles/kanosuke-artist-edition/" className={linkCls}>嘉之助 アーティストエディション</Link></li>
              <li><Link href="/articles/wild-turkey-highball-can/" className={linkCls}>ワイルドターキー ハイボール缶の定価</Link></li>
              <li><Link href="/articles/amahagan-highball-teika/" className={linkCls}>アマハガン ハイボール缶の定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
