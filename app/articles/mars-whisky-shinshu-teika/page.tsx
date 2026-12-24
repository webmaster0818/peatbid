import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-10 新規「マルスウイスキー 信州」定価の受け皿（kw-expansion whisky-lab・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は製造元・本坊酒造の商品ページのみ（2026-12-10 確認）:
//   マルスウイスキー 信州（長野県限定のブレンデッド）720ml・40%・希望小売価格 1,650円（税込）・JAN 4976881520752／
//   200ml・40%・946円（税込）・JAN 4976881521056。原材料 モルト・グレーン、原料原産地 英国製造・米国製造・国内製造（グレーンウイスキー）、製造所 マルス駒ヶ岳蒸溜所。
//   商品ページの「公開日 2014.04.21」はページの公開日＝発売日としては書かない。
//   ヤフオクは n=5＝中央値なし・範囲のみ。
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
const y = Y["720"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-10";

const P720 = 1650; // 希望小売価格（税込）
const P200 = 946; // 希望小売価格（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "マルスウイスキー 信州の定価｜希望小売価格1,650円（720ml・税込）と200ml・ヤフオクの落札",
  description: "本坊酒造の長野県限定ブレンデッド「マルスウイスキー 信州」の定価は、商品ページで720ml 1,650円・200ml 946円（いずれも税込）です。原材料・製造所と、ヤフオクでの落札の範囲をまとめています。",
  alternates: { canonical: "/articles/mars-whisky-shinshu-teika/" },
};

