import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-04 新規「グレンフィディック 16年 アストンマーティン」受け皿（kw-expansion amademeshi・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格・仕様はブラウンフォーマンジャパンの PR TIMES リリース（2026/10/2）の「製品概要」のみ：
//   グレンフィディック16年 アストンマーティンデザイン 2026／参考小売価格 15,000円（税別）／43%／700ml／出荷開始 2026/10/26／生産数量限定。
//   リリースは「パートナーシップとして今年で2年目」。前年のデザインの価格・仕様は当サイトで公式資料を確認できていない＝書かない。
// 2026-12-24 ヤフオク取り直し（6/7 の1件が検索の対象期間を外れ、12/6 の 9,900円が加わって8件のまま）・PR TIMES 再確認（変更なし）。12/5「F1 コラボ」500円は「16年」表記が無いため数えない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。8件＝n<20 のため中央値は出さない（範囲のみ）。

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
const range = (a: { min: number | null; max: number | null } | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const yAm = Y["16am"];
const fetchedAt = yAm?.fetched_at ?? "2026-12-24";

const PRICE_EX = 15000; // 参考小売価格（税別）
const PRICE_IN = Math.round(PRICE_EX * 1.1); // 税込換算（当サイト計算）

// 落札の明細（出品タイトルを目視で確認した8件・取得日 2026-12-24）
const lots: { end: string; price: number }[] = [
  { end: "2026-07-15", price: 9295 },
  { end: "2026-08-09", price: 9000 },
  { end: "2026-08-17", price: 9500 },
  { end: "2026-08-20", price: 7920 },
  { end: "2026-09-16", price: 7150 },
  { end: "2026-10-15", price: 8250 },
  { end: "2026-11-29", price: 8250 },
  { end: "2026-12-06", price: 9900 },
];
const SHIP = "2026-10-26";
const before = lots.filter((l) => l.end < SHIP);
const after = lots.filter((l) => l.end >= SHIP);

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "グレンフィディック16年 アストンマーティンデザイン 2026｜参考小売価格15,000円（税別）・出荷日・ヤフオク落札額",
  description: "グレンフィディック16年 アストンマーティンデザイン 2026は、ブラウンフォーマンジャパンが2026年10月26日から出荷した数量限定品で、参考小売価格は15,000円（税別）・700ml・43%です。5種類の樽の構成と、ヤフオクでの「16年 アストンマーティン」の落札額（8件）をまとめています。",
  alternates: { canonical: "/articles/glenfiddich-16-aston-martin/" },
};

