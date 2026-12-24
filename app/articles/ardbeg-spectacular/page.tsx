import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-08 新規「アードベッグ スペクタキュラー 定価」受け皿（kw-expansion whisky315・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は PR TIMES リリース 000000699.000006986（2024/4/17・MHD モエ ヘネシー ディアジオ）の「商品概要」のみ：
//   アードベッグ・デー 2024 限定・700ml・46度・樽＝バーボン樽／ポートワイン樽・希望小売価格 18,000円（税別）/19,800円（税込）。
//   コミッティーストア先行 2024/4/25（木）・一般販売 2024/5/8（水）より順次。テーマ「ダークサーカス」・蒸留所初のポートワイン樽熟成原酒。
//   販売本数はリリースに記載なし＝書かない。同リリース後半のウィー・ビースティー Tシャツ・キャンペーンは本品と無関係＝書かない。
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
const fetchedAt = y?.fetched_at ?? "2026-12-08";

const P_EX = 18000; // 希望小売価格（税別）2024年発表
const P_IN = 19800; // 同リリース記載の税込

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "アードベッグ スペクタキュラーの定価｜希望小売価格18,000円（税別）・2024年アードベッグ・デー限定のヤフオク落札額",
  description: "アードベッグ スペクタキュラーはアードベッグ・デー 2024の限定ボトルです。2024年4月のリリースでは700ml・46度・希望小売価格18,000円（税別）／19,800円（税込）、一般販売は2024年5月8日から。ポートワイン樽の内容と、ヤフオクの落札中央値を掲載しています。",
  alternates: { canonical: "/articles/ardbeg-spectacular/" },
};

