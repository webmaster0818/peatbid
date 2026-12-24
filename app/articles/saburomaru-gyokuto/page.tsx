import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-07 新規「三郎丸 玉兎」受け皿（kw-expansion whisky777・20時の回・手書き＝週次再生成の対象外）。
// 価格・仕様は若鶴酒造の発表のみ（2026-12-07 確認）：
//   2021 Edition＝若鶴酒造 公式お知らせ archives/2679（2021/5/27 発売）700ml・46度・税抜5,300円（税込5,830円）・平均酒齢10年以上・焙煎樽熟成のスコッチグレーン。
//   2022 Edition＝PR TIMES 000000067.000031708（2022/9/8）2022/9/20 発売・700ml・46%・9,000本・希望小売 5,980円税抜/6,578円税込・焙煎樽・ワイン樽・3種のシェリー樽。
//   2023 Edition＝PR TIMES 000000086.000031708（2023/9/19）2023/9/28 発売・700ml・46%・7,500本・希望小売 6,980円税抜/7,678円税込・
//                 2020年蒸留バーボン樽・2017年蒸留シェリー樽原酒がキーモルト、リチャーフレンチオーク樽・国内ワイナリー赤ワイン樽。
//   2021 の本数は公式に記載なし＝書かない。2024年以降の版は公式サイト・PR TIMES の検索で見つからず＝「確認できた範囲」と書く。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。版ごとは n<20＝範囲のみ、全版合算は参考値。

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
const ok = (a: Agg | undefined): a is Agg => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const yAll = Y["all"];
const medAll = ok(yAll) ? yenFmt(yAll.median as number) : null;
const fetchedAt = yAll?.fetched_at ?? "2026-12-07";

