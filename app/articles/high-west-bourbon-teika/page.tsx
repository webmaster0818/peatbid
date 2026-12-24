import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-12 新規「ハイウエスト バーボン」定価の受け皿（kw-expansion whisky-lab・20時の回・手書き＝週次再生成の対象外）。
// 価格は輸入元・国分グループ本社の商品ページのみ（2026-12-12 確認）:
//   ハイ・ウエスト バーボン 750ml・46.0%・参考売価 8,000円（税抜）・JAN 4901592931696・2〜13年熟成のストレート・バーボンのブレンド・ユタ州。
//   ハイ・ウエスト ダブルライ 750ml・46.0%・参考売価 10,000円（税抜）・JAN 4901592931702・2〜9年熟成。
//   国分のハイ・ウエストの掲載は上の2品だけ（アメリカン・プレーリー等は掲載なし）。発売日・改定日の記載なし＝書かない。税込は当サイト計算（×1.1）。
//   queue の「ハイ ウエスト」（hold:不自然値）は触らない。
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
const y = Y["bourbon"];
const fetchedAt = y?.fetched_at ?? "2026-12-12";
const P_EX = 8000; // 参考売価（税抜）
const P_IN = 8800; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "ハイウエスト バーボンの定価｜750ml 参考売価8,000円（税抜）とダブルライ・ヤフオクの落札額",
  description: "ハイ・ウエスト バーボン（750ml・46%）の定価は、輸入元・国分グループ本社の商品ページで参考売価8,000円（税抜）です。2〜13年熟成の原酒、ダブルライ（10,000円）との比較、ヤフオクでの落札額をまとめています。",
  alternates: { canonical: "/articles/high-west-bourbon-teika/" },
};

