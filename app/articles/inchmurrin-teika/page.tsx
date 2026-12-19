import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-19 新規「インチマリン」定価の受け皿（kw-expansion whisky-trend・20時の回・手書き＝週次再生成の対象外）。
// lindores-abbey-teika・glen-scotia-10-teika と同じ定価型。価格は国内の取扱元 株式会社都光の商品ページのみ（2026-12-19 確認）:
//   selection/whisky_singlemalt/yl8-ibufw＝ロッホローモンド インチマリン 12年 700ml 希望小売価格（税抜）¥6,000・JAN 5016840155218・弊社コード 510614。
//   比較用：d2hdu7hlm＝ロッホローモンド 12年 700ml ¥4,900（JAN 5016840737216）／5-u3f9evg8＝インチモーン 12年 700ml ¥6,000（JAN 5016840155300）。
//   度数 46% は都光の商品ページに無く、ブランドの日本語サイト lochlomondwhiskies.jp の商品ページ（700ml / 46% ABV）による。
// 税込は税抜×1.1 の計算値（都光の表記は税抜のみ）。18年は都光の現行の取扱一覧に無い＝定価は書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。全区分 n<20＝中央値なし。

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
const Y12 = Y["y12"];
const Y18 = Y["y18"];
const fetchedAt = Y12?.fetched_at ?? "2026-12-19";
const rawN = Y12?.raw_n ?? 0;
const inTax = (v: number) => Math.round(v * 1.1);

const P_INCH = 6000;

type Row = { name: string; feature: string; price: number; src: string };
const rows: Row[] = [
  { name: "ロッホローモンド インチマリン 12年", feature: "ノンピート・果実味", price: P_INCH, src: off.toko_inchmurrin },
  { name: "ロッホローモンド インチモーン 12年", feature: "ヘビリーピーテッド", price: 6000, src: off.toko_inchmoan },
  { name: "ロッホローモンド 12年", feature: "ノンピートとミディアムピートの原酒", price: 4900, src: off.toko_ll12 },
];

