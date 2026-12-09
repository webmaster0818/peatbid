import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-10 新規「ダブリナー」定価の受け皿（kw-expansion whisky-lab・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は輸入元・国分グループ本社の商品ページのみ（2026-12-10 確認）:
//   ザ・ダブリナー 700ml・40.0%・参考売価 5,000円（税抜）・JAN 4901592915245・リフィルのバーボン樽で3年以上熟成。
//   同社のアイリッシュ：ダブリン・リバティーズ コッパー・アレイ 12,000／オーク・デビル 8,000／デッド・ラビット 8,000（税抜・700ml）。
//   生産者＝ファースト・アイルランド・スピリッツ社（国分のウイスキー紹介ページ）。発売日・価格改定日の記載なし＝書かない。税込は当サイト計算（×1.1）。
//   ヤフオクは n=11＝中央値なし・範囲のみ。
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
const fetchedAt = y?.fetched_at ?? "2026-12-10";

const P_EX = 5000; // 参考売価（税抜）
const P_IN = 5500; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "ザ・ダブリナー（アイリッシュウイスキー）の定価｜参考売価5,000円（税抜）とヤフオクの落札額",
  description: "アイリッシュウイスキー「ザ・ダブリナー」（700ml・40%）の定価は、輸入元・国分グループ本社の商品ページで参考売価5,000円（税抜）です。同社が扱うダブリン・リバティーズ・デッド・ラビットとの価格差、ヤフオクでの落札額の範囲をまとめています。",
  alternates: { canonical: "/articles/the-dubliner-teika/" },
};

