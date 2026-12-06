import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-06 新規「まどろみバーメイド」受け皿（kw-expansion whisky777・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格・本数・発売年月は長濱浪漫ビールの商品ページ（romanbeer.com/item/amahagan/）の一覧のみ：
//   月川雪 2021年12月・2,000本／伊吹騎帆 2022年6月・6,000本／シャノン・フー 2023年12月・4,200本。いずれも 47%・参考小売価格 6,900円（税抜）・販売国 日本。
//   一覧にない「まどろみバーメイド」名の商品（ワールドスピリッツ・ワールドリキュール・200ml のフェス限定品）は公式価格を確認できず＝集計・掲載しない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。3種とも n<20 のため範囲だけを出す。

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
const fetchedAt = Y["ibuki"]?.fetched_at ?? "2026-12-06";

const PRICE = 6900; // 参考小売価格（税抜）・3種共通
const PRICE_TAX = Math.round(PRICE * 1.1); // 税込換算（当サイト計算）

const bottles: { key: string; name: string; release: string; count: string }[] = [
  { key: "tsukikawa", name: "ワールドモルト まどろみバーメイドボトル 月川雪", release: "2021年12月", count: "2,000本" },
  { key: "ibuki", name: "まどろみバーメイドボトル 伊吹騎帆", release: "2022年6月", count: "6,000本" },
  { key: "shannon", name: "まどろみバーメイドボトル シャノン・フー", release: "2023年12月", count: "4,200本" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "まどろみバーメイドのウイスキー｜アマハガン3種の参考小売価格6,900円（税抜）とヤフオク落札額",
  description: "長濱蒸溜所のアマハガン「まどろみバーメイドボトル」は、月川雪・伊吹騎帆・シャノン・フーの3種がいずれも47%・参考小売価格6,900円（税抜）です。詰口本数・発売年月と、ヤフオクの落札額をボトル別にまとめています。",
  alternates: { canonical: "/articles/madoromi-bartender-amahagan/" },
};

const faqs = [
  {
    q: "まどろみバーメイドのウイスキーの定価はいくらですか？",
    a: `長濱浪漫ビールの商品ページでは、アマハガンの「まどろみバーメイドボトル」3種（月川雪・伊吹騎帆・シャノン・フー）の参考小売価格はいずれも${yenFmt(PRICE)}（税抜）です。税込に換算すると${yenFmt(PRICE_TAX)}です（当サイト計算）。`,
  },
  {
    q: "まどろみバーメイドボトルは何本造られましたか？",
    a: "同じ商品ページの詰口本数は、月川雪が2,000本、伊吹騎帆が6,000本、シャノン・フーが4,200本です。販売国はいずれも日本と記載されています。",
  },
  {
    q: "どのボトルが高く落札されていますか？",
    a: `当サイトの集計（取得日 ${fetchedAt}）では、月川雪の落札額は${range(Y["tsukikawa"])}（${Y["tsukikawa"]?.filtered_n ?? 0}件）で、伊吹騎帆の${range(Y["ibuki"])}（${Y["ibuki"]?.filtered_n ?? 0}件）やシャノン・フーの${range(Y["shannon"])}（${Y["shannon"]?.filtered_n ?? 0}件）より高い水準でした。いずれも20件未満のため中央値は出していません。`,
  },
  {
    q: "ほかの「まどろみバーメイド」の商品は掲載していますか？",
    a: "ヤフオクにはワールドスピリッツやワールドリキュール、200mlのイベント限定品なども出品されていますが、長濱浪漫ビールのアマハガン商品ページの一覧では価格を確認できなかったため、集計と掲載の対象外としています。",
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
  { id: "teika", label: "1. まどろみバーメイドボトル3種の参考小売価格" },
  { id: "souba", label: "2. ヤフオクの落札額（ボトル別）" },
  { id: "taishogai", label: "3. 集計の対象外とした商品" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function MadoromiBartenderPage() {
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
            <li><span className="text-foreground">まどろみバーメイド</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">まどろみバーメイドのウイスキー｜アマハガン まどろみバーメイドボトル3種の価格とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>長濱蒸溜所（長濱浪漫ビール）のアマハガン「まどろみバーメイドボトル」は、<strong>月川雪・伊吹騎帆・シャノン・フーの3種</strong>が公式の商品ページに掲載されています。</li>
              <li>3種とも<strong>700ml・47%・参考小売価格{yenFmt(PRICE)}（税抜）</strong>で、詰口本数は2,000〜6,000本です。</li>
              <li>ヤフオクの落札額は、月川雪が<strong>{range(Y["tsukikawa"])}</strong>、伊吹騎帆が<strong>{range(Y["ibuki"])}</strong>、シャノン・フーが<strong>{range(Y["shannon"])}</strong>でした（いずれも20件未満のため範囲のみ）。</li>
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

          <h2 id="teika">1. まどろみバーメイドボトル3種の参考小売価格</h2>
          <p>
            アマハガンは、滋賀県長浜市の長濱蒸溜所を運営する長濱浪漫ビールのウイスキーブランドです。海外のモルトウイスキーに長濱蒸溜所のモルトをブレンドした「ワールドモルト」を中心に、限定ボトルを数多く出しています。
            その中で「まどろみバーメイド」の名が付いたボトルは、同社のアマハガン商品ページに次の3種が掲載されています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>発売</th><th>詰口本数</th><th>度数</th><th>参考小売価格（税抜）</th></tr>
              </thead>
              <tbody>
                {bottles.map((b) => (
                  <tr key={b.key}><td>{b.name}</td><td>{b.release}</td><td>{b.count}</td><td>47%</td><td>{yenFmt(PRICE)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※長濱浪漫ビール「アマハガン」商品ページの一覧より（{off.checked_at}確認）。容量はヤフオクの出品タイトルの表記（700ml）によります。税込換算{yenFmt(PRICE_TAX)}は当サイトの計算です。
          </p>
          <p>
            3種とも参考小売価格は同じですが、詰口本数は月川雪が2,000本と最も少なく、伊吹騎帆の3分の1です。
            発売は2021年12月の月川雪が最初で、2022年6月に伊吹騎帆、2023年12月にシャノン・フーが続きました。
          </p>

          <h2 id="souba">2. ヤフオクの落札額（ボトル別）</h2>
          <p>
            ヤフオクの落札済みオークションを2つの検索語（「まどろみバーメイド」「アマハガン まどろみ」）で検索し、重複を除いた{Y["ibuki"]?.raw_n}件の出品タイトルを確認しました。
            同名の漫画の単行本・グッズ、2本以上のセット、液面低下の記載がある出品、下の3章で挙げた対象外の商品は除き、タイトルの人物名でボトルを分けました。
            <strong>3種とも件数が20件に満たないため、中央値は掲載せず範囲だけを示します。</strong>
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>件数</th><th>落札額の範囲</th><th>参考小売価格（税込換算）との比較</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {bottles.map((b) => {
                  const a = Y[b.key];
                  if (!a) return null;
                  return (
                    <tr key={b.key}>
                      <td><strong>{b.name.replace("ワールドモルト ", "")}</strong></td>
                      <td>n={a.filtered_n}件</td>
                      <td>{ok(a) ? `中央値 ${yenFmt(a.median as number)}` : range(a)}</td>
                      <td>{a.min && a.max ? `${Math.round((a.min / PRICE_TAX) * 100)}〜${Math.round((a.max / PRICE_TAX) * 100)}%` : "—"}</td>
                      <td>{fmtDate(a.end_date_from)}〜{fmtDate(a.end_date_to)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大150件です。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。比較の割合は税込換算{yenFmt(PRICE_TAX)}に対する当サイトの計算です。
          </p>
          <p>
            伊吹騎帆とシャノン・フーの落札額は、税込換算の参考小売価格を下回る水準でした。
            一方、詰口本数が最も少ない月川雪は3件とも1万6千円を超えており、参考小売価格の2倍以上で落札されています。件数が少ないため、相場として断定できる水準ではありません。
          </p>

          <h2 id="taishogai">3. 集計の対象外とした商品</h2>
          <p>
            ヤフオクには、上の3種のほかにも「まどろみバーメイド」の名が付いた商品が出品されています。出品タイトルには、ワールドスピリッツ（43%）、ワールドリキュール（16%）、ウイスキーフェスティバルの200ml限定品などが見られました。
            これらは長濱浪漫ビールのアマハガン商品ページの一覧で価格を確認できなかったため、集計と掲載の対象外としています。
            ウイスキー以外の品目（スピリッツ・リキュール）も含まれるため、売却の際はラベルの品目表示を確認してください。
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>ボトル名（人物名）を確認する</strong>: 3種で落札額が大きく異なります。ラベルの人物名を査定の申込みにそのまま書いてください。</li>
            <li><strong>品目と度数を確認する</strong>: 47%のワールドモルトか、スピリッツ・リキュールかで扱いが変わります。</li>
            <li><strong>箱・付属品をそろえる</strong>: 限定ボトルは化粧箱や付属品の有無が出品タイトルに書かれることが多く、そろえて依頼すると説明しやすくなります。手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。</li>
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
            <li>長濱浪漫ビール「<a href={off.romanbeer_amahagan} className={linkCls} rel="noopener" target="_blank">アマハガン</a>」商品ページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{Y["ibuki"]?.query}」。タイトルを目視で確認し、IQR外れ値除去後の値を集計。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link></li>
              <li><Link href="/articles/akashi-whisky/" className={linkCls}>あかし ウイスキーの価格と落札額</Link></li>
              <li><Link href="/articles/nikka-frontier-teika/" className={linkCls}>ニッカ フロンティアの定価と落札額</Link></li>
              <li><Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価と相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
