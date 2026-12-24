import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-08 新規「バッファロートレース 定価」受け皿（kw-expansion peaty・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は 明治屋 PR TIMES リリース 000000020.000105971（2025/12/17・カクテルコンペティション告知）末尾の表のみ：
//   容量 / POSコード / 参考小売価格（税抜）/ 度数 = 50ml 390円・375ml 2,300円・750ml 3,980円・1000ml 4,680円・いずれも45度。
//   同社 PR TIMES のバッファロー・トレース関連リリース（2022/10〜2026/3 の9本）で価格表があるのはこの1本だけ＝改定履歴は書かない。
//   税込は当サイト計算（10%）。明治屋のブランドページ（meidi-ya.co.jp/goods/alcohol/buffalo_trace/）は 12/8 時点 404＝使わない。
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
const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const ok = (a: Agg | undefined): boolean => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const y750 = Y["750"];
const y1000 = Y["1000"];
const med750 = ok(y750) ? yenFmt(y750.median as number) : null;
const fetchedAt = y750?.fetched_at ?? "2026-12-08";

// 明治屋リリース（2025/12/17）記載の参考小売価格（税抜）
const SIZES = [
  { ml: 50, ex: 390 },
  { ml: 375, ex: 2300 },
  { ml: 750, ex: 3980 },
  { ml: 1000, ex: 4680 },
];
const inc = (ex: number) => Math.round(ex * 1.1);
const perMl = (ex: number, ml: number) => (Math.round((ex / ml) * 100) / 100).toFixed(2);
const P750 = 3980;

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "バッファロートレースの定価｜750ml 参考小売価格3,980円（税抜）・容量別の価格とヤフオク落札中央値",
  description: "バッファロートレースの参考小売価格は、輸入元の明治屋が2025年12月に公表した表で750ml 3,980円（税抜）、1000ml 4,680円、375ml 2,300円、50ml 390円（いずれも45度）です。容量別の1mlあたりの価格と、ヤフオクの落札中央値を掲載しています。",
  alternates: { canonical: "/articles/buffalo-trace-teika/" },
};

