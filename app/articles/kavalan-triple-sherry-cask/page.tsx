import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-06 新規「カバラン トリプルシェリーカスク」受け皿（kw-expansion whisky777・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は共同通信PRワイヤーのリリース（2021/11/9・発表元 カバラン、輸入販売 リードオフジャパン）の「商品概要」のみ：
//   700ml・40%・希望小売価格 11,550円（税込）・2021年11月下旬発売予定・原産国 台湾。
//   その後の価格改定は確認できていない＝「現在の定価」とは書かず「2021年の発表時」と書く。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。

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
const ok = (a: Agg | undefined): a is Agg => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const y = Y["700"];
const y1 = Y["1000"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-06";

const P_IN = 11550; // 希望小売価格（税込・2021年11月発表時）
const pct = ok(y) ? Math.round(((y.median as number) / P_IN) * 100) : null;

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `カバラン トリプルシェリーカスクの定価｜発売時の希望小売価格11,550円・ヤフオク落札中央値${med ?? ""}`,
  description: `カバラン トリプルシェリーカスクは2021年11月に発売された台湾のシングルモルトで、発表時の希望小売価格は700ml・40%で11,550円（税込）です。ヤフオクの落札中央値（${med ?? "集計中"}）と比べています。`,
  alternates: { canonical: "/articles/kavalan-triple-sherry-cask/" },
};

