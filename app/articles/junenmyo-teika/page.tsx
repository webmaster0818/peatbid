import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-26 新規（kw-expansion queue・深夜02時の回）。手書き＝週次再生成の対象外。
// 価格は三郎丸蒸留所の公式商品ページ3本（Half Decade 3,850円・完売／Seven 3,960円・完売／Noir 4,928円）。ネイビー・カスクフィニッシュは公式の価格を確認できない＝落札額だけ本文に記載。各版 n<20＝中央値なし。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "十年明（じゅうねんみょう）ウイスキーの値段｜3種類の定価と落札額",
  description: "三郎丸蒸留所のブレンデッドウイスキー「十年明」の公式価格を種類別にまとめました。Noir は4,928円、Seven は3,960円（完売）、Half Decade は3,850円（完売）です。ヤフオクで落札された29件の金額と見分け方も掲載しています。",
  alternates: { canonical: "/articles/junenmyo-teika/" },
};

const faqs = [
  {
    q: "十年明の読み方は何ですか？",
    a: "「じゅうねんみょう」です。三郎丸蒸留所の近くにある地名です。",
  },
  {
    q: "十年明 Seven の定価はいくらですか？",
    a: "3,600円（税込3,960円）です。公式の商品ページでは、完売と案内されています。",
  },
  {
    q: "十年明はジャパニーズウイスキーですか？",
    a: "輸入した原酒を混ぜたブレンデッドウイスキーです。公式の商品ページに、スコッチのグレーンウイスキーなどを使っていると書かれています。",
  },
  {
    q: "十年明 Noir は終売ですか？",
    a: "2026年12月26日時点の公式ページには、価格が載っており、完売や終売の表示はありません。オークションには「終売品」と書かれた出品もあるため、購入の前に蒸留所か販売店に確認してください。",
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
  { id: "teika", label: "1. 種類ごとの公式価格" },
  { id: "miwake", label: "2. 種類の見分け方" },
  { id: "souba", label: "3. ヤフオクでの落札額" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function JunenmyoTeikaPage() {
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
            <li><span className="text-foreground">十年明の値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">十年明（じゅうねんみょう）の値段｜3種類の公式価格とヤフオクでの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>Noir（ノワール）は4,928円（税込）</strong>です。公式の商品ページに、完売の表示はありません。</li>
              <li><strong>Seven は3,960円、Half Decade は3,850円（税込）</strong>で、どちらも完売しています（{off.checked_at}確認）。</li>
              <li>ヤフオクの落札額は、Seven が3,298〜4,411円、Noir が3,080〜6,859円です。</li>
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

          <h2 id="teika">1. 種類ごとの公式価格</h2>
          <p>
            十年明は、富山県の若鶴酒造・三郎丸蒸留所のブレンデッドウイスキーです。蒸留所の近くにある地名から名付けられました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>種類</th><th>公式価格（税込）</th><th>度数</th><th>公式ページの表示</th></tr>
              </thead>
              <tbody>
                <tr><td>十年明 Noir</td><td>4,928円</td><td>46%</td><td>完売の表示なし</td></tr>
                <tr><td>十年明 Seven</td><td>3,960円</td><td>46%</td><td>完売</td></tr>
                <tr><td>十年明 Half Decade</td><td>3,850円</td><td>40%</td><td>完売</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※容量はすべて700mlです。三郎丸蒸留所の公式サイト（{off.checked_at}確認）によります。
          </p>
          <p>
            Half Decade は2019年2月に北陸限定で発売されました。Seven は2020年の発売で、7年以上熟成した三郎丸のモルトを中心に使っています。いずれも、スコットランドのグレーンウイスキーなど輸入した原酒を混ぜています。
          </p>

          <h2 id="miwake">2. 種類の見分け方</h2>
          <p>
            ラベルに書かれた名前と度数で見分けます。Half Decade だけが40%で、Seven と Noir は46%です。
          </p>
          <p>
            このほか、「ネイビー」や、樽で仕上げた「マンサニージャ カスクフィニッシュ」「ワインカスク フィニッシュ」も出品されています。これらは公式サイトの十年明の一覧に載っていないため、定価は掲載していません。
          </p>

          <h2 id="souba">3. ヤフオクでの落札額</h2>
          <p>
            2026年7月から12月に終わった、700mlの1本ずつの出品です。公式価格を確認できた3種類だけを並べました。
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
            Seven は11件すべてが3,298〜4,411円に収まり、発売時の価格とほぼ同じです。完売していますが、値上がりはしていません。Noir は15件で3,080〜6,859円と幅があり、6,859円の2件は同じ題名の出品でした。
          </p>
          <p>
            表に入れていない種類では、ネイビーが3件で3,100〜4,950円、マンサニージャ カスクフィニッシュが4件で3,960〜10,000円でした。
          </p>
          <p>
            同じ蒸留所でも、シングルモルトの価格帯は大きく異なります。<Link href="/articles/saburomaru-lovers-teika/" className={linkCls}>三郎丸 VI THE LOVERSの定価</Link>も参考にしてください。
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
            <li>三郎丸蒸留所 <a href={off.noir} className={linkCls} rel="noopener" target="_blank">「十年明 Noir」</a>・<a href={off.seven} className={linkCls} rel="noopener" target="_blank">「十年明 Seven」</a>・<a href={off.hd} className={linkCls} rel="noopener" target="_blank">「十年明 Half Decade」</a>（{off.checked_at}確認）</li>
            <li>若鶴酒造 <a href={off.hdn} className={linkCls} rel="noopener" target="_blank">「十年明 Half Decade」新発売</a>（2019年2月15日）・<a href={off.svn} className={linkCls} rel="noopener" target="_blank">「十年明Seven」発売します。</a>（2020年7月29日）（いずれも{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/saburomaru-lovers-teika/" className={linkCls}>三郎丸 VI THE LOVERSの定価</Link></li>
              <li><Link href="/articles/saburomaru-chariot-teika/" className={linkCls}>三郎丸 THE CHARIOTの定価</Link></li>
              <li><Link href="/articles/saburomaru-gyokuto/" className={linkCls}>三郎丸 玉兎</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
