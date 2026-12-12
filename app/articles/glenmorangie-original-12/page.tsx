import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-07 新規「グレンモーレンジ 12年」受け皿（kw-expansion whisky777・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は MHD モエ ヘネシー ディアジオの PR TIMES リリース（2024/7/24）の「商品概要」のみ：
//   グレンモーレンジィ オリジナル 12年＝オリジナル 10年からのグレードアップ・2024/8/21 から順次発売・40度・バーボン樽・全国の酒類販売店。
//   希望小売価格 700ml 6,250円（税抜）/6,875円（税込）、350ml 3,750円（税抜）/4,125円（税込）・350ml は 2024/9/4 から。
//   以後の価格改定は確認していない＝「発表時」と書く。
// ⚠️ 落札額は data.json（ヤフオク落札の実測値）のみ。ラサンタ・キンタ・ルバン等の12年表記、10年・18年、セット・ミニは除外。
//    既存 glenmorangie-kaitori（買取価格ページ）に12年の記載はない＝書き分け：このページは12年の定価と落札額。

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
const y700 = Y["700"];
const y350 = Y["350"];
const fetchedAt = y700?.fetched_at ?? "2026-12-07";

const P700_EX = 6250;
const P700_IN = 6875;
const P350_EX = 3750;
const P350_IN = 4125;

const linkCls = "text-amber-dark underline hover:text-burgundy";

const med700 = ok(y700) ? (y700.median as number) : null;

export const metadata: Metadata = {
  title: "グレンモーレンジ 12年（オリジナル 12年）の定価｜希望小売価格6,250円（税抜）とヤフオク落札中央値",
  description: "グレンモーレンジィ オリジナル 12年は10年からのグレードアップとして2024年8月に発売され、輸入元の発表では700ml 6,250円（税抜）／6,875円（税込）、350ml 3,750円（税抜）です。ヤフオクの落札中央値を定価と並べて掲載しています。",
  alternates: { canonical: "/articles/glenmorangie-original-12/" },
};

