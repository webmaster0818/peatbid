import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-12 新規「マルス モルテージ」定価の受け皿（kw-expansion whisky-lab・20時の回・手書き＝週次再生成の対象外）。
// 価格は製造元・本坊酒造の商品ページのみ（2026-12-12 確認）:
//   マルスモルテージ越百 モルトセレクション 700ml・43%・希望小売価格（税込）4,840円・JAN 4976881501164・ブレンデッドモルト・
//     原料原産地 英国製造、国内製造（モルトウイスキー）・マルス駒ヶ岳蒸溜所・公開日 2015/7/1。
//   マルスモルテージ 3プラス25 28年 700ml・46%・16,500円（税込）・生産終了・WWA2013 ワールドベスト ブレンデッドモルト。
//   越百のカスクフィニッシュ（ワイン 2020/2023・マンサニージャ 2019/2021/2022・コーヒー 2023）は限定・生産終了。2023 ワインの商品ページに価格の記載なし＝価格は書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。カスクフィニッシュ・セット・他銘柄との同梱は除外。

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
const y = Y["cosmo"];
const fetchedAt = y?.fetched_at ?? "2026-12-12";
const P_IN = 4840; // 希望小売価格（税込・本坊酒造）
const med = ok(y) ? yenFmt(y.median as number) : null;

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "マルス モルテージ（越百）の定価｜希望小売価格4,840円（税込）とヤフオク落札中央値",
  description: "マルスモルテージの定番品「越百 モルトセレクション」（700ml・43%）の定価は、本坊酒造の商品ページで希望小売価格4,840円（税込）です。3プラス25 28年など生産終了品の価格、ヤフオクの落札中央値をまとめています。",
  alternates: { canonical: "/articles/mars-maltage-cosmo-teika/" },
};

