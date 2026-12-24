import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-12 新規「グレンロセス 15年」定価の受け皿（kw-expansion whisky-lab・20時の回・手書き＝週次再生成の対象外）。
// 価格は The Edrington Group の PR TIMES リリース（2026/7/23・000000009.000171077）のみ:
//   ザ・グレンロセス 15年 700ml・43%・希望小売価格 16,500円（税込）・2026/8/3 発売・ヨーロピアンオークのシェリーシーズニング樽で15年・ナチュラルカラー。
//   商品についての問い合わせ先＝三陽物産。三陽物産のブランドページ（12/12 確認）の掲載は 18年・25年のみ（15年はまだ載っていない）。
//   18年 27,000円（税別）・25年 110,000円（税の表記なし）は三陽物産の商品ページ（glenrothes-18-teika と同じ出典）。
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
const y = Y["15"];
const fetchedAt = y?.fetched_at ?? "2026-12-12";
const P_IN = 16500; // 希望小売価格（税込・リリース記載）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "グレンロセス 15年の定価｜希望小売価格16,500円（税込）・2026年8月発売と18年・25年の価格",
  description: "グレンロセス 15年（700ml・43%）の定価は、2026年7月23日のリリースで希望小売価格16,500円（税込）、2026年8月3日発売です。シェリーシーズニング樽での熟成、18年・25年との価格の比較、ヤフオクでの落札額をまとめています。",
  alternates: { canonical: "/articles/glenrothes-15-teika/" },
};

