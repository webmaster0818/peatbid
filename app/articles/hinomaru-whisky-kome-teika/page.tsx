import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-12 新規「日の丸ウイスキー KOME」定価の受け皿（kw-expansion whisky-lab・20時の回・手書き＝週次再生成の対象外）。
// 価格は製造元・木内酒造の資料のみ（2026-12-12 確認）:
//   ① 2025/4/28 ニュースリリース PDF（LONDON SPIRITS COMPETITION 2025 受賞）＝KOME 700ml・48%・モルト、米・希望小売価格 8,000円＋税 化粧箱付。
//      同リリース：Sakura Ra 9,000円＋税・常陸野 シェリーカスクフィニッシュ 15,000円＋税 桐箱付。
//   ② 日の丸ウイスキー公式オンラインショップ（hinomaruwhisky.com）＝販売価格（税込）8,800円 化粧箱付・酒米30%配合のもろみ・バーボン樽/シェリー樽で3年以上。
//   ③ 2025/11/19 ニュースリリース PDF（SFWSC2025）＝KOME 銅賞・Signature 1823 8,000円＋税。
//   発売日の記載は見つからない＝書かない。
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
const y = Y["ko"];
const fetchedAt = y?.fetched_at ?? "2026-12-12";
const P_EX = 8000; // 希望小売価格（税抜・木内酒造リリース）
const P_IN = 8800; // 公式オンラインショップの販売価格（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "日の丸ウイスキー KOMEの定価｜希望小売価格8,000円＋税・公式ショップ8,800円とヤフオクの落札額",
  description: "日の丸ウイスキー KOME（700ml・48%）の定価は、製造元・木内酒造のリリースで希望小売価格8,000円＋税（化粧箱付）です。公式ショップの税込価格、原料の米、Signature 1823・Sakura Raなど同シリーズの価格、ヤフオクでの落札額をまとめています。",
  alternates: { canonical: "/articles/hinomaru-whisky-kome-teika/" },
};

