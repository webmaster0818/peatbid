import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-13 新規「琉歌 ウイスキー」定価の受け皿（kw-expansion jpwhisky・深夜04時の回・手書き＝週次再生成の対象外）。
// shindo-whisky-teika・tsunuki-whisky-teika と同じブランド別定価一覧の型。
// 価格は新里酒造の一次情報のみ（2026-12-13 確認）:
//   ・PR TIMES 2026/11/5（000000001.000192821）＝琉歌 SINGLE MALT JAPANESE WHISKY 2026 ENDLESS SUMMER 700ml・58%・希望小売価格 15,000円（税抜）・2026/11/6 数量限定発売・DISTILLED 2023.08 BOTTLED 2026.10
//   ・公式通販 shinzato-shuzo.com（ウイスキー カテゴリ）＝ENDLESS SUMMER 15,000円（税込16,500円）／NEW BORN 2026 10,000円（税込11,000円・売り切れ表示）／琉歌 NEW POT 200ml 65% 2,600円（税込2,860円）
//   ・公式特設ページ /ryuka/newborn2026 ＝NEW BORN 2026 700ml 58% ¥10,000（税抜）・DISTILLED 2024.11 BOTTLED 2026.05／公式お知らせ 6686＝2026/6/1 発売
//   ・琉歌×長濱 INAZUMA SECOND BATCH は長濱蒸溜所の商品一覧（15,000円税抜・沖縄限定）＝nagahama-inazuma で扱う
//   PR の州崎蒸溜所の番地（12-7）と公式サイトの州崎工場（12-17）が食い違う＝番地は書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。ゴーストシリーズ・フェス限定・周年記念・他社との共同品は除外。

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
const fetchedAt = Y["endless"]?.fetched_at ?? "2026-12-13";
const rawN = Y["endless"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "endless", name: "琉歌 SINGLE MALT JAPANESE WHISKY 2026 ENDLESS SUMMER", spec: "700ml・58%", n: "—", price: "15,000円（税込16,500円）", rel: "2026年11月6日", src: "pr_endless" },
  { key: "nb2026", name: "琉歌 NEW BORN 2026 SINGLE MALT WHISKY", spec: "700ml・58%", n: "—", price: "10,000円（税込11,000円）", rel: "2026年6月1日", src: "nb2026" },
  { key: null, name: "琉歌 NEW POT（ニューポット）", spec: "200ml・65%", n: "—", price: "2,600円（税込2,860円）", rel: "—", src: "shop_cat" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "琉歌 ウイスキーの定価｜ENDLESS SUMMER 15,000円・NEW BORN 2026 10,000円（税抜）と新里酒造の琉歌シリーズ",
  description: "沖縄最古の酒蔵・新里酒造（州崎蒸溜所）のシングルモルト「琉歌」の価格を、発売時のプレスリリースと公式通販でまとめました。2026 ENDLESS SUMMERは希望小売価格15,000円（税抜）、NEW BORN 2026は10,000円（税抜）。ヤフオクの落札額も掲載しています。",
  alternates: { canonical: "/articles/ryuka-whisky-teika/" },
};

