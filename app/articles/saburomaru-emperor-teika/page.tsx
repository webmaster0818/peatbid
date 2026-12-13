import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-14 新規「三郎丸 エンペラー」定価の受け皿（kw-expansion jpwhisky・深夜02時の回・手書き＝週次再生成の対象外）。
// saburomaru-ryuko-teika・saburomaru-gyokuto と同じ定価型。
// 価格は若鶴酒造の一次情報のみ（2026-12-14 確認）:
//   ・共同通信PRワイヤー 2024/6/21（202406212524）＝三郎丸Ⅳ THE EMPEROR 通常版 700ml・48%・希望小売 14,000円（税込15,400円）・12,500本／
//     カスクストレングス 700ml・60%・19,000円（税込20,900円）・1,900本。2020年蒸留・ヘビリーハイランドピーテッド50PPM・2024/6/27 発売・「私と、ALC.」会員限定抽選
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。一口樽オーナー向け・百世不磨などのシングルカスクは除外。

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
const fetchedAt = Y["std"]?.fetched_at ?? "2026-12-14";
const rawN = Y["std"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "std", name: "三郎丸Ⅳ THE EMPEROR（通常版）", spec: "700ml・48%", n: "12,500本", price: "14,000円（税込15,400円）", rel: "2024年6月27日", src: "pr" },
  { key: "cs", name: "三郎丸Ⅳ THE EMPEROR カスクストレングス", spec: "700ml・60%", n: "1,900本", price: "19,000円（税込20,900円）", rel: "2024年6月27日", src: "pr" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "三郎丸 エンペラーの定価｜三郎丸Ⅳ THE EMPERORは14,000円・カスクストレングス19,000円（税抜）",
  description: "若鶴酒造・三郎丸蒸留所のシングルモルト「三郎丸Ⅳ THE EMPEROR（ジ エンペラー）」の価格を発売時のリリースでまとめました。通常版は希望小売価格14,000円（税込15,400円）、カスクストレングスは19,000円（税込20,900円）です。ヤフオクの落札額も掲載しています。",
  alternates: { canonical: "/articles/saburomaru-emperor-teika/" },
};

