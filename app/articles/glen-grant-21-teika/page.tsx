import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-11 新規「グレングラント 21年」定価の受け皿（kw-expansion whisky-lab・20時の回〔12/10分の再実行〕・手書き＝週次再生成の対象外）。
// 価格は輸入元（CT Spirits Japan → CAMPARI JAPAN）の PR TIMES のみ（2026-12-11 確認）:
//   21年 2023/6/12 発表・6/13 発売・700ml・46%・希望小売価格 40,000円（税抜）・ギフトボックス入り・2023年度は数量限定。
//   GLASSHOUSE COLLECTION：25年 2024/10/25 発表・11/1 発売・100,000円／30年 2025/9/1 発売・450,000円（税抜・46%・700ml）。
//   価格改定リリース（2023/6/16・2024/7/9・2026/9/4）の対象に21年は含まれていない＝「改定は確認できていない」と書く（改定なしとは断定しない）。
//   既存 glen-grant-kaitori（10/12/18年の相場）・glen-grant-arboralis-teika とは別の語。税込は当サイト計算。ヤフオクは n=4＝範囲のみ。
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

const P_EX = 40000; // 希望小売価格（税抜）
const P_IN = 44000; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "グレングラント 21年の定価｜希望小売価格40,000円（税抜）とヤフオクの落札額",
  description: "グレングラント 21年（700ml・46%）の定価は、輸入元が2023年6月に発表した希望小売価格40,000円（税抜）です。GLASSHOUSE COLLECTIONの25年・30年との価格差、価格改定の対象かどうか、ヤフオクでの落札額をまとめています。",
  alternates: { canonical: "/articles/glen-grant-21-teika/" },
};