const faqs = [
  {
    q: "グレンモーレンジ 12年の定価はいくらですか？",
    a: `MHD モエ ヘネシー ディアジオの2024年7月24日のリリースでは、グレンモーレンジィ オリジナル 12年の希望小売価格は700mlが${yenFmt(P700_EX)}（税抜）／${yenFmt(P700_IN)}（税込）、350mlが${yenFmt(P350_EX)}（税抜）／${yenFmt(P350_IN)}（税込）です。発表時の価格で、その後の改定は確認していません。`,
  },
  {
    q: "オリジナル 10年はなくなったのですか？",
    a: "リリースでは、フラッグシップの「グレンモーレンジィ オリジナル 10年」がグレードアップし、12年熟成の「オリジナル 12年」として誕生すると説明されています。10年の今後の流通についての記載はありません。",
  },
  {
    q: "12年はどのような造りですか？",
    a: "リリースによると、背の高い蒸留器で造った原酒をバーボン樽で12年間熟成させています。度数は40度です。10年からさらに2年熟成させることで、よりクリーミーで複雑な味わいになったと説明されています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y700
      ? `当サイトの集計（取得日 ${fetchedAt}）では、700mlの落札中央値は${med700 ? yenFmt(med700) : "—"}（${y700.filtered_n}件）でした。350mlは${y350 ? `${range(y350)}（${y350.filtered_n}件・20件未満のため範囲のみ）` : "集計中"}です。`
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
  { id: "teika", label: "1. オリジナル 12年の定価（700ml・350ml）" },
  { id: "10-to-12", label: "2. 10年から12年への切り替え" },
  { id: "souba", label: "3. ヤフオクの落札中央値と定価の差" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function GlenmorangieOriginal12Page() {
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
            <li><span className="text-foreground">グレンモーレンジ 12年</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレンモーレンジ 12年（グレンモーレンジィ オリジナル 12年）の定価｜希望小売価格とヤフオク落札中央値</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>希望小売価格は<strong>700ml {yenFmt(P700_EX)}（税抜）／{yenFmt(P700_IN)}（税込）</strong>、350ml {yenFmt(P350_EX)}（税抜）です（2024年7月24日 MHD モエ ヘネシー ディアジオ発表）。</li>
              <li>2024年8月21日から順次発売された、<strong>オリジナル 10年の後継</strong>にあたる12年熟成品です。</li>
              {y700 && med700 && <li>ヤフオクの700mlの落札中央値は<strong>{yenFmt(med700)}</strong>（{y700.filtered_n}件）で、税込の希望小売価格の約{Math.round((med700 / P700_IN) * 100)}%です。</li>}
              <li>定番品として流通量が多いため、落札額は希望小売価格を下回っています。</li>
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

          <h2 id="teika">1. オリジナル 12年の定価（700ml・350ml）</h2>
          <p>
            グレンモーレンジィの輸入元であるMHD モエ ヘネシー ディアジオは、2024年7月24日に PR TIMES で「グレンモーレンジィ オリジナル 12年」の発売を発表しました。
            700mlと350mlの2サイズがあり、350mlは700mlより2週間ほど遅れて発売されています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>希望小売価格（税抜）</th><th>希望小売価格（税込）</th><th>発売日</th></tr>
              </thead>
              <tbody>
                <tr><td>700ml</td><td>{yenFmt(P700_EX)}</td><td>{yenFmt(P700_IN)}</td><td>2024年8月21日（水）から順次</td></tr>
                <tr><td>350ml</td><td>{yenFmt(P350_EX)}</td><td>{yenFmt(P350_IN)}</td><td>2024年9月4日（水）から</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※MHD モエ ヘネシー ディアジオのリリース（2024年7月24日・PR TIMES）の「商品概要」より（{off.checked_at}確認）。度数は40度、熟成樽はバーボン樽、販売先は全国の酒類販売店と記載されています。発表時の価格であり、その後の改定は確認していません。
          </p>
          <p>
            容量あたりで比べると、700mlは100mlあたり約{Math.round(P700_IN / 7).toLocaleString("ja-JP")}円、350mlは約{Math.round(P350_IN / 3.5).toLocaleString("ja-JP")}円（いずれも税込・当サイト計算）で、700mlの方が割安な設定です。
          </p>

          <h2 id="10-to-12">2. 10年から12年への切り替え</h2>
          <p>
            リリースの見出しは「デリシャスな10年、ワンダフルな12年へ」です。約180年前から続くフラッグシップの「オリジナル」が、10年熟成から12年熟成に変わりました。
            最高蒸留・製造責任者のビル・ラムズデン博士らのチームが、12年熟成させることでなめらかさと甘さ、複雑さが増すと判断したことが理由として説明されています。
          </p>
          <p>
            香味の説明はオレンジ、蜂蜜、バニラ、桃です。リリースには、ワールド ウイスキー アワード 2024とサンフランシスコ ワールド スピリッツ コンペティションでのゴールドなど、4つの受賞歴も記載されています。
          </p>
          <p>
            ヤフオクには「ザ オリジナル 12年」「オリジナル 12年 バーボンカスク」など表記の異なる出品がありますが、いずれも40度・バーボン樽の同じ商品として集計しています。
            「ラサンタ」「キンタ・ルバン」など樽の異なる品にも12年表記の出品があるため、これらは別の商品として集計から外しました。43%表記の出品（1件）も、国内向けの40度と異なるため外しています。
          </p>

          <h2 id="souba">3. ヤフオクの落札中央値と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「グレンモーレンジ 12年」「グレンモーレンジィ オリジナル 12年」「glenmorangie 12」の3語で検索し、重複を除いた{y700?.raw_n}件のタイトルを確認しました。
            タイトルに「オリジナル」と「12年」があるものを、容量別に集計しています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>落札中央値</th><th>件数</th><th>四分位（Q1〜Q3）</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {[{ k: "700", a: y700 }, { k: "350", a: y350 }].map(({ k, a }) =>
                  a ? (
                    <tr key={k}>
                      <td><strong>{k}ml</strong></td>
                      <td>{ok(a) ? yenFmt(a.median as number) : "データ不足（n<20）"}</td>
                      <td>n={a.filtered_n}件</td>
                      <td>{ok(a) && a.q1 && a.q3 ? `${yenFmt(a.q1)}〜${yenFmt(a.q3)}` : "—"}</td>
                      <td>{range(a)}</td>
                      <td>{fmtDate(a.end_date_from)}〜{fmtDate(a.end_date_to)}</td>
                    </tr>
                  ) : null
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大150件、IQR外れ値除去後。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>
          {y700 && med700 && y700.q1 && y700.q3 && (
            <p>
              700mlの落札額は中央50%が{yenFmt(y700.q1)}〜{yenFmt(y700.q3)}に収まり、ばらつきが小さいのが特徴です。
              税込の希望小売価格（{yenFmt(P700_IN)}）との差は約{yenFmt(P700_IN - med700)}で、限定品のように定価を上回って取引される商品ではありません。
              1本だけ売る場合は、手数料や送料を差し引くと手取りがさらに小さくなる点もご確認ください。
            </p>
          )}

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>種類を確認する</strong>: ラベルに「THE ORIGINAL」とあれば、このページの12年です。ラサンタ・キンタ・ルバンなど樽違いの品は<Link href="/articles/glenmorangie-kaitori/" className={linkCls}>グレンモーレンジの買取価格</Link>をご覧ください。</li>
            <li><strong>まとめて売る</strong>: 定番品は1本あたりの単価が低いため、ほかのボトルと一緒に査定を申し込む方が手間に見合いやすくなります。</li>
            <li><strong>限定品は別に確認する</strong>: 2026年発売の<Link href="/articles/glenmorangie-harrison-ford/" className={linkCls}>ハリソン・フォード リミテッドエディション</Link>や<Link href="/articles/glenmorangie-signet-kaitori/" className={linkCls}>シグネット</Link>は、別のページで相場を掲載しています。</li>
          </ul>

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
            <li>MHD モエ ヘネシー ディアジオ「<a href={off.mhd_2024_0724} className={linkCls} rel="noopener" target="_blank">180年のオリジン、デリシャスな10年、ワンダフルな12年へ「グレンモーレンジィ」が誇るフラッグシップウイスキーがグレードアップ「グレンモーレンジィ オリジナル 12年」</a>」（2024年7月24日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y700?.query}」。タイトルを目視で確認し、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glenmorangie-kaitori/" className={linkCls}>グレンモーレンジの買取価格（ラサンタ・キンタルバン・18年）</Link></li>
              <li><Link href="/articles/glenmorangie-harrison-ford/" className={linkCls}>グレンモーレンジィ ハリソン・フォードの定価と落札額</Link></li>
              <li><Link href="/articles/glenmorangie-signet-kaitori/" className={linkCls}>グレンモーレンジ シグネットの買取相場</Link></li>
              <li><Link href="/articles/glenmorangie-30-teika/" className={linkCls}>グレンモーレンジィ 30年の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
