import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-11 新規「SOGAINI（ソガイニ）」定価の受け皿（kw-expansion whisky-lab・20時の回〔12/10分の再実行〕・手書き＝週次再生成の対象外）。
// 価格は製造元・サクラオブルワリーアンドディスティラリーの PR TIMES のみ（2026-12-11 確認）:
//   2025/8/4 発表：ブレンデッドジャパニーズウイスキー SOGAINI 700ml・40%・参考小売価格 2,000円（税別）・2025/10/1 全国発売。
//   自社で発酵・蒸留・熟成したモルトとグレーンのみ・日本洋酒酒造組合の表示基準に準拠・桜尾／戸河内の2つの貯蔵庫の原酒・名前＝広島の方言「そんなに」。
//   2026/7/6 発表：缶グラス付き 2026/9/10 数量限定（ボトルは同じ 700ml・40%・2,000円税別）。
//   税込は当サイト計算（×1.1）。ヤフオクは n=8＝中央値なし・範囲のみ（缶グラス付き・セット・他銘柄の同梱は除外）。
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
const fetchedAt = y?.fetched_at ?? "2026-12-11";

const P_EX = 2000; // 参考小売価格（税別）
const P_IN = 2200; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "SOGAINI（ソガイニ）ウイスキーの定価｜参考小売価格2,000円（税別）とヤフオクの落札額",
  description: "サクラオブルワリーアンドディスティラリーの「ブレンデッドジャパニーズウイスキー SOGAINI」（700ml・40%）の定価は、参考小売価格2,000円（税別）です。2025年10月の発売、原酒と貯蔵庫、缶グラス付きの限定品、ヤフオクでの落札額をまとめています。",
  alternates: { canonical: "/articles/sogaini-whisky-teika/" },
};

