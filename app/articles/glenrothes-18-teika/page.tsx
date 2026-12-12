import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-10 新規「グレンロセス 18年」定価の受け皿（kw-expansion whisky-lab・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は輸入元・三陽物産の商品ページのみ（2026-12-10 確認）:
//   グレンロセス 18年 700ml・43.0%・希望小売価格 27,000円（税別）。25年 700ml・43.0%・希望小売価格 110,000円（税の表記なし＝そのまま書く）。
//   三陽物産のグレンロセス蒸溜所ページに掲載されている商品は 18年・25年の2品だけ（12年は掲載なし＝queue の「グレンロセス 12年」は skip）。
//   ブランドページ：1879年創業・スペイサイドのロセス地区。
//   ヤフオクは n=4（旧エルダーズ・リザーブ表記2件・DRAM MOR を除外）＝中央値なし・範囲のみ。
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

const P_EX = 27000; // 希望小売価格（税別）
const P_IN = 29700; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "グレンロセス 18年の定価｜希望小売価格27,000円（税別）と25年・ヤフオクの落札額",
  description: "グレンロセス 18年（700ml・43%）の定価は、輸入元・三陽物産の商品ページで希望小売価格27,000円（税別）です。25年の希望小売価格、12年の取り扱い状況、ヤフオクでの落札額の範囲をまとめています。",
  alternates: { canonical: "/articles/glenrothes-18-teika/" },
};

