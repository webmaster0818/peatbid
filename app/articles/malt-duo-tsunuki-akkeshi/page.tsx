import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-08 新規「津貫 厚岸 モルトデュオ」受け皿（kw-expansion whisky777・深夜02時の回・手書き＝週次再生成の対象外）。
// 製品情報は本坊酒造 公式「新商品のご案内」2024/10/11（hombo.co.jp/2024/new-product/20241011-newproduct-whisky/）のみ：
//   マルスウイスキー モルトデュオ 津貫×厚岸 2024・ブレンデッドモルト・51%・700ml 化粧箱入・参考小売価格 18,000円（税抜）・発売期日 11月下旬・本数限定。
//   2018年に互いのモルト原酒を交換し、マルス津貫蒸溜所で熟成した「津貫」「厚岸」の原酒をヴァッティング。シリーズ2回目（1回目＝駒ヶ岳×秩父 2021）。
//   税込額・販売本数は公式に記載なし＝書かない。駒ヶ岳×秩父 2021 の価格は今回確認していない＝書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。厚岸側の別商品（カパッチリカムイ 47%）・津貫×嘉之助は除外。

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
const ta = Y["ta"];
const kc = Y["kc"];
const fetchedAt = ta?.fetched_at ?? "2026-12-08";

const P_EX = 18000; // 参考小売価格（税抜）2024年10月発表

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "マルス モルトデュオ 津貫×厚岸の定価｜参考小売価格18,000円（税抜）・ヤフオク落札中央値",
  description: "マルスウイスキー モルトデュオ 津貫×厚岸 2024は、本坊酒造が2024年11月下旬に本数限定で発売したブレンデッドモルトです。公式の案内では51%・700ml・参考小売価格18,000円（税抜）。原酒交換の経緯と、ヤフオクの落札中央値を掲載しています。",
  alternates: { canonical: "/articles/malt-duo-tsunuki-akkeshi/" },
};

