import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-14 新規「高藏 ウイスキー」定価の受け皿（kw-expansion jpwhisky・20時の回・手書き＝週次再生成の対象外）。
// yabu-whisky-teika・shindo-whisky-teika と同じブランド別定価一覧の型。
// 価格は明利酒類の一次情報のみ（2026-12-14 確認）:
//   PR TIMES 000000078.000025633（2026/9/2）＝高藏 the First 700ml・48%・希望小売価格 12,100円（税込）・5,800本／CASK STRENGTH 61%・16,500円（税込）・500本・発売 10/16。
//   PR TIMES 000000055.000025633（2024/8/19）＝PURE MALT PLUM WINE CASK FINISH 700ml 46% 小売価格 4,500円（税別）・2024/10/1／MIZUNARA 6,000円（税別）・2024年冬以降／REBORN 200ml 50% 3,200円（税別）5,730本。
//   公式オンラインショップ shop.meirishurui.com（products/*.js）＝the First 12,100円 在庫あり・CS 16,500円「販売終了」・PLUM 700ml 4,950円・MIZUNARA 700ml 6,600円・200ml 1,870円/2,090円（税込）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。セット・200mlは除外。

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
const fetchedAt = Y["first"]?.fetched_at ?? "2026-12-14";
const rawN = Y["first"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "first", name: "高藏 the First", spec: "700ml・48%", n: "5,800本", price: "12,100円", rel: "2026年10月16日", src: "pr26" },
  { key: "firstcs", name: "高藏 the First CASK STRENGTH", spec: "700ml・61%", n: "500本", price: "16,500円", rel: "2026年10月16日", src: "pr26" },
  { key: "plum", name: "TAKAZO PURE MALT PLUM WINE CASK FINISH（REBORN）", spec: "700ml・46%", n: "—", price: "4,950円（税抜4,500円）", rel: "2024年10月1日", src: "shop_plum" },
  { key: "mizu", name: "TAKAZO PURE MALT MIZUNARA CASK FINISH（REBORN）", spec: "700ml・46%", n: "—", price: "6,600円（税抜6,000円）", rel: "2024年冬以降", src: "shop_mizu" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "高藏 ウイスキーの定価｜高藏 the Firstは12,100円・カスクストレングス16,500円（税込）",
  description: "茨城県水戸市・明利酒類の高藏蒸留所のウイスキーの価格を、メーカーの発表と公式ショップでまとめました。初のシングルモルト「高藏 the First」は希望小売価格12,100円、CASK STRENGTHは16,500円（税込・700ml）です。REBORNシリーズとヤフオクの落札額も掲載。",
  alternates: { canonical: "/articles/takazo-whisky-teika/" },
};

