import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-07 新規「ポートシャーロット 10年 定価」受け皿（kw-expansion whisky777・20時の回・手書き＝週次再生成の対象外）。
// 価格の出典は輸入元レミー コアントロー ジャパンの2点のみ：
//   ① PR TIMES 000000074.000016452（2018/7/17）＝2018/9/3 発売・50度・700ml・希望小売価格（本体）7,000円・フェノール値40PPM・
//      熟成樽 1stフィル アメリカンウイスキー樽65%／2ndフィル アメリカンウイスキー樽10%／2ndフィル フレンチワイン樽25%・スコットランド産大麦100%。
//      旧「スコティッシュ・バーレイ」は 2018/8/31 出荷まで。
//   ② レミー コアントロー「2024 PRODUCT LINEUP」カタログ PDF（2024/4 作成）＝ポートシャーロット 10年 50%/700ml 税込7,920円（本体7,200円）。
//      カタログに価格の種別（希望小売価格等）の記載はない＝「カタログ掲載価格」と書く。2024年以降の改定は未確認。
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
const ok = (a: Agg | undefined): a is Agg => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const y = Y["10"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-07";

const P2018 = 7000; // 2018年発表の希望小売価格（本体）
const P2024_EX = 7200; // 2024年カタログ（本体）
const P2024_IN = 7920; // 同（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `ポートシャーロット 10年の定価｜本体7,200円（税込7,920円・2024年カタログ）とヤフオク落札中央値${med ?? ""}`,
  description: `ポートシャーロット 10年（700ml・50%）の定価を、輸入元レミー コアントロー ジャパンの発表で整理しました。2018年の発売時は希望小売価格7,000円（本体）、2024年の製品カタログでは7,200円（税込7,920円）です。ヤフオクの落札中央値（${med ?? "集計中"}）との差も掲載しています。`,
  alternates: { canonical: "/articles/port-charlotte-10-teika/" },
};