const faqs = [
  {
    q: "ハイウエスト バーボンの定価はいくらですか？",
    a: `輸入元の国分グループ本社の商品ページでは、ハイ・ウエスト バーボン（750ml・46.0%）の参考売価は${yenFmt(P_EX)}（税抜）です。消費税10%を加えると${yenFmt(P_IN)}になります（税込額は当サイトの計算）。`,
  },
  {
    q: "ハイ・ウエスト ダブルライとの違いは？",
    a: "国分の商品ページでは、バーボンは2年から13年熟成のストレート・バーボン・ウイスキーをブレンドしたもの、ダブルライは2つの異なるライウイスキーをブレンドしたもの（熟成2年から9年）と説明されています。ダブルライの参考売価は10,000円（税抜）で、どちらも750ml・46.0%です。",
  },
  {
    q: "ヤフオクで出品されている「並行輸入品」も同じ商品ですか？",
    a: "ヤフオクでは、国分の扱う750mlのほかに「並行輸入品」と書かれた出品や、ランデヴーライなど国分が掲載していない銘柄も出品されています。このページの価格は国分が扱う2品のものです。並行輸入品は輸入経路が異なるため、参考売価の対象外として扱っています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトが ${fetchedAt} に確認したバーボン（750ml・46%）の単品の落札は${y?.filtered_n ?? 0}件で、金額は${range(y)}でした。件数が少ないため中央値は出していません。`,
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
  { id: "teika", label: "1. ハイ・ウエスト バーボンの定価と商品情報" },
  { id: "lineup", label: "2. ダブルライとの比較" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function HighWestBourbonTeikaPage() {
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
            <li><span className="text-foreground">ハイウエスト バーボンの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ハイウエスト バーボンの定価｜参考売価とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>ハイ・ウエスト バーボンの参考売価は<strong>750ml {yenFmt(P_EX)}（税抜）</strong>です（輸入元・国分グループ本社の商品ページ、{off.checked_at}確認）。</li>
              <li>国分が扱うハイ・ウエストはバーボンとダブルライ（10,000円・税抜）の2品です。</li>
              {y && <li>ヤフオクで確認できたバーボンの単品の落札は{y.filtered_n}件で、金額は{range(y)}でした（20件未満のため中央値は出していません）。</li>}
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

          <h2 id="teika">1. ハイ・ウエスト バーボンの定価と商品情報</h2>
          <p>
            ハイ・ウエストは、アメリカ・ユタ州のウイスキーブランドです。
            日本では国分グループ本社が輸入元として、バーボンとダブルライの2品を商品ページに掲載しています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>ハイ・ウエスト バーボン</td></tr>
                <tr><th>容量・度数</th><td>750ml・46.0%</td></tr>
                <tr><th>参考売価</th><td>{yenFmt(P_EX)}（税抜）／税込 {yenFmt(P_IN)}（当サイト計算）</td></tr>
                <tr><th>原酒</th><td>2年から13年熟成のストレート・バーボン・ウイスキーのブレンド</td></tr>
                <tr><th>原産地</th><td>アメリカ</td></tr>
                <tr><th>JANコード</th><td>4901592931696</td></tr>
                <tr><th>輸入元</th><td>国分グループ本社株式会社</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※国分グループ本社「ハイ・ウエスト バーボン」商品ページより（{off.checked_at}確認）。発売日・価格改定日は記載がないため掲載していません。
          </p>
          <p>
            商品ページのテイスティングコメントでは、香りにヴァニラ、キャンディ・コーン、コーンブレッド・ビスケット、キャラメル・アップル、味わいはリッチでアーシーと紹介されています。
            余韻はバニラにわずかなキャラメル・アップルのニュアンスとされています。
            容量は日本で多い700mlではなく750mlのため、他のバーボンと価格を比べるときは容量の違いに注意してください。
          </p>

          <h2 id="lineup">2. ダブルライとの比較</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>参考売価（税抜）</th><th>熟成</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>ハイ・ウエスト バーボン</strong>（このページ）</td><td>750ml・46.0%</td><td>8,000円</td><td>2〜13年のストレート・バーボンをブレンド</td></tr>
                <tr><td>ハイ・ウエスト ダブルライ</td><td>750ml・46.0%</td><td>10,000円</td><td>2種のライウイスキーをブレンド（2〜9年）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※国分グループ本社の各商品ページより（{off.checked_at}確認）。</p>
          <p>
            ダブルライはバーボンより2,000円高く、ライ麦由来のスパイス感が前面に出る商品と説明されています。
            同じ750mlのバーボンでは、<Link href="/articles/buffalo-trace-teika/" className={linkCls}>バッファロートレース</Link>（輸入元・明治屋、参考小売価格3,980円・税抜）の約2倍の価格帯です。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「ハイウエスト バーボン」「ハイ・ウエスト」「high west bourbon」「ハイウェスト」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            タイトルにハイ・ウエストとバーボンの両方がある出品のうち、ダブルライ・ランデヴーライ（いずれもライウイスキー）とセットを除くと、バーボンの単品は{y?.title_filtered_n ?? 0}件でした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>ハイ・ウエスト バーボン</strong>（750ml・46%）</td>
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
            ハイ・ウエストの出品はライウイスキー（並行輸入品の古いロット）が中心で、バーボンの落札は{y?.filtered_n ?? 0}件（{range(y)}）にとどまりました。
            参考売価の税込換算（{yenFmt(P_IN)}）を大きく下回る金額ですが、1件だけでは相場とはいえません。
            売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>国分グループ本社「<a href={off.kokubu_bourbon} className={linkCls} rel="noopener" target="_blank">ハイ・ウエスト バーボン</a>」「<a href={off.kokubu_double_rye} className={linkCls} rel="noopener" target="_blank">ハイ・ウエスト ダブルライ</a>」商品ページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/buffalo-trace-teika/" className={linkCls}>バッファロートレースの定価</Link></li>
              <li><Link href="/articles/woodford-reserve-teika/" className={linkCls}>ウッドフォードリザーブの定価</Link></li>
              <li><Link href="/articles/wild-turkey-archives-teika/" className={linkCls}>ワイルドターキー アーカイブズの定価</Link></li>
              <li><Link href="/articles/dead-rabbit-teika/" className={linkCls}>デッド・ラビットの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/koval-rye-america-250-teika/" className={linkCls}>コーヴァル ライ アメリカ250の定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
