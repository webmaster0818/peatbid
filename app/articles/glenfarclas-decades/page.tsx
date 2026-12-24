import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-07 新規「グレンファークラス ディケイズ」受け皿（kw-expansion whisky777・20時の回・手書き＝週次再生成の対象外）。
// 価格は輸入元ミリオン商事の PR TIMES リリース（2023/2/16）の「商品概要」のみ：
//   日本市場限定・2023/3/6 発売・700ml・43度・希望小売価格 15,000円（税別）/16,500円（税込）・初回生産本数 3,600本。
//   1st〜4thフィルのシェリー樽熟成原酒を4つの年代（'80・'90・'00・'10）から選定。パッケージにグラント家のタータン（同リリース）。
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
const ok = (a: Agg | undefined): a is Agg => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const y = Y["700"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-07";

const P_EX = 15000; // 希望小売価格（税別）2023年発表
const P_IN = 16500; // 同リリース記載の税込

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "グレンファークラス ディケイズの定価｜希望小売価格15,000円（税別）・日本限定3,600本とヤフオク落札額",
  description: "グレンファークラス ディケイズは2023年3月6日発売の日本市場限定品です。輸入元ミリオン商事の発表では700ml・43度・希望小売価格15,000円（税別）／16,500円（税込）、初回生産3,600本。4つの年代の原酒の内容と、ヤフオクの落札額を掲載しています。",
  alternates: { canonical: "/articles/glenfarclas-decades/" },
};

const faqs = [
  {
    q: "グレンファークラス ディケイズの定価はいくらですか？",
    a: `輸入元のミリオン商事が2023年2月16日に発表したリリースでは、700ml・43度で希望小売価格${yenFmt(P_EX)}（税別）／${yenFmt(P_IN)}（税込）です。`,
  },
  {
    q: "ディケイズはいつ発売されましたか？何本ありますか？",
    a: "2023年3月6日（月）発売の日本市場限定品です。リリースに記載された初回生産本数は3,600本です。追加生産の有無はリリースに記載がなく、当サイトでは確認できていません。",
  },
  {
    q: "「ディケイズ」とはどういう意味ですか？",
    a: "英語の Decade（10年間・年代）に由来します。リリースでは、1980年代・1990年代・2000年代・2010年代の4つの年代から、1st〜4thフィルのシェリー樽で熟成した原酒を選んで組み合わせたと説明されています。",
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
  { id: "teika", label: "1. ディケイズの定価と商品概要" },
  { id: "decades", label: "2. 4つの年代とシェリー樽の使い分け" },
  { id: "souba", label: "3. ヤフオクの落札額" },
  { id: "hikaku", label: "4. 定番品との位置づけ" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function GlenfarclasDecadesPage() {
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
            <li><span className="text-foreground">グレンファークラス ディケイズ</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレンファークラス ディケイズの定価｜日本限定ボトルの希望小売価格とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>希望小売価格は<strong>700ml {yenFmt(P_EX)}（税別）／{yenFmt(P_IN)}（税込）</strong>です（2023年2月16日 ミリオン商事発表）。</li>
              <li>発売は<strong>2023年3月6日</strong>。日本市場限定で、初回生産本数は3,600本です。</li>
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

          <h2 id="teika">1. ディケイズの定価と商品概要</h2>
          <p>
            グレンファークラスの日本の輸入元であるミリオン商事は、2023年2月16日に PR TIMES で「グレンファークラス ディケイズ」の発売を告知しました。
            リリースの商品概要に記載された内容を表にまとめています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>グレンファークラス ディケイズ（Glenfarclas Decades）</td></tr>
                <tr><th>容量</th><td>700ml</td></tr>
                <tr><th>アルコール度数</th><td>43度</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税別）／{yenFmt(P_IN)}（税込）</td></tr>
                <tr><th>発売日</th><td>2023年3月6日（月）</td></tr>
                <tr><th>初回生産本数</th><td>3,600本</td></tr>
                <tr><th>販売</th><td>日本市場限定</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※ミリオン商事のリリース（2023年2月16日・PR TIMES）より（{off.checked_at}確認）。発売時の価格であり、現在の店頭価格や在庫は確認していません。
          </p>

          <h2 id="decades">2. 4つの年代とシェリー樽の使い分け</h2>
          <p>
            グレンファークラスはオロロソシェリー樽での熟成を続けている蒸溜所で、リリースによると樽を最大4回まで使います。使用回数によって原酒の味わいが変わり、
            1st〜2ndフィルはドライフルーツのような濃い甘み、3rd〜4thフィルは黄色い果実やバニラ、ハチミツのような風味になると説明されています。
          </p>
          <p>
            年数表記のある定番品は、こうした樽の違い（リリースの表現では「水平の広がり」）を組み合わせて造られています。ディケイズは、そこに1980年代・1990年代・2000年代・2010年代という熟成年数の異なる原酒（「垂直の広がり」）を重ねた点が特徴です。
            このため年数表記はありません。パッケージには、1865年から蒸溜所を所有するグラント家のタータンが使われています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額</h2>
          <p>
            ヤフオクの落札済みオークションを「グレンファークラス ディケイズ」「glenfarclas decades」の2語で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            700mlの単品だけを数え、外れ値はIQR（四分位範囲の1.5倍）で除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>グレンファークラス ディケイズ</strong>（700ml・43%）</td>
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
            ※取得日 {fetchedAt}。1回の検索で取得できるのは最大150件です。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>
          {y && y.min && y.max && (
            <p>
              落札額の上限（{yenFmt(y.max)}）でも発売時の税込価格（{yenFmt(P_IN)}）の約{Math.round((y.max / P_IN) * 100)}%で、集計した取引はすべて希望小売価格を下回っていました。
              限定品であっても、二次流通で定価を超えて取引されている状況ではありません。件数が{y.filtered_n}件と少ない点にもご注意ください。
            </p>
          )}

          <h2 id="hikaku">4. 定番品との位置づけ</h2>
          <p>
            グレンファークラスの定番品の相場は、<Link href="/articles/glenfarclas-nv-kaitori/" className={linkCls}>グレンファークラスの買取価格</Link>にまとめています。
            高熟成の<Link href="/articles/glenfarclas-25-kaitori/" className={linkCls}>25年</Link>や、カスクストレングスの<Link href="/articles/glenfarclas-105-kaitori/" className={linkCls}>105</Link>も個別のページがあります。
          </p>
          <p>
            ディケイズを売却する際は、商品名「DECADES」と度数（43%）、箱の有無を伝えると、年数表記のある定番品と取り違えられにくくなります。売却の手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>をご覧ください。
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
            <li>ミリオン商事「<a href={off.million_2023_0216} className={linkCls} rel="noopener" target="_blank">シングルモルト・スコッチウイスキー「グレンファークラス」から、日本限定の新商品「グレンファークラス ディケイズ」が発売。</a>」（2023年2月16日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glenfarclas-nv-kaitori/" className={linkCls}>グレンファークラスの買取価格</Link></li>
              <li><Link href="/articles/glenfarclas-25-kaitori/" className={linkCls}>グレンファークラス 25年の買取価格</Link></li>
              <li><Link href="/articles/kilkerran-teika/" className={linkCls}>キルケランの定価と落札相場</Link></li>
              <li><Link href="/articles/glenfarclas-teika/" className={linkCls}>グレンファークラスの定価（年数別の参考小売価格）</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
