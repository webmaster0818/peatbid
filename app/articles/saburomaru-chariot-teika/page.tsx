import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-14 新規「三郎丸 チャリオット」定価の受け皿（kw-expansion jpwhisky・深夜04時の回・手書き＝週次再生成の対象外）。
// saburomaru-emperor-teika・saburomaru-ryuko-teika と同じ定価型。
// 価格は若鶴酒造 三郎丸蒸留所の公式ニュース（2025/11/06「三郎丸Ⅶ 11月20日発売」）のみ（2026-12-14 確認）:
//   通常版 700ml・48%・希望小売 18,000円（税込19,800円）／カスクストレングス 700ml・59%・26,400円（税込29,040円）。2021年蒸留・ヘビリーハイランドピーテッド80PPM・ZEMON。
//   2025/11/20 発売・「私と、ALC.」会員限定抽選（11/20 12:00〜11/26 23:59）。本数は公式に記載なし＝書かない。
//   PR TIMES 000000183.000031708（三郎丸Ⅷ）で「前作 三郎丸Ⅶ THE CHARIOT（2025年11月発売）」。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。一口樽オーナー向け（2021-2026 60%）・高島屋限定セットは除外。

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
const fetchedAt = Y["std"]?.fetched_at ?? "2026-12-14";
const rawN = Y["std"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "std", name: "三郎丸Ⅶ THE CHARIOT（通常版）", spec: "700ml・48%", n: "—", price: "18,000円（税込19,800円）", rel: "2025年11月20日", src: "news" },
  { key: "cs", name: "三郎丸Ⅶ THE CHARIOT カスクストレングス", spec: "700ml・59%", n: "—", price: "26,400円（税込29,040円）", rel: "2025年11月20日", src: "news" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "三郎丸 チャリオットの定価｜三郎丸Ⅶ THE CHARIOTは18,000円・カスクストレングス26,400円（税抜）",
  description: "若鶴酒造・三郎丸蒸留所のシングルモルト「三郎丸Ⅶ THE CHARIOT（ザ チャリオット）」の価格を蒸留所の発表でまとめました。通常版は希望小売価格18,000円（税込19,800円）、カスクストレングスは26,400円（税込29,040円）です。ヤフオクの落札額も掲載しています。",
  alternates: { canonical: "/articles/saburomaru-chariot-teika/" },
};

