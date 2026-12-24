import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-14 新規「駒ヶ岳 ピーテッド」定価の受け皿（kw-expansion jpwhisky・20時の回・手書き＝週次再生成の対象外）。
// tsunuki-whisky-teika・mars-maltage-cosmo-teika と同じ定価型。買取相場は mars-komagatake-kaitori（書き分け・相互リンク）。
// 価格は本坊酒造の公式「新商品のご案内」のみ（2026-12-14 確認）:
//   2026/09/30 シングルモルト駒ヶ岳 Peated × Sherry 700ml・50%・参考小売価格 9,000円（税抜）・10月上旬・数量限定（本数記載なし）・JAN 4976881509740
//   比較用: 2025/07/29 PDF シングルモルト駒ヶ岳 700ml 45% 参考小売価格（税込）7,920円・9月上旬／2026/08/24 200ml 45% 2,500円（税抜）・9月中旬
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。秋田屋 穂坂レッドワイン＆ピーテッド・シングルカスク（長野屋等）・セットは別物＝除外。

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
const fetchedAt = Y["px"]?.fetched_at ?? "2026-12-14";
const rawN = Y["px"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "px", name: "シングルモルト駒ヶ岳 Peated × Sherry", spec: "700ml・50%", n: "数量限定", price: "9,000円（税込9,900円）", rel: "2026年10月上旬", src: "news_px" },
  { key: null, name: "（参考）シングルモルト駒ヶ岳", spec: "700ml・45%", n: "定番品", price: "7,200円（税込7,920円）", rel: "2025年9月上旬", src: "pdf_std" },
  { key: null, name: "（参考）シングルモルト駒ヶ岳 200ml", spec: "200ml・45%", n: "定番品", price: "2,500円（税込2,750円）", rel: "2026年9月中旬", src: "news_200" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "駒ヶ岳 ピーテッドの定価｜シングルモルト駒ヶ岳 Peated × Sherryは9,000円（税抜）",
  description: "本坊酒造 マルス駒ヶ岳蒸溜所の限定品「シングルモルト駒ヶ岳 Peated × Sherry」の価格を、本坊酒造の新商品案内でまとめました。参考小売価格は9,000円（税抜・税込9,900円）、700ml・50%で2026年10月上旬に発売されました。定番品との価格差とヤフオクの落札額も掲載しています。",
  alternates: { canonical: "/articles/komagatake-peated-sherry-teika/" },
};