const faqs = [
  {
    q: "バッファロートレースの定価はいくらですか？",
    a: `輸入元の明治屋が2025年12月17日に PR TIMES で配信したリリースでは、750ml（45度）の参考小売価格は${yenFmt(P750)}（税抜）です。税込（10%）に換算すると${yenFmt(inc(P750))}です。`,
  },
  {
    q: "1000mlや375mlの価格はいくらですか？",
    a: "同じリリースの表では、1000mlが4,680円、375mlが2,300円、50mlが390円（いずれも税抜・45度）です。",
  },
  {
    q: "どの容量が割安ですか？",
    a: `参考小売価格を1mlあたりに直すと、1000mlが${perMl(4680, 1000)}円、750mlが${perMl(3980, 750)}円、375mlが${perMl(2300, 375)}円、50mlが${perMl(390, 50)}円で、大きい容量ほど割安です（当サイト計算）。`,
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y750
      ? med750
        ? `当サイトが ${fetchedAt} に集計した750ml単品の落札中央値は${med750}（${y750.filtered_n}件）で、参考小売価格（税込${yenFmt(inc(P750))}）を下回っています。`
        : `750ml単品の落札額は${range(y750)}（${y750.filtered_n}件）です。20件未満のため中央値は掲載していません。`
      : "落札データを集計中です。",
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
  { id: "teika", label: "1. バッファロートレースの定価（容量別）" },
  { id: "about", label: "2. 輸入元の明治屋が紹介する特徴" },
  { id: "souba", label: "3. ヤフオクの落札中央値と定価の差" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function BuffaloTraceTeikaPage() {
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
            <li><span className="text-foreground">バッファロートレースの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">バッファロートレースの定価｜容量別の参考小売価格とヤフオク落札中央値</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>750ml（45度）の参考小売価格は<strong>{yenFmt(P750)}（税抜）</strong>、税込換算で{yenFmt(inc(P750))}です（輸入元 明治屋・2025年12月17日のリリース）。</li>
              <li>1000mlは4,680円、375mlは2,300円、50mlは390円（いずれも税抜）です。</li>
              {y750 && med750 && <li>ヤフオクの750ml単品の落札中央値は<strong>{med750}</strong>です（{y750.filtered_n}件・税込換算の定価の約{Math.round(((y750.median as number) / inc(P750)) * 100)}%）。</li>}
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

          <h2 id="teika">1. バッファロートレースの定価（容量別）</h2>
          <p>
            輸入元の明治屋は、2025年12月17日に PR TIMES で配信したカクテルコンペティションのお知らせの末尾に、バッファロー・トレースの容量別の参考小売価格を掲載しています。
            その表の価格に、当サイトで税込換算（10%）と1mlあたりの価格を加えました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>参考小売価格（税抜）</th><th>税込換算（当サイト計算）</th><th>1mlあたり（税抜）</th></tr>
              </thead>
              <tbody>
                {SIZES.map((s) => (
                  <tr key={s.ml}>
                    <td>{s.ml}ml</td>
                    <td>{s.ml === 750 ? <strong>{yenFmt(s.ex)}</strong> : yenFmt(s.ex)}</td>
                    <td>{yenFmt(inc(s.ex))}</td>
                    <td>{perMl(s.ex, s.ml)}円</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※アルコール度数はいずれも45度。明治屋のリリース（2025年12月17日・PR TIMES）より（{off.checked_at}確認）。参考小売価格のため、実際の店頭価格は販売店によって異なります。明治屋が PR TIMES で配信したバッファロー・トレース関連のリリースのうち、価格表があるのはこの1本だけで、以前の価格や改定の経緯は確認できていません。
          </p>
          <p>
            1mlあたりで比べると、1000mlは750mlより約{Math.round((1 - 4680 / 1000 / (3980 / 750)) * 100)}%割安です。
            同じアメリカン・ウイスキーの<Link href="/articles/woodford-reserve-teika/" className={linkCls}>ウッドフォードリザーブ</Link>（750ml 4,450円税別・2024年7月改定）と比べると、750mlで470円低い価格設定です。
          </p>

          <h2 id="about">2. 輸入元の明治屋が紹介する特徴</h2>
          <p>
            同じリリースでは、バッファロー・トレースを「バニラや蜂蜜に加え、オレンジやアンズのフルーティなアロマ」と長期熟成による芳醇な風味、まろやかな飲み口が特徴のプレミアム・バーボン・ウイスキーと紹介しています。
            蒸留所については、現在も稼働を続けるアメリカ最古の蒸留所で、世界で最も多くの受賞メダルを獲得している蒸留所と説明されています。
          </p>
          <p>
            明治屋はこの銘柄を使った若手バーテンダー向けのカクテルコンペティションの開催を2025年10月に発表し、2026年2月19日に決勝を行っています（2026年3月のリリース）。
            2023年7月には、東京ウイスキー＆スピリッツ コンペティション（TWSC）2023 のウイスキー部門で金賞を受賞したことも同社のリリースで発表されています。
          </p>

          <h2 id="souba">3. ヤフオクの落札中央値と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「バッファロートレース」「バッファロー トレース」で検索し、重複を除いた{y750?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            通常品の単品だけを数え、同じ蒸留所の別銘柄（ブラントン・イーグルレア・ウェラーなど）、複数本のセット、グッズは除外しています。外れ値はIQR（四分位範囲の1.5倍）で除きました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {[["750ml", y750], ["1000ml", y1000]].map(([lab, a]) => {
                  const g = a as Agg | undefined;
                  if (!g) return null;
                  return (
                    <tr key={lab as string}>
                      <td><strong>{lab as string}</strong>（45%）</td>
                      <td>{ok(g) ? yenFmt(g.median as number) : "データ不足（n<20）"}</td>
                      <td>n={g.filtered_n}件</td>
                      <td>{range(g)}</td>
                      <td>{fmtDate(g.end_date_from)}〜{fmtDate(g.end_date_to)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>
          {y750 && med750 && y750.max && (
            <p>
              750mlの落札中央値（{med750}）は、参考小売価格の税込換算（{yenFmt(inc(P750))}）より{yenFmt(inc(P750) - (y750.median as number))}低い水準です。
              集計した範囲の最高額（{yenFmt(y750.max)}）でも参考小売価格（税抜）を下回っていました。未開栓と記載された出品を含めても、定価を上回る取引は見られませんでした。
            </p>
          )}

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>容量を確かめる</strong>: 750mlと1000mlで価格が異なります。ラベルや瓶の表示で容量を確認してから査定を依頼してください。</li>
            <li><strong>同じ蒸留所の別銘柄と区別する</strong>: ラベルに「バッファロー・トレース蒸留所」と書かれていても、ブラントンやイーグルレアなどは別の銘柄で、価格帯も異なります。</li>
            <li><strong>手取りで比べる</strong>: 落札中央値が定価を下回っているため、オークションに出す場合は手数料・送料を差し引いた手取りと、買取業者の提示額を比べることをおすすめします。手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>をご覧ください。</li>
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
            <li>株式会社明治屋「<a href={off.meidiya_2025_1217} className={linkCls} rel="noopener" target="_blank">「バッファロー・トレース」カクテルコンペティションファイナル 開催のお知らせ！BUFFALO TRACE COCKTAIL COMPETITION -NEXT POUR- THE FINAL</a>」（2025年12月17日・PR TIMES・{off.checked_at}確認）。容量別の参考小売価格・度数はこのリリースの表によります。</li>
            <li>株式会社明治屋「<a href="https://prtimes.jp/main/html/rd/p/000000004.000105971.html" className={linkCls} rel="noopener" target="_blank">バッファロー・トレースがTWSC2023で金賞受賞！</a>」（2023年7月5日・PR TIMES）、「<a href="https://prtimes.jp/main/html/rd/p/000000023.000105971.html" className={linkCls} rel="noopener" target="_blank">「バッファロー・トレース」カクテルコンペティション -NEXT POUR- ファイナル開催！！</a>」（2026年3月26日・PR TIMES）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y750?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/woodford-reserve-teika/" className={linkCls}>ウッドフォードリザーブの定価</Link></li>
              <li><Link href="/articles/jack-daniels-kaitori/" className={linkCls}>ジャックダニエルの買取価格</Link></li>
              <li><Link href="/articles/wild-turkey-highball-can/" className={linkCls}>ワイルドターキー ハイボール缶の定価</Link></li>
              <li><Link href="/articles/wild-turkey-masters-keep/" className={linkCls}>ワイルドターキー マスターズキープの定価</Link></li>
              <li><Link href="/articles/high-west-bourbon-teika/" className={linkCls}>ハイウエスト バーボンの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/sirdavis-teika/" className={linkCls}>サーデイヴィスの定価と落札額</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
