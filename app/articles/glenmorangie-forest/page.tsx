import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-08 新規「グレンモーレンジ フォレスト」受け皿（kw-expansion whisky777・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は PR TIMES リリース 000000593.000006986（2023/1/25・MHD モエ ヘネシー ディアジオ）の商品概要のみ：
//   限定品・2023/2/15（水）より順次販売・700ml・46度・熟成樽 バーボン樽・希望小売価格 12,400円（税抜）/13,640円（税込）。
//   物語シリーズ第3弾「森の物語」（第1弾 ケーク 2020・第2弾 ウィンター 2022）・ヘザー/ジュニパーベリー/白樺の樹皮で乾燥させた大麦・ラベル イラストはポム・チャン（同リリース）。
//   限定本数はリリースに記載なし＝書かない。ケーク・ウィンターの価格もこのリリースに無い＝書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。n<20 のため範囲だけを出す。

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
const fetchedAt = y?.fetched_at ?? "2026-12-08";

const P_EX = 12400; // 希望小売価格（税抜）2023年発表
const P_IN = 13640; // 同リリース記載の税込

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "グレンモーレンジィ フォレストの定価｜希望小売価格12,400円（税抜）・物語シリーズ第3弾のヤフオク落札額",
  description: "グレンモーレンジィ フォレストは2023年2月15日から順次発売された物語シリーズ第3弾の限定品です。700ml・46度・希望小売価格12,400円（税抜）／13,640円（税込）。森の植物で乾燥させた大麦の内容と、ヤフオクの落札額を掲載しています。",
  alternates: { canonical: "/articles/glenmorangie-forest/" },
};

