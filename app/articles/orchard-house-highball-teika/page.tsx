import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-25 新規（kw-expansion queue・深夜02時の回）。手書き＝週次再生成の対象外。
// 価格は COMPASS BOX の PR TIMES（2026/10/19 は「希望小売価格」・2026/5/26 は「価格」）。落札は缶16件・200ml 10件＝中央値なし。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "オーチャードハウス ハイボール缶の値段は618円｜200mlボトルは2,450円【ローソン】",
  description: "コンパスボックス「オーチャードハウス ハイボール」の希望小売価格は350mlで618円（税込）です。2026年10月に同時発売された200mlボトル2,450円との比較、販売店、ヤフオクでの落札額をまとめました。",
  alternates: { canonical: "/articles/orchard-house-highball-teika/" },
};

const faqs = [
  {
    q: "オーチャードハウス ハイボールの値段はいくらですか？",
    a: "350ml缶の希望小売価格は618円（税込）です。2026年5月の初回発売時も、10月の再発売時も同じ価格です。",
  },
  {
    q: "どこで買えますか？",
    a: "酒類を扱う全国のローソンで、数量限定で販売されました。ローソンストア100とLミニマートは対象外です。",
  },
  {
    q: "アルコール度数は何%ですか？",
    a: "缶は8%、200mlボトルは46%です。",
  },
  {
    q: "700mlボトルの定価はいくらですか？",
    a: "今回確認したプレスリリースには、700mlボトルの価格の記載がありませんでした。",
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
  { id: "teika", label: "1. 缶と200mlボトルの価格" },
  { id: "hikaku", label: "2. 缶とボトルの割安さ" },
  { id: "souba", label: "3. ヤフオクでの落札例" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function OrchardHouseHighballTeikaPage() {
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
            <li><span className="text-foreground">オーチャードハウス ハイボール缶の値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">オーチャードハウス ハイボール缶の値段｜ローソン限定の価格と200mlボトルとの比較</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>350ml缶の希望小売価格は618円（税込）</strong>、度数は8%です。</li>
              <li>2026年5月26日に発売され、10月20日に数量限定で再発売されました。価格は同じです。</li>
              <li>再発売と同時に出た200mlボトル（46%）は2,450円（税込）です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 缶と200mlボトルの価格</h2>
          <p>
            オーチャードハウスは、ロンドンのコンパスボックスが造るブレンデッドモルトスコッチウイスキーです。その原酒を使ったハイボール缶が、全国のローソンで販売されました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>発売日</th><th>度数</th><th>希望小売価格（税込）</th></tr>
              </thead>
              <tbody>
                <tr><td>オーチャードハウス ハイボール 350ml</td><td>2026年5月26日（再発売 10月20日）</td><td>8%</td><td>618円</td></tr>
                <tr><td>オーチャードハウス 200ml</td><td>2026年10月20日</td><td>46%</td><td>2,450円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※コンパスボックスのプレスリリース（{off.checked_at}確認）によります。5月の発表では「価格」、10月の発表では「希望小売価格」と表記されています。
          </p>
          <p>
            販売先は、酒類を扱うローソン約14,000店です（2026年4月末時点・一部店舗を除く）。ローソンストア100とLミニマートは対象外です。どちらの回も数量限定で、5月の発売分は完売する店舗が相次いだと発表されています。現在の在庫は店舗でご確認ください。
          </p>

          <h2 id="hikaku">2. 缶とボトルの割安さ</h2>
          <p>
            缶1本に含まれるアルコールは28mlです。同じ量を46%のウイスキーから取ると、約61mlになります。200mlボトルの価格で計算すると約746円で、缶の618円のほうが約130円安くなります。
          </p>
          <p className="text-xs text-warm-gray">
            ※当サイトの計算です。炭酸水と氷の費用は含みません。
          </p>
          <p>
            コンパスボックスは、缶のハイボールに200mlボトルのウイスキーを少量浮かべる「追いモルト」という飲み方も紹介しています。ほかの缶との比較は<Link href="/articles/dewars-12-highball-teika/" className={linkCls}>デュワーズ12年ハイボールの値段</Link>に載せています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札例</h2>
          <p>
            缶だけの出品は16件ありました。3缶セットが15件で、落札額は2,550〜2,980円です。1缶あたり850〜約993円となり、618円を上回りました。6缶セットは5,280円（1缶880円）でした。
          </p>
          <p>
            200mlボトルは10件です。1本あたりの金額は、10月から12月にかけて下がっています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>出品の内容</th><th>落札額</th><th>終了日</th></tr>
              </thead>
              <tbody>
                {Y.sold.map((s, i) => (
                  <tr key={i}>
                    <td>{s.label}</td>
                    <td>{yenFmt(s.price)}</td>
                    <td>{fmtDate(s.end)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {Y.fetched_at}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が少ないため、中央値は出していません。
          </p>
          <p>
            最初の1本は希望小売価格の約1.5倍でしたが、12月21日の4本セットは1本2,425円で、2,450円とほぼ同じです。落札額から手数料と送料が引かれるため、転売で利益が出る水準ではありません。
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
            <li>コンパスボックス プレスリリース <a href={off.re} className={linkCls} rel="noopener" target="_blank">再販売と200mlボトルの発売</a>（2026年10月19日）・<a href={off.first} className={linkCls} rel="noopener" target="_blank">ハイボール缶の発売</a>（2026年5月26日）（いずれもPR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。ほかの銘柄が混ざったセットは除いています。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/dewars-12-highball-teika/" className={linkCls}>デュワーズ12年ハイボールの値段</Link></li>
              <li><Link href="/articles/clonakilty-highball-teika/" className={linkCls}>クロナキルティ ハイボールの値段</Link></li>
              <li><Link href="/articles/laddie-highball-teika/" className={linkCls}>ラディ ハイボールの値段</Link></li>
              <li><Link href="/articles/egans-highball-teika/" className={linkCls}>イーガンズ ハイボールの値段</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
