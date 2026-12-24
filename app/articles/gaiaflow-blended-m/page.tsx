import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-06 新規「ガイアフロー ブレンデッドM」受け皿（kw-expansion whisky315・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格はガイアフロー公式ブログのみ：
//   46970（2025/11/28）＝500ml パッケージレス・48%・希望小売価格 2,980円（税抜）/3,278円（税込）・2025年12月中旬発売。旧500mlは2025年1月に700mlへ全面切替、200mlはローソンで販売。
//   48624（2026/10/31）＝「アポカリプスホテル」コラボ 700ml・48%・希望小売価格 4,480円（税別）/4,928円（税込）・2026年12月・数量限定・WHISKY PORT。
//   通常の700mlの希望小売価格は公式ページで確認できていない＝書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。700ml・500ml とも n<20 のため中央値は出さない。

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
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const y7 = Y["700"];
const y5 = Y["500"];
const fetchedAt = y7?.fetched_at ?? "2026-12-06";

const P500_EX = 2980; // 500ml 希望小売価格（税抜）
const P500_IN = 3278; // 500ml 希望小売価格（税込）
const PAPO_EX = 4480; // アポカリプスホテル 700ml（税別）
const PAPO_IN = 4928; // 同（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "ガイアフロー ブレンデッドMの定価｜500ml 2,980円（税抜）・限定ボトルの価格とヤフオクの落札額",
  description: "静岡蒸溜所のガイアフロー ブレンデッドMは、2025年12月に500ml（48%）がパッケージレスで再登場し、希望小売価格は2,980円（税抜）です。2026年12月の限定ボトルの価格と、ヤフオクの落札額もまとめています。",
  alternates: { canonical: "/articles/gaiaflow-blended-m/" },
};

