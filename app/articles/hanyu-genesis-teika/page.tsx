import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-14 新規「羽生 ジェネシス」定価の受け皿（kw-expansion jpwhisky・深夜02時の回・手書き＝週次再生成の対象外）。
// 新生・羽生蒸溜所（東亜酒造・2021年再開）の製品。旧羽生（カードシリーズ等）は hanyu-card-* で扱う＝書き分け。
// 価格は東亜酒造のプレスリリースのみ（2026-12-14 確認）:
//   ・PR TIMES 2025/2/27（000000009.000068190）＝ウイスキー羽生GENESIS 700ml・51%・2021本（国内1010/海外1011）・希望小売 20,000円＋税・1人2本まで
//   ・PR TIMES 2026/3/26（000000011.000068190）＝TONE-トーン-羽生 ラルガメンテ シングルモルトダブルカスク 700ml・51%・1600本・18,000円＋税・4/1 予約開始
//   ・@Press 2025/7/31（444365）＝TONE-トーン-羽生 ワールドモルト 700ml・48%・9,900円（税込）・2025/8/1 発売・通年販売
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。落札タイトルの「2000-2021」「38年」は出品者の表記＝本文で解釈しない。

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
const fetchedAt = Y["genesis"]?.fetched_at ?? "2026-12-14";
const rawN = Y["genesis"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "genesis", name: "ウイスキー羽生GENESIS（ジェネシス）", spec: "700ml・51%", n: "2,021本（国内1,010本）", price: "20,000円（税込22,000円）", rel: "2025年3月", src: "pr_genesis" },
  { key: "larga", name: "TONE-トーン-羽生 ラルガメンテ シングルモルトダブルカスク シェリー＆バーボン", spec: "700ml・51%", n: "1,600本", price: "18,000円（税込19,800円）", rel: "2026年4月（予約）", src: "pr_larga" },
  { key: "tone", name: "TONE-トーン-羽生 ワールドモルト", spec: "700ml・48%", n: "通年販売", price: "9,000円（税込9,900円）", rel: "2025年8月1日", src: "at_tone" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "羽生 ジェネシスの定価｜新生・羽生蒸溜所の羽生GENESISは20,000円（税抜）・2,021本限定",
  description: "2021年に蒸溜を再開した東亜酒造・羽生蒸溜所のファーストリリース「羽生GENESIS」の価格を発売時のリリースでまとめました。700ml・51%で希望小売価格20,000円＋税、2,021本限定です。セカンドリリースやTONE 羽生の価格、ヤフオクの落札額も掲載しています。",
  alternates: { canonical: "/articles/hanyu-genesis-teika/" },
};