const faqs = [
  {
    q: "グレンフィディック16年 アストンマーティンの定価はいくらですか？",
    a: `ブラウンフォーマンジャパンが2026年10月2日に発表したリリースでは、「グレンフィディック16年 アストンマーティンデザイン 2026」（700ml・43%）の参考小売価格は${yenFmt(PRICE_EX)}（税別）です。税込に換算すると${yenFmt(PRICE_IN)}です（10%で当サイトが計算）。`,
  },
  {
    q: "いつ発売されましたか？",
    a: "リリースでは出荷開始日が2026年10月26日、「生産数量限定、無くなり次第販売終了」と記載されています。販売店の店頭に並ぶ日は店舗によって異なります。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `出品タイトルに「グレンフィディック」「16年」「アストンマーティン」とある700mlの出品は${yAm?.filtered_n ?? 0}件で、落札額は${range(yAm)}でした（取得日 ${fetchedAt}）。20件に満たないため中央値は出していません。このうち${before.length}件は2026年デザインの国内出荷開始日（10月26日）より前に終了しており、国内で出荷された2026年デザインではないと考えられます。`,
  },
  {
    q: "2026年より前のアストンマーティンのボトルとは違う商品ですか？",
    a: "リリースではアストンマーティン フォーミュラ1® レースチームとのパートナーシップが「今年で2年目」と記載されています。前年のボトルの価格・樽の構成は、当サイトでは公式の資料で確認できていないため掲載していません。査定の申込みには、缶・ボトルの表記をそのまま書いてください。",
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
  { id: "gaiyou", label: "1. 参考小売価格と製品概要" },
  { id: "taru", label: "2. 5種類の樽の構成" },
  { id: "souba", label: "3. ヤフオクの落札額（8件）" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function Glenfiddich16AstonMartinPage() {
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
            <li><span className="text-foreground">グレンフィディック16年 アストンマーティン</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレンフィディック16年 アストンマーティンデザイン 2026｜参考小売価格・出荷日とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>参考小売価格は<strong>{yenFmt(PRICE_EX)}（税別）</strong>です（税込換算 {yenFmt(PRICE_IN)}）。700ml・43%・生産数量限定です。</li>
              <li>ブラウンフォーマンジャパンの発表で、出荷開始は<strong>2026年10月26日</strong>です。</li>
              <li>ヤフオクで「16年 アストンマーティン」の落札は{yAm?.filtered_n ?? 0}件・<strong>{range(yAm)}</strong>でした。件数が20件未満のため中央値は出していません。</li>
              <li>掲載している落札額は<strong>落札された市場価格</strong>です。業者の買取額はここから手数料等を引いた水準になります。</li>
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

          <h2 id="gaiyou">1. 参考小売価格と製品概要</h2>
          <p>
            グレンフィディックの日本における正規販売代理店であるブラウンフォーマンジャパンは、2026年10月2日に PR TIMES で「グレンフィディック16年 アストンマーティンデザイン 2026」の発売を発表しました。
            アストンマーティン フォーミュラ1® レースチームとのコラボレーションによる限定品で、製品概要は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>グレンフィディック16年 アストンマーティンデザイン 2026</td></tr>
                <tr><th>参考小売価格</th><td>{yenFmt(PRICE_EX)}（税別）</td></tr>
                <tr><th>容量・アルコール度数</th><td>700ml・43%</td></tr>
                <tr><th>出荷開始日</th><td>2026年10月26日（生産数量限定、無くなり次第販売終了）</td></tr>
                <tr><th>パッケージ</th><td>アストンマーティングリーンを基調に、グレンフィディックのブランドロゴとアストンマーティン フォーミュラ1®チームの公式ロゴを配したデザイン</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※ブラウンフォーマンジャパンのリリース（2026年10月2日・PR TIMES）の「製品概要」より（{off.checked_at}確認）。税込換算は10%で当サイトが計算した値です。
          </p>

          <h2 id="taru">2. 5種類の樽の構成</h2>
          <p>
            リリースによると、ファーストフィルのバーボン樽で16年以上熟成させた原酒を軸に、ポートパイプ、オロロソシェリー樽、ワイン樽、フィノシェリー樽の原酒をマリーイングしています。
            モルトマスターのブライアン・キンズマン氏と、アストンマーティン フォーミュラ1® レースチームのエイドリアン・ニューウェイ氏の協業として紹介されています。
            同じグレンフィディックの定番品の買取相場は<Link href="/articles/glenfiddich-kaitori/" className={linkCls}>グレンフィディックの買取相場</Link>にまとめています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額（8件）</h2>
          <p>
            ヤフオクの落札済みオークションを3つの検索語（「グレンフィディック アストンマーティン」「グレンフィディック 16年」「Glenfiddich Aston Martin」）で検索し、重複を除いた{yAm?.raw_n}件の出品タイトルを確認しました。
            「16年」と「アストンマーティン（アストンマーチン）」の両方がタイトルにある700mlの出品だけを数え、ほかの銘柄とのセットは除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>落札終了日</th><th>落札額</th><th>2026年デザインの出荷開始日との前後</th></tr>
              </thead>
              <tbody>
                {lots.map((l, i) => (
                  <tr key={i}>
                    <td>{fmtDate(l.end)}</td>
                    <td>{yenFmt(l.price)}</td>
                    <td>{l.end < SHIP ? "出荷開始日より前（2026年デザイン以前のボトルと考えられる）" : "出荷開始日より後（タイトルからは年を判別できない）"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。終了日の範囲 {fmtDate(yAm?.end_date_from ?? null)}〜{fmtDate(yAm?.end_date_to ?? null)}。<strong>件数が20件未満のため中央値は掲載していません。</strong>これは落札された市場価格であり、買取業者の提示額ではありません。
          </p>
          <p>
            8件のうち{before.length}件は2026年10月26日より前に終了しており、国内で出荷された2026年デザインより前のボトルと考えられます。
            これらの落札額は{yenFmt(Math.min(...before.map((l) => l.price)))}〜{yenFmt(Math.max(...before.map((l) => l.price)))}で、2026年デザインの参考小売価格（税別{yenFmt(PRICE_EX)}）を下回っています。
            出荷開始日より後に終了した出品は{after.length}件（{after.map((l) => yenFmt(l.price)).join("・")}）で、2026年デザインの落札額としてはまだ件数が足りません。
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>デザインの年を確認する</strong>: 2026年に発売された商品の正式名は「グレンフィディック16年 アストンマーティンデザイン 2026」です。購入時期とあわせて、缶・ボトルの表記をそのまま査定の申込みに書いてください。</li>
            <li><strong>缶（外箱）の有無を伝える</strong>: 今回の落札では「缶付」「缶箱有」と書かれた出品がありました。付属品の有無は査定額に影響する場合があります。</li>
            <li><strong>状態を伝える</strong>: 未開栓かどうか、箱のキズの有無を伝えてください。保管については<Link href="/articles/whisky-hokan-houhou/" className={linkCls}>ウイスキーの保管方法</Link>にまとめています。</li>
          </ul>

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
            <li>ブラウンフォーマンジャパン「<a href={off.bfj_2026_10} className={linkCls} rel="noopener" target="_blank">グレンフィディック16年 アストンマーティンデザイン 2026 数量限定発売</a>」（2026年10月2日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{yAm?.query}」。タイトルを目視で確認しています。n&lt;20のため中央値は出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glenfiddich-kaitori/" className={linkCls}>グレンフィディックの買取相場</Link></li>
              <li><Link href="/articles/glenfiddich-30-kaitori/" className={linkCls}>グレンフィディック30年の買取相場</Link></li>
              <li><Link href="/articles/glen-grant-arboralis-teika/" className={linkCls}>グレングラント アルボラリスの定価と落札相場</Link></li>
              <li><Link href="/articles/classic-laddie-teika/" className={linkCls}>ブルックラディ ザ・クラシック・ラディの定価と落札相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