const faqs = [
  {
    q: "マルスウイスキー 信州の定価はいくらですか？",
    a: `本坊酒造の商品ページでは、希望小売価格（税込）は720mlが${yenFmt(P720)}、200mlが${yenFmt(P200)}です。度数はどちらも40%です。`,
  },
  {
    q: "どこで買えますか？",
    a: "本坊酒造の商品ページでは「長野県限定」「地域限定」のブレンデッドウイスキーと紹介されています。具体的な取扱店は商品ページの「外部サイトで探す」から確認でき、同社は公式通販以外では直接販売していないと記載しています。",
  },
  {
    q: "信州で造られたモルトだけを使っていますか？",
    a: "いいえ。商品ページの原料原産地は「英国製造、米国製造、国内製造（グレーンウイスキー）」で、モルトとグレーンを使ったブレンデッドです。製造所はマルス駒ヶ岳蒸溜所（長野県上伊那郡宮田村）と書かれています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した720mlの落札中央値は${med}（n=${y.filtered_n}件）でした。`
      : `当サイトの集計（${fetchedAt}）では720mlの単品は${y?.filtered_n ?? 0}件（範囲${range(y)}）で、20件に届かないため中央値は出していません。`,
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
  { id: "teika", label: "1. マルスウイスキー 信州の定価（720ml・200ml）" },
  { id: "spec", label: "2. 原材料と製造所" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function MarsWhiskyShinshuTeikaPage() {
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
            <li><span className="text-foreground">マルスウイスキー 信州の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">マルスウイスキー 信州の定価｜720ml・200mlの希望小売価格</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>マルスウイスキー 信州の希望小売価格は<strong>720ml {yenFmt(P720)}・200ml {yenFmt(P200)}（いずれも税込）</strong>です（本坊酒造の商品ページ、{off.checked_at}確認）。</li>
              <li>長野県限定のブレンデッドウイスキーで、製造所はマルス駒ヶ岳蒸溜所です。</li>
              <li>ヤフオクの720ml単品の落札は{y?.filtered_n ?? 0}件（{range(y)}）と少なく、中央値は出していません。</li>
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

          <h2 id="teika">1. マルスウイスキー 信州の定価（720ml・200ml）</h2>
          <p>
            「マルスウイスキー 信州」は、本坊酒造が、長野県の地域限定品として出しているブレンデッドウイスキーです。
            本坊酒造の商品ページには、2つの容量の希望小売価格（税込）とJANコードが載っています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>容器・度数</th><th>希望小売価格（税込）</th><th>JANコード</th><th>100mlあたり（当サイト計算）</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>720ml</strong></td><td>瓶・40%</td><td>1,650円</td><td>4976881520752</td><td>約229円</td></tr>
                <tr><td>200ml</td><td>瓶・40%</td><td>946円</td><td>4976881521056</td><td>473円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※本坊酒造「マルスウイスキー 信州」商品ページより（{off.checked_at}確認）。発売日・価格改定日は記載がないため掲載していません。
          </p>
          <p>
            100mlあたりで比べると、720mlは200mlの半分以下の価格です。
            商品ページでは、信州の豊かな自然や澄んだ空気を感じさせる爽快な味わいと、モルトの華やかな香りが特徴とされ、ストレート・ロック・水割りで気軽に楽しめる一本と紹介されています。
          </p>

          <h2 id="spec">2. 原材料と製造所</h2>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>品目・タイプ</th><td>ウイスキー・ブレンデッド</td></tr>
                <tr><th>原材料</th><td>モルト、グレーン</td></tr>
                <tr><th>原料原産地</th><td>英国製造、米国製造、国内製造（グレーンウイスキー）</td></tr>
                <tr><th>製造所</th><td>マルス駒ヶ岳蒸溜所（長野県上伊那郡宮田村）</td></tr>
                <tr><th>製造者</th><td>本坊酒造株式会社</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            マルス駒ヶ岳蒸溜所は、中央アルプス木曽駒ヶ岳の麓にある本坊酒造の蒸溜所です。
            ただし原料原産地の表示のとおり、このウイスキーには輸入した原酒も使われているため、同じ蒸溜所のシングルモルト「駒ヶ岳」とは別の商品です。
            シングルモルト駒ヶ岳の相場は<Link href="/articles/mars-komagatake-kaitori/" className={linkCls}>マルス駒ヶ岳の買取価格</Link>、
            同じ本坊酒造のブレンデッド「岩井」の限定品は<Link href="/articles/iwai-tradition-wine-cask/" className={linkCls}>岩井トラディション ワインカスク</Link>のページにまとめています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「マルスウイスキー 信州」「マルス 信州 ウイスキー」で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            「マルス信州蒸溜所」の名前が入ったシングルモルトや限定品、駒ヶ岳・岩井・モルテージなど別の商品、200ml・550mlなど容量の違うもの、オールドウイスキー、セットを除くと、720mlの単品は{y?.filtered_n ?? 0}件でした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>マルスウイスキー 信州</strong>（720ml・40%）</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満のため中央値は出していません。
          </p>
          <p>
            落札は件数が少なく、金額は{range(y)}と、希望小売価格（1,650円）をはさむ水準でした。
            1本の価格が低いため、売る場合は送料や手数料の割合が大きくなります。ほかのお酒とまとめて査定に出すほうが手間に見合いやすい銘柄です。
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
            <li>本坊酒造「<a href={off.hombo_shinshu} className={linkCls} rel="noopener" target="_blank">マルスウイスキー 信州</a>」商品ページ（{off.checked_at}確認）</li>
            <li>本坊酒造「<a href={off.hombo_marswhisky} className={linkCls} rel="noopener" target="_blank">マルスウイスキー</a>」ブランドページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/mars-komagatake-kaitori/" className={linkCls}>マルス駒ヶ岳の買取価格</Link></li>
              <li><Link href="/articles/iwai-tradition-wine-cask/" className={linkCls}>岩井トラディション ワインカスク</Link></li>
              <li><Link href="/articles/sogaini-whisky-teika/" className={linkCls}>SOGAINI（ソガイニ）の定価</Link></li>
              <li><Link href="/articles/mars-twin-alps-teika/" className={linkCls}>ツインアルプスの定価</Link></li>
              <li><Link href="/articles/mars-extra-teika/" className={linkCls}>マルス エクストラの定価</Link></li>
              <li><Link href="/articles/mars-maltage-cosmo-teika/" className={linkCls}>マルス モルテージ（越百）の定価</Link></li>
              <li><Link href="/articles/nozawa-onsen-whisky-teika/" className={linkCls}>野沢温泉 ウイスキー（野沢温泉蒸留所）の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