const faqs = [
  {
    q: "ザ・ダブリナーの定価はいくらですか？",
    a: `輸入元の国分グループ本社の商品ページでは、ザ・ダブリナー（700ml・40.0%）の参考売価は${yenFmt(P_EX)}（税抜）です。消費税10%を加えると${yenFmt(P_IN)}になります（税込額は当サイトの計算）。`,
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した単品の落札中央値は${med}（n=${y.filtered_n}件）でした。`
      : `当サイトが ${fetchedAt} に確認した単品の落札は${y?.filtered_n ?? 0}件で、金額は${range(y)}でした。20件に届かないため中央値は出していません。`,
  },
  {
    q: "「バーボンカスク」と書かれたダブリナーは別の商品ですか？",
    a: "国分の商品ページの商品名は「ザ・ダブリナー」で、リフィルのバーボン樽で3年以上熟成したブレンデッド・アイリッシュ・ウイスキーと説明されています。ヤフオクではラベルの表記から「バーボンカスク」と書かれた出品が多く、このページでは同じ商品として集計しています。",
  },
  {
    q: "ダブリン・リバティーズとはどう違いますか？",
    a: "どちらも国分グループ本社が扱うアイリッシュ・ウイスキーです。同社の商品ページでは、ダブリン・リバティーズのオーク・デビル（5年以上熟成・46.0%）が8,000円、コッパー・アレイ（10年熟成後にシェリー樽で後熟・46.0%）が12,000円（いずれも税抜）で、ザ・ダブリナーより高い価格です。",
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
  { id: "teika", label: "1. ザ・ダブリナーの定価と商品情報" },
  { id: "irish", label: "2. 国分が扱うアイリッシュ・ウイスキーの価格" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function TheDublinerTeikaPage() {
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
            <li><span className="text-foreground">ザ・ダブリナーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ザ・ダブリナーの定価｜参考売価とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>ザ・ダブリナーの参考売価は<strong>700ml {yenFmt(P_EX)}（税抜）</strong>です（輸入元・国分グループ本社の商品ページ、{off.checked_at}確認）。</li>
              <li>国分が扱うアイリッシュ・ウイスキーの中では、デッド・ラビットやダブリン・リバティーズ（8,000〜12,000円）より手頃な価格です。</li>
              {y && <li>ヤフオクで確認できた単品の落札は{y.filtered_n}件で、金額は{range(y)}でした（20件未満のため中央値は出していません）。</li>}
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

          <h2 id="teika">1. ザ・ダブリナーの定価と商品情報</h2>
          <p>
            ザ・ダブリナーは、アイルランドのブレンデッド・ウイスキーです。
            国分グループ本社のウイスキー紹介ページでは、名前には「ダブリン（アイルランドの首都）を象徴するもの」という意味が込められ、生産者はファースト・アイルランド・スピリッツ社と紹介されています。
            同社はリキュール製造の経験と他のウイスキーメーカーとの取引関係を生かし、原酒を仕入れてウイスキーを造っていると説明されています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>ザ・ダブリナー（The Dubliner）</td></tr>
                <tr><th>種類</th><td>ブレンデッド・アイリッシュ・ウイスキー</td></tr>
                <tr><th>容量・度数</th><td>700ml・40.0%</td></tr>
                <tr><th>参考売価</th><td>{yenFmt(P_EX)}（税抜）／税込 {yenFmt(P_IN)}（当サイト計算）</td></tr>
                <tr><th>熟成</th><td>リフィルのバーボン樽で3年以上</td></tr>
                <tr><th>原産地</th><td>アイルランド</td></tr>
                <tr><th>JANコード</th><td>4901592915245</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※国分グループ本社「ザ・ダブリナー」商品ページ・ウイスキー紹介ページより（{off.checked_at}確認）。同社は「参考売価」と表記しています。発売日・価格改定日は記載がないため掲載していません。
          </p>
          <p>
            商品ページでは、大麦・青草・リンゴの香りと、ハチミツのような甘さやかすかなキャラメルの味わいがあると説明されています。
            年数表記はなく、熟成は「3年以上」とだけ書かれています。
          </p>

          <h2 id="irish">2. 国分が扱うアイリッシュ・ウイスキーの価格</h2>
          <p>国分グループ本社の商品ページに掲載されているアイリッシュ・ウイスキーのうち、ザ・ダブリナーと並べて検討されやすい3品の参考売価です。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>熟成（商品ページの記載）</th><th>度数</th><th>参考売価（税抜）</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>ザ・ダブリナー</strong>（このページ）</td><td>リフィルのバーボン樽で3年以上</td><td>40.0%</td><td>5,000円</td></tr>
                <tr><td>ザ・ダブリン・リバティーズ オーク・デビル</td><td>5年以上熟成のモルトとグレーン・バーボン・カスクで後熟</td><td>46.0%</td><td>8,000円</td></tr>
                <tr><td><Link href="/articles/dead-rabbit-teika/" className={linkCls}>デッド・ラビット</Link></td><td>5年熟成</td><td>記載なし</td><td>8,000円</td></tr>
                <tr><td>ザ・ダブリン・リバティーズ コッパー・アレイ</td><td>バーボン・カスクで10年→オロロソシェリー樽で後熟</td><td>46.0%</td><td>12,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※いずれも700ml。国分グループ本社の各商品ページより（{off.checked_at}確認）。デッド・ラビットの商品ページには度数の記載がありません。</p>
          <p>
            ザ・ダブリナーは、度数が記載されている3品の中で唯一40%で、熟成年数の記載も最も短い商品です。
            8,000円の2品とは3,000円の差、コッパー・アレイとは7,000円の差があります。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「ダブリナー ウイスキー」「ザ・ダブリナー」「dubliner whiskey」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            2本以上のセット、ロー＆コーやバスカーなど別の銘柄との組み合わせを除くと、700mlの単品は{y?.title_filtered_n ?? 0}件でした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>ザ・ダブリナー</strong>（700ml・40%）</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満のため中央値は出していません。
          </p>
          <p>
            単品の落札は{range(y)}で、税込換算の参考売価（{yenFmt(P_IN)}）の約2〜5割でした。
            単品よりも2〜6本のまとめ売りの出品が多い銘柄です。1本あたりの価格が低いため、売る場合は送料や手数料の割合が大きくなり、ほかのお酒とまとめて査定に出すほうが手間に見合いやすくなります。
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
            <li>国分グループ本社「<a href={off.kokubu_dubliner} className={linkCls} rel="noopener" target="_blank">ザ・ダブリナー</a>」商品ページ（{off.checked_at}確認）</li>
            <li>国分グループ本社「<a href={off.kokubu_oak_devil} className={linkCls} rel="noopener" target="_blank">ザ・ダブリン・リバティーズ オーク・デビル</a>」「<a href={off.kokubu_copper_alley} className={linkCls} rel="noopener" target="_blank">コッパー・アレイ</a>」「<a href={off.kokubu_dead_rabbit} className={linkCls} rel="noopener" target="_blank">デッド・ラビット</a>」商品ページ（{off.checked_at}確認）</li>
            <li>国分グループ本社「<a href={off.kokubu_whisky} className={linkCls} rel="noopener" target="_blank">ウイスキー</a>」商品紹介ページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/dead-rabbit-teika/" className={linkCls}>デッド・ラビットの定価</Link></li>
              <li><Link href="/articles/tomatin-18-teika/" className={linkCls}>トマーティン 18年の定価</Link></li>
              <li><Link href="/articles/tomatin-12-teika/" className={linkCls}>トマーティン 12年の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
