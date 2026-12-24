import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-07 新規「ロングロウ 定価」受け皿（kw-expansion peaty・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は輸入元ウィスク・イーの商品ページのみ：
//   ロングロウ（年数表記なし）700ml・46%・メーカー希望小売価格（本体）9,700円・JAN 610854000264（whisk-e.co.jp/products/longrow/）。
//   比較用：スプリングバンク 10年 700ml・46%・本体 10,000円（whisk-e.co.jp/products/springbank10yo/）。いずれも 2026-12-07 確認。
//   税込額は当サイトの計算（×1.1）。改定履歴はウィスク・イーのページに無い＝書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。出品タイトルでは「ロングロウ ピーテッド 46% 700ml」と書かれる年数表記なしの品を集計。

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
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-07";

const P_EX = 9700; // メーカー希望小売価格（本体）
const P_IN = Math.round(P_EX * 1.1); // 税込換算（当サイト計算）
const SB10 = 10000; // スプリングバンク 10年 本体（比較用）
const pct = ok(y) ? Math.round(((y.median as number) / P_IN) * 100) : null;

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `ロングロウの定価｜メーカー希望小売価格9,700円（本体）・ヤフオク落札中央値${med ?? ""}との差`,
  description: `ロングロウ（年数表記なし・700ml・46%）の定価は、輸入元ウィスク・イーの商品ページでメーカー希望小売価格9,700円（本体）です。ヤフオクの落札中央値（${med ?? "集計中"}）と比べ、同じ蒸溜所のスプリングバンク10年との価格差もまとめています。`,
  alternates: { canonical: "/articles/longrow-teika/" },
};

