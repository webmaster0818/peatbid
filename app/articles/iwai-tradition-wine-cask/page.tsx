import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-08 新規「岩井 ワインカスク」受け皿（kw-expansion whisky777・20時の回・手書き＝週次再生成の対象外）。
// 価格・仕様は本坊酒造 公式の商品ページのみ（2026-12-08 確認）:
//   岩井 トラディション ワインカスク フィニッシュ＝750ml・瓶・40%・希望小売価格（税込）3,080円・JAN 4976881520486・
//   販売店限定・本数限定・「年2回（7月・12月予定）製造の限定品」・公開日 2013.05.13・マルス山梨/穂坂ワイナリーの赤ワイン樽で1年以上追加熟成。
//   比較：岩井 トラディション 750ml・40%・2,420円（税込）／シェリーカスク フィニッシュ 700ml・40%・3,630円（税込）・毎年1回の発売。
// 2026-12-29 公式3ページ再確認（変更なし）。本文の落札額の説明は data.json からの計算にした（週次・computed）。
//   税抜額は当サイト計算（3,080÷1.1＝2,800円）。発売開始年・製造本数は公式に記載なし＝書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。n<20 のため中央値は出さない。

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
const y = Y["750"];
const ok = (a: Agg | undefined): a is Agg => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? data.official.checked_at;

const P_IN = 3080; // 希望小売価格（税込）
const P_EX = 2800; // 税抜（当サイト計算）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "岩井トラディション ワインカスクフィニッシュの定価｜希望小売価格3,080円（税込）とヤフオクの落札額",
  description: "マルスウイスキー「岩井 トラディション ワインカスク フィニッシュ」は750ml・40%・希望小売価格3,080円（税込）の販売店限定品です。本坊酒造の公式情報と、岩井トラディション・シェリーカスクとの価格差、ヤフオクで確認できた落札額を掲載しています。",
  alternates: { canonical: "/articles/iwai-tradition-wine-cask/" },
};

