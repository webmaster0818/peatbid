import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-15 新規「野沢温泉 ウイスキー」定価の受け皿（kw-expansion jwic・深夜02時の回・手書き＝週次再生成の対象外）。
// maoi-whisky-teika と同じ定価型（蒸留所初のシングルモルト1本）。
// 価格は Nozawa Onsen Distillery株式会社の PR TIMES のみ（2026-12-15 確認）:
//   000000032.000089162（2026/9/26）＝Barrel Hall Series・シングルモルトウイスキー・700mL・47%・希望小売価格 13,200円（税込）・2026/11/6 発売・本数記載なし。
//   000000028.000089162（2026/6/29）＝ティーザーサイト公開・2026年冬発売予定。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。ジン・セットは除外。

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
const fetchedAt = Y["bh"]?.fetched_at ?? "2026-12-15";
const rawN = Y["bh"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "bh", name: "野沢温泉蒸留所 シングルモルトウイスキー Barrel Hall Series", spec: "700ml・47%", n: "記載なし", price: "13,200円", rel: "2026年11月6日", src: "pr" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "野沢温泉 ウイスキーの定価｜野沢温泉蒸留所初のシングルモルト「Barrel Hall Series」は13,200円（税込）",
  description: "長野県野沢温泉村の野沢温泉蒸留所が2026年11月6日に発売した初のシングルモルト「Barrel Hall Series」の価格を、運営会社の発表でまとめました。700ml・47%で希望小売価格13,200円（税込）です。",
  alternates: { canonical: "/articles/nozawa-onsen-whisky-teika/" },
};

const faqs = [
  {
    q: "野沢温泉 ウイスキーの定価はいくらですか？",
    a: "Nozawa Onsen Distillery株式会社の発表では、野沢温泉蒸留所のシングルモルトウイスキー「Barrel Hall Series」（700ml・47%）の希望小売価格は13,200円（税込）です。",
  },
  {
    q: "いつ、どこで発売されましたか？",
    a: "2026年11月6日に発売されました。販売場所は野沢温泉蒸留所、公式オンラインストア、取扱店などと案内されています。",
  },
  {
    q: "どんな原料で造られていますか？",
    a: "オーストラリア産の大麦麦芽を使い、細かく粉砕した仕込みと無濾過の「ホールマッシュ」仕込みの2種類の原酒をブレンドしています。熟成期間は3年と説明されています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、ウイスキーと読み取れる落札は${Y["bh"]?.filtered_n ?? 0}件（${range(Y["bh"])}）でした。商品名の記載がなく、20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. Barrel Hall Series の価格" },
  { id: "line", label: "2. Barrel Hall Series の造り" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function NozawaOnsenWhiskyTeikaPage() {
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
            <li><span className="text-foreground">野沢温泉 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">野沢温泉 ウイスキーの定価｜野沢温泉蒸留所 Barrel Hall Series の希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>Barrel Hall Series の希望小売価格は13,200円（税込）</strong>です（700ml・47%）。</li>
              <li>野沢温泉蒸留所で初めてのシングルモルトウイスキーで、2026年11月6日に発売されました。</li>
              <li>販売場所は蒸留所・公式オンラインストア・取扱店と案内されています。本数の記載はありません。</li>
              <li>価格は運営会社 Nozawa Onsen Distillery株式会社の発表（PR TIMES・2026年9月26日）の記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. Barrel Hall Series の価格</h2>
          <p>
            「野沢温泉 ウイスキー」で探されているのは、長野県下高井郡野沢温泉村の野沢温泉蒸留所のシングルモルトです。運営会社の Nozawa Onsen Distillery株式会社は2026年9月26日に、蒸留所初のシングルモルトウイスキー「Barrel Hall Series」を11月6日に発売すると発表しました。発表に載っている価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>希望小売価格（税込）</th><th>発売</th></tr>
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
            ※価格・容量・度数・発売日は Nozawa Onsen Distillery株式会社の発表（PR TIMES・2026年9月26日）の記載です。価格は「希望小売価格」として税込で示されています。本数の記載はありません（{off.checked_at}確認）。
          </p>
          <p>
            発表によると、Barrel Hall Series は3年の熟成を経た蒸留所初のウイスキーです。同社は2026年6月29日にティーザーサイトを公開し、「2026年冬」の発売予定を案内していました。その後、9月26日の発表で発売日が11月6日（金）に決まりました。
          </p>
          <p>
            野沢温泉蒸留所はこれまでクラフトジンで知られ、2023年のサンフランシスコ・ワールド・スピリッツ・コンペティションでは出品したジン4種がすべて金賞を受賞したと説明されています。ウイスキーの正式な商品はこの1本が最初です。
          </p>

          <h2 id="line">2. Barrel Hall Series の造り</h2>
          <p>
            原料は、代表の出身地であるオーストラリア産の大麦麦芽です。米国製のハンマーミルで一般的なシングルモルトより細かく粉砕した仕込みと、「ホールマッシュ」と呼ばれる無濾過の仕込みの2種類の原酒をブレンドしていると説明されています。
          </p>
          <p>
            商品のコンセプトは、国の重要無形民俗文化財で日本三大火祭りの一つとされる野沢温泉の「道祖神祭り」から着想を得た「世代をつなぐ」です。ボトルは、祭りの御神木に使われるブナの木を3Dスキャンし、樹肌の質感を表面に写し取ったデザインです。
          </p>
          <p>
            蒸留所は2022年12月15日に村の中心部で開業しました。かつての缶詰工場を改装した建物で、テイスティングバーとギフトショップを併設しています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「野沢温泉 ウイスキー」「野沢温泉蒸留所」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。ジン（NOZAWA GIN・CLASSIC DRY GIN など）やセット、ミニボトルは除き、ウイスキーの単品だけを数えています。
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
            検索結果の大半は同じ蒸留所のジンで、ウイスキーと読み取れる落札は「NOZAWA ONSEN WHISKY」の1件だけでした。タイトルに商品名や容量の記載がないため、Barrel Hall Series と同じ商品かは確認できていません。1件では相場とはいえないため、参考として見てください。
          </p>
          <p>
            発売から日が浅く、二次流通はこれから出てくる段階です。当サイトでは、落札データが20件以上集まった段階で中央値を掲載します。売却を考える場合は、手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>Nozawa Onsen Distillery株式会社「<a href={off.pr} className={linkCls} rel="noopener" target="_blank">野沢温泉蒸留所初のシングルモルトウイスキー 2026年11/6(金)発売</a>」（PR TIMES・2026年9月26日・{off.checked_at}確認）</li>
            <li>Nozawa Onsen Distillery株式会社「<a href={off.pr0} className={linkCls} rel="noopener" target="_blank">2026年冬、野沢温泉蒸留所初のシングルモルトウイスキー発売へむけて ティーザーサイトを公開</a>」（PR TIMES・2026年6月29日）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/mars-whisky-shinshu-teika/" className={linkCls}>マルス信州蒸溜所（長野県）のウイスキーの定価</Link></li>
              <li><Link href="/articles/maoi-whisky-teika/" className={linkCls}>馬追 ウイスキーの定価</Link></li>
              <li><Link href="/articles/hakkaisan-whisky-teika/" className={linkCls}>八海山 ウイスキーの定価</Link></li>
              <li><Link href="/articles/masahiro-whisky-teika/" className={linkCls}>まさひろ ウイスキーの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/komoro-origin-teika/" className={linkCls}>KOMORO ORIGIN（小諸蒸留所）の定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
