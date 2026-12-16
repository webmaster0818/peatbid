import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-16 新規「リンドーズアビー」定価の受け皿（kw-expansion whiskymag・20時の回・手書き＝週次再生成の対象外）。
// isle-of-raasay・torabhaig-allt-gleann-teika と同じ定価型。価格は国内正規販売代理店 株式会社都光の一次情報のみ（2026-12-16 確認）:
//   都光 公式 商品ページ（selection/whisky_singlemalt/1a-y8o22j）＝リンドーズ シングルモルト MCDXCIV (1494) 700ml 希望小売価格（税抜）¥7,000・JAN 5060638170228。
//   PR TIMES 000000054.000145363（2025/6/25）＝ティロン2024 49.4% 700ml「希望小売価格：8,000円+税」・2025/6/27 発売・日本入荷 360本。
//   PR TIMES 000000108.000145363（2026/6/11）＝ティロン2025 49.4% 700ml「希望小売価格：9,000円(税別)」240本／
//     フライアー ジョン コー チャプター3 60.2% 700ml「希望小売価格：10,000円 (税別)」120本・2026/6/16 発売。
// 税込は税抜×1.1 の計算値（都光の表記は税抜のみ）。MCDXCIV の度数は都光の商品ページに記載がないため書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。全区分 n<20＝中央値なし。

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
const MCD = Y["mcd"];
const fetchedAt = MCD?.fetched_at ?? "2026-12-16";
const rawN = MCD?.raw_n ?? 0;
const inTax = (v: number) => Math.round(v * 1.1);

const P_MCD = 7000;

type Row = { name: string; spec: string; price: number; release: string; qty: string; src: string; key: string; srcLabel: string };
const rows: Row[] = [
  { name: "リンドーズ シングルモルト MCDXCIV (1494)", spec: "700ml", price: P_MCD, release: "定番品", qty: "—", src: off.toko_mcd, key: "mcd", srcLabel: "都光 商品ページ" },
  { name: "リンドーズ シングルモルト ティロン2024", spec: "700ml・49.4%", price: 8000, release: "2025年6月27日", qty: "日本入荷 360本", src: off.pr54, key: "tiron", srcLabel: "PR TIMES 2025/6/25" },
  { name: "リンドーズ シングルモルト ティロン2025", spec: "700ml・49.4%", price: 9000, release: "2026年6月16日", qty: "240本", src: off.pr108, key: "tiron", srcLabel: "PR TIMES 2026/6/11" },
  { name: "フライアー ジョン コー チャプター3", spec: "700ml・60.2%", price: 10000, release: "2026年6月16日", qty: "120本", src: off.pr108, key: "fjc3", srcLabel: "PR TIMES 2026/6/11" },
];

