import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-14 新規「サマチャガン」定価の受け皿（kw-expansion jpwhisky・深夜02時の回・手書き＝週次再生成の対象外）。
// amahanyan-teika・yazuka-whisky-teika と同じ型（長濱蒸溜所のコラボ商品）。
// 価格は長濱浪漫ビールの一次情報のみ（2026-12-14 確認）:
//   ・ニュース 2026/3/10（20260310_id2551）＝sAMAcHAGAN World Blended Whisky 700ml・47%・モルト/グレーン・希望小売価格 7,000円＋税・受注生産
//   ・商品一覧 /item/others/＝参考小売価格(税抜) 7,000円・販売国 日本・Release 2026年3月（詰口本数は空欄）
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。取得時点で該当0件。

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
const off = data.official as Record<string, string>;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const ok = (a: Agg | undefined): boolean => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const fetchedAt = Y["sama"]?.fetched_at ?? "2026-12-14";
const rawN = Y["sama"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "sama", name: "sAMAcHAGAN World Blended Whisky", spec: "700ml・47%", n: "受注生産", price: "7,000円（税込7,700円）", rel: "2026年3月", src: "news" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "サマチャガンの定価｜長濱蒸溜所×ぬこー様ちゃん「sAMAcHAGAN」は7,000円（税抜）",
  description: "長濱蒸溜所と漫画家ぬこー様ちゃんのコラボウイスキー「sAMAcHAGAN（サマチャガン）」の価格を、長濱浪漫ビールの発表と商品一覧でまとめました。700ml・47%のワールドブレンデッドで、希望小売価格は7,000円（税抜）、受注生産です。",
  alternates: { canonical: "/articles/samachagan-teika/" },
};

