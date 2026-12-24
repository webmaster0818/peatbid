import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-25 新規（kw-expansion queue・深夜02時の回）。手書き＝週次再生成の対象外。
// 価格はブランドの商品サイト highball-can.com/egans/ の「希望小売価格（税込）」。瓶は国分のリリース（2024/3/18）4,000円税別。落札は瓶のみ＝1本出品9件・中央値なし。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "イーガンズ ハイボールの値段｜350ml 252円・500ml 329円（税込）",
  description: "アイリッシュウイスキー「イーガンズ」のハイボール缶の希望小売価格は、350mlが252円、500mlが329円（税込）です。販売店、サイズ別の割安さ、瓶のボンダーズブレンドの定価と落札額をまとめました。",
  alternates: { canonical: "/articles/egans-highball-teika/" },
};

const faqs = [
  {
    q: "イーガンズ ハイボールの値段はいくらですか？",
    a: "希望小売価格は、350mlが252円、500mlが329円です（いずれも税込）。",
  },
  {
    q: "イーガンズ ハイボールはどこで買えますか？",
    a: "商品サイトでは、セブン‐イレブン、イトーヨーカドー、ヨークベニマル、シェルガーデン、イズミ・ゆめタウンが案内されています。",
  },
  {
    q: "アルコール度数は何%ですか？",
    a: "350ml、500mlとも8%です。",
  },
  {
    q: "イーガンズはジャパニーズウイスキーですか？",
    a: "いいえ。アイルランドのアイリッシュウイスキーです。",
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
  { id: "teika", label: "1. 350ml・500mlの価格と販売店" },
  { id: "bottle", label: "2. 瓶のイーガンズの定価" },
  { id: "souba", label: "3. ヤフオクでの落札例" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function EgansHighballTeikaPage() {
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
            <li><span className="text-foreground">イーガンズ ハイボールの値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">イーガンズ ハイボールの値段｜350ml・500mlの希望小売価格と買える店</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>希望小売価格は350mlが252円、500mlが329円（いずれも税込）</strong>です。</li>
              <li>度数はどちらも8%です。</li>
              <li>セブン&アイグループ限定の商品で、セブン‐イレブンやイトーヨーカドーなどで販売されています（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 350ml・500mlの価格と販売店</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>度数</th><th>希望小売価格（税込）</th><th>100mlあたり</th></tr>
              </thead>
              <tbody>
                <tr><td>350ml</td><td>8%</td><td>252円</td><td>72円</td></tr>
                <tr><td>500ml</td><td>8%</td><td>329円</td><td>約66円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※商品サイト（{off.checked_at}確認）によります。100mlあたりの価格は当サイトの計算です。
          </p>
          <p>
            500mlのほうが、100mlあたり約6円安くなります。原酒はバーボン樽、ピノー樽、シェリー樽、ヴァージンオーク樽の4種類で熟成したものです。
          </p>
          <p>
            商品サイトに載っている販売店は次のとおりです。酒類を扱う店舗に限られます。
          </p>
          <ul>
            <li>セブン‐イレブン</li>
            <li>イトーヨーカドー</li>
            <li>ヨークベニマル</li>
            <li>シェルガーデン</li>
            <li>イズミ・ゆめタウン</li>
          </ul>
          <p>
            セブン‐イレブンの別のハイボール缶では、<Link href="/articles/legendary-scot-highball-teika/" className={linkCls}>レジェンダリースコット ハイボール</Link>の販売価格が350mlで税込261.80円です。イーガンズとの差は約10円です。
          </p>

          <h2 id="bottle">2. 瓶のイーガンズの定価</h2>
          <p>
            瓶の「イーガンズ ボンダーズブレンド」（700ml・40%）は、国分グループ本社が2024年4月1日に発売しました。発売時の希望小売価格は4,000円（税別）で、税込では4,400円です。
          </p>
          <p>
            缶1本と同じアルコール量を瓶から取ると70mlになり、4,400円で計算すると440円です。350ml缶の252円は、その6割弱にあたります。
          </p>
          <p className="text-xs text-warm-gray">
            ※当サイトの計算です。缶と瓶では原酒の構成が同じとは限りません。瓶の価格は発売時のもので、その後の改定は確認できていません。
          </p>

          <h2 id="souba">3. ヤフオクでの落札例</h2>
          <p>
            缶の落札は見つかりませんでした（取得日 {Y.fetched_at}）。瓶のボンダーズブレンドは、1本だけの出品が{Y.raw_n}件ありました。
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
            落札額は1,100〜2,800円で、発売時の税込4,400円を下回っています。定価を超える金額で売れた例は、今回の検索では見つかりませんでした。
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
            <li><a href={off.site} className={linkCls} rel="noopener" target="_blank">アイリッシュウイスキー ハイボール イーガンズ 商品サイト</a>（{off.checked_at}確認）</li>
            <li>国分グループ本社 <a href={off.bottle} className={linkCls} rel="noopener" target="_blank">「イーガンズ ボンダーズブレンド」を発売</a>（PDF・2024年3月18日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/legendary-scot-highball-teika/" className={linkCls}>レジェンダリースコット ハイボールの値段</Link></li>
              <li><Link href="/articles/dewars-12-highball-teika/" className={linkCls}>デュワーズ12年ハイボールの値段</Link></li>
              <li><Link href="/articles/clonakilty-highball-teika/" className={linkCls}>クロナキルティ ハイボールの値段</Link></li>
              <li><Link href="/articles/wild-turkey-highball-can/" className={linkCls}>ワイルドターキー ハイボール缶の定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