const faqs = [
  {
    q: "日の丸ウイスキー KOMEの定価はいくらですか？",
    a: `製造元の木内酒造は、2025年4月28日のニュースリリースでKOME（700ml・48%）の希望小売価格を${yenFmt(P_EX)}＋税（化粧箱付）と案内しています。日の丸ウイスキーの公式オンラインショップでは税込${yenFmt(P_IN)}で掲載されています（${off.checked_at}確認）。`,
  },
  {
    q: "KOMEの原料は何ですか？",
    a: "公式オンラインショップの商品情報では、原材料はモルトと米です。酒米を30%配合して醸造したもろみをポットスチルで蒸留したライスグレーンウイスキーに、モルト原酒をブレンドし、バーボン樽とシェリー樽で3年以上熟成したと説明されています。",
  },
  {
    q: "同じ日の丸ウイスキーのほかの商品はいくらですか？",
    a: "木内酒造の同じリリースでは、Sakura Ra（700ml・48%）が9,000円＋税、常陸野 シェリーカスクフィニッシュ（700ml・48%）が15,000円＋税と案内されています。2025年11月19日のリリースでは、Signature 1823（700ml・48%）が8,000円＋税です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトが ${fetchedAt} に確認したKOMEの単品の落札は${y?.title_filtered_n ?? 0}件で、外れ値を除いた${y?.filtered_n ?? 0}件の金額は${range(y)}でした。20件に届かないため中央値は出していません。`,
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
  { id: "teika", label: "1. 日の丸ウイスキー KOMEの定価と商品情報" },
  { id: "lineup", label: "2. 日の丸ウイスキーの希望小売価格" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function HinomaruKomeTeikaPage() {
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
            <li><span className="text-foreground">日の丸ウイスキー KOMEの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">日の丸ウイスキー KOMEの定価｜希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>日の丸ウイスキー KOMEの希望小売価格は<strong>700ml {yenFmt(P_EX)}＋税（化粧箱付）</strong>です（製造元・木内酒造の2025年4月28日リリース）。</li>
              <li>公式オンラインショップの販売価格は税込{yenFmt(P_IN)}です（{off.checked_at}確認）。</li>
              {y && <li>ヤフオクで確認できた単品の落札は{y.title_filtered_n}件で、外れ値を除いた{y.filtered_n}件の金額は{range(y)}でした（20件未満のため中央値は出していません）。</li>}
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

          <h2 id="teika">1. 日の丸ウイスキー KOMEの定価と商品情報</h2>
          <p>
            日の丸ウイスキーは、茨城県那珂市の木内酒造が手がけるジャパニーズウイスキーです。
            同社は2016年にウイスキー製造を始め、2020年に石岡市の八郷蒸溜所を稼働させました。八郷蒸溜所にはポットスチルとコラム式スチルが併設され、茨城県産の大麦・小麦・米を取り入れたウイスキーづくりに取り組んでいると説明されています。
            KOMEは、その「米」を原料に使った商品です。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>日の丸ウイスキー KOME</td></tr>
                <tr><th>容量・度数</th><td>700ml・48%</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}＋税（化粧箱付）</td></tr>
                <tr><th>公式ショップの販売価格</th><td>税込 {yenFmt(P_IN)}（化粧箱付）</td></tr>
                <tr><th>原材料</th><td>モルト、米</td></tr>
                <tr><th>原料原産地</th><td>国内製造（グレーンウイスキー、モルトウイスキー）</td></tr>
                <tr><th>熟成</th><td>バーボン樽・シェリー樽で3年以上</td></tr>
                <tr><th>製造元</th><td>木内酒造株式会社（茨城県那珂市）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※希望小売価格は木内酒造 2025年4月28日ニュースリリース、販売価格・熟成は日の丸ウイスキー公式オンラインショップの商品ページより（{off.checked_at}確認）。発売日は公式資料で確認できなかったため掲載していません。
          </p>
          <p>
            公式ショップの説明では、酒米を30%の配合で醸造したもろみをポットスチルで蒸留した「ライスグレーンウイスキー」に、モルト原酒をブレンドしています。
            米由来の果実のような香りが特徴とされ、テイスティングノートには、レンゲ蜂蜜・砂糖菓子・綿菓子のような甘い香りが挙げられています。
            受賞歴としては、LONDON SPIRITS COMPETITION 2025 で「JAPANESE WHISKEY of the YEAR」と金賞、San Francisco World Spirits Competition 2025 で銅賞が、それぞれ木内酒造のリリースで発表されています。
          </p>

          <h2 id="lineup">2. 日の丸ウイスキーの希望小売価格</h2>
          <p>木内酒造のリリースで希望小売価格が示されている日の丸ウイスキーを並べると、次のとおりです。いずれも700ml・48%の商品です。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>原材料</th><th>希望小売価格</th><th>出典</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>KOME</strong>（このページ）</td><td>モルト、米</td><td>8,000円＋税</td><td>2025/4/28 リリース</td></tr>
                <tr><td>Signature 1823</td><td>モルト</td><td>8,000円＋税</td><td>2025/11/19 リリース</td></tr>
                <tr><td>Sakura Ra</td><td>モルト</td><td>9,000円＋税</td><td>2025/4/28 リリース</td></tr>
                <tr><td>常陸野 シェリーカスクフィニッシュ</td><td>モルト</td><td>15,000円＋税（桐箱付）</td><td>2025/4/28 リリース</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※木内酒造の各ニュースリリース PDF より（{off.checked_at}確認）。常陸野 シェリーカスクフィニッシュは数量限定品で、無くなり次第販売終了と案内されています。</p>
          <p>
            KOMEはSignature 1823と同じ価格帯で、日の丸ウイスキーの中では手に取りやすい価格の商品です。
            常陸野シリーズの価格や年ごとのエディションは、<Link href="/articles/hinomaru-whisky-hitachino-teika/" className={linkCls}>日の丸ウイスキー 常陸野の定価</Link>で詳しくまとめています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「日の丸ウイスキー KOME」「日の丸 KOME」「HINOMARU KOME」で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            ジンとの6本セットや別商品との2本セットを除くと、KOMEの700ml単品は{y?.title_filtered_n ?? 0}件でした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>日の丸ウイスキー KOME</strong>（700ml・48%）</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。外れ値（四分位範囲の外側）を除いた件数で、20件未満のため中央値は出していません。
          </p>
          <p>
            落札は件数が少なく、外れ値を除いた金額は{range(y)}でした。公式ショップの税込価格（{yenFmt(P_IN)}）の半分弱の水準です。
            流通量が少ない銘柄では1件ごとの差が大きいため、売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>木内酒造「日の丸ウイスキー「KOME」「Sakura Ra」など 3 商品が受賞！」<a href={off.kiuchi_lsc2025_pdf} className={linkCls} rel="noopener" target="_blank">ニュースリリース（2025年4月28日・PDF）</a>（{off.checked_at}確認）</li>
            <li>木内酒造「ジャパニーズウイスキー部門の最高賞を受賞！」<a href={off.kiuchi_sfwsc2025_pdf} className={linkCls} rel="noopener" target="_blank">ニュースリリース（2025年11月19日・PDF）</a>（{off.checked_at}確認）</li>
            <li>日の丸ウイスキー公式オンラインショップ「<a href={off.hinomaru_shop_kome} className={linkCls} rel="noopener" target="_blank">日の丸ウイスキー KOME</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/hinomaru-whisky-hitachino-teika/" className={linkCls}>日の丸ウイスキー 常陸野の定価</Link></li>
              <li><Link href="/articles/nikka-the-grain-teika/" className={linkCls}>ニッカ ザ・グレーンの定価</Link></li>
              <li><Link href="/articles/kameda-distillery-whisky/" className={linkCls}>亀田蒸留所のウイスキー</Link></li>
              <li><Link href="/articles/mars-maltage-cosmo-teika/" className={linkCls}>マルスモルテージ 越百の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
