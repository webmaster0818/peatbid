import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-09 新規「スプリングバンク 15年 定価」受け皿（kw-expansion whisky315・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は輸入元ウィスク・イーの商品ページのみ（2026-12-09 確認）:
//   スプリングバンク 15年 700ml・46%・メーカー希望小売価格（本体）15,300円・シェリー樽原酒100%・商品コード SPDI-SPBK-15YN・JAN 610854157005。
//   発売日・改定日の記載なし＝書かない。
//   比較：スプリングバンク 10年 本体10,000円（バーボン樽60%・シェリー樽40%）・ヘーゼルバーン 10年 本体11,600円・ロングロウ 本体9,700円（同社商品ページ・いずれも 700ml・46%・12/9 確認）。
//   税込は当サイト計算（×1.1）。買取相場の主ページは既存 /articles/springbank-15-kaitori/（このページは定価と落札の差に絞る）。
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
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-09";

const P_EX = 15300; // メーカー希望小売価格（本体）
const P_IN = 16830; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `スプリングバンク 15年の定価｜メーカー希望小売価格15,300円（本体）とヤフオク落札中央値${med ?? ""}`,
  description: `スプリングバンク 15年（700ml・46%）の定価は、輸入元ウィスク・イーの商品ページでメーカー希望小売価格15,300円（本体）です。ヤフオクの落札中央値（${med ?? "集計中"}）との差と、10年・ヘーゼルバーン・ロングロウとの価格比較を掲載しています。`,
  alternates: { canonical: "/articles/springbank-15-teika/" },
};