const faqs = [
  {
    q: "三郎丸 チャリオットの定価はいくらですか？",
    a: "三郎丸蒸留所の発表では、三郎丸Ⅶ THE CHARIOT（通常版・700ml・48%）の希望小売価格は18,000円（税込19,800円）、カスクストレングス（700ml・59%）は26,400円（税込29,040円）です。",
  },
  {
    q: "いつ発売されましたか？",
    a: "2025年11月20日に発売されました。若鶴酒造のオンラインショップ「私と、ALC.」では、通常版とカスクストレングスのセットが会員限定で抽選販売されました。",
  },
  {
    q: "どんな味のウイスキーですか？",
    a: "フェノール値80PPMのハイランド産スーパーヘビリーピーテッド麦芽を2021年に仕込んだシングルモルトです。三郎丸蒸留所は、乾いた大地を思わせる強い煙と力強い余韻を特長に挙げています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、通常版が${range(Y["std"])}（${Y["std"]?.filtered_n ?? 0}件）、カスクストレングスが${range(Y["cs"])}（${Y["cs"]?.filtered_n ?? 0}件）でした。いずれも20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. 三郎丸Ⅶ THE CHARIOTの価格" },
  { id: "line", label: "2. THE CHARIOTの特徴と三郎丸シリーズでの位置" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function SaburomaruChariotTeikaPage() {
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
            <li><span className="text-foreground">三郎丸 チャリオットの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">三郎丸 チャリオットの定価｜三郎丸Ⅶ THE CHARIOTの希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>三郎丸Ⅶ THE CHARIOT（通常版）は希望小売価格18,000円（税込19,800円）</strong>です（700ml・48%）。</li>
              <li><strong>カスクストレングスは26,400円（税込29,040円）</strong>です（700ml・59%）。</li>
              <li>三郎丸史上最も高いフェノール値80PPMのハイランドピート麦芽を2021年に仕込んだ原酒で、2025年11月20日に発売されました。</li>
              <li>価格は三郎丸蒸留所が発売前に公式サイトで発表した内容です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 三郎丸Ⅶ THE CHARIOTの価格</h2>
          <p>
            「三郎丸 チャリオット」は、富山県砺波市の若鶴酒造 三郎丸蒸留所が「三郎丸シリーズ」の8作目として出したシングルモルト「三郎丸Ⅶ（セブンス）THE CHARIOT（戦車）」です。蒸留所の発表に載っている2種類の価格は次のとおりです。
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
            ※価格・発売日は三郎丸蒸留所の公式ニュース（2025年11月6日）の記載です。本数は発表に書かれていないため「—」にしています（{off.checked_at}確認）。
          </p>
          <p>
            発表では、若鶴酒造のオンラインショップ「私と、ALC.」で、通常版とカスクストレングスを1本ずつ組み合わせたセットの会員限定抽選（2025年11月20日12時〜11月26日23時59分）を行うと案内されています。
          </p>
          <p>
            通常版とカスクストレングスの差は8,400円（税抜）です。前作までと比べると、2024年の三郎丸Ⅳ THE EMPEROR（通常版14,000円・カスクストレングス19,000円、いずれも税抜）より価格が上がっています。
          </p>

          <h2 id="line">2. THE CHARIOTの特徴と三郎丸シリーズでの位置</h2>
          <p>
            発表によると、三郎丸蒸留所は2021年に、三郎丸史上最強となるフェノール値80PPMのハイランド産スーパーヘビリーピーテッド麦芽を仕込みました。乾いた大地を思わせる強い煙と、力強い余韻がこのボトルの特長として紹介されています。仕込みには三宅製作所製のマッシュタン、蒸留には鋳造製ポットスチル「ZEMON」が使われています。
          </p>
          <p>
            三郎丸シリーズはタロットカードの大アルカナを題材にしていて、2020年の「三郎丸0 THE FOOL」から始まりました。THE CHARIOTは第8弾にあたり、2026年5月には第9弾の「三郎丸Ⅷ STRENGTH」が発売されています。
          </p>
          <p>
            オークションには「for 一口樽オーナー」と書かれた2021年蒸留のシングルカスク（60%）も出品されていますが、これは樽オーナー向けの別のボトルで、この表の2種類とは別物です。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「三郎丸 チャリオット」「三郎丸 CHARIOT」「三郎丸 Ⅶ」「三郎丸 VII」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本以上のセット、他の銘柄との組み合わせ、空瓶、一口樽オーナー向けのボトル、度数の表記が矛盾する出品は除いています。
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
            通常版は1万1,000円台〜1万7,000円台の落札が中心で、税込の希望小売価格19,800円を下回っています。件数が20件に届かないため、中央値は出していません。
          </p>
          <p>
            カスクストレングスの単品の落札は今回の期間に1件だけでした。1件だけでは相場とはいえないため、参考として見てください。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>三郎丸蒸留所「<a href={off.news} className={linkCls} rel="noopener" target="_blank">シングルモルト三郎丸シリーズ最新作「三郎丸Ⅶ」 11月20日発売</a>」（公式サイト News・2025年11月6日）</li>
            <li>若鶴酒造「<a href={off.pr8} className={linkCls} rel="noopener" target="_blank">シングルモルト三郎丸シリーズ最新作「三郎丸Ⅷ STRENGTH」発売</a>」（PR TIMES）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/saburomaru-lovers-teika/" className={linkCls}>三郎丸 ラバーズの定価</Link></li>
              <li><Link href="/articles/saburomaru-emperor-teika/" className={linkCls}>三郎丸 エンペラーの定価</Link></li>
              <li><Link href="/articles/saburomaru-ryuko-teika/" className={linkCls}>三郎丸 龍虎の定価</Link></li>
              <li><Link href="/articles/saburomaru-gyokuto/" className={linkCls}>三郎丸 玉兎の定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
