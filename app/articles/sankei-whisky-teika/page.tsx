import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-14 新規「燦景 ウイスキー」価格の受け皿（kw-expansion jpwhisky・20時の回・手書き＝週次再生成の対象外）。
// samachagan-teika・kanosuke-highball-teika と同じ定価型（販売元が1社の商品＝販売元の発表価格）。
// 価格は KURAND株式会社の PR TIMES 000000652.000006894（2026/2/18）と kurand.jp/pages/sankei のみ（2026-12-14 確認）:
//   燦景 -sankei- 500ml・43%・原材料モルト・製造元 神息酒造（奈良県）・販売価格 9,800円（税込）・抽選 2/18 17:00〜3/4 13:00・7月中旬以降順次発送。
//   スコットランド・スペイン・日本の3か国のモルトウイスキーをブレンドしテキーラ樽で熟成（ジャパニーズウイスキーではない）。本数・希望小売価格の記載なし。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。取得時点で該当0件。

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
const fetchedAt = Y["sk"]?.fetched_at ?? "2026-12-14";
const rawN = Y["sk"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "sk", name: "燦景 -sankei-", spec: "500ml・43%", n: "数量限定（抽選）", price: "9,800円", rel: "2026年2月抽選・7月中旬以降発送", src: "pr" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "燦景 ウイスキーの価格｜テキーラ樽熟成「燦景 -sankei-」はクランド販売価格9,800円（税込）",
  description: "テキーラ樽で熟成させたモルトウイスキー「燦景 -sankei-」の価格を、販売元 KURAND（オンライン酒屋クランド）の発表でまとめました。500ml・43%で販売価格9,800円（税込）、製造元は奈良県の神息酒造です。抽選販売の時期とヤフオクの落札状況も掲載しています。",
  alternates: { canonical: "/articles/sankei-whisky-teika/" },
};

const faqs = [
  {
    q: "燦景 ウイスキーの価格はいくらですか？",
    a: "販売元の KURAND株式会社の発表では、燦景 -sankei-（500ml・43%）の販売価格は9,800円（税込）です。",
  },
  {
    q: "どこで買えましたか？",
    a: "KURANDが運営するオンライン酒屋「クランド」で、2026年2月18日から3月4日まで抽選販売が行われました。発送は7月中旬以降に順次と案内されています。",
  },
  {
    q: "ジャパニーズウイスキーですか？",
    a: "スコットランド・スペイン・日本の3か国のモルトウイスキーをブレンドしているため、日本洋酒酒造組合の基準でいうジャパニーズウイスキーには当たりません。製造元は奈良県の神息酒造です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: "当サイトの集計時点では、燦景の落札は見つかりませんでした。落札データが集まり次第、掲載します。",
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
  { id: "teika", label: "1. 燦景 -sankei- の価格" },
  { id: "line", label: "2. 燦景の原酒とテキーラ樽" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function SankeiWhiskyTeikaPage() {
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
            <li><span className="text-foreground">燦景 ウイスキーの価格</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">燦景 ウイスキーの価格｜燦景 -sankei- の販売価格と抽選販売の内容</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>燦景 -sankei- の販売価格は9,800円（税込）</strong>です（500ml・43%）。</li>
              <li>オンライン酒屋「クランド」を運営する KURAND株式会社が、2026年2月18日から3月4日まで抽選販売を行いました。発送は7月中旬以降と案内されています。</li>
              <li>製造元は奈良県の神息酒造で、スコットランド・スペイン・日本の3か国のモルトウイスキーをブレンドし、テキーラ樽で熟成させています。</li>
              <li>価格は KURAND株式会社の発表（PR TIMES・2026年2月18日）と特設ページの記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 燦景 -sankei- の価格</h2>
          <p>
            「燦景（さんけい）ウイスキー」は、KURAND株式会社がオンライン酒屋「クランド」で抽選販売したモルトウイスキー「燦景 -sankei-」です。クランドは、扱う商品がすべてクランドだけで買えるオリジナル商品だと説明しており、燦景も同社の販売です。そのため、ここではメーカー希望小売価格ではなく、販売元が発表した販売価格を載せています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>販売価格（税込）</th><th>発売</th></tr>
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
            ※価格・容量・度数は KURAND株式会社の発表（PR TIMES・2026年2月18日）とクランドの特設ページの記載です。発表に本数と希望小売価格の記載はありません（{off.checked_at}確認）。
          </p>
          <p>
            抽選の応募期間は2026年2月18日17時から3月4日13時までで、当選者には3月4日以降に購入の案内が送られました。発送は2026年7月中旬以降に順次と案内されています。12月14日時点でも、クランドの特設ページには販売価格9,800円（税込）が表示されています。
          </p>

          <h2 id="line">2. 燦景の原酒とテキーラ樽</h2>
          <p>
            KURANDの発表によると、燦景は流通の少ないテキーラ樽を入手し、ノンピーテッドのモルトウイスキーを熟成させたものです。原酒にはスコットランド、スペイン、日本の3か国のモルトウイスキーが使われ、奈良県曽爾村の神息酒造がブレンドしました。
          </p>
          <p>
            海外の原酒を含むため、日本洋酒酒造組合の基準でいう「ジャパニーズウイスキー」には当たりません。国産のシングルモルトの定価と比べる場合は、この点を区別して見てください。
          </p>
          <p>
            神息酒造は、奈良県曽爾村にある奈良県唯一のウイスキー蒸留所として紹介されています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「燦景」「燦景 ウイスキー」「sankei ウイスキー」で検索し、重複を除いた{rawN}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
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
            取得時点では、タイトルに「燦景」を含む落札は見つかりませんでした。検索結果に表示されたのは、表記の近い別の商品だけです。抽選販売で当選者に直接届く商品のため、二次流通に出る数は限られると考えられます。
          </p>
          <p>
            当サイトでは、落札データが20件以上集まった段階で中央値を掲載します。売却を考える場合は、落札の実績が出てから手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>KURAND株式会社「<a href={off.pr} className={linkCls} rel="noopener" target="_blank">希少なテキーラ樽で仕込んだモルトウイスキー「燦景 -sankei-」の抽選販売を開始</a>」（PR TIMES・2026年2月18日）</li>
            <li>クランド「<a href={off.lp} className={linkCls} rel="noopener" target="_blank">燦景 -sankei- 特設ページ</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/samachagan-teika/" className={linkCls}>サマチャガン（長濱蒸溜所）の定価</Link></li>
              <li><Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価</Link></li>
              <li><Link href="/articles/komaki-whisky-teika/" className={linkCls}>小牧 ウイスキーの定価</Link></li>
              <li><Link href="/articles/tenkyo-whisky-teika/" className={linkCls}>天鏡 ウイスキー（KAZE）の定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