const faqs = [
  {
    q: "グレンロセス 18年の定価はいくらですか？",
    a: `輸入元の三陽物産の商品ページでは、グレンロセス 18年（700ml・43.0%）の希望小売価格は${yenFmt(P_EX)}（税別）です。消費税10%を加えると${yenFmt(P_IN)}になります（税込額は当サイトの計算）。`,
  },
  {
    q: "グレンロセス 12年の定価はいくらですか？",
    a: `${off.checked_at}時点で、三陽物産のグレンロセス蒸溜所のページに掲載されている商品は18年と25年の2品で、12年は掲載されていません。国内の希望小売価格を公式に確認できないため、このサイトでは12年の定価を掲載していません。`,
  },
  {
    q: "「エルダーズ・リザーブ」と書かれた18年は同じ商品ですか？",
    a: "ヤフオクには「ELDERS' RESERVE（エルダーズ・リザーブ）18年」と書かれたグレンロセスも出品されています。三陽物産の現在の商品ページにはこの名称の記載がないため、このページでは現行の「グレンロセス 18年」とは分けて扱い、落札の集計から除いています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した単品の落札中央値は${med}（n=${y.filtered_n}件）でした。`
      : `当サイトが ${fetchedAt} に確認した18年の単品の落札は${y?.filtered_n ?? 0}件で、金額は${range(y)}でした。20件に届かないため中央値は出していません。`,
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
  { id: "teika", label: "1. グレンロセス 18年の定価と商品情報" },
  { id: "lineup", label: "2. 25年の価格と12年の取り扱い" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function Glenrothes18TeikaPage() {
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
            <li><span className="text-foreground">グレンロセス 18年の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレンロセス 18年の定価｜希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>グレンロセス 18年の希望小売価格は<strong>700ml {yenFmt(P_EX)}（税別）</strong>です（輸入元・三陽物産の商品ページ、{off.checked_at}確認）。</li>
              <li>三陽物産が掲載しているグレンロセスは18年と25年（110,000円）の2品で、12年は掲載されていません。</li>
              {y && <li>ヤフオクで確認できた現行18年の単品の落札は{y.filtered_n}件で、金額は{range(y)}でした（20件未満のため中央値は出していません）。</li>}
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

          <h2 id="teika">1. グレンロセス 18年の定価と商品情報</h2>
          <p>
            グレンロセスは1879年創業の、スコットランド・スペイサイドのロセス地区にある蒸溜所です。
            三陽物産のブランドページでは、蒸溜所の中央を小川が流れ、片側に蒸溜棟、もう片側に熟成庫がある立地が紹介されています。
            日本では三陽物産が輸入元として商品ページに希望小売価格を掲載しています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>グレンロセス 18年（The Glenrothes 18 years old）</td></tr>
                <tr><th>容量・度数</th><td>700ml・43.0%</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税別）／税込 {yenFmt(P_IN)}（当サイト計算）</td></tr>
                <tr><th>熟成</th><td>シェリーシーズニングの樽のみで熟成（ファーストフィルのシェリーカスクの割合が多い）</td></tr>
                <tr><th>色</th><td>ナチュラルカラー</td></tr>
                <tr><th>原産地</th><td>スコットランド（スペイサイド）</td></tr>
                <tr><th>輸入元</th><td>三陽物産株式会社</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※三陽物産「グレンロセス 18年」商品ページより（{off.checked_at}確認）。発売日・価格改定日は記載がないため掲載していません。
          </p>
          <p>
            商品ページのテイスティングコメントでは、香りにオレンジのオイル・バニラ・洋梨とアーモンド、味わいに甘いバニラとジンジャーのスパイス感が挙げられています。
            シェリー樽だけで熟成した18年という点が、価格の背景として読み取れます。
          </p>

          <h2 id="lineup">2. 25年の価格と12年の取り扱い</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>希望小売価格</th><th>三陽物産の掲載</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>グレンロセス 18年</strong>（このページ）</td><td>700ml・43.0%</td><td>27,000円（税別）</td><td>あり</td></tr>
                <tr><td>グレンロセス 25年</td><td>700ml・43.0%</td><td>110,000円（税の表記なし）</td><td>あり</td></tr>
                <tr><td>グレンロセス 12年</td><td>—</td><td>—</td><td>なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※三陽物産の各商品ページ・グレンロセス蒸溜所ページより（{off.checked_at}確認）。25年は商品ページに税別・税込の表記がないため、記載のまま掲載しています。</p>
          <p>
            25年は主にファーストフィルのシェリーシーズニングカスクで熟成したと説明されており、18年の約4倍の価格です。
            「グレンロセス 12年」は検索されることの多い年数ですが、{off.checked_at}時点で三陽物産の掲載はなく、当サイトでは国内の希望小売価格を確認できていません。
            12年の価格を調べる場合は、販売店の表示がどの輸入元の商品かをあわせて確認してください。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「グレンロセス 18年」「グレンロセス18年」「glenrothes 18」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            ボトラーズのカスクストレングス（DRAM MOR・55.2%）と、旧表記の「エルダーズ・リザーブ 18年」2件を除くと、現行表記の18年の単品は{y?.title_filtered_n ?? 0}件でした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>グレンロセス 18年</strong>（700ml・43%）</td>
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
          <p>
            落札は件数が少なく、金額は{range(y)}でした。税込換算の希望小売価格（{yenFmt(P_IN)}）の5〜6割程度の水準です。
            エルダーズ・リザーブ表記の2件は11,611円と13,800円で、現行表記の18年よりも低い落札でした。
            売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>三陽物産「<a href={off.sanyo_glenrothes18} className={linkCls} rel="noopener" target="_blank">グレンロセス 18年</a>」「<a href={off.sanyo_glenrothes25} className={linkCls} rel="noopener" target="_blank">グレンロセス 25年</a>」商品ページ（{off.checked_at}確認）</li>
            <li>三陽物産「<a href={off.sanyo_brand} className={linkCls} rel="noopener" target="_blank">グレンロセス蒸溜所</a>」ブランドページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/balblair-12-teika/" className={linkCls}>バルブレア 12年の定価</Link></li>
              <li><Link href="/articles/tomatin-18-teika/" className={linkCls}>トマーティン 18年の定価</Link></li>
              <li><Link href="/articles/glenfarclas-teika/" className={linkCls}>グレンファークラスの定価</Link></li>
              <li><Link href="/articles/glenrothes-15-teika/" className={linkCls}>グレンロセス 15年の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