const faqs = [
  {
    q: "三郎丸 エンペラーの定価はいくらですか？",
    a: "若鶴酒造の発表では、三郎丸Ⅳ THE EMPEROR（通常版・700ml・48%）の希望小売価格は14,000円（税込15,400円）、カスクストレングス（700ml・60%）は19,000円（税込20,900円）です。",
  },
  {
    q: "何本造られましたか？",
    a: "ボトリング本数は通常版が12,500本、カスクストレングスが1,900本と発表されています。",
  },
  {
    q: "どんな味のウイスキーですか？",
    a: "2020年に蒸留したヘビリーハイランドピーテッド（50PPM）の麦芽を使ったシングルモルトです。若鶴酒造は、ストレートで力強いスモーキーさと、木桶発酵によるフルーティーさ・モルティさを特長に挙げています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、通常版が${range(Y["std"])}（${Y["std"]?.filtered_n ?? 0}件）、カスクストレングスが${range(Y["cs"])}（${Y["cs"]?.filtered_n ?? 0}件）でした。いずれも20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. 三郎丸Ⅳ THE EMPERORの価格" },
  { id: "line", label: "2. THE EMPERORの特徴と三郎丸シリーズでの位置" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function SaburomaruEmperorTeikaPage() {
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
            <li><span className="text-foreground">三郎丸 エンペラーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">三郎丸 エンペラーの定価｜三郎丸Ⅳ THE EMPERORの希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>三郎丸Ⅳ THE EMPEROR（通常版）は希望小売価格14,000円（税込15,400円）</strong>です（700ml・48%・12,500本）。</li>
              <li><strong>カスクストレングスは19,000円（税込20,900円）</strong>です（700ml・60%・1,900本）。</li>
              <li>2020年に蒸留したヘビリーハイランドピーテッド（50PPM）の原酒を使い、2024年6月27日に発売されました。</li>
              <li>価格は若鶴酒造が発売時に配信したプレスリリースの記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 三郎丸Ⅳ THE EMPERORの価格</h2>
          <p>
            「三郎丸 エンペラー」は、富山県砺波市の若鶴酒造 三郎丸蒸留所が「三郎丸シリーズ」の4作目として出したシングルモルト「三郎丸Ⅳ（フォース）THE EMPEROR（皇帝）」です。発売時のリリースに載っている2種類の価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>希望小売価格（税抜）</th><th>発売</th></tr>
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
            ※価格・本数・発売日は若鶴酒造のプレスリリース（2024年6月21日・共同通信PRワイヤー）の記載です（{off.checked_at}確認）。
          </p>
          <p>
            リリースでは、若鶴酒造のオンラインショップ「私と、ALC.」で、会員限定の抽選販売（2024年6月27日12時〜7月2日17時）を行うと案内されています。販売先は国内と海外の両方とされています。
          </p>
          <p>
            通常版とカスクストレングスの差は5,000円（税抜）です。カスクストレングスは加水せずに瓶詰めしたもので、度数は通常版の48%に対して60%です。
          </p>

          <h2 id="line">2. THE EMPERORの特徴と三郎丸シリーズでの位置</h2>
          <p>
            リリースによると、三郎丸蒸留所は2020年に、スコットランド内陸ハイランド地方のピートとアイラ島のピートの2種類で仕込みを行いました。THE EMPERORに使われたのはハイランドピートの麦芽で、アイラピートに比べてスモーキーさがストレートで力強く、乾いた木を燃やしたようなニュアンスを持つと説明されています。木桶の導入による乳酸菌の発酵で、フルーティーさとモルティさが両立していることも特長に挙げられています。
          </p>
          <p>
            三郎丸シリーズは、2020年の「三郎丸0 THE FOOL（愚者）」から始まり、2021年の「Ⅰ THE MAGICIAN」、2022年の「Ⅱ THE HIGH PRIESTESS」、2023年の「Ⅲ THE EMPRESS」と毎年1作ずつ発売されています。2022年作からは、高岡銅器の技術を使った鋳造製ポットスチル「ZEMON」で蒸留した原酒が使われています。
          </p>
          <p>
            三郎丸蒸留所は1952年からウイスキーを造る北陸最古のウイスキー蒸留所で、2017年の大規模改修後は「The Ultimate Peat（ピートを極める）」をコンセプトにスモーキーなウイスキーを造っています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「三郎丸 エンペラー」「三郎丸Ⅳ」「三郎丸 EMPEROR」「三郎丸 IV」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本以上のセット、空瓶、一口樽オーナー向けのボトルや他社企画のシングルカスク、度数の表記が矛盾する出品は除いています。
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
            通常版は12,000円台〜16,000円台の落札で、税込の希望小売価格15,400円の前後にとどまっています。件数が20件に届かないため、中央値は出していません。
          </p>
          <p>
            カスクストレングスは1,900本と本数が少なく、落札は2万円台〜4万円台と幅があります。税込20,900円を上回る落札が中心ですが、件数が少ないため目安として見てください。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>若鶴酒造 三郎丸蒸留所「<a href={off.pr} className={linkCls} rel="noopener" target="_blank">シングルモルトウイスキーシリーズ最新作「三郎丸Ⅳ」を発表</a>」（共同通信PRワイヤー・2024年6月21日）</li>
            <li>若鶴酒造 公式サイト「<a href={off.saburomaru} className={linkCls} rel="noopener" target="_blank">三郎丸蒸留所</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/saburomaru-ryuko-teika/" className={linkCls}>三郎丸 龍虎の定価</Link></li>
              <li><Link href="/articles/saburomaru-gyokuto/" className={linkCls}>三郎丸 玉兎の定価</Link></li>
              <li><Link href="/articles/saburomaru-guilty-gear/" className={linkCls}>三郎丸 ギルティギアコラボ</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