const faqs = [
  {
    q: "琉歌 ウイスキーの定価はいくらですか？",
    a: "新里酒造の発表では、琉歌 SINGLE MALT JAPANESE WHISKY 2026 ENDLESS SUMMER（700ml・58%）の希望小売価格は15,000円（税抜）、公式通販の税込価格は16,500円です。熟成3年未満の琉歌 NEW BORN 2026（700ml・58%）は10,000円（税抜）、税込11,000円です。",
  },
  {
    q: "琉歌はどこで造られていますか？",
    a: "沖縄県の新里酒造が、うるま市州崎の州崎蒸溜所で蒸留・熟成しています。原料の麦芽はイギリス産です。",
  },
  {
    q: "NEW BORNとENDLESS SUMMERは何が違いますか？",
    a: "ENDLESS SUMMERは3年2か月熟成した「シングルモルト ジャパニーズウイスキー」、NEW BORN 2026は2024年11月蒸留・2026年5月瓶詰めの熟成3年未満のシングルモルトです。度数はどちらも58%です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、ENDLESS SUMMERが${range(Y["endless"])}、NEW BORN 2026が${range(Y["nb2026"])}でした。いずれも20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. 琉歌 ウイスキーの価格一覧" },
  { id: "line", label: "2. 新里酒造 州崎蒸溜所と琉歌シリーズの特徴" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function RyukaWhiskyTeikaPage() {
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
            <li><span className="text-foreground">琉歌 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">琉歌 ウイスキーの定価｜新里酒造のシングルモルト「琉歌」の価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>3年熟成の<strong>琉歌 2026 ENDLESS SUMMERは15,000円（税抜）</strong>です（700ml・58%・2026年11月6日発売）。</li>
              <li>熟成3年未満の<strong>琉歌 NEW BORN 2026は10,000円（税抜）</strong>です（700ml・58%・2026年6月1日発売）。公式通販では売り切れと表示されています。</li>
              <li>造り手は沖縄県の新里酒造で、蒸留から熟成までを沖縄で行っています。</li>
              <li>価格は新里酒造のプレスリリース・公式サイト・公式通販の記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 琉歌 ウイスキーの価格一覧</h2>
          <p>
            「琉歌（りゅうか）」は、沖縄県の新里酒造が州崎蒸溜所（うるま市）で造るシングルモルトウイスキーのシリーズです。新里酒造の公式通販の「ウイスキー」カテゴリと発売時の発表に価格が載っている琉歌の商品を、新しい順に並べました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>価格（税抜）</th><th>発売</th></tr>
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
            ※ENDLESS SUMMERは新里酒造のプレスリリース（2026年11月5日）の「希望小売価格 15,000円（税抜）」、NEW BORN 2026は公式特設ページの「¥10,000（税抜）」、税込の金額とNEW POTの価格は公式通販の表示です（{off.checked_at}確認）。本数は公表されていないため「—」にしています。
          </p>
          <p>
            NEW POTは、蒸留したての無色の原酒を200mlの瓶に詰めた商品で、公式通販ではミズナラ・ヤマザクラ・アメリカンオークの樽フレーバースティック付きのセット（各3,400円、税込3,740円）も販売されています。自宅で熟成の変化を楽しむための商品のため、熟成したウイスキーとは性格が異なります。
          </p>
          <p>
            同じ新里酒造の「新里WHISKY」（43度・700ml 3,171円／200ml 1,750円、いずれも税抜）は、スコットランドのブレンデッドウイスキーに泡盛十三年古酒を配合したスピリッツをブレンドした別の商品で、琉歌シリーズには含まれません。長濱蒸溜所と組んだ「琉歌×長濱 INAZUMA SECOND BATCH」（15,000円・税抜・沖縄限定）は、<Link href="/articles/nagahama-inazuma/" className={linkCls}>長濱 INAZUMAの定価</Link>で扱っています。
          </p>

          <h2 id="line">2. 新里酒造 州崎蒸溜所と琉歌シリーズの特徴</h2>
          <p>
            新里酒造は、弘化3年（1846年）創業と紹介される沖縄県最古の酒蔵で、2026年に創業180年を迎えました。本業は泡盛で、2020年にウイスキー事業を立ち上げ、2023年にはイタリアのFRILLI社で特注した銅製ポットスチルで蒸留を始めています。最初のシングルモルト「琉歌」は2023年に発売されました。
          </p>
          <p>
            発表によると、沖縄の年平均気温は22℃、平均湿度は77%で、エンジェルズシェア（熟成中の目減り）は年間約10%と高い一方、樽の成分の抽出が早く、短い熟成でも樽の風味が強く出るとされています。ENDLESS SUMMERは2023年8月蒸留・2026年10月瓶詰め（3年2か月）で、リフィルのオロロソシェリー樽とリフィルのスパニッシュオーク樽の2種類だけを使い、ノンピート麦芽（イギリス産）で仕込まれています。発表では、3年熟成の琉歌は今回で4回目のリリースとされています。
          </p>
          <p>
            NEW BORN 2026は2024年11月蒸留・2026年5月瓶詰めで、1stフィルのオロロソシェリー樽・バーボン樽とスパニッシュヴァージンオーク樽の原酒を使っています。公式通販の説明では、それまでのステンレス製ポットスチルではなく、銅製ポットスチルで自社蒸留したウイスキーの第1弾とされています。度数はどちらも58%です。
          </p>
          <p>
            商品名の「琉歌」は、三線の伴奏で歌われる沖縄の伝統的な歌謡に由来すると新里酒造は説明しています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「琉歌 ウイスキー」「琉歌 シングルモルト」「琉歌 NEWBORN」「琉歌 ENDLESS」「新里酒造 琉歌」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本以上のセット、ゴーストシリーズなど他社が企画したボトル、ウイスキーフェスティバル限定品、周年記念ボトル、他の蒸溜所との共同品は除いています。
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
            ENDLESS SUMMERは発売から間もなく、確認できた落札は3件で、いずれも税込の価格（16,500円）を下回る15,000〜15,500円でした。NEW BORN 2026も3件で、10,000円以下の落札が中心です。どちらも件数が少ないため、中央値は出していません。
          </p>
          <p>
            このほか、2024年・2025年の3年熟成品や「EARLY SUMMER 2026」、NEW BORN 2023などの過去の琉歌も多数出品されていますが、新里酒造の公式サイト・公式通販で価格を確認できないため、この表には入れていません。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>新里酒造「<a href={off.pr_endless} className={linkCls} rel="noopener" target="_blank">琉歌JAPANESE2026 ENDLESS SUMMER 11月6日より数量限定発売</a>」（PR TIMES・2026年11月5日）</li>
            <li>新里酒造「<a href={off.nb2026} className={linkCls} rel="noopener" target="_blank">琉歌NEW BORN 2026 特設ページ</a>」・「<a href={off.news_nb2026} className={linkCls} rel="noopener" target="_blank">琉歌 NEW BORN 2026 発売決定</a>」（{off.checked_at}確認）</li>
            <li>新里酒造 公式オンラインショップ「<a href={off.shop_cat} className={linkCls} rel="noopener" target="_blank">ウイスキー</a>」・「<a href={off.whisky} className={linkCls} rel="noopener" target="_blank">新里WHISKY</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/nagahama-inazuma/" className={linkCls}>長濱 INAZUMA（琉歌×長濱を含む）の定価</Link></li>
              <li><Link href="/articles/tsunuki-whisky-teika/" className={linkCls}>津貫 ウイスキーの定価</Link></li>
              <li><Link href="/articles/kirishima-whisky-teika/" className={linkCls}>霧島 ウイスキー（霧島横川蒸留所）の定価</Link></li>
              <li><Link href="/articles/shindo-whisky-teika/" className={linkCls}>SHINDO ウイスキーの定価</Link></li>
              <li><Link href="/articles/masahiro-whisky-teika/" className={linkCls}>まさひろ ウイスキー（昌廣）の定価</Link></li>
              <li><Link href="/articles/okinawa-island-blue-teika/" className={linkCls}>沖縄 ISLAND BLUE（久米仙酒造）の価格</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
