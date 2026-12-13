import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-08 新規「嘉之助 アーティストエディション」受け皿（kw-expansion whisky777・深夜04時の回・手書き＝週次再生成の対象外）。
// 事実は 共同通信PRワイヤー 202604237981（2026/4/23・小正嘉之助蒸溜所）のみ：
//   #005「水」＝2026/6/10（水）特約店限定発売・50%・700ml・価格 16,500円（税込）・ミズナラ樽3種＋ピート原酒・スローディリューション・ラベル アレクサンダー・コリ・ジラード・販売 小正醸造「蔵の師魂」特約酒販店・シリーズ最終作。
//   同リリース末尾「これまで発表したアーティストエディション全4種」＝#001 木 2022年3月（終売）平澤まりこ／#002 火 2023年3月（終売）八木夕菜／#003 土 2024年6月（終売）金井志人／#004 金 2025年6月発売・15,000円（税区分の記載なし）湯浅景子。
//   #001〜#003 の価格、#001〜#004 の度数・容量はリリースに記載なし＝書かない（ヤフオク出品タイトルの「700ml 50%」は集計条件にだけ使う）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視。エディション番号を #／＃／♯／No. 付きか「00n」で判定し、別番号を含むタイトル・セットは除外）のみ。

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
const fetchedAt = Y["005"]?.fetched_at ?? "2026-12-08";
const totalRaw = Y["005"]?.raw_n ?? 0;

const EDS = [
  { key: "001", no: "#001", el: "木（もく）", rel: "2022年3月", status: "終売", artist: "平澤まりこ（イラストレーター）", price: "記載なし", cask: "ノンピート麦芽。アメリカンホワイトオークの焼酎リチャー樽熟成原酒を厳選してヴァッティング" },
  { key: "002", no: "#002", el: "火（か）", rel: "2023年3月", status: "終売", artist: "八木夕菜（アーティスト）", price: "記載なし", cask: "ペドロ・ヒメネスシェリー樽原酒がキーモルト。ノンピート麦芽" },
  { key: "003", no: "#003", el: "土（ど）", rel: "2024年6月", status: "終売", artist: "金井志人（染色家）", price: "記載なし", cask: "焼酎リチャー樽原酒を軸に、バーボン樽・赤ワイン樽原酒をブレンドし、奄美大島の黒糖焼酎樽で後熟。ピート原酒をアクセントに" },
  { key: "004", no: "#004", el: "金（ごん）", rel: "2025年6月", status: "—", artist: "湯浅景子（アーティスト／画家）", price: "15,000円（税区分の記載なし）", cask: "ノンピート麦芽のみ。スピリッツスチル2由来の原酒に、3回蒸留のバーボン樽原酒を加える" },
  { key: "005", no: "#005", el: "水（すい）", rel: "2026年6月10日", status: "特約店限定", artist: "アレクサンダー・コリ・ジラード", price: "16,500円（税込）", cask: "3種のミズナラ樽熟成原酒がキーモルト。アンピート原酒とピート原酒を重ね、スローディリューションで加水" },
];
const P005 = 16500;

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "嘉之助 アーティストエディションの価格｜#001〜#005の発売年月・定価とヤフオク落札額",
  description: "嘉之助シングルモルト アーティストエディションは五行（木・火・土・金・水）をテーマにした全5作の限定シリーズです。最終作 #005「水」は2026年6月10日発売・700ml・50%・16,500円（税込）。各エディションの発売年月・価格と、ヤフオクの落札額をまとめています。",
  alternates: { canonical: "/articles/kanosuke-artist-edition/" },
};

