import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-06 新規「シーバスリーガル クリスタルゴールド」受け皿（kw-expansion whisky777・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格はペルノ・リカール・ジャパンの PR TIMES リリース（2025/10/1）のみ：
//   「2025年年末に日本国内で発売予定。希望小売価格は7,260円（税込）を予定」。容量・度数はリリースに記載なし＝本文では出品タイトルの表記として扱う。
//   ※1：日本の酒税法上は「ウイスキー」、英国の規制では「スピリット・ドリンク」（リリースの注記）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。n<20 のため中央値は出さない。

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
const y = Y["700"];
const fetchedAt = y?.fetched_at ?? "2026-12-06";

const P_IN = 7260; // 希望小売価格（税込・予定）
const pctLo = y?.min ? Math.round((y.min / P_IN) * 100) : null;
const pctHi = y?.max ? Math.round((y.max / P_IN) * 100) : null;

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "シーバスリーガル クリスタルゴールドの定価｜希望小売価格7,260円（税込）とヤフオクの落札額",
  description: `シーバスリーガル クリスタルゴールドは、ろ過で色を取り除いた透明なシーバスリーガルです。ペルノ・リカール・ジャパンの発表では希望小売価格7,260円（税込・予定）。ヤフオクの落札額（${range(y)}）と比べています。`,
  alternates: { canonical: "/articles/chivas-regal-crystal-gold/" },
};

