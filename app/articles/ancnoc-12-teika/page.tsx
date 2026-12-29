import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-10 新規「アンノック 12年」定価の受け皿（kw-expansion whisky-lab・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は日本の販売元・三陽物産（sanyo-brands.jp）の商品ページのみ（2026-12-10 確認）:
//   アンノック 12年 700ml・40.0%・希望小売価格 5,800円（税別）・ハイランド・ノックドゥー蒸溜所。
//   比較：シェリーピーテッド 6,000（43%・年数表記なし）／10年 ピーテッド 9,600（40%）／16年 16,000（43%）＝いずれも税別・同社商品ページ。
//   受賞：三陽物産 PR TIMES 000000019.000060718（2025/12/22）＝WWA 2026 スコットランド地区で 10年 ピーテッドが「シングルモルト（12年以下）部門」カテゴリー・ウィナー。
//   発売日・価格改定日の記載なし＝書かない。税込は当サイト計算（×1.1）。
// 2026-12-29 公式4ページ再確認（変更なし）。20件以上・未満の両方の表示に対応（週次・computed）。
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
const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const ok = (a: Agg | undefined): boolean => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const y = Y["700"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? data.official.checked_at;

const P_EX = 5800; // 希望小売価格（税別）
const P_IN = 6380; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `アンノック 12年の定価｜希望小売価格5,800円（税別）と${med ? `ヤフオク落札中央値${med}` : "ヤフオクの落札額"}`,
  description: `アンノック 12年（700ml・40%）の定価は、日本の販売元・三陽物産の商品ページで希望小売価格5,800円（税別）です。ヤフオクの${med ? `落札中央値（${med}）` : `落札額（${range(y)}）`}と、16年・ピーテッド2種との価格比較を掲載しています。`,
  alternates: { canonical: "/articles/ancnoc-12-teika/" },
};

