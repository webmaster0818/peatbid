import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-24 新規「KOMORO ORIGIN」の受け皿（kw-expansion queue・20時の回）。手書き＝週次再生成の対象外。
// 価格は小諸蒸留所の公式発表（2026/11/5）の「販売価格（税込）」。希望小売価格の表記ではない。2026-12-24 確認。
// ⚠️ 落札は2件だけ（11/22 の1件はタイトルに容量なし）＝中央値なし・一覧のみ。購入方法は公式のお知らせが変わったら直す。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "KOMORO ORIGINの定価｜700mlは24,200円・200mlは8,800円【小諸蒸留所】",
  description: "小諸蒸留所の初のシングルモルト「KOMORO ORIGIN」の価格を公式発表で確認しました。700mlは24,200円、200mlは8,800円（いずれも税込）です。初回4,000本の販売方法、100mlあたりの価格、ヤフオクの落札例も掲載しています。",
  alternates: { canonical: "/articles/komoro-origin-teika/" },
};

const faqs = [
  {
    q: "KOMORO ORIGINの値段はいくらですか？",
    a: "700mlが24,200円、200mlが8,800円です（いずれも税込）。小諸蒸留所が2026年11月5日に発表した販売価格です。",
  },
  {
    q: "KOMORO ORIGINはどこで買えますか？",
    a: "発売時は小諸蒸留所での現地販売のみで、対象プログラムのチケットが必要でした。オンライン販売は、2026年10月14日のお知らせの時点では予定されていません。",
  },
  {
    q: "何本販売されましたか？",
    a: "700mlの初回販売分は4,000本です。200mlも数量限定ですが、本数は公表されていません。",
  },
  {
    q: "KOMORO ORIGINの度数は？",
    a: "700ml・200mlとも48%です。",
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
  { id: "teika", label: "1. 700ml・200mlの価格" },
  { id: "kaikata", label: "2. 販売方法と本数" },
  { id: "hikaku", label: "3. ほかの国産シングルモルトとの比較" },
  { id: "souba", label: "4. ヤフオクでの落札例" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function KomoroOriginTeikaPage() {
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
            <li><span className="text-foreground">KOMORO ORIGINの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">KOMORO ORIGINの定価｜小諸蒸留所 初のシングルモルトの価格と買い方</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>700mlは24,200円、200mlは8,800円（いずれも税込）</strong>です。</li>
              <li>2026年11月7日に発売されました。700mlの初回販売分は4,000本です。</li>
              <li>価格は、小諸蒸留所の公式発表にある「販売価格」です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 700ml・200mlの価格</h2>
          <p>
            KOMORO ORIGIN（コモロ オリジン）は、長野県小諸市の小諸蒸留所が造るシングルモルトジャパニーズウイスキーです。2023年6月に蒸留を始めた同蒸留所の、最初のシングルモルトにあたります。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>度数</th><th>販売価格（税込）</th><th>100mlあたり</th></tr>
              </thead>
              <tbody>
                <tr><td>700ml</td><td>48%</td><td>24,200円</td><td>約3,457円</td></tr>
                <tr><td>200ml</td><td>48%</td><td>8,800円</td><td>4,400円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※小諸蒸留所の発表（2026年11月5日付・{off.checked_at}確認）によります。100mlあたりの価格は当サイトの計算です。
          </p>
          <p>
            1本の価格は200mlのほうが安いものの、100mlあたりでは700mlのほうが約940円割安です。
          </p>

          <h2 id="kaikata">2. 販売方法と本数</h2>
          <p>
            発売時の販売場所は、小諸蒸留所だけでした。2026年11月7日〜15日の「ファーストリリースウィーク」では、対象プログラムのチケットを買った人だけがボトルを購入できました。
          </p>
          <ul>
            <li><strong>本数</strong>: 700mlは初回4,000本限定。200mlも数量限定で、本数は公表されていません</li>
            <li><strong>購入権</strong>: 1つにつき1本。ボトル代は参加料金と別に現地で支払い</li>
            <li><strong>オンライン販売</strong>: 10月14日のお知らせでは「現時点で予定なし」</li>
          </ul>
          <p>
            その後、12月24日〜26日のクリスマスハイティー（1人8,800円・事前予約制）でも、700mlの購入確約権が特典に付きます。ボトル代は別です。今後の販売については、<a href={off.site} className={linkCls} rel="noopener" target="_blank">小諸蒸留所の公式サイト</a>でご確認ください。
          </p>

          <h2 id="hikaku">3. ほかの国産シングルモルトとの比較</h2>
          <p>
            神戸蒸溜所も、2026年11月16日に初めてのシングルモルトを発売しました。700mlどうしの価格を比べます。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>発売日</th><th>度数</th><th>価格（税込・700ml）</th></tr>
              </thead>
              <tbody>
                <tr><td>KOMORO ORIGIN</td><td>2026年11月7日</td><td>48%</td><td>24,200円</td></tr>
                <tr><td><a href={off.kobe} className={linkCls} rel="noopener" target="_blank">KOBE WHISKY SINGLE MALT 1st edition</a></td><td>2026年11月16日</td><td>47%</td><td>14,300円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※小諸蒸留所の発表と、神戸蒸溜所の商品ページ（いずれも{off.checked_at}確認）によります。</p>
          <p>
            2本の差は9,900円です。長野県のウイスキーでは、<Link href="/articles/komagatake-peated-sherry-teika/" className={linkCls}>駒ヶ岳 ピーテッドの定価</Link>と<Link href="/articles/nozawa-onsen-whisky-teika/" className={linkCls}>野沢温泉蒸留所のウイスキーの定価</Link>もまとめています。
          </p>

          <h2 id="souba">4. ヤフオクでの落札例</h2>
          <p>
            ヤフオクの落札済みオークションを「KOMORO ORIGIN」「小諸蒸留所」などで検索したところ、該当は{Y.raw_n}件でした。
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
            700mlと明記された1件は70,000円で、販売価格の約2.9倍でした。ただし1件だけの結果で、今後も同じ金額で売れるとは限りません。もう1件はタイトルに容量がなく、どちらのサイズか判断できません。
          </p>
          <p>
            小諸蒸留所は、今後さらに3つの定番商品を順次発売する構想を発表しています。流通量が増えると取引価格も変わるため、売却する場合は、その時点の落札額と買取店の査定額を見比べてください。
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
            <li>小諸蒸留所 2026年11月5日「<a href={off.release} className={linkCls} rel="noopener" target="_blank">小諸初のウイスキー「KOMORO ORIGIN」誕生！</a>」、2026年12月10日「<a href={off.xmas} className={linkCls} rel="noopener" target="_blank">KOMORO CHRISTMAS HIGH TEA 2026 予約開始</a>」</li>
            <li>小諸蒸留所 ファーストリリース特設サイト 2026年10月14日「<a href={off.howto} className={linkCls} rel="noopener" target="_blank">KOMORO ORIGINボトルの購入方法について</a>」</li>
            <li>神戸蒸溜所 <a href={off.kobe} className={linkCls} rel="noopener" target="_blank">KOBE WHISKY 商品ページ</a></li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/komagatake-peated-sherry-teika/" className={linkCls}>駒ヶ岳 ピーテッドの定価</Link></li>
              <li><Link href="/articles/nozawa-onsen-whisky-teika/" className={linkCls}>野沢温泉蒸留所のウイスキーの定価</Link></li>
              <li><Link href="/articles/kanosuke-highball-teika/" className={linkCls}>嘉之助 ハイボールの定価</Link></li>
              <li><Link href="/articles/uma-musume-whisky-teika/" className={linkCls}>ウマ娘ウイスキーの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/owari-whisky-teika/" className={linkCls}>尾張ウイスキーの値段</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
