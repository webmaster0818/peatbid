import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-16 新規「トルベイグ アルトグラン」定価の受け皿（kw-expansion whisky-taru-blog・深夜02時の回・手書き＝週次再生成の対象外）。
// tenkyo-whisky-teika・isle-of-raasay と同じ定価型。
// 価格は国内販売を受託した明石酒類醸造株式会社の PR TIMES のみ（2026-12-16 確認）:
//   000000006.000072034（2023/3/31）＝トルベイグシングルモルト–アルトグラン レガシーシリーズセカンドエディション 700ml・46度・価格 8,800円（税込）・2023年4月より発売・1stフィル／リフィルのバーボンカスクで4年半熟成。
//   000000007.000072034（2023/5/10）＝TWSC2023 金賞・2023年5月19日(金)から数量限定で国内発売。
// 蒸溜所公式ショップ（torabhaig.com）の表示は Ch.2 Allt Gleann £62.00／Batch Strength £83.00（2026-12-16 確認・英国の販売価格）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。バッチストレングスは国内価格を確認できず＝表に入れない。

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
const AG = Y["ag"];
const fetchedAt = AG?.fetched_at ?? "2026-12-16";
const rawN = AG?.raw_n ?? 0;
const TEIKA = 8800;

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "トルベイグ アルトグランの定価｜国内発売時8,800円（税込）とヤフオクの落札額",
  description: "スカイ島のトルベイグ蒸溜所「アルトグラン レガシーシリーズ セカンドエディション」の国内価格を、販売元の明石酒類醸造の発表で確認しました。700ml・46度で8,800円（税込）、2023年発売です。落札額も載せています。",
  alternates: { canonical: "/articles/torabhaig-allt-gleann-teika/" },
};