const faqs = [
  {
    q: "高藏 ウイスキーの定価はいくらですか？",
    a: "明利酒類の発表では、高藏 the First（700ml・48%）の希望小売価格は12,100円（税込）、CASK STRENGTH（700ml・61%）は16,500円（税込）です。ピュアモルトのREBORNシリーズ（700ml・46%）は、公式オンラインショップでプラムワインカスクが4,950円、ミズナラカスクが6,600円（税込）です。",
  },
  {
    q: "高藏 the Firstはいつ発売されましたか？",
    a: "2026年10月16日に、公式オンラインショップと水戸の直売所「別春館」で発売されました。限定本数はスタンダードが5,800本、CASK STRENGTHが500本です。",
  },
  {
    q: "どこで造られていますか？",
    a: "茨城県水戸市の明利酒類の敷地にある高藏蒸留所です。2022年に約60年ぶりにウイスキー造りを再開しました。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、the First（48%）が${range(Y["first"])}（${Y["first"]?.filtered_n ?? 0}件）、CASK STRENGTHが${range(Y["firstcs"])}（${Y["firstcs"]?.filtered_n ?? 0}件）でした。いずれも20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. 高藏蒸留所のウイスキーの価格" },
  { id: "line", label: "2. the First と REBORN シリーズの違い" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function TakazoWhiskyTeikaPage() {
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
            <li><span className="text-foreground">高藏 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">高藏 ウイスキーの定価｜高藏 the First・REBORNシリーズの価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>高藏 the Firstは希望小売価格12,100円（税込）</strong>です（700ml・48%・5,800本）。</li>
              <li><strong>高藏 the First CASK STRENGTHは16,500円（税込）</strong>です（700ml・61%・500本）。公式オンラインショップでは販売終了と表示されています。</li>
              <li>ピュアモルトのREBORNシリーズ（700ml・46%）は、プラムワインカスクが4,950円、ミズナラカスクが6,600円（いずれも税込）です。</li>
              <li>価格は明利酒類の発表と公式オンラインショップの表示です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 高藏蒸留所のウイスキーの価格</h2>
          <p>
            「高藏（たかぞう）ウイスキー」は、茨城県水戸市の明利酒類が2022年に約60年ぶりに再開した高藏蒸留所のウイスキーです。2026年10月16日に、蒸留所初のシングルモルト「高藏 the First」が発売されました。メーカーの発表と公式オンラインショップで確認できた700mlボトルの価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>価格（税込）</th><th>発売</th></tr>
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
            ※the Firstの2種類は明利酒類の発表（PR TIMES・2026年9月2日）の希望小売価格、REBORNシリーズは2024年8月19日の発表の小売価格（税別）と、公式オンラインショップの販売価格（税込）です（{off.checked_at}確認）。
          </p>
          <p>
            the Firstの発売日には、公式オンラインショップ（12時）と水戸の直売所「別春館」（9時半）で販売が始まりました。発表では、明利酒類・高藏蒸留所による直販は限定本数とされています。12月14日時点の公式オンラインショップでは、the Firstは購入できる表示、CASK STRENGTHは「販売終了いたしました」の表示でした。
          </p>
          <p>
            このほか、公式オンラインショップでは200mlのピュアモルト（PLUM WINE CASK FINISH 1,870円・MIZUNARA CASK FINISH 2,090円、いずれも46%・税込）も扱われています。2024年10月には、ニューボーン1年の「高藏 REBORN」（200ml・50%・小売価格3,200円〔税別〕・5,730本）も出ていました。
          </p>

          <h2 id="line">2. the First と REBORN シリーズの違い</h2>
          <p>
            the Firstは、2022年の蒸留再開後に水戸市の高藏蒸留所で発酵・蒸留・熟成したモルト原酒だけで造られた、蒸留所初のジャパニーズシングルモルトです。百年梅酒を熟成した「プラムワインカスク」をメインに、バーボンカスク、ピノ・デ・シャラントカスクで3年熟成させた原酒をヴァッティングしています。CASK STRENGTHは同じヴァッティング原酒を加水せずに瓶詰めしたものです。
          </p>
          <p>
            REBORNシリーズは、2024年に発売された「ピュアモルトウイスキー」です。プラムワイン樽の原酒を構成原酒の一つとしてブレンドしたPLUM WINE CASK FINISHと、ミズナラ樽のファーストフィルを使ったMIZUNARA CASK FINISHがあります。the Firstとは種類（シングルモルトかピュアモルトか）と価格帯がはっきり分かれています。
          </p>
          <p>
            明利酒類によると、ウイスキー造りは1952年に創立者の加藤高藏が始めましたが、1959年の火災で途絶えました。2026年からは独自開発のウイスキー酵母「T310」を仕込みに使い始めたと説明されています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「高藏 ウイスキー」「高藏 the First」「TAKAZO ウイスキー」「高蔵 ウイスキー」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました（「高藏 the First」の検索結果には別の銘柄が多く含まれます）。2本以上のセット、200ml、空瓶は除き、タイトルの名称と度数でボトルを分けています。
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
            the Firstは発売から2か月ほどで、落札は数件にとどまります。48%のスタンダードは5,000円台〜9,000円で、税込の希望小売価格12,100円を下回っていました。CASK STRENGTHは1件だけで、希望小売価格16,500円を上回る額でした。
          </p>
          <p>
            REBORNシリーズの700mlは、プラムワインカスク・ミズナラカスクともに公式の販売価格を下回る落札が中心です。いずれも件数が20件に届かないため、中央値は出していません。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>明利酒類「<a href={off.pr26} className={linkCls} rel="noopener" target="_blank">約60年ぶりに復活した高藏蒸留所、初のシングルモルト「高藏 the First」を、10月16日(金)に発売。</a>」（PR TIMES・2026年9月2日）</li>
            <li>明利酒類「<a href={off.pr24} className={linkCls} rel="noopener" target="_blank">高藏蒸留所から「高藏REBORN」を始め、「PURE MALT」シリーズが発売</a>」（PR TIMES・2024年8月19日）</li>
            <li>明利酒類 公式オンラインショップ「<a href={off.shop_page} className={linkCls} rel="noopener" target="_blank">高藏蒸留所</a>」「<a href={off.shop_first} className={linkCls} rel="noopener" target="_blank">高藏 the First</a>」「<a href={off.shop_cs} className={linkCls} rel="noopener" target="_blank">the First CASK STRENGTH</a>」「<a href={off.shop_plum} className={linkCls} rel="noopener" target="_blank">PLUM WINE CASK FINISH</a>」「<a href={off.shop_mizu} className={linkCls} rel="noopener" target="_blank">MIZUNARA CASK FINISH</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/hinomaru-whisky-hitachino-teika/" className={linkCls}>日の丸ウイスキー（茨城・木内酒造）の定価</Link></li>
              <li><Link href="/articles/yabu-whisky-teika/" className={linkCls}>養父 ウイスキーの定価</Link></li>
              <li><Link href="/articles/maoi-whisky-teika/" className={linkCls}>馬追 ウイスキー（馬追蒸溜所）の定価</Link></li>
              <li><Link href="/articles/shindo-whisky-teika/" className={linkCls}>SHINDO（新道蒸溜所）の定価</Link></li>
              <li><Link href="/articles/hidatakayama-whisky-teika/" className={linkCls}>飛騨高山 ウイスキー（飛騨高山蒸溜所）の定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
