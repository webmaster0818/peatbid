import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-11 新規「グレンスコシア 10年」定価の受け皿（kw-expansion whisky-lab・20時の回〔12/10分の再実行〕・手書き＝週次再生成の対象外）。
// 価格は輸入元・株式会社都光の商品ページのみ（2026-12-11 確認）:
//   グレンスコシア 10年 700ml・希望小売価格 7,000円（税抜）・JAN 5016840772262。ノンピートモルト原酒のみ・1stフィルのバーボン樽で10年熟成。
//   同社のグレンスコシア：カンベルタウンハーバー 5,000／ダブルカスク 6,000／12年 8,500／15年 13,000／ヴィクトリアーナ 15,000／18年 22,000（税抜・700ml）。
//   12年は都光 PR TIMES 2026/5/25（46%・8,500円+税）。10年の度数は商品ページに記載なし＝本文では書かない（ヤフオクのタイトル表記のみ紹介）。
//   発売日・価格改定日の記載なし＝書かない。税込は当サイト計算（×1.1）。ヤフオクは n=18＝中央値なし・範囲のみ。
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

const P_EX = 7000; // 希望小売価格（税抜）
const P_IN = 7700; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "グレンスコシア 10年の定価｜希望小売価格7,000円（税抜）とヤフオクの落札額",
  description: "キャンベルタウンのシングルモルト「グレンスコシア 10年」（700ml）の定価は、輸入元・都光の商品ページで希望小売価格7,000円（税抜）です。2026年5月に発売された12年や15年・18年との価格差、ヤフオクでの落札額の範囲をまとめています。",
  alternates: { canonical: "/articles/glen-scotia-10-teika/" },
};