const faqs = [
  {
    q: "サマチャガンの定価はいくらですか？",
    a: "長濱浪漫ビールの発表では、sAMAcHAGAN World Blended Whisky（700ml・47%）の希望小売価格は7,000円＋税です。公式の商品一覧でも参考小売価格（税抜）7,000円と記載されています。",
  },
  {
    q: "サマチャガンはどうやって買えますか？",
    a: "2026年3月に受注生産での販売が発表され、長濱浪漫ビールの公式オンラインショップが案内されています。受付期間や再販の有無は公式の情報を確認してください。",
  },
  {
    q: "アマハガンとは何が違いますか？",
    a: "サマチャガンは、桜樽・ワインカスクの原酒にピーテッド原酒を加えたコラボ限定のワールドブレンデッドで、原材料はモルトとグレーンです。名前は長濱蒸溜所のAMAHAGANシリーズに由来しています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトが${fetchedAt}に確認した時点では、サマチャガンの落札は${Y["sama"]?.filtered_n ?? 0}件でした。相場はまだ形成されていません。`,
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
  { id: "teika", label: "1. サマチャガンの価格" },
  { id: "line", label: "2. サマチャガンの中身とアマハガンとの関係" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function SamachaganTeikaPage() {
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
            <li><span className="text-foreground">サマチャガンの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">サマチャガンの定価｜長濱蒸溜所のコラボウイスキー「sAMAcHAGAN」の価格と中身</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>sAMAcHAGAN World Blended Whiskyの希望小売価格は7,000円（税抜）</strong>です（700ml・47%）。消費税10%を加えると7,700円になります。</li>
              <li>長濱浪漫ビール（滋賀県長浜市）の長濱蒸溜所と、漫画家ぬこー様ちゃんのコラボレーションで、2026年3月に受注生産での販売が発表されました。</li>
              <li>原材料はモルトとグレーンで、桜樽・ワインカスクの原酒に長濱蒸溜所のピーテッド原酒を加えています。</li>
              <li>価格は長濱浪漫ビールのニュースと商品一覧の記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. サマチャガンの価格</h2>
          <p>
            「サマチャガン（sAMAcHAGAN）」は、長濱蒸溜所のワールドブレンデッド「AMAHAGAN（アマハガン）」の名を冠したコラボボトルです。長濱浪漫ビールの発表と公式の商品一覧に載っている価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>価格（税抜）</th><th>発売</th></tr>
              </thead>
              <tbody>
                {LINEUP.map((r) => (
                  <tr key={r.name}>
                    <td><a href={off[r.src]} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{r.spec}</td>
                    <td>{r.n}</td>
                    <td>{r.price}</td>
                    <td>{r.rel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※税抜の希望小売価格は長濱浪漫ビールのニュース（2026年3月10日）、商品一覧「その他のウイスキー」の参考小売価格（税抜）とも7,000円です。税込金額は10%で計算した参考値です（{off.checked_at}確認）。
          </p>
          <p>
            受注生産のため、商品一覧の詰口本数は空欄になっています。注文の受付方法・期間は、発表の中で案内されている長濱浪漫ビールの公式オンラインショップで確認してください。
          </p>
          <p>
            同じ一覧には、同じく長濱蒸溜所のキャラクター企画である<Link href="/articles/amahanyan-teika/" className={linkCls}>アマハニャン</Link>（各2,000円・税抜）や、アーティストとのコラボ「<Link href="/articles/yazuka-whisky-teika/" className={linkCls}>YAZŪKA</Link>」（各8,000円・税抜）も並んでいます。サマチャガンはその中間の価格帯です。
          </p>

          <h2 id="line">2. サマチャガンの中身とアマハガンとの関係</h2>
          <p>
            発表によると、サマチャガンは、ぬこー様ちゃんの漫画企画「ハイボール探究部」で、ぬこー様ちゃんとやしろあずきさんが行ったウイスキーのブレンド体験から生まれました。ぬこー様ちゃんが直感で組み合わせたレシピを、長濱蒸溜所のブレンダーが最終調整して商品化しています。
          </p>
          <p>
            コンセプトは「SUPER SLOW SWEET BLEND」です。桜樽の原酒とワインカスクの原酒を中心に、アイラクォーター樽で熟成した長濱蒸溜所のピーテッド原酒をアクセントとして加えています。蒸溜所のテイスティングコメントでは、桜樽由来のフローラルな香り、赤ワイン樽による赤リンゴやベリージャムのような甘さ、穏やかなピートスモークが挙げられています。
          </p>
          <p>
            「ワールドブレンデッド」は、国内外の原酒を組み合わせたブレンデッドウイスキーを指す呼び方で、長濱蒸溜所のAMAHAGANシリーズと同じ分類です。原材料表示はモルト・グレーンのため、モルト原酒だけのAMAHAGAN（ワールドモルト）とは中身の構成が異なります。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「サマチャガン」「sAMAcHAGAN」で検索し、重複を除いた{rawN}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>定価</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {LINEUP.filter((r) => r.key).map((r) => {
                  const a = Y[r.key as string];
                  if (!a) return null;
                  return (
                    <tr key={r.key}>
                      <td><strong>{a.label}</strong></td>
                      <td>{r.price}</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満の区分は中央値を出していません。範囲は極端な値（四分位範囲の外側）を除いた値です。
          </p>
          <p>
            取得時点では、タイトルにサマチャガン（sAMAcHAGAN）を含む落札は見つかりませんでした。検索結果に表示されたのは、表記の近い別の商品だけです。受注生産で注文者に直接届く商品のため、二次流通に出る数は限られると考えられます。
          </p>
          <p>
            当サイトでは、落札データが20件以上集まった段階で中央値を掲載します。売却を考える場合は、落札の実績が出てから手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>長濱浪漫ビール「<a href={off.news} className={linkCls} rel="noopener" target="_blank">ぬこー様ちゃん × 長濱蒸溜所 コラボレーションウイスキー「sAMAcHAGAN（サマチャガン）」受注生産にて販売決定</a>」（2026年3月10日）</li>
            <li>長濱浪漫ビール 商品ラインナップ「<a href={off.item_others} className={linkCls} rel="noopener" target="_blank">その他のウイスキー</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/amahanyan-teika/" className={linkCls}>アマハニャンの定価</Link></li>
              <li><Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価</Link></li>
              <li><Link href="/articles/yazuka-whisky-teika/" className={linkCls}>ヤズーカ ウイスキーの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/sankei-whisky-teika/" className={linkCls}>燦景 -sankei-（テキーラ樽熟成）の価格</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