const faqs = [
  {
    q: "羽生 ジェネシスの定価はいくらですか？",
    a: "東亜酒造の発表では、ウイスキー羽生GENESIS（700ml・51%）の希望小売価格は20,000円＋税（税込22,000円）です。",
  },
  {
    q: "何本造られましたか？",
    a: "蒸溜再開の2021年にちなんだシリアルナンバー入りの2,021本限定で、日本国内1,010本・海外1,011本の半数ずつ販売されたと発表されています。",
  },
  {
    q: "旧羽生蒸溜所のウイスキーとは違いますか？",
    a: "羽生GENESISは、2021年に蒸溜を再開した新生・羽生蒸溜所で蒸溜・貯蔵した原酒による最初のシングルモルトです。2000年までに蒸溜された旧羽生の原酒を使ったカードシリーズなどとは別の商品です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、羽生GENESISが${range(Y["genesis"])}（${Y["genesis"]?.filtered_n ?? 0}件）でした。20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. 羽生GENESISと羽生蒸溜所の価格一覧" },
  { id: "line", label: "2. 羽生GENESISの特徴と旧羽生との違い" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function HanyuGenesisTeikaPage() {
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
            <li><span className="text-foreground">羽生 ジェネシスの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">羽生 ジェネシスの定価｜羽生GENESISと新生・羽生蒸溜所のウイスキーの価格</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>ウイスキー羽生GENESISの希望小売価格は20,000円＋税</strong>です（700ml・51%）。</li>
              <li>2021年の蒸溜再開にちなんだ<strong>2,021本の限定品</strong>で、国内向けは1,010本です。2025年2月27日に予約販売が始まりました。</li>
              <li>セカンドリリースのTONE-トーン-羽生 ラルガメンテは18,000円＋税（1,600本）、通年販売のTONE 羽生 ワールドモルトは9,900円（税込）です。</li>
              <li>価格は株式会社東亜酒造のプレスリリースの記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 羽生GENESISと羽生蒸溜所の価格一覧</h2>
          <p>
            「羽生GENESIS（ジェネシス）」は、埼玉県羽生市の株式会社東亜酒造が、2021年に約20年ぶりに蒸溜を再開した羽生蒸溜所のファーストリリースとして発売したシングルモルトウイスキーです。東亜酒造のプレスリリースで価格を確認できた新生・羽生蒸溜所の商品を並べました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>希望小売価格（税抜）</th><th>発売</th></tr>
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
            ※希望小売価格・本数は株式会社東亜酒造のプレスリリース（羽生GENESIS 2025年2月27日・ラルガメンテ 2026年3月26日・TONE 羽生 2025年7月31日）の記載です。TONE 羽生は税込9,900円の発表のため、税抜は10%で割り戻した参考値です（{off.checked_at}確認）。
          </p>
          <p>
            羽生GENESISとラルガメンテは、いずれも東亜酒造の自社通販サイト「とうあの蔵」で予約販売され、1人2本までの購入制限が付いていました。TONE 羽生 ワールドモルトは、羽生蒸溜所の売店・とうあの蔵・楽天市場店・全国の量販店で通年販売される商品として発表されています。
          </p>
          <p>
            カードシリーズなど、2000年までの旧羽生蒸溜所で蒸溜された原酒のボトルは、流通量も価格帯もまったく異なります。旧羽生のボトルは<Link href="/articles/hanyu-card-kaitori/" className={linkCls}>羽生 カードシリーズの買取相場</Link>で扱っています。
          </p>

          <h2 id="line">2. 羽生GENESISの特徴と旧羽生との違い</h2>
          <p>
            リリースによると、東亜酒造は1946年にウイスキーの製造免許を取得し、1980年にポットスチルを導入して約20年間自社蒸溜を行いましたが、2000年に蒸溜所としての機能を停止しました。2021年2月、以前のポットスチルの図面をもとに同じ製作会社に依頼するなどして蒸溜を再開しています。
          </p>
          <p>
            羽生GENESISは、ノンピートとピーテッドの原酒をブレンドし、ファーストフィルのバーボン樽で熟成させたシングルモルトです。原材料表示は「モルト（国内製造）」で、シリアルナンバー入りのボトルが国内1,010本・海外1,011本に分けて販売されました。
          </p>
          <p>
            セカンドリリースのラルガメンテは、シェリー樽熟成のノンピート原酒を主体に、ファーストフィルのバーボン樽熟成のノンピート原酒を合わせたダブルカスクです。TONE 羽生 ワールドモルトは、羽生蒸溜所のシングルモルトをキーモルトに、複数のスコットランド産モルトをヴァッティングした商品で、羽生蒸溜所の原酒だけのシングルモルトではありません。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「羽生 GENESIS」「羽生 ジェネシス」「TONE 羽生」「羽生 ラルガメンテ」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本以上のセットや、TONE 羽生とは別の商品（歌舞伎ほか）は除いています。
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
            羽生GENESISは、税込の希望小売価格22,000円を上回る落札が中心で、範囲は2万円台から4万円台まで開いています。国内向けは1,010本と少なく、取得した期間（2026年6月〜11月）の落札はすべて税込の希望小売価格を上回っていました。件数が20件未満のため、中央値は出していません。
          </p>
          <p>
            ラルガメンテは2件、TONE 羽生 ワールドモルトは3件で、TONE 羽生は税込9,900円を下回る落札でした。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>株式会社東亜酒造「<a href={off.pr_genesis} className={linkCls} rel="noopener" target="_blank">清酒づくり400年の埼玉県羽生市 東亜酒造が羽生蒸溜所ファーストリリースの予約販売開始</a>」（PR TIMES・2025年2月27日）</li>
            <li>株式会社東亜酒造「<a href={off.pr_larga} className={linkCls} rel="noopener" target="_blank">2021年復活の埼玉県羽生市 羽生蒸溜所セカンドリリースシングルモルトウイスキーの予約販売を4月1日開始</a>」（PR TIMES・2026年3月26日）</li>
            <li>株式会社東亜酒造「<a href={off.at_tone} className={linkCls} rel="noopener" target="_blank">東亜酒造から新商品「TONE -トーン- 羽生」を8月1日に発売</a>」（@Press・2025年7月31日）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/hanyu-card-kaitori/" className={linkCls}>羽生 カードシリーズの買取相場</Link></li>
              <li><Link href="/articles/yabu-whisky-teika/" className={linkCls}>養父 ウイスキーの定価</Link></li>
              <li><Link href="/articles/komaki-whisky-teika/" className={linkCls}>小牧 ウイスキーの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
