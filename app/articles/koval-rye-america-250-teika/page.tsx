import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-25 新規（kw-expansion queue・深夜04時の回）。手書き＝週次再生成の対象外。
// 価格は都光 PR TIMES（2026/9/30）「希望小売価格 10,000円(税別)」。落札はアメリカ250の1本出品16件＝中央値なし。通常品ライの国内価格は公式で未確認＝書かない。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

export const metadata: Metadata = {
  title: "コーヴァル ライ アメリカ250の定価は10,000円（税別）｜日本限定720本",
  description: "日本限定720本の「コーヴァル ライ アメリカ250」の希望小売価格は10,000円（税別）、税込11,000円です。ライ麦100%・50%という中身と、ヤフオクで5,000円前後の落札が続いている状況をまとめました。",
  alternates: { canonical: "/articles/koval-rye-america-250-teika/" },
};

const faqs = [
  {
    q: "コーヴァル ライ アメリカ250の定価はいくらですか？",
    a: "希望小売価格は10,000円（税別）です。消費税10%を加えると11,000円になります。",
  },
  {
    q: "何本限定ですか？",
    a: "日本への入荷総数は720本と発表されています。",
  },
  {
    q: "普通のコーヴァル ライと何が違いますか？",
    a: "度数50%のボトルド・イン・ボンド規格で瓶詰めされています。ヤフオクに出品されている通常品のライは、度数40%と書かれています。",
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
  { id: "teika", label: "1. 価格と商品の内容" },
  { id: "bib", label: "2. 「ボトルド・イン・ボンド」とは" },
  { id: "souba", label: "3. ヤフオクでの落札額" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function KovalRyeAmerica250TeikaPage() {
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
            <li><span className="text-foreground">コーヴァル ライ アメリカ250の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">コーヴァル ライ アメリカ250の定価｜日本限定720本の価格とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>希望小売価格は10,000円（税別）</strong>です。税込では11,000円になります。</li>
              <li>2026年9月17日に、日本限定720本で発売されました。</li>
              <li>ヤフオクでは、定価の半額ほどにあたる4,290〜5,443円で落札されています（{off.checked_at}取得・16件）。</li>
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

          <h2 id="teika">1. 価格と商品の内容</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>内容</th></tr>
              </thead>
              <tbody>
                <tr><td>希望小売価格</td><td>10,000円（税別）／11,000円（税込・当サイト計算）</td></tr>
                <tr><td>発売日</td><td>2026年9月17日</td></tr>
                <tr><td>容量・度数</td><td>750ml・50%</td></tr>
                <tr><td>原料</td><td>ライ麦100%</td></tr>
                <tr><td>日本入荷総数</td><td>720本</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※輸入元・都光のプレスリリース（2026年9月30日付・{off.checked_at}確認）によります。
          </p>
          <p>
            コーヴァルは、2008年にシカゴで設立された蒸溜所です。このボトルは、1776年のアメリカ独立宣言から250年になるのを記念して造られました。容量は一般的な700mlより多い750mlです。700mlに換算すると、税込で約10,267円にあたります。
          </p>

          <h2 id="bib">2. 「ボトルド・イン・ボンド」とは</h2>
          <p>
            ラベルにあるボトルド・イン・ボンドは、アメリカの品質規格です。輸入元は、次の条件を満たすウイスキーと説明しています。
          </p>
          <ul>
            <li>1つの蒸溜所で、同じシーズンに蒸留する</li>
            <li>政府が管理する保税倉庫で4年以上熟成させる</li>
            <li>アルコール度数50%で瓶詰めする</li>
          </ul>
          <p>
            このため、熟成年数の表示がなくても、4年以上熟成していることがわかります。
          </p>

          <h2 id="souba">3. ヤフオクでの落札額</h2>
          <p>
            「アメリカ建国250年記念ボトル」などと書かれた1本ずつの出品は16件です。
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
            16件すべてが4,290〜5,443円に収まり、税込定価11,000円の半額以下でした。11月下旬に5,000円前後の落札が集中しています。限定720本という本数だけを理由に、値上がりを見込むのは難しい結果です。
          </p>
          <p>
            買う側から見ると、定価より安く手に入る機会があるといえます。出品には通常品のコーヴァル ライ（40%）も混ざるため、度数50%と「250」の表記を確かめてください。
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
            <li>都光 プレスリリース <a href={off.pr} className={linkCls} rel="noopener" target="_blank">アメリカ独立250周年記念 コーヴァル蒸溜所の日本限定ライウイスキー</a>（PR TIMES・2026年9月30日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。通常品・ほかの限定品・複数本のセットは除いています。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/high-west-bourbon-teika/" className={linkCls}>ハイウエスト バーボンの定価</Link></li>
              <li><Link href="/articles/woodford-reserve-teika/" className={linkCls}>ウッドフォードリザーブの定価</Link></li>
              <li><Link href="/articles/sirdavis-teika/" className={linkCls}>サーデイヴィスの定価</Link></li>
              <li><Link href="/articles/noble-rebel-teika/" className={linkCls}>ノーブルレブルの定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