const faqs = [
  {
    q: "嘉之助 アーティストエディション #005 の定価はいくらですか？",
    a: `小正嘉之助蒸溜所が2026年4月23日に発表したリリースでは、#005「水」は700ml・50%で${yenFmt(P005)}（税込）です。2026年6月10日から、小正醸造「蔵の師魂」特約酒販店で限定販売されています。`,
  },
  {
    q: "#001〜#004の価格はわかりますか？",
    a: "同じリリースのシリーズ紹介では、#004「金」が2025年6月発売・15,000円と書かれています（税込か税抜かの記載はありません）。#001〜#003の価格は記載がないため、当サイトでは掲載していません。",
  },
  {
    q: "アーティストエディションは何作ありますか？",
    a: "五行思想の木・火・土・金・水に対応した全5作で、2026年発売の#005「水」がシリーズ最終作と発表されています。#001〜#003は2026年4月時点で終売です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: ok(Y["005"])
      ? `当サイトが ${fetchedAt} に集計した単品の落札中央値は、#005が${yenFmt(Y["005"].median as number)}（${Y["005"].filtered_n}件）、#003が${ok(Y["003"]) ? yenFmt(Y["003"].median as number) : "—"}でした。件数が20件未満の#001・#002・#004は範囲のみ掲載しています。`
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
  { id: "list", label: "1. アーティストエディション全5作の発売年月と価格" },
  { id: "005", label: "2. 最終作 #005「水」の商品概要" },
  { id: "souba", label: "3. エディション別のヤフオク落札額" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function KanosukeArtistEditionPage() {
  const y5 = Y["005"];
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
            <li><span className="text-foreground">嘉之助 アーティストエディション</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">嘉之助 アーティストエディションの価格｜#001〜#005の発売年月・定価とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>最終作 <strong>#005「水」は700ml・50%・{yenFmt(P005)}（税込）</strong>、2026年6月10日に特約店限定で発売されました。</li>
              <li>#004「金」は2025年6月発売・15,000円。#001〜#003の価格は蒸溜所のリリースに記載がありません（3作とも終売）。</li>
              {y5 && ok(y5) && <li>ヤフオクの#005単品の落札中央値は<strong>{yenFmt(y5.median as number)}</strong>（{y5.filtered_n}件）で、税込価格の約{Math.round(((y5.median as number) / P005) * 100)}%です。</li>}
              <li>落札額が最も高いのは#002「火」で、{range(Y["002"])}（{Y["002"]?.filtered_n}件）でした。</li>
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

          <h2 id="list">1. アーティストエディション全5作の発売年月と価格</h2>
          <p>
            アーティストエディションは、鹿児島県日置市の嘉之助蒸溜所が、五行思想（木・火・土・金・水）をテーマに毎回異なるアーティストとラベルを制作してきた限定シリーズです。
            2026年4月23日のリリースで、#005「水」がシリーズ最終作と発表されました。同じリリースのシリーズ紹介から、各作の発売年月・価格・原酒の特徴を並べています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>番号</th><th>テーマ</th><th>発売</th><th>価格</th><th>ラベル</th><th>原酒・樽の特徴（リリースより）</th></tr>
              </thead>
              <tbody>
                {EDS.map((e) => (
                  <tr key={e.key}>
                    <td><strong>{e.no}</strong></td>
                    <td>{e.el}</td>
                    <td>{e.rel}{e.status !== "—" ? `（${e.status}）` : ""}</td>
                    <td>{e.price}</td>
                    <td>{e.artist}</td>
                    <td>{e.cask}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※小正嘉之助蒸溜所のリリース（2026年4月23日・共同通信PRワイヤー）より（{off.checked_at}確認）。「終売」は同リリースの表記です。#001〜#004の容量・度数はリリースに記載がないため掲載していません。
          </p>
          <p>
            価格がわかる2作を比べると、#004（15,000円）から#005（16,500円・税込）へ1,500円の差があります。ただし#004の価格は税込・税抜の区別が書かれていないため、値上げ幅としては扱っていません。
          </p>

          <h2 id="005">2. 最終作 #005「水」の商品概要</h2>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>嘉之助シングルモルト Artist Edition #005「水」</td></tr>
                <tr><th>容量・度数</th><td>700ml・50%</td></tr>
                <tr><th>価格</th><td>{yenFmt(P005)}（税込）</td></tr>
                <tr><th>発売日</th><td>2026年6月10日（水）</td></tr>
                <tr><th>販売</th><td>小正醸造「蔵の師魂」特約酒販店（限定販売）</td></tr>
                <tr><th>貯蔵樽</th><td>ミズナラ樽、バーボン樽、焼酎リチャー樽、その他</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            リリースによると、#005は「水を宿す木」としてミズナラに着目し、3種のミズナラ樽熟成原酒をキーモルトに、アンピート原酒とピート原酒を重ねています。
            時間をかけて少しずつ加水する「スローディリューション」で仕上げたとされ、テイスティングノートには白檀、金柑ジャム、シトラスピールとピートの余韻といった言葉が並びます。
            ラベルは米ニューメキシコ州サンタフェを拠点とするアレクサンダー・コリ・ジラード氏が、水彩で「静と動」を表現したものです。
          </p>

          <h2 id="souba">3. エディション別のヤフオク落札額</h2>
          <p>
            ヤフオクの落札済みオークションを「嘉之助 アーティストエディション」「嘉之助 artist edition」「嘉之助 Artist」で検索し、重複を除いた{totalRaw}件のタイトルを1件ずつ確認しました。
            タイトルの番号（#001〜#005）でエディションを分け、複数のエディションを含むセット、他銘柄との抱き合わせ、「オリ有」「箱破れ」と記載された出品は除外しています。外れ値はIQR（四分位範囲の1.5倍）で除きました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>エディション</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {EDS.map((e) => {
                  const a = Y[e.key];
                  if (!a) return null;
                  return (
                    <tr key={e.key}>
                      <td><strong>{e.no}</strong>「{e.el.replace(/（.*）/, "")}」</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>
          <p>
            終売の#001・#002は、集計した範囲の最低額でも2万円を超えていました。一方、#003〜#005は1万円台前半が中心で、価格がわかる#005の落札中央値は税込価格を下回っています。
            同じシリーズでもエディションによって落札額に2倍以上の開きがあるため、査定の際は番号を正確に伝えることが大切です。
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>番号を確かめる</strong>: ラベルの「#001」〜「#005」の表記で区別します。上の表のとおり、番号によって落札額が大きく異なります。</li>
            <li><strong>付属品をそろえる</strong>: 出品タイトルには「冊子」「箱付」と記載されたものが多く見られました。付属品がある場合は一緒に査定に出してください。</li>
            <li><strong>澱（おり）の有無を伝える</strong>: 「オリ有」と記載された出品もあります。通常品を含む嘉之助全体の相場と澱の扱いは<Link href="/articles/kanosuke-kaitori/" className={linkCls}>シングルモルト嘉之助の買取相場</Link>にまとめています。</li>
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
            <li>小正嘉之助蒸溜所「<a href={off.kanosuke_2026_0423} className={linkCls} rel="noopener" target="_blank">嘉之助シングルモルト Artist Edition #005「水（すい）」ミズナラとピートに宿る、「水」の生命</a>」（2026年4月23日・共同通信PRワイヤー・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{Y["005"]?.query}」。タイトルを目視で確認し、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/kanosuke-kaitori/" className={linkCls}>シングルモルト嘉之助の買取相場</Link></li>
              <li><Link href="/articles/kanosuke-highball-teika/" className={linkCls}>嘉之助 ハイボール缶の価格</Link></li>
              <li><Link href="/articles/kameda-distillery-whisky/" className={linkCls}>新潟亀田蒸溜所のウイスキーの価格</Link></li>
              <li><Link href="/articles/far-east-of-peat/" className={linkCls}>ファーイーストオブピートの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
