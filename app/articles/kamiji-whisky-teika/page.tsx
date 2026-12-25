import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-26 新規（kw-expansion queue・深夜02時の回）。手書き＝週次再生成の対象外。
// 価格は製造元・伊勢萬の公式オンラインストア（ブレンデッド5,000円・在庫0・受注は不定期／ピュアモルト7,000円）。ピュアモルトの発売日は2023/12/12掲載のプレスリリース。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "神路（かみじ）ウイスキーの値段｜2種類の公式価格とヤフオク落札額",
  description: "三重県・伊勢萬のウイスキー「神路」の公式価格は、ブレンデッドが5,000円、ピュアモルトが7,000円（いずれも税込）です。2種類の違いと、買える時期、ヤフオクで実際に落札された金額をまとめました。",
  alternates: { canonical: "/articles/kamiji-whisky-teika/" },
};

const faqs = [
  {
    q: "神路のウイスキーはどこで買えますか？",
    a: "伊勢萬の公式オンラインストアで販売しています。ブレンデッドは在庫がなく、受注の再開は公式のInstagramとメールマガジンで案内されます。",
  },
  {
    q: "神路の読み方は何ですか？",
    a: "「かみじ」です。伊勢市の神路山にちなんだ名前です。",
  },
  {
    q: "神路はジャパニーズウイスキーですか？",
    a: "国内で製造・販売されていますが、カナダやスコットランドの原酒を含みます。国内蒸留の原酒だけを使うという業界の自主基準には当てはまりません。",
  },
  {
    q: "神路の定価はいくらですか？",
    a: "公式ストアの価格は、ブレンデッドが5,000円、ピュアモルトが7,000円（いずれも税込）です。",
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
  { id: "teika", label: "1. 2種類の公式価格" },
  { id: "chigai", label: "2. ブレンデッドとピュアモルトの違い" },
  { id: "souba", label: "3. ヤフオクでの落札額" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function KamijiWhiskyTeikaPage() {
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
            <li><span className="text-foreground">神路 ウイスキーの値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">神路（かみじ）ウイスキーの値段｜2種類の公式価格とヤフオクでの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>ブレンデッドは5,000円、ピュアモルトは7,000円（いずれも税込）</strong>です。製造元の公式ストアの価格です。</li>
              <li>ブレンデッドは注文の受付が不定期で、次の時期は決まっていません（{off.checked_at}確認）。</li>
              <li>ヤフオクでは、700mlが1,881〜7,500円で落札されています（{off.checked_at}取得）。</li>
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

          <h2 id="teika">1. 2種類の公式価格</h2>
          <p>
            神路は、三重県伊勢市の伊勢萬がつくるウイスキーです。商品名は、伊勢神宮の内宮の近くにある「神路山」に由来します。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>公式価格（税込）</th><th>容量・度数</th><th>公式ストアの状況</th></tr>
              </thead>
              <tbody>
                <tr><td>ブレンデッドウイスキー神路</td><td>5,000円</td><td>700ml・43%</td><td>在庫なし。受注は不定期、1人1本まで</td></tr>
                <tr><td>ピュアモルトウイスキー神路</td><td>7,000円</td><td>700ml・43%</td><td>掲載あり</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※伊勢萬オンラインストアの商品ページ（{off.checked_at}確認）によります。受注の再開は、公式のInstagramとメールマガジンで案内されます。
          </p>

          <h2 id="chigai">2. ブレンデッドとピュアモルトの違い</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th></th><th>ブレンデッド</th><th>ピュアモルト</th></tr>
              </thead>
              <tbody>
                <tr><td>中身</td><td>カナダ産のグレーンスピリッツと、伊勢蒸留所のモルト</td><td>伊勢蒸留所のモルトと、スコットランド産のモルト</td></tr>
                <tr><td>樽</td><td>グレーンをバーボン樽で十数年熟成</td><td>シェリー樽・バーボン樽</td></tr>
                <tr><td>ラベルの色</td><td>青</td><td>濃い赤</td></tr>
                <tr><td>受賞</td><td>IWSC2024 最高金賞、ISC2022・2024 ゴールド</td><td>公式ストアに記載なし</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            どちらも海外の原酒を含みます。そのため、国内で蒸留した原酒だけを使う「ジャパニーズウイスキー」の自主基準には当てはまりません。オークションでは「ジャパニーズ」と書かれることがありますが、原料の産地はラベルで確認できます。
          </p>
          <p>
            ピュアモルトは2023年12月4日に発売されました。ブレンデッドはその2年前に出た最初の商品です。
          </p>

          <h2 id="souba">3. ヤフオクでの落札額</h2>
          <p>
            2026年7月から12月に終わった、700mlの出品です。タイトルに種類が書かれていないものは、そのまま「記載なし」としています。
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
            6件のうち4件は6,980〜7,500円で、公式価格に近いか、上回っています。一方、中身に澱（おり）があると書かれた1本は2,640円、1円から始まった1本は1,881円でした。件数が少なく、状態と出品の方法で金額が大きく動きます。
          </p>
          <p>
            売るときは、ブレンデッドかピュアモルトかを必ず伝えてください。ラベルの色が見える写真があると、取り違えを防げます。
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
            <li><a href={off.bl} className={linkCls} rel="noopener" target="_blank">伊勢萬オンラインストア「ブレンデッドウイスキー神路」</a>・<a href={off.pm} className={linkCls} rel="noopener" target="_blank">「ピュアモルトウイスキー神路」</a>（{off.checked_at}確認）</li>
            <li><a href={off.pr} className={linkCls} rel="noopener" target="_blank">伊勢萬 プレスリリース「ピュアモルトウイスキー 神路」</a>（ソトコトオンライン掲載・2023年12月12日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/kanosuke-kaitori/" className={linkCls}>嘉之助の買取相場</Link></li>
              <li><Link href="/articles/hitachino-highball-teika/" className={linkCls}>常陸野ハイボールの値段</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
