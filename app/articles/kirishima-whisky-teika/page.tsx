import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-14 新規「霧島 ウイスキー」定価の受け皿（kw-expansion jpwhisky・深夜02時の回・手書き＝週次再生成の対象外）。
// ブランド別定価一覧の型。霧島横川蒸留所（運営 アットスター株式会社・鹿児島県霧島市）の「霧島」銘柄。焼酎の霧島酒造とは別会社。
// 価格は一次情報のみ（2026-12-14 確認・税込）:
//   ・PR TIMES 2026/6/4（000000031.000081249）＝霧島 2 YEARS 700ML 9,900円・50%・シェリー/ミズナラ・ノンピート・2年／横川 ニューボーン シェリー樽熟成 700ML 9,900円・48%・2026/6/15 発売
//   ・公式通販 kirishima.shop-pro.jp ＝霧島 AGED 2 YEARS 9,900円（pid=191466563）・霧島 531 13,500円 定価表示・53.1%・ミズナラ/シェリー/赤ワイン樽（pid=192605302）・横川 ニューボーン 9,900円（pid=192085982）
//   オーナーズカスク（樽売り）・辨望シリーズ・横浜限定・龍馬は表に入れない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。取得時点で該当0件（検索結果は霧島酒造の焼酎が中心）。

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
const fetchedAt = Y["k2y"]?.fetched_at ?? "2026-12-14";
const rawN = Y["k2y"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "k2y", name: "シングルモルトウイスキー 霧島 AGED 2 YEARS", spec: "700ml・50%", n: "—", price: "9,900円", rel: "2026年6月15日（700ml）", src: "pr" },
  { key: "k531", name: "シングルモルトウイスキー 霧島 531", spec: "700ml・53.1%", n: "—", price: "13,500円", rel: "—", src: "shop531" },
  { key: "ynb", name: "シングルモルトウイスキー 横川 ニューボーン シェリー樽熟成", spec: "700ml・48%", n: "—", price: "9,900円", rel: "2026年6月15日（700ml）", src: "shopynb" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "霧島 ウイスキーの定価｜霧島横川蒸留所「霧島 2 YEARS」は9,900円・「霧島 531」13,500円（税込）",
  description: "鹿児島県霧島市の霧島横川蒸留所が造るシングルモルト「霧島」の価格を、プレスリリースと公式通販でまとめました。霧島 AGED 2 YEARS（700ml・50%）は9,900円、霧島 531は13,500円（いずれも税込）です。焼酎の霧島酒造とは別の会社の商品です。",
  alternates: { canonical: "/articles/kirishima-whisky-teika/" },
};

