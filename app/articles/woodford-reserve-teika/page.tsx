import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-08 新規「ウッドフォードリザーブ 定価」受け皿（kw-expansion peaty・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格はブラウンフォーマンジャパン PR TIMES 000000005.000137946（2024/2/27「価格改定のお知らせ」）の添付PDFのみ：
//   ウッドフォードリザーブ 750ml 希望小売価格（税別）旧 4,090円 → 新 4,450円（10%）・2024/7/1 出荷分から。同表のジャックダニエル ブラック700ml 2,550→2,800 等も同PDF。
//   同社の PR TIMES 配信一覧（RSS・2026/11/25 まで）にその後の価格改定のリリースはない（12/8 確認）＝「以後の改定は確認できない」と書く。
//   ダブルオークド 700ml（000000041・2025/11/17 再販売・43%）は価格の記載なし＝価格は書かない。税込額は当サイト計算（10%）。
// ⚠️ 落札額は data.json（ヤフオク落札の実測値・タイトル目視）のみ。ダブルオーク・マスターズコレクション・ライ・セット・ミニ・ダービー記念・旧ラベルは除外。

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
const ok = (a: Agg | undefined): boolean => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const y750 = Y["750"];
const y1000 = Y["1000"];
const fetchedAt = y750?.fetched_at ?? "2026-12-08";

const P_OLD = 4090; // 改定前 希望小売価格（税別）
const P_NEW = 4450; // 2024/7/1 出荷分から（税別）
const P_NEW_IN = Math.round(P_NEW * 1.1); // 当サイト計算（10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "ウッドフォードリザーブの定価｜750ml 希望小売価格4,450円（税別）・2024年7月改定とヤフオク落札中央値",
  description: "ウッドフォードリザーブ 750mlの希望小売価格は、ブラウンフォーマンジャパンが2024年7月1日出荷分から4,090円→4,450円（税別）に改定しています。改定表の内容と、ヤフオクの落札中央値（750ml・1000ml）を掲載しています。",
  alternates: { canonical: "/articles/woodford-reserve-teika/" },
};