const faqs = [
  {
    q: "アードベッグ スペクタキュラーの定価はいくらですか？",
    a: `2024年4月17日に PR TIMES で配信された MHD モエ ヘネシー ディアジオのリリースでは、700ml・46度で希望小売価格${yenFmt(P_EX)}（税別）／${yenFmt(P_IN)}（税込）です。`,
  },
  {
    q: "スペクタキュラーの発売日はいつですか？",
    a: "アードベッグ コミッティーストアでの先行販売が2024年4月25日（木）、全国の酒類販売店での一般販売が2024年5月8日（水）から順次です。",
  },
  {
    q: "ほかのアードベッグと何が違いますか？",
    a: "リリースでは、バーボン樽で熟成した原酒に、アードベッグとして初めてポートワイン樽で熟成した原酒をヴァッティングしたと説明されています。テーマは「ダークサーカス」です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y
      ? med
        ? `当サイトが ${fetchedAt} に集計した700ml単品の落札中央値は${med}（${y.filtered_n}件・範囲${range(y)}）です。`
        : `当サイトが ${fetchedAt} に集計した700ml単品の落札額は${range(y)}（${y.filtered_n}件）です。20件未満のため中央値は掲載していません。`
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
  { id: "teika", label: "1. スペクタキュラーの定価と商品概要" },
  { id: "port", label: "2. 蒸留所初のポートワイン樽と「ダークサーカス」" },
  { id: "souba", label: "3. ヤフオクの落札額と定価の差" },
  { id: "hikaku", label: "4. ほかのアードベッグ・デー限定品との比較" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function ArdbegSpectacularPage() {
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
            <li><span className="text-foreground">アードベッグ スペクタキュラー</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">アードベッグ スペクタキュラーの定価｜2024年アードベッグ・デー限定ボトルの希望小売価格とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>希望小売価格は<strong>700ml {yenFmt(P_EX)}（税別）／{yenFmt(P_IN)}（税込）</strong>です（2024年4月17日のリリース）。</li>
              <li>一般販売は<strong>2024年5月8日</strong>から。アードベッグ・デー 2024の限定品で、コミッティーストアでは4月25日に先行販売されました。</li>
              {y && med && <li>ヤフオクの700ml単品の落札中央値は<strong>{med}</strong>です（{y.filtered_n}件・税込定価の約{Math.round(((y.median as number) / P_IN) * 100)}%）。</li>}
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

          <h2 id="teika">1. スペクタキュラーの定価と商品概要</h2>
          <p>
            アードベッグ スペクタキュラーは、2024年4月17日に MHD モエ ヘネシー ディアジオが PR TIMES で配信したリリースで発表されました。
            リリースの「商品概要」に記載された項目を表にまとめています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>アードベッグ スペクタキュラー（ARDBEG SPECTACULAR）</td></tr>
                <tr><th>容量</th><td>700ml</td></tr>
                <tr><th>アルコール度数</th><td>46度</td></tr>
                <tr><th>樽</th><td>バーボン樽、ポートワイン樽</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税別）／{yenFmt(P_IN)}（税込）</td></tr>
                <tr><th>先行販売</th><td>2024年4月25日（木）アードベッグ コミッティーストア</td></tr>
                <tr><th>一般販売</th><td>2024年5月8日（水）より順次（全国の酒類販売店）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※2024年4月17日のリリース（PR TIMES）より（{off.checked_at}確認）。発売時の価格であり、現在の店頭価格や在庫は確認していません。販売本数はリリースに記載がありません。
          </p>

          <h2 id="port">2. 蒸留所初のポートワイン樽と「ダークサーカス」</h2>
          <p>
            リリースによると、スペクタキュラーはバーボン樽で熟成したアードベッグらしいピーティーな原酒に、蒸留所として初めてポートワイン樽で熟成させた原酒を合わせたボトルです。
            2024年のテーマは、ピートが主役のサーカスという意味の「ダークサーカス」とされています。
          </p>
          <p>
            テイスティングノートには、ラベンダーやベチバー、お香の香り、ミントチョコレートやトフィー、スモークしたピーカンナッツの味わい、塩キャラメルとメンソールの余韻といった言葉が並びます。
            色合いは「夕陽のような橙色」と書かれており、ポートワイン樽由来の色味がこのボトルの特徴として紹介されています。
            アードベッグ・デーの限定品は、2018年のグルーヴス（ワイン樽を焦がしたもの）、2019年のドラム（ラム樽）のように毎年異なる樽が主題になっており、2024年はそれがポートワイン樽だったといえます。
          </p>

          <h2 id="souba">3. ヤフオクの落札額と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「アードベッグ スペクタキュラー」で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            スペクタキュラーの700ml単品だけを数え（他の限定品との2本セット・空きボトルは除外）、外れ値はIQR（四分位範囲の1.5倍）で除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>アードベッグ スペクタキュラー</strong>（700ml・46%）</td>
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
          {y && med && y.max && (
            <p>
              落札中央値（{med}）は発売時の税込価格（{yenFmt(P_IN)}）を下回っており、最も高い落札（{yenFmt(y.max)}）でも定価には届いていませんでした。
              集計した出品の多くは「箱付」「未開栓」と記載されたものでした。定価を上回る取引は確認できなかったため、売却を考える場合は落札額から手数料・送料を差し引いた手取りで比べることをおすすめします。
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
                <tr><td>2018年</td><td><Link href="/articles/ardbeg-grooves/" className={linkCls}>グルーヴス</Link></td><td>12,000円</td></tr>
                <tr><td>2019年</td><td><Link href="/articles/ardbeg-drum/" className={linkCls}>ドラム</Link></td><td>12,000円</td></tr>
                <tr><td>2021年</td><td><Link href="/articles/ardbeg-scorch/" className={linkCls}>スコーチ</Link></td><td>15,000円</td></tr>
                <tr><td>2023年</td><td><Link href="/articles/ardbeg-heavy-vapours/" className={linkCls}>ヘビー・ヴェーパー</Link></td><td>18,000円</td></tr>
                <tr><td>2024年</td><td>スペクタキュラー（このページ）</td><td>18,000円</td></tr>
                <tr><td>2025年</td><td><Link href="/articles/ardbeg-smokiverse/" className={linkCls}>スモーキバース</Link></td><td>18,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※各ページの出典（輸入元のリリース）に記載された発売時の価格です。2020年・2022年の限定品は当サイトでは未掲載です。</p>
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
            <li>MHD モエ ヘネシー ディアジオ「<a href={off.mhd_2024_0417} className={linkCls} rel="noopener" target="_blank">アードベッグ・デー 2024 限定ボトル「アードベッグ スペクタキュラー」アードベッグ史上初 ポートワイン樽熟成によるサーカス級のスペクタクルな味わい</a>」（2024年4月17日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ardbeg-smokiverse/" className={linkCls}>アードベッグ スモーキバースの定価と落札額</Link></li>
              <li><Link href="/articles/ardbeg-heavy-vapours/" className={linkCls}>アードベッグ ヘビー・ヴェーパーの定価と落札額</Link></li>
              <li><Link href="/articles/ardbeg-scorch/" className={linkCls}>アードベッグ スコーチの定価と落札額</Link></li>
              <li><Link href="/articles/ardbeg-nv-kaitori/" className={linkCls}>アードベッグの買取価格</Link></li>
              <li><Link href="/articles/ardbeg-harpys-tale/" className={linkCls}>アードベッグ ハーピーズ・テール（2023年）の定価と落札額</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
