import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-12 新規「アードベッグ 15年」定価の受け皿（kw-expansion whisky-lab・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は PR TIMES の MHD モエ ヘネシー ディアジオ／モエ ヘネシー ジャパンのリリースのみ（2026-12-12 確認）:
//   ① 000000819.000006986（2025/8/4）アードベッグ アンソロジー 15年 ベヒルズ・テール＝700ml・46度・バーボン樽（デザイナーカスク）・
//      希望小売価格 22,000円（税別）/24,200円（税込）・コミッティーストア先行受注 2025/8/7・一般 2025/8/26〜・数量限定・アンソロジー第3弾（最終章）。
//   ② 000000920.000006986（2026/9/2）アードベッグ トゥルーダーニッシュ15年＝700ml・48.8%・バーボン樽/チャー新樽/オロロソ・シェリー樽・
//      希望小売価格「未定」・2027年春予定・定番（コアレンジ）＝価格は書かない。
//   ③ 000000903.000006986（2026/7/6）アードベッグ レアカスク No.20080＝700ml・56.8%・バーボン樽→PXシェリー樽・15年熟成・日本限定・
//      希望小売価格 100,000円（税別）/110,000円（税込）・2026/7/22 コミッティーストア限定抽選。本数はリリースに記載なし＝書かない。
//   第1弾 /articles/ardbeg-harpys-tale/（13年）・第2弾 /articles/ardbeg-unicorns-tale/（14年）は既存。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。3本セット・独立瓶詰め（ハンターレイン等）・旧ボトルは除外。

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
const ya = Y["a15"];
const yr = Y["rc"];
const medA = ok(ya) ? yenFmt(ya.median as number) : null;
const fetchedAt = ya?.fetched_at ?? "2026-12-12";

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "アードベッグ 15年の定価｜アンソロジー 15年 22,000円（税別）・トゥルーダーニッシュ15年・レアカスクとヤフオクの落札",
  description: "アードベッグの15年熟成は、アンソロジー 15年 ベヒルズ・テール（2025年・希望小売価格22,000円税別）、2027年春発売予定の定番トゥルーダーニッシュ15年（価格未定）、日本限定のレアカスク No.20080（100,000円税別）があります。各リリースの価格とヤフオクの落札額をまとめています。",
  alternates: { canonical: "/articles/ardbeg-15-teika/" },
};