const faqs = [
  {
    q: "グレングラント 21年の定価はいくらですか？",
    a: `輸入元のCT Spirits Japan（現 CAMPARI JAPAN）が2023年6月12日に発表した希望小売価格は、700ml・46%・ギフトボックス入りで${yenFmt(P_EX)}（税抜）です。消費税10%を加えると${yenFmt(P_IN)}になります（税込額は当サイトの計算）。`,
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した単品の落札中央値は${med}（n=${y.filtered_n}件）でした。`
      : `当サイトが ${fetchedAt} に確認した蒸溜所のオフィシャルボトルの落札は${y?.filtered_n ?? 0}件で、金額は${range(y)}でした。20件に届かないため中央値は出していません。`,
  },
  {
    q: "グレングラント 21年は値上げされましたか？",
    a: "CAMPARI JAPAN（旧 CT Spirits Japan）がPR TIMESで公表した価格改定のお知らせ（2023年6月・2024年7月・2026年9月）の対象製品に、21年は含まれていませんでした。ただし、当サイトが確認できたのはこれらの公表資料だけで、21年の価格が変わっていないことを示す資料ではありません。",
  },
  {
    q: "ゴードン＆マクファイルなどの「グレングラント 21年」も同じ商品ですか？",
    a: "別の商品です。ゴードン＆マクファイルやケイデンヘッドなどのボトラーズが瓶詰めした21年熟成のグレングラントは、度数や容量、蒸溜年が蒸溜所のオフィシャルボトルと異なります。このページの価格と落札額は、2023年発売の蒸溜所のオフィシャルボトル（46%）だけを対象にしています。",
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
  { id: "teika", label: "1. グレングラント 21年の定価と商品情報" },
  { id: "glasshouse", label: "2. GLASSHOUSE COLLECTION 3品の価格" },
  { id: "kaitei", label: "3. 価格改定のお知らせとの関係" },
  { id: "souba", label: "4. ヤフオクでの落札" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function GlenGrant21TeikaPage() {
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
            <li><span className="text-foreground">グレングラント 21年の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレングラント 21年の定価｜希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>グレングラント 21年の希望小売価格は<strong>700ml {yenFmt(P_EX)}（税抜）</strong>です（輸入元 2023年6月12日発表・ギフトボックス入り）。</li>
              <li>21年・25年・30年の3品で構成される「GLASSHOUSE COLLECTION」の第一弾で、25年（100,000円）・30年（450,000円）より手頃です（いずれも税抜）。</li>
              {y && <li>ヤフオクで確認できたオフィシャルボトルの落札は{y.filtered_n}件で、金額は{range(y)}でした（20件未満のため中央値は出していません）。</li>}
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

          <h2 id="teika">1. グレングラント 21年の定価と商品情報</h2>
          <p>
            グレングラント 21年は、スペイサイドのグレングラント蒸溜所が2023年に発売した長期熟成のシングルモルトです。
            輸入元の発表では、1961年に15歳で樽職人見習いとしてキャリアを始めたマスターディスティラーのデニス・マルコム氏が、自ら樽を選んだと紹介されています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>グレングラント 21年（The Glen Grant 21 Years Old）</td></tr>
                <tr><th>容量・度数</th><td>700ml・46%</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税抜）／税込 {yenFmt(P_IN)}（当サイト計算）・ギフトボックス入り</td></tr>
                <tr><th>熟成</th><td>オロロソシェリー樽とバーボン樽の原酒を、蒸溜所で最も伝統のある石造りの4番倉庫で熟成</td></tr>
                <tr><th>仕様</th><td>ノンチルフィルタード（冷却ろ過なし）</td></tr>
                <tr><th>発売</th><td>2023年6月13日（2023年度は数量限定）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※CT Spirits Japan「グレングラント21年を発売」（PR TIMES・2023年6月12日）より。発表元のアカウント名は現在 CAMPARI JAPAN 株式会社です。
          </p>
          <p>
            発表資料のテイスティングノートでは、香りは完熟した甘い桃・トフィー・レーズン、味はトロピカルフルーツとクリーミーなバターの風味、余韻はキャラメリゼされたクレームブリュレと説明されています。
            同じ発表で、21年はアルボラリス・10年・12年・15年・18年に続く、ラインナップの中でもよりプレミアムな商品と位置づけられています。
          </p>

          <h2 id="glasshouse">2. GLASSHOUSE COLLECTION 3品の価格</h2>
          <p>
            CAMPARI JAPANの2025年9月の発表では、21年を第一弾、25年を第二弾、30年を最終章とする3品を「GLASSHOUSE COLLECTION」と呼んでいます。
            名前は、創業者の息子で「ザ・メジャー」と呼ばれたグラント氏が世界中から持ち帰った植物を育てたガラス張りの温室に由来します。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>発売</th><th>度数</th><th>希望小売価格（税抜）</th><th>21年との差</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>21年</strong>（このページ）</td><td>2023年6月13日</td><td>46%</td><td>40,000円</td><td>—</td></tr>
                <tr><td>25年</td><td>2024年11月1日</td><td>46%</td><td>100,000円</td><td>+60,000円</td></tr>
                <tr><td>30年</td><td>2025年9月1日</td><td>46%</td><td>450,000円</td><td>+410,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※いずれも700ml。輸入元の各発表（PR TIMES・2023年6月12日、2024年10月25日、2025年9月1日）より。</p>
          <p>
            25年は21年の2.5倍、30年は約11倍の価格です。
            3品とも、2024年6月に引退したデニス・マルコム氏が在任中に手がけたシリーズと発表されています。
          </p>

          <h2 id="kaitei">3. 価格改定のお知らせとの関係</h2>
          <p>
            輸入元がPR TIMESで公表した価格改定のお知らせのうち、グレングラントの製品が含まれていたものを並べました。21年はどの回の対象製品にも入っていません。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>公表日</th><th>適用</th><th>グレングラントの対象製品</th></tr>
              </thead>
              <tbody>
                <tr><td>2023年6月16日</td><td>2023年10月2日出荷分</td><td>アルボラリス 700ml</td></tr>
                <tr><td>2024年7月9日</td><td>2024年10月1日出荷分</td><td>10年 700ml</td></tr>
                <tr><td>2026年9月4日</td><td>2026年10月1日出荷分</td><td>アルボラリス 700ml</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※各お知らせの「価格改定対象製品」の欄より。アルボラリスの改定は<Link href="/articles/glen-grant-arboralis-teika/" className={linkCls}>グレングラント アルボラリスの定価</Link>のページで扱っています。</p>

          <h2 id="souba">4. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「グレングラント 21年」「グレングラント21年」「glen grant 21」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            ゴードン＆マクファイルやケイデンヘッド、シングルカスクなどボトラーズの21年、蒸溜年を表記したボトル、ミニチュアの空き瓶を除くと、蒸溜所のオフィシャルボトルは{y?.title_filtered_n ?? 0}件でした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>グレングラント 21年</strong>（700ml・46%）</td>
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
            落札は{range(y)}で、税込換算の希望小売価格（{yenFmt(P_IN)}）の約4〜6割でした。
            出品タイトルには「2023リリース」「2024リリース」の表記があり、どちらも46%・700mlでした。
            出品数が少なく、1件の落札で範囲が大きく動くため、売る場合は複数の買取店の査定額を比べてください。
          </p>

          <h2 id="faq">5. よくある質問</h2>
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

          <h2 id="sources">6. 出典・集計方法</h2>
          <ul className="text-sm">
            <li>CT Spirits Japan「<a href={off.pr_21} className={linkCls} rel="noopener" target="_blank">長期熟成「グレングラント21年」を発売</a>」（PR TIMES・2023年6月12日、{off.checked_at}確認）</li>
            <li>CAMPARI JAPAN「<a href={off.pr_25} className={linkCls} rel="noopener" target="_blank">グレングラント25年を発売</a>」（2024年10月25日）・「<a href={off.pr_30} className={linkCls} rel="noopener" target="_blank">グレングラント30年を発売</a>」（2025年9月1日）</li>
            <li>価格改定のお知らせ（<a href={off.pr_kaitei_2023} className={linkCls} rel="noopener" target="_blank">2023年6月16日</a>・<a href={off.pr_kaitei_2024} className={linkCls} rel="noopener" target="_blank">2024年7月9日</a>・<a href={off.pr_kaitei_2026} className={linkCls} rel="noopener" target="_blank">2026年9月4日</a>）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glen-grant-kaitori/" className={linkCls}>グレングラントの買取相場（10年・12年・18年）</Link></li>
              <li><Link href="/articles/glen-grant-arboralis-teika/" className={linkCls}>グレングラント アルボラリスの定価</Link></li>
              <li><Link href="/articles/glen-grant-arboralis-cask-strength/" className={linkCls}>グレングラント アルボラリス カスクストレングス</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