const faqs = [
  {
    q: "マルス モルテージの定価はいくらですか？",
    a: `現在の定番品「マルスモルテージ越百 モルトセレクション」（700ml・43%）の希望小売価格は、本坊酒造の商品ページで${yenFmt(P_IN)}（税込）です（${off.checked_at}確認）。`,
  },
  {
    q: "「越百」は何と読みますか？",
    a: "「こすも」と読みます。本坊酒造の商品ページでは、中央アルプスの越百山（こすもやま）から名付け、宇宙を連想させる呼び名から夜空をイメージしたラベルにしたと説明されています。",
  },
  {
    q: "マルスモルテージ 3プラス25 28年はまだ買えますか？",
    a: "本坊酒造の商品ページでは「生産終了」と表示されています。掲載されている希望小売価格は16,500円（税込・700ml・46%）で、ワールド・ウイスキー・アワード2013のブレンデッドモルト部門で世界最高賞を受賞した商品です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトが ${fetchedAt} に集計した越百 モルトセレクション（700ml）の単品の落札中央値は${med ?? "集計中"}（n=${y?.filtered_n ?? 0}件）でした。カスクフィニッシュの限定品やセットは集計から除いています。`,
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
  { id: "teika", label: "1. マルスモルテージ 越百の定価と商品情報" },
  { id: "lineup", label: "2. マルスモルテージの商品と価格" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function MarsMaltageCosmoTeikaPage() {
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
            <li><span className="text-foreground">マルス モルテージの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">マルス モルテージ（越百）の定価｜希望小売価格とヤフオクの落札中央値</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>マルスモルテージの定番品「越百（こすも） モルトセレクション」の希望小売価格は<strong>700ml {yenFmt(P_IN)}（税込）</strong>です（本坊酒造の商品ページ、{off.checked_at}確認）。</li>
              <li>3プラス25 28年（16,500円）や越百のカスクフィニッシュ各品は、生産終了と表示されています。</li>
              {y && <li>ヤフオクの越百 モルトセレクション単品の落札中央値は{med ?? "集計中"}（n={y.filtered_n}件）で、希望小売価格を下回っています。</li>}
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

          <h2 id="teika">1. マルスモルテージ 越百の定価と商品情報</h2>
          <p>
            マルスモルテージは、本坊酒造のマルスウイスキーのうち、複数のモルト原酒をヴァッティングしたブレンデッドモルトのブランドです。
            現在の定番品は「マルスモルテージ越百（こすも） モルトセレクション」で、長野県のマルス駒ヶ岳蒸溜所が製造所です。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>マルスモルテージ越百 モルトセレクション（MARS MALTAGE COSMO Malt Selection）</td></tr>
                <tr><th>容量・度数</th><td>700ml（瓶・化粧箱入）・43%</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_IN)}（税込）</td></tr>
                <tr><th>タイプ</th><td>ブレンデッドモルト</td></tr>
                <tr><th>原料原産地</th><td>英国製造、国内製造（モルトウイスキー）</td></tr>
                <tr><th>製造所</th><td>マルス駒ヶ岳蒸溜所（本坊酒造）</td></tr>
                <tr><th>JANコード</th><td>4976881501164</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※本坊酒造「マルスモルテージ越百 モルトセレクション」商品ページより（{off.checked_at}確認）。商品ページの公開日は2015年7月1日です。
          </p>
          <p>
            原料原産地の表示が「英国製造、国内製造」となっているとおり、輸入原酒を含むブレンデッドモルトです。
            商品ページのタイプの表示は「ブレンデッドモルト」です（3プラス25 28年の商品ページでは、品目が「ジャパニーズウイスキー」と表示されています）。
            香りはハチミツやキャラメルを思わせる甘さに、ほのかなスモーキーさと熟した果実、口当たりは丸く柔らかいと紹介されています。
          </p>

          <h2 id="lineup">2. マルスモルテージの商品と価格</h2>
          <p>本坊酒造のマルスモルテージのブランドページに掲載されている主な商品は次のとおりです。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>希望小売価格（税込）</th><th>状況</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>越百 モルトセレクション</strong>（このページ）</td><td>700ml・43%</td><td>4,840円</td><td>定番品</td></tr>
                <tr><td>3プラス25 28年</td><td>700ml・46%</td><td>16,500円</td><td>生産終了</td></tr>
                <tr><td>越百 ワインカスク フィニッシュ（Bottled in 2023 ほか）</td><td>700ml・43%</td><td>商品ページに記載なし</td><td>本数限定・生産終了</td></tr>
                <tr><td>越百 マンサニージャ／コーヒー カスク フィニッシュ</td><td>700ml</td><td>—</td><td>本数限定・生産終了</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※本坊酒造の各商品ページ・マルスモルテージのブランドページより（{off.checked_at}確認）。限定品の価格は商品ページに記載がないため掲載していません。</p>
          <p>
            3プラス25 28年は、鹿児島と山梨から引き継いだ3年熟成のモルト原酒を、長野でさらに25年熟成したものと説明されています。
            ワールド・ウイスキー・アワード2013でブレンデッドモルト部門の世界最高賞（ワールドベスト ブレンデッドモルト）を受賞しました。
            同じ本坊酒造のブレンデッドウイスキーの価格は、<Link href="/articles/mars-whisky-shinshu-teika/" className={linkCls}>マルスウイスキー 信州の定価</Link>・<Link href="/articles/mars-twin-alps-teika/" className={linkCls}>ツインアルプスの定価</Link>でまとめています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「マルスモルテージ」「マルス モルテージ」「越百」「mars maltage」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            ワイン・マンサニージャ・コーヒーのカスクフィニッシュ、2本以上のセット、他銘柄との同梱を除くと、越百 モルトセレクションの700ml単品は{y?.title_filtered_n ?? 0}件、外れ値を除いて{y?.filtered_n ?? 0}件でした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>マルスモルテージ越百 モルトセレクション</strong>（700ml・43%）</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。外れ値（四分位範囲の外側）を除いて集計しています。
          </p>
          <p>
            越百 モルトセレクションの落札中央値は{med ?? "集計中"}で、希望小売価格（{yenFmt(P_IN)}）の半分程度でした。
            定番品として流通量が多く、未開栓でも定価を上回る落札はほとんどありません。
            一方、カスクフィニッシュの限定品は3,000円台から9,000円台で落札されており、定番品より高い傾向がみられました（件数が少ないため参考値）。
            売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>本坊酒造「<a href={off.hombo_cosmo} className={linkCls} rel="noopener" target="_blank">マルスモルテージ越百 モルトセレクション</a>」「<a href={off.hombo_3plus25} className={linkCls} rel="noopener" target="_blank">マルスモルテージ 3プラス25 28年</a>」「<a href={off.hombo_wine2023} className={linkCls} rel="noopener" target="_blank">越百 ワインカスク フィニッシュ Bottled in 2023</a>」商品ページ・「<a href={off.hombo_brand} className={linkCls} rel="noopener" target="_blank">マルスモルテージ</a>」ブランドページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/mars-whisky-shinshu-teika/" className={linkCls}>マルスウイスキー 信州の定価</Link></li>
              <li><Link href="/articles/mars-twin-alps-teika/" className={linkCls}>ツインアルプスの定価</Link></li>
              <li><Link href="/articles/mars-the-ya-teika/" className={linkCls}>MARS The Y.A.の定価</Link></li>
              <li><Link href="/articles/mars-komagatake-kaitori/" className={linkCls}>マルス駒ヶ岳の買取価格</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
