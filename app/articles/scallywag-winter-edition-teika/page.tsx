import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-25 新規（kw-expansion queue・深夜04時の回）。手書き＝週次再生成の対象外。
// 価格はジャパンインポートシステム PR TIMES（2026/12/21）「目安小売価格 13,420円（税込）」。2026年版の落札は0件・過去の版の1本出品だけを一覧。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "スカリーワグ ウインターエディション2026の値段は13,420円｜過去の版の落札額",
  description: "「スカリーワグ ウインターエディション コニャックカスクフィニッシュ」の目安小売価格は13,420円（税込）です。2026年12月23日に出荷が始まりました。度数や樽の特徴と、過去のウインターエディションの落札額をまとめました。",
  alternates: { canonical: "/articles/scallywag-winter-edition-teika/" },
};

const faqs = [
  {
    q: "スカリーワグ ウインターエディション2026の値段はいくらですか？",
    a: "目安小売価格は13,420円（税込）です。",
  },
  {
    q: "いつ発売されましたか？",
    a: "2026年12月23日に、全国の酒販店への出荷が始まりました。",
  },
  {
    q: "シングルモルトですか？",
    a: "いいえ。スペイサイドの複数の蒸留所のモルト原酒を混ぜたブレンデッドモルトです。",
  },
  {
    q: "過去のウインターエディションはいくらで売れますか？",
    a: "ヤフオクでは5,250〜10,000円で落札されています。買取店の提示額ではありません。",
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
  { id: "teika", label: "1. 2026年版の価格と内容" },
  { id: "miwake", label: "2. 過去の版との見分け方" },
  { id: "souba", label: "3. 過去の版のヤフオク落札額" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function ScallywagWinterEditionTeikaPage() {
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
            <li><span className="text-foreground">スカリーワグ ウインターエディションの値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">スカリーワグ ウインターエディションの値段｜2026年版の価格と過去の版の落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>2026年版の目安小売価格は13,420円（税込）</strong>です。</li>
              <li>2026年12月23日に、全国の酒販店へ出荷が始まりました。</li>
              <li>容量は700ml、度数は54.2%。コニャック樽で仕上げています（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 2026年版の価格と内容</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>内容</th></tr>
              </thead>
              <tbody>
                <tr><td>正式名</td><td>スカリーワグ ウインターエディション コニャックカスクフィニッシュ</td></tr>
                <tr><td>目安小売価格</td><td>13,420円（税込）</td></tr>
                <tr><td>国内出荷開始日</td><td>2026年12月23日</td></tr>
                <tr><td>容量・度数</td><td>700ml・54.2%（加水なし）</td></tr>
                <tr><td>種類</td><td>ブレンデッドモルトスコッチウイスキー</td></tr>
                <tr><td>仕上げ</td><td>フランス・コニャック地方の樽で後熟、無着色・ノンチルフィルタード</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※輸入元・ジャパンインポートシステムのプレスリリース（2026年12月21日付・{off.checked_at}確認）によります。
          </p>
          <p>
            スカリーワグは、ダグラスレイン社がスペイサイドのモルト原酒だけを混ぜて造るシリーズです。マッカラン、モートラック、グレンロセスなど、シェリー樽と相性のよい原酒が中心です。ラベルの犬は、ダグラスレイン家が代々飼ってきたフォックステリアです。
          </p>
          <p>
            出荷が始まったばかりのため、店頭に並ぶ時期は店によって違います。国内の入荷本数は発表されていません。
          </p>

          <h2 id="miwake">2. 過去の版との見分け方</h2>
          <p>
            ウインターエディションは、年によって樽と度数が変わります。商品名だけでは区別しにくいので、買うときも売るときもラベルの度数を確認してください。ヤフオクの出品名には、次の表記がありました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>出品名にある度数</th><th>あわせて書かれていた情報</th></tr>
              </thead>
              <tbody>
                <tr><td>54.2%</td><td>2026年版（輸入元の発表）</td></tr>
                <tr><td>53.9%</td><td>オレンジワインカスク</td></tr>
                <tr><td>52.5%</td><td>2022</td></tr>
                <tr><td>52.6%・54%</td><td>年や樽の記載なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※54.2%以外は出品者の表記で、輸入元の資料とは照合していません。
          </p>

          <h2 id="souba">3. 過去の版のヤフオク落札額</h2>
          <p>
            2026年版の落札は見つかりませんでした（取得日 {Y.fetched_at}）。参考として、過去のウインターエディションのうち、1本だけの出品をまとめます。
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
            8件の落札額は5,250〜10,000円です。最も高かったのは、12月8日に落札されたオレンジワインカスクの箱付き未開封品でした。過去の版は、2026年版の目安小売価格13,420円より安く手に入っています。
          </p>
          <p>
            味の系統が近い原酒の価格は<Link href="/articles/glenrothes-15-teika/" className={linkCls}>グレンロセス 15年の定価</Link>で確認できます。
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
            <li>ジャパンインポートシステム プレスリリース <a href={off.pr} className={linkCls} rel="noopener" target="_blank">「スカリーワグ ウインターエディション」新発売</a>（PR TIMES・2026年12月21日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。複数本のセットは除いています。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glenrothes-15-teika/" className={linkCls}>グレンロセス 15年の定価</Link></li>
              <li><Link href="/articles/naked-malt-teika/" className={linkCls}>ネイキッドモルトの定価</Link></li>
              <li><Link href="/articles/noble-rebel-teika/" className={linkCls}>ノーブルレブルの定価</Link></li>
              <li><Link href="/articles/macallan-kaitori/" className={linkCls}>マッカランの買取相場</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
