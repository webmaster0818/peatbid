import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-14 新規「御岳 ウイスキー」定価の受け皿（kw-expansion jpwhisky・深夜02時の回・手書き＝週次再生成の対象外）。
// tsunuki-whisky-teika・ryuka-whisky-teika と同じブランド別定価一覧の型。
// 価格は西酒造株式会社の PR TIMES（company 36237）の「価格」欄のみ（2026-12-14 確認・すべて税込・700ml）:
//   22 2023/11/28 THE FIRST EDITION 2023 ¥14,300 43%（2023/12/20 抽選開始）
//   26 2024/9/30 THE FIRST EDITION BOURBON BARRELS ¥14,300 43%（2024/10/1 抽選開始）
//   28 2025/3/19 JAPANESE SINGLE MALT WHISKY 御岳 2025 ¥14,300 43%（抽選 2025/3/13〜3/25）・46 で ISC 金賞
//   37 2026/3/9 THE FIRST EDITION 2025 MIZUNARA ¥16,500 43%（2026/3/9 抽選開始）
//   40 2026/4/7 SINGLE CASK STRENGTH 御岳 No.18 ¥33,000 55%・約576本予定（抽選 4/6〜4/9）
//   第三者が瓶詰めした掛け軸シリーズ・百世不磨・T&T TOYAMA・オーナーズカスク・日置（ブレンデッド）は表に入れない（価格の一次情報なし／別ブランド）。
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
const off = data.official as Record<string, string>;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const ok = (a: Agg | undefined): boolean => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const fetchedAt = Y["o2025"]?.fetched_at ?? "2026-12-14";
const rawN = Y["o2025"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "no18", name: "SINGLE CASK STRENGTH JAPANESE WHISKY 御岳 No.18", spec: "700ml・55%", n: "約576本（予定）", price: "33,000円", rel: "2026年4月（抽選）", src: "pr_no18" },
  { key: "mz2025", name: "御岳 THE FIRST EDITION 2025 MIZUNARA", spec: "700ml・43%", n: "—", price: "16,500円", rel: "2026年3月（抽選）", src: "pr_mizunara" },
  { key: "o2025", name: "JAPANESE SINGLE MALT WHISKY 御岳 2025", spec: "700ml・43%", n: "—", price: "14,300円", rel: "2025年3月（抽選）", src: "pr_2025" },
  { key: "b2024", name: "御岳 THE FIRST EDITION BOURBON BARRELS", spec: "700ml・43%", n: "—", price: "14,300円", rel: "2024年10月（抽選）", src: "pr_bourbon" },
  { key: "f2023", name: "御岳 THE FIRST EDITION 2023", spec: "700ml・43%", n: "—", price: "14,300円", rel: "2023年12月（抽選）", src: "pr_first" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "御岳 ウイスキーの定価｜御岳蒸留所（西酒造）のシングルモルト5本の価格とヤフオク落札額",
  description: "鹿児島の西酒造・御岳蒸留所のシングルモルト「御岳」の価格を、発売時のプレスリリースでまとめました。御岳 2025やTHE FIRST EDITIONは14,300円（税込）、MIZUNARAは16,500円、シングルカスクNo.18は33,000円です。",
  alternates: { canonical: "/articles/ontake-whisky-teika/" },
};

