import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-25 新規（kw-expansion queue・深夜02時の回）。手書き＝週次再生成の対象外。
// 価格は都光の PR TIMES（2026/11/30）と公式ニュース（2026/11/27）の「希望小売価格 5,500円+税」。通常品3種の国内価格は公式で確認できず＝書かない。落札は少数＝一覧のみ。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "ノーブルレブルの定価｜日本限定コースタル・クレッシェンドは5,500円＋税",
  description: "ブレンデッドモルト「ノーブル・レブル」の日本限定品コースタル・クレッシェンドの希望小売価格は、5,500円＋税です。入荷数2,400本、中身の特徴、同じ産地のウイスキーとの違い、ヤフオクの落札例をまとめました。",
  alternates: { canonical: "/articles/noble-rebel-teika/" },
};

const faqs = [
  {
    q: "ノーブルレブルの定価はいくらですか？",
    a: "日本限定のコースタル・クレッシェンドは、希望小売価格が5,500円＋税です。消費税10%を加えると6,050円になります。",
  },
  {
    q: "コースタル・クレッシェンドは何本入荷しましたか？",
    a: "入荷総数は2,400本と発表されています。",
  },
  {
    q: "シングルモルトですか？",
    a: "いいえ。複数の蒸溜所のモルト原酒を混ぜたブレンデッドモルトです。",
  },
  {
    q: "輸入元はどこですか？",
    a: "株式会社都光です。",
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
  { id: "teika", label: "1. コースタル・クレッシェンドの価格" },
  { id: "series", label: "2. ノーブル・レブルのシリーズ" },
  { id: "souba", label: "3. ヤフオクでの落札例" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function NobleRebelTeikaPage() {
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
            <li><span className="text-foreground">ノーブルレブルの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ノーブルレブルの定価｜日本限定コースタル・クレッシェンドの価格と落札例</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>日本限定「コースタル・クレッシェンド」の希望小売価格は5,500円＋税</strong>です。税込では6,050円になります。</li>
              <li>容量は700ml、度数は46%。入荷数は2,400本です。</li>
              <li>輸入元の都光が2026年11月に発売しました（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. コースタル・クレッシェンドの価格</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>内容</th></tr>
              </thead>
              <tbody>
                <tr><td>希望小売価格</td><td>5,500円＋税（税込6,050円・当サイト計算）</td></tr>
                <tr><td>容量・度数</td><td>700ml・46%</td></tr>
                <tr><td>種類</td><td>ブレンデッドモルトスコッチウイスキー</td></tr>
                <tr><td>入荷総数</td><td>2,400本</td></tr>
                <tr><td>原酒</td><td>バーボン樽で熟成したキャンベルタウンのモルトのみ</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※輸入元・都光のプレスリリース（2026年11月30日付・{off.checked_at}確認）によります。
          </p>
          <p>
            キャンベルタウンはスコットランド南西部の港町です。現在残る蒸溜所は、グレンスコシア、スプリングバンク、グレンガイルの3つだけです。このボトルは、その地域の原酒だけを混ぜて造られました。どの蒸溜所の原酒かは発表されていません。
          </p>
          <p>
            同じ産地の単一蒸溜所のウイスキーは、<Link href="/articles/glen-scotia-10-teika/" className={linkCls}>グレンスコシア 10年の定価</Link>と<Link href="/articles/kilkerran-teika/" className={linkCls}>キルケランの定価</Link>で確認できます。
          </p>

          <h2 id="series">2. ノーブル・レブルのシリーズ</h2>
          <p>
            ノーブル・レブルは、ロッホローモンドグループのマスターブレンダー、マイケル・ヘンリー氏が2023年から手掛けるブレンデッドモルトです。複数の蒸溜所の原酒を組み合わせ、味の構成をラベルのイラストで表しています。
          </p>
          <p>
            ヤフオクでは、ヘーゼルナッツ・ハーモニーとスモーク・シンフォニーの出品も見られます。この2種は、国内の希望小売価格を輸入元の発表で確認できませんでした。そのため、本記事には価格を載せていません。
          </p>

          <h2 id="souba">3. ヤフオクでの落札例</h2>
          <p>
            「ノーブルレブル」「NOBLE REBEL」で検索し、シリーズのボトルを含む出品を確認しました。ほかの銘柄が4種類以上入ったまとめ売りは除いています。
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
            コースタル・クレッシェンドの1本出品は7,700円で、税込の希望小売価格を約1,650円上回りました。ただし1件だけの結果です。発売から1か月ほどしか経っていないため、売却を考える場合は、複数の落札額と買取店の査定額を比べてください。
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
            <li>都光 プレスリリース <a href={off.pr} className={linkCls} rel="noopener" target="_blank">日本限定品「ノーブル・レブル コースタル・クレッシェンド」発売</a>（PR TIMES・2026年11月30日）、<a href={off.news} className={linkCls} rel="noopener" target="_blank">公式ニュース</a>（2026年11月27日）（いずれも{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glen-scotia-10-teika/" className={linkCls}>グレンスコシア 10年の定価</Link></li>
              <li><Link href="/articles/kilkerran-teika/" className={linkCls}>キルケランの定価</Link></li>
              <li><Link href="/articles/naked-malt-teika/" className={linkCls}>ネイキッドモルトの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
