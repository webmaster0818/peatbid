import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-14 新規「馬追 ウイスキー」定価の受け皿（kw-expansion jpwhisky・20時の回・手書き＝週次再生成の対象外）。
// yabu-whisky-teika・ontake-whisky-teika と同じブランド別定価一覧の型。
// 価格は MAOI株式会社（馬追蒸溜所）の PR TIMES 000000003.000154464（2026/10/27）のみ（2026-12-14 確認）:
//   メタモルフォシス 3年 Audax 500ml・50%・標準小売価格 15,840円（税込）・1,000本／Bishop 500ml・50%・11,990円（税込）・1,300本。
//   一般販売 2026/12/1・出荷 11月中旬以降・ファンクラブ先行（各200本）。ニューボーン等のミニボトルは価格の一次情報なし＝表に入れない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。200ml・ニューポット・ジン・ブランデー・セットは除外。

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
const fetchedAt = Y["aud"]?.fetched_at ?? "2026-12-14";
const rawN = Y["aud"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "aud", name: "メタモルフォシス 3年 Audax（アウダクス）", spec: "500ml・50%", n: "1,000本", price: "15,840円", rel: "2026年12月1日", src: "pr" },
  { key: "bis", name: "メタモルフォシス 3年 Bishop（ビショップ）", spec: "500ml・50%", n: "1,300本", price: "11,990円", rel: "2026年12月1日", src: "pr" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "馬追 ウイスキーの定価｜馬追蒸溜所「メタモルフォシス 3年」Audax 15,840円・Bishop 11,990円",
  description: "北海道長沼町の馬追蒸溜所が2026年12月1日に発売した初の3年熟成シングルモルト「メタモルフォシス 3年」の価格を、運営会社の発表でまとめました。Audax（北海道産モルト×シェリー樽）は15,840円、Bishop（英国産モルト×バーボン樽）は11,990円（いずれも税込・500ml）です。",
  alternates: { canonical: "/articles/maoi-whisky-teika/" },
};

