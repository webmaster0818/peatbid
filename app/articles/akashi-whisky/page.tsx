import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-06 新規「あかし ウイスキー」受け皿（kw-expansion whisky777・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は江井ヶ嶋酒造の PR TIMES リリース（2026/6/1）の「商品概要」のみ：
//   ホワイトオーク シングルモルトあかし 500ml／化粧箱入／43%／4,070円（税込）／2026/6/1 リニューアル発売・200ml も同じくリニューアル。
//   リニューアル前の度数・価格はリリースに記載なし＝公式値としては書かない（出品タイトルの表記として 46% を扱う）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。n<20 の区分は中央値を出さない。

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
const sm = Y["sm46"];
const sb = Y["sb700"];
const aged = Y["aged500"];
const fetchedAt = sm?.fetched_at ?? "2026-12-06";

const P500 = 4070; // 500ml（税込）・2026/6/1 リニューアル後

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "あかし ウイスキーの価格｜シングルモルトあかし 500mlは4,070円（2026年6月リニューアル）・ヤフオク落札額",
  description: "江井ヶ嶋酒造のシングルモルトあかしは2026年6月1日にリニューアルされ、500ml・43%・4,070円（税込）で発売されました。リニューアル前のボトルや年数表記のある限定品のヤフオク落札額と比べています。",
  alternates: { canonical: "/articles/akashi-whisky/" },
};