const yRows: { key: string; teika: string }[] = [
  { key: "mcd", teika: `${yenFmt(P_MCD)}（税抜）` },
  { key: "tiron", teika: "8,000円／9,000円（税抜）" },
  { key: "fjc1", teika: "—" },
  { key: "fjc2", teika: "—" },
  { key: "fjc3", teika: "10,000円（税抜）" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "リンドーズアビーの定価｜MCDXCIV 7,000円（税抜）・限定品の希望小売価格と落札額",
  description: "リンドーズ・アビー蒸溜所のシングルモルトの希望小売価格を、国内正規販売代理店・都光の商品ページと発表で確認しました。定番のMCDXCIVは700mlで7,000円（税抜）です。限定品の価格とヤフオクの落札額も載せています。",
  alternates: { canonical: "/articles/lindores-abbey-teika/" },
};

const faqs = [
  {
    q: "リンドーズアビーの定価はいくらですか？",
    a: `定番の「リンドーズ シングルモルト MCDXCIV (1494)」は、国内正規販売代理店の株式会社都光の商品ページで、700mlの希望小売価格が${yenFmt(P_MCD)}（税抜）と表示されています。税込に直すと${yenFmt(inTax(P_MCD))}です。`,
  },
  {
    q: "限定品の希望小売価格は？",
    a: "都光の発表では、ティロン2024が8,000円＋税（2025年6月27日発売・日本入荷360本）、ティロン2025が9,000円（税別・240本）、フライアー ジョン コー チャプター3が10,000円（税別・120本）です。後の2本は2026年6月16日に発売されました。",
  },
  {
    q: "MCDXCIVとはどういう意味ですか？",
    a: "ローマ数字で「1494」です。1494年にスコットランド王ジェームズ4世の依頼で修道士ジョン・コーが大麦麦芽から蒸留酒を造ったという記録が、この修道院に残っています。都光の発表では、これがスコッチウイスキーに関する最古の記録とされています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、MCDXCIVの700mlが${range(MCD)}（${MCD?.filtered_n ?? 0}件）でした。どの区分も20件未満のため、中央値は出していません。`,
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
  { id: "teika", label: "1. リンドーズの希望小売価格" },
  { id: "about", label: "2. リンドーズ・アビー蒸溜所について" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function LindoresAbbeyTeikaPage() {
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
            <li><span className="text-foreground">リンドーズアビーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">リンドーズアビーの定価｜MCDXCIVと限定品の希望小売価格・ヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>定番の<strong>MCDXCIV (1494)は700mlで希望小売価格{yenFmt(P_MCD)}（税抜）</strong>、税込で{yenFmt(inTax(P_MCD))}です。</li>
              <li>限定品はティロン2024が8,000円、ティロン2025が9,000円、フライアー ジョン コー チャプター3が10,000円（いずれも税抜）です。</li>
              <li>価格は国内正規販売代理店の株式会社都光（東京都台東区）の商品ページと発表（PR TIMES）の記載です（{off.checked_at}確認）。</li>
              <li>ヤフオクのMCDXCIVの落札は{MCD?.filtered_n ?? 0}件・{range(MCD)}で、件数が少ないため中央値は出していません。</li>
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

          <h2 id="teika">1. リンドーズの希望小売価格</h2>
          <p>
            リンドーズ・アビー蒸溜所のウイスキーは、日本では株式会社都光が国内正規販売代理店として扱っています。都光のブランドページに掲載されているシングルモルトは「MCDXCIV (1494)」の1本（ほかにリキュールの「アクアヴィテ」）で、これとは別に数量限定の商品が発表されています。都光の商品ページと発表に載っている価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>希望小売価格（税抜）</th><th>税込換算</th><th>発売</th><th>本数</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name}>
                    <td><a href={r.src} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{r.spec}</td>
                    <td>{yenFmt(r.price)}</td>
                    <td>{yenFmt(inTax(r.price))}</td>
                    <td>{r.release}</td>
                    <td>{r.qty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※都光の表記は税抜（「+税」「税別」）のみです。税込換算は当サイトが消費税10%で計算した額です。MCDXCIVの度数は都光の商品ページに記載がないため空欄にしています。販売店によって売値は異なります（{off.checked_at}確認）。
          </p>
          <p>
            MCDXCIVは、ファーストフィルのバーボン樽とオロロソシェリー樽、STR樽で熟成した原酒を組み合わせたノンピートのシングルモルトと案内されています。洋梨やリンゴ、バニラの香りが特徴とされ、都光はインターナショナル・ワイン＆スピリッツ・コンペティション2022で98点を得たと紹介しています。
          </p>
          <p>
            限定品の「ティロン」は、修道院を建てたティロン派の修道士にちなむシリーズです。2024年版はフランスのティロン地方のオークで組んだ樽の原酒に、バーボン樽と赤ワイン樽の原酒を合わせたもので、日本には360本が入りました。2025年版は配合を変えた第2弾で、日本向けは240本です。同時に出た「フライアー ジョン コー チャプター3」は、アモンティリャード、ペドロヒメネス、バーボンの各樽の原酒を合わせ、カスクストレングスで瓶詰めした120本の限定品です。
          </p>

          <h2 id="about">2. リンドーズ・アビー蒸溜所について</h2>
          <p>
            都光の発表によると、リンドーズ修道院は1191年にフランスから渡ったティロン派の修道士がスコットランド南東部のテイ川南岸（ファイフ）に設立したもので、16世紀後半の宗教改革で破壊されました。1494年にスコットランド王ジェームズ4世の依頼を受けた修道士ジョン・コーが大麦麦芽から蒸留酒（アクアヴィテ）を造ったという記録があり、これがスコッチウイスキーに関する最古の記録とされています。
          </p>
          <p>
            蒸溜所は、土地の所有者であるドリュー・マッケンジー・スミス氏が考古学的な調査で蒸留の跡を確かめたのちに、2017年に設立しました。設立には故ジム・スワン博士も深く関わっています。初留器1基と再留器2基の構成で、発酵時間は96〜114時間と長めに取り、ラインアームを下向きにして重厚な酒質を目指していると説明されています。
          </p>
          <p>
            商品名の「MCDXCIV」はローマ数字の1494で、上の記録の年を表しています。限定品の「フライアー ジョン コー」も、この修道士の名前から取られています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「リンドーズ」「lindores」などで検索し、リンドーズを含む{rawN}件のタイトルを1件ずつ確認しました。700mlの本体だけを数え、セット・飲み比べ・独立瓶詰業者のボトル・販売店向けのシングルカスクは除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>定価（税抜）</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {yRows.map(({ key, teika }) => {
                  const a = Y[key];
                  if (!a) return null;
                  return (
                    <tr key={key}>
                      <td><strong>{a.label}</strong></td>
                      <td>{teika}</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満の区分は中央値を出していません。チャプター1・2は都光の発表で価格を確認できなかったため、定価を空欄にしています。
          </p>
          <p>
            MCDXCIVの{MCD?.filtered_n ?? 0}件は、いずれも希望小売価格の税込換算{yenFmt(inTax(P_MCD))}を下回っていました。ただし12件だけでは相場とは言えないため、参考程度にご覧ください。ティロンやチャプター1・2の限定品も件数が少なく、チャプター3は取得時点で落札がありませんでした。
          </p>
          <p>
            当サイトでは、落札データが20件以上集まった段階で中央値を掲載します。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>株式会社都光「<a href={off.toko_mcd} className={linkCls} rel="noopener" target="_blank">LINDORES SINGLE MALT MCDXCIV (1494)</a>」商品ページ（容量・希望小売価格・JANコード・{off.checked_at}確認）</li>
            <li>株式会社都光「<a href={off.pr54} className={linkCls} rel="noopener" target="_blank">スコッチウイスキー誕生の地「リンドーズ修道院」の遺跡を保全するリンドーズ・アビー蒸溜所から、修道院の…</a>」（PR TIMES・2025年6月25日・{off.checked_at}確認）</li>
            <li>株式会社都光「<a href={off.pr108} className={linkCls} rel="noopener" target="_blank">ウイスキー“聖地”の限定品上陸！特別な樽使いのシングルモルト2種発売</a>」（PR TIMES・2026年6月11日・{off.checked_at}確認）</li>
            <li>株式会社都光「<a href={off.toko_brand} className={linkCls} rel="noopener" target="_blank">取扱商品（スコットランドのウイスキー）</a>」（リンドーズ・アビーのブランド紹介・{off.checked_at}確認）</li>
            <li><a href={off.brand} className={linkCls} rel="noopener" target="_blank">Lindores Abbey Distillery 公式サイト</a></li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/isle-of-raasay/" className={linkCls}>アイル・オブ・ラッセイの定価と落札額</Link></li>
              <li><Link href="/articles/torabhaig-allt-gleann-teika/" className={linkCls}>トルベイグ アルトグランの定価</Link></li>
              <li><Link href="/articles/ncnean-whisky/" className={linkCls}>ノックニーアンの定価と落札額</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
