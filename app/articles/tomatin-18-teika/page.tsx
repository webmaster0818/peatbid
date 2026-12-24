import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-10 新規「トマーティン 18年」定価の受け皿（kw-expansion whisky-lab・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は輸入元・国分グループ本社の商品ページのみ（2026-12-10 確認）:
//   トマーティン 18年 700ml・46.0%・参考売価 25,000円（税抜）・JAN 5018481110212。リフィルのホグスヘッドで16年以上→最後の2年をオロロソ・シェリー樽・ノンチルフィルタード。
//   比較：レガシー 4,500／12年 8,000／カスク・ストレングス 12,000／14年 ポート・カスク 18,000／30年 100,000（税抜・同社商品ページ・02時の回の tomatin-12-teika と同じ値）。
//   発売日・価格改定日の記載なし＝書かない。税込は当サイト計算（×1.1）。
//   ヤフオクは 700ml n=16・750ml n=13＝区分別は範囲のみ。合算 n=27 の中央値は参考値として表示。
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
const y700 = Y["700"];
const y750 = Y["750"];
const yAll = Y["all"];
const medAll = ok(yAll) ? yenFmt(yAll.median as number) : null;
const fetchedAt = yAll?.fetched_at ?? "2026-12-10";

const P_EX = 25000; // 参考売価（税抜）
const P_IN = 27500; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `トマーティン 18年の定価｜参考売価25,000円（税抜）とヤフオク落札${medAll ? `中央値${medAll}` : "の範囲"}`,
  description: "トマーティン 18年（700ml・46%）の定価は、輸入元・国分グループ本社の商品ページで参考売価25,000円（税抜）です。オロロソ・シェリー樽の仕上げ、700mlと750mlのヤフオク落札額、12年・14年・30年との価格差をまとめています。",
  alternates: { canonical: "/articles/tomatin-18-teika/" },
};

