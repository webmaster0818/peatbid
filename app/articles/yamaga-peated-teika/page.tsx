import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-12 新規「山鹿 ピーテッド」定価の受け皿（kw-expansion whisky-lab・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は製造元・山鹿蒸溜所の PR TIMES リリースのみ（2026-12-12 確認）:
//   2026/6/11 000000013.000162423＝シングルモルトジャパニーズウイスキー山鹿ピーテッド 2026 Edition 700ml・55%・参考小売価格 11,000円（税込）・2026/7/3 全国発売・蒸溜所初のピーテッドタイプ
//   比較用：2025/9/17 000000002＝山鹿ザ・ファースト 58%・希望小売価格 14,850円（税込）／2026/8/17 000000014＝山鹿 2026 Edition（ノンピート）55%・参考小売価格 11,000円（税込）
//   販売本数・フェノール値（ppm）はリリースに記載なし＝書かない。税抜額もリリースにないため書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。ザ・ファースト・ニューボーン（375ml）・他銘柄とのセットは除外。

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
const y = Y["peated"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-12";

const P = 11000; // 参考小売価格（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "山鹿ピーテッド 2026 Editionの定価｜参考小売価格11,000円（税込）とヤフオクの落札",
  description: "熊本・山鹿蒸溜所の初のピーテッドタイプ「山鹿ピーテッド 2026 Edition」の定価は、発売時のリリースで700ml 11,000円（税込・参考小売価格）です。度数・発売日・味わいの説明と、ヤフオクでの落札中央値をまとめています。",
  alternates: { canonical: "/articles/yamaga-peated-teika/" },
};