const faqs = [
  {
    q: "馬追 ウイスキーの定価はいくらですか？",
    a: "MAOI株式会社の発表では、メタモルフォシス 3年 Audax（500ml・50%）の標準小売価格は15,840円（税込）、Bishop（500ml・50%）は11,990円（税込）です。",
  },
  {
    q: "いつ、どこで発売されましたか？",
    a: "一般販売は2026年12月1日に始まりました。全国の酒類販売店・オンラインショップのほか、馬追蒸溜所の公式オンラインショップと直売所でも販売されています。ファンクラブ会員向けには10月26日から先行予約が行われました。",
  },
  {
    q: "Audax と Bishop の違いは何ですか？",
    a: "Audaxは北海道中標津町産モルト100％をシェリー樽で熟成させたもの、Bishopは英国産モルト100％をバーボン樽で熟成させたものです。製造本数はAudaxが1,000本、Bishopが1,300本です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、Audaxが${range(Y["aud"])}（${Y["aud"]?.filtered_n ?? 0}件）、Bishopが${range(Y["bis"])}（${Y["bis"]?.filtered_n ?? 0}件）でした。いずれも20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. メタモルフォシス 3年の価格" },
  { id: "line", label: "2. Audax と Bishop の違い" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function MaoiWhiskyTeikaPage() {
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
            <li><span className="text-foreground">馬追 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">馬追 ウイスキーの定価｜メタモルフォシス 3年 Audax・Bishopの標準小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>Audax（アウダクス）は標準小売価格15,840円（税込）</strong>です（500ml・50%・1,000本）。</li>
              <li><strong>Bishop（ビショップ）は11,990円（税込）</strong>です（500ml・50%・1,300本）。</li>
              <li>馬追蒸溜所で初めての3年熟成の正式リリースで、一般販売は2026年12月1日に始まりました。</li>
              <li>価格は運営会社 MAOI株式会社の発表（PR TIMES・2026年10月27日）の記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. メタモルフォシス 3年の価格</h2>
          <p>
            「馬追 ウイスキー」で探されているのは、北海道夕張郡長沼町の馬追（まおい）蒸溜所のシングルモルトです。運営会社の MAOI株式会社は2026年10月27日に、3年以上熟成させた原酒を使った「Metamorphosis（メタモルフォシス）3年 シングルモルト・ジャパニーズウイスキー」2種類を発表しました。発表に載っている価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>標準小売価格（税込）</th><th>発売</th></tr>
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
            ※価格・本数・発売日は MAOI株式会社の発表（PR TIMES・2026年10月27日）の記載です。価格は「標準小売価格」として税込で示されています（{off.checked_at}確認）。
          </p>
          <p>
            2本の価格差は3,850円です。発表によると、出荷は2026年11月中旬以降、一般販売は12月1日からで、全国の酒類販売店やオンラインショップのほか、馬追蒸溜所の公式オンラインショップと直売所でも扱われます。会員制ファンクラブ「馬追蒸溜所倶楽部」「プレミアム倶楽部」では10月26日から先行予約を受け付け、2商品それぞれ200本が会員枠に割り当てられました。
          </p>
          <p>
            馬追蒸溜所はこれまで、熟成途中の原酒を詰めたニューボーンや、3年熟成原酒をカスクストレングスで詰めたミニボトルを数量限定で出してきました。500mlボトルでの正式リリースは今回が初めてと説明されています。ミニボトル類は価格の一次情報を確認できなかったため、表には入れていません。
          </p>

          <h2 id="line">2. Audax と Bishop の違い</h2>
          <p>
            2本は同じ蒸溜所で造られていますが、原料のモルトと熟成樽が分かれています。Audaxは北海道中標津町産のノンピーテッド・モルトを100％使い、オロロソ・シェリーのホグスヘッド（225L）で熟成させた原酒をベースに、一部をオロロソ・シェリーとペドロヒメネス・シェリーのクォーターカスクへ移しています。熟成期間は最短3年6か月・最長3年9か月の原酒のバッティングです。
          </p>
          <p>
            Bishopは英国産のノンピーテッド・モルトを100％使い、アメリカン・スタンダードバレル（200L）のバーボン樽で熟成させた原酒に、一部をバーボンのクォーターカスクへ移した原酒を合わせています。熟成期間は3年10か月です。
          </p>
          <p>
            熟成は、旧ワイナリーの地下シェルター（温度変化が穏やかで湿度が高い）・蒸溜所1階のセラー・2階のテラス（日射や昼夜の温度差を受けやすい）の3か所を使い分けています。蒸溜所の前身は2006年設立のマオイワイナリーで、2022年にワイン醸造とウイスキー蒸溜を行う施設としてリニューアルしました。ウイスキーの生産量は年間40樽程度と説明されています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「馬追 ウイスキー」「馬追蒸溜所」「メタモルフォシス 馬追」「MAOI ウイスキー」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本以上のセット、200mlのニューポット・ニューボーン、ジン・ブランデーなど別の酒類は除き、3年・500mlのAudaxとBishopだけを数えています。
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
            一般販売から日が浅く、取得時点で3年・500mlの落札はAudax・Bishopとも1件ずつでした。どちらも標準小売価格を下回る額で落札されていますが、1件では相場とはいえないため、参考として見てください。
          </p>
          <p>
            落札の多くは、ジン「MYAOI GIN」のセットや、200mlのニューポット・ニューボーンです。当サイトでは、落札データが20件以上集まった段階で中央値を掲載します。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>MAOI株式会社「<a href={off.pr} className={linkCls} rel="noopener" target="_blank">馬追蒸溜所、初の3年熟成シングルモルト・ジャパニーズウイスキーを12月1日に発売</a>」（PR TIMES・2026年10月27日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/akkeshi-kaitori/" className={linkCls}>厚岸ウイスキーの買取相場（北海道）</Link></li>
              <li><Link href="/articles/yabu-whisky-teika/" className={linkCls}>養父 ウイスキーの定価</Link></li>
              <li><Link href="/articles/ontake-whisky-teika/" className={linkCls}>御岳 ウイスキーの定価</Link></li>
              <li><Link href="/articles/takazo-whisky-teika/" className={linkCls}>高藏 ウイスキー（高藏蒸留所）の定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