const faqs = [
  {
    q: "グレンロセス 15年の定価はいくらですか？",
    a: `The Edrington Group が2026年7月23日に出したリリースでは、ザ・グレンロセス 15年（700ml・43%）の希望小売価格は${yenFmt(P_IN)}（税込）です。発売日は2026年8月3日です。`,
  },
  {
    q: "グレンロセス 15年はいつから日本で買えますか？",
    a: "リリースでは、2026年8月3日（月）から全国の酒類量販店やオンラインストアで販売を開始すると案内されています。販売状況や取り扱いは地域や店舗によって異なる場合があるとされています。",
  },
  {
    q: "18年・25年との価格の違いは？",
    a: `輸入元の三陽物産の商品ページでは、18年の希望小売価格は27,000円（税別）、25年は110,000円（税の表記なし）です。15年の${yenFmt(P_IN)}（税込）は、18年の税込換算（29,700円・当サイト計算）の約6割です。`,
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトが ${fetchedAt} に確認した15年（700ml・43%）の単品の落札は${y?.filtered_n ?? 0}件で、金額は${range(y)}でした。発売から日が浅く件数が少ないため、中央値は出していません。`,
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
  { id: "teika", label: "1. グレンロセス 15年の定価と商品情報" },
  { id: "lineup", label: "2. 18年・25年との価格の比較" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function Glenrothes15TeikaPage() {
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
            <li><span className="text-foreground">グレンロセス 15年の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレンロセス 15年の定価｜希望小売価格と18年・25年との比較</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>グレンロセス 15年の希望小売価格は<strong>700ml {yenFmt(P_IN)}（税込）</strong>です（The Edrington Group のリリース、2026年8月3日発売）。</li>
              <li>同じブランドの18年は27,000円（税別）、25年は110,000円で、15年は3品の中でもっとも手頃な価格です。</li>
              {y && <li>ヤフオクで確認できた15年の単品の落札は{y.filtered_n}件で、金額は{range(y)}でした（20件未満のため中央値は出していません）。</li>}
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

          <h2 id="teika">1. グレンロセス 15年の定価と商品情報</h2>
          <p>
            グレンロセスは1879年創業の、スコットランド・スペイサイドの蒸溜所です。
            日本では18年と25年が販売されてきましたが、2026年8月3日に新しく「ザ・グレンロセス 15年」が加わりました。
            リリースでは、15年は既存の25年・18年とともにブランドのプレミアムなラインアップの1本と位置づけられています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>ザ・グレンロセス 15年（THE GLENROTHES 15）</td></tr>
                <tr><th>容量・度数</th><td>700ml・43%</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_IN)}（税込）</td></tr>
                <tr><th>発売日</th><td>2026年8月3日（月）</td></tr>
                <tr><th>熟成</th><td>ヨーロピアンオークのシェリーシーズニング樽で15年</td></tr>
                <tr><th>色</th><td>樽由来の100%ナチュラルカラー</td></tr>
                <tr><th>販売</th><td>全国の酒類量販店・オンラインストア</td></tr>
                <tr><th>商品の問い合わせ先</th><td>三陽物産株式会社</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※The Edrington Group「スコッチウイスキー「ザ・グレンロセス」より〈ザ・グレンロセス15〉が2026年8月3日(月)に新発売」（PR TIMES、2026年7月23日）より（{off.checked_at}確認）。
          </p>
          <p>
            リリースによると、マスターウイスキーメーカーのローラ・ランプリング氏がすべての樽を定期的に香りと味わいで確かめ、一樽ずつ選んでいます。
            樽はスペインで特注・シーズニングしたオーク樽で、パッケージは蒸溜所の周辺の自然から着想したライケングリーンの箱、ボトルは円筒形の「ディスティラリーボトル」です。
            テイスティングノートには、ダークブラウンシュガーやベイクドフルーツの香り、キャラメリゼした洋梨やダークチョコレートの味わいが挙げられています。
          </p>
          <p>
            なお、{off.checked_at}時点で輸入元・三陽物産のグレンロセス蒸溜所ページに掲載されている商品は18年と25年の2品で、15年はまだ掲載されていません。
            価格はリリースの記載をもとにしています。
          </p>

          <h2 id="lineup">2. 18年・25年との価格の比較</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>希望小売価格</th><th>出典</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>グレンロセス 15年</strong>（このページ）</td><td>700ml・43%</td><td>16,500円（税込）</td><td>2026/7/23 リリース</td></tr>
                <tr><td><Link href="/articles/glenrothes-18-teika/" className={linkCls}>グレンロセス 18年</Link></td><td>700ml・43.0%</td><td>27,000円（税別）／税込29,700円（当サイト計算）</td><td>三陽物産 商品ページ</td></tr>
                <tr><td>グレンロセス 25年</td><td>700ml・43.0%</td><td>110,000円（税の表記なし）</td><td>三陽物産 商品ページ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※18年・25年は三陽物産の各商品ページより（{off.checked_at}確認）。25年は商品ページに税別・税込の表記がないため、記載のまま掲載しています。</p>
          <p>
            税込でそろえると、15年は18年の約6割の価格です。18年も15年と同じくシェリーシーズニングの樽で熟成されたと説明されており、熟成年数の差が価格の差にあらわれています。
            「グレンロセス 10年」「グレンロセス 12年」は、{off.checked_at}時点で国内の希望小売価格を公式に確認できていないため、当サイトでは掲載していません。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「グレンロセス 15」「グレンロセス15」「glenrothes 15」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            ボトラーズ商品（蒸溜年入り・52%）と別銘柄との2本セットを除くと、現行の15年（700ml・43%）の単品は{y?.title_filtered_n ?? 0}件でした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>グレンロセス 15年</strong>（700ml・43%）</td>
                    <td>{ok(y) ? yenFmt(y.median as number) : "データ不足（n<20）"}</td>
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
            発売から4か月ほどで、落札はまだ{y?.filtered_n ?? 0}件です（{range(y)}）。希望小売価格（{yenFmt(P_IN)}）の6割前後の金額でしたが、1件だけでは相場とはいえません。
            件数が増えた時点で集計を更新します。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>The Edrington Group「<a href={off.prtimes_15} className={linkCls} rel="noopener" target="_blank">スコッチウイスキー「ザ・グレンロセス」より〈ザ・グレンロセス15〉が2026年8月3日(月)に新発売</a>」（PR TIMES、2026年7月23日・{off.checked_at}確認）</li>
            <li>三陽物産「<a href={off.sanyo_glenrothes18} className={linkCls} rel="noopener" target="_blank">グレンロセス 18年</a>」「<a href={off.sanyo_glenrothes25} className={linkCls} rel="noopener" target="_blank">グレンロセス 25年</a>」商品ページ・「<a href={off.sanyo_brand} className={linkCls} rel="noopener" target="_blank">グレンロセス蒸溜所</a>」ブランドページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glenrothes-18-teika/" className={linkCls}>グレンロセス 18年の定価</Link></li>
              <li><Link href="/articles/balblair-12-teika/" className={linkCls}>バルブレア 12年の定価</Link></li>
              <li><Link href="/articles/tomatin-18-teika/" className={linkCls}>トマーティン 18年の定価</Link></li>
              <li><Link href="/articles/glenfarclas-teika/" className={linkCls}>グレンファークラスの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/benromach-12-teika/" className={linkCls}>ベンロマック 12年の定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
