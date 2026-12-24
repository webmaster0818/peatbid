import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-14 新規「ラッキーキャット ウイスキー」定価の受け皿（kw-expansion jpwhisky・20時の回・手書き＝週次再生成の対象外）。
// mars-the-ya-teika（シリーズ一覧）と同じ定価一覧の型。
// 価格は本坊酒造の公式製品ページ（hombo.co.jp/product/*・ラインアップ表「希望小売価格(税込)」）のみ（2026-12-14 確認・12商品すべて「生産終了」表示）:
//   Choco&Luna 5,720・Solla 5,720・May&Hana 5,720・Hana&Choco 5,720・May&Luna 5,280・Luna 4,950・Choco 4,950・Hana 4,950・May 4,730・Mint 4,320・Ash 4,860・Sun Port&Madeira 4,320（円・税込）
//   第十〜十二弾は新商品のご案内（2025/02/14・2025/11/17・2026/02/18）で参考小売価格 5,200円（税抜）も確認。発売欄は案内の発売期日、それ以外は製品ページの公開日（「公式掲載」と明記）。
//   旧い商品の税込額は製品ページの現在の表示（発売時の税率と異なる可能性）＝本文で注記。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。2本以上のセット・他銘柄との組み合わせは除外。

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
const fetchedAt = Y["cl"]?.fetched_at ?? "2026-12-14";
const rawN = Y["cl"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "cl", name: "Double Individuals Choco & Luna（第十二弾）", spec: "700ml・43%", n: "約10,000本", price: "5,720円", rel: "2026年2月下旬", src: "p_cl" },
  { key: "so", name: "Solla（第十一弾）", spec: "700ml・43%", n: "約9,900本", price: "5,720円", rel: "2025年11月下旬", src: "p_so" },
  { key: "mh", name: "Double Individuals May & Hana（第十弾）", spec: "700ml・43%", n: "10,000本", price: "5,720円", rel: "2025年2月下旬", src: "p_mh" },
  { key: "hc", name: "Double Individuals Hana & Choco（第九弾）", spec: "700ml・43%", n: "7,920本", price: "5,720円", rel: "2024年2月（公式掲載）", src: "p_hc" },
  { key: "ml", name: "Double Individuals May & Luna（第八弾）", spec: "700ml・43%", n: "8,430本", price: "5,280円", rel: "2023年2月（公式掲載）", src: "p_ml" },
  { key: "lu", name: "Luna", spec: "700ml・40%", n: "5,220本", price: "4,950円", rel: "2022年3月（公式掲載）", src: "p_lu" },
  { key: "ch", name: "Choco", spec: "700ml・40%", n: "6,700本", price: "4,950円", rel: "2021年2月（公式掲載）", src: "p_ch" },
  { key: "ha", name: "Hana", spec: "700ml・43%", n: "3,000本", price: "4,950円", rel: "2020年1月（公式掲載）", src: "p_ha" },
  { key: "my", name: "May", spec: "700ml・40%", n: "3,387本", price: "4,730円", rel: "2018年9月（公式掲載）", src: "p_my" },
  { key: "mi", name: "Mint", spec: "700ml・43%", n: "3,830本", price: "4,320円", rel: "2017年11月（公式掲載）", src: "p_mi" },
  { key: "as", name: "Ash", spec: "700ml・43%", n: "4,300本", price: "4,860円", rel: "2016年8月（公式掲載）", src: "p_as" },
  { key: "sp", name: "Sun Port & Madeira Cask Finish", spec: "700ml・39%", n: "1,200本", price: "4,320円", rel: "2015年9月（公式掲載）", src: "p_sp" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "ラッキーキャット ウイスキーの定価｜マルス「ザ・ラッキーキャット」12本の希望小売価格（税込4,320円〜5,720円）",
  description: "本坊酒造（マルスウイスキー）のブレンデッドウイスキー「ザ・ラッキーキャット」シリーズ12本の価格を、本坊酒造の公式製品ページでまとめました。最新の第十二弾 Choco & Luna は希望小売価格5,720円（税込）です。ヤフオクの落札額も掲載しています。",
  alternates: { canonical: "/articles/lucky-cat-whisky-teika/" },
};