const faqs = [
  {
    q: "グレンモーレンジィ フォレストの定価はいくらですか？",
    a: `2023年1月25日に PR TIMES で配信された MHD モエ ヘネシー ディアジオのリリースでは、700ml・46度で希望小売価格${yenFmt(P_EX)}（税抜）／${yenFmt(P_IN)}（税込）です。`,
  },
  {
    q: "フォレストの発売日はいつですか？",
    a: "2023年2月15日（水）より順次販売された限定品です。販売本数はリリースに記載がありません。",
  },
  {
    q: "「ア・テイル・オブ・ザ・フォレスト」と同じものですか？",
    a: "国内のリリースでは「グレンモーレンジィ フォレスト」、シリーズ名は「森の物語」と紹介されています。ヤフオクには英語名「A Tale of the Forest」と書かれた出品もあり、当サイトの集計では容量・度数が同じ700ml・46%の出品を同じ品として数えています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y
      ? `当サイトが ${fetchedAt} に集計した700ml単品の落札額は${range(y)}（${y.filtered_n}件）です。20件未満のため中央値は掲載していません。`
      : "落札データを集計中です。",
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
  { id: "teika", label: "1. フォレストの定価と商品概要" },
  { id: "story", label: "2. 物語シリーズ第3弾「森の物語」と森の植物で乾燥させた大麦" },
  { id: "souba", label: "3. ヤフオクの落札額" },
  { id: "hikaku", label: "4. ほかのグレンモーレンジィとの比較" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function GlenmorangieForestPage() {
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
            <li><span className="text-foreground">グレンモーレンジィ フォレスト</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレンモーレンジィ フォレストの定価｜2023年発売の限定品の希望小売価格とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>希望小売価格は<strong>700ml {yenFmt(P_EX)}（税抜）／{yenFmt(P_IN)}（税込）</strong>です（2023年1月25日のリリース）。</li>
              <li>発売は<strong>2023年2月15日</strong>から順次。ケーク、ウィンターに続く物語シリーズ第3弾の限定品です。</li>
              {y && <li>ヤフオクの700ml単品は<strong>{range(y)}</strong>で落札されています（{y.filtered_n}件・中央値は20件未満のため非掲載）。</li>}
              <li>落札額は個人間の取引価格です。買取業者の査定額は、ここから販売経費を差し引いた水準になるのが一般的です。</li>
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

          <h2 id="teika">1. フォレストの定価と商品概要</h2>
          <p>
            グレンモーレンジィ フォレストは、2023年1月25日に MHD モエ ヘネシー ディアジオが PR TIMES で配信したリリースで発表されました。
            リリースに記載された商品の項目を表にまとめています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>グレンモーレンジィ フォレスト</td></tr>
                <tr><th>容量</th><td>700ml</td></tr>
                <tr><th>アルコール度数</th><td>46度</td></tr>
                <tr><th>熟成樽</th><td>バーボン樽</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税抜）／{yenFmt(P_IN)}（税込）</td></tr>
                <tr><th>発売日</th><td>2023年2月15日（水）より順次販売（限定商品）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※2023年1月25日のリリース（PR TIMES）より（{off.checked_at}確認）。発売時の価格であり、現在の店頭価格や在庫は確認していません。販売本数はリリースに記載がありません。
          </p>

          <h2 id="story">2. 物語シリーズ第3弾「森の物語」と森の植物で乾燥させた大麦</h2>
          <p>
            リリースでは、フォレストを2020年の「ケーク」、2022年の「ウィンター」に続く物語シリーズの第3弾と位置づけています。
            グレンモーレンジィとして初めて、森のボタニカル植物を加えて焚いた火で乾燥させた大麦から造ったウイスキーと説明されています。
          </p>
          <p>
            乾燥に使った植物は、試行錯誤の末に選ばれたヘザー、ジュニパーベリー、白樺の樹皮です。
            最高蒸留製造責任者のビル・ラムズデン博士が、自宅近くの森の散策と、昔の造り手が苔や倒木などで大麦を乾燥させていた方法から着想したとされています。
            パッケージのイラストは、タイ・バンコクを拠点とするイラストレーターのポム・チャン氏が担当しました。
          </p>
          <p>
            同じグレンモーレンジィの限定品でも、2026年のハリソン・フォード リミテッドエディションが赤ワイン樽、2015年のトゥサイルが大麦の品種に着目したのに対し、フォレストは「大麦の乾燥方法」を主題にしている点が特徴です。
          </p>

          <h2 id="souba">3. ヤフオクの落札額</h2>
          <p>
            ヤフオクの落札済みオークションを「グレンモーレンジ フォレスト」「グレンモーレンジィ フォレスト」で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            フォレストの700ml単品だけを数え（ケーク・ウィンターなどとのセット、「オリあり」と記載された出品は除外）、外れ値はIQR（四分位範囲の1.5倍）で除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>グレンモーレンジィ フォレスト</strong>（700ml・46%）</td>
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
          {y && y.min && y.max && (
            <p>
              集計した範囲では、最も高い落札（{yenFmt(y.max)}）でも発売時の税込価格（{yenFmt(P_IN)}）の約{Math.round((y.max / P_IN) * 100)}%、最も低い落札（{yenFmt(y.min)}）は約{Math.round((y.min / P_IN) * 100)}%でした。
              定価を上回る取引は見られなかったため、売却する場合は手数料・送料を差し引いた手取りで比較してください。
            </p>
          )}

          <h2 id="hikaku">4. ほかのグレンモーレンジィとの比較</h2>
          <p>当サイトで定価を掲載しているグレンモーレンジィを、発表された希望小売価格（税抜）で並べました。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>発表</th><th>ボトル</th><th>希望小売価格（税抜）</th></tr>
              </thead>
              <tbody>
                <tr><td>2015年</td><td><Link href="/articles/glenmorangie-tusail/" className={linkCls}>トゥサイル</Link></td><td>11,000円</td></tr>
                <tr><td>2023年</td><td>フォレスト（このページ）</td><td>12,400円</td></tr>
                <tr><td>2024年</td><td><Link href="/articles/glenmorangie-original-12/" className={linkCls}>オリジナル 12年</Link>（700ml）</td><td>6,250円</td></tr>
                <tr><td>2026年</td><td><Link href="/articles/glenmorangie-harrison-ford/" className={linkCls}>ハリソン・フォード リミテッドエディション</Link></td><td>13,700円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※各ページの出典（輸入元のリリース）に記載された発表時の価格です。</p>
          <p>
            定番品の相場は<Link href="/articles/glenmorangie-kaitori/" className={linkCls}>グレンモーレンジの買取価格</Link>、売却の手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。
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
            <li>MHD モエ ヘネシー ディアジオ「<a href={off.mhd_2023_0125} className={linkCls} rel="noopener" target="_blank">グレンモーレンジィの物語シリーズ 第3弾「森の物語」限定商品「グレンモーレンジィ フォレスト」2023年2月15日（水）より順次発売！</a>」（2023年1月25日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glenmorangie-tusail/" className={linkCls}>グレンモーレンジィ トゥサイルの定価と落札額</Link></li>
              <li><Link href="/articles/glenmorangie-harrison-ford/" className={linkCls}>グレンモーレンジィ ハリソン・フォードの定価</Link></li>
              <li><Link href="/articles/glenmorangie-original-12/" className={linkCls}>グレンモーレンジィ オリジナル 12年の定価</Link></li>
              <li><Link href="/articles/glenmorangie-kaitori/" className={linkCls}>グレンモーレンジの買取価格</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
