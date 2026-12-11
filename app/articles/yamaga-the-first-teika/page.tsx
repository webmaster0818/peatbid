import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-12 新規「山鹿 ファースト」定価の受け皿（kw-expansion whisky-lab・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は製造元・山鹿蒸溜所の PR TIMES リリースのみ（2026-12-12 確認）:
//   2025/9/17 000000002.000162423＝シングルモルトジャパニーズウイスキー山鹿ザ・ファースト 700ml・58%・希望小売価格 14,850円（税込）・2025/10/4 全国発売・8,600本・3年以上熟成・熊本県初のシングルモルトジャパニーズウイスキー
//   2026/6/11 000000013＝山鹿ピーテッド 2026 Edition 700ml・55%・参考小売価格 11,000円（税込）・2026/7/3 全国発売（初のピーテッド）
//   2026/8/17 000000014＝山鹿 2026 Edition（ノンピート）700ml・55%・参考小売価格 11,000円（税込）・2026/10/8 発売（ザ・ファーストの系譜）
//   2026/5/15 000000010＝ザ・ファースト TWSC 2026 金賞（タイトルのみ確認）
//   リリースの表記は「希望小売価格」（ザ・ファースト）と「参考小売価格」（2026年の2品）で異なる＝そのまま書く。税抜額はリリースにないため書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。ピーテッド・ニューボーン（375ml）・他銘柄とのセットは除外。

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
const y = Y["first"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-12";

const P_FIRST = 14850; // 希望小売価格（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "山鹿ザ・ファーストの定価｜希望小売価格14,850円（税込）とヤフオクの落札",
  description: "熊本・山鹿蒸溜所の「シングルモルトジャパニーズウイスキー山鹿ザ・ファースト」の定価は、発売時のリリースで700ml 14,850円（税込）です。度数・本数・発売日、その後のピーテッド・2026 Editionとの違いと、ヤフオクでの落札をまとめています。",
  alternates: { canonical: "/articles/yamaga-the-first-teika/" },
};