const faqs = [
  {
    q: "SOGAINIの定価はいくらですか？",
    a: `製造元のサクラオブルワリーアンドディスティラリーの発表では、ブレンデッドジャパニーズウイスキー SOGAINI（700ml・40%）の参考小売価格は${yenFmt(P_EX)}（税別）です。消費税10%を加えると${yenFmt(P_IN)}になります（税込額は当サイトの計算）。`,
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した単品の落札中央値は${med}（n=${y.filtered_n}件）でした。`
      : `当サイトが ${fetchedAt} に確認した単品の落札は${y?.filtered_n ?? 0}件で、金額は${range(y)}でした。20件に届かないため中央値は出していません。`,
  },
  {
    q: "SOGAINIはジャパニーズウイスキーですか？",
    a: "製造元の発表では、自社で発酵・蒸留・熟成したモルトウイスキーとグレーンウイスキーのみを使用し、日本洋酒酒造組合のジャパニーズウイスキーの表示基準に合致した製品と説明されています。原料原産地名は「国内製造（グレーンウイスキー、モルトウイスキー）」です。",
  },
  {
    q: "「SOGAINI」とはどういう意味ですか？",
    a: "製造元の発表によると、広島の方言で「そんなに」を意味します。品質・香り・味わい・技術・買い求めやすさなど、利用者の願いを「そんなに」詰め込んだ商品という意味が込められています。",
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
  { id: "teika", label: "1. SOGAINIの定価と商品情報" },
  { id: "genshu", label: "2. 原酒と2つの貯蔵庫" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function SogainiWhiskyTeikaPage() {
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
            <li><span className="text-foreground">SOGAINIの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">SOGAINI（ソガイニ）の定価｜参考小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>SOGAINIの参考小売価格は<strong>700ml {yenFmt(P_EX)}（税別）</strong>です（製造元 2025年8月4日発表・2025年10月1日全国発売）。</li>
              <li>2026年9月10日には「SOGAINI缶グラス」付きの数量限定品が発売されました。ボトルの容量・度数・参考小売価格は通常品と同じです。</li>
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

          <h2 id="teika">1. SOGAINIの定価と商品情報</h2>
          <p>
            SOGAINIは、広島県廿日市市のサクラオブルワリーアンドディスティラリーが2025年10月1日に全国で発売したブレンデッドジャパニーズウイスキーです。
            製造元の発表では、国内に流通するジャパニーズウイスキーには高額なシングルモルトが多く、手頃なブレンデッドの選択肢が少ないことから開発したと説明されています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>ブレンデッドジャパニーズウイスキー SOGAINI</td></tr>
                <tr><th>容量・度数</th><td>700ml（瓶）・40%</td></tr>
                <tr><th>参考小売価格</th><td>{yenFmt(P_EX)}（税別）／税込 {yenFmt(P_IN)}（当サイト計算）</td></tr>
                <tr><th>原材料名</th><td>モルト、グレーン</td></tr>
                <tr><th>原料原産地名</th><td>国内製造（グレーンウイスキー、モルトウイスキー）</td></tr>
                <tr><th>発売</th><td>2025年10月1日（全国）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※サクラオブルワリーアンドディスティラリー「ブレンデッドジャパニーズウイスキーSOGAINI新発売」（PR TIMES・2025年8月4日）より（{off.checked_at}確認）。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>発売</th><th>参考小売価格（税別）</th><th>付属品</th></tr>
              </thead>
              <tbody>
                <tr><td>SOGAINI（通常品）</td><td>2025年10月1日</td><td>2,000円</td><td>—</td></tr>
                <tr><td>SOGAINI（缶グラス付き）</td><td>2026年9月10日・数量限定</td><td>2,000円</td><td>350ml缶と同じ容量の缶形グラス</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※缶グラス付きは同社の2026年7月6日の発表より。発売1周年の記念品で、ボトルは700ml・40%です。</p>

          <h2 id="genshu">2. 原酒と2つの貯蔵庫</h2>
          <p>
            製造元の発表では、SOGAINIは自社で発酵・蒸留・熟成したモルトウイスキーとグレーンウイスキーだけを使用し、日本洋酒酒造組合のジャパニーズウイスキーの表示基準に準拠しています。
            ブレンデッドの中でもモルトの比率が高く、バニラのような甘い香りにチョコレートのような甘味と熟した柑橘を思わせる酸味が広がると説明されています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>貯蔵庫</th><th>所在地</th><th>発表資料の紹介</th></tr>
              </thead>
              <tbody>
                <tr><td>桜尾貯蔵庫</td><td>広島県廿日市市桜尾</td><td>瀬戸内海に面した貯蔵庫</td></tr>
                <tr><td>戸河内貯蔵庫</td><td>広島県山県郡安芸太田町戸河内</td><td>中国山地の豊かな自然に囲まれた貯蔵庫</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            2つの貯蔵庫の原酒を使い、それぞれの個性が感じられる味わいに仕上げたと説明されています。
            同社はモルトとグレーンの両方を自社で造れる数少ない企業の一つとして、その強みを生かして参考小売価格2,000円（税別）以下を実現したと発表しています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「SOGAINI」「ソガイニ」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            2〜14本のセット、缶グラスだけの出品、缶グラス付きの限定品、ほかの銘柄と一緒の出品を除いた700mlの単品を集計しています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>SOGAINI</strong>（700ml・40%）</td>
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
            単品の落札は{range(y)}で、税込換算の参考小売価格（{yenFmt(P_IN)}）を上回ったものは2,350円の1件でした。
            単品よりも2本以上のセットでの出品が多く、1本あたりの価格が低いため、売る場合はほかのお酒とまとめて査定に出すほうが、送料や手数料の負担を抑えやすくなります。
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
            <li>株式会社サクラオブルワリーアンドディスティラリー「<a href={off.pr_2025} className={linkCls} rel="noopener" target="_blank">国産原酒を100％使用した「新ブランド」ブレンデッドジャパニーズウイスキーSOGAINI新発売</a>」（PR TIMES・2025年8月4日、{off.checked_at}確認）</li>
            <li>同「<a href={off.pr_2026} className={linkCls} rel="noopener" target="_blank">「SOGAINI缶グラス」付き、ブレンデッドジャパニーズウイスキーSOGAINI 9月10日より数量限定発売</a>」（PR TIMES・2026年7月6日）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/mars-whisky-shinshu-teika/" className={linkCls}>マルスウイスキー 信州の定価</Link></li>
              <li><Link href="/articles/nikka-frontier-teika/" className={linkCls}>ニッカ フロンティアの定価</Link></li>
              <li><Link href="/articles/akashi-whisky/" className={linkCls}>あかし ウイスキーの定価</Link></li>
              <li><Link href="/articles/cutty-sark-prohibition-teika/" className={linkCls}>カティサーク プロヒビションの定価</Link></li>
              <li><Link href="/articles/togouchi-misty-teika/" className={linkCls}>戸河内 MISTYの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
