import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-10 新規「トマーティン レガシー」定価の受け皿（kw-expansion whisky-lab・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は輸入元・国分グループ本社の商品ページのみ（2026-12-10 確認）:
//   トマーティン レガシー 700ml・43.0%・参考売価 4,500円（税抜）・JAN 5018481022003・ノン・ヴィンテージ。
//   バーボン樽熟成の原酒＋アメリカン・ヴァージン・オーク樽熟成の原酒をヴァッティング。
//   比較：12年 8,000／ク・ボカン シグネチャー 9,000／カスク・ストレングス 12,000（税抜・同社商品ページ）。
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
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-10";

const P_EX = 4500; // 参考売価（税抜）
const P_IN = 4950; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `トマーティン レガシーの定価｜参考売価4,500円（税抜）とヤフオク落札中央値${med ?? ""}`,
  description: `トマーティン レガシー（700ml・43%）の定価は、輸入元・国分グループ本社の商品ページで参考売価4,500円（税抜）です。ヤフオクの落札中央値（${med ?? "集計中"}）と、12年・カスク・ストレングスとの価格差を掲載しています。`,
  alternates: { canonical: "/articles/tomatin-legacy-teika/" },
};

const faqs = [
  {
    q: "トマーティン レガシーの定価はいくらですか？",
    a: `輸入元の国分グループ本社の商品ページでは、トマーティン レガシー（700ml・43.0%）の参考売価は${yenFmt(P_EX)}（税抜）です。消費税10%を加えると${yenFmt(P_IN)}になります（税込額は当サイトの計算）。`,
  },
  {
    q: "レガシーは何年熟成ですか？",
    a: "年数表記のないノン・ヴィンテージのシングルモルトです。国分の商品ページでは、バーボン樽で熟成した原酒と、アメリカン・ヴァージン・オーク樽で熟成した原酒をヴァッティングしたと説明されています。",
  },
  {
    q: "12年とはいくら違いますか？",
    a: "参考売価（税抜）はレガシーが4,500円、12年が8,000円で、差は3,500円です。12年はシェリー樽での仕上げ熟成が加わります。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した700ml単品の落札中央値は${med}（n=${y.filtered_n}件・範囲${range(y)}）でした。`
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
  { id: "teika", label: "1. トマーティン レガシーの定価と商品情報" },
  { id: "souba", label: "2. ヤフオクの落札中央値と定価の差" },
  { id: "hikaku", label: "3. 12年・ク・ボカン・カスク・ストレングスとの価格比較" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function TomatinLegacyTeikaPage() {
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
            <li><span className="text-foreground">トマーティン レガシーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">トマーティン レガシーの定価｜参考売価とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>トマーティン レガシーの参考売価は<strong>700ml {yenFmt(P_EX)}（税抜）</strong>です（輸入元・国分グループ本社の商品ページ、{off.checked_at}確認）。</li>
              {med && y && <li>ヤフオクの落札中央値は<strong>{med}</strong>（n={y.filtered_n}件）で、税込換算の参考売価（{yenFmt(P_IN)}）の半分以下でした。</li>}
              <li>国分が扱うトマーティンの中で最も参考売価が低いノン・ヴィンテージ品です。</li>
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

          <h2 id="teika">1. トマーティン レガシーの定価と商品情報</h2>
          <p>
            「Legacy」は「受け継がれる遺産（財産）」という意味だと、国分グループ本社の商品ページで説明されています。
            バーボン樽で熟成した原酒に、新しい試みとして使ったアメリカン・ヴァージン・オーク樽（未使用の新樽）の原酒を合わせた、年数表記のないシングルモルトです。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>トマーティン レガシー（Tomatin Legacy）</td></tr>
                <tr><th>容量・度数</th><td>700ml・43.0%</td></tr>
                <tr><th>参考売価</th><td>{yenFmt(P_EX)}（税抜）／税込 {yenFmt(P_IN)}（当サイト計算）</td></tr>
                <tr><th>熟成</th><td>バーボン樽熟成の原酒＋アメリカン・ヴァージン・オーク樽熟成の原酒（ノン・ヴィンテージ）</td></tr>
                <tr><th>原産地</th><td>スコットランド（ハイランド）</td></tr>
                <tr><th>JANコード</th><td>5018481022003</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※国分グループ本社「トマーティン レガシー」商品ページより（{off.checked_at}確認）。同社は「参考売価」と表記しています。発売日・価格改定日は記載がないため掲載していません。
          </p>
          <p>
            味わいは、オーク樽由来の甘く力強い香りと、軽やかでデリケートな口当たりが特長と紹介されています。
            ヤフオクの出品タイトルでは「1897」や「バーボン＆ヴァージン・オーク」と書き添えられていることがあり、いずれも同じ商品として数えました。
          </p>

          <h2 id="souba">2. ヤフオクの落札中央値と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「トマーティン レガシー」「tomatin legacy」で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            2本以上のセットやまとめ売り、12年との混同、度数が40%と書かれた出品、現状品を除き、700mlの単品だけを数えています。外れ値はIQR（四分位範囲の1.5倍）で除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>トマーティン レガシー</strong>（700ml・43%）</td>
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
          {y && ok(y) && y.q1 && y.q3 && (
            <p>
              落札中央値（{med}）は、税込換算の参考売価（{yenFmt(P_IN)}）の約{Math.round(((y.median as number) / P_IN) * 100)}%でした。
              中央の半分は{yenFmt(y.q1)}〜{yenFmt(y.q3)}で、件数は{y.filtered_n}件と多く、店頭で手に入りやすい定番品として取引されていることがうかがえます。
              単品で売る場合、落札額から手数料と送料を引くと手取りはさらに少なくなるため、他の銘柄とまとめて査定に出す方法も比べてみてください。
            </p>
          )}

          <h2 id="hikaku">3. 12年・ク・ボカン・カスク・ストレングスとの価格比較</h2>
          <p>同じトマーティン蒸溜所の定番品を、国分グループ本社の参考売価（税抜）で並べました。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>樽・特長</th><th>参考売価（税抜）</th><th>レガシーとの差</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>トマーティン レガシー</strong>（このページ）</td><td>バーボン樽＋ヴァージン・オーク樽・43.0%</td><td>4,500円</td><td>—</td></tr>
                <tr><td><Link href="/articles/tomatin-12-teika/" className={linkCls}>トマーティン 12年</Link></td><td>バーボン・リフィル・シェリー樽の原酒をシェリー樽で仕上げ・43.0%</td><td>8,000円</td><td>+3,500円</td></tr>
                <tr><td>ク・ボカン シグネチャー</td><td>ミディアム・ピート（15ppm）・8年以上の原酒・46.0%</td><td>9,000円</td><td>+4,500円</td></tr>
                <tr><td>トマーティン カスク・ストレングス</td><td>ファーストフィルのバーボン樽とオロロソ・シェリー樽・57.5%</td><td>12,000円</td><td>+7,500円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※いずれも700ml。国分グループ本社の各商品ページより（{off.checked_at}確認）。</p>
          <p>
            レガシーは12年より3,500円低い設定です。国分の説明では、12年がシェリー樽で仕上げの熟成をしているのに対し、レガシーはバーボン樽とヴァージン・オーク樽の原酒で構成されています。
            14年以上の年数品の参考売価は<Link href="/articles/tomatin-12-teika/" className={linkCls}>トマーティン 12年の定価</Link>のページにまとめています。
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
            <li>国分グループ本社「<a href={off.kokubu_legacy} className={linkCls} rel="noopener" target="_blank">トマーティン レガシー</a>」商品ページ（{off.checked_at}確認）</li>
            <li>国分グループ本社「<a href={off.kokubu_tomatin12} className={linkCls} rel="noopener" target="_blank">トマーティン 12年</a>」「<a href={off.kokubu_cubocan} className={linkCls} rel="noopener" target="_blank">ク・ボカン シグネチャー</a>」「<a href={off.kokubu_cs} className={linkCls} rel="noopener" target="_blank">カスク・ストレングス</a>」商品ページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/tomatin-12-teika/" className={linkCls}>トマーティン 12年の定価</Link></li>
              <li><Link href="/articles/ancnoc-12-teika/" className={linkCls}>アンノック 12年の定価</Link></li>
              <li><Link href="/articles/tomatin-18-teika/" className={linkCls}>トマーティン 18年の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