const faqs = [
  {
    q: "山鹿ザ・ファーストの定価はいくらですか？",
    a: `山鹿蒸溜所が2025年9月17日に出したリリースでは、700ml・アルコール分58%で、希望小売価格は${yenFmt(P_FIRST)}（税込）です。`,
  },
  {
    q: "いつ、何本発売されましたか？",
    a: "2025年10月4日に全国で発売され、販売本数は8,600本です。リリースでは、3年以上熟成させた熊本県初のシングルモルトジャパニーズウイスキーと説明されています。",
  },
  {
    q: "その後に出た山鹿のシングルモルトとは何が違いますか？",
    a: "2026年には、初のピーテッドタイプ「山鹿ピーテッド 2026 Edition」（7月3日発売）と、ザ・ファーストの系譜を継ぐノンピートの「山鹿 2026 Edition」（10月8日発売）が出ています。どちらも700ml・55%・参考小売価格11,000円（税込）で、ザ・ファーストより度数と価格が低く設定されています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した700mlの落札中央値は${med}（n=${y.filtered_n}件）でした。`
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
  { id: "teika", label: "1. 山鹿ザ・ファーストの定価" },
  { id: "lineup", label: "2. 2026年の山鹿シングルモルトとの比較" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function YamagaTheFirstTeikaPage() {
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
            <li><span className="text-foreground">山鹿ザ・ファーストの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">山鹿ザ・ファーストの定価｜熊本・山鹿蒸溜所の希望小売価格</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>山鹿ザ・ファーストの希望小売価格は<strong>700ml {yenFmt(P_FIRST)}（税込）</strong>です（山鹿蒸溜所の2025年9月17日のリリース）。</li>
              <li>2025年10月4日に全国発売・8,600本の数量限定で、度数は58%です。</li>
              <li>ヤフオクの700ml単品の落札は{y?.filtered_n ?? 0}件（{range(y)}）で、{med ? `中央値は${med}です` : "20件に届かないため中央値は出していません"}。</li>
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

          <h2 id="teika">1. 山鹿ザ・ファーストの定価</h2>
          <p>
            山鹿蒸溜所は、熊本県山鹿市鹿央町で2021年11月に竣工したモルトウイスキー専門の蒸溜所です。
            「山鹿ザ・ファースト」はこの蒸溜所が初めて出したシングルモルトで、リリースでは日本洋酒酒造組合の基準に沿った、熊本県初のシングルモルトジャパニーズウイスキーと説明されています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>製品名</th><td>シングルモルトジャパニーズウイスキー 山鹿ザ・ファースト</td></tr>
                <tr><th>容量・度数</th><td>700ml・58%</td></tr>
                <tr><th>希望小売価格</th><td><strong>{yenFmt(P_FIRST)}（税込）</strong></td></tr>
                <tr><th>発売日・販売エリア</th><td>2025年10月4日・全国</td></tr>
                <tr><th>販売本数</th><td>8,600本</td></tr>
                <tr><th>熟成</th><td>3年以上</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※山鹿蒸溜所の PR TIMES リリース（2025年9月17日）より（{off.checked_at}確認）。リリースに税抜価格の記載はないため掲載していません。価格改定のリリースは見つかっていません。
          </p>
          <p>
            味わいは、リリースでは「フィナンシェの甘く香ばしい口当たり」から「洋なしコンポート」の風味が広がり、ビターチョコレートの苦みが続くと紹介されています。
            蒸溜所のテーマは、山鹿灯籠踊りを舞う女性の姿をイメージしたウイスキー造りです。
          </p>

          <h2 id="lineup">2. 2026年の山鹿シングルモルトとの比較</h2>
          <p>
            ザ・ファーストの後、山鹿蒸溜所は2026年に2つのシングルモルトを全国発売しています。
            どちらもザ・ファーストより度数が3ポイント低く、価格も3,850円低い設定です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>製品</th><th>発売日</th><th>度数</th><th>価格（税込）</th><th>リリースの表記</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>山鹿ザ・ファースト</strong></td><td>2025/10/4</td><td>58%</td><td>14,850円</td><td>希望小売価格</td></tr>
                <tr><td><Link href="/articles/yamaga-peated-teika/" className={linkCls}>山鹿ピーテッド 2026 Edition</Link></td><td>2026/7/3</td><td>55%</td><td>11,000円</td><td>参考小売価格</td></tr>
                <tr><td>山鹿 2026 Edition（ノンピート）</td><td>2026/10/8</td><td>55%</td><td>11,000円</td><td>参考小売価格</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※各製品の PR TIMES リリースより。容量はいずれも700ml。2026年の2品は販売本数の記載がありません。</p>
          <p>
            山鹿 2026 Edition は、リリースで「山鹿ザ・ファースト」の系譜を継ぐノンピートタイプとされ、ザ・ファーストから引き継いだバーボン樽由来の甘みが特徴と説明されています。
            ピーテッド 2026 Edition は蒸溜所で初めてのピーテッドタイプです。
            ザ・ファーストだけが本数を公表した数量限定品で、度数も3品の中でいちばん高くなっています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「山鹿 ウイスキー」「山鹿 ファースト」「山鹿 ピーテッド」「山鹿蒸溜所」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            ザ・ファースト（The First）と書かれた700mlの単品だけを残し、ピーテッド、375mlのニューボーン、他の銘柄とのセットを除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>山鹿ザ・ファースト</strong>（700ml・58%）</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満の場合は中央値を出していません。
          </p>
          <p>
            落札は{range(y)}の範囲で、希望小売価格（14,850円）を上回るものが多く見られました。
            8,600本の数量限定で、発売から1年以上たっていることが背景にあると考えられますが、件数が少ないため相場としては目安にとどめてください。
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
            <li>山鹿蒸溜所「<a href={off.prtimes_first} className={linkCls} rel="noopener" target="_blank">山鹿ザ・ファースト 2025年10月4日全国発売</a>」PR TIMES（2025/9/17・{off.checked_at}確認）</li>
            <li>山鹿蒸溜所「<a href={off.prtimes_peated} className={linkCls} rel="noopener" target="_blank">山鹿ピーテッド 2026 Edition 2026年7月3日全国発売</a>」PR TIMES（2026/6/11）</li>
            <li>山鹿蒸溜所「<a href={off.prtimes_2026} className={linkCls} rel="noopener" target="_blank">ノンピートタイプシングルモルトウイスキーの登場</a>」PR TIMES（2026/8/17）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/yamaga-peated-teika/" className={linkCls}>山鹿ピーテッド 2026 Editionの定価</Link></li>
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
