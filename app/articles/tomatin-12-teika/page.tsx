import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-10 新規「トマーティン 12年」定価の受け皿（kw-expansion whisky-lab・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は輸入元・国分グループ本社の商品ページのみ（2026-12-10 確認）:
//   トマーティン 12年 700ml・43.0%・参考売価 8,000円（税抜）・JAN 5018481100213。
//   ラインアップ：レガシー 4,500／カスク・ストレングス 12,000／14年 ポート・カスク 18,000／18年 25,000／30年 100,000／ク・ボカン シグネチャー 9,000（いずれも税抜・同社商品ページ）。
//   ABDK（映画コラボ）は国分 2024/4/26 リリース PDF＝700ml・希望小売価格 10,000円（税別）・限定10,000本・2024/5/24〜。
//   発売日・価格改定日の記載なし＝書かない。税込は当サイト計算（×1.1）。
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
const y = Y["700"];
const yOld = Y["750"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const medOld = ok(yOld) ? yenFmt(yOld.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-10";

const P_EX = 8000; // 参考売価（税抜）
const P_IN = 8800; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `トマーティン 12年の定価｜参考売価8,000円（税抜）とヤフオク落札中央値${med ?? ""}`,
  description: `トマーティン 12年（700ml・43%）の定価は、輸入元・国分グループ本社の商品ページで参考売価8,000円（税抜）です。現行700mlと旧750mlのヤフオク落札中央値、レガシー・18年などトマーティン各品の参考売価を掲載しています。`,
  alternates: { canonical: "/articles/tomatin-12-teika/" },
};

const faqs = [
  {
    q: "トマーティン 12年の定価はいくらですか？",
    a: `輸入元の国分グループ本社の商品ページでは、トマーティン 12年（700ml・43.0%）の参考売価は${yenFmt(P_EX)}（税抜）です。消費税10%を加えると${yenFmt(P_IN)}になります（税込額は当サイトの計算）。`,
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した現行700mlの単品の落札中央値は${med}（n=${y.filtered_n}件・範囲${range(y)}）で、参考売価の税込額を下回っていました。`
      : "当サイトの集計では20件に届かず、中央値は出していません。",
  },
  {
    q: "750mlのトマーティン 12年は何が違いますか？",
    a: "国分の商品ページに掲載されている現行品は700mlです。ヤフオクには「750ml」と書かれたボトル（旧ボトル・旧ラベルと書かれたものを含む）も出品されているため、別の区分で集計しました。750mlのボトルがいつまで流通していたかは、国分の商品ページに記載がないため書いていません。",
  },
  {
    q: "「トマーティン 12年 ABDK」は通常の12年と同じ価格ですか？",
    a: "国分グループ本社の2024年4月26日付のリリースでは、映画『帰ってきた あぶない刑事』とのコラボ品「トマーティン 12年 ABDK」（700ml）の希望小売価格は10,000円（税別）、限定10,000本でした。通常の12年（参考売価8,000円・税抜）とは別の価格です。このページの落札集計には含めていません。",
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
  { id: "teika", label: "1. トマーティン 12年の定価と商品情報" },
  { id: "souba", label: "2. ヤフオクの落札中央値（現行700ml・旧750ml）" },
  { id: "lineup", label: "3. トマーティン各品の参考売価" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function Tomatin12TeikaPage() {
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
            <li><span className="text-foreground">トマーティン 12年の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">トマーティン 12年の定価｜参考売価とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>トマーティン 12年の参考売価は<strong>700ml {yenFmt(P_EX)}（税抜）</strong>です（輸入元・国分グループ本社の商品ページ、{off.checked_at}確認）。</li>
              {med && y && <li>ヤフオクでの現行700mlの落札中央値は<strong>{med}</strong>（n={y.filtered_n}件）で、税込換算の参考売価（{yenFmt(P_IN)}）を下回っていました。</li>}
              {medOld && yOld && <li>「750ml」と書かれた旧ボトルの落札中央値は{medOld}（n={yOld.filtered_n}件）でした。</li>}
              <li>同じ蒸溜所の定番品では、ノンエイジのレガシー（4,500円）と、カスク・ストレングス（12,000円）の間の価格です（いずれも税抜）。</li>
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

          <h2 id="teika">1. トマーティン 12年の定価と商品情報</h2>
          <p>
            トマーティンはスコットランドのハイランド地方にあるシングルモルトの蒸溜所です。
            国分グループ本社の紹介では、スコットランドで最も標高の高い蒸溜所の一つで、モナリアス山系から湧き出す水を仕込み水に使っています。
            日本では国分グループ本社が取り扱い、同社の商品ページに参考売価と仕様が載っています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>トマーティン 12年（Tomatin 12 years old）</td></tr>
                <tr><th>容量・度数</th><td>700ml・43.0%</td></tr>
                <tr><th>参考売価</th><td>{yenFmt(P_EX)}（税抜）／税込 {yenFmt(P_IN)}（当サイト計算）</td></tr>
                <tr><th>熟成</th><td>バーボン樽・リフィルのホグスヘッド・シェリー樽の原酒をヴァッティングし、約8か月シェリー樽で仕上げ</td></tr>
                <tr><th>原産地</th><td>スコットランド（ハイランド）</td></tr>
                <tr><th>JANコード</th><td>5018481100213</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※国分グループ本社「トマーティン 12年」商品ページより（{off.checked_at}確認）。同社は「参考売価」と表記しています。発売日・価格改定日は記載がないため掲載していません。
          </p>
          <p>
            商品ページでは、ほどよいピートの香りと麦芽の甘さ、まろやかな熟成感のバランスがよい味わいと説明されています。
            ラベルにも「バーボン＆シェリーカスク」と書かれており、ヤフオクの出品タイトルでもこの表記で現行品を見分けられます。
          </p>

          <h2 id="souba">2. ヤフオクの落札中央値（現行700ml・旧750ml）</h2>
          <p>
            ヤフオクの落札済みオークションを「トマーティン 12年」「トマーティン12年」「tomatin 12」で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            2本以上のセットやまとめ売り、ABDK（映画コラボ）、ゴードン＆マクファイルなどボトラーズの12年、フレンチコレクション、レガシーや14年との混同を除きました。
            「700ml」または「バーボン＆シェリーカスク」と書かれたものを現行品、「750ml」と書かれたものを旧ボトルとして分けています。外れ値はIQR（四分位範囲の1.5倍）で除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {[y, yOld].map((a) =>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>
          {y && ok(y) && y.q1 && y.q3 && (
            <p>
              現行700mlの落札中央値（{med}）は、税込換算の参考売価（{yenFmt(P_IN)}）の約{Math.round(((y.median as number) / P_IN) * 100)}%でした。
              中央の半分は{yenFmt(y.q1)}〜{yenFmt(y.q3)}に収まっていて、参考売価を超えた落札はありませんでした。
              {medOld && <>旧750mlの中央値（{medOld}）は現行700mlより高く、ボトルの古さを評価する入札があると読み取れます。</>}
              売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
            </p>
          )}

          <h2 id="lineup">3. トマーティン各品の参考売価</h2>
          <p>国分グループ本社の商品ページに掲載されているトマーティンの定番品を、参考売価（税抜）の順に並べました。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>度数</th><th>参考売価（税抜）</th><th>12年との差</th></tr>
              </thead>
              <tbody>
                <tr><td><Link href="/articles/tomatin-legacy-teika/" className={linkCls}>トマーティン レガシー</Link></td><td>43.0%</td><td>4,500円</td><td>−3,500円</td></tr>
                <tr><td><strong>トマーティン 12年</strong>（このページ）</td><td>43.0%</td><td>8,000円</td><td>—</td></tr>
                <tr><td>ク・ボカン シグネチャー</td><td>46.0%</td><td>9,000円</td><td>+1,000円</td></tr>
                <tr><td>トマーティン カスク・ストレングス</td><td>57.5%</td><td>12,000円</td><td>+4,000円</td></tr>
                <tr><td>トマーティン 14年 ポート・カスク</td><td>46.0%</td><td>18,000円</td><td>+10,000円</td></tr>
                <tr><td><Link href="/articles/tomatin-18-teika/" className={linkCls}>トマーティン 18年</Link></td><td>46.0%</td><td>25,000円</td><td>+17,000円</td></tr>
                <tr><td>トマーティン 30年</td><td>46.0%</td><td>100,000円</td><td>+92,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※いずれも700ml。国分グループ本社の各商品ページより（{off.checked_at}確認）。ク・ボカンはトマーティン蒸溜所のピーテッド原酒（15ppm）を使ったシリーズです。</p>
          <p>
            12年は、ノンエイジのレガシーと、加水しないカスク・ストレングスの間に位置します。
            年数表記のある定番品では最も手頃です。14年はポートパイプ、18年はオロロソ・シェリー樽で仕上げの熟成をしていると、それぞれの商品ページに書かれています。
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
            <li>国分グループ本社「<a href={off.kokubu_tomatin12} className={linkCls} rel="noopener" target="_blank">トマーティン 12年</a>」商品ページ（{off.checked_at}確認）</li>
            <li>国分グループ本社「<a href={off.kokubu_legacy} className={linkCls} rel="noopener" target="_blank">レガシー</a>」「<a href={off.kokubu_cs} className={linkCls} rel="noopener" target="_blank">カスク・ストレングス</a>」「<a href={off.kokubu_14port} className={linkCls} rel="noopener" target="_blank">14年 ポート・カスク</a>」「<a href={off.kokubu_18} className={linkCls} rel="noopener" target="_blank">18年</a>」「<a href={off.kokubu_30} className={linkCls} rel="noopener" target="_blank">30年</a>」「<a href={off.kokubu_cubocan} className={linkCls} rel="noopener" target="_blank">ク・ボカン シグネチャー</a>」商品ページ（{off.checked_at}確認）</li>
            <li>国分グループ本社 ニュースリリース「<a href={off.kokubu_abdk_pdf} className={linkCls} rel="noopener" target="_blank">トマーティン 12年 ABDK を限定発売</a>」（2024年4月26日・PDF）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/tomatin-legacy-teika/" className={linkCls}>トマーティン レガシーの定価</Link></li>
              <li><Link href="/articles/ancnoc-12-teika/" className={linkCls}>アンノック 12年の定価</Link></li>
              <li><Link href="/articles/glenfarclas-teika/" className={linkCls}>グレンファークラスの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