const faqs = [
  {
    q: "ラッキーキャット ウイスキーの定価はいくらですか？",
    a: "本坊酒造の公式製品ページでは、最新の第十二弾 Double Individuals Choco & Luna（700ml・43%）の希望小売価格は5,720円（税込）です。シリーズ12本の価格は税込4,320円〜5,720円です。",
  },
  {
    q: "今も買えますか？",
    a: "本坊酒造の公式製品ページでは、12本とも「生産終了」と表示されています。いずれも本数限定の商品のため、販売店の在庫がなくなると、二次流通が中心になります。",
  },
  {
    q: "どんなウイスキーですか？",
    a: "個性豊かな猫たちをモチーフにした、マルスウイスキーのブレンデッドウイスキーのシリーズです。原材料はモルトとグレーンで、ボトルごとに使う樽や味わいの方向性が異なります。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、Sollaの落札中央値は${ok(Y["so"]) ? yenFmt(Y["so"].median as number) : "—"}（${Y["so"]?.filtered_n ?? 0}件）でした。そのほかのボトルは20件未満のため、範囲だけを載せています。`,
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
  { id: "teika", label: "1. ザ・ラッキーキャット 12本の価格" },
  { id: "line", label: "2. シリーズの特徴と各ボトルの違い" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function LuckyCatWhiskyTeikaPage() {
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
            <li><span className="text-foreground">ラッキーキャット ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ラッキーキャット ウイスキーの定価｜ザ・ラッキーキャット全12本の希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>最新の第十二弾「Double Individuals Choco & Luna」は希望小売価格5,720円（税込）</strong>です（700ml・43%・約10,000本・2026年2月下旬発売）。</li>
              <li>本坊酒造の公式サイトに載っている12本の希望小売価格は、税込4,320円〜5,720円です。</li>
              <li>12本とも公式製品ページで「生産終了」と表示されています。</li>
              <li>価格は本坊酒造の公式製品ページの記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. ザ・ラッキーキャット 12本の価格</h2>
          <p>
            「ザ・ラッキーキャット（The Lucky Cat）」は、本坊酒造がマルスウイスキーのブレンド技術で造る数量限定のブレンデッドウイスキーのシリーズです。個性豊かな猫たちをモチーフにしています。本坊酒造の公式サイトのブランドページに掲載されている12本の価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>希望小売価格（税込）</th><th>発売</th></tr>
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
            ※価格・本数は本坊酒造の各製品ページのラインアップ表（希望小売価格・税込）の記載です。発売欄は、新商品のご案内がある第十〜十二弾は案内の発売期日、それ以外は製品ページの公開日（公式掲載）です。古い商品の税込額は現在の製品ページの表示で、発売当時の税率による表示とは異なる場合があります（{off.checked_at}確認）。
          </p>
          <p>
            第十〜十二弾の3本は、本坊酒造の新商品のご案内で参考小売価格5,200円（税抜）と案内されています。第八弾（May & Luna）以降は700ml・43%でそろっており、価格は5,280円から5,720円（税込）に上がっています。
          </p>
          <p>
            公式製品ページでは、12本とも「生産終了」と表示されています。製造所は、May と Ash が鹿児島工場、そのほかがマルス駒ヶ岳蒸溜所と記載されています。
          </p>

          <h2 id="line">2. シリーズの特徴と各ボトルの違い</h2>
          <p>
            製品ページには「k.Hombo」の署名で、モチーフになった猫たちとの暮らしを書いたコメントが載っており、ボトルごとに猫の性格を味わいで表したと説明されています。第十二弾 Choco & Luna は甘いフレーバーと野性味ある余韻、第十一弾 Solla は栗樽熟成原酒とスパニッシュオーク・シェリー樽熟成原酒、第十弾 May & Hana はペドロヒメネスシェリー樽とポートワイン樽の甘いフレーバーが特徴と紹介されています。
          </p>
          <p>
            第九弾 Hana & Choco はオロロソシェリー樽やワイン樽とスパニッシュオーク樽、第八弾 May & Luna は桜樽由来の香りと後から追いかけるピーティな味わいの組み合わせです。2匹を組み合わせた「Double Individuals」は第八弾から続いています。
          </p>
          <p>
            原材料はいずれもモルトとグレーンです。最近のボトルの原料原産地は「英国製造、米国製造、国内製造（グレーンウイスキー）」（Choco & Luna）のように表示されており、国内の蒸溜所の原酒だけで造られたシングルモルトとは性格が異なります。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「ラッキーキャット ウイスキー」「Lucky Cat ウイスキー」「ラッキーキャット マルス」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本以上のセット、他の銘柄との組み合わせ、空瓶は除き、タイトルの猫の名前でボトルを分けています（1匹の名前だけのボトルは、2匹の「Double Individuals」と区別しています）。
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
            件数が20件を超えたのはSolla（第十一弾）だけで、落札中央値は希望小売価格5,720円（税込）の前後でした。Choco & Luna・May & Hana・Hana & Choco・May & Luna も、落札の多くは5,000円台〜7,000円台で、希望小売価格から大きくは離れていません。
          </p>
          <p>
            一方、本数の少ない初期のボトルは高めです。Ash（出品名は「アッシュ'99」の表記が多い）は1万5,000円〜3万円、Sun Port & Madeira Cask Finish（1,200本）は3万円台後半〜4万円台、Mint や Hana も1万円を超える落札がありました。件数が少ないため、目安として見てください。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>本坊酒造「<a href={off.brand} className={linkCls} rel="noopener" target="_blank">ザ・ラッキーキャット ブランドページ</a>」と各製品ページ（<a href={off.p_cl} className={linkCls} rel="noopener" target="_blank">Choco & Luna</a>・<a href={off.p_so} className={linkCls} rel="noopener" target="_blank">Solla</a>・<a href={off.p_mh} className={linkCls} rel="noopener" target="_blank">May & Hana</a>・<a href={off.p_hc} className={linkCls} rel="noopener" target="_blank">Hana & Choco</a>・<a href={off.p_ml} className={linkCls} rel="noopener" target="_blank">May & Luna</a>・<a href={off.p_lu} className={linkCls} rel="noopener" target="_blank">Luna</a>・<a href={off.p_ch} className={linkCls} rel="noopener" target="_blank">Choco</a>・<a href={off.p_ha} className={linkCls} rel="noopener" target="_blank">Hana</a>・<a href={off.p_my} className={linkCls} rel="noopener" target="_blank">May</a>・<a href={off.p_mi} className={linkCls} rel="noopener" target="_blank">Mint</a>・<a href={off.p_as} className={linkCls} rel="noopener" target="_blank">Ash</a>・<a href={off.p_sp} className={linkCls} rel="noopener" target="_blank">Sun</a>）（{off.checked_at}確認）</li>
            <li>本坊酒造 新商品のご案内（<a href={off.n_cl} className={linkCls} rel="noopener" target="_blank">2026年2月18日 Choco & Luna</a>・<a href={off.n_so} className={linkCls} rel="noopener" target="_blank">2025年11月17日 Solla</a>・<a href={off.n_mh} className={linkCls} rel="noopener" target="_blank">2025年2月14日 May & Hana</a>）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/mars-the-ya-teika/" className={linkCls}>MARS The Y.A.（マルス ワイエー）の定価</Link></li>
              <li><Link href="/articles/iwai-tradition-wine-cask/" className={linkCls}>岩井トラディション ワインカスクフィニッシュの定価</Link></li>
              <li><Link href="/articles/komagatake-peated-sherry-teika/" className={linkCls}>駒ヶ岳 ピーテッド（Peated × Sherry）の定価</Link></li>
              <li><Link href="/articles/mars-twin-alps-teika/" className={linkCls}>マルスウイスキー ツインアルプスの定価</Link></li>
              <li><Link href="/articles/mars-komagatake-kaitori/" className={linkCls}>マルス駒ヶ岳の買取価格・相場</Link></li>
              <li><Link href="/articles/uma-musume-whisky-teika/" className={linkCls}>ウマ娘ウイスキーの定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
