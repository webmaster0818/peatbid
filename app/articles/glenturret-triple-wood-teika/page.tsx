import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-11 新規「グレンタレット トリプルウッド」定価の受け皿（kw-expansion whisky-lab・20時の回〔12/10分の再実行〕・手書き＝週次再生成の対象外）。
// 価格は輸入元・株式会社都光の商品ページ（2026-12-11 確認）と都光 PR TIMES 2025/12/11 のみ:
//   ザ・グレンタレット トリプルウッド 2025リリース 700ml・45%・希望小売価格 6,500円（税抜）・JAN 5060768212102・2025/12/12 数量限定発売・入荷480本。
//   同時発売：12年 2025リリース 46.2%・9,000円・600本／15年 2025リリース 45%・20,000円・360本（いずれも税抜）。
//   2022リリースは IWSC2023 で 99pts（同リリース）。ピーテッドモルトの使用停止・ピートスモークド2種の取りやめ（同リリース）。
//   税込は当サイト計算（×1.1）。ヤフオクは n=12（2021〜2024 リリースの混在）＝中央値なし・範囲のみ。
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
const fetchedAt = y?.fetched_at ?? "2026-12-11";

const P_EX = 6500; // 希望小売価格（税抜）
const P_IN = 7150; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "グレンタレット トリプルウッドの定価｜希望小売価格6,500円（税抜）とヤフオクの落札額",
  description: "ザ・グレンタレット トリプルウッド 2025リリース（700ml・45%）の定価は、輸入元・都光の商品ページで希望小売価格6,500円（税抜）です。2025年12月の入荷本数、12年・15年との価格差、リリース年ごとの度数の違いとヤフオクの落札額をまとめています。",
  alternates: { canonical: "/articles/glenturret-triple-wood-teika/" },
};

