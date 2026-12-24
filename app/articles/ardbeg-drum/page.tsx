import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-07 新規「アードベッグ ドラム」受け皿（kw-expansion whisky315・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は MHD モエ ヘネシー ディアジオの PR TIMES リリース（2019/3/27）の「商品概要」のみ：
//   アードベッグ・デー 2019 限定・700ml・46度・ノンチルフィルター・希望小売価格 12,000円（税別）/12,960円（税込）・2019/6/1 発売・全国主要百貨店／酒類専門店など。
//   バーボン樽で熟成後、アメリカ大陸産のラム樽で追加熟成（同リリース）。テーマはカリブの「カーニバル」。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。n<20 のため範囲だけを出す。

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

const P_EX = 12000; // 希望小売価格（税別）2019年発表
const P_IN = 12960; // 同リリース記載の税込（当時の消費税8%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "アードベッグ ドラムの定価｜希望小売価格12,000円（税別）・2019年アードベッグ・デー限定のヤフオク落札額",
  description: "アードベッグ ドラムはアードベッグ・デー 2019の限定ボトルです。輸入元の発表では700ml・46度・希望小売価格12,000円（税別）／12,960円（税込）、2019年6月1日発売。ラム樽での追加熟成の内容と、ヤフオクの落札額を掲載しています。",
  alternates: { canonical: "/articles/ardbeg-drum/" },
};