const eds = [
  { key: "2021", name: "玉兎 2021 Edition", release: "2021年5月27日", ex: 5300, inc: 5830, bottles: "記載なし", cask: "焙煎樽で熟成したスコッチグレーン・シェリーモルトなど（平均酒齢10年以上）", src: "wakatsuru_2021_0527" },
  { key: "2022", name: "玉兎 2022 Edition", release: "2022年9月20日", ex: 5980, inc: 6578, bottles: "9,000本", cask: "井波の「焙煎樽」・国内ワイナリーのワイン樽・3種類のシェリー樽", src: "wakatsuru_2022_0908" },
  { key: "2023", name: "玉兎 2023 Edition", release: "2023年9月28日", ex: 6980, inc: 7678, bottles: "7,500本", cask: "2020年蒸留バーボン樽・2017年蒸留シェリー樽の三郎丸原酒、リチャーフレンチオーク樽・国内ワイナリー赤ワイン樽", src: "wakatsuru_2023_0919" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "三郎丸 玉兎（ぎょくと）の定価｜2021・2022・2023 Editionの希望小売価格とヤフオク落札額",
  description: "三郎丸蒸留所のブレンデッドウイスキー「玉兎（ぎょくと）」の定価を、若鶴酒造の発表で版ごとにまとめました。2021 Edition 税抜5,300円・2022 Edition 5,980円・2023 Edition 6,980円（いずれも700ml・46%）。ヤフオクの落札額も掲載しています。",
  alternates: { canonical: "/articles/saburomaru-gyokuto/" },
};

const faqs = [
  {
    q: "玉兎の定価はいくらですか？",
    a: "版によって異なります。若鶴酒造の発表では、2021 Editionが税抜5,300円（税込5,830円）、2022 Editionが希望小売価格5,980円（税抜）／6,578円（税込）、2023 Editionが6,980円（税抜）／7,678円（税込）です。容量はいずれも700ml、度数は46%です。",
  },
  {
    q: "玉兎はシングルモルトですか？",
    a: "ブレンデッドウイスキーです。三郎丸蒸留所が蒸留したモルトウイスキーを味わいの軸に、多彩な樽で熟成した原酒を組み合わせています。原材料はモルトとグレーンです。",
  },
  {
    q: "何本販売されましたか？",
    a: "2022 Editionは9,000本、2023 Editionは7,500本と各リリースに記載されています。2021 Editionの本数は、若鶴酒造のお知らせに記載がありません。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: yAll
      ? `当サイトが ${fetchedAt} に集計した700ml単品の落札額は、全版の合算で${medAll ? `中央値${medAll}（${yAll.filtered_n}件）` : `${range(yAll)}（${yAll.filtered_n}件）`}です。版ごとの件数は20件未満のため、範囲のみ掲載しています。`
      : "落札データを集計中です。",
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
  { id: "teika", label: "1. 玉兎の定価（版ごと）" },
  { id: "blend", label: "2. 版ごとの原酒と樽の違い" },
  { id: "souba", label: "3. ヤフオクの落札額" },
  { id: "sa", label: "4. 定価と落札額の差" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function SaburomaruGyokutoPage() {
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
            <li><span className="text-foreground">三郎丸 玉兎</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">三郎丸 玉兎（ぎょくと）の定価｜版ごとの希望小売価格とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>玉兎は、富山県砺波市の若鶴酒造・三郎丸蒸留所が造る<strong>ブレンデッドウイスキー</strong>です（700ml・46%）。</li>
              <li>定価（税抜）は<strong>2021 Edition 5,300円・2022 Edition 5,980円・2023 Edition 6,980円</strong>で、版を追うごとに上がっています。</li>
              {yAll && <li>ヤフオクの700ml単品は、全版の合算で{medAll ? <>落札中央値<strong>{medAll}</strong>（{yAll.filtered_n}件）</> : <>{range(yAll)}（{yAll.filtered_n}件）</>}でした。</li>}
              <li>落札額は個人間の取引価格です。買取業者の査定額は、ここから販売経費を差し引いた水準になるのが一般的です。</li>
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

          <h2 id="teika">1. 玉兎の定価（版ごと）</h2>
          <p>
            若鶴酒造の公式サイトのお知らせと PR TIMES のリリースで確認できた3つの版を、発売順に並べました。2024年以降の版は、同社の公式サイトと PR TIMES の検索では見つかりませんでした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>版</th><th>発売</th><th>価格（税抜）</th><th>税込</th><th>本数</th></tr>
              </thead>
              <tbody>
                {eds.map((e) => (
                  <tr key={e.key}>
                    <td><strong>{e.name}</strong></td>
                    <td>{e.release}</td>
                    <td>{yenFmt(e.ex)}</td>
                    <td>{yenFmt(e.inc)}</td>
                    <td>{e.bottles}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※2021 Editionは若鶴酒造のお知らせ（2021年5月27日）、2022・2023 Editionは同社の PR TIMES リリースの「希望小売価格」より（{off.checked_at}確認）。いずれも700ml・アルコール分46%・原材料モルト、グレーン。2021 Editionはお知らせの掲載日を発売日としています。
          </p>

          <h2 id="blend">2. 版ごとの原酒と樽の違い</h2>
          <p>
            玉兎は毎年同じ中身ではなく、版ごとに使う原酒と樽が変わります。各リリースで説明されている主な原酒は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>版</th><th>主な原酒・樽</th></tr>
              </thead>
              <tbody>
                {eds.map((e) => (
                  <tr key={e.key}><td>{e.name}</td><td>{e.cask}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            2021・2022 Editionで使われた「焙煎樽」は、富山県南部の木工のまち井波で焙煎加工を施した樽です。2022・2023 Editionのリリースでは、通常の三郎丸のスタイルとは少し違う、華やかで甘やかな香味のブレンデッドを目指したと説明されています。
            売却するときは、ラベルや箱に書かれた版の年（2021・2022・2023）を必ず伝えてください。版によって定価が1,000円以上違います。
          </p>

          <h2 id="souba">3. ヤフオクの落札額</h2>
          <p>
            ヤフオクの落札済みオークションを「玉兎 ウイスキー」「玉兎 三郎丸」の2語で検索し、重複を除いた{yAll?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            2本以上のセット、他銘柄と一緒の出品、700ml以外を除き、外れ値はIQR（四分位範囲の1.5倍）で除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {[...eds.map((e) => ({ key: e.key, name: e.name })), { key: "all", name: "全版の合算（版の表記なしを含む）" }].map((r) => {
                  const a = Y[r.key];
                  if (!a) return null;
                  return (
                    <tr key={r.key}>
                      <td><strong>{r.name}</strong></td>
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
            ※取得日 {fetchedAt}。全版の合算は定価の異なる3つの版を合わせた参考値です。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>

          <h2 id="sa">4. 定価と落札額の差</h2>
          <p>
            版ごとの落札額の範囲を税込の定価と並べると、2021 Editionは{range(Y["2021"])}（定価 税込5,830円）、2022 Editionは{range(Y["2022"])}（同6,578円）、2023 Editionは{range(Y["2023"])}（同7,678円）でした。
            集計した取引の多くは定価を下回っていました。定価を上回る落札は少数で、外れ値の処理で集計から除いています。
          </p>
          <p>
            国産ウイスキー全体の相場は<Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link>、売却の手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。
          </p>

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
            <li>若鶴酒造「<a href={off.wakatsuru_2021_0527} className={linkCls} rel="noopener" target="_blank">ブレンデッドウイスキー「玉兎（ぎょくと） 2021 Edition」発売します。</a>」（2021年5月27日・公式サイト・{off.checked_at}確認）</li>
            <li>若鶴酒造「<a href={off.wakatsuru_2022_0908} className={linkCls} rel="noopener" target="_blank">ブレンデッドウイスキー「玉兎（ぎょくと）2022 Edition」発売</a>」（2022年9月8日・PR TIMES・{off.checked_at}確認）</li>
            <li>若鶴酒造「<a href={off.wakatsuru_2023_0919} className={linkCls} rel="noopener" target="_blank">ブレンデッドウイスキー「玉兎（ぎょくと）2023 Edition」発売</a>」（2023年9月19日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{yAll?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link></li>
              <li><Link href="/articles/saburomaru-ryuko-teika/" className={linkCls}>三郎丸 龍虎（三郎丸×嘉之助）の定価</Link></li>
              <li><Link href="/articles/kameda-distillery-whisky/" className={linkCls}>新潟亀田蒸溜所のウイスキーの定価と落札額</Link></li>
              <li><Link href="/articles/yuza-whisky-teika/" className={linkCls}>遊佐（YUZA）の定価一覧と落札額</Link></li>
              <li><Link href="/articles/far-east-of-peat/" className={linkCls}>ファーイーストオブピートの定価と落札額</Link></li>
              <li><Link href="/articles/saburomaru-guilty-gear/" className={linkCls}>三郎丸 ギルティギア 25周年コラボの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/nagahama-inazuma/" className={linkCls}>長濱 INAZUMA（イナズマ）の定価と落札額</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