const faqs = [
  {
    q: "シーバスリーガル クリスタルゴールドの定価はいくらですか？",
    a: `ペルノ・リカール・ジャパンが2025年10月1日に発表したリリースでは、希望小売価格は${yenFmt(P_IN)}（税込）を予定していると記載されています。日本国内の発売時期は「2025年年末」の予定とされていました。`,
  },
  {
    q: "クリスタルゴールドはウイスキーですか？",
    a: "リリースの注記では、日本の酒税法上は「ウイスキー」に分類されて表示が義務付けられている一方、英国の規制に基づく分類では「スピリット・ドリンク」になると説明されています。",
  },
  {
    q: "なぜ透明なのですか？",
    a: "特別設計のブレンドを、色を取り除きながら味わいを保つ独自のろ過工程で仕上げたためと発表されています。マスターブレンダーのサンディ・ヒスロップ氏は、長年の実験を経てこのろ過工程を完成させたとコメントしています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（取得日 ${fetchedAt}）では、単品の落札額は${range(y)}（${y?.filtered_n ?? 0}件）でした。20件に満たないため中央値は出していません。`,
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
  { id: "teika", label: "1. クリスタルゴールドの定価（希望小売価格）" },
  { id: "tokucho", label: "2. 色を取り除いたシーバスリーガル" },
  { id: "souba", label: "3. ヤフオクの落札額と定価の差" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function ChivasRegalCrystalGoldPage() {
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
            <li><span className="text-foreground">シーバスリーガル クリスタルゴールド</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">シーバスリーガル クリスタルゴールドの定価｜希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>シーバスリーガル クリスタルゴールドの希望小売価格は<strong>{yenFmt(P_IN)}（税込）</strong>の予定と発表されています（2025年10月1日 ペルノ・リカール・ジャパン）。</li>
              <li>ろ過で色を取り除いた、透明なシーバスリーガルです。日本では酒税法上「ウイスキー」に分類されます。</li>
              <li>ヤフオクの単品の落札額は<strong>{range(y)}</strong>（{y?.filtered_n ?? 0}件）で、件数が20件に満たないため中央値は出していません。</li>
              <li>掲載している落札額は<strong>落札された市場価格</strong>です。業者の買取額はここから手数料等を引いた水準になります。</li>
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

          <h2 id="teika">1. クリスタルゴールドの定価（希望小売価格）</h2>
          <p>
            ペルノ・リカール・ジャパンは2025年10月1日、PR TIMES で「シーバスリーガル クリスタルゴールド」のグローバル発売を発表しました。
            日本については「2025年年末に日本国内で発売予定。希望小売価格は7,260円（税込）を予定」と記載されています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>リリースの記載</th></tr>
              </thead>
              <tbody>
                <tr><td>商品名</td><td>シーバスリーガル クリスタルゴールド</td></tr>
                <tr><td>希望小売価格</td><td><strong>{yenFmt(P_IN)}（税込・予定）</strong></td></tr>
                <tr><td>日本での発売</td><td>2025年年末の予定</td></tr>
                <tr><td>分類</td><td>日本の酒税法上は「ウイスキー」、英国の規制では「スピリット・ドリンク」</td></tr>
                <tr><td>容量・度数</td><td>リリースに記載なし（ヤフオクの出品タイトルの多くは700ml・40%と表記）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※ペルノ・リカール・ジャパン「『シーバスリーガル クリスタルゴールド』発表：伝統を再定義する“ゲームチェンジング”なイノベーション」（2025年10月1日・PR TIMES）より（{off.checked_at}確認）。価格は発表時点の予定額です。
          </p>

          <h2 id="tokucho">2. 色を取り除いたシーバスリーガル</h2>
          <p>
            リリースによると、クリスタルゴールドは特別設計のブレンドを「先駆的なろ過工程」で磨き上げ、色を取り除きながら味わいを保った製品です。ストレート、ロック、カクテルのいずれにも向くと案内されています。
            テイスティングノートには、アップルパイ、バニラファッジ、バタースコッチの香りと、赤リンゴや洋ナシの味わいが挙げられています。
          </p>
          <p>
            英国では「スピリット・ドリンク」の扱いになるため、スコッチウイスキーの年数表記品（12年・18年など）とは別の系統の商品です。
            発売にあわせて、グローバル・ブランド・アンバサダーのシャルル・ルクレール氏と共同開発したカクテル「クリスタルゴールド・スプリッツ」のレシピも公表されています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを3つの検索語（「クリスタルゴールド シーバス」「シーバスリーガル クリスタルゴールド」「crystalgold chivas」）で検索し、重複を除いた{y?.raw_n}件の出品タイトルを確認しました。
            2本・3本のセットや匠リザーブ・18年との組み合わせは除き、単品だけを数えています。<strong>件数が20件に満たないため、中央値は掲載せず範囲だけを示します。</strong>
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>件数</th><th>落札額の範囲</th><th>希望小売価格（税込）との比較</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>クリスタルゴールド 単品</strong></td>
                    <td>n={y.filtered_n}件</td>
                    <td>{ok(y) ? `中央値 ${yenFmt(y.median as number)}` : range(y)}</td>
                    <td>{pctLo !== null && pctHi !== null ? `${pctLo}〜${pctHi}%` : "—"}</td>
                    <td>{fmtDate(y.end_date_from)}〜{fmtDate(y.end_date_to)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大150件です。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。比較の割合は予定の希望小売価格（税込{yenFmt(P_IN)}）に対する当サイトの計算です。
          </p>
          <p>
            落札額は最も高いものでも予定の希望小売価格の{pctHi ?? "—"}%にとどまり、半額を下回る取引も多く見られました。
            同じ期間に落札された単品は{y?.filtered_n ?? 0}件と少なく、相場として断定できる水準ではありません。件数が増えた時点で中央値の掲載を検討します。
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>年数表記品と分けて伝える</strong>: クリスタルゴールドは12年・18年などの年数表記品とは別の商品です。年数表記品の相場は<Link href="/articles/chivas-regal-18-kaitori/" className={linkCls}>シーバスリーガル18年の買取相場</Link>をご覧ください。</li>
            <li><strong>単品か、セットか</strong>: 複数本のセットは1本あたりの額が変わるため、本数を正確に伝えてください。</li>
            <li><strong>売却の流れ</strong>: 手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。</li>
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
            <li>ペルノ・リカール・ジャパン「<a href={off.pr_2025_10} className={linkCls} rel="noopener" target="_blank">「シーバスリーガル クリスタルゴールド」発表：伝統を再定義する“ゲームチェンジング”なイノベーション</a>」（2025年10月1日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認し、IQR外れ値除去後の値を集計。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/chivas-regal-18-kaitori/" className={linkCls}>シーバスリーガル18年の買取相場</Link></li>
              <li><Link href="/articles/kavalan-triple-sherry-cask/" className={linkCls}>カバラン トリプルシェリーカスクの定価と落札相場</Link></li>
              <li><Link href="/articles/old-parr-teika/" className={linkCls}>オールドパーの定価と落札相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
