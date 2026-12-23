import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-15 新規「天鏡 ウイスキー」定価の受け皿（kw-expansion jwic・深夜02時の回・手書き＝週次再生成の対象外）。
// sankei-whisky-teika・hamaie-whisky-teika と同じ定価型（英国製造の原酒を含む＝ジャパニーズではない旨を明記）。
// 価格は天鏡株式会社の PR TIMES のみ（2026-12-15 確認）:
//   000000012.000167236（2026/5/15）＝KAZE Founder's Reserve LEGACY 700ml・本体価格 7,500円（税込 8,250円）・原料原産地 英国製造・2025年初夏発売・TWSC2026 最高金賞（度数の記載なし）。
//   000000016.000167236（2026/9/10）＝KAZE 921 FIRST EDITION 2026 700ml・61.7%・本体価格 25,000円（税込 27,500円）・921本・2026/9/21・天鏡オンラインショップ／ゆっ蔵。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。200ml は除外。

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
const fetchedAt = Y["lg"]?.fetched_at ?? "2026-12-15";
const rawN = Y["lg"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "lg", name: "KAZE Founder's Reserve LEGACY", spec: "700ml", n: "記載なし", price: "8,250円（税抜7,500円）", rel: "2025年初夏", src: "pr12" },
  { key: "k921", name: "KAZE 921 FIRST EDITION 2026", spec: "700ml・61.7%", n: "921本", price: "27,500円（税抜25,000円）", rel: "2026年9月21日", src: "pr16" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "天鏡 ウイスキーの定価｜天鏡蒸溜所「KAZE」LEGACY 8,250円・KAZE 921 27,500円（税込）",
  description: "福島県磐梯町の天鏡蒸溜所が出すブレンデッドウイスキー「KAZE」の価格を、運営会社の発表でまとめました。Founder's Reserve LEGACYは8,250円、KAZE 921 FIRST EDITION 2026は27,500円（いずれも税込・700ml）です。",
  alternates: { canonical: "/articles/tenkyo-whisky-teika/" },
};