const faqs = [
  {
    q: "シングルモルトあかしの価格はいくらですか？",
    a: `江井ヶ嶋酒造が2026年6月1日に発表したリリースでは、リニューアル後の「ホワイトオーク シングルモルトあかし」（500ml・化粧箱入・アルコール度数43%）の価格は${yenFmt(P500)}（税込）です。200mlも同時にリニューアルされたと記載されています。`,
  },
  {
    q: "あかしウイスキーはどこで造られていますか？",
    a: "兵庫県明石市の江井ヶ嶋酒造が、海沿いの江井ヶ嶋蒸留所で造っています。リリースによると、1919年にウイスキー製造免許を取得し、2019年に蒸留所の名称をホワイトオーク蒸留所から江井ヶ嶋蒸留所に変更しました。",
  },
  {
    q: "リニューアルで何が変わりましたか？",
    a: "リリースでは、ブレンド比率を見直して異なるシェリー樽原酒を複数加えたこと、アルコール度数を見直して手に取りやすい価格帯にしたこと、ラベルを深緑基調に変えたことが説明されています。リニューアル前の度数と価格はリリースに記載がないため、当サイトでは公式の値としては掲載していません。",
  },
  {
    q: "あかしウイスキーはヤフオクでいくらで落札されていますか？",
    a: `当サイトの集計（取得日 ${fetchedAt}）では、年数表記のない「シングルモルトあかし」500ml（出品タイトルに46%）の落札は${sm?.filtered_n ?? 0}件で、範囲は${range(sm)}でした。20件に満たないため中央値は出していません。年数表記のある限定品・カスク品（500ml）は${aged?.filtered_n ?? 0}件${ok(aged) ? `で、中央値は${yenFmt(aged.median as number)}` : ""}です（銘柄が混在する参考値）。`,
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
  { id: "kakaku", label: "1. シングルモルトあかしの価格（2026年6月のリニューアル）" },
  { id: "jouryusho", label: "2. 江井ヶ嶋蒸留所について" },
  { id: "souba", label: "3. ヤフオクの落札額" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

const rows: { key: string; name: string; spec: string }[] = [
  { key: "sm46", name: "シングルモルトあかし", spec: "500ml・タイトルに46%・年数表記なし" },
  { key: "sb700", name: "ホワイトオーク あかし スペシャルブレンド", spec: "700ml・ブレンデッド" },
  { key: "aged500", name: "年数表記のある限定品・カスク品", spec: "500ml・銘柄混在の参考値" },
];

export default function AkashiWhiskyPage() {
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
            <li><span className="text-foreground">あかし ウイスキー</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">あかし ウイスキーの価格｜シングルモルトあかし（2026年6月リニューアル）とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>江井ヶ嶋酒造の「ホワイトオーク シングルモルトあかし」は<strong>2026年6月1日にリニューアル</strong>され、<strong>500ml・43%・{yenFmt(P500)}（税込）</strong>で発売されました。</li>
              <li>ヤフオクでは、年数表記のない旧ボトル（タイトルに46%）の落札が{sm?.filtered_n ?? 0}件あり、範囲は<strong>{range(sm)}</strong>でした（20件未満のため中央値は出していません）。</li>
              {ok(aged) && <li>年数表記のある限定品・カスク品（500ml）は{aged.filtered_n}件で中央値<strong>{yenFmt(aged.median as number)}</strong>と、通常品の落札額を大きく上回ります。</li>}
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

          <h2 id="kakaku">1. シングルモルトあかしの価格（2026年6月のリニューアル）</h2>
          <p>
            「あかし」は兵庫県明石市の江井ヶ嶋酒造が造るウイスキーのブランドです。
            同社は2026年6月1日、フラッグシップのシングルモルトウイスキー「シングルモルトあかし」をリニューアルし、同日から発売すると PR TIMES で発表しました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>リニューアル後（2026年6月1日発売）</th></tr>
              </thead>
              <tbody>
                <tr><td>商品名</td><td>ホワイトオーク シングルモルトあかし</td></tr>
                <tr><td>容量</td><td>500ml（化粧箱入）</td></tr>
                <tr><td>アルコール度数</td><td>43%</td></tr>
                <tr><td>価格</td><td>{yenFmt(P500)}（税込）</td></tr>
                <tr><td>販売場所</td><td>全国の酒販店、江井ヶ嶋酒造オンラインショップ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※江井ヶ嶋酒造のリリース（2026年6月1日・PR TIMES）の「商品概要」より（{off.checked_at}確認）。同じ製品の200mlもリニューアルされたと記載されていますが、200mlの価格は記載がありません。
          </p>
          <p>
            リリースによると、今回のリニューアルではブレンド比率を見直し、異なるシェリー樽原酒を複数加えて果実味と余韻を強めています。
            あわせてアルコール度数を見直し、日常的に飲みやすい価格帯にしたと説明されています。ラベルは従来の緑を受け継ぎつつ、深緑を基調としたデザインに変わりました。
          </p>
          <p>
            リニューアル前のボトルの度数と価格は、このリリースには記載がありません。ヤフオクの出品タイトルでは、年数表記のないシングルモルトあかし（500ml）は「46%」と書かれたものが大半でした。
            ボトルの度数表記（43%か46%か）で、リニューアルの前後を見分ける目安になります。
          </p>

          <h2 id="jouryusho">2. 江井ヶ嶋蒸留所について</h2>
          <p>
            江井ヶ嶋酒造は1888年5月設立の酒類製造会社で、日本酒とウイスキーを造っています。同社のリリースでは、蒸留所の出発点を1919年のウイスキー製造免許の取得としています。
          </p>
          <ul>
            <li>2019年：蒸留所の名称をホワイトオーク蒸留所から江井ヶ嶋蒸留所に変更</li>
            <li>2022年：ブレンダーによるヴァッティングシングルモルトのシリーズ「EIGASHIMA」を発売</li>
            <li>2025年：樽に焦点を当てた新ブランド「香掬」を発売</li>
          </ul>
          <p>
            リニューアル後の商品名にも「ホワイトオーク」の名が残っています。
            「あかし」の名を冠した商品には、シングルモルトのほか、ブレンデッドの「ホワイトオーク あかし スペシャルブレンド」や、年数・樽を表記した数量限定品も多数あります。
          </p>

          <h2 id="souba">3. ヤフオクの落札額</h2>
          <p>
            ヤフオクの落札済みオークションを4つの検索語（「シングルモルトあかし」「あかし シングルモルト」「ホワイトオーク あかし」「あかし ウイスキー」）で検索し、重複を除いた{sm?.raw_n}件の出品タイトルを確認しました。
            2本以上のセット、ほかの銘柄との組み合わせ、液面低下などの状態の記載がある出品は除いています。IQR（四分位範囲の1.5倍）で外れ値を除いた値です。<strong>件数（n）が20件未満の区分は中央値を掲載していません。</strong>
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>中央の半数／範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const a = Y[r.key];
                  if (!a) return null;
                  return (
                    <tr key={r.key}>
                      <td><strong>{r.name}</strong>（{r.spec}）</td>
                      <td>{ok(a) ? yenFmt(a.median as number) : "データ不足（n<20）"}</td>
                      <td>n={a.filtered_n}件</td>
                      <td>{ok(a) ? `${yenFmt(a.q1 as number)}〜${yenFmt(a.q3 as number)}` : `範囲 ${range(a)}`}</td>
                      <td>{fmtDate(a.end_date_from)}〜{fmtDate(a.end_date_to)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大150件です。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。
          </p>
          <p>
            リニューアル後の43%のボトルは、今回の集計期間には落札が見つかりませんでした。
            旧ボトル（46%）の落札額は{range(sm)}で、リニューアル後の価格（税込{yenFmt(P500)}）を下回っています。
            {ok(aged) && <>一方、年数表記のある限定品・カスク品は中央の半数が{yenFmt(aged.q1 as number)}〜{yenFmt(aged.q3 as number)}で、通常品とは価格帯が大きく異なります。限定品は樽や年数ごとに別の商品のため、この中央値は銘柄が混在した参考値です。</>}
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>度数と年数の表記を確認する</strong>: 年数表記のない通常品か、年数・樽の表記がある限定品かで落札額が大きく変わります。ラベルの表記を査定の申込みにそのまま書いてください。</li>
            <li><strong>シングルモルトかブレンデッドかを確認する</strong>: 「スペシャルブレンド」はブレンデッドで、シングルモルトとは別の商品です。</li>
            <li><strong>まとめて依頼する</strong>: 通常品は落札額が千円台の水準のため、ほかのお酒とまとめて査定を依頼すると手間を抑えられます。手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。</li>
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
            <li>江井ヶ嶋酒造「<a href={off.eigashima_2026_06} className={linkCls} rel="noopener" target="_blank">江井ヶ嶋酒造のシングルモルトウイスキー「シングルモルトあかし」が6月1日よりリニューアル発売</a>」（2026年6月1日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{sm?.query}」。タイトルを目視で確認し、IQR外れ値除去後の中央値を算出。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/komaki-whisky-teika/" className={linkCls}>小牧 ウイスキー（酒呑・産霊）の定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link></li>
              <li><Link href="/articles/nikka-frontier-teika/" className={linkCls}>ニッカ フロンティアの定価と落札額</Link></li>
              <li><Link href="/articles/madoromi-bartender-amahagan/" className={linkCls}>アマハガン まどろみバーメイドボトルの価格と落札額</Link></li>
              <li><Link href="/articles/gaiaflow-blended-m/" className={linkCls}>ガイアフロー ブレンデッドMの定価と落札額</Link></li>
              <li><Link href="/articles/far-east-of-peat/" className={linkCls}>ファーイーストオブピート（江井ヶ嶋の原酒を使ったバッチあり）の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