const faqs = [
  {
    q: "アードベッグ 15年の定価はいくらですか？",
    a: "15年熟成の商品は複数あります。2025年発売の「アードベッグ アンソロジー 15年 ベヒルズ・テール」は希望小売価格22,000円（税別）／24,200円（税込）、2026年7月の日本限定「アードベッグ レアカスク No.20080」は100,000円（税別）／110,000円（税込）です（いずれも MHD モエ ヘネシー ディアジオ／モエ ヘネシー ジャパンのリリース）。",
  },
  {
    q: "定番の15年はありますか？",
    a: "2026年9月2日のリリースで、ブランド初の定番15年熟成「アードベッグ トゥルーダーニッシュ15年」が2027年春に日本発売予定と発表されました。700ml・48.8%で、希望小売価格はリリースの時点で「未定」です。",
  },
  {
    q: "アンソロジー 15年はどんなウイスキーですか？",
    a: "リリースでは、アンソロジー コレクションの第3弾で最終章とされています。自然乾燥させた樽を長時間トーストし、短時間でチャーを施したデザイナーバーボンカスクで15年熟成した、700ml・46度の数量限定品です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: ya && ok(ya)
      ? `当サイトが ${fetchedAt} に集計したアンソロジー 15年の落札中央値は${medA}（n=${ya.filtered_n}件）でした。`
      : `当サイトの集計（${fetchedAt}）では、アンソロジー 15年の単品は${ya?.filtered_n ?? 0}件（範囲${range(ya)}）で、20件に届かないため中央値は出していません。`,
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
  { id: "teika", label: "1. アードベッグの15年熟成と定価" },
  { id: "anthology", label: "2. アンソロジー 15年 ベヒルズ・テール" },
  { id: "trudernish", label: "3. 定番のトゥルーダーニッシュ15年（2027年春予定）" },
  { id: "souba", label: "4. ヤフオクでの落札" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function Ardbeg15TeikaPage() {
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
            <li><span className="text-foreground">アードベッグ 15年の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">アードベッグ 15年の定価｜アンソロジー 15年・トゥルーダーニッシュ15年・レアカスクの希望小売価格</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>アンソロジー 15年 ベヒルズ・テール（2025年8月発売・数量限定）の希望小売価格は<strong>22,000円（税別）／24,200円（税込）</strong>です。</li>
              <li>定番の「トゥルーダーニッシュ15年」は2027年春に発売予定で、希望小売価格は2026年9月の発表時点で未定です。</li>
              <li>日本限定の「レアカスク No.20080」（15年熟成）は100,000円（税別）／110,000円（税込）です。</li>
              <li>ヤフオクのアンソロジー 15年の単品は{ya?.filtered_n ?? 0}件（{range(ya)}）で、20件に届かないため中央値は出していません。</li>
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

          <h2 id="teika">1. アードベッグの15年熟成と定価</h2>
          <p>
            「アードベッグ 15年」という名前の定番品は、{off.checked_at}時点ではまだ発売されていません。
            日本で発表された15年熟成の商品は次の3つで、価格はいずれも輸入元（MHD モエ ヘネシー ディアジオ／モエ ヘネシー ジャパン）が PR TIMES で配信したリリースの記載です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>熟成樽</th><th>希望小売価格</th><th>発売</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>アンソロジー 15年 ベヒルズ・テール</strong></td><td>700ml・46度</td><td>バーボン樽（デザイナーカスク）</td><td>22,000円（税別）<br />24,200円（税込）</td><td>2025/8/26〜一般発売・数量限定</td></tr>
                <tr><td><strong>トゥルーダーニッシュ15年</strong></td><td>700ml・48.8%</td><td>バーボン樽、チャーを施した新樽、オロロソ・シェリー樽</td><td>未定</td><td>2027年春予定・定番</td></tr>
                <tr><td><strong>レアカスク No.20080</strong></td><td>700ml・56.8%</td><td>バーボン樽→PXシェリー樽</td><td>100,000円（税別）<br />110,000円（税込）</td><td>2026/7/22〜コミッティーストア限定抽選・日本限定</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※各リリース（2025/8/4・2026/9/2・2026/7/6）より（{off.checked_at}確認）。販売本数はいずれのリリースにも記載がないため掲載していません。
          </p>
          <p>
            レアカスク No.20080は、2010年3月2日に蒸留した原酒をバーボン樽で熟成した後、PXシェリー樽に移した一樽をボトリングした日本限定品です。
            コミッティーストアでの抽選のほか、2026年7月下旬から全国のエンバシー店に限定配荷と案内されています。
          </p>

          <h2 id="anthology">2. アンソロジー 15年 ベヒルズ・テール</h2>
          <p>
            「アンソロジー コレクション」は、蒸留所にとって新しい樽の種類で熟成させた実験的なシングルモルトのシリーズです。
            ベヒルズ・テールはその第3弾で、リリースでは「最終章」とされています。
            自然乾燥させた樽を丁寧に長時間トーストし、短時間でチャーを施したデザイナーバーボンカスクで15年熟成しました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>アンソロジー コレクション</th><th>熟成年数・度数</th><th>希望小売価格（税別）</th></tr>
              </thead>
              <tbody>
                <tr><td>第1弾 <Link href="/articles/ardbeg-harpys-tale/" className={linkCls}>ハーピーズ・テール</Link>（2023年）</td><td>13年・46度</td><td>19,000円</td></tr>
                <tr><td>第2弾 <Link href="/articles/ardbeg-unicorns-tale/" className={linkCls}>ユニコーンズ・テール</Link>（2024年）</td><td>14年・46度</td><td>21,500円</td></tr>
                <tr><td><strong>第3弾 ベヒルズ・テール</strong>（2025年）</td><td>15年・46度</td><td><strong>22,000円</strong></td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※第1弾・第2弾は当サイトの各ページ（各リリースの記載）より。</p>
          <p>
            3本とも700ml・46度で、熟成年数が1年ずつ長くなっています。希望小売価格（税別）も19,000円→21,500円→22,000円と上がっています。
            先行受注はアードベッグ コミッティーストアで2025年8月7日に始まり、全国の酒類販売店では8月26日から順次発売されました。
          </p>

          <h2 id="trudernish">3. 定番のトゥルーダーニッシュ15年（2027年春予定）</h2>
          <p>
            2026年9月2日のリリースで、アードベッグはコアレンジ（定番品）のパッケージを刷新するとともに、ブランド初の定番15年熟成「アードベッグ トゥルーダーニッシュ15年」を2027年春に日本で発売すると発表しました。
            名前は蒸留所近くのアイラ島南東部の古い集落に由来し、2026年のサンフランシスコ・ワールド・スピリッツ・コンペティションでダブルゴールドを受賞したとされています。
            希望小売価格は発表時点で「未定」のため、当サイトでは価格が公表された時点で追記します。
          </p>
          <p>
            年数表記のない定番品の相場は<Link href="/articles/ardbeg-nv-kaitori/" className={linkCls}>アードベッグ（年代表記なし）の買取価格</Link>、ウーガダールは<Link href="/articles/ardbeg-uigeadail-kaitori/" className={linkCls}>アードベッグ ウーガダールの買取価格</Link>にまとめています。
          </p>

          <h2 id="souba">4. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「アードベッグ ベヒルズ」「アードベッグ アンソロジー 15」「アードベッグ 15年」で検索し、重複を除いた{ya?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            アンソロジー13年・14年との3本セット、ハンターレインなど独立瓶詰めの15年、1970年代の旧ボトルは別の商品として除いています。
            年数を「14年」と誤って記載したベヒルズ・テールの出品は、商品名で同じ商品と判断して含めました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {ya && (
                  <tr>
                    <td><strong>アンソロジー 15年 ベヒルズ・テール</strong>（700ml・46度）</td>
                    <td>{medA ?? "データ不足（n<20）"}</td>
                    <td>n={ya.filtered_n}件</td>
                    <td>{range(ya)}</td>
                    <td>{fmtDate(ya.end_date_from)}〜{fmtDate(ya.end_date_to)}</td>
                  </tr>
                )}
                {yr && (
                  <tr>
                    <td>レアカスク No.20080（700ml）</td>
                    <td>データ不足（n&lt;20）</td>
                    <td>n={yr.filtered_n}件</td>
                    <td>{range(yr)}</td>
                    <td>{fmtDate(yr.end_date_from)}〜{fmtDate(yr.end_date_to)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満のため中央値は出していません。
          </p>
          <p>
            アンソロジー 15年の落札は{range(ya)}で、税込の希望小売価格（24,200円）を下回る水準でした。
            一方、レアカスク No.20080は件数が少ないものの、落札額が税込の希望小売価格（110,000円）を上回る出品がありました。
            同じ15年熟成でも、数量限定の出方や流通量によって希望小売価格との差は大きく異なります。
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
            <li>MHD モエ ヘネシー ディアジオ「<a href={off.prtimes_anthology15} className={linkCls} rel="noopener" target="_blank">「アードベッグ アンソロジー 15年 ベヒルズ・テール」2025年8月7日（木）コミッティースペシャルライブにて先行受注 2025年8月26日（火）より一般発売開始</a>」（2025/8/4・PR TIMES・{off.checked_at}確認）</li>
            <li>モエ ヘネシー ジャパン「<a href={off.prtimes_trudernish} className={linkCls} rel="noopener" target="_blank">アードベッグ、コアレンジのパッケージデザインを刷新…新たな定番、15年熟成「アードベッグ トゥルーダーニッシュ15年」も登場</a>」（2026/9/2・PR TIMES・{off.checked_at}確認）</li>
            <li>モエ ヘネシー ジャパン「<a href={off.prtimes_rarecask} className={linkCls} rel="noopener" target="_blank">アードベッグ史に刻まれた“一樽”が、日本限定で登場「アードベッグ レアカスク No.20080」</a>」（2026/7/6・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{ya?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ardbeg-unicorns-tale/" className={linkCls}>アードベッグ ユニコーンズ・テールの定価</Link></li>
              <li><Link href="/articles/ardbeg-harpys-tale/" className={linkCls}>アードベッグ ハーピーズ・テールの定価</Link></li>
              <li><Link href="/articles/ardbeg-17-kaitori/" className={linkCls}>アードベッグ 17年の買取価格</Link></li>
              <li><Link href="/articles/ardbeg-nv-kaitori/" className={linkCls}>アードベッグ（年代表記なし）の買取価格</Link></li>
              <li><Link href="/articles/ardnahoe-5-teika/" className={linkCls}>アードナッホー 5年の値段</Link></li>
              <li><Link href="/articles/ardbeg-10-cask-strength-teika/" className={linkCls}>アードベッグ 10年 カスクストレングスの定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