const faqs = [
  {
    q: "天鏡 ウイスキーの定価はいくらですか？",
    a: "天鏡株式会社の発表では、KAZE Founder's Reserve LEGACY（700ml）は本体価格7,500円（税込8,250円）、KAZE 921 FIRST EDITION 2026（700ml・61.7%）は本体価格25,000円（税込27,500円）です。",
  },
  {
    q: "KAZE 921 は何本限定ですか？",
    a: "921本限定です。2026年9月21日から、天鏡オンラインショップと蒸溜所内の直売所「ゆっ蔵」で販売されました。",
  },
  {
    q: "ジャパニーズウイスキーですか？",
    a: "原料原産地は、どちらの商品も英国製造のモルトウイスキーとグレーンウイスキーと表示されています。スコットランドで蒸留したニューメイクを会津で熟成させたブレンデッドウイスキーで、国内蒸留の原酒だけを使うジャパニーズウイスキーとは異なります。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、700mlの Founder's Reserve LEGACY が${range(Y["lg"])}（${Y["lg"]?.filtered_n ?? 0}件）でした。20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. KAZE の価格" },
  { id: "line", label: "2. KAZE の原酒とソレラシステム" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function TenkyoWhiskyTeikaPage() {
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
            <li><span className="text-foreground">天鏡 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">天鏡 ウイスキーの定価｜天鏡蒸溜所 KAZE の価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>KAZE Founder’s Reserve LEGACY は8,250円（税込）</strong>です（700ml・本体価格7,500円）。</li>
              <li><strong>KAZE 921 FIRST EDITION 2026 は27,500円（税込）</strong>です（700ml・61.7%・921本）。</li>
              <li>原料原産地は「英国製造」と表示されたブレンデッドウイスキーで、会津（福島県）で熟成されています。</li>
              <li>価格は運営会社 天鏡株式会社の発表（PR TIMES・2026年5月15日・9月10日）の記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. KAZE の価格</h2>
          <p>
            「天鏡 ウイスキー」で探されているのは、福島県耶麻郡磐梯町の天鏡蒸溜所が出しているブレンデッドウイスキー「KAZE（カゼ）」です。運営会社の天鏡株式会社が発表した2本の価格は次のとおりです。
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
            ※価格は天鏡株式会社の発表（PR TIMES）の記載で、「本体価格」と税込価格が併記されています。Founder’s Reserve LEGACY の発表には度数と本数の記載がありません（{off.checked_at}確認）。
          </p>
          <p>
            Founder’s Reserve LEGACY は約4年の歳月を経て2025年初夏に発売されたと説明されています。2026年5月には、東京ウイスキー＆スピリッツコンペティション（TWSC）2026で最高金賞を受賞しました。天鏡蒸溜所として初めての出品だったと発表されています。
          </p>
          <p>
            KAZE 921 は、創業者の誕生日である9月21日に毎年発売されるシリーズで、2026年が最初の回です。2つのペドロ・ヒメネス・シェリー樽の原酒を核に、KAZE のソレラシステムの原酒とヴァッティングした921本限定の商品で、天鏡オンラインショップと蒸溜所内の直売所「ゆっ蔵」で販売されました。2本の価格差は19,250円です。
          </p>

          <h2 id="line">2. KAZE の原酒とソレラシステム</h2>
          <p>
            発表によると、天鏡蒸溜所は蒸溜所の完成前から会津での熟成を試してきました。スコットランドの3つの蒸溜所からニューメイクスピリッツを調達し、58種類の樽に計189樽を仕込んで熟成させています。それぞれの樽から少量ずつ取り分けた原酒を、独自の「KAZE ソレラシステム」に組み込んで造るのが KAZE の特徴です。
          </p>
          <p>
            表示上の原料原産地は、Founder’s Reserve LEGACY が「英国製造（グレーンウイスキー、モルトウイスキー）」、KAZE 921 が「英国製造（モルトウイスキー、グレーンウイスキー）」です。国内で蒸留した原酒だけを使うジャパニーズウイスキーとは区別して見てください。
          </p>
          <p>
            KAZE 921 は、ラベルに会津の出ヶ原和紙と会津産大麦の麦わらを使い、活版印刷で仕上げています。コルクには会津漆塗りの「石目塗」が施され、化粧箱に入っています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「KAZE ウイスキー」「天鏡 ウイスキー」「天鏡蒸溜所」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。200mlの小容量ボトルは除き、700mlだけを数えています。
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
            取得時点で、700mlの Founder’s Reserve LEGACY の落札は1件、KAZE 921 は0件でした。1件では相場とはいえないため、参考として見てください。ほかに200mlの LEGACY の落札が1件ありましたが、容量が異なるため表には入れていません。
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
            <li>天鏡株式会社「<a href={off.pr16} className={linkCls} rel="noopener" target="_blank">天鏡蒸溜所、創業者の誕生日にリリース「KAZE 921 FIRST EDITION 2026」9月21日より921本限定販売</a>」（PR TIMES・2026年9月10日・{off.checked_at}確認）</li>
            <li>天鏡株式会社「<a href={off.pr12} className={linkCls} rel="noopener" target="_blank">天鏡蒸溜所「KAZE Founder’s Reserve LEGACY」東京ウイスキー&スピリッツコンペティション2026最高金賞受賞</a>」（PR TIMES・2026年5月15日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/sankei-whisky-teika/" className={linkCls}>燦景 ウイスキーの価格</Link></li>
              <li><Link href="/articles/963-whisky-teika/" className={linkCls}>963 ウイスキーの定価</Link></li>
              <li><Link href="/articles/hamaie-whisky-teika/" className={linkCls}>濱家 ウイスキーの定価</Link></li>
              <li><Link href="/articles/hidatakayama-whisky-teika/" className={linkCls}>飛騨高山 ウイスキーの定価</Link></li>
              <li><Link href="/articles/kameda-distillery-whisky/" className={linkCls}>新潟亀田蒸溜所のウイスキー</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