const faqs = [
  {
    q: "トマーティン 18年の定価はいくらですか？",
    a: `輸入元の国分グループ本社の商品ページでは、トマーティン 18年（700ml・46.0%）の参考売価は${yenFmt(P_EX)}（税抜）です。消費税10%を加えると${yenFmt(P_IN)}になります（税込額は当サイトの計算）。`,
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: yAll && ok(yAll)
      ? `当サイトが ${fetchedAt} に集計した単品の落札中央値は、700mlと750mlを合わせて${medAll}（n=${yAll.filtered_n}件・参考値）でした。容量ごとではどちらも20件に届かないため、範囲だけを掲載しています。`
      : "当サイトの集計では20件に届かず、中央値は出していません。",
  },
  {
    q: "750mlのトマーティン 18年は現行品と違いますか？",
    a: "国分の商品ページに掲載されている現行品は700ml・46.0%です。ヤフオクには「750ml」と書かれたボトルも出品されており、度数は43%と46%の両方の表記がありました。750mlのボトルがいつまで流通していたかは国分の商品ページに記載がないため、このページでは容量で区分を分けて集計しています。",
  },
  {
    q: "トマーティン 18年はどんな樽で熟成されていますか？",
    a: "国分の商品ページによると、リフィルのホグスヘッドで16年間以上熟成し、最後の2年間をオロロソ・シェリーの樽で仕上げています。ノンチルフィルタードです。",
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
  { id: "teika", label: "1. トマーティン 18年の定価と商品情報" },
  { id: "souba", label: "2. ヤフオクの落札額（700ml・750ml）" },
  { id: "lineup", label: "3. 12年・14年・30年との価格差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function Tomatin18TeikaPage() {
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
            <li><span className="text-foreground">トマーティン 18年の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">トマーティン 18年の定価｜参考売価とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>トマーティン 18年の参考売価は<strong>700ml {yenFmt(P_EX)}（税抜）</strong>です（輸入元・国分グループ本社の商品ページ、{off.checked_at}確認）。</li>
              {medAll && yAll && <li>ヤフオクでの単品の落札中央値は、700mlと750mlの合算で<strong>{medAll}</strong>（n={yAll.filtered_n}件・参考値）でした。</li>}
              <li>トマーティンの定番品では、14年 ポート・カスク（18,000円）と30年（100,000円）の間の価格です（いずれも税抜）。</li>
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

          <h2 id="teika">1. トマーティン 18年の定価と商品情報</h2>
          <p>
            トマーティン 18年は、ハイランドのトマーティン蒸溜所のシングルモルトで、定番品の中では長熟の位置づけです。
            日本では国分グループ本社が取り扱い、同社の商品ページに参考売価と熟成の方法が掲載されています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>トマーティン 18年（Tomatin 18 years old）</td></tr>
                <tr><th>容量・度数</th><td>700ml・46.0%</td></tr>
                <tr><th>参考売価</th><td>{yenFmt(P_EX)}（税抜）／税込 {yenFmt(P_IN)}（当サイト計算）</td></tr>
                <tr><th>熟成</th><td>リフィルのホグスヘッドで16年間以上→最後の2年間をオロロソ・シェリーの樽で仕上げ</td></tr>
                <tr><th>仕様</th><td>ノンチルフィルタード</td></tr>
                <tr><th>原産地</th><td>スコットランド（ハイランド）</td></tr>
                <tr><th>JANコード</th><td>5018481110212</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※国分グループ本社「トマーティン 18年」商品ページより（{off.checked_at}確認）。同社は「参考売価」と表記しています。発売日・価格改定日は記載がないため掲載していません。
          </p>
          <p>
            商品ページでは、シェリーを想わせる芳醇な香りに続いて、モルトの甘味やシトラス、ブラック・チョコレートのような味わいがあると説明されています。
            ヤフオクの現行品のタイトルにも「オロロソ シェリーカスク」と書かれたものが多く、現行品を見分ける目印になっています。
          </p>

          <h2 id="souba">2. ヤフオクの落札額（700ml・750ml）</h2>
          <p>
            ヤフオクの落札済みオークションを「トマーティン 18年」「トマーティン18年」「tomatin 18」で検索し、重複を除いた{yAll?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            ボトラーズ（ケイデンヘッドの1994年蒸溜）、12年やほかの銘柄とのまとめ売り、セットを除き、「700ml」と「750ml」の表記で区分しました。外れ値はIQR（四分位範囲の1.5倍）で除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>区分</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {[y700, y750, yAll].map((a) =>
                  a ? (
                    <tr key={a.label}>
                      <td><strong>{a.label}</strong></td>
                      <td>{ok(a) ? yenFmt(a.median as number) : "データ不足（n<20）"}</td>
                      <td>n={a.filtered_n}件</td>
                      <td>{range(a)}</td>
                      <td>{fmtDate(a.end_date_from)}〜{fmtDate(a.end_date_to)}</td>
                    </tr>
                  ) : null
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。容量ごとの区分は20件未満のため中央値を出していません。合算の中央値は容量の違うボトルを含む参考値です。
          </p>
          {yAll && ok(yAll) && yAll.q1 && yAll.q3 && (
            <p>
              合算の落札中央値（{medAll}）は、税込換算の参考売価（{yenFmt(P_IN)}）の約{Math.round(((yAll.median as number) / P_IN) * 100)}%でした。
              中央の半分は{yenFmt(yAll.q1)}〜{yenFmt(yAll.q3)}に収まっています。
              現行の700mlは{range(y700)}、750mlは{range(y750)}で、750mlのほうが上下に幅が広い結果でした。
              売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
            </p>
          )}

          <h2 id="lineup">3. 12年・14年・30年との価格差</h2>
          <p>国分グループ本社の商品ページに掲載されているトマーティンの年数表記品などを、参考売価（税抜）の順に並べました。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>度数</th><th>参考売価（税抜）</th><th>18年との差</th></tr>
              </thead>
              <tbody>
                <tr><td><Link href="/articles/tomatin-legacy-teika/" className={linkCls}>トマーティン レガシー</Link></td><td>43.0%</td><td>4,500円</td><td>−20,500円</td></tr>
                <tr><td><Link href="/articles/tomatin-12-teika/" className={linkCls}>トマーティン 12年</Link></td><td>43.0%</td><td>8,000円</td><td>−17,000円</td></tr>
                <tr><td>トマーティン カスク・ストレングス</td><td>57.5%</td><td>12,000円</td><td>−13,000円</td></tr>
                <tr><td>トマーティン 14年 ポート・カスク</td><td>46.0%</td><td>18,000円</td><td>−7,000円</td></tr>
                <tr><td><strong>トマーティン 18年</strong>（このページ）</td><td>46.0%</td><td>25,000円</td><td>—</td></tr>
                <tr><td>トマーティン 30年</td><td>46.0%</td><td>100,000円</td><td>+75,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※いずれも700ml。国分グループ本社の各商品ページより（{off.checked_at}確認）。</p>
          <p>
            18年の参考売価は12年の約3.1倍です。シェリー樽での仕上げの期間は、12年が約8か月、18年が最後の2年間と、それぞれの商品ページで説明されています。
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
            <li>国分グループ本社「<a href={off.kokubu_18} className={linkCls} rel="noopener" target="_blank">トマーティン 18年</a>」商品ページ（{off.checked_at}確認）</li>
            <li>国分グループ本社「<a href={off.kokubu_legacy} className={linkCls} rel="noopener" target="_blank">レガシー</a>」「<a href={off.kokubu_12} className={linkCls} rel="noopener" target="_blank">12年</a>」「<a href={off.kokubu_cs} className={linkCls} rel="noopener" target="_blank">カスク・ストレングス</a>」「<a href={off.kokubu_14port} className={linkCls} rel="noopener" target="_blank">14年 ポート・カスク</a>」「<a href={off.kokubu_30} className={linkCls} rel="noopener" target="_blank">30年</a>」商品ページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{yAll?.query === "同上" ? y700?.query : yAll?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/tomatin-12-teika/" className={linkCls}>トマーティン 12年の定価</Link></li>
              <li><Link href="/articles/tomatin-legacy-teika/" className={linkCls}>トマーティン レガシーの定価</Link></li>
              <li><Link href="/articles/glenrothes-18-teika/" className={linkCls}>グレンロセス 18年の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