const yRows: { key: string; teika: string }[] = [
  { key: "y12", teika: `${yenFmt(P_INCH)}（税抜）` },
  { key: "y18", teika: "—（現行の取扱なし）" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "インチマリンの定価｜12年は6,000円（税抜）・ロッホローモンドの希望小売価格と落札額",
  description: "ロッホローモンド インチマリン 12年の希望小売価格を、国内で扱う株式会社都光の商品ページで確認しました。700mlで6,000円（税抜）です。同じ蒸溜所のインチモーン12年・ロッホローモンド12年の価格と、ヤフオクの落札額も載せています。",
  alternates: { canonical: "/articles/inchmurrin-teika/" },
};

const faqs = [
  {
    q: "インチマリンの定価はいくらですか？",
    a: `「ロッホローモンド インチマリン 12年」は、国内で扱う株式会社都光の商品ページで、700mlの希望小売価格が${yenFmt(P_INCH)}（税抜）と表示されています。税込に直すと${yenFmt(inTax(P_INCH))}です。`,
  },
  {
    q: "インチマリンとインチモーンの違いは？",
    a: "どちらもロッホローモンド蒸溜所の12年熟成のシングルモルトで、希望小売価格は同じ6,000円（税抜）です。都光の説明では、インチマリンはノンピート原酒だけを使った果実味の強いタイプ、インチモーンはヘビリーピーテッド麦芽を使ったスモーキーなタイプです。",
  },
  {
    q: "インチマリンの度数は？",
    a: "ブランドの日本語サイトの商品ページでは、インチマリン 12年は700ml・46%と表示されています。都光の商品ページには度数の記載がありません。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、インチマリン 12年の700mlが${range(Y12)}（${Y12?.filtered_n ?? 0}件）でした。20件未満のため、中央値は出していません。`,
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
  { id: "teika", label: "1. インチマリンの希望小売価格" },
  { id: "about", label: "2. インチマリンとロッホローモンド蒸溜所" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function InchmurrinTeikaPage() {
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
            <li><span className="text-foreground">インチマリンの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">インチマリンの定価｜ロッホローモンド インチマリン 12年の希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>ロッホローモンド インチマリン 12年は700mlで希望小売価格{yenFmt(P_INCH)}（税抜）</strong>、税込で{yenFmt(inTax(P_INCH))}です。</li>
              <li>同じ蒸溜所のインチモーン 12年も6,000円、ロッホローモンド 12年は4,900円（いずれも税抜）です。</li>
              <li>価格は国内でロッホローモンドを扱う株式会社都光（東京都台東区）の商品ページの記載です（{off.checked_at}確認）。</li>
              <li>ヤフオクの12年の落札は{Y12?.filtered_n ?? 0}件・{range(Y12)}で、件数が少ないため中央値は出していません。</li>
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

          <h2 id="teika">1. インチマリンの希望小売価格</h2>
          <p>
            インチマリンは、スコットランドのロッホローモンド蒸溜所が造るシングルモルトの銘柄です。日本では株式会社都光がロッホローモンドの各商品を扱っており、現在の取扱商品の一覧に載っているインチマリンは「インチマリン 12年」の1本です。都光の商品ページの価格を、同じ蒸溜所の12年熟成のシングルモルト2本と並べると次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量</th><th>特徴（都光の説明）</th><th>希望小売価格（税抜）</th><th>税込換算</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name}>
                    <td><a href={r.src} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>700ml</td>
                    <td>{r.feature}</td>
                    <td>{yenFmt(r.price)}</td>
                    <td>{yenFmt(inTax(r.price))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※都光の表記は税抜のみです。税込換算は当サイトが消費税10%で計算した額です。販売店によって売値は異なります（{off.checked_at}確認）。
          </p>
          <p>
            インチマリン 12年とインチモーン 12年は同じ6,000円で、蒸溜所の看板商品であるロッホローモンド 12年より1,100円高い設定です。度数は都光の商品ページに書かれていませんが、ブランドの日本語サイトの商品ページでは700ml・46%と表示されています。なお、ヤフオクには18年も出品されていますが、都光の現在の取扱商品の一覧には18年のインチマリンは載っていないため、定価は書いていません。
          </p>

          <h2 id="about">2. インチマリンとロッホローモンド蒸溜所</h2>
          <p>
            都光の説明では、インチマリン 12年は、蒸留器の首の部分がまっすぐな「ストレートネックスチル」でアルコール度数84%まで取り出したノンピート原酒だけを使い、アメリカンホワイトオーク樽で12年以上熟成させたものです。洋梨や青リンゴのような果樹園のフルーツの香りに、ハチミツの甘みとモルトの香ばしさが重なると紹介されています。ブランドの日本語サイトでは、熟成に使う樽をバーボン樽・リフィル樽・リチャー樽の3種類のアメリカンオークと説明しています。
          </p>
          <p>
            名前の「インチマリン」は、蒸溜所の近くにあるローモンド湖に浮かぶ島の名前で、都光はこの12年を「緑の島」をイメージした一本と紹介しています。同じシリーズのインチモーンは「ピートの島」をイメージしたもので、ヘビリーピーテッド麦芽の原酒から造られています。同じ蒸溜所の中で、ピートを使わない果実味のタイプと、強いスモークのタイプを島の名前で分けている形です。
          </p>
          <p>
            ロッホローモンド蒸溜所はスコットランド最大の湖、ローモンド湖のほとりにあり、生産区分はハイランドです。都光によると、現在の場所での蒸留は1966年からで、2タイプの単式蒸留器と2タイプの連続式蒸留器、製樽工場が同じ敷地にあるのが特徴です。シングルモルト、シングルグレーン、ブレンデッドのいずれも自社で造っており、全英オープンゴルフの公式ウイスキーにもなっています。同じロッホローモンドグループのグレンスコシアも都光が扱っています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「インチマリン」「inchmurrin」などで検索し、インチマリンを含む{rawN}件のタイトルを1件ずつ確認しました。蒸溜所が出した700mlのボトルだけを数え、2本セット・750ml・独立瓶詰業者のボトル・販売店向けのシングルカスク・ミニボトルや空箱は除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>定価（税抜）</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {yRows.map(({ key, teika }) => {
                  const a = Y[key];
                  if (!a) return null;
                  return (
                    <tr key={key}>
                      <td><strong>{a.label}</strong></td>
                      <td>{teika}</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満の区分は中央値を出していません。
          </p>
          <p>
            12年の{Y12?.filtered_n ?? 0}件のうち、ほとんどは希望小売価格の税込換算{yenFmt(inTax(P_INCH))}を下回る3,000円台〜4,000円台でした。1件だけ40%表記の箱付きが{yenFmt(Y12?.max ?? 0)}で落札されていますが、件数が少ないため相場とは言えません。18年は{Y18?.filtered_n ?? 0}件・{range(Y18)}でした。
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
            <li>株式会社都光「<a href={off.toko_inchmurrin} className={linkCls} rel="noopener" target="_blank">ロッホローモンド インチマリン 12年</a>」商品ページ（容量・希望小売価格・JANコード・{off.checked_at}確認）</li>
            <li>株式会社都光「<a href={off.toko_inchmoan} className={linkCls} rel="noopener" target="_blank">ロッホローモンド インチモーン 12年</a>」「<a href={off.toko_ll12} className={linkCls} rel="noopener" target="_blank">ロッホローモンド 12年</a>」商品ページ（{off.checked_at}確認）</li>
            <li>株式会社都光「<a href={off.toko_list} className={linkCls} rel="noopener" target="_blank">取扱商品（ウイスキー）</a>」（{off.checked_at}確認）</li>
            <li><a href={off.brand} className={linkCls} rel="noopener" target="_blank">LOCH LOMOND WHISKIES（ブランドの日本語サイト）</a>のインチマリン 12年の商品ページ（容量・度数・樽）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glen-scotia-10-teika/" className={linkCls}>グレンスコシア 10年の定価（同じロッホローモンドグループ）</Link></li>
              <li><Link href="/articles/lindores-abbey-teika/" className={linkCls}>リンドーズアビーの定価（同じ都光の取り扱い）</Link></li>
              <li><Link href="/articles/glenturret-triple-wood-teika/" className={linkCls}>ザ・グレンタレット トリプルウッドの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