const faqs = [
  {
    q: "スプリングバンク 15年の定価はいくらですか？",
    a: `輸入元ウィスク・イーの商品ページでは、スプリングバンク 15年（700ml・46%）のメーカー希望小売価格は${yenFmt(P_EX)}（本体）です。消費税10%を加えると${yenFmt(P_IN)}になります（税込額は当サイトの計算）。`,
  },
  {
    q: "定価で買えないのはなぜですか？",
    a: "希望小売価格は販売店の価格設定を拘束するものではないと、輸入元の商品ページに記載されています。当サイトでは店頭価格や入荷状況を調べていないため、理由は判断していません。二次流通の水準は、このページのヤフオク集計をご覧ください。",
  },
  {
    q: "10年との違いは何ですか？",
    a: "ウィスク・イーの説明では、10年はバーボン樽原酒60%・シェリー樽原酒40%、15年はシェリー樽で熟成した原酒を100%使っています。希望小売価格（本体）は10年が10,000円、15年が15,300円です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した現行700ml単品の落札中央値は${med}（n=${y.filtered_n}件・範囲${range(y)}）でした。`
      : "当サイトの集計では20件に届かず、中央値は出していません。",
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
  { id: "teika", label: "1. スプリングバンク 15年の定価と商品情報" },
  { id: "souba", label: "2. ヤフオクの落札中央値と定価の差" },
  { id: "hikaku", label: "3. 10年・ヘーゼルバーン・ロングロウとの価格比較" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function Springbank15TeikaPage() {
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
            <li><span className="text-foreground">スプリングバンク 15年の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">スプリングバンク 15年の定価｜メーカー希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>スプリングバンク 15年のメーカー希望小売価格は<strong>700ml {yenFmt(P_EX)}（本体）</strong>です（輸入元ウィスク・イーの商品ページ、{off.checked_at}確認）。</li>
              {med && y && <li>ヤフオクの落札中央値は<strong>{med}</strong>（n={y.filtered_n}件）で、税込換算の希望小売価格（{yenFmt(P_IN)}）の2倍を超えていました。</li>}
              <li>シェリー樽原酒100%で、同じ輸入元の10年（本体10,000円）より5,300円高い設定です。</li>
              <li>落札額は個人間の取引価格です。買取業者の査定額は<Link href="/articles/springbank-15-kaitori/" className={linkCls}>スプリングバンク 15年の買取価格</Link>にまとめています。</li>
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

          <h2 id="teika">1. スプリングバンク 15年の定価と商品情報</h2>
          <p>
            スプリングバンク蒸溜所は、麦芽づくり（モルティング）から瓶詰めまでを同じ敷地内で行う、キャンベルタウンの蒸溜所です。
            日本の輸入元はウィスク・イーで、同社の商品ページに15年の希望小売価格と仕様が掲載されています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>スプリングバンク 15年（Springbank 15 years old）</td></tr>
                <tr><th>容量・度数</th><td>700ml・46%</td></tr>
                <tr><th>メーカー希望小売価格</th><td>{yenFmt(P_EX)}（本体）／税込 {yenFmt(P_IN)}（当サイト計算）</td></tr>
                <tr><th>熟成</th><td>シェリー樽で熟成した原酒を100%使用</td></tr>
                <tr><th>地域</th><td>スコットランド・キャンベルタウン</td></tr>
                <tr><th>商品コード／JAN</th><td>SPDI-SPBK-15YN／610854157005</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※ウィスク・イー「スプリングバンク 15年」商品ページより（{off.checked_at}確認）。同ページには「価格は販売店の自主的な価格設定を拘束するものではありません」と記載されています。発売日・価格改定日は記載がないため掲載していません。
          </p>
          <p>
            商品ページのテイスティングコメントでは、色は暗いあずき色、香りはダークチョコレートを中心にブラウンシュガー・フルーツケーキ・トフィー・アーモンド、
            味はレーズン・イチジク・マジパン・クリームに塩バニラが重なり、ブラジルナッツとオールドレザーの長い余韻が続くと説明されています。
          </p>

          <h2 id="souba">2. ヤフオクの落札中央値と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「スプリングバンク 15年」「スプリングバンク15年」「springbank 15」で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            現行の700ml・46%の単品だけを数えています。750mlのダンピーボトルや「旧ボトル」「古酒」と書かれた過去のボトル、ラムウッドなどの限定品、キルケランやロングロウなど他銘柄、2本以上のセットは除きました。外れ値はIQR（四分位範囲の1.5倍）で除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>スプリングバンク 15年</strong>（700ml・46%）</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>
          {y && ok(y) && y.min && y.q1 && y.q3 && (
            <p>
              落札中央値（{med}）は、税込換算の希望小売価格（{yenFmt(P_IN)}）の約{Math.round(((y.median as number) / P_IN) * 100)}%でした。
              中央の半分（第1四分位〜第3四分位）は{yenFmt(y.q1)}〜{yenFmt(y.q3)}で、集計した中で最も低い落札（{yenFmt(y.min)}）も希望小売価格の税込額を大きく上回っています。
              {y.filtered_n}件という件数は、二次流通で継続的に取引されている銘柄であることを示しています。
              売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取業者の査定額を比べることをおすすめします。
            </p>
          )}

          <h2 id="hikaku">3. 10年・ヘーゼルバーン・ロングロウとの価格比較</h2>
          <p>スプリングバンク蒸溜所が造る3銘柄の定番品を、ウィスク・イーの商品ページのメーカー希望小売価格（本体）で並べました。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>銘柄</th><th>樽・麦芽の説明</th><th>希望小売価格（本体）</th><th>15年との差</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>スプリングバンク 15年</strong>（このページ）</td><td>シェリー樽原酒100%</td><td>15,300円</td><td>—</td></tr>
                <tr><td><Link href="/articles/springbank-kaitori/" className={linkCls}>スプリングバンク 10年</Link></td><td>バーボン樽60%・シェリー樽40%</td><td>10,000円</td><td>−5,300円</td></tr>
                <tr><td><Link href="/articles/hazelburn-10-teika/" className={linkCls}>ヘーゼルバーン 10年</Link></td><td>ノンピート麦芽・3回蒸溜・バーボン樽</td><td>11,600円</td><td>−3,700円</td></tr>
                <tr><td><Link href="/articles/longrow-teika/" className={linkCls}>ロングロウ</Link></td><td>ピートのみで乾燥した麦芽・2回蒸溜</td><td>9,700円</td><td>−5,600円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※いずれも700ml・46%。各商品ページより（{off.checked_at}確認）。</p>
          <p>
            輸入元が希望小売価格を公表している定番品の中では、15年が最も高い設定です。
            年数ごとの買取相場は<Link href="/articles/springbank-kaitori/" className={linkCls}>スプリングバンクの買取価格</Link>、21年は<Link href="/articles/springbank-21-kaitori/" className={linkCls}>スプリングバンク 21年の買取価格</Link>にまとめています。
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
            <li>ウィスク・イー「<a href={off.whiske_springbank15yo} className={linkCls} rel="noopener" target="_blank">スプリングバンク 15年</a>」商品ページ（{off.checked_at}確認）</li>
            <li>ウィスク・イー「<a href={off.whiske_springbank10yo} className={linkCls} rel="noopener" target="_blank">スプリングバンク10年</a>」「<a href={off.whiske_hazelburn10} className={linkCls} rel="noopener" target="_blank">ヘーゼルバーン10年</a>」「<a href={off.whiske_longrow} className={linkCls} rel="noopener" target="_blank">ロングロウ</a>」商品ページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/springbank-15-kaitori/" className={linkCls}>スプリングバンク 15年の買取価格</Link></li>
              <li><Link href="/articles/hazelburn-10-teika/" className={linkCls}>ヘーゼルバーン 10年の定価</Link></li>
              <li><Link href="/articles/longrow-teika/" className={linkCls}>ロングロウの定価</Link></li>
              <li><Link href="/articles/kilkerran-teika/" className={linkCls}>キルケランの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