const faqs = [
  {
    q: "山鹿ピーテッドの定価はいくらですか？",
    a: `山鹿蒸溜所が2026年6月11日に出したリリースでは、「山鹿ピーテッド 2026 Edition」は700ml・アルコール分55%で、参考小売価格は${yenFmt(P)}（税込）です。`,
  },
  {
    q: "いつ発売されましたか？",
    a: "2026年7月3日に全国で発売されました。リリースでは、山鹿蒸溜所で初めてのピーテッドタイプのシングルモルトと説明されています。販売本数の記載はありません。",
  },
  {
    q: "山鹿ザ・ファーストとは何が違いますか？",
    a: "ザ・ファーストはノンピートで58%・希望小売価格14,850円（税込）、ピーテッド 2026 Editionはピーテッドで55%・参考小売価格11,000円（税込）です。リリースでは、ピーテッドもザ・ファーストの系譜を継ぐ製品と位置づけられています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した700mlの落札中央値は${med}（n=${y.filtered_n}件）で、参考小売価格の${yenFmt(P)}を下回っていました。`
      : `当サイトの集計（${fetchedAt}）では700mlの単品は${y?.filtered_n ?? 0}件（範囲${range(y)}）で、20件に届かないため中央値は出していません。`,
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
  { id: "teika", label: "1. 山鹿ピーテッド 2026 Editionの定価" },
  { id: "compare", label: "2. ザ・ファースト・2026 Editionとの違い" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function YamagaPeatedTeikaPage() {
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
            <li><span className="text-foreground">山鹿ピーテッドの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">山鹿ピーテッド 2026 Editionの定価｜山鹿蒸溜所初のピーテッド</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>山鹿ピーテッド 2026 Editionの参考小売価格は<strong>700ml {yenFmt(P)}（税込）</strong>です（山鹿蒸溜所の2026年6月11日のリリース）。</li>
              <li>2026年7月3日に全国発売された、山鹿蒸溜所で初めてのピーテッドタイプです。度数は55%です。</li>
              <li>ヤフオクの700ml単品の落札中央値は{med ?? "データ不足"}（n={y?.filtered_n ?? 0}件）でした。</li>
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

          <h2 id="teika">1. 山鹿ピーテッド 2026 Editionの定価</h2>
          <p>
            「山鹿ピーテッド 2026 Edition」は、熊本県山鹿市の山鹿蒸溜所が出したシングルモルトジャパニーズウイスキーです。
            2025年の「山鹿ザ・ファースト」に続く製品で、リリースでは「甘味・辛味・苦味」の均整がとれた“山鹿らしいピーテッド”を表現したと説明されています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>製品名</th><td>シングルモルトジャパニーズウイスキー 山鹿ピーテッド 2026 Edition</td></tr>
                <tr><th>容量・度数</th><td>700ml・55%</td></tr>
                <tr><th>参考小売価格</th><td><strong>{yenFmt(P)}（税込）</strong></td></tr>
                <tr><th>発売日・販売エリア</th><td>2026年7月3日・全国</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※山鹿蒸溜所の PR TIMES リリース（2026年6月11日）より（{off.checked_at}確認）。販売本数・ピートの強さ（フェノール値）・税抜価格はリリースに記載がないため掲載していません。
          </p>
          <p>
            リリースの特徴欄では、バニラの香りにフィナンシェの甘香ばしさとマーマレードのような香りが重なり、奥でスモーキーな香りが全体を引き上げると書かれています。
            フィニッシュはレモンピールチョコレートを思わせる甘苦さに穏やかなピートが重なる、とされています。
            リリースは「ピートビギナーから愛好家まで」と、強いピートを前面に出す製品ではない書き方です。
          </p>

          <h2 id="compare">2. ザ・ファースト・2026 Editionとの違い</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>製品</th><th>タイプ</th><th>発売日</th><th>度数</th><th>価格（税込）</th></tr>
              </thead>
              <tbody>
                <tr><td><Link href="/articles/yamaga-the-first-teika/" className={linkCls}>山鹿ザ・ファースト</Link></td><td>ノンピート</td><td>2025/10/4</td><td>58%</td><td>14,850円（希望小売価格）</td></tr>
                <tr><td><strong>山鹿ピーテッド 2026 Edition</strong></td><td>ピーテッド</td><td>2026/7/3</td><td>55%</td><td>11,000円（参考小売価格）</td></tr>
                <tr><td>山鹿 2026 Edition</td><td>ノンピート</td><td>2026/10/8</td><td>55%</td><td>11,000円（参考小売価格）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※各製品の PR TIMES リリースより。容量はいずれも700ml。</p>
          <p>
            ピーテッド 2026 Editionは、同じ年の秋に出たノンピートの山鹿 2026 Editionと度数・価格が同じです。
            8,600本の数量限定だったザ・ファーストと比べると、価格は3,850円低く、度数も3ポイント低い設定です。
            蒸溜所の限定品（ニューボーンやシングルカスクなど）は全国発売の製品とは別の扱いのため、この表には含めていません。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「山鹿 ウイスキー」「山鹿 ファースト」「山鹿 ピーテッド」「山鹿蒸溜所」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            ピーテッド（Peated）と書かれた700mlの単品だけを残し、ザ・ファースト、375mlのニューボーン、他の銘柄とのセットを除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>山鹿ピーテッド 2026 Edition</strong>（700ml・55%）</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。外れ値は四分位範囲で除いています。
          </p>
          <p>
            落札中央値は{med ?? "—"}で、参考小売価格（11,000円）を下回っていました。
            発売直後の7月は1万円前後の落札が多く、11月以降は7,000円台の落札も出ています。
            定価より高く売れる銘柄ではないため、売る場合は複数の買取店で査定額を比べることをおすすめします。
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
            <li>山鹿蒸溜所「<a href={off.prtimes_peated} className={linkCls} rel="noopener" target="_blank">山鹿ピーテッド 2026 Edition 2026年7月3日全国発売</a>」PR TIMES（2026/6/11・{off.checked_at}確認）</li>
            <li>山鹿蒸溜所「<a href={off.prtimes_first} className={linkCls} rel="noopener" target="_blank">山鹿ザ・ファースト 2025年10月4日全国発売</a>」PR TIMES（2025/9/17）</li>
            <li>山鹿蒸溜所「<a href={off.prtimes_2026} className={linkCls} rel="noopener" target="_blank">ノンピートタイプシングルモルトウイスキーの登場</a>」PR TIMES（2026/8/17）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/yamaga-the-first-teika/" className={linkCls}>山鹿ザ・ファーストの定価</Link></li>
              <li><Link href="/articles/mars-the-ya-teika/" className={linkCls}>MARS The Y.A.（屋久島熟成）の定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