const faqs = [
  {
    q: "グレンスコシア 10年の定価はいくらですか？",
    a: `輸入元の株式会社都光の商品ページでは、グレンスコシア 10年（700ml）の希望小売価格は${yenFmt(P_EX)}（税抜）です。消費税10%を加えると${yenFmt(P_IN)}になります（税込額は当サイトの計算）。`,
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した単品の落札中央値は${med}（n=${y.filtered_n}件）でした。`
      : `当サイトが ${fetchedAt} に確認した単品の落札は${y?.filtered_n ?? 0}件で、金額は${range(y)}でした。20件に届かないため中央値は出していません。`,
  },
  {
    q: "10年と12年はどう違いますか？",
    a: "都光の商品ページでは、10年はノンピートのモルト原酒だけを1stフィルのバーボン樽で10年熟成したもの、12年は1stフィルのバーボンバレルで12年以上熟成した蒸溜所のハウススタイルを体現するものと説明されています。12年は2026年5月に都光が新たなフラッグシップとして発売したボトルで、希望小売価格は10年より1,500円高い8,500円（税抜）です。",
  },
  {
    q: "「フルーツ＆ジェンティル・スパイス」と書かれた10年は別の商品ですか？",
    a: "ヤフオクには、ラベルの味わい表記を商品名に含めた「フルーツ＆ジェンティル・スパイス 10年」という出品がありました。容量・年数・度数の表記が通常の10年と同じだったため、このページでは同じ10年として集計しています。都光の商品ページにはこの表記の記載はありません。",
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
  { id: "teika", label: "1. グレンスコシア 10年の定価と商品情報" },
  { id: "lineup", label: "2. グレンスコシアの定番品の価格" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function GlenScotia10TeikaPage() {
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
            <li><span className="text-foreground">グレンスコシア 10年の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレンスコシア 10年の定価｜希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>グレンスコシア 10年の希望小売価格は<strong>700ml {yenFmt(P_EX)}（税抜）</strong>です（輸入元・株式会社都光の商品ページ、{off.checked_at}確認）。</li>
              <li>同じ蒸溜所の定番品では、ダブルカスク（6,000円）と2026年5月発売の12年（8,500円）の間の価格です（いずれも税抜）。</li>
              {y && <li>ヤフオクで確認できた単品の落札は{y.filtered_n}件で、金額は{range(y)}でした（20件未満のため中央値は出していません）。</li>}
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

          <h2 id="teika">1. グレンスコシア 10年の定価と商品情報</h2>
          <p>
            グレンスコシアは、スコットランド西部の港町キャンベルタウンで1832年に創業した蒸溜所です。
            都光の紹介によると、かつて50以上の蒸溜所があったキャンベルタウンで今も稼働している数少ない蒸溜所の一つで、2014年にロッホローモンドグループが所有して以降、多くの商品を出しています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>グレンスコシア 10年（Glen Scotia 10 Years Old）</td></tr>
                <tr><th>種類</th><td>シングルモルト・スコッチ・ウイスキー（キャンベルタウン）</td></tr>
                <tr><th>容量</th><td>700ml</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税抜）／税込 {yenFmt(P_IN)}（当サイト計算）</td></tr>
                <tr><th>原酒・熟成</th><td>ノンピートのモルト原酒のみ・1stフィルのバーボン樽で10年熟成</td></tr>
                <tr><th>JANコード</th><td>5016840772262</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※株式会社都光「グレンスコシア 10年」商品ページより（{off.checked_at}確認）。商品ページには度数・発売日・価格改定日の記載がないため掲載していません。
          </p>
          <p>
            商品ページでは、柔らかな潮の香りに青い柑橘類のアロマ、クリーミーなバニラやスパイスの風味が重なると説明されています。
            ヤフオクに出品されている10年のタイトルには「40%」と書かれたものが多く、「クラシック キャンベルタウン モルト」の表記がある箱付きのボトルも見られました。
          </p>

          <h2 id="lineup">2. グレンスコシアの定番品の価格</h2>
          <p>都光の商品ページに掲載されているグレンスコシアの7品を、希望小売価格（税抜）の順に並べました。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>熟成（商品ページの記載）</th><th>希望小売価格（税抜）</th><th>10年との差</th></tr>
              </thead>
              <tbody>
                <tr><td>カンベルタウンハーバー</td><td>1stフィルのバーボン樽原酒100%</td><td>5,000円</td><td>−2,000円</td></tr>
                <tr><td>ダブルカスク</td><td>1stフィルのバーボン樽→PXシェリー樽で12か月後熟</td><td>6,000円</td><td>−1,000円</td></tr>
                <tr><td><strong>10年</strong>（このページ）</td><td>1stフィルのバーボン樽で10年</td><td>7,000円</td><td>—</td></tr>
                <tr><td>12年</td><td>1stフィルのバーボンバレルで12年以上</td><td>8,500円</td><td>+1,500円</td></tr>
                <tr><td>15年</td><td>アメリカンオーク樽で15年以上→シェリー樽で後熟</td><td>13,000円</td><td>+6,000円</td></tr>
                <tr><td>ヴィクトリアーナ</td><td>ディープチャー樽とPXシェリー樽で後熟した原酒</td><td>15,000円</td><td>+8,000円</td></tr>
                <tr><td>18年</td><td>アメリカンオーク樽→1stフィルのオロロソシェリー樽で1年後熟</td><td>22,000円</td><td>+15,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※いずれも700ml。株式会社都光の各商品ページより（{off.checked_at}確認）。12年の度数46%と発売の経緯は、都光の2026年5月25日のプレスリリースによります。</p>
          <p>
            年数表記のある4品のうち、10年は最も手頃な価格です。
            12年は、都光のプレスリリースで「原酒不足を10年間に及ぶ生産体制の拡張で克服」して発売した新たな定番と紹介されており、10年と12年が同時に商品ページに掲載されています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「グレンスコシア 10年」「グレンスコシア10年」「glen scotia 10」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            2本以上のセット、ヘビリーピーテッドの10年、キャンベルタウン・モルト・フェスティバル向けの限定品（56.1%）、ボトラーズの蒸溜年表記品を除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>グレンスコシア 10年</strong>（700ml）</td>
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
            単品の落札は{range(y)}で、税込換算の希望小売価格（{yenFmt(P_IN)}）の約3〜7割でした。
            4,500円を超えた5件は、いずれも2026年10月上旬に続けて落札された「新品・箱付」の出品で、そのほかは2,600〜4,000円でした。
            同じ10年でも出品の条件で落札額に差があるため、売る場合は箱や付属品の有無を確かめたうえで、買取店の査定額と比べてください。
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
            <li>株式会社都光「<a href={off.toko_10} className={linkCls} rel="noopener" target="_blank">グレンスコシア 10年</a>」商品ページ（{off.checked_at}確認）</li>
            <li>株式会社都光「<a href={off.toko_harbour} className={linkCls} rel="noopener" target="_blank">カンベルタウンハーバー</a>」「<a href={off.toko_double} className={linkCls} rel="noopener" target="_blank">ダブルカスク</a>」「<a href={off.toko_12} className={linkCls} rel="noopener" target="_blank">12年</a>」「<a href={off.toko_15} className={linkCls} rel="noopener" target="_blank">15年</a>」「<a href={off.toko_victoriana} className={linkCls} rel="noopener" target="_blank">ヴィクトリアーナ</a>」「<a href={off.toko_18} className={linkCls} rel="noopener" target="_blank">18年</a>」商品ページ（{off.checked_at}確認）</li>
            <li>株式会社都光「<a href={off.pr_12} className={linkCls} rel="noopener" target="_blank">グレンスコシアから12年が満を持して登場</a>」（PR TIMES・2026年5月25日）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/inchmurrin-teika/" className={linkCls}>インチマリンの定価（同じロッホローモンドグループ）</Link></li>
              <li><Link href="/articles/glenturret-triple-wood-teika/" className={linkCls}>ザ・グレンタレット トリプルウッドの定価</Link></li>
              <li><Link href="/articles/kilkerran-teika/" className={linkCls}>キルケランの定価</Link></li>
              <li><Link href="/articles/hazelburn-10-teika/" className={linkCls}>ヘーゼルバーン 10年の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/noble-rebel-teika/" className={linkCls}>ノーブルレブルの定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