const faqs = [
  {
    q: "アードベッグ ドラムの定価はいくらですか？",
    a: `MHD モエ ヘネシー ディアジオが2019年3月27日に発表したリリースでは、700ml・46度で希望小売価格${yenFmt(P_EX)}（税別）／${yenFmt(P_IN)}（税込）です。税込額は当時の消費税8%によるものです。`,
  },
  {
    q: "ドラムの発売日はいつですか？",
    a: "2019年6月1日（土）です。同年のアードベッグ・デー（日本では5月31日・6月1日開催）に合わせた数量限定の発売で、取扱いは全国主要百貨店や酒類専門店などと記載されています。",
  },
  {
    q: "ドラムはどの樽で熟成されていますか？",
    a: "リリースでは、バーボン樽で熟成させた後に、アメリカ大陸産のラム樽で追加熟成を行ったと説明されています。冷却ろ過をしないノンチルフィルターで瓶詰めされています。",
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
  { id: "teika", label: "1. ドラムの定価と商品概要" },
  { id: "carnival", label: "2. 2019年のテーマ「カーニバル」とラム樽" },
  { id: "souba", label: "3. ヤフオクの落札額" },
  { id: "hikaku", label: "4. ほかのアードベッグ・デー限定品との比較" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function ArdbegDrumPage() {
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
            <li><span className="text-foreground">アードベッグ ドラム</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">アードベッグ ドラムの定価｜2019年アードベッグ・デー限定ボトルの希望小売価格とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>希望小売価格は<strong>700ml {yenFmt(P_EX)}（税別）／{yenFmt(P_IN)}（税込）</strong>です（2019年3月27日 MHD モエ ヘネシー ディアジオ発表）。</li>
              <li>発売は<strong>2019年6月1日</strong>。アードベッグ・デー 2019の数量限定品です。</li>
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

          <h2 id="teika">1. ドラムの定価と商品概要</h2>
          <p>
            アードベッグの輸入元であるMHD モエ ヘネシー ディアジオは、2019年3月27日に PR TIMES で「アードベッグ ドラム」の発売を告知しました。
            リリースの商品概要に記載された内容を、そのまま表にしています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>アードベッグ ドラム</td></tr>
                <tr><th>容量</th><td>700ml</td></tr>
                <tr><th>アルコール度数</th><td>46度（ノンチルフィルター）</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税別）／{yenFmt(P_IN)}（税込）</td></tr>
                <tr><th>発売日</th><td>2019年6月1日（土）</td></tr>
                <tr><th>取扱い</th><td>全国主要百貨店／酒類専門店 など</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※MHD モエ ヘネシー ディアジオのリリース（2019年3月27日・PR TIMES）より（{off.checked_at}確認）。発売時の価格であり、現在の店頭価格や在庫は確認していません。
          </p>

          <h2 id="carnival">2. 2019年のテーマ「カーニバル」とラム樽</h2>
          <p>
            アードベッグ・デーの限定品は、その年のテーマを形にしたボトルとして発売されます。2019年のテーマはカリブの「カーニバル」で、ドラムという名前はカーニバルの陽気な打楽器の音にちなんでいます。
          </p>
          <p>
            中身の特徴は熟成の工程にあります。リリースによると、バーボン樽で十分に熟成した原酒を、カーニバルの地であるカリブに欠かせないラムの樽（アメリカ大陸産）に移して追加熟成しています。
            香りはパイナップル、リンゴ、レーズン、熟したバナナと説明されており、通常のアードベッグにあるスモーキーさに果実の甘さを重ねた造りです。
          </p>
          <p>
            出品タイトルには「Limited Edition」「2019年」と書かれたものがあります。売却時には、ラベルの「DRUM」と度数（46%）を伝えると、ほかの年の限定品と取り違えられにくくなります。
          </p>

          <h2 id="souba">3. ヤフオクの落札額</h2>
          <p>
            ヤフオクの落札済みオークションを「アードベッグ ドラム」「ardbeg drum」の2語で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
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
                    <td><strong>アードベッグ ドラム</strong>（700ml・46%）</td>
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
              落札額の下限（{yenFmt(y.min)}）は発売時の税込価格（{yenFmt(P_IN)}）の約{Math.round((y.min / P_IN) * 10) / 10}倍、上限（{yenFmt(y.max)}）は約{Math.round((y.max / P_IN) * 10) / 10}倍でした。
              件数が{y.filtered_n}件と少ないため、箱の有無などで1件ごとの差が大きく出ている点にご注意ください。
            </p>
          )}

          <h2 id="hikaku">4. ほかのアードベッグ・デー限定品との比較</h2>
          <p>当サイトで定価と落札額を掲載しているアードベッグ・デー限定品を、発表された希望小売価格（税別）で並べました。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>年</th><th>ボトル</th><th>希望小売価格（税別）</th></tr>
              </thead>
              <tbody>
                <tr><td>2017年</td><td><Link href="/articles/ardbeg-kelpie/" className={linkCls}>ケルピー</Link></td><td>12,000円</td></tr>
                <tr><td>2019年</td><td>ドラム（このページ）</td><td>12,000円</td></tr>
                <tr><td>2023年</td><td><Link href="/articles/ardbeg-heavy-vapours/" className={linkCls}>ヘビー・ヴェーパー</Link></td><td>18,000円</td></tr>
                <tr><td>2025年</td><td><Link href="/articles/ardbeg-smokiverse/" className={linkCls}>スモーキバース</Link></td><td>18,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※各ページの出典（輸入元のリリース）に記載された発売時の価格です。</p>
          <p>
            定番品の相場は<Link href="/articles/ardbeg-nv-kaitori/" className={linkCls}>アードベッグの買取価格</Link>、売却の手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。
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
            <li>MHD モエ ヘネシー ディアジオ「<a href={off.mhd_2019_0327} className={linkCls} rel="noopener" target="_blank">【早打ちドラムの音色に乗せたトロピカルテイストARDBEG DRUM（アードベッグ ドラム）】2019年6月1日（土）から数量限定発売</a>」（2019年3月27日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ardbeg-kelpie/" className={linkCls}>アードベッグ ケルピーの定価と落札額</Link></li>
              <li><Link href="/articles/ardbeg-grooves/" className={linkCls}>アードベッグ グルーヴス（2018年）の定価と落札額</Link></li>
              <li><Link href="/articles/ardbeg-heavy-vapours/" className={linkCls}>アードベッグ ヘビー・ヴェーパーの定価と落札額</Link></li>
              <li><Link href="/articles/ardbeg-smokiverse/" className={linkCls}>アードベッグ スモーキバースの定価と落札相場</Link></li>
              <li><Link href="/articles/ardbeg-scorch/" className={linkCls}>アードベッグ スコーチ（2021年）の定価と落札額</Link></li>
              <li><Link href="/articles/ardbeg-nv-kaitori/" className={linkCls}>アードベッグの買取価格</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
