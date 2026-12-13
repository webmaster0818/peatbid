import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-07 新規「遊佐 ウイスキー 定価」受け皿（kw-expansion whisky777・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は遊佐蒸溜所（株式会社金龍）公式「商品紹介」https://yuza-disty.jp/product/ の表示分のみ（HTML コメントで非表示の商品は使わない）。
//   各商品の発売年月・容量・タイプ・度数・希望小売価格（税込）・数量限定/生産終了の表示をそのまま転記。
// ⚠️ 落札額は data.json（ヤフオク落札の実測値）のみ。郡山・グラバー・三越・JAL など公式一覧にない限定品、180ml、セットは除外。
//    n<20 は範囲のみ。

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
const fetchedAt = Y["y2024"]?.fetched_at ?? "2026-12-07";

const linkCls = "text-amber-dark underline hover:text-burgundy";

// 公式「商品紹介」の表示順（新しい順）。price は税込。key は data.json の区分（落札データがあるもののみ）
type Item = { name: string; type: string; released: string; abv: string; price: string; priceNum: number; status: string; key?: string };
const lineup: Item[] = [
  { name: "YUZA Twilight Amber", type: "シングルモルト", released: "2026年11月", abv: "46度", price: "11,000円", priceNum: 11000, status: "数量限定" },
  { name: "YUZA Special Blend", type: "ブレンデッド", released: "2026年10月", abv: "46度", price: "4,950円（カートンなし）／5,280円（カートン付き）", priceNum: 4950, status: "—" },
  { name: "Fairy in Summer", type: "シングルモルト", released: "2026年7月", abv: "55度", price: "16,500円", priceNum: 16500, status: "数量限定", key: "fairy" },
  { name: "YUZA 2026", type: "シングルモルト", released: "2026年3月", abv: "51度", price: "13,750円", priceNum: 13750, status: "—" },
  { name: "YUZA 2025", type: "シングルモルト", released: "2025年10月", abv: "51度", price: "13,750円", priceNum: 13750, status: "—" },
  { name: "YUZA 6年", type: "シングルモルト", released: "2025年6月", abv: "59度", price: "19,800円", priceNum: 19800, status: "数量限定", key: "y6" },
  { name: "シグネチャー・ブレンド", type: "ブレンデッド", released: "2025年3月", abv: "48度", price: "8,250円", priceNum: 8250, status: "—", key: "signature" },
  { name: "クラシカル・ブレンド", type: "ブレンデッド", released: "2024年10月", abv: "48度", price: "11,000円", priceNum: 11000, status: "数量限定", key: "classical" },
  { name: "YUZA 2024", type: "シングルモルト", released: "2024年7月", abv: "51度", price: "13,750円", priceNum: 13750, status: "—", key: "y2024" },
  { name: "スプリング・イン・ジャパン2024", type: "シングルモルト", released: "2024年4月", abv: "55度", price: "16,500円", priceNum: 16500, status: "数量限定", key: "spring2024" },
  { name: "サードエディション2023", type: "シングルモルト", released: "2023年11月", abv: "55度", price: "16,500円", priceNum: 16500, status: "数量限定", key: "third2023" },
  { name: "YUZA 2023", type: "シングルモルト", released: "2023年5月", abv: "51度", price: "13,750円", priceNum: 13750, status: "生産終了", key: "y2023" },
  { name: "セカンドエディション2022", type: "シングルモルト", released: "2022年10月", abv: "62度", price: "16,500円", priceNum: 16500, status: "数量限定・生産終了", key: "second2022" },
  { name: "ファーストエディション2022", type: "シングルモルト", released: "2022年2月", abv: "61度", price: "16,500円", priceNum: 16500, status: "数量限定・生産終了", key: "first2022" },
];
const withData = lineup.filter((i) => i.key && Y[i.key]);
const y24 = Y["y2024"];
const y6 = Y["y6"];
const sig = Y["signature"];

export const metadata: Metadata = {
  title: "遊佐 ウイスキー（YUZA）の定価一覧｜公式の希望小売価格14商品とヤフオク落札額",
  description: "山形県の遊佐蒸溜所（YUZA）の公式「商品紹介」に掲載された14商品の希望小売価格（税込）・発売年月・度数を一覧にし、ヤフオクの落札額と並べました。YUZA 2024は13,750円、シグネチャー・ブレンドは8,250円です。",
  alternates: { canonical: "/articles/yuza-whisky-teika/" },
};

