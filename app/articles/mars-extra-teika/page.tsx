import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-12 新規「マルス エクストラ」定価の受け皿（kw-expansion whisky-lab・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は製造元・本坊酒造の商品ページのみ（2026-12-12 確認）:
//   マルス エクストラ 1800ml・瓶・37%・希望小売価格 2,970円（税込）・JAN 4976881520172。
//   品目 ウイスキー・ブレンデッド、原材料 モルト・グレーン、原料原産地 国内製造（グレーンスピリッツ）、製造所 鹿児島工場。
//   商品ページの「公開日 1993.01.04」はページの公開日＝発売日としては書かない。
//   ヤフオクは n=1＝中央値なし。261円の出品は価格フィルタ（500円未満）で除外。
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
const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const ok = (a: Agg | undefined): boolean => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const y = Y["1800"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-12";

const P = 2970; // 希望小売価格（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "マルス エクストラの定価｜一升瓶1800ml 希望小売価格2,970円（税込）とヤフオクの落札",
  description: "本坊酒造の一升瓶ウイスキー「マルス エクストラ」の定価は、商品ページで1800ml・37%・希望小売価格2,970円（税込）です。原材料・製造所、同社のブレンデッドとの価格の比較、ヤフオクでの落札をまとめています。",
  alternates: { canonical: "/articles/mars-extra-teika/" },
};

const faqs = [
  {
    q: "マルス エクストラの定価はいくらですか？",
    a: `本坊酒造の商品ページでは、1800ml（瓶・37%）の希望小売価格は${yenFmt(P)}（税込）です。商品ページに載っている容量は1800mlの1種類だけです。`,
  },
  {
    q: "どこで造られていますか？",
    a: "商品ページの製造所は鹿児島工場です。同じマルスのブランドでも、長野県のマルス駒ヶ岳蒸溜所が製造所と書かれている「マルスウイスキー 信州」「ツインアルプス」とは製造所が異なります。",
  },
  {
    q: "原料原産地の「グレーンスピリッツ」とは何ですか？",
    a: "商品ページの原料原産地には「国内製造（グレーンスピリッツ）」と書かれています。原材料はモルト・グレーンで、品目はウイスキー、タイプはブレンデッドです。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した1800mlの落札中央値は${med}（n=${y.filtered_n}件）でした。`
      : `当サイトの集計（${fetchedAt}）では1800mlの単品は${y?.filtered_n ?? 0}件（${range(y)}）で、20件に届かないため中央値は出していません。`,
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
  { id: "teika", label: "1. マルス エクストラの定価（1800ml）" },
  { id: "spec", label: "2. 原材料と製造所" },
  { id: "hikaku", label: "3. マルスのブレンデッドとの価格の比較" },
  { id: "souba", label: "4. ヤフオクでの落札" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function MarsExtraTeikaPage() {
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
            <li><span className="text-foreground">マルス エクストラの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">マルス エクストラの定価｜一升瓶1800mlの希望小売価格</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>マルス エクストラの希望小売価格は<strong>1800ml {yenFmt(P)}（税込）</strong>です（本坊酒造の商品ページ、{off.checked_at}確認）。</li>
              <li>アルコール分37%のブレンデッドウイスキーで、製造所は鹿児島工場です。</li>
              <li>ヤフオクの1800ml単品の落札は{y?.filtered_n ?? 0}件（{range(y)}）と少なく、中央値は出していません。</li>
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

          <h2 id="teika">1. マルス エクストラの定価（1800ml）</h2>
          <p>
            「マルス エクストラ」は、本坊酒造が「マルスの一升瓶ウイスキー」として紹介しているブレンデッドウイスキーです。
            商品ページでは「地ウイスキーの西の雄と呼ばれたマルスのロングセラー」と説明されています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>容器・度数</th><th>希望小売価格（税込）</th><th>JANコード</th><th>100mlあたり（当サイト計算）</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1800ml</strong></td><td>瓶・37%</td><td>2,970円</td><td>4976881520172</td><td>165円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※本坊酒造「マルス エクストラ」商品ページより（{off.checked_at}確認）。発売日・価格改定日は記載がないため掲載していません。
          </p>

          <h2 id="spec">2. 原材料と製造所</h2>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>品目・タイプ</th><td>ウイスキー・ブレンデッド</td></tr>
                <tr><th>原材料</th><td>モルト、グレーン</td></tr>
                <tr><th>原料原産地</th><td>国内製造（グレーンスピリッツ）</td></tr>
                <tr><th>製造所</th><td>鹿児島工場</td></tr>
                <tr><th>製造者</th><td>本坊酒造株式会社</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            本坊酒造のマルスウイスキーのブランドページによると、同社は1949年に鹿児島でウイスキー製造免許を取得してウイスキーの製造を始めました。
            エクストラの製造所が鹿児島工場と書かれているのは、長野県のマルス駒ヶ岳蒸溜所が製造所の「マルスウイスキー 信州」などと異なる点です。
            度数も37%と、ツインアルプス・信州（いずれも40%）より低めです。
          </p>

          <h2 id="hikaku">3. マルスのブレンデッドとの価格の比較</h2>
          <p>本坊酒造の商品ページに載っている希望小売価格（税込）を、100mlあたりで並べました（100mlあたりは当サイトの計算）。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>希望小売価格（税込）</th><th>100mlあたり</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>マルス エクストラ</strong></td><td>1800ml・37%</td><td>2,970円</td><td>165円</td></tr>
                <tr><td><Link href="/articles/mars-twin-alps-teika/" className={linkCls}>ツインアルプス</Link></td><td>750ml・40%</td><td>2,068円</td><td>約276円</td></tr>
                <tr><td><Link href="/articles/mars-whisky-shinshu-teika/" className={linkCls}>マルスウイスキー 信州</Link></td><td>720ml・40%</td><td>1,650円</td><td>約229円</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            容量あたりでは、一升瓶のエクストラが3商品の中でもっとも低い価格です。
            一方で1本の金額は小さいため、売る場合は送料や手数料の割合が大きくなり、他のお酒とまとめて査定に出すほうが手間に見合いやすい商品です。
          </p>

          <h2 id="souba">4. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「マルス エクストラ」「マルスエクストラ」で検索し、重複を除いた{y?.raw_n}件のタイトルを確認しました。
            500円未満で終了した1件を除くと、1800mlの単品は{y?.filtered_n ?? 0}件でした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>マルス エクストラ</strong>（1800ml・37%）</td>
                    <td>{med ?? "データ不足（n<20）"}</td>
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

          <h2 id="faq">5. よくある質問</h2>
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

          <h2 id="sources">6. 出典・集計方法</h2>
          <ul className="text-sm">
            <li>本坊酒造「<a href={off.hombo_extra} className={linkCls} rel="noopener" target="_blank">マルス エクストラ</a>」商品ページ（{off.checked_at}確認）</li>
            <li>本坊酒造「<a href={off.hombo_marswhisky} className={linkCls} rel="noopener" target="_blank">マルスウイスキー</a>」ブランドページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/mars-twin-alps-teika/" className={linkCls}>ツインアルプスの定価</Link></li>
              <li><Link href="/articles/mars-whisky-shinshu-teika/" className={linkCls}>マルスウイスキー 信州の定価</Link></li>
              <li><Link href="/articles/mars-komagatake-kaitori/" className={linkCls}>マルス駒ヶ岳の買取価格</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
