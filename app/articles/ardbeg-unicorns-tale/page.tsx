import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-09 新規「アードベッグ ユニコーンズテール」受け皿（kw-expansion whisky315・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は PR TIMES リリース 000000718.000006986（2024/7/4・MHD モエ ヘネシー ディアジオ）の商品概要のみ：
//   アードベッグ アンソロジー 14年 ユニコーンズ・テール・700ml・46度・バーボン樽＋マデイラワイン樽（マルムジー）。
//   希望小売価格 21,500円（税別）/23,650円（税込）。コミッティーストア先行 2024/7/9 正午・一般 2024/7/24 より順次。
//   アンソロジー コレクション第2弾（第1弾＝既存 /articles/ardbeg-harpys-tale/ 13年・19,000円税抜）。本数はリリースに記載なし＝書かない。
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

const P_EX = 21500; // 希望小売価格（税別）
const P_IN = 23650; // 希望小売価格（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `アードベッグ ユニコーンズ・テールの定価｜14年・希望小売価格21,500円（税別）とヤフオク落札中央値${med ?? ""}`,
  description: `アードベッグ アンソロジー 14年 ユニコーンズ・テール（700ml・46度）は2024年発売、希望小売価格21,500円（税別）／23,650円（税込）です。マデイラワイン樽の構成と、ヤフオクの落札中央値（${med ?? "集計中"}）、第1弾ハーピーズ・テールとの比較を掲載しています。`,
  alternates: { canonical: "/articles/ardbeg-unicorns-tale/" },
};

