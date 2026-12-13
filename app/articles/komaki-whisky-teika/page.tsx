import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-13 新規「小牧 ウイスキー」定価の受け皿（kw-expansion jpwhisky・20時の回・手書き＝週次再生成の対象外）。
// shindo-whisky-teika・ryuka-whisky-teika と同じブランド別定価一覧の型。
// 価格は製造元・小牧醸造の公式サイト komakiwhisky.com のみ（2026-12-13 確認）:
//   ・お知らせ 2026/10/27「抽選及び予約販売のご案内」＝酒呑 販売価格 9,900円（税込）送料無料・予約 10/28〜11/5／産霊 販売価格 99,000円（税込）送料無料・抽選 10/28〜11/5
//   ・お知らせ 2026/11/24「産霊 第２弾抽選販売」＝99,000円（税込）・受付 11/25〜12/5・当選発表 12/7
//   ・商品ページ＝酒呑 Syuten / Signature First Edition 700ml 46%・産霊 Musubi / Prestige First Edition 700ml 48%（屋久杉樽）・いずれも 2026/11/6 発売
//   ・ニューポット2024（Peated 50ppm／Non-Peated）300ml 60%＝価格記載なし・sold out ＝表の価格は「—」
//   公式EC（komaki.official.ec）は 12/13 に 429 ＝取得していない（回避しない）。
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
const off = data.official as Record<string, string>;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const ok = (a: Agg | undefined): boolean => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const fetchedAt = Y["syuten"]?.fetched_at ?? "2026-12-13";
const rawN = Y["syuten"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; price: string; sale: string; src: string }[] = [
  { key: "syuten", name: "小牧ウイスキー 酒呑（Syuten）Signature First Edition", spec: "700ml・46%", price: "9,900円", sale: "2026年11月6日発売（先行予約）", src: "syuten" },
  { key: "musubi", name: "小牧ウイスキー 産霊（Musubi）Prestige First Edition", spec: "700ml・48%", price: "99,000円", sale: "2026年11月6日発売（抽選）", src: "musubi" },
  { key: null, name: "ニューポット2024 Peated Malt（フェノール値50ppm）／Non-Peated Malt", spec: "300ml・60%", price: "—", sale: "販売終了（sold out）", src: "products" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "小牧 ウイスキーの定価｜酒呑 9,900円・産霊（屋久杉樽）99,000円（税込）と小牧蒸溜所のファーストエディション",
  description: "鹿児島県さつま町の小牧醸造（小牧蒸溜所）が2026年11月6日に発売した初のウイスキー「酒呑」「産霊」の価格を、公式サイトのお知らせと商品ページでまとめました。酒呑は9,900円（税込）、屋久杉樽の産霊は99,000円（税込）の抽選販売です。",
  alternates: { canonical: "/articles/komaki-whisky-teika/" },
};

const faqs = [
  {
    q: "小牧 ウイスキーの定価はいくらですか？",
    a: "小牧醸造の公式サイトの案内では、酒呑（Syuten）Signature First Edition（700ml・46%）が9,900円（税込）、産霊（Musubi）Prestige First Edition（700ml・48%）が99,000円（税込）です。いずれも送料無料と記載されています。",
  },
  {
    q: "酒呑と産霊は何が違いますか？",
    a: "酒呑はバーボン樽を中心とした複数の樽で熟成した原酒を使った「ファースト・エディション」です。産霊は、樹齢1000年以上の屋久杉で作った樽で熟成した原酒と別の樽の原酒を合わせたシングルモルトで、公式サイトでは「世界初となる屋久杉樽によるウイスキーの熟成」と紹介されています。",
  },
  {
    q: "産霊はどうすれば買えますか？",
    a: "小牧醸造の公式ECサイトで抽選販売が行われています。第1弾は2026年10月28日〜11月5日、第2弾は11月25日〜12月5日に受付があり、応募は1人1本までです。今後の販売予定は公式サイトのお知らせで確認してください。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、酒呑が${range(Y["syuten"])}（${Y["syuten"]?.filtered_n ?? 0}件）でした。産霊の落札は確認できませんでした。いずれも20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. 小牧 ウイスキーの価格一覧" },
  { id: "line", label: "2. 小牧醸造 小牧蒸溜所と酒呑・産霊の特徴" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function KomakiWhiskyTeikaPage() {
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
            <li><span className="text-foreground">小牧 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">小牧 ウイスキーの定価｜小牧蒸溜所の「酒呑」「産霊」の価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>酒呑（Syuten）は9,900円（税込）</strong>です（700ml・46%・2026年11月6日発売）。</li>
              <li>屋久杉樽で熟成した<strong>産霊（Musubi）は99,000円（税込）</strong>で、抽選販売です（700ml・48%）。</li>
              <li>造り手は鹿児島県さつま町の小牧醸造（1909年創業の焼酎蔵）で、2023年からウイスキー造りを始めています。</li>
              <li>価格は小牧醸造の公式サイトのお知らせと商品ページの記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 小牧 ウイスキーの価格一覧</h2>
          <p>
            「小牧ウイスキー」は、鹿児島県薩摩郡さつま町の小牧醸造が、小牧蒸溜所で造るジャパニーズウイスキーです。2026年11月6日に、最初の製品となる「酒呑」と「産霊」の2本が発売されました。公式サイトの商品一覧に掲載されている商品を並べました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>価格（税込）</th><th>販売</th></tr>
              </thead>
              <tbody>
                {LINEUP.map((r) => (
                  <tr key={r.name}>
                    <td><a href={off[r.src]} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{r.spec}</td>
                    <td>{r.price}</td>
                    <td>{r.sale}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※酒呑・産霊の価格は公式サイトのお知らせ「小牧ウイスキー抽選及び予約販売のご案内」（2026年10月27日）の「販売価格」、容量・度数・発売日は各商品ページの記載です（{off.checked_at}確認）。ニューポットは商品ページに価格の記載がないため「—」にしています。本数は公表されていません。
          </p>
          <p>
            発売にあたっては、酒呑が公式オンラインショップでの先行予約（2026年10月28日〜11月5日）、産霊が抽選販売（同じ期間・1人1本まで）で販売されました。産霊は11月25日〜12月5日に第2弾の抽選も行われ、12月7日に当選発表と案内されています。価格はいずれも送料無料の金額です。
          </p>
          <p>
            ファーストエディションに先立って販売された「ニューポット2024」は、熟成前の原酒を300mlの瓶に詰めた商品で、ピーテッド（フェノール値50ppm）とノンピートの2種類があります。公式サイトではいずれも販売終了と表示されています。
          </p>

          <h2 id="line">2. 小牧醸造 小牧蒸溜所と酒呑・産霊の特徴</h2>
          <p>
            小牧醸造は、1909年に焼酎造りを始めた鹿児島の蔵元で、さつま芋と米、川内川の伏流水を原料に「伊勢吉どん」「小牧」「紅小牧」などの焼酎を造ってきました。ウイスキー造りは2023年からで、熟成には国の登録有形文化財に登録された石蔵熟成庫を使っています。公式サイトでは、盆地で寒暖差が大きいさつま町の気候から、熟成のスピードが早まるとしています。
          </p>
          <p>
            酒呑（Syuten）は、バーボン樽を中心とした複数の樽の原酒を使ったシングルモルトで、公式の香味の説明はバニラ・蜂蜜・熟した果実です。産霊（Musubi）は、樹齢1000年以上の屋久杉で作った樽で熟成した原酒と、別の樽で熟成した原酒を合わせたシングルモルトです。公式サイトは、若い杉材では苦味やえぐみが出やすい一方、長い年月を経た屋久杉は複雑な香りを持つと説明しています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「小牧 ウイスキー」「小牧 酒呑」「小牧 産霊」「小牧醸造 ウイスキー」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本以上のセットや空き瓶は除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>定価（税込）</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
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
                      <td>{a.filtered_n > 0 ? `${fmtDate(a.end_date_from)}〜${fmtDate(a.end_date_to)}` : "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取店の提示額ではありません。件数が20件未満の区分は中央値を出していません。範囲は極端な値（四分位範囲の外側）を除いた値です。
          </p>
          <p>
            酒呑の落札は、2026年12月12日に終了した「1円スタート」の出品6件で、極端な値を除いた4件は6,325〜6,348円でした。税込の価格（9,900円）を下回っていますが、同じ日に終了した同じ形式の出品だけのため、相場の目安としては参考程度です。産霊の落札は確認できませんでした。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>小牧醸造「<a href={off.news_yoyaku} className={linkCls} rel="noopener" target="_blank">小牧ウイスキー抽選及び予約販売のご案内</a>」（2026年10月27日）・「<a href={off.news_musubi2} className={linkCls} rel="noopener" target="_blank">小牧ウイスキー「産霊（むすび）」第２弾抽選販売について</a>」（2026年11月24日）・「<a href={off.news_launch} className={linkCls} rel="noopener" target="_blank">小牧ウイスキーFirst Edition 2026年11月6日 発売開始</a>」（2026年10月15日）</li>
            <li>小牧醸造 小牧ウイスキー公式サイト「<a href={off.products} className={linkCls} rel="noopener" target="_blank">Products</a>」・「<a href={off.syuten} className={linkCls} rel="noopener" target="_blank">酒呑 Syuten</a>」・「<a href={off.musubi} className={linkCls} rel="noopener" target="_blank">産霊 Musubi</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/tsunuki-whisky-teika/" className={linkCls}>津貫 ウイスキー（本坊酒造・鹿児島）の定価</Link></li>
              <li><Link href="/articles/kanosuke-kaitori/" className={linkCls}>シングルモルト嘉之助の買取相場</Link></li>
              <li><Link href="/articles/yabu-whisky-teika/" className={linkCls}>養父 ウイスキーの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
