import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-07 新規「キルケラン 定価」受け皿（kw-expansion peaty・20時の回・手書き＝週次再生成の対象外）。
// 価格は輸入元ウィスク・イーの商品ページのみ（2026-12-07 確認）:
//   キルケラン 12年 700ml・46%・メーカー希望小売価格（本体）10,000円・発売日 2016/11/14・商品コード KLKR-MALT-12YO・JAN 610854002527。
//   バーボン樽70%・シェリー樽30%、ライトピート麦芽（約15ppm）・2回蒸溜・年産約10万リットル（同ページ）。
//   ウィスク・イーのグレンガイル蒸溜所の商品一覧に載っているのは12年のみ＝ヘビリーピーテッド・8年カスクストレングス・16年の定価は書かない。
//   比較：スプリングバンク 10年 本体10,000円・ロングロウ 本体9,700円（同社商品ページ）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。n<20 の区分は範囲だけ。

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
const y12 = Y["12"];
const med12 = ok(y12) ? yenFmt(y12.median as number) : null;
const fetchedAt = y12?.fetched_at ?? "2026-12-07";

const P_EX = 10000; // メーカー希望小売価格（本体）
const P_IN = 11000; // 当サイト計算（消費税10%）

const rows: { key: string; name: string; note: string }[] = [
  { key: "12", name: "キルケラン 12年（700ml・46%）", note: "定番品" },
  { key: "hp", name: "ヘビリーピーテッド（700ml・各バッチ合算）", note: "バッチごとに度数が異なる" },
  { key: "8cs", name: "8年 カスクストレングス（700ml・各樽合算）", note: "シェリー・バーボン・ポート樽など" },
  { key: "16", name: "16年（700ml・各年リリース合算）", note: "年ごとのリリース" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `キルケランの定価｜12年のメーカー希望小売価格10,000円（本体）とヤフオク落札中央値${med12 ?? ""}`,
  description: `キルケラン 12年（700ml・46%）の定価は、輸入元ウィスク・イーの商品ページでメーカー希望小売価格10,000円（本体）です。ヤフオクの落札中央値（${med12 ?? "集計中"}）と、ヘビリーピーテッド・8年カスクストレングス・16年の落札額をまとめています。`,
  alternates: { canonical: "/articles/kilkerran-teika/" },
};

const faqs = [
  {
    q: "キルケランの定価はいくらですか？",
    a: `輸入元ウィスク・イーの商品ページでは、キルケラン 12年（700ml・46%）のメーカー希望小売価格は${yenFmt(P_EX)}（本体）です。消費税10%を加えると${yenFmt(P_IN)}になります（税込額は当サイトの計算）。`,
  },
  {
    q: "ヘビリーピーテッドや8年カスクストレングスの定価はわかりますか？",
    a: "2026年12月7日時点で、ウィスク・イーのグレンガイル蒸溜所の商品一覧に掲載されているのは12年のみでした。ほかのボトルの希望小売価格は確認できていないため、当サイトでは掲載していません。",
  },
  {
    q: "キルケラン12年はヤフオクでいくらで落札されていますか？",
    a: y12
      ? med12
        ? `当サイトが ${fetchedAt} に集計した700ml単品の落札中央値は${med12}（${y12.filtered_n}件・範囲${range(y12)}）です。`
        : `当サイトが ${fetchedAt} に集計した700ml単品の落札額は${range(y12)}（${y12.filtered_n}件）です。`
      : "落札データを集計中です。",
  },
  {
    q: "キルケランはどこの蒸溜所のウイスキーですか？",
    a: "キャンベルタウンのグレンガイル蒸溜所（2004年開業）のシングルモルトです。ウィスク・イーの説明では、姉妹蒸溜所のスプリングバンクでフロアモルティングした約15ppmのライトピート麦芽を使い、スプリングバンクの職人が年に3か月ほど蒸溜しています。",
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
  { id: "teika", label: "1. キルケラン 12年の定価と商品情報" },
  { id: "souba", label: "2. ヤフオクの落札額（12年・ヘビリーピーテッド・8年・16年）" },
  { id: "sa", label: "3. 定価と落札中央値の差" },
  { id: "campbeltown", label: "4. 同じ輸入元のキャンベルタウン銘柄との比較" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function KilkerranTeikaPage() {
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
            <li><span className="text-foreground">キルケランの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">キルケランの定価｜12年のメーカー希望小売価格とヤフオク落札相場</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>キルケラン 12年のメーカー希望小売価格は<strong>700ml {yenFmt(P_EX)}（本体）</strong>です（輸入元ウィスク・イーの商品ページ、{off.checked_at}確認）。</li>
              {y12 && <li>ヤフオクの12年 700ml単品は{med12 ? <>落札中央値<strong>{med12}</strong>（{y12.filtered_n}件）</> : <>{range(y12)}（{y12.filtered_n}件）</>}でした。</li>}
              <li>ヘビリーピーテッド・8年カスクストレングス・16年は、輸入元の商品一覧に掲載がなく、定価は確認できていません。落札額のみ掲載しています。</li>
              <li>落札額は個人間の取引価格です。買取業者の査定額は、ここから販売経費を差し引いた水準になるのが一般的です。</li>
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

          <h2 id="teika">1. キルケラン 12年の定価と商品情報</h2>
          <p>
            キルケランは、キャンベルタウンに2004年に開業したグレンガイル蒸溜所のシングルモルトです。日本ではウィスク・イーが輸入しており、同社の商品ページに価格と仕様が掲載されています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>キルケラン 12年（Kilkerran 12 years old）</td></tr>
                <tr><th>容量・度数</th><td>700ml・46%</td></tr>
                <tr><th>メーカー希望小売価格</th><td>{yenFmt(P_EX)}（本体）／税込 {yenFmt(P_IN)}（当サイト計算）</td></tr>
                <tr><th>発売日（商品ページの記載）</th><td>2016年11月14日</td></tr>
                <tr><th>樽構成</th><td>バーボン樽70%・シェリー樽30%</td></tr>
                <tr><th>麦芽</th><td>スプリングバンクでフロアモルティングしたライトピート麦芽（約15ppm）</td></tr>
                <tr><th>JANコード</th><td>610854002527</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※ウィスク・イー「キルケラン12年」商品ページより（{off.checked_at}確認）。同ページには「価格は販売店の自主的な価格設定を拘束するものではありません」と記載されています。
          </p>
          <p>
            商品ページによると、グレンガイル蒸溜所は1925年に閉鎖された同名の蒸溜所と同じ敷地に建てられ、年間の生産量は約10万リットルです。蒸溜は年に3か月ほど、姉妹蒸溜所スプリングバンクの職人が行っています。
            生産量が少ないため、店頭で見かける機会が限られる銘柄です。
          </p>

          <h2 id="souba">2. ヤフオクの落札額（12年・ヘビリーピーテッド・8年・16年）</h2>
          <p>
            ヤフオクの落札済みオークションを「キルケラン」「kilkerran」の2語で検索し、重複を除いた{y12?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            2本以上のセット、他銘柄との組み合わせ、容量が700ml以外の出品は除き、外れ値はIQR（四分位範囲の1.5倍）で除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const a = Y[r.key];
                  if (!a) return null;
                  return (
                    <tr key={r.key}>
                      <td><strong>{r.name}</strong><br /><span className="text-xs text-warm-gray">{r.note}</span></td>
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
            ※取得日 {fetchedAt}。1回の検索で取得できるのは最大150件です。ヘビリーピーテッドと8年カスクストレングスは、バッチや樽の種類が異なるボトルを合算した参考値です。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>

          <h2 id="sa">3. 定価と落札中央値の差</h2>
          {y12 && ok(y12) ? (
            <p>
              12年の落札中央値（{med12}）は、メーカー希望小売価格の税込額（{yenFmt(P_IN)}）の約{Math.round(((y12.median as number) / P_IN) * 100)}%でした。
              範囲は{range(y12)}で、落札額の多くは希望小売価格（税込）を下回っていました。
              ヘビリーピーテッドの中央値は12年より高い水準にありますが、こちらは定価が確認できていないため比較していません。
            </p>
          ) : (
            <p>12年の落札件数が20件未満のため、中央値と定価の比較は掲載していません。</p>
          )}
          <p>
            売却する際は、ラベルの年数表記（12年・8年・16年）と、ヘビリーピーテッドの場合はバッチ番号と度数を伝えると、別のボトルと取り違えられにくくなります。
          </p>

          <h2 id="campbeltown">4. 同じ輸入元のキャンベルタウン銘柄との比較</h2>
          <p>ウィスク・イーの商品ページに掲載された、キャンベルタウンの定番品のメーカー希望小売価格（本体）です。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>銘柄</th><th>蒸溜所</th><th>容量・度数</th><th>希望小売価格（本体）</th></tr>
              </thead>
              <tbody>
                <tr><td>キルケラン 12年（このページ）</td><td>グレンガイル</td><td>700ml・46%</td><td>10,000円</td></tr>
                <tr><td>スプリングバンク 10年</td><td>スプリングバンク</td><td>700ml・46%</td><td>10,000円</td></tr>
                <tr><td><Link href="/articles/longrow-teika/" className={linkCls}>ロングロウ</Link></td><td>スプリングバンク</td><td>700ml・46%</td><td>9,700円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※いずれもウィスク・イーの商品ページより（{off.checked_at}確認）。</p>
          <p>
            スプリングバンクの相場は<Link href="/articles/springbank-nv-kaitori/" className={linkCls}>スプリングバンクの買取価格</Link>、売却の手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。
          </p>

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
            <li>ウィスク・イー「<a href={off.whiske_kilkerran12y} className={linkCls} rel="noopener" target="_blank">キルケラン12年</a>」商品ページ（{off.checked_at}確認）</li>
            <li>ウィスク・イー「<a href={off.whiske_springbank10yo} className={linkCls} rel="noopener" target="_blank">スプリングバンク10年</a>」「<a href={off.whiske_longrow} className={linkCls} rel="noopener" target="_blank">ロングロウ</a>」商品ページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y12?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/longrow-teika/" className={linkCls}>ロングロウの定価と落札中央値</Link></li>
              <li><Link href="/articles/springbank-nv-kaitori/" className={linkCls}>スプリングバンクの買取価格</Link></li>
              <li><Link href="/articles/port-charlotte-10-teika/" className={linkCls}>ポートシャーロット 10年の定価と落札中央値</Link></li>
              <li><Link href="/articles/glenfarclas-decades/" className={linkCls}>グレンファークラス ディケイズの定価と落札額</Link></li>
              <li><Link href="/articles/isle-of-raasay/" className={linkCls}>アイル・オブ・ラッセイの定価と落札額</Link></li>
              <li><Link href="/articles/hazelburn-10-teika/" className={linkCls}>ヘーゼルバーン 10年の定価と落札相場</Link></li>
              <li><Link href="/articles/glen-scotia-10-teika/" className={linkCls}>グレンスコシア 10年の定価と落札額</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