const faqs = [
  {
    q: "ガイアフロー ブレンデッドMの定価はいくらですか？",
    a: `ガイアフローの公式ブログ（2025年11月28日）では、500ml（48%）の希望小売価格は${yenFmt(P500_EX)}（税抜）、税込${yenFmt(P500_IN)}です。700mlの通常品の価格は、当サイトでは公式の記載を確認できていません。`,
  },
  {
    q: "500mlは終売したのではないのですか？",
    a: "旧500mlボトルは2025年1月に700mlボトルへ全面的に切り替えられましたが、要望を受けて2025年12月中旬から化粧箱のない「パッケージレス仕様」の500mlが再び発売されました。現在は700ml・500ml・200mlの3サイズ展開です。",
  },
  {
    q: "アポカリプスホテルのコラボボトルはいくらですか？",
    a: `静岡蒸溜所10周年企画として2026年12月に数量限定で発売される「ブレンデッドＭ『アポカリプスホテル』」は、700ml・48%で希望小売価格${yenFmt(PAPO_EX)}（税別）、税込${yenFmt(PAPO_IN)}です。販売はガイアフロー公式オンラインショップ「WHISKY PORT」で、一般予約は2026年12月5日から受け付けています。`,
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（取得日 ${fetchedAt}）では、700ml単品が${range(y7)}（${y7?.filtered_n ?? 0}件）、500ml単品が${range(y5)}（${y5?.filtered_n ?? 0}件）でした。いずれも20件に満たないため中央値は出していません。`,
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
  { id: "teika", label: "1. ブレンデッドMの定価（希望小売価格）" },
  { id: "size", label: "2. 3つのサイズと500mlの再登場" },
  { id: "souba", label: "3. ヤフオクの落札額（容量別）" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function GaiaflowBlendedMPage() {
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
            <li><span className="text-foreground">ガイアフロー ブレンデッドM</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ガイアフロー ブレンデッドMの定価｜500ml・限定ボトルの希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>ブレンデッドMの500ml（48%）の希望小売価格は<strong>{yenFmt(P500_EX)}（税抜）・{yenFmt(P500_IN)}（税込）</strong>です（2025年12月中旬発売・化粧箱なし）。</li>
              <li>2026年12月発売の限定ボトル「アポカリプスホテル」（700ml）は<strong>{yenFmt(PAPO_EX)}（税別）・{yenFmt(PAPO_IN)}（税込）</strong>です。</li>
              <li>ヤフオクの単品の落札額は、700mlが<strong>{range(y7)}</strong>、500mlが<strong>{range(y5)}</strong>でした（いずれも20件未満のため範囲のみ）。</li>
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

          <h2 id="teika">1. ブレンデッドMの定価（希望小売価格）</h2>
          <p>
            ブレンデッドMは、ガイアフローの静岡蒸溜所で造ったモルト原酒と、世界のウイスキーを組み合わせたブレンデッドウイスキーです。原材料はモルト（英国製造・国内製造）とグレーン（英国製造）と表示されています。
            ガイアフローの公式ブログで価格を確認できたのは、次の2品です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>希望小売価格</th><th>発売</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>ブレンデッドＭ 500ml</strong>（パッケージレス）</td><td>500ml・48%</td><td>{yenFmt(P500_EX)}（税抜）／{yenFmt(P500_IN)}（税込）</td><td>2025年12月中旬</td></tr>
                <tr><td><strong>ブレンデッドＭ「アポカリプスホテル」</strong>（数量限定）</td><td>700ml・48%</td><td>{yenFmt(PAPO_EX)}（税別）／{yenFmt(PAPO_IN)}（税込）</td><td>2026年12月</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※ガイアフロー公式ブログ「【新商品】ブレンデッドＭ 500mlボトルが復活！より手軽に！」（2025年11月28日）、「オリジナルTVアニメ『アポカリプスホテル』とコラボレーションした『ブレンデッドＭ』2026年12月発売決定！」（2026年10月31日）より（{off.checked_at}確認）。
          </p>
          <p>
            通常の700mlは酒販店とガイアフローのECサイト「WHISKY PORT」で販売されていますが、希望小売価格は上の2本の記事には書かれていないため、当サイトでは掲載していません。
            限定ボトルは静岡蒸溜所の蒸溜開始10周年の企画で、同蒸溜所が取材に協力したアニメの第5話にちなんだデザインです。購入特典として、4名まで参加できる蒸溜所見学ツアーの招待券が1枚同封されます。
          </p>

          <h2 id="size">2. 3つのサイズと500mlの再登場</h2>
          <p>
            ブレンデッドMには以前も500mlボトルがありましたが、2025年1月に700mlボトルへ全面的に切り替えられました。その後、500mlの良さを評価する声が増えたことから、2025年12月中旬に500mlが再び発売され、700ml・500ml・200mlの3サイズ展開になっています。
          </p>
          <p>
            再登場した500mlは化粧箱を付けない「パッケージレス仕様」で、箱をなくした分、価格を抑えたと説明されています。200mlはもともと箱なしで、全国のローソン・ナチュラルローソンで販売されています。
            このため、箱付きの500mlは2025年1月までの旧ボトル、箱なしの500mlは2025年12月以降の新ボトルと見分ける手がかりになります。
          </p>

          <h2 id="souba">3. ヤフオクの落札額（容量別）</h2>
          <p>
            ヤフオクの落札済みオークションを3つの検索語（「ブレンデッドM」「ブレンデッドＭ」「ガイアフロー ブレンデッド」）で検索し、重複を除いた{y7?.raw_n}件の出品タイトルを確認しました。
            他社のブレンデッドウイスキー、他の銘柄との2本・3本セット、200ml、「長期保管品」「現状品」の出品は除き、タイトルの容量表記で700mlと500mlを分けています。
            <strong>どちらも件数が20件に満たないため、中央値は掲載せず範囲だけを示します。</strong>
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>件数</th><th>落札額の範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {[
                  { k: "700", name: "700ml（48%）", a: y7 },
                  { k: "500", name: "500ml（48%）", a: y5 },
                ].map((r) =>
                  r.a ? (
                    <tr key={r.k}>
                      <td><strong>{r.name}</strong></td>
                      <td>n={r.a.filtered_n}件</td>
                      <td>{range(r.a)}</td>
                      <td>{fmtDate(r.a.end_date_from)}〜{fmtDate(r.a.end_date_to)}</td>
                    </tr>
                  ) : null,
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大150件です。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。IQR（四分位範囲の1.5倍）で外れ値を除いています。
          </p>
          <p>
            500mlの落札額は、最も高いもので{y5?.max ? yenFmt(y5.max) : "—"}と、新しい500mlの希望小売価格（税込{yenFmt(P500_IN)}）を下回りました。タイトルから旧ボトルか新ボトルかを判別できない出品が多いため、参考値としてご覧ください。
            700mlも{range(y7)}の範囲に収まっており、限定品ではない通常品のため、落札額が大きく上がる動きは見られませんでした。
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>容量と箱の有無を伝える</strong>: 500mlは箱付き（旧ボトル）と箱なし（2025年12月以降）の2種類があります。</li>
            <li><strong>限定ボトルは別に扱う</strong>: 「アポカリプスホテル」などのデザインボトルは、通常品と分けて査定を依頼してください。</li>
            <li><strong>国産ウイスキーの相場もあわせて確認する</strong>: <Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link>に、主な銘柄の落札中央値をまとめています。手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>をご覧ください。</li>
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
            <li>ガイアフロー「<a href={off.gaiaflow_2025_11} className={linkCls} rel="noopener" target="_blank">【新商品】ブレンデッドＭ 500mlボトルが復活！より手軽に！</a>」（2025年11月28日・{off.checked_at}確認）</li>
            <li>ガイアフロー「<a href={off.gaiaflow_2026_10} className={linkCls} rel="noopener" target="_blank">オリジナルTVアニメ「アポカリプスホテル」とコラボレーションした「ブレンデッドＭ」2026年12月発売決定！</a>」（2026年10月31日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y7?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を集計。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link></li>
              <li><Link href="/articles/shizuoka-pot-still-k/" className={linkCls}>静岡 ポットスティルKの定価と落札額</Link></li>
              <li><Link href="/articles/akashi-whisky/" className={linkCls}>シングルモルトあかしの定価と落札額</Link></li>
              <li><Link href="/articles/nikka-frontier-teika/" className={linkCls}>ニッカ フロンティアの定価と落札相場</Link></li>
              <li><Link href="/articles/madoromi-bartender-amahagan/" className={linkCls}>まどろみバーメイドボトルの定価と落札額</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
