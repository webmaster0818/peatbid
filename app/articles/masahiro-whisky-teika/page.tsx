import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-15 新規「まさひろ ウイスキー」定価の受け皿（kw-expansion jwic・深夜02時の回・手書き＝週次再生成の対象外）。
// ryuka-whisky-teika・yabu-whisky-teika と同じブランド別定価一覧の型。
// 価格はまさひろ酒造の公式オンラインショップ shop.masahiro.co.jp のみ（2026-12-15 確認）:
//   view/item/000000000278＝昌廣シングルモルトウイスキー 2026 Limited Edition 700ml・43%・希望小売価格 5,940円（税込）/5,400円（税別）・限定5,000本・
//   オーストラリア産モルト・オロロソシェリー樽・ジャパニーズウイスキー規格準拠（発売日の記載なし）。
//   view/item/000000000214＝昌廣ブレンデッドウイスキー 700ml・47%・2,970円（税込）＝公式通販の販売価格（希望小売価格の表記なし）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。200ml ニューボーン・セットは除外。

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
const fetchedAt = Y["sm"]?.fetched_at ?? "2026-12-15";
const rawN = Y["sm"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "sm", name: "昌廣シングルモルトウイスキー 2026 Limited Edition", spec: "700ml・43%", n: "5,000本", price: "5,940円（税抜5,400円）", rel: "2026年（限定品）", src: "sm" },
  { key: "bl", name: "昌廣ブレンデッドウイスキー", spec: "700ml・47%", n: "—", price: "2,970円（公式通販の販売価格）", rel: "—", src: "bl" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "まさひろ ウイスキーの定価｜昌廣シングルモルト 2026 Limited Editionは5,940円（税込）",
  description: "沖縄県糸満市のまさひろ酒造が造るウイスキーの価格を、公式オンラインショップでまとめました。初のシングルモルト「昌廣 2026 Limited Edition」は希望小売価格5,940円（税込・700ml・限定5,000本）です。",
  alternates: { canonical: "/articles/masahiro-whisky-teika/" },
};

const faqs = [
  {
    q: "まさひろ ウイスキーの定価はいくらですか？",
    a: "まさひろ酒造の公式オンラインショップでは、昌廣シングルモルトウイスキー 2026 Limited Edition（700ml・43%）の希望小売価格は5,940円（税込）、税別5,400円です。昌廣ブレンデッドウイスキー（700ml・47%）は2,970円（税込）で販売されています。",
  },
  {
    q: "昌廣シングルモルトは何本限定ですか？",
    a: "公式オンラインショップの商品ページでは、限定5,000本と案内されています。なくなり次第終了とされています。",
  },
  {
    q: "ジャパニーズウイスキーですか？",
    a: "シングルモルトは、日本洋酒酒造組合のジャパニーズウイスキーの規格に準拠していると説明されています。原料のモルトはオーストラリア産です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、シングルモルトが${range(Y["sm"])}（${Y["sm"]?.filtered_n ?? 0}件）、ブレンデッドが${range(Y["bl"])}（${Y["bl"]?.filtered_n ?? 0}件）でした。いずれも20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. まさひろ酒造のウイスキーの価格" },
  { id: "line", label: "2. シングルモルトとブレンデッドの違い" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function MasahiroWhiskyTeikaPage() {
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
            <li><span className="text-foreground">まさひろ ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">まさひろ ウイスキーの定価｜昌廣シングルモルト・ブレンデッドの価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>昌廣シングルモルトウイスキー 2026 Limited Editionは希望小売価格5,940円（税込）</strong>です（700ml・43%・限定5,000本）。</li>
              <li>昌廣ブレンデッドウイスキー（700ml・47%）は、公式オンラインショップで2,970円（税込）で販売されています。</li>
              <li>シングルモルトは、まさひろ酒造で初めてのシングルモルトウイスキーと説明されています。</li>
              <li>価格はまさひろ酒造の公式オンラインショップの記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. まさひろ酒造のウイスキーの価格</h2>
          <p>
            「まさひろ ウイスキー」で探されているのは、沖縄県糸満市の泡盛蔵元、まさひろ酒造が造るウイスキー「昌廣（まさひろ）」です。同社は明治16年（1883年）創業の蔵元で、泡盛「島唄」などで知られています。公式オンラインショップに掲載されているウイスキーの価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>価格（税込）</th><th>発売</th></tr>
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
            ※シングルモルトの価格は公式オンラインショップの商品ページに「希望小売価格」「参考小売価格」として記載された値です。ブレンデッドは希望小売価格の表記がないため、公式オンラインショップの販売価格を載せています（{off.checked_at}確認）。
          </p>
          <p>
            シングルモルトの商品ページには、限定5,000本で、なくなり次第終了と記載されています。公式オンラインショップでは1本のほか、2本セット（送料無料）も扱われています。発売日は商品ページに記載がないため、表では「2026年（限定品）」としています。
          </p>
          <p>
            2本の価格差は2,970円です。ブレンデッドは限定品ではなく、公式オンラインショップの「ウイスキー」の区分で通常の商品として販売されています。ヤフオクには200mlのニューボーン（2023年）の出品も見られますが、価格の一次情報を確認できなかったため、表には入れていません。
          </p>

          <h2 id="line">2. シングルモルトとブレンデッドの違い</h2>
          <p>
            シングルモルトの原材料はオーストラリア産のモルトです。亜熱帯の沖縄の気候のなかでオロロソシェリー樽で熟成させ、日本洋酒酒造組合の「ジャパニーズウイスキー」の規格に準拠していると説明されています。香りはレーズンやドライいちじく、カカオ、味わいは熟した果実やダークチョコレートと紹介されています。
          </p>
          <p>
            ブレンデッドは、アメリカンホワイトオーク樽で熟成させたライスウイスキー（米と発芽玄米を原料にした自社製造のグレーン）と、シェリー樽で熟成させたオーストラリア産麦芽の自社製造モルト原酒を合わせたものです。度数はシングルモルトより高い47%です。
          </p>
          <p>
            沖縄県内では、うるま市の新里酒造（琉歌）など、泡盛の蔵元がウイスキー造りを始める例が続いています。泡盛造りで使ってきた設備や熟成の知見を生かしている点が共通しています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「昌廣 ウイスキー」「まさひろ ウイスキー」「昌廣 シングルモルト」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本以上のセット、グラス付き、200mlのニューボーンは除き、700mlのシングルモルトとブレンデッドだけを数えています。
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
            取得時点で、シングルモルト（700ml）の落札は3件、ブレンデッドは1件でした。シングルモルトは希望小売価格と同じ額から下回る額まで幅があります。件数が少ないため、相場とはいえず、参考として見てください。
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
            <li>まさひろ酒造 公式オンラインショップ「<a href={off.sm} className={linkCls} rel="noopener" target="_blank">シングルモルトウイスキー 43度 700ml</a>」（{off.checked_at}確認）</li>
            <li>まさひろ酒造 公式オンラインショップ「<a href={off.bl} className={linkCls} rel="noopener" target="_blank">昌廣ブレンデッドウイスキー 47度 700ml</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ryuka-whisky-teika/" className={linkCls}>琉歌 ウイスキー（新里酒造）の定価</Link></li>
              <li><Link href="/articles/hakkaisan-whisky-teika/" className={linkCls}>八海山 ウイスキーの定価</Link></li>
              <li><Link href="/articles/yabu-whisky-teika/" className={linkCls}>養父 ウイスキーの定価</Link></li>
              <li><Link href="/articles/nozawa-onsen-whisky-teika/" className={linkCls}>野沢温泉 ウイスキーの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