const faqs = [
  {
    q: "カバラン トリプルシェリーカスクの定価はいくらですか？",
    a: `2021年11月9日の発表では、カバラン トリプルシェリーカスク（700ml・40%）の希望小売価格は${yenFmt(P_IN)}（税込）です。その後の価格改定の発表は、当サイトでは確認できていません。`,
  },
  {
    q: "トリプルシェリーカスクの「トリプル」とは何ですか？",
    a: "オロロソ、ペドロヒメネス（PX）、モスカテルの3種類のシェリー樽でそれぞれ熟成させた原酒を組み合わせたことを指します。発表では、主体はオロロソ樽由来のドライフルーツの風味と説明されています。",
  },
  {
    q: "限定品ですか？",
    a: "発表時は限定品ではなく、台湾を皮切りにフランス、カナダ、シンガポール、中国、オーストラリア、ニュージーランド、グアム、日本で順次発売される「世界同時発売」の新商品として案内されています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: ok(y)
      ? `当サイトの集計では、700ml単品の落札中央値は${med}（n=${y.filtered_n}件・取得日 ${fetchedAt}）で、発表時の希望小売価格（税込${yenFmt(P_IN)}）の約${pct}%です。`
      : "落札データの件数が20件に満たないため、中央値は掲載していません。",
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
  { id: "teika", label: "1. トリプルシェリーカスクの定価（発表時の希望小売価格）" },
  { id: "tokucho", label: "2. 3種類のシェリー樽と発売の経緯" },
  { id: "souba", label: "3. ヤフオク落札中央値と定価の差" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function KavalanTripleSherryCaskPage() {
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
            <li><span className="text-foreground">カバラン トリプルシェリーカスク</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">カバラン トリプルシェリーカスクの定価｜発売時の希望小売価格とヤフオク落札中央値</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>カバラン トリプルシェリーカスクの希望小売価格は<strong>700ml・40%で{yenFmt(P_IN)}（税込）</strong>です（2021年11月9日の発表時）。</li>
              <li>台湾・宜蘭のカバラン蒸留所のシングルモルトで、日本ではリードオフジャパンが輸入販売しています。</li>
              {ok(y) && <li>ヤフオクの700ml単品の落札中央値は<strong>{med}</strong>（n={y.filtered_n}件）で、発表時の希望小売価格の約{pct}%です。</li>}
              <li>掲載している落札額は<strong>落札された市場価格</strong>です。業者の買取額はここから手数料等を引いた水準になります。</li>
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

          <h2 id="teika">1. トリプルシェリーカスクの定価（発表時の希望小売価格）</h2>
          <p>
            カバランは2021年11月9日、共同通信PRワイヤーを通じて新商品「カバラン トリプルシェリーカスク」の発売を発表しました。リリース末尾の商品概要に記載された仕様と価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>発表時の内容</th></tr>
              </thead>
              <tbody>
                <tr><td>商品名</td><td>カバラン トリプルシェリーカスク</td></tr>
                <tr><td>原産国</td><td>台湾</td></tr>
                <tr><td>容量・度数</td><td>700ml・40%</td></tr>
                <tr><td>希望小売価格</td><td><strong>{yenFmt(P_IN)}（税込）</strong></td></tr>
                <tr><td>発売日</td><td>2021年11月下旬予定</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※カバラン「世界同時発売！台湾プレミアムシングルモルトウイスキー『カバラン』新商品『カバラン トリプルシェリーカスク』発売のお知らせ」（2021年11月9日・共同通信PRワイヤー）より（{off.checked_at}確認）。
          </p>
          <p>
            価格は発売時点のもので、2021年11月当時の消費税率10%を含む金額です。その後に輸入元が価格を改定したかどうかは、当サイトでは公式の発表を見つけられていません。購入や売却の目安にする場合は、販売店の現在の表示もあわせてご確認ください。
          </p>

          <h2 id="tokucho">2. 3種類のシェリー樽と発売の経緯</h2>
          <p>
            名前の「トリプル」は、オロロソ、ペドロヒメネス（PX）、モスカテルの3種類のシェリー樽を指します。それぞれの樽で熟成させた原酒を組み合わせ、さらに後熟用の桶で3段階に分けてなじませる工程を経ていると発表されています。
            リリースでは、ペドロヒメネスを「甘口シェリーの王」、モスカテルを「甘口シェリーの女王」と紹介しています。
          </p>
          <p>
            発売は台湾から始まり、フランス、カナダ、シンガポール、中国、オーストラリア、ニュージーランド、グアム、日本の順に展開されました。数量限定の記載はなく、定番の新商品として扱われています。
            ボトルのキャップシールに引かれた銀色の線は、蒸留所を囲む中央山脈と雪山山脈を表すと説明されています。
          </p>

          <h2 id="souba">3. ヤフオク落札中央値と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを3つの検索語（「カバラン トリプルシェリー」「トリプルシェリーカスク」「KAVALAN triple sherry」）で検索し、重複を除いた{y?.raw_n}件の出品タイトルを確認しました。
            マッカランなど他銘柄の「トリプルカスク」、複数本のセット、干支ラベルや「特別限定版」と書かれた限定デザイン品、200mlのベビーボトルは除き、タイトルの容量表記で700mlと1000mlを分けています。IQR（四分位範囲の1.5倍）で外れ値を除いた値です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>落札中央値</th><th>件数</th><th>中央の半数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>700ml</strong>（40%）</td>
                    <td>{med ?? "データ不足（n<20）"}</td>
                    <td>n={y.filtered_n}件</td>
                    <td>{ok(y) ? `${yenFmt(y.q1 as number)}〜${yenFmt(y.q3 as number)}` : "—"}</td>
                    <td>{range(y)}</td>
                    <td>{fmtDate(y.end_date_from)}〜{fmtDate(y.end_date_to)}</td>
                  </tr>
                )}
                {y1 && (
                  <tr>
                    <td><strong>1000ml</strong>（40%）</td>
                    <td>{ok(y1) ? yenFmt(y1.median as number) : "データ不足（n<20）"}</td>
                    <td>n={y1.filtered_n}件</td>
                    <td>—</td>
                    <td>{range(y1)}</td>
                    <td>{fmtDate(y1.end_date_from)}〜{fmtDate(y1.end_date_to)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大150件です。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。1000mlは2021年のリリースに記載がない容量のため、参考として件数と範囲だけを示します。
          </p>
          {ok(y) && (
            <p>
              700mlの落札中央値{med}は、発表時の希望小売価格（税込{yenFmt(P_IN)}）より{yenFmt(P_IN - (y.median as number))}低い水準です。
              集計した700mlの落札額は最も高いもので{y.max ? yenFmt(y.max) : "—"}で、希望小売価格を上回る取引は見られませんでした。数量限定の記載がない商品で出品数も多く、未開栓でも定価より安く落札されていました。
            </p>
          )}

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>容量を確認する</strong>: 700mlのほかに1000mlの出品もあります。ラベルの容量表記をそのまま伝えると、査定の取り違えを防げます。</li>
            <li><strong>限定デザイン品と区別する</strong>: 干支ラベルや「特別限定版」と書かれたボトルは、通常品とは別の商品として扱われます。</li>
            <li><strong>箱の有無を伝える</strong>: 出品タイトルの多くに「箱付」と書かれています。手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>をご覧ください。</li>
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
            <li>カバラン「<a href={off.kyodo_2021_11} className={linkCls} rel="noopener" target="_blank">世界同時発売！台湾プレミアムシングルモルトウイスキー「カバラン」新商品「カバラン トリプルシェリーカスク」発売のお知らせ</a>」（2021年11月9日・共同通信PRワイヤー・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の中央値を算出。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glen-grant-arboralis-cask-strength/" className={linkCls}>グレングラント アルボラリス カスクストレングスの定価と落札相場</Link></li>
              <li><Link href="/articles/classic-laddie-teika/" className={linkCls}>クラシックラディの定価と落札相場</Link></li>
              <li><Link href="/articles/chivas-regal-crystal-gold/" className={linkCls}>シーバスリーガル クリスタルゴールドの定価と落札額</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