const faqs = [
  {
    q: "ポートシャーロット 10年の定価はいくらですか？",
    a: `輸入元レミー コアントロー ジャパンの2024年版製品カタログでは、700ml・50%で税込${yenFmt(P2024_IN)}（本体${yenFmt(P2024_EX)}）と掲載されています。2018年の発売時のリリースでは、希望小売価格${yenFmt(P2018)}（本体）でした。2024年以降の価格改定の有無は確認できていません。`,
  },
  {
    q: "ポートシャーロット 10年はいつ発売されましたか？",
    a: "2018年9月3日（月）です。それまでの定番品「ポートシャーロット スコティッシュ・バーレイ」の後継にあたり、ブランドとして初めて年数表記をつけた定番品とリリースで説明されています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y
      ? med
        ? `当サイトが ${fetchedAt} に集計した700ml単品の落札中央値は${med}（${y.filtered_n}件・範囲${range(y)}）です。`
        : `当サイトが ${fetchedAt} に集計した700ml単品の落札額は${range(y)}（${y.filtered_n}件）です。`
      : "落札データを集計中です。",
  },
  {
    q: "ポートシャーロットはどこの蒸溜所のウイスキーですか？",
    a: "アイラ島のブルックラディ蒸留所が造る、ヘビリー・ピーテッド（フェノール値40PPM）のブランドです。同じ蒸留所のノンピートの銘柄がザ・クラシック・ラディ、さらにピートの強い銘柄がオクトモアです。",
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
  { id: "teika", label: "1. ポートシャーロット 10年の定価（2018年と2024年）" },
  { id: "spec", label: "2. 商品の仕様と熟成樽" },
  { id: "souba", label: "3. ヤフオクの落札額" },
  { id: "laddie", label: "4. ブルックラディ蒸留所のほかの銘柄" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function PortCharlotte10TeikaPage() {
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
            <li><span className="text-foreground">ポートシャーロット 10年の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ポートシャーロット 10年の定価｜輸入元の発表価格の推移とヤフオク落札中央値</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>輸入元レミー コアントロー ジャパンの2024年版製品カタログでは<strong>700ml 税込{yenFmt(P2024_IN)}（本体{yenFmt(P2024_EX)}）</strong>です。</li>
              <li>2018年9月3日の発売時のリリースでは、希望小売価格<strong>{yenFmt(P2018)}（本体）</strong>でした。</li>
              {y && <li>ヤフオクの700ml単品は{med ? <>落札中央値<strong>{med}</strong>（{y.filtered_n}件）</> : <>{range(y)}（{y.filtered_n}件）</>}でした。</li>}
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

          <h2 id="teika">1. ポートシャーロット 10年の定価（2018年と2024年）</h2>
          <p>
            輸入元が公表した価格は2つ確認できました。発売時のリリースと、2024年版の製品カタログです。本体価格は2018年から2024年までに200円上がっています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>時点</th><th>出典</th><th>本体価格</th><th>税込</th></tr>
              </thead>
              <tbody>
                <tr><td>2018年7月（発売告知）</td><td>レミー コアントロー ジャパン リリース「希望小売価格（本体）」</td><td>{yenFmt(P2018)}</td><td>—（リリースに記載なし）</td></tr>
                <tr><td>2024年（製品カタログ）</td><td>レミー コアントロー「2024 PRODUCT LINEUP」</td><td>{yenFmt(P2024_EX)}</td><td>{yenFmt(P2024_IN)}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※いずれも{off.checked_at}確認。カタログには価格の種別（希望小売価格など）の記載がないため、「カタログ掲載価格」として扱っています。2024年以降に改定があったかは確認できていません。購入時は販売店の価格をご確認ください。
          </p>

          <h2 id="spec">2. 商品の仕様と熟成樽</h2>
          <p>2018年のリリースに記載された仕様です。カタログの記載（50%・700ml・フェノール値40ppm）とも一致しています。</p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>ポートシャーロット 10年（PORT CHARLOTTE 10yo）</td></tr>
                <tr><th>容量・度数</th><td>700ml・50度</td></tr>
                <tr><th>フェノール値</th><td>40PPM（ヘビリー・ピーテッド）</td></tr>
                <tr><th>大麦</th><td>スコットランド産大麦100%</td></tr>
                <tr><th>熟成樽</th><td>1stフィル アメリカンウイスキー樽65%・2ndフィル アメリカンウイスキー樽10%・2ndフィル フレンチワイン樽25%</td></tr>
                <tr><th>瓶詰め</th><td>アイラ島の湧き水で加水・ノンチルフィルター・着色料無添加</td></tr>
                <tr><th>発売日</th><td>2018年9月3日（月）</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            リリースでは、それまでの定番品「ポートシャーロット スコティッシュ・バーレイ」の後継にあたり、限定生産だった10年熟成品を主力の定番品にしたと説明されています。スコティッシュ・バーレイは2018年8月31日出荷分までで、ボトルはこの切り替えで緑色のガラスに変わりました。
            売却時は、旧品（スコティッシュ・バーレイ）や蒸溜年入りの限定品と区別できるよう、ラベルの「10」の表記と度数（50%）を伝えると確実です。
          </p>

          <h2 id="souba">3. ヤフオクの落札額</h2>
          <p>
            ヤフオクの落札済みオークションを「ポートシャーロット 10年」「port charlotte 10」の2語で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            2本以上のセット、蒸溜年入りの限定品（2004・2011・2013 など）・独立瓶詰め・アイラ・バーレイを除いた700mlの単品だけを数え、外れ値はIQR（四分位範囲の1.5倍）で除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>ポートシャーロット 10年</strong>（700ml・50%）</td>
                    <td>{med ?? "データ不足（n<20）"}</td>
                    <td>n={y.filtered_n}件</td>
                    <td>{range(y)}</td>
                    <td>{fmtDate(y.end_date_from)}〜{fmtDate(y.end_date_to)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。1回の検索で取得できるのは最大150件です。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>
          {y && ok(y) && (
            <p>
              落札中央値（{med}）は、2024年カタログの税込価格（{yenFmt(P2024_IN)}）の約{Math.round(((y.median as number) / P2024_IN) * 100)}%でした。
              定番品として流通量が多く、新品の店頭価格を下回る水準で取引されています。
            </p>
          )}

          <h2 id="laddie">4. ブルックラディ蒸留所のほかの銘柄</h2>
          <p>
            ポートシャーロットと同じブルックラディ蒸留所の銘柄について、当サイトでは次のページで定価と落札額を掲載しています。
          </p>
          <ul>
            <li><Link href="/articles/classic-laddie-teika/" className={linkCls}>ザ・クラシック・ラディの定価</Link>（ノンピートの主力品）</li>
            <li><Link href="/articles/octomore-teika/" className={linkCls}>オクトモアの定価</Link>（スーパー・ヘビリー・ピーテッド）</li>
          </ul>
          <p>
            売却の手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。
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
            <li>レミー コアントロー ジャパン「<a href={off.remy_2018_0717} className={linkCls} rel="noopener" target="_blank">へビリー・ピーテッド アイラ・シングルモルト・スコッチウイスキー 新「ポートシャーロット」誕生</a>」（2018年7月17日・PR TIMES・{off.checked_at}確認）</li>
            <li>レミー コアントロー「<a href={off.remy_catalog_2024} className={linkCls} rel="noopener" target="_blank">2024 PRODUCT LINEUP</a>」（PDF・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/classic-laddie-teika/" className={linkCls}>ザ・クラシック・ラディの定価と落札相場</Link></li>
              <li><Link href="/articles/octomore-teika/" className={linkCls}>オクトモアの定価と落札額</Link></li>
              <li><Link href="/articles/kilkerran-teika/" className={linkCls}>キルケランの定価と落札相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