const faqs = [
  {
    q: "駒ヶ岳 ピーテッドの定価はいくらですか？",
    a: "本坊酒造の案内では、シングルモルト駒ヶ岳 Peated × Sherry（700ml・50%）の参考小売価格は9,000円（税抜）です。税込では9,900円です。",
  },
  {
    q: "いつ発売されましたか？",
    a: "本坊酒造は2026年9月30日に発表し、発売期日を10月上旬としています。数量限定ですが、本数は公表されていません。",
  },
  {
    q: "定番のシングルモルト駒ヶ岳との違いは何ですか？",
    a: "定番品は多彩な原酒をブレンドした45%のシングルモルトで、参考小売価格は税込7,920円です。Peated × Sherryはピーテッドモルト原酒をシェリー樽で熟成させた50%の限定品で、税込9,900円です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、Peated × Sherryの単品は${range(Y["px"])}（${Y["px"]?.filtered_n ?? 0}件）でした。20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. Peated × Sherryの価格と定番品との比較" },
  { id: "line", label: "2. Peated × Sherryの特徴" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function KomagatakePeatedSherryTeikaPage() {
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
            <li><span className="text-foreground">駒ヶ岳 ピーテッドの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">駒ヶ岳 ピーテッドの定価｜シングルモルト駒ヶ岳 Peated × Sherryの参考小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>シングルモルト駒ヶ岳 Peated × Sherryは参考小売価格9,000円（税抜）</strong>です（700ml・50%・数量限定）。税込では9,900円です。</li>
              <li>2026年10月上旬に発売された、定番の「シングルモルト駒ヶ岳」の限定シリーズ第一弾です。</li>
              <li>定番品（700ml・45%）の参考小売価格は税込7,920円で、Peated × Sherryは税込で1,980円高い設定です。</li>
              <li>価格は本坊酒造の公式サイト「新商品のご案内」の記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. Peated × Sherryの価格と定番品との比較</h2>
          <p>
            「駒ヶ岳 ピーテッド」で探されているのは、長野県宮田村の本坊酒造 マルス駒ヶ岳蒸溜所が2026年9月30日に発表した「シングルモルト駒ヶ岳 Peated × Sherry」です。本坊酒造の新商品案内に載っている価格と、比較のための定番品の価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>参考小売価格（税抜）</th><th>発売</th></tr>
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
            ※参考小売価格は本坊酒造の新商品案内（Peated × Sherry：2026年9月30日、200ml：2026年8月24日）と2025年7月29日のニュースリリース（定番700ml・税込表示）の記載です。税込額は税抜の参考小売価格に消費税10%を加えた計算値です（定番700mlは発表の税込額）。「参考小売価格は、販売価格を拘束するものではありません」と注記されています（{off.checked_at}確認）。
          </p>
          <p>
            Peated × Sherryは「数量限定」とされていますが、本数は案内に書かれていません。6本入りの段ボールで出荷され、化粧箱入りです。発売期日は「10月上旬」と案内されています。
          </p>
          <p>
            駒ヶ岳の限定品には、年1回のエディションや「アサギマダラの里」、IPAカスク フィニッシュなどもありますが、このページではピーテッド原酒を使った今回の限定品を扱っています。駒ヶ岳全体の買取相場は「マルス駒ヶ岳の買取価格・相場」のページをご覧ください。
          </p>

          <h2 id="line">2. Peated × Sherryの特徴</h2>
          <p>
            本坊酒造によると、Peated × Sherryはマルス駒ヶ岳蒸溜所のピーテッドモルト原酒をシェリー樽で熟成させた限定生産のシングルモルトです。オレンジピールやハチミツの香りにピートの香りが広がり、シェリー樽由来の甘い味わいと、ほろ苦く上品な白い煙のような余韻があると紹介されています。
          </p>
          <p>
            もとになった定番の「シングルモルト駒ヶ岳」は、年1回の限定エディションとして出していたものを、2011年の蒸留再開から14年を経て通年で供給できるようにした商品で、2025年9月に発売されました。Peated × Sherryは、その定番品とは趣の異なる「駒ヶ岳」を数量限定で出す限定シリーズの第一弾と位置づけられています。
          </p>
          <p>
            ラベルには、長野県の県獣ニホンカモシカが蒸溜所周辺の環境とともに描かれています。度数は定番品の45%に対して50%です。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「駒ヶ岳 Peated」「駒ヶ岳 ピーテッド」「駒ヶ岳 シェリー ピーテッド」で検索し、重複を除いた{rawN}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。2本以上のセット、酒販店のプライベートボトル（穂坂レッドワインカスク＆ピーテッドモルト）、シングルカスクのピーテッド、他銘柄との組み合わせは除き、Peated × Sherryの単品だけを数えています。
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
            取得時点の単品の落札は6,875円〜9,400円で、8,000円台が中心でした。税込の参考小売価格9,900円を下回っています。発売から2か月ほどで件数が20件に届かないため、中央値は出していません。
          </p>
          <p>
            なお、15本まとめての出品や、他の限定品との2本セットも落札されていますが、1本あたりの額が読み取れないため集計に入れていません。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>本坊酒造「<a href={off.news_px} className={linkCls} rel="noopener" target="_blank">新商品のご案内「シングルモルト駒ヶ岳 Peated × Sherry」</a>」（2026年9月30日・{off.checked_at}確認）</li>
            <li>本坊酒造「<a href={off.pdf_std} className={linkCls} rel="noopener" target="_blank">シングルモルトの定番となるジャパニーズウイスキー「シングルモルト駒ヶ岳」9月上旬 新発売</a>」（ニュースリリース PDF・2025年7月29日）</li>
            <li>本坊酒造「<a href={off.news_200} className={linkCls} rel="noopener" target="_blank">新商品のご案内「シングルモルト駒ヶ岳 200ml」</a>」（2026年8月24日）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/mars-komagatake-kaitori/" className={linkCls}>マルス駒ヶ岳の買取価格・相場</Link></li>
              <li><Link href="/articles/tsunuki-whisky-teika/" className={linkCls}>津貫 ウイスキー（本坊酒造）の定価</Link></li>
              <li><Link href="/articles/mars-maltage-cosmo-teika/" className={linkCls}>マルス モルテージ（越百）の定価</Link></li>
              <li><Link href="/articles/lucky-cat-whisky-teika/" className={linkCls}>ザ・ラッキーキャット（マルスウイスキー）の定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/komoro-origin-teika/" className={linkCls}>KOMORO ORIGIN（小諸蒸留所）の定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