const faqs = [
  {
    q: "トルベイグ アルトグランの定価はいくらですか？",
    a: "日本国内の販売を受託した明石酒類醸造株式会社の発表（2023年3月31日）では、700ml・46度で8,800円（税込）です。",
  },
  {
    q: "いつ発売されましたか？",
    a: "2023年3月31日の発表では「2023年4月より発売」とされ、5月10日の発表で、2023年5月19日（金）から日本国内で数量限定の発売を始めると案内されました。",
  },
  {
    q: "どんなウイスキーですか？",
    a: "スコットランド・スカイ島のトルベイグ蒸溜所のシングルモルトで、レガシーシリーズの第2弾です。発表によると、ファーストフィルとリフィルのバーボンカスクで4年半熟成させています。名前は蒸溜所の近くを流れる川の名前に由来します。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、700mlのアルトグランが${range(AG)}（${AG?.filtered_n ?? 0}件）でした。20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. アルトグランの国内価格" },
  { id: "about", label: "2. トルベイグ蒸溜所とレガシーシリーズ" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function TorabhaigAlltGleannTeikaPage() {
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
            <li><span className="text-foreground">トルベイグ アルトグランの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">トルベイグ アルトグランの定価｜国内発売時の価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>国内発売時の価格は8,800円（税込）</strong>です（700ml・46度）。</li>
              <li>正式名は「トルベイグシングルモルト–アルトグラン レガシーシリーズセカンドエディション」。2023年に数量限定で発売されました。</li>
              <li>価格は国内販売を受託した明石酒類醸造株式会社（兵庫県明石市）の発表（PR TIMES・2023年3月31日）の記載です（{off.checked_at}確認）。</li>
              <li>ヤフオクの落札は{AG?.filtered_n ?? 0}件・{range(AG)}で、件数が少ないため中央値は出していません。</li>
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

          <h2 id="teika">1. アルトグランの国内価格</h2>
          <p>
            「トルベイグ アルトグラン」は、スコットランドのスカイ島にあるトルベイグ蒸溜所のシングルモルトです。日本では、清酒「明石鯛」の蔵元である明石酒類醸造株式会社が国内販売を受託し、2023年に発売しました。発表に載っている商品の内容は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>価格（税込）</th><th>国内発売</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><a href={off.pr6} className={linkCls} rel="noopener" target="_blank">トルベイグシングルモルト–アルトグラン レガシーシリーズセカンドエディション</a></td>
                  <td>700ml・46度</td>
                  <td>{yenFmt(TEIKA)}</td>
                  <td>2023年（数量限定）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※価格は明石酒類醸造の発表（PR TIMES・2023年3月31日）に「価格：8,800円（税込）」と書かれている額です。「希望小売価格」という表記ではなく、販売店によって売値は異なります（{off.checked_at}確認）。
          </p>
          <p>
            発売時期は、3月31日の発表では「2023年4月より発売」、5月10日の発表では「2023年5月19日（金）から日本国内での発売を数量限定で開始」とされています。2回目の発表は、東京ウイスキー＆スピリッツコンペティション（TWSC）2023で金賞を受けたことを知らせるものでした。
          </p>
          <p>
            なお、蒸溜所の公式オンラインショップでは、通常版の「Legacy Series Ch.2 : Allt Gleann」が£62.00、度数を上げた「Allt Gleann Batch Strength」が£83.00と表示されています（英国の販売価格・{off.checked_at}確認）。バッチストレングスの国内価格は発表が見つからなかったため、この表には入れていません。
          </p>

          <h2 id="about">2. トルベイグ蒸溜所とレガシーシリーズ</h2>
          <p>
            明石酒類醸造の発表によると、トルベイグ蒸溜所は2017年に「スカイ島で190年ぶり2番目に建設」された蒸溜所です。19世紀の建物を4年かけて修復して稼働を始め、フォーサイス社製のポットスチルと木製の発酵槽を備えています。試行錯誤の末に考えた独自の風味のピートを「Well-Tempered Peat（ウェルテンパード・ピート）」と呼んでいます。
          </p>
          <p>
            アルトグランは、最初のリリース「レガシーシリーズ 2017」に続く第2弾です。ファーストフィルとリフィルのバーボンカスクで4年半熟成させ、30樽以下から選んだ樽をブレンドしたと説明されています。名前はゲール語で「Allt」が小川、「Gleann」が谷を意味し、蒸溜所の水源の一つでもある隣の川の名前から取られました。
          </p>
          <p>
            レガシーシリーズは、「トルベイグ シングルモルトウイスキー10年」が出る予定の2028年までの歩みをたどるシリーズと位置づけられています。蒸溜所の公式ショップには、第3弾の「Cnoc Na Mòine」、第4弾の「Sound of Sleat」も並んでいます。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「トルベイグ」「torabhaig」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。アルトグランの700mlだけを数え、2017年版・第3弾・独立瓶詰業者や販売店向けの限定ボトルは除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>定価</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {AG && (
                  <tr>
                    <td><strong>{AG.label}</strong></td>
                    <td>{yenFmt(TEIKA)}</td>
                    <td>{ok(AG) ? yenFmt(AG.median as number) : "データ不足（n<20）"}</td>
                    <td>n={AG.filtered_n}件</td>
                    <td>{range(AG)}</td>
                    <td>{fmtDate(AG.end_date_from)}〜{fmtDate(AG.end_date_to)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満の区分は中央値を出していません。
          </p>
          <p>
            取得時点の4件は、いずれも国内発売時の8,800円以下でした。数量限定の商品ですが、少なくともこの期間の落札では定価を上回っていません。とはいえ4件だけでは相場とは言えないので、参考程度に見てください。
          </p>
          <p>
            当サイトでは、落札データが20件以上集まった段階で中央値を掲載します。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>明石酒類醸造株式会社「<a href={off.pr6} className={linkCls} rel="noopener" target="_blank">“霧の島”で190年ぶりに誕生した蒸留所でつくられたウイスキー国内限定発売「トルベイグシングルモルト–アルトグラン レガシーシリーズセカンドエディション」</a>」（PR TIMES・2023年3月31日・{off.checked_at}確認）</li>
            <li>明石酒類醸造株式会社「<a href={off.pr7} className={linkCls} rel="noopener" target="_blank">TWSC2023金賞受賞「トルベイグ レガシーシリーズセカンドエディション アルトグラン」日本国内の発売決定！</a>」（PR TIMES・2023年5月10日・{off.checked_at}確認）</li>
            <li><a href={off.brand} className={linkCls} rel="noopener" target="_blank">Torabhaig Distillery 公式サイト</a>（オンラインショップの商品名・英国の販売価格・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/isle-of-raasay/" className={linkCls}>アイル・オブ・ラッセイの定価と落札額</Link></li>
              <li><Link href="/articles/ncnean-whisky/" className={linkCls}>ノックニーアンの定価と落札額</Link></li>
              <li><Link href="/articles/classic-laddie-teika/" className={linkCls}>ザ・クラシック・ラディの定価と落札相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