const faqs = [
  {
    q: "岩井 ワインカスクの定価はいくらですか？",
    a: `本坊酒造の公式サイトでは、「岩井 トラディション ワインカスク フィニッシュ」（750ml・40%）の希望小売価格は${yenFmt(P_IN)}（税込）です。税抜に換算すると${yenFmt(P_EX)}になります（換算は当サイトの計算）。`,
  },
  {
    q: "どこで買えますか？いつ製造されますか？",
    a: "公式の商品ページでは「販売店限定」「本数限定」とされ、「年2回（7月・12月予定）製造の限定品」と記載されています。取扱店や在庫は公式に掲載がないため、各販売店でご確認ください。",
  },
  {
    q: "通常の岩井トラディションとの違いは何ですか？",
    a: `ワインカスクは、岩井トラディションをマルス山梨ワイナリーとマルス穂坂ワイナリーの赤ワインに使った樽で1年以上追加熟成したものです。希望小売価格（税込）は岩井トラディションが${yenFmt(2420)}、ワインカスクが${yenFmt(P_IN)}で、差は${yenFmt(P_IN - 2420)}です。`,
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && y.filtered_n > 0
      ? `当サイトが ${fetchedAt} に集計した750ml単品の落札は${y.filtered_n}件で、${med ? `中央値は${med}、範囲は${range(y)}でした。` : `範囲は${range(y)}でした。20件に届かないため中央値は出していません。`}`
      : "当サイトの検索では、単品の落札が確認できませんでした。",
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
  { id: "teika", label: "1. ワインカスクの定価と商品概要" },
  { id: "lineup", label: "2. 岩井トラディション3種の価格比較" },
  { id: "souba", label: "3. ヤフオクの落札額" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function IwaiTraditionWineCaskPage() {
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
            <li><span className="text-foreground">岩井 ワインカスク</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">岩井トラディション ワインカスクフィニッシュの定価｜希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>希望小売価格は<strong>750ml {yenFmt(P_IN)}（税込）</strong>です（本坊酒造 公式、{off.checked_at}確認）。</li>
              <li>販売店限定・本数限定で、<strong>年2回（7月・12月予定）</strong>製造される限定品と案内されています。</li>
              {y && y.filtered_n > 0 && <li>ヤフオクで確認できた750ml単品の落札は<strong>{y.filtered_n}件・{range(y)}</strong>でした{med ? `（中央値 ${med}）` : "（20件未満のため中央値は出していません）"}。</li>}
              <li>掲載している価格は希望小売価格です。実際の店頭価格は販売店によって異なります。</li>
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

          <h2 id="teika">1. ワインカスクの定価と商品概要</h2>
          <p>
            「岩井 トラディション ワインカスク フィニッシュ」は、長野県のマルス駒ヶ岳蒸溜所で造られるブレンデッドウイスキーです。
            本坊酒造の公式商品ページに掲載された項目を表にまとめました。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>岩井 トラディション ワインカスク フィニッシュ（IWAI TRADITION WINE CASK FINISH）</td></tr>
                <tr><th>内容量・度数</th><td>750ml 瓶・40%</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_IN)}（税込）／税抜換算 {yenFmt(P_EX)}（当サイト計算）</td></tr>
                <tr><th>タイプ・原材料</th><td>ブレンデッド／モルト、グレーン</td></tr>
                <tr><th>原料原産地</th><td>英国製造、国内製造（グレーンウイスキー）</td></tr>
                <tr><th>熟成地・製造所</th><td>マルス駒ヶ岳蒸溜所</td></tr>
                <tr><th>販売形態</th><td>販売店限定・本数限定（年2回、7月・12月予定で製造）</td></tr>
                <tr><th>JANコード</th><td>4976881520486</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※本坊酒造「岩井 トラディション ワインカスク フィニッシュ」商品ページより（{off.checked_at}確認）。発売開始年と製造本数は公式に記載がないため掲載していません。
          </p>
          <p>
            公式の説明によると、ベースの「岩井トラディション」を、マルス山梨ワイナリーとマルス穂坂ワイナリーで赤ワインの熟成に使った樽に移し、1年以上追加熟成（フィニッシュ）しています。
            シェリー樽由来の古木香とワイン樽由来の甘いバニラ香に、赤ワインのタンニンが厚みを加える味わいと紹介されています。
            同じ本坊酒造がワイナリーを運営しているため、自社の赤ワイン樽を使える点がこの商品の特徴です。
          </p>

          <h2 id="lineup">2. 岩井トラディション3種の価格比較</h2>
          <p>本坊酒造の「岩井」ブランドページに掲載されている3商品を、公式の希望小売価格（税込）で並べました。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>希望小売価格（税込）</th><th>販売形態</th></tr>
              </thead>
              <tbody>
                <tr><td>岩井 トラディション</td><td>750ml・40%</td><td>2,420円</td><td>販売店限定</td></tr>
                <tr><td><strong>ワインカスク フィニッシュ</strong>（このページ）</td><td>750ml・40%</td><td>3,080円</td><td>販売店限定・本数限定（年2回製造）</td></tr>
                <tr><td>シェリーカスク フィニッシュ</td><td>700ml・40%</td><td>3,630円</td><td>販売店限定・数量限定（毎年1回発売）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※各商品ページより（{off.checked_at}確認）。シェリーカスクのみ容量が700mlです。</p>
          <p>
            1mlあたりに直すと、岩井トラディションは約3.2円、ワインカスクは約4.1円、シェリーカスクは約5.2円です（当サイト計算）。
            ワインカスクは、樽で追加熟成した2種のうち手に取りやすい価格帯に位置しています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額</h2>
          <p>
            ヤフオクの落札済みオークションを「岩井 ワインカスク」「岩井トラディション ワインカスク」で検索し、重複を除いた{y?.raw_n}件のタイトルを確認しました。
            ワインカスクの750ml単品だけを数え、シェリーカスクとの2本セット、まとめ売り、ほかの銘柄との組み合わせは除いています。外れ値はIQR（四分位範囲の1.5倍）で除きました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>落札額の範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>岩井 トラディション ワインカスク フィニッシュ</strong>（750ml）</td>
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
              落札額の範囲（{range(y)}）は、{y.min < P_IN && y.max > P_IN ? `希望小売価格（税込${yenFmt(P_IN)}）をはさんだ水準でした` : y.max <= P_IN ? `希望小売価格（税込${yenFmt(P_IN)}）以下でした` : `希望小売価格（税込${yenFmt(P_IN)}）以上でした`}。
              外れ値を除いた最高額は、希望小売価格の約{Math.round((y.max / P_IN) * 100)}%です。公式では年2回の製造と案内されています。
              単品の取引は手数料・送料の比重が大きくなるため、売却する場合は手取り額で比べることをおすすめします。
              ほかのマルスウイスキーの相場は<Link href="/articles/mars-komagatake-kaitori/" className={linkCls}>駒ヶ岳の買取価格</Link>にまとめています。
            </p>
          )}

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
            <li>本坊酒造「<a href={off.hombo_winecask} className={linkCls} rel="noopener" target="_blank">岩井 トラディション ワインカスク フィニッシュ</a>」商品ページ（{off.checked_at}確認）</li>
            <li>本坊酒造「<a href={off.hombo_tradition} className={linkCls} rel="noopener" target="_blank">岩井 トラディション</a>」「<a href={off.hombo_sherrycask} className={linkCls} rel="noopener" target="_blank">岩井 トラディション シェリーカスク フィニッシュ</a>」商品ページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/mars-komagatake-kaitori/" className={linkCls}>マルス 駒ヶ岳の買取価格</Link></li>
              <li><Link href="/articles/malt-duo-tsunuki-akkeshi/" className={linkCls}>モルトデュオ 津貫×厚岸の定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/mars-whisky-shinshu-teika/" className={linkCls}>マルスウイスキー 信州の定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