const faqs = [
  {
    q: "ウッドフォードリザーブの定価はいくらですか？",
    a: `ブラウンフォーマンジャパンの「価格改定のお知らせ」（2024年2月27日）では、ウッドフォードリザーブ 750mlの希望小売価格は2024年7月1日出荷分から${yenFmt(P_NEW)}（税別）です。消費税10%を加えると${yenFmt(P_NEW_IN)}になります（当サイト計算）。`,
  },
  {
    q: "値上げ前はいくらでしたか？",
    a: `改定前は${yenFmt(P_OLD)}（税別）で、改定率は10%と記載されています。同じ表では、ジャックダニエル ブラック700mlも2,550円から2,800円（税別）に改定されています。`,
  },
  {
    q: "その後も値上げはありましたか？",
    a: "ブラウンフォーマンジャパンが PR TIMES で配信したリリース（2026年11月まで）には、2024年7月以降の価格改定の告知はありませんでした。店頭価格は販売店ごとに異なります。",
  },
  {
    q: "ダブルオークドの定価はいくらですか？",
    a: "2025年11月13日のリリースで、ダブルオークド 700ml（43%）の2025年11月17日からの再販売が告知されていますが、価格の記載はありません。そのため当ページでは掲載していません。",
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
  { id: "teika", label: "1. ウッドフォードリザーブの定価（2024年7月改定）" },
  { id: "kaitei", label: "2. 同じ改定で値上げされた銘柄" },
  { id: "souba", label: "3. ヤフオクの落札額" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function WoodfordReserveTeikaPage() {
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
            <li><span className="text-foreground">ウッドフォードリザーブ</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ウッドフォードリザーブの定価｜2024年7月改定後の希望小売価格とヤフオク落札中央値</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>750mlの希望小売価格は<strong>{yenFmt(P_NEW)}（税別）</strong>です（2024年7月1日出荷分から・改定前 {yenFmt(P_OLD)}）。</li>
              <li>税込では{yenFmt(P_NEW_IN)}（当サイトが消費税10%で計算）です。</li>
              {y750 && ok(y750) && <li>ヤフオクの750ml単品の落札中央値は<strong>{yenFmt(y750.median as number)}</strong>（{y750.filtered_n}件）で、税別の希望小売価格の約{Math.round(((y750.median as number) / P_NEW) * 100)}%です。</li>}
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

          <h2 id="teika">1. ウッドフォードリザーブの定価（2024年7月改定）</h2>
          <p>
            ウッドフォードリザーブの国内の希望小売価格は、ブラウンフォーマンジャパンが2024年2月27日に PR TIMES で配信した「価格改定のお知らせ」の添付資料（PDF）に載っています。
            原材料・資材・エネルギー価格の高騰を背景に、2024年7月1日出荷分から改定すると説明されています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>改定前（税別）</th><th>改定後（税別）</th><th>改定率</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>ウッドフォードリザーブ 750ml</strong></td><td>{yenFmt(P_OLD)}</td><td>{yenFmt(P_NEW)}</td><td>10%</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※ブラウンフォーマンジャパン「価格改定のお知らせ」（2024年2月27日）添付PDFより（{off.checked_at}確認）。同社の PR TIMES 配信（2026年11月25日まで）に、その後の価格改定の告知はありません。現在の店頭価格は確認していません。
          </p>
          <p>
            改定表の商品名は「ウッドフォードリザーブ 750ml」です。当サイトでは、定番のディスティラーズ セレクト（750ml）の価格として扱っています。
            2025年11月17日に再販売されたダブルオークド（700ml・43%）は、リリースに価格の記載がないため掲載していません。
          </p>

          <h2 id="kaitei">2. 同じ改定で値上げされた銘柄</h2>
          <p>同じ添付資料の表から、当サイトで扱うウイスキーを抜き出しました。ウッドフォードリザーブの改定率（10%）は、ジャックダニエル ブラックと同じです。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>改定前（税別）</th><th>改定後（税別）</th><th>改定率</th></tr>
              </thead>
              <tbody>
                <tr><td>ジャックダニエル ブラック 700ml</td><td>2,550円</td><td>2,800円</td><td>10%</td></tr>
                <tr><td>ジャックダニエル ブラック 1000ml</td><td>3,370円</td><td>3,710円</td><td>10%</td></tr>
                <tr><td>ジャックダニエル テネシーハニー 700ml</td><td>2,390円</td><td>2,580円</td><td>8%</td></tr>
                <tr><td>ジェントルマンジャック 750ml</td><td>3,350円</td><td>3,620円</td><td>10%</td></tr>
                <tr><td>ウッドフォードリザーブ 750ml</td><td>4,090円</td><td>4,450円</td><td>10%</td></tr>
                <tr><td>ベンリアック 10年 700ml</td><td>5,190円</td><td>5,710円</td><td>10%</td></tr>
                <tr><td>グレンドロナック 12年 700ml</td><td>5,770円</td><td>7,510円</td><td>30%</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※表は添付資料の「主な価格改定実施品目」の一部です（テキーラ等は省略）。</p>
          <p>
            ジャックダニエルの落札相場は<Link href="/articles/jack-daniels-kaitori/" className={linkCls}>ジャックダニエルの買取相場</Link>、ほかのバーボンは<Link href="/articles/makers-mark-kaitori/" className={linkCls}>メーカーズマーク</Link>・<Link href="/articles/four-roses-kaitori/" className={linkCls}>フォアローゼズ</Link>のページにまとめています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額</h2>
          <p>
            ヤフオクの落札済みオークションを「ウッドフォードリザーブ」「woodford reserve」で検索し、重複を除いた{y750?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            定番品（ディスティラーズ セレクト）の単品だけを容量別に数え、ダブルオーク・マスターズコレクション・ライ・ミニボトル・セット・ケンタッキーダービー記念ラベル・旧ラベル（ラブロー＆グラハム表記）は除外しています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {[y750, y1000].map((a) =>
                  a ? (
                    <tr key={a.label}>
                      <td><strong>{a.label}</strong></td>
                      <td>{ok(a) ? yenFmt(a.median as number) : "データ不足（n<20）"}</td>
                      <td>n={a.filtered_n}件</td>
                      <td>{range(a)}</td>
                      <td>{fmtDate(a.end_date_from)}〜{fmtDate(a.end_date_to)}</td>
                    </tr>
                  ) : null
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。外れ値はIQR（四分位範囲の1.5倍）で除いています。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。1000mlは改定表に記載がない容量のため、希望小売価格との比較は750mlだけで行っています。
          </p>
          {y750 && ok(y750) && y1000 && ok(y1000) && (
            <p>
              750mlの落札中央値（{yenFmt(y750.median as number)}）は税別の希望小売価格（{yenFmt(P_NEW)}）を下回っており、1000mlの中央値（{yenFmt(y1000.median as number)}）との差も小さい結果でした。
              750mlの落札額の上限も{yenFmt(y750.max ?? 0)}で、今回の集計では希望小売価格（税別）を超える落札はありませんでした。
            </p>
          )}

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
            <li>ブラウンフォーマンジャパン「<a href={off.bfj_2024_0227} className={linkCls} rel="noopener" target="_blank">ブラウンフォーマンジャパン、7月1日出荷分よりジャックダニエル等主力製品を価格改定</a>」（2024年2月27日・PR TIMES）および<a href={off.bfj_2024_0227_pdf} className={linkCls} rel="noopener" target="_blank">添付資料「価格改定のお知らせ」（PDF）</a>（{off.checked_at}確認）</li>
            <li>ブラウンフォーマンジャパン「<a href={off.bfj_2025_1113} className={linkCls} rel="noopener" target="_blank">「ウッドフォードリザーブ ダブルオークド」11月17日再販売開始</a>」（2025年11月13日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y750?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/buffalo-trace-teika/" className={linkCls}>バッファロートレースの定価（容量別）</Link></li>
              <li><Link href="/articles/jack-daniels-kaitori/" className={linkCls}>ジャックダニエルの買取相場</Link></li>
              <li><Link href="/articles/makers-mark-kaitori/" className={linkCls}>メーカーズマークの買取相場</Link></li>
              <li><Link href="/articles/four-roses-kaitori/" className={linkCls}>フォアローゼズの買取相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/sirdavis-teika/" className={linkCls}>サーデイヴィスの定価と落札額</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
