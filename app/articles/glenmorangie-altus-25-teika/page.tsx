import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-13 新規「グレンモーレンジ アルタス」定価の受け皿（kw-expansion whisky-lab・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格はモエ ヘネシー ジャパンの PR TIMES リリース（2025/12/12・000000852.000006986）の「商品概要」のみ:
//   グレンモーレンジィ アルタス 25年 700ml・43度・25年熟成・バーボン樽＋マデイラワイン樽フィニッシュ・希望小売価格 90,900円（税抜）/99,990円（税込）
//   2026/1/21 モエ ヘネシー公式ヤフー店で先行発売・2026/1/28 順次一般発売・販売先＝全国の酒類販売店およびモエ ヘネシー公式ヤフー店。本数の記載なし。
//   30年は同社 2026/8/3 リリース＝141,000円（税抜）（glenmorangie-30-teika と同じ出典）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。旧 25年（マラガ・ウッド・フィニッシュ）・レアカスク 25年は別商品として除外。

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
const y = Y["altus"];
const fetchedAt = y?.fetched_at ?? "2026-12-13";
const P_EX = 90900; // 希望小売価格（税抜）
const P_IN = 99990; // 希望小売価格（税込・リリース記載）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "グレンモーレンジィ アルタス 25年の定価｜希望小売価格90,900円（税抜）・2026年1月発売とヤフオクの落札額",
  description: "グレンモーレンジィ アルタス 25年（700ml・43度）の定価は、モエ ヘネシー ジャパンのリリースで希望小売価格90,900円（税抜）／99,990円（税込）、2026年1月28日から順次発売です。マデイラワイン樽のフィニッシュ、30年・12年との価格差、旧25年との見分け方、ヤフオクの落札額をまとめています。",
  alternates: { canonical: "/articles/glenmorangie-altus-25-teika/" },
};