const faqs = [
  {
    q: "遊佐蒸溜所のウイスキーの定価はいくらですか？",
    a: "公式サイトの商品紹介では、毎年発売されるシングルモルト「YUZA 2023〜2026」はいずれも700ml・51度・13,750円（税込）、ブレンデッドの「シグネチャー・ブレンド」は700ml・48度・8,250円（税込）です。数量限定のエディション品は16,500円（税込）のものが多く、YUZA 6年は19,800円（税込）です。",
  },
  {
    q: "最も手頃な遊佐のウイスキーはどれですか？",
    a: "公式の一覧で最も低い価格は、2026年10月発売のブレンデッド「YUZA Special Blend」（700ml・46度）で、カートンなし4,950円・カートン付き5,280円（いずれも税込）です。",
  },
  {
    q: "生産終了の商品はありますか？",
    a: "公式の一覧では、YUZA 2023、セカンドエディション2022、ファーストエディション2022に「生産終了」と表示されています（2026年12月7日確認）。",
  },
  {
    q: "ヤフオクでの落札額は定価より高いですか？",
    a: y24 && y24.median
      ? `当サイトの集計（取得日 ${fetchedAt}）では、YUZA 2024の落札中央値は${yenFmt(y24.median)}（${y24.filtered_n}件）で、希望小売価格13,750円（税込）を下回りました。ほかの商品も、集計した範囲では多くが希望小売価格を下回っています。`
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
  { id: "teika", label: "1. 公式の希望小売価格一覧（14商品）" },
  { id: "series", label: "2. 年次品・エディション・ブレンデッドの違い" },
  { id: "souba", label: "3. ヤフオクの落札額と定価の比較" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function YuzaWhiskyTeikaPage() {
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
            <li><span className="text-foreground">遊佐 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">遊佐 ウイスキー（YUZA）の定価一覧｜遊佐蒸溜所の希望小売価格とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>山形県の遊佐蒸溜所（運営：株式会社金龍）の公式サイトには、<strong>{lineup.length}商品</strong>の希望小売価格が掲載されています（{off.checked_at}確認）。</li>
              <li>年次品のシングルモルト「YUZA 2023〜2026」は<strong>700ml・51度・13,750円（税込）</strong>で、4年間同じ価格です。</li>
              {y24 && y24.median && <li>ヤフオクではYUZA 2024の落札中央値が<strong>{yenFmt(y24.median)}</strong>（{y24.filtered_n}件）で、希望小売価格を下回っています。</li>}
              <li>落札額は個人間の取引価格であり、買取業者の査定額ではありません。</li>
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

          <h2 id="teika">1. 公式の希望小売価格一覧（14商品）</h2>
          <p>
            遊佐蒸溜所の公式サイト「商品紹介」に掲載されている商品を、掲載順（発売の新しい順）に並べました。容量はすべて700mlです。
            公式の一覧には、各商品が日本洋酒酒造組合の定めるジャパニーズウイスキーの表示基準に合致している旨も記載されています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品名</th><th>タイプ</th><th>発売</th><th>度数</th><th>希望小売価格（税込）</th><th>公式の表示</th></tr>
              </thead>
              <tbody>
                {lineup.map((i) => (
                  <tr key={i.name}>
                    <td><strong>{i.name}</strong></td>
                    <td>{i.type}</td>
                    <td>{i.released}</td>
                    <td>{i.abv}</td>
                    <td>{i.price}</td>
                    <td>{i.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※遊佐蒸溜所「商品紹介」（{off.checked_at}確認）より転記。「—」は公式の一覧に数量限定・生産終了の表示がないものです。販売状況は変わることがあるため、購入前に公式サイトでご確認ください。
          </p>

          <h2 id="series">2. 年次品・エディション・ブレンデッドの違い</h2>
          <p>
            公式の一覧は、大きく3つの系統に分かれます。
          </p>
          <ul>
            <li><strong>年次品のシングルモルト（YUZA 2023〜2026）</strong>: バーボン樽熟成の原酒から選んだ、蒸溜所のハウススタイルの「原点」と説明されている商品です。度数51度・13,750円（税込）が続いています。</li>
            <li><strong>エディション・限定品</strong>: 2022年のファースト（61度）・セカンド（62度）はカスクストレングス、2023年のサードエディションはミズナラ樽の原酒を使用しています。スプリング・イン・ジャパン2024、Fairy in Summer、YUZA 6年（59度）も数量限定です。価格は16,500〜19,800円（税込）です。</li>
            <li><strong>ブレンデッド</strong>: 国産グレーン原酒と遊佐のモルト原酒を合わせたシグネチャー・ブレンド（8,250円）、モルト比率6割超のクラシカル・ブレンド（11,000円）、2026年10月発売のSpecial Blend（4,950円〜）があります。</li>
          </ul>
          <p>
            ファーストエディション2022は、蒸溜所の創生期にあたる2018年11月〜翌年1月に樽詰めした原酒から選んだ3年熟成品と説明されています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額と定価の比較</h2>
          <p>
            ヤフオクの落札済みオークションを「遊佐 ウイスキー」「YUZA ウイスキー」「遊佐蒸溜所」の3語で検索し、重複を除いた{y24?.raw_n}件のタイトルを1件ずつ確認しました。
            公式の一覧にある商品名ごとに700mlの単品を分け、イベント向けの限定品（郡山・グラバーコレクションなど）、180mlのボトル、セット出品は外しています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品名</th><th>希望小売価格（税込）</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {withData.map((i) => {
                  const a = Y[i.key as string];
                  return (
                    <tr key={i.name}>
                      <td><strong>{i.name}</strong></td>
                      <td>{yenFmt(i.priceNum)}</td>
                      <td>{ok(a) ? yenFmt(a.median as number) : "データ不足（n<20）"}</td>
                      <td>n={a.filtered_n}件</td>
                      <td>{range(a)}</td>
                      <td>{fmtDate(a.end_date_from)}〜{fmtDate(a.end_date_to)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大150件、IQR外れ値除去後。n&lt;20の区分は中央値を出さず範囲のみです。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>
          {y24 && y24.median && y6 && sig && (
            <p>
              中央値を出せた商品では、YUZA 2024が希望小売価格の約{Math.round((y24.median / 13750) * 100)}%
              {y6.median ? `、YUZA 6年が約${Math.round((y6.median / 19800) * 100)}%` : ""}
              {sig.median ? `、シグネチャー・ブレンドが約${Math.round((sig.median / 8250) * 100)}%` : ""}でした。
              今回集計した範囲では、ファーストエディション2022の一部を除き、落札額は希望小売価格を下回っています。
            </p>
          )}

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>年号と度数を確認する</strong>: 年次品は2023〜2026で外観が近く、エディション品は度数が55〜62度と異なります。ラベルの年号と度数を査定の申込みに書いてください。</li>
            <li><strong>イベント限定品は別に扱う</strong>: 郡山やグラバーコレクションなど、公式の一覧にない限定品は落札額の幅が大きく、この表には含めていません。</li>
            <li><strong>国産ウイスキー全体の相場</strong>: ほかの蒸溜所の相場は<Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link>にまとめています。</li>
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
            <li>遊佐蒸溜所（株式会社金龍）「<a href={off.yuza_product} className={linkCls} rel="noopener" target="_blank">商品紹介</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y24?.query}」。タイトルを目視で確認し、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/yabu-whisky-teika/" className={linkCls}>養父 ウイスキー（養父蒸溜所）の定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link></li>
              <li><Link href="/articles/kameda-distillery-whisky/" className={linkCls}>新潟亀田蒸溜所のウイスキーの価格と落札額</Link></li>
              <li><Link href="/articles/kuju-whisky-teika/" className={linkCls}>久住 ウイスキー（久住蒸溜所）の定価一覧</Link></li>
              <li><Link href="/articles/akashi-whisky/" className={linkCls}>シングルモルトあかしの定価と落札額</Link></li>
              <li><Link href="/articles/gaiaflow-blended-m/" className={linkCls}>ガイアフロー ブレンデッドMの定価と落札額</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