const faqs = [
  {
    q: "ロングロウの定価はいくらですか？",
    a: `輸入元ウィスク・イーの商品ページでは、ロングロウ（700ml・46%）のメーカー希望小売価格は${yenFmt(P_EX)}（本体）です。消費税10%を加えると${yenFmt(P_IN)}になります（当サイト計算）。価格は販売店の価格設定を拘束するものではないと注記されています。`,
  },
  {
    q: "「ロングロウ ピーテッド」と「ロングロウ」は同じ商品ですか？",
    a: "ウィスク・イーの商品名は「ロングロウ」ですが、ヤフオクの出品タイトルでは、年数表記のない700ml・46%のボトルの多くが「ロングロウ ピーテッド」と書かれています。当サイトは、年数表記がなく700ml・46%と書かれた出品を同じ区分として集計しました。ラベルの表記はボトルの時期によって異なる場合があります。",
  },
  {
    q: "ロングロウはスプリングバンクと何が違いますか？",
    a: "ロングロウはスプリングバンク蒸溜所で造られる銘柄です。ウィスク・イーの説明では、ピートだけで48時間乾燥させたフェノール値50〜55ppmの麦芽を使い、2回蒸溜で造られます。同じ輸入元のスプリングバンク 10年（700ml・46%）のメーカー希望小売価格は10,000円（本体）です。",
  },
  {
    q: "ロングロウはヤフオクでいくらで落札されていますか？",
    a: ok(y)
      ? `当サイトの集計では、年数表記なしの700mlの落札中央値は${med}（n=${y.filtered_n}件・取得日 ${fetchedAt}）で、税込換算の定価（${yenFmt(P_IN)}）の約${pct}%です。`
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
  { id: "teika", label: "1. ロングロウの定価（メーカー希望小売価格）" },
  { id: "about", label: "2. ロングロウとは" },
  { id: "souba", label: "3. ヤフオク落札中央値と定価の差" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function LongrowTeikaPage() {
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
            <li><span className="text-foreground">ロングロウの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ロングロウの定価｜輸入元のメーカー希望小売価格とヤフオク落札中央値</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>ロングロウ（年数表記なし・700ml・46%）のメーカー希望小売価格は<strong>{yenFmt(P_EX)}（本体）</strong>、税込換算で{yenFmt(P_IN)}です（輸入元ウィスク・イーの商品ページ）。</li>
              <li>同じスプリングバンク蒸溜所の<strong>スプリングバンク 10年（{yenFmt(SB10)}・本体）</strong>より{yenFmt(SB10 - P_EX)}低い設定です。</li>
              {ok(y) && <li>ヤフオクの700mlの落札中央値は<strong>{med}</strong>（n={y.filtered_n}件）で、税込換算の定価の約{pct}%です。</li>}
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

          <h2 id="teika">1. ロングロウの定価（メーカー希望小売価格）</h2>
          <p>
            ロングロウの日本の正規輸入元はウィスク・イーです。同社の商品ページには、年数表記のない「ロングロウ」1品が掲載されており、メーカー希望小売価格は本体{yenFmt(P_EX)}と記載されています。
            税込の表示はないため、下の表の税込額は当サイトが消費税10%で計算した値です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>メーカー希望小売価格（本体）</th><th>税込換算（当サイト計算）</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>ロングロウ</strong>（年数表記なし）</td><td>700ml・46%</td><td>{yenFmt(P_EX)}</td><td>{yenFmt(P_IN)}</td></tr>
                <tr><td>スプリングバンク 10年（比較）</td><td>700ml・46%</td><td>{yenFmt(SB10)}</td><td>{yenFmt(Math.round(SB10 * 1.1))}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※ウィスク・イーの商品ページ（ロングロウ・スプリングバンク 10年）より（{off.checked_at}確認）。価格は販売店の自主的な価格設定を拘束するものではないと注記されています。過去の価格改定の履歴は同ページに記載がないため掲載していません。
          </p>
          <p>
            ウィスク・イーが扱うスプリングバンク蒸溜所の商品のうち、ロングロウは年数表記のない1品だけが商品ページに載っています。
            ヤフオクに出品されている年数表記のあるロングロウ（18年・21年など）や「レッド」シリーズは、同社の商品ページに掲載されておらず、メーカー希望小売価格を確認できないため、このページでは定価を掲載していません。
          </p>

          <h2 id="about">2. ロングロウとは</h2>
          <p>
            ロングロウは、スコットランド・キャンベルタウンのスプリングバンク蒸溜所で造られるシングルモルトです。ウィスク・イーの説明によると、ピートだけで48時間乾燥させたフェノール値50〜55ppmの麦芽を使い、2回蒸溜で仕上げています。
            同じ蒸溜所のスプリングバンク（軽くピートを焚いた麦芽・2回半蒸溜）やヘーゼルバーン（ノンピート麦芽・3回蒸溜）とは、麦芽と蒸溜回数が異なります（いずれもウィスク・イーの商品ページの説明）。
          </p>
          <p>
            年数表記のないロングロウは、さまざまな熟成年数・樽の原酒を合わせて造られていると説明されています。商品ページには、JANコード（610854000264）・6本入り・重量1,300gといった流通上の仕様も記載されています。
          </p>

          <h2 id="souba">3. ヤフオク落札中央値と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「ロングロウ」「longrow」で検索し、重複を除いた{y?.raw_n}件の出品タイトルを確認しました。
            「ロングロウ」は衣類など別の商品にも多く使われる語のため、タイトルに「ピーテッド」とあり年数表記のない700mlの出品だけを集計しています。18年・21年などの年数品、レッド、100プルーフ、蒸溜所のハンドフィル、セット品は除外しました。IQR（四分位範囲の1.5倍）で外れ値を除いた中央値です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>中央の半数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>ロングロウ</strong>（年数表記なし・700ml・46%）</td>
                    <td>{med ?? "データ不足（n<20）"}</td>
                    <td>n={y.filtered_n}件</td>
                    <td>{ok(y) ? `${yenFmt(y.q1 as number)}〜${yenFmt(y.q3 as number)}` : "—"}</td>
                    <td>{range(y)}</td>
                    <td>{fmtDate(y.end_date_from)}〜{fmtDate(y.end_date_to)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大150件です。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。
          </p>
          {ok(y) && (
            <p>
              落札中央値{med}は、税込換算の定価（{yenFmt(P_IN)}）より{yenFmt(P_IN - (y.median as number))}低く、本体価格（{yenFmt(P_EX)}）と比べても約{Math.round(((y.median as number) / P_EX) * 100)}%の水準です。
              集計した落札の最高額は{y.max ? yenFmt(y.max) : "—"}で、税込の定価を上回る取引は見られませんでした。集計した期間では、未開栓品でも定価を下回る価格での取引が中心でした。
            </p>
          )}

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>年数表記を確認する</strong>: 18年・21年や「レッド」などの限定品は、年数表記なしのロングロウとは別の相場です。ラベルの年数とシリーズ名をそのまま伝えてください。</li>
            <li><strong>容量と度数を確認する</strong>: 集計は700ml・46%の出品です。750mlの旧ボトルや100プルーフ（57.1%）は別の商品として扱われます。</li>
            <li><strong>スプリングバンクも一緒に確認する</strong>: 同じ蒸溜所の相場は<Link href="/articles/springbank-nv-kaitori/" className={linkCls}>スプリングバンクの買取価格</Link>にまとめています。手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>をご覧ください。</li>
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
            <li>ウィスク・イー「<a href={off.whiske_longrow} className={linkCls} rel="noopener" target="_blank">ロングロウ</a>」商品ページ（{off.checked_at}確認）</li>
            <li>ウィスク・イー「<a href={off.whiske_springbank10} className={linkCls} rel="noopener" target="_blank">スプリングバンク 10年</a>」商品ページ（{off.checked_at}確認）</li>
            <li>ウィスク・イー「<a href={off.whiske_hazelburn10} className={linkCls} rel="noopener" target="_blank">ヘーゼルバーン 10年</a>」商品ページ（製法の説明・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の中央値を算出。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/springbank-nv-kaitori/" className={linkCls}>スプリングバンクの買取価格</Link></li>
              <li><Link href="/articles/springbank-15-kaitori/" className={linkCls}>スプリングバンク 15年の買取相場</Link></li>
              <li><Link href="/articles/kilkerran-teika/" className={linkCls}>キルケラン（グレンガイル蒸溜所）の定価と落札相場</Link></li>
              <li><Link href="/articles/classic-laddie-teika/" className={linkCls}>クラシックラディの定価と落札相場</Link></li>
              <li><Link href="/articles/octomore-teika/" className={linkCls}>オクトモアの定価と落札相場</Link></li>
              <li><Link href="/articles/ardbeg-kelpie/" className={linkCls}>アードベッグ ケルピーの定価と落札額</Link></li>
              <li><Link href="/articles/hazelburn-10-teika/" className={linkCls}>ヘーゼルバーン 10年の定価と落札相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/springbank-15-teika/" className={linkCls}>スプリングバンク 15年の定価と落札額</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