const faqs = [
  {
    q: "霧島 ウイスキーの定価はいくらですか？",
    a: "霧島横川蒸留所のシングルモルトウイスキー 霧島 AGED 2 YEARS（700ml・50%）は9,900円（税込）、霧島 531（700ml・53.1%）は公式オンラインショップの定価で13,500円（税込）です。",
  },
  {
    q: "霧島酒造のウイスキーですか？",
    a: "違います。シングルモルト「霧島」は、鹿児島県霧島市横川町の霧島横川蒸留所の商品で、公式オンラインショップの表記では運営はアットスター株式会社です。焼酎「黒霧島」などで知られる霧島酒造とは別の会社です。",
  },
  {
    q: "どこで買えますか？",
    a: "霧島横川蒸留所の公式オンラインショップで販売されています。プレスリリースでは、これまで全国の大手量販店を中心に反響があったと説明されており、蒸留所は酒販店などの販売パートナーも募集しています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトが${fetchedAt}に確認した時点では、霧島横川蒸留所の霧島・横川の落札は${(Y["k2y"]?.filtered_n ?? 0) + (Y["k531"]?.filtered_n ?? 0) + (Y["ynb"]?.filtered_n ?? 0)}件でした。相場はまだ形成されていません。`,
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
  { id: "teika", label: "1. 霧島 ウイスキーの価格一覧" },
  { id: "line", label: "2. 霧島横川蒸留所と「霧島」の特徴" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function KirishimaWhiskyTeikaPage() {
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
            <li><span className="text-foreground">霧島 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">霧島 ウイスキーの定価｜霧島横川蒸留所のシングルモルト「霧島」の価格</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>シングルモルトウイスキー 霧島 AGED 2 YEARS（700ml・50%）は9,900円（税込）</strong>です。700mlサイズは2026年6月15日に発売されました。</li>
              <li>ミズナラ・シェリー・赤ワインの3種の樽の原酒を合わせた<strong>霧島 531（700ml・53.1%）は13,500円（税込）</strong>です。</li>
              <li>造り手は鹿児島県霧島市の霧島横川蒸留所（運営：アットスター株式会社）です。焼酎「黒霧島」などの霧島酒造とは別の会社です。</li>
              <li>価格は蒸留所のプレスリリースと公式オンラインショップの記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 霧島 ウイスキーの価格一覧</h2>
          <p>
            「霧島 ウイスキー」で探されることが多いのは、鹿児島県霧島市横川町の霧島横川蒸留所が造るシングルモルト「霧島」です。蒸留所のプレスリリースと公式オンラインショップで価格を確認できたものを、同じ蒸留所の「横川」とあわせて並べました。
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
            ※霧島 2 YEARSと横川 ニューボーンの価格・発売日は2026年6月4日のプレスリリース、霧島 531の価格は公式オンラインショップの「定価」表示です。本数は公表されていないため「—」にしています（{off.checked_at}確認）。
          </p>
          <p>
            霧島 2 YEARSと横川 ニューボーンは、それまで300mlのミニサイズが中心で、要望を受けて700mlのフルボトルが追加されたとリリースで説明されています。公式オンラインショップでは、このほか「辨望」シリーズ（各19,800円）や、樽ごと購入するオーナーズカスクも販売されていますが、銘柄名が「霧島」ではないため表には入れていません。
          </p>
          <p>
            公式オンラインショップの送料は全国一律880円（沖縄県・離島は2,070円）で、合計11,000円以上で無料になると案内されています。霧島 531を1本購入する場合は送料がかからず、霧島 2 YEARSを1本だけ購入する場合は送料を加えた10,780円が支払額の目安です。
          </p>

          <h2 id="line">2. 霧島横川蒸留所と「霧島」の特徴</h2>
          <p>
            リリースによると、霧島横川蒸留所は昭和20年代から焼酎を造ってきた蔵で、2023年にウイスキーの製造免許を取得しました。霧島 531の商品説明では、ウイスキー製造を始めた2023年5月31日を名前の由来としています。
          </p>
          <p>
            霧島 AGED 2 YEARSは、霧島山系の天然水「蒼き水」と麦芽を使い、「一番搾り製法」「乳酸発酵法」「低温蒸留法」で造ったノンピートのシングルモルトです。シェリー樽とミズナラ樽で2年熟成させ、シェリー樽由来の果実の香りとミズナラ樽由来の白檀のような香りを特長としています。
          </p>
          <p>
            同じ蒸留所の横川 ニューボーン シェリー樽熟成（48%）は、シェリー樽だけで2年熟成させた商品です。度数と樽構成は異なりますが、700mlの価格は霧島 2 YEARSと同じ9,900円です。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「霧島 ウイスキー」「霧島 シングルモルト」「霧島 531」「霧島 2YEARS」「横川 ニューボーン」「横川 シングルモルト」「横川蒸留所 ウイスキー」で検索し、重複を除いた{rawN}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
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
            取得時点では、霧島横川蒸留所の「霧島」「横川」のウイスキーと確認できる落札はありませんでした。「霧島」を含む検索結果の大半は霧島酒造の芋焼酎で、ウイスキーと名の付く出品も焼酎を含むまとめ売りでした。
          </p>
          <p>
            蒸留所の公式オンラインショップで定価のまま購入できる商品が中心のため、二次流通の相場はまだ形成されていません。当サイトでは、落札データが20件以上集まった段階で中央値を掲載します。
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
            <li>霧島横川蒸留所「<a href={off.pr} className={linkCls} rel="noopener" target="_blank">「シングルモルトウイスキー 霧島2YEARS」、「シングルモルトウイスキー 横川 ニューボーン(2YEARS)」の700MLサイズが新登場</a>」（PR TIMES・2026年6月4日）</li>
            <li>霧島横川蒸留所 公式オンラインショップ「<a href={off.shop2y} className={linkCls} rel="noopener" target="_blank">霧島 AGED 2 YEARS 700mL</a>」・「<a href={off.shop531} className={linkCls} rel="noopener" target="_blank">霧島 531</a>」・「<a href={off.shopynb} className={linkCls} rel="noopener" target="_blank">横川 ニューボーン シェリー樽熟成 700mL</a>」・「<a href={off.shopcat} className={linkCls} rel="noopener" target="_blank">シングルモルトウイスキー</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ontake-whisky-teika/" className={linkCls}>御岳 ウイスキー（西酒造）の定価</Link></li>
              <li><Link href="/articles/tsunuki-whisky-teika/" className={linkCls}>津貫 ウイスキー（本坊酒造）の定価</Link></li>
              <li><Link href="/articles/kanosuke-kaitori/" className={linkCls}>嘉之助の買取相場</Link></li>
              <li><Link href="/articles/osuzuyama-whisky-teika/" className={linkCls}>尾鈴山 ウイスキー（OSUZU MALT）の定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