const faqs = [
  {
    q: "モルトデュオ 津貫×厚岸の定価はいくらですか？",
    a: `本坊酒造の2024年10月11日の新商品案内では、700ml（化粧箱入）・アルコール分51%で参考小売価格${yenFmt(P_EX)}（税抜）です。同じ案内に「参考小売価格は、販売価格を拘束するものではありません」と記載されています。`,
  },
  {
    q: "いつ発売されましたか？本数は決まっていますか？",
    a: "発売期日は「11月下旬」（2024年）、摘要は「本数限定」と案内されています。販売本数の具体的な数は公式の案内に記載がありません。",
  },
  {
    q: "どのような中身のウイスキーですか？",
    a: "マルス津貫蒸溜所（鹿児島）と厚岸蒸溜所（北海道）が2018年に互いのモルト原酒を交換し、津貫で熟成させた「津貫」「厚岸」の2つのモルト原酒をヴァッティングしたブレンデッドモルトです。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: ta
      ? ok(ta)
        ? `当サイトが ${fetchedAt} に集計した700ml単品の落札中央値は${yenFmt(ta.median as number)}（${ta.filtered_n}件・範囲${range(ta)}）です。`
        : `当サイトが ${fetchedAt} に集計した700ml単品の落札額は${range(ta)}（${ta.filtered_n}件）です。`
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
  { id: "teika", label: "1. 津貫×厚岸の定価と製品仕様" },
  { id: "exchange", label: "2. 原酒交換で生まれたモルトデュオ・シリーズ" },
  { id: "souba", label: "3. ヤフオクの落札額" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function MaltDuoTsunukiAkkeshiPage() {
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
            <li><span className="text-foreground">モルトデュオ 津貫×厚岸</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">マルス モルトデュオ 津貫×厚岸の定価｜参考小売価格とヤフオク落札中央値</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>参考小売価格は<strong>700ml {yenFmt(P_EX)}（税抜）</strong>です（本坊酒造 2024年10月11日の新商品案内）。</li>
              <li>アルコール分<strong>51%</strong>のブレンデッドモルト。2024年11月下旬に本数限定で発売されました。</li>
              {ta && ok(ta) && <li>ヤフオクの700ml単品の落札中央値は<strong>{yenFmt(ta.median as number)}</strong>（{ta.filtered_n}件・{fmtDate(ta.end_date_from)}〜{fmtDate(ta.end_date_to)}）です。</li>}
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

          <h2 id="teika">1. 津貫×厚岸の定価と製品仕様</h2>
          <p>
            本坊酒造は2024年10月11日、公式サイトの新商品案内で「マルスウイスキー モルトデュオ 津貫×厚岸 2024」の発売を告知しました。
            案内の「製品仕様」に記載された項目を表にしています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>製品名</th><td>MARS WHISKY Malt Duo TSUNUKI × AKKESHI</td></tr>
                <tr><th>酒類</th><td>ウイスキー（ブレンデッドモルト）</td></tr>
                <tr><th>原材料</th><td>モルト</td></tr>
                <tr><th>アルコール分</th><td>51%</td></tr>
                <tr><th>内容量</th><td>700ml（化粧箱入）</td></tr>
                <tr><th>参考小売価格</th><td>{yenFmt(P_EX)}（税抜）</td></tr>
                <tr><th>発売期日</th><td>11月下旬（2024年）</td></tr>
                <tr><th>摘要</th><td>本数限定</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※本坊酒造 公式サイトの新商品案内（2024年10月11日）より（{off.checked_at}確認）。税込額と販売本数は記載がないため掲載していません。発売時の価格であり、現在の店頭価格や在庫は確認していません。
          </p>

          <h2 id="exchange">2. 原酒交換で生まれたモルトデュオ・シリーズ</h2>
          <p>
            案内によると、マルス津貫蒸溜所（鹿児島）と厚岸蒸溜所（北海道）は、どちらも2016年に蒸留を始めた蒸溜所です。
            気候がまったく異なる2つの蒸溜所が2018年に互いのモルト原酒を交換し、それぞれの土地で熟成を始めました。
            このボトルは、津貫で熟成させた「津貫」と「厚岸」の原酒をヴァッティングしたものです。
          </p>
          <p>
            モルトデュオは「互いのモルト原酒を交換し、それぞれの環境で熟成させ、自社モルト原酒とヴァッティングする」シリーズで、
            2021年の「駒ヶ岳×秩父」に続く2回目の発売と説明されています。厚岸蒸溜所の定番品・二十四節気シリーズの希望小売価格は<Link href="/articles/akkeshi-kaitori/" className={linkCls}>厚岸の買取相場</Link>のページにまとめています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額</h2>
          <p>
            ヤフオクの落札済みオークションを「モルトデュオ」「malt duo 津貫」「津貫 厚岸」で検索し、重複を除いた{ta?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            モルトデュオの名がある700mlの単品だけを数え、2本セット・オリ（沈殿）ありと書かれた出品は除外しています。
            検索結果には、「厚岸×津貫 ヴァッテッドモルト カパッチリカムイ 2024」（47%）として出品されている別の商品や、モルトデュオ 津貫×嘉之助の出品も混ざります。これらはタイトルで区別して集計から外しました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {ta && (
                  <tr>
                    <td><strong>津貫×厚岸 2024</strong>（700ml・51%）</td>
                    <td>{ok(ta) ? yenFmt(ta.median as number) : "データ不足（n<20）"}</td>
                    <td>n={ta.filtered_n}件</td>
                    <td>{range(ta)}</td>
                    <td>{fmtDate(ta.end_date_from)}〜{fmtDate(ta.end_date_to)}</td>
                  </tr>
                )}
                {kc && (
                  <tr>
                    <td>（参考）駒ヶ岳×秩父 2021（700ml・54%）</td>
                    <td>{ok(kc) ? yenFmt(kc.median as number) : "データ不足（n<20）"}</td>
                    <td>n={kc.filtered_n}件</td>
                    <td>{range(kc)}</td>
                    <td>{fmtDate(kc.end_date_from)}〜{fmtDate(kc.end_date_to)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。外れ値はIQR（四分位範囲の1.5倍）で除いています。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。駒ヶ岳×秩父 2021の発売時の価格は今回確認していないため、比較には使っていません。
          </p>
          {ta && ok(ta) && (
            <p>
              津貫×厚岸の落札中央値（{yenFmt(ta.median as number)}）は、参考小売価格（税抜 {yenFmt(P_EX)}）を下回っています。
              本数限定の商品ですが、今回の集計期間では参考小売価格を上回る水準での取引にはなっていません。
              一方、1回目の駒ヶ岳×秩父 2021は{kc ? range(kc) : "—"}で落札されており、同じシリーズでも発売年によって水準が異なります。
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
            <li>本坊酒造「<a href={off.hombo_2024_1011} className={linkCls} rel="noopener" target="_blank">新商品のご案内「MARS WHISKY Malt Duo TSUNUKI × AKKESHI」</a>」（2024年10月11日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{ta?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/akkeshi-kaitori/" className={linkCls}>厚岸の買取相場</Link></li>
              <li><Link href="/articles/tsunuki-whisky-teika/" className={linkCls}>津貫 ウイスキーの定価</Link></li>
              <li><Link href="/articles/mars-komagatake-kaitori/" className={linkCls}>駒ヶ岳の買取相場</Link></li>
              <li><Link href="/articles/chichibu-the-first-kaitori/" className={linkCls}>秩父 ザ・ファーストの買取相場</Link></li>
              <li><Link href="/articles/iwai-tradition-wine-cask/" className={linkCls}>岩井トラディション ワインカスクフィニッシュの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