const faqs = [
  {
    q: "グレンモーレンジィ アルタスの定価はいくらですか？",
    a: `モエ ヘネシー ジャパンの2025年12月12日のリリースでは、グレンモーレンジィ アルタス 25年（700ml・43度）の希望小売価格は${yenFmt(P_EX)}（税抜）／${yenFmt(P_IN)}（税込）です。`,
  },
  {
    q: "いつ発売されましたか？",
    a: "2026年1月21日にモエ ヘネシー公式ヤフー店で先行発売され、2026年1月28日から全国の酒類販売店で順次発売されています。リリースに生産本数の記載はありません。",
  },
  {
    q: "「アルタス」とはどういう意味ですか？",
    a: "リリースによると、ラテン語で「高み」を意味する言葉です。バーボン樽で25年熟成した原酒を、さらにマデイラワイン樽でフィニッシュしたシングルモルトと説明されています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトが ${fetchedAt} に確認したアルタス 25年の落札は${y?.filtered_n ?? 0}件で、金額は${range(y)}でした。件数が少ないため中央値は出していません。`,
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
  { id: "teika", label: "1. アルタス 25年の定価と商品情報" },
  { id: "lineup", label: "2. 30年・12年との価格の差と旧25年" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function GlenmorangieAltus25TeikaPage() {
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
            <li><span className="text-foreground">グレンモーレンジィ アルタス 25年の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレンモーレンジィ アルタス 25年の定価｜希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>グレンモーレンジィ アルタス 25年の希望小売価格は<strong>700ml {yenFmt(P_EX)}（税抜）／{yenFmt(P_IN)}（税込）</strong>です（モエ ヘネシー ジャパンのリリース）。</li>
              <li>2026年1月21日に公式ヤフー店で先行発売、1月28日から全国の酒類販売店で順次発売されました。</li>
              <li>バーボン樽で25年熟成した原酒を、マデイラワイン樽でフィニッシュしています。</li>
              {y && <li>ヤフオクで確認できたアルタス 25年の落札は{y.filtered_n}件で、金額は{range(y)}でした（20件未満のため中央値は出していません）。</li>}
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

          <h2 id="teika">1. アルタス 25年の定価と商品情報</h2>
          <p>
            「アルタス 25年」は、グレンモーレンジィが25年間熟成させた新作として、モエ ヘネシー ジャパンが2026年1月から発売したシングルモルトです。
            名前の「アルタス（Altus）」は、ラテン語で「高み」を意味するとリリースで説明されています。
            検索では「グレンモーレンジ アルタス」と表記されることもありますが、同じ商品です。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>グレンモーレンジィ アルタス 25年</td></tr>
                <tr><th>容量・度数</th><td>700ml・43度</td></tr>
                <tr><th>熟成年数</th><td>25年</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税抜）／{yenFmt(P_IN)}（税込）</td></tr>
                <tr><th>発売日</th><td>2026年1月21日（水）公式ヤフー店で先行発売／1月28日（水）から順次一般発売</td></tr>
                <tr><th>熟成樽</th><td>バーボン樽、マデイラワイン樽</td></tr>
                <tr><th>販売先</th><td>全国の酒類販売店、モエ ヘネシー公式ヤフー店</td></tr>
                <tr><th>取扱い</th><td>モエ ヘネシー ジャパン株式会社</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※モエ ヘネシー ジャパン「グレンモーレンジィ アルタス 25年」発売のリリース（PR TIMES、2025年12月12日）の商品概要より（{off.checked_at}確認）。生産本数の記載はありません。
          </p>
          <p>
            リリースによると、最高蒸留・製造責任者のビル・ラムズデン博士が、バーボン樽で長期熟成した原酒の華やかさに、マデイラワイン樽由来の甘くて複雑な果実香を重ねたとされています。
            味わいはマンダリンやリンゴ、洋梨、桃の果実味から、バターキャンディやアーモンド、マジパンを思わせる余韻へ続くと紹介されています。
            発売前の時点で、サンフランシスコ・ワールド・スピリッツ・コンペティションなど3つの品評会でゴールドを受賞したとも書かれています。
          </p>

          <h2 id="lineup">2. 30年・12年との価格の差と旧25年</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>希望小売価格（税抜）</th><th>出典</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>グレンモーレンジィ アルタス 25年</strong>（このページ）</td><td>700ml・43度</td><td>90,900円</td><td>2025/12/12 リリース</td></tr>
                <tr><td><Link href="/articles/glenmorangie-30-teika/" className={linkCls}>グレンモーレンジィ 30年</Link></td><td>700ml・43度</td><td>141,000円</td><td>2026/8/3 リリース</td></tr>
                <tr><td><Link href="/articles/glenmorangie-original-12/" className={linkCls}>グレンモーレンジィ オリジナル 12年</Link></td><td>700ml・40度</td><td>6,250円（発表時）</td><td>2024/7/24 リリース</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※いずれもモエ ヘネシー（旧 MHD モエ ヘネシー ディアジオ）の PR TIMES リリースより（{off.checked_at}確認）。12年の発表後の価格改定は確認していません。</p>
          <p>
            アルタス 25年の希望小売価格（税抜）は、2026年8月に出た30年の約3分の2、定番の12年の約15倍です。
            ヤフオクには、アルタスとは別に「25年 マラガ・ウッド・フィニッシュ」や「レア カスク 25年」（55.8%）といった過去の25年も出品されています。
            度数や樽の表記が違う別の商品のため、ラベルの「ALTUS」の表記と度数（43%）で見分けてください。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「グレンモーレンジ アルタス」「グレンモーレンジィ アルタス」「glenmorangie altus」「グレンモーレンジ 25年」で検索し、タイトルを1件ずつ確認しました。
            過去の25年（マラガ・ウッド・フィニッシュ、レア カスク）を除くと、アルタス 25年の落札は{y?.title_filtered_n ?? 0}件でした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>グレンモーレンジィ アルタス 25年</strong>（700ml・43%）</td>
                    <td>{ok(y) ? yenFmt(y.median as number) : "データ不足（n<20）"}</td>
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
            確認できた1件（{range(y)}）は、税込の希望小売価格（{yenFmt(P_IN)}）を下回っていました。
            1件だけでは相場とは言えず、箱の有無や保管状態でも金額は変わります。
            売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
            グレンモーレンジの買取価格は<Link href="/articles/glenmorangie-kaitori/" className={linkCls}>グレンモーレンジ買取価格</Link>のページで扱っています。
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
            <li>モエ ヘネシー ジャパン「<a href={off.prtimes_altus} className={linkCls} rel="noopener" target="_blank">グレンモーレンジィ、四半世紀の熟成を経て誕生「グレンモーレンジィ アルタス 25年」2026年1月28日（水）より発売</a>」（PR TIMES、2025年12月12日・{off.checked_at}確認）</li>
            <li>モエ ヘネシー ジャパン「<a href={off.prtimes_30} className={linkCls} rel="noopener" target="_blank">グレンモーレンジィ 30年</a>」発売のリリース（PR TIMES、2026年8月3日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glenmorangie-30-teika/" className={linkCls}>グレンモーレンジィ 30年の定価</Link></li>
              <li><Link href="/articles/glenmorangie-original-12/" className={linkCls}>グレンモーレンジ 12年の定価</Link></li>
              <li><Link href="/articles/glenmorangie-kaitori/" className={linkCls}>グレンモーレンジ買取価格</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
