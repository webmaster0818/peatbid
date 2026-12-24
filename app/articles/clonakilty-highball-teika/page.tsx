import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-25 新規（kw-expansion queue・深夜02時の回）。手書き＝週次再生成の対象外。
// 価格はコートーコーポレーションの @Press（2025/4/23）「店頭販売価格」。現在の販売状況は公式で確認できず＝そう書く。缶の落札0件・瓶は一覧（1本出品のみ・ギャレーヘッド）。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "クロナキルティ ハイボールの値段は438円｜ローソン限定缶の価格比較",
  description: "アイリッシュウイスキー「クロナキルティ」のハイボール缶は、350mlで438円（税込）です。2025年4月にローソンで発売されました。同時発売のジンソーダや、ほかのローソン限定ハイボール缶と価格を比べています。",
  alternates: { canonical: "/articles/clonakilty-highball-teika/" },
};

const faqs = [
  {
    q: "クロナキルティ ハイボールの値段はいくらですか？",
    a: "350ml缶の店頭販売価格は438円（税込）です。2025年4月の発売時に輸入元が発表した価格です。",
  },
  {
    q: "どこで買えますか？",
    a: "発売時の販売先は、酒類を扱うローソンとナチュラルローソンです。現在も販売しているかは、店舗でご確認ください。",
  },
  {
    q: "アルコール度数は何%ですか？",
    a: "ハイボール、ジンソーダとも7%です。",
  },
  {
    q: "クロナキルティはどこの国のウイスキーですか？",
    a: "アイルランドです。南部のコーク州に蒸留所があります。",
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
  { id: "teika", label: "1. ハイボールとジンソーダの価格" },
  { id: "hikaku", label: "2. ローソン限定ハイボール缶の価格比較" },
  { id: "souba", label: "3. ヤフオクでの落札例" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function ClonakiltyHighballTeikaPage() {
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
            <li><span className="text-foreground">クロナキルティ ハイボールの値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">クロナキルティ ハイボールの値段｜ローソン限定缶の価格と他の限定缶との比較</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>350ml缶の店頭販売価格は438円（税込）</strong>、度数は7%です。</li>
              <li>2025年4月22日に、酒類を扱う全国のローソンで発売されました。</li>
              <li>2026年12月25日時点で販売が続いているかは、輸入元の発表では確認できませんでした。</li>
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

          <h2 id="teika">1. ハイボールとジンソーダの価格</h2>
          <p>
            クロナキルティは、アイルランド南部コーク州の蒸留所です。2016年に設立され、2019年5月から蒸留を行っています。輸入元のコートーコーポレーションが、缶のハイボールとジンソーダを日本で発売しました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量</th><th>度数</th><th>店頭販売価格（税込）</th></tr>
              </thead>
              <tbody>
                <tr><td>クロナキルティ ウイスキーハイボール</td><td>350ml</td><td>7%</td><td>438円</td></tr>
                <tr><td>クロナキルティ ジンソーダ</td><td>350ml</td><td>7%</td><td>350円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※輸入元のプレスリリース（2025年4月23日付・{off.checked_at}確認）によります。
          </p>
          <p>
            販売先はローソンとナチュラルローソンの酒類取扱店で、ローソンストア100は対象外です。発売から1年半以上が経っているため、店頭にない場合があります。
          </p>

          <h2 id="hikaku">2. ローソン限定ハイボール缶の価格比較</h2>
          <p>
            ローソン限定で発売されたウイスキーのハイボール缶のうち、当サイトが公式の発表で価格を確認したものを並べました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品（350ml）</th><th>発売日</th><th>度数</th><th>税込価格</th></tr>
              </thead>
              <tbody>
                <tr><td>クロナキルティ ウイスキーハイボール</td><td>2025年4月22日</td><td>7%</td><td>438円</td></tr>
                <tr><td><Link href="/articles/laddie-highball-teika/" className={linkCls}>ザ・ラディ・ハイボール</Link></td><td>2025年9月23日</td><td>8%</td><td>600円</td></tr>
                <tr><td><Link href="/articles/orchard-house-highball-teika/" className={linkCls}>オーチャードハウス ハイボール</Link></td><td>2026年5月26日</td><td>8%</td><td>618円</td></tr>
                <tr><td><Link href="/articles/laddie-highball-teika/" className={linkCls}>ザ・ラディ・ハイボール2.0</Link></td><td>2026年12月1日</td><td>9%</td><td>628円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※各社のプレスリリースによります。価格の表記（店頭販売価格・価格・希望小売価格）は商品ごとに異なります。
          </p>
          <p>
            4種の中では最も安く、後から出た3種は600円台です。度数も1〜2ポイント低いため、軽めの1本といえます。
          </p>

          <h2 id="souba">3. ヤフオクでの落札例</h2>
          <p>
            缶の落札は見つかりませんでした（取得日 {Y.fetched_at}）。参考として、クロナキルティの瓶のうち、出品が多かった「ギャレーヘッド シングルモルト」（700ml・40%）の1本出品を載せます。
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
            落札額は2,720〜5,940円と幅があります。並行輸入品と正規品が混ざっているため、金額だけで単純に比べられません。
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
            <li>コートーコーポレーション プレスリリース <a href={off.pr} className={linkCls} rel="noopener" target="_blank">クロナキルティ蒸留所のジン・ウイスキーのRTD缶を日本初販売</a>（@Press・2025年4月23日・{off.checked_at}確認）</li>
            <li>比較した缶の価格の出典は、各商品の記事に載せています。</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/orchard-house-highball-teika/" className={linkCls}>オーチャードハウス ハイボール缶の値段</Link></li>
              <li><Link href="/articles/laddie-highball-teika/" className={linkCls}>ラディ ハイボールの値段</Link></li>
              <li><Link href="/articles/egans-highball-teika/" className={linkCls}>イーガンズ ハイボールの値段</Link></li>
              <li><Link href="/articles/dewars-12-highball-teika/" className={linkCls}>デュワーズ12年ハイボールの値段</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