const faqs = [
  {
    q: "グレンタレット トリプルウッドの定価はいくらですか？",
    a: `輸入元の株式会社都光の商品ページでは、ザ・グレンタレット トリプルウッド 2025リリース（700ml）の希望小売価格は${yenFmt(P_EX)}（税抜）です。消費税10%を加えると${yenFmt(P_IN)}になります（税込額は当サイトの計算）。`,
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した単品の落札中央値は${med}（n=${y.filtered_n}件）でした。`
      : `当サイトが ${fetchedAt} に確認した単品の落札は${y?.filtered_n ?? 0}件で、金額は${range(y)}でした。2021〜2024年の各リリースが混ざっており、20件にも届かないため中央値は出していません。`,
  },
  {
    q: "リリース年によって中身は違いますか？",
    a: "トリプルウッドはリリース年をラベルに表記して出荷されています。都光の2025年12月の発表では2025リリースは45%で、ヤフオクの出品タイトルには2021年が44%、2022年が45%、2023年が43%、2024年が44%と書かれたものがありました。度数はリリースごとに異なるため、売買の際はラベルのリリース年と度数を確かめてください。",
  },
  {
    q: "グレンタレットのピーテッドはもう出ないのですか？",
    a: "都光の2025年12月11日の発表では、ザ・グレンタレット蒸溜所はサステナビリティの追求とハウススタイルの確立の観点から、2025年の生産を最後にピーテッドモルトの使用を停止し、コアレンジから「ピートスモークド」2種のボトリングを取りやめると説明されています。",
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
  { id: "teika", label: "1. トリプルウッドの定価と商品情報" },
  { id: "lineup", label: "2. 2025リリース3品の価格と入荷本数" },
  { id: "souba", label: "3. ヤフオクでの落札（リリース年別の度数）" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function GlenturretTripleWoodTeikaPage() {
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
            <li><span className="text-foreground">グレンタレット トリプルウッドの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレンタレット トリプルウッドの定価｜希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>ザ・グレンタレット トリプルウッド 2025リリースの希望小売価格は<strong>700ml {yenFmt(P_EX)}（税抜）</strong>です（輸入元・株式会社都光の商品ページ、{off.checked_at}確認）。</li>
              <li>2025年12月12日に数量限定で発売され、都光の発表では今回の入荷数は480本です。</li>
              {y && <li>ヤフオクで確認できた単品の落札は{y.filtered_n}件で、金額は{range(y)}でした（過去のリリースを含む・20件未満のため中央値は出していません）。</li>}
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

          <h2 id="teika">1. トリプルウッドの定価と商品情報</h2>
          <p>
            ザ・グレンタレットは、スコットランドのハイランドにある蒸溜所で、都光の発表では1763年の文書にサロット蒸溜所として記録が残る、現在稼働する中でスコットランド最古の蒸溜所です。
            2019年3月にフランスのクリスタルメゾン「ラリック」のグループがオーナーとなり、マッカランでウイスキーメーカーを務めたボブ・ダルガーノ氏が製造の最高責任者を務めています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>ザ・グレンタレット トリプルウッド 2025リリース（The Glenturret Triple Wood）</td></tr>
                <tr><th>容量・度数</th><td>700ml・45%</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税抜）／税込 {yenFmt(P_IN)}（当サイト計算）</td></tr>
                <tr><th>熟成</th><td>アメリカンオークとヨーロピアンオークの2種のシェリー樽、バーボン樽で熟成した原酒を組み合わせ</td></tr>
                <tr><th>発売</th><td>2025年12月12日・数量限定（入荷480本）</td></tr>
                <tr><th>JANコード</th><td>5060768212102</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※株式会社都光「ザ・グレンタレット トリプルウッド 2025リリース」商品ページ（{off.checked_at}確認）と、同社のプレスリリース（PR TIMES・2025年12月11日）より。度数・発売日・入荷数はプレスリリースの記載です。
          </p>
          <p>
            都光の発表では、同じ商品の2022年リリースがIWSC 2023で99ポイントを獲得したと紹介されています。
            商品ページでは、バニラトフィーや麦芽のアロマにシトラス、ジンジャー、シナモンの香味が重なると説明されています。
          </p>

          <h2 id="lineup">2. 2025リリース3品の価格と入荷本数</h2>
          <p>都光が2025年12月12日に同時に発売したザ・グレンタレットの3品です。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>度数</th><th>希望小売価格（税抜）</th><th>今回入荷数</th><th>トリプルウッドとの差</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>トリプルウッド</strong>（このページ）</td><td>45%</td><td>6,500円</td><td>480本</td><td>—</td></tr>
                <tr><td>12年</td><td>46.2%</td><td>9,000円</td><td>600本</td><td>+2,500円</td></tr>
                <tr><td>15年</td><td>45%</td><td>20,000円</td><td>360本</td><td>+13,500円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※いずれも700ml。株式会社都光の各商品ページ・プレスリリースより（{off.checked_at}確認）。</p>
          <p>
            3品の中でトリプルウッドは最も手頃ですが、入荷数は12年（600本）より少ない480本です。
            年数表記がないため、12年・15年と違って熟成年数は商品ページにも発表にも書かれていません。
          </p>

          <h2 id="souba">3. ヤフオクでの落札（リリース年別の度数）</h2>
          <p>
            ヤフオクの落札済みオークションを「グレンタレット トリプルウッド」「glenturret triple wood」「グレンタレット」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            タイトルに「トリプルウッド」を含むものだけを対象にし、2本以上のセットとほかの銘柄との組み合わせを除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>トリプルウッド</strong>（700ml・各リリース）</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満のため中央値は出していません。2025リリースの落札は、集計期間中には見当たりませんでした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>リリース年（出品タイトルの表記）</th><th>度数の表記</th></tr>
              </thead>
              <tbody>
                <tr><td>2021</td><td>44%</td></tr>
                <tr><td>2022</td><td>45%</td></tr>
                <tr><td>2023</td><td>43%</td></tr>
                <tr><td>2024</td><td>44%</td></tr>
                <tr><td>2025（都光の発表）</td><td>45%</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            単品の落札は{range(y)}で、税込換算の2025リリースの希望小売価格（{yenFmt(P_IN)}）の約3〜8割でした。
            落札額はリリース年や度数の順にはそろっておらず、同じ2023リリースでも3,190円から4,510円まで差がありました。
            売る場合は、ラベルのリリース年と度数を査定時に伝えると、別のリリースと取り違えられるのを防げます。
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
            <li>株式会社都光「<a href={off.toko_tw} className={linkCls} rel="noopener" target="_blank">ザ・グレンタレット トリプルウッド 2025リリース</a>」商品ページ（{off.checked_at}確認）</li>
            <li>株式会社都光「<a href={off.toko_12} className={linkCls} rel="noopener" target="_blank">12年 2025リリース</a>」「<a href={off.toko_15} className={linkCls} rel="noopener" target="_blank">15年 2025リリース</a>」商品ページ（{off.checked_at}確認）</li>
            <li>株式会社都光「<a href={off.pr_2025} className={linkCls} rel="noopener" target="_blank">スコットランド最古の蒸溜所「ザ・グレンタレット」から最新の限定ボトリングシリーズが入荷</a>」（PR TIMES・2025年12月11日）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glen-scotia-10-teika/" className={linkCls}>グレンスコシア 10年の定価</Link></li>
              <li><Link href="/articles/tomatin-12-teika/" className={linkCls}>トマーティン 12年の定価</Link></li>
              <li><Link href="/articles/balblair-12-teika/" className={linkCls}>バルブレア 12年の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