const faqs = [
  {
    q: "アンノック 12年の定価はいくらですか？",
    a: `日本国内で販売している三陽物産の商品ページでは、アンノック 12年（700ml・40.0%）の希望小売価格は${yenFmt(P_EX)}（税別）です。消費税10%を加えると${yenFmt(P_IN)}になります（税込額は当サイトの計算）。`,
  },
  {
    q: "アンノックはどこの蒸溜所のウイスキーですか？",
    a: "スコットランド・ハイランド地方のノックドゥー蒸溜所（Knockdhu Distillery）で造られるシングルモルトです。三陽物産のリリースでは、同社が日本国内で販売を行っていると書かれています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した700ml単品の落札中央値は${med}（n=${y.filtered_n}件・範囲${range(y)}）でした。`
      : `当サイトが ${fetchedAt} に集計した700ml単品の落札は${y?.filtered_n ?? 0}件で、範囲は${range(y)}でした。20件に届かないため、中央値は出していません。`,
  },
  {
    q: "ピーテッドのアンノックとは価格が違いますか？",
    a: "三陽物産の希望小売価格（税別）は、12年が5,800円、シェリーピーテッドが6,000円、10年 ピーテッドが9,600円です。10年 ピーテッドは12年より年数は短いものの、3,800円高い設定です。",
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
  { id: "teika", label: "1. アンノック 12年の定価と商品情報" },
  { id: "souba", label: "2. ヤフオクの落札額と定価の差" },
  { id: "hikaku", label: "3. 16年・ピーテッド2種との価格比較" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function Ancnoc12TeikaPage() {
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
            <li><span className="text-foreground">アンノック 12年の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">アンノック 12年の定価｜希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>アンノック 12年の希望小売価格は<strong>700ml {yenFmt(P_EX)}（税別）</strong>です（販売元・三陽物産の商品ページ、{off.checked_at}確認）。</li>
              {med && y && <li>ヤフオクの落札中央値は<strong>{med}</strong>（n={y.filtered_n}件）で、税込換算の希望小売価格（{yenFmt(P_IN)}）の約{Math.round(((y.median as number) / P_IN) * 100)}%でした。</li>}
              {!med && y && y.min && y.max && <li>ヤフオクで確認できた700ml単品の落札は<strong>{y.filtered_n}件・{range(y)}</strong>で、税込換算の希望小売価格（{yenFmt(P_IN)}）の約{Math.round((y.min / P_IN) * 100)}〜{Math.round((y.max / P_IN) * 100)}%でした（20件未満のため中央値は出していません）。</li>}
              <li>同じ蒸溜所の国内品では最も低い価格で、16年（16,000円・税別）の約3分の1です。</li>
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

          <h2 id="teika">1. アンノック 12年の定価と商品情報</h2>
          <p>
            アンノック（anCnoc）は、スコットランド・ハイランド地方のノックドゥー蒸溜所で造られるシングルモルトです。
            日本では三陽物産株式会社（本社：大阪）が販売しており、同社のブランドサイトに12年の希望小売価格と仕様が載っています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>アンノック 12年（anCnoc 12 years old）</td></tr>
                <tr><th>容量・度数</th><td>700ml・40.0%</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税別）／税込 {yenFmt(P_IN)}（当サイト計算）</td></tr>
                <tr><th>蒸溜所・地域</th><td>ノックドゥー蒸溜所・スコットランド（ハイランド）</td></tr>
                <tr><th>入数</th><td>6本（ケース）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※三陽物産「アンノック 12年」商品ページより（{off.checked_at}確認）。発売日・価格改定日は記載がないため掲載していません。
          </p>
          <p>
            商品ページのテイスティングコメントでは、色は黄色がかった優しい琥珀色、香りははちみつとレモンが際立つソフトなアロマ、
            味わいは柑橘類のフレッシュで甘みのある始まりで、長くスムースなフィニッシュと説明されています。
            ストレートや少量の加水のほか、ハイボールにも向く一本として紹介されています。
          </p>

          <h2 id="souba">2. ヤフオクの落札額と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「アンノック 12年」「アンノック12年」「ancnoc 12」で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            2本以上のセットやまとめ売り、ピートハートなど別のボトルを除き、700mlの単品だけを数えています。外れ値はIQR（四分位範囲の1.5倍）で除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>アンノック 12年</strong>（700ml・40%）</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>
          {y && ok(y) && y.q1 && y.q3 && (
            <p>
              落札中央値（{med}）は、税込換算の希望小売価格（{yenFmt(P_IN)}）の約{Math.round(((y.median as number) / P_IN) * 100)}%でした。
              中央の半分は{yenFmt(y.q1)}〜{yenFmt(y.q3)}です。
              2本・3本のセット出品も多く見られたため、単品の水準を知りたい場合はこの表の値を目安にしてください。
            </p>
          )}
          {y && !ok(y) && y.min && y.max && (
            <p>
              外れ値を除いた落札額は{range(y)}で、税込換算の希望小売価格（{yenFmt(P_IN)}）の約{Math.round((y.min / P_IN) * 100)}〜{Math.round((y.max / P_IN) * 100)}%でした。
              件数が20件に届かないため、中央値は掲載していません。
              2本・3本のセット出品も見られたため、単品の水準を知りたい場合はこの表の範囲を目安にしてください。
            </p>
          )}

          <h2 id="hikaku">3. 16年・ピーテッド2種との価格比較</h2>
          <p>三陽物産が国内で扱うアンノックを、希望小売価格（税別）の順に並べました。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>熟成年数・度数</th><th>希望小売価格（税別）</th><th>12年との差</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>アンノック 12年</strong>（このページ）</td><td>12年・40.0%</td><td>5,800円</td><td>—</td></tr>
                <tr><td>アンノック シェリーピーテッド</td><td>年数表記なし・43.0%</td><td>6,000円</td><td>+200円</td></tr>
                <tr><td>アンノック 10年 ピーテッド</td><td>10年・40.0%</td><td>9,600円</td><td>+3,800円</td></tr>
                <tr><td>アンノック 16年</td><td>16年・43.0%</td><td>16,000円</td><td>+10,200円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※いずれも700ml。三陽物産の各商品ページより（{off.checked_at}確認）。</p>
          <p>
            三陽物産の2025年12月22日のリリースによると、10年 ピーテッドはワールド・ウイスキー・アワード（WWA）2026のスコットランド地区審査で「シングルモルト（12年以下）部門」のカテゴリー・ウィナーに選ばれました。
            同じリリースでは、10年 ピーテッドは日本を含む限られた市場向けに割り当てられたシングルモルトと紹介されています。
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
            <li>三陽物産「<a href={off.sanyo_ancnoc12} className={linkCls} rel="noopener" target="_blank">アンノック 12年</a>」商品ページ（{off.checked_at}確認）</li>
            <li>三陽物産「<a href={off.sanyo_ancnoc16} className={linkCls} rel="noopener" target="_blank">アンノック 16年</a>」「<a href={off.sanyo_ancnoc10peated} className={linkCls} rel="noopener" target="_blank">アンノック 10年 ピーテッド</a>」「<a href={off.sanyo_ancnoc_sherrypeated} className={linkCls} rel="noopener" target="_blank">アンノック シェリーピーテッド</a>」商品ページ（{off.checked_at}確認）</li>
            <li>三陽物産 プレスリリース「<a href={off.prtimes_wwa2026} className={linkCls} rel="noopener" target="_blank">anCnoc 10 Years Old Peated がワールド・ウイスキー・アワード2026にてカテゴリー・ウィナーを受賞</a>」（PR TIMES・2025年12月22日）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/tomatin-12-teika/" className={linkCls}>トマーティン 12年の定価</Link></li>
              <li><Link href="/articles/glenfarclas-teika/" className={linkCls}>グレンファークラスの定価</Link></li>
              <li><Link href="/articles/balblair-12-teika/" className={linkCls}>バルブレア 12年の定価</Link></li>
              <li><Link href="/articles/naked-malt-teika/" className={linkCls}>ネイキッドモルトの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