const faqs = [
  {
    q: "アードベッグ ユニコーンズ・テールの定価はいくらですか？",
    a: `2024年7月4日に PR TIMES で配信された MHD モエ ヘネシー ディアジオのリリースでは、700mlで希望小売価格${yenFmt(P_EX)}（税別）／${yenFmt(P_IN)}（税込）です。`,
  },
  {
    q: "発売日はいつですか？",
    a: "リリースでは、アードベッグ コミッティーストア（ECサイト）で2024年7月9日（火）正午に先行発売、全国の酒類販売店では2024年7月24日（水）から順次発売と案内されています。販売本数はリリースに記載がありません。",
  },
  {
    q: "アンソロジー コレクションとは何ですか？",
    a: "リリースでは、蒸留所にとって新しい樽の組み合わせで熟成させた、実験的なシングルモルトのシリーズと説明されています。各ボトルの名前は、複数の樽を組み合わせる「ハイブリッド」製法にちなみ、神話上の生き物に由来しています。ユニコーンズ・テールは2023年のハーピーズ・テールに続く第2弾です。",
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
  { id: "teika", label: "1. ユニコーンズ・テールの定価と商品概要" },
  { id: "cask", label: "2. マデイラワイン樽とアンソロジー コレクション" },
  { id: "souba", label: "3. ヤフオクの落札額と定価の差" },
  { id: "hikaku", label: "4. 第1弾ハーピーズ・テールとの比較" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function ArdbegUnicornsTalePage() {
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
            <li><span className="text-foreground">アードベッグ ユニコーンズ・テール</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">アードベッグ ユニコーンズ・テールの定価｜アンソロジー 14年の希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>希望小売価格は<strong>700ml {yenFmt(P_EX)}（税別）／{yenFmt(P_IN)}（税込）</strong>です（2024年7月4日のリリース）。</li>
              <li>アンソロジー コレクションの第2弾で、14年熟成・46度です。一般発売は<strong>2024年7月24日</strong>でした。</li>
              {med && y && <li>ヤフオクの落札中央値は<strong>{med}</strong>（n={y.filtered_n}件）で、税込の希望小売価格を下回っていました。</li>}
              <li>掲載している価格は発売時のものです。現在の店頭価格や在庫は確認していません。</li>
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

          <h2 id="teika">1. ユニコーンズ・テールの定価と商品概要</h2>
          <p>
            「アードベッグ アンソロジー 14年 ユニコーンズ・テール」は、2024年7月4日に MHD モエ ヘネシー ディアジオが PR TIMES で発表した限定品です。
            リリースの商品概要に記載された項目を、次の表にまとめています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>アードベッグ アンソロジー 14年 ユニコーンズ・テール</td></tr>
                <tr><th>容量・度数</th><td>700ml・46度</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税別）／{yenFmt(P_IN)}（税込）</td></tr>
                <tr><th>熟成樽</th><td>バーボン樽・マデイラワイン樽</td></tr>
                <tr><th>発売日</th><td>コミッティーストア先行 2024年7月9日（火）正午／一般 2024年7月24日（水）より順次</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※2024年7月4日のリリース（PR TIMES）より（{off.checked_at}確認）。発売時の価格です。販売本数はリリースに記載がないため掲載していません。
          </p>

          <h2 id="cask">2. マデイラワイン樽とアンソロジー コレクション</h2>
          <p>
            リリースによると、ユニコーンズ・テールは、バーボン樽で熟成したピーティーなアードベッグと、
            アードベッグとして初めてマデイラワイン樽で熟成した原酒をヴァッティング（複数の樽の原酒を混ぜ合わせること）しています。
            マデイラワインの中でも最も甘いとされるマルムジー種の樽を使い、スモークとトロピカルな甘さの両立を狙ったと説明されています。
          </p>
          <p>
            リリースのテイスティングノートでは、香りは焼き立てのバナナブレッドやシロップのかかったスポンジプディング、
            味わいはライムと桃にスモークフルーツが重なり、余韻にはメンソール・クローブ・ウッドスモークが続くとされています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「ユニコーンズテール」「ユニコーンズ テール」「アードベッグ ユニコーン」で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            ユニコーンズ・テールの700ml単品だけを数え、第1弾ハーピーズ・テールとの2本セットなどは除いています。外れ値はIQR（四分位範囲の1.5倍）で除きました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>ユニコーンズ・テール 14年</strong>（700ml・46度）</td>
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
          {y && ok(y) && y.max && (
            <p>
              落札中央値（{med}）は、税込の希望小売価格（{yenFmt(P_IN)}）の約{Math.round(((y.median as number) / P_IN) * 100)}%でした。
              外れ値を除いた{y.filtered_n}件の最高額（{yenFmt(y.max)}）も税込の希望小売価格を下回っており、発売から2年あまりの時点では、二次流通の水準は定価より低い状態です。
              売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取業者の査定額を比べることをおすすめします。
            </p>
          )}

          <h2 id="hikaku">4. 第1弾ハーピーズ・テールとの比較</h2>
          <p>アンソロジー コレクションの2本を、各リリースに記載された内容で並べました。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th><Link href="/articles/ardbeg-harpys-tale/" className={linkCls}>ハーピーズ・テール</Link>（第1弾）</th><th>ユニコーンズ・テール（第2弾）</th></tr>
              </thead>
              <tbody>
                <tr><th>発表</th><td>2023年</td><td>2024年</td></tr>
                <tr><th>熟成年数</th><td>13年</td><td>14年</td></tr>
                <tr><th>容量・度数</th><td>700ml・46度</td><td>700ml・46度</td></tr>
                <tr><th>希望小売価格（税抜）</th><td>19,000円</td><td>21,500円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※ハーピーズ・テールの値は同ページの出典（2023年のリリース）によります。</p>
          <p>
            第2弾は熟成年数が1年長く、希望小売価格（税抜）は2,500円高い設定です。
            アードベッグ・デーの限定品は<Link href="/articles/ardbeg-dolce/" className={linkCls}>アードベッグ ドルチェ</Link>、定番品の相場は<Link href="/articles/ardbeg-nv-kaitori/" className={linkCls}>アードベッグの買取価格</Link>にまとめています。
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
            <li>MHD モエ ヘネシー ディアジオ「<a href={off.mhd_2024_0704} className={linkCls} rel="noopener" target="_blank">「アンソロジー コレクション」待望の第2弾「アードベッグ アンソロジー 14年 ユニコーンズ・テール」</a>」（2024年7月4日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ardbeg-harpys-tale/" className={linkCls}>アードベッグ ハーピーズ・テールの定価</Link></li>
              <li><Link href="/articles/ardbeg-dolce/" className={linkCls}>アードベッグ ドルチェの定価</Link></li>
              <li><Link href="/articles/ardbeg-spectacular/" className={linkCls}>アードベッグ スペクタキュラーの定価</Link></li>
              <li><Link href="/articles/ardbeg-nv-kaitori/" className={linkCls}>アードベッグの買取価格</Link></li>
              <li><Link href="/articles/ardbeg-15-teika/" className={linkCls}>アードベッグ 15年（アンソロジー 15年ほか）の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