const faqs = [
  {
    q: "御岳 ウイスキーの定価はいくらですか？",
    a: "西酒造の発表では、JAPANESE SINGLE MALT WHISKY 御岳 2025、THE FIRST EDITION 2023、THE FIRST EDITION BOURBON BARRELSはいずれも700ml・43%で14,300円（税込）です。THE FIRST EDITION 2025 MIZUNARAは16,500円、SINGLE CASK STRENGTH 御岳 No.18は33,000円（55%）です。",
  },
  {
    q: "御岳 ウイスキーはどこで買えますか？",
    a: "これまでの5本は、いずれも西酒造の特設サイト「THE ONTAKE DISTILLERY WEB」での抽選販売として発表されています。抽選の時期は商品ごとに異なるため、新しい商品は西酒造の発表を確認してください。",
  },
  {
    q: "御岳と日置（Hioki）は同じウイスキーですか？",
    a: "別の商品です。日置は、御岳蒸留所のモルト原酒と西酒造日置蔵で熟成したグレーン原酒を合わせたブレンデッドウイスキーで、御岳はモルト原酒だけのシングルモルトです。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、御岳 2025の落札中央値は${ok(Y["o2025"]) ? yenFmt(Y["o2025"].median as number) : "—"}（${Y["o2025"]?.filtered_n ?? 0}件）でした。THE FIRST EDITION 2023は${range(Y["f2023"])}（${Y["f2023"]?.filtered_n ?? 0}件）です。`,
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
  { id: "teika", label: "1. 御岳 ウイスキーの価格一覧" },
  { id: "line", label: "2. 御岳蒸留所と各ボトルの違い" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function OntakeWhiskyTeikaPage() {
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
            <li><span className="text-foreground">御岳 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">御岳 ウイスキーの定価｜御岳蒸留所のシングルモルトの価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>御岳 2025・THE FIRST EDITION 2023・BOURBON BARRELSはいずれも14,300円（税込）</strong>です（700ml・43%）。</li>
              <li>ミズナラ樽で熟成した<strong>THE FIRST EDITION 2025 MIZUNARAは16,500円</strong>、一樽だけを瓶詰めした<strong>シングルカスク No.18は33,000円</strong>（55%）です。</li>
              <li>いずれも数量限定で、西酒造の「THE ONTAKE DISTILLERY WEB」で抽選販売されました。</li>
              <li>当サイトの集計では、御岳 2025の落札中央値は定価を下回っています（{fetchedAt}時点）。</li>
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

          <h2 id="teika">1. 御岳 ウイスキーの価格一覧</h2>
          <p>
            「御岳（おんたけ）」は、焼酎「宝山」などで知られる鹿児島県日置市の西酒造が、2019年に開いた御岳蒸留所で造るシングルモルトウイスキーです。西酒造がプレスリリースで価格を公表している御岳の商品を、新しい順に並べました。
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
            ※価格は西酒造株式会社のプレスリリース（PR TIMES）の「価格」欄の税込金額です。本数を公表しているのはNo.18（約576本予定）だけのため、ほかは「—」にしています（{off.checked_at}確認）。
          </p>
          <p>
            5本とも、西酒造の特設サイト「THE ONTAKE DISTILLERY WEB」での抽選販売として発表されました。通年で店頭に並ぶ定番品ではないため、発売後に手に入れる方法は、取扱いのある酒販店や二次流通が中心になります。
          </p>
          <p>
            このほか、オークションには御岳蒸留所の原酒を使った他社企画のボトル（掛け軸シリーズ、T&T TOYAMAのシングルカスク、オーナーズカスクなど）や、同じ蒸留所のブレンデッドウイスキー「日置（Hioki）」も出品されています。これらは西酒造の発表で価格を確認できないか、御岳の名を冠したシングルモルトではないため、この表には入れていません。
          </p>

          <h2 id="line">2. 御岳蒸留所と各ボトルの違い</h2>
          <p>
            西酒造のプレスリリースによると、御岳蒸留所は錦江湾と御岳（桜島）を望む標高約400メートルの高台にあり、毎分1,000リットル以上湧く天然軟水を仕込みに使っています。初留・再留とも蒸留釜のラインアームを上向きに設計し、軽くフルーティーな香味成分だけを取り出す造りを特長としています。
          </p>
          <p>
            最初の製品であるTHE FIRST EDITION 2023は、シェリー古樽で熟成した御岳蒸留所初のシングルモルトです。第2弾のBOURBON BARRELSは、ケンタッキーで選んだファーストフィルのバーボン樽で熟成させています。御岳 2025はシェリー樽版の第2弾で、ファーストフィルのソレラシェリーバットで熟成させたもので、ISCで金賞を受賞したと発表されています。
          </p>
          <p>
            THE FIRST EDITION 2025 MIZUNARAは、鏡板だけでなく樽全体にミズナラ材を使い、ニューポットの段階からミズナラ樽だけで熟成させた点が特長です。No.18は、5年熟成したソレラ・シェリー・バットの中から一樽だけを選び、加水・ブレンド・冷却ろ過をせずに瓶詰めしたシングルカスクで、熟成中に度数が上がった樽として紹介されています（最終55%）。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「御岳 ウイスキー」「御岳 シングルモルト」「ONTAKE ウイスキー」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本以上のセット、日置（ブレンデッド）、他社企画のボトル、オーナーズカスク、ラベルの傷など状態に難のある出品は除いています。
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
            件数が多いのは御岳 2025で、落札中央値は定価14,300円（税込）の半分程度です。同じ出品者がまとめて出品した例が多く、落札額は7,000円台に集中しています。THE FIRST EDITION 2023も6,000〜8,000円台が中心で、発売時の価格を上回る落札は確認できませんでした。
          </p>
          <p>
            BOURBON BARRELSは2件、MIZUNARAとNo.18は取得時点で該当する落札がありませんでした。抽選で入手した方が売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>西酒造株式会社「<a href={off.pr_first} className={linkCls} rel="noopener" target="_blank">御岳 THE FIRST EDITION 2023 12/20より抽選販売開始</a>」（PR TIMES・2023年11月28日）</li>
            <li>西酒造株式会社「<a href={off.pr_bourbon} className={linkCls} rel="noopener" target="_blank">御岳 THE FIRST EDITION BOURBON BARRELS 10/1 11時より抽選販売開始</a>」（PR TIMES・2024年9月30日）</li>
            <li>西酒造株式会社「<a href={off.pr_2025} className={linkCls} rel="noopener" target="_blank">JAPANESE SINGLE MALT WHISKY 御岳 2025 抽選販売開始</a>」（PR TIMES・2025年3月19日）・「<a href={off.pr_isc} className={linkCls} rel="noopener" target="_blank">ISCで御岳 2025が金賞を受賞</a>」</li>
            <li>西酒造株式会社「<a href={off.pr_mizunara} className={linkCls} rel="noopener" target="_blank">御岳 THE FIRST EDITION 2025 MIZUNARA を発売</a>」（PR TIMES・2026年3月9日）</li>
            <li>西酒造株式会社「<a href={off.pr_no18} className={linkCls} rel="noopener" target="_blank">SINGLE CASK STRENGTH JAPANESE WHISKY 御岳 を発表</a>」（PR TIMES・2026年4月7日）・「<a href={off.pr_hioki} className={linkCls} rel="noopener" target="_blank">日置(Hioki) 700mlボトルを出荷開始</a>」（2026年3月23日）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/tsunuki-whisky-teika/" className={linkCls}>津貫 ウイスキー（本坊酒造）の定価</Link></li>
              <li><Link href="/articles/kanosuke-kaitori/" className={linkCls}>嘉之助の買取相場</Link></li>
              <li><Link href="/articles/ryuka-whisky-teika/" className={linkCls}>琉歌 ウイスキーの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
