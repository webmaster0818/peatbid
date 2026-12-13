import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-13 新規「林太郎 ウイスキー」定価の受け皿（kw-expansion jpwhisky・20時の回・手書き＝週次再生成の対象外）。
// shindo-whisky-teika・ryuka-whisky-teika と同じブランド別定価一覧の型。
// 価格は製造元・千代むすび酒造の公式オンラインストアの商品ページのみ（2026-12-13 確認・いずれも「完売御礼」「品切れ中」表示）:
//   ・/products/detail/348 Heavy Char 3年 700ml 50% 本体12,000円（税込13,200円）・セカンドバッチ・2025/3/1 予約募集・3/25 出荷
//   ・/products/detail/376 Mizunara 3年 700ml 50% 本体15,000円（税込16,500円）・2025/6/28 募集・7/8 出荷
//   ・/products/detail/392 Sherry 3年 700ml 50% 本体13,000円（税込14,300円）・2025/11/22 募集・12/9 出荷
//   ・/products/detail/409・410 Chestnut 3年（5th Batch Special Edition）50% 本体16,000円（税込17,600円）／Cask Strength 59.8% 本体30,000円（税込33,000円）・2026/4/11 募集・4/23 出荷
//   ・/products/detail/415・416 Madeira Wine 3年（6th Batch）50% 本体12,000円（税込13,200円）／Cask Strength 55.8% 本体30,000円（税込33,000円）・2026/7/11 募集・7/27 出荷
//   ファーストバッチの商品ページはウイスキーカテゴリに見当たらない＝表に入れない。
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
const fetchedAt = Y["mizunara"]?.fetched_at ?? "2026-12-13";
const rawN = Y["mizunara"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; price: string; rel: string; src: string }[] = [
  { key: "madeira", name: "林太郎 Madeira Wine 3年（6th Batch）", spec: "700ml・50%", price: "12,000円（税込13,200円）", rel: "2026年7月11日募集・7月27日出荷", src: "madeira" },
  { key: null, name: "林太郎 Madeira Wine 3年 Cask Strength（6th Batch）", spec: "700ml・55.8%", price: "30,000円（税込33,000円）", rel: "2026年7月11日募集・7月27日出荷", src: "madeira_cs" },
  { key: "chestnut", name: "林太郎 Chestnut 3年（5th Batch Special Edition）", spec: "700ml・50%", price: "16,000円（税込17,600円）", rel: "2026年4月11日募集・4月23日出荷", src: "chestnut" },
  { key: null, name: "林太郎 Chestnut 3年 Cask Strength（5th Batch）", spec: "700ml・59.8%", price: "30,000円（税込33,000円）", rel: "2026年4月11日募集・4月23日出荷", src: "chestnut_cs" },
  { key: "sherry", name: "林太郎 Sherry 3年", spec: "700ml・50%", price: "13,000円（税込14,300円）", rel: "2025年11月22日募集・12月9日出荷", src: "sherry" },
  { key: "mizunara", name: "林太郎 Mizunara 3年", spec: "700ml・50%", price: "15,000円（税込16,500円）", rel: "2025年6月28日募集・7月8日出荷", src: "mizunara" },
  { key: "heavychar", name: "林太郎 Heavy Char 3年（セカンドバッチ）", spec: "700ml・50%", price: "12,000円（税込13,200円）", rel: "2025年3月1日募集・3月25日出荷", src: "heavychar" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "林太郎 ウイスキーの定価｜千代むすび酒造のシングルモルト7本の価格（12,000円〜30,000円・税抜）",
  description: "鳥取県境港市の千代むすび酒造が造るシングルモルト「林太郎」の価格を、公式オンラインストアの商品ページでまとめました。Heavy Char・Mizunara・Sherry・Chestnut・Madeira Wineの各3年とカスクストレングスの計7本です。ヤフオクの落札額も掲載しています。",
  alternates: { canonical: "/articles/rintaro-whisky-teika/" },
};

const faqs = [
  {
    q: "林太郎 ウイスキーの定価はいくらですか？",
    a: "千代むすび酒造の公式オンラインストアの本体価格（税抜）は、Heavy Char 3年とMadeira Wine 3年が12,000円、Sherry 3年が13,000円、Mizunara 3年が15,000円、Chestnut 3年が16,000円、Chestnut・Madeira Wineのカスクストレングスが各30,000円です。容量はいずれも700mlです。",
  },
  {
    q: "林太郎はどこで買えますか？",
    a: "千代むすび酒造の公式オンラインストアで予約募集の形で販売されています。2026年12月13日の確認時点では、掲載されている7本はいずれも「完売御礼」「品切れ中」と表示されていました。直近の6th Batch（Madeira Wine）は、募集開始から22分（カスクストレングスは9分）で完売したと記載されています。",
  },
  {
    q: "「林太郎」という名前の由来は何ですか？",
    a: "千代むすび酒造の説明では、同社を経営する岡空家の2代目・3代目の名前「林太郎（りんたろう）」から名付けられています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、林太郎として確認できた落札はMizunara 3年の${Y["mizunara"]?.filtered_n ?? 0}件（${range(Y["mizunara"])}）だけでした。20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. 林太郎 ウイスキーの価格一覧" },
  { id: "line", label: "2. 千代むすび酒造と林太郎の特徴" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function RintaroWhiskyTeikaPage() {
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
            <li><span className="text-foreground">林太郎 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">林太郎 ウイスキーの定価｜千代むすび酒造のシングルモルト「林太郎」の価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>林太郎の3年熟成シングルカスク（700ml・50%）は<strong>12,000〜16,000円（税抜）</strong>、カスクストレングスは<strong>30,000円（税抜）</strong>です。</li>
              <li>最新は2026年7月の<strong>Madeira Wine 3年（6th Batch）12,000円</strong>で、カスクストレングス（55.8%）は30,000円です。</li>
              <li>造り手は鳥取県境港市の千代むすび酒造で、公式オンラインストアで予約募集の形で販売されています。</li>
              <li>価格は公式オンラインストアの商品ページの本体価格です（{off.checked_at}確認・7本とも品切れ表示）。</li>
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

          <h2 id="teika">1. 林太郎 ウイスキーの価格一覧</h2>
          <p>
            「林太郎（りんたろう）」は、鳥取県境港市の千代むすび酒造が自社の蒸留所で造るシングルモルトジャパニーズウイスキーです。千代むすび酒造の公式オンラインストアの「ウイスキー」カテゴリに掲載されている林太郎の商品を、新しい順に並べました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本体価格（税抜）</th><th>販売</th></tr>
              </thead>
              <tbody>
                {LINEUP.map((r) => (
                  <tr key={r.name}>
                    <td><a href={off[r.src]} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{r.spec}</td>
                    <td>{r.price}</td>
                    <td>{r.rel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※各商品ページの「本体価格」と税込価格、予約募集と出荷の日程の記載です（{off.checked_at}確認）。7本とも「完売御礼」または「品切れ中」と表示されています。本数は公表されていません。
          </p>
          <p>
            いずれも1つの樽から瓶詰めした「シングルカスク」で、熟成期間は3年です。樽の種類で味わいが分かれており、Heavy Charはヘビーチャー（アメリカンホワイトオーク樽）、Mizunaraはミズナラの新樽、Sherryはシェリー樽、Chestnutは和栗の樽、Madeira Wineはポルトガル領マデイラ島の酒精強化ワインの樽で熟成されています。5th BatchのChestnutと6th BatchのMadeira Wineには、加水していないカスクストレングス（59.8%・55.8%）も用意され、価格は通常版のおよそ2倍の30,000円（税抜）です。
          </p>
          <p>
            販売はいずれも公式オンラインストアでの予約募集で、Heavy Charは募集の翌日、Mizunaraは29時間、Sherryは3時間30分、Chestnutは23分（カスクストレングスは10分）、Madeira Wineは22分（同9分）で予定数に達したと記載されています。
          </p>

          <h2 id="line">2. 千代むすび酒造と林太郎の特徴</h2>
          <p>
            千代むすび酒造は、港町・境港市の酒蔵で、日本酒・焼酎のほかリキュールなどを製造しています。公式の商品説明によると、同社の蒸留所では2021年春からシングルモルトウイスキーの製造を始めており、42年間の蒸留技術と経験を生かしているとされています。
          </p>
          <p>
            商品ページには、日本洋酒酒造組合が2021年4月に施行した「ジャパニーズウイスキー」の自主基準（国内での糖化・発酵・蒸留、700リットル以下の木樽で国内3年以上の熟成、国内での瓶詰め・40度以上など）が併記されています。モルト100%で冷却濾過と着色を行っていないため、沈殿物が生じることがあると説明されています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「林太郎 ウイスキー」「林太郎 シングルモルト」「千代むすび ウイスキー」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本以上のセットや空き瓶は除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>定価（税抜）</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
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
                      <td>{a.filtered_n > 0 ? `${fmtDate(a.end_date_from)}〜${fmtDate(a.end_date_to)}` : "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取店の提示額ではありません。件数が20件未満の区分は中央値を出していません。範囲は極端な値（四分位範囲の外側）を除いた値です。
          </p>
          <p>
            検索結果の大半は「林太郎」を含まない別の商品で、林太郎として確認できた落札はMizunara 3年の2件だけでした。いずれも税込の価格（16,500円）を上回る19,000〜20,000円です。そのほかのボトルは落札が見つからなかったため、相場は掲載していません。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>千代むすび酒造 オンラインストア「<a href={off.cat} className={linkCls} rel="noopener" target="_blank">ウイスキー</a>」と各商品ページ（<a href={off.madeira} className={linkCls} rel="noopener" target="_blank">Madeira Wine</a>・<a href={off.chestnut} className={linkCls} rel="noopener" target="_blank">Chestnut</a>・<a href={off.sherry} className={linkCls} rel="noopener" target="_blank">Sherry</a>・<a href={off.mizunara} className={linkCls} rel="noopener" target="_blank">Mizunara</a>・<a href={off.heavychar} className={linkCls} rel="noopener" target="_blank">Heavy Char</a>）（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/yoshidadenzai-whisky-teika/" className={linkCls}>吉田電材蒸留所のウイスキーの定価</Link></li>
              <li><Link href="/articles/kuju-whisky-teika/" className={linkCls}>久住 ウイスキーの定価</Link></li>
              <li><Link href="/articles/shindo-whisky-teika/" className={linkCls}>SHINDO ウイスキーの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
