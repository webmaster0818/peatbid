import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-10 新規「デッド ラビット」定価の受け皿（kw-expansion whisky-lab・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は輸入元・国分グループ本社の商品ページのみ（2026-12-10 確認）:
//   デッド・ラビット 700ml・5年熟成・参考売価 8,000円（税抜）・JAN 5390424122637。度数は商品ページに記載なし＝書かない。
//   名前の由来は国分のウイスキー紹介ページ（19世紀ニューヨーク・マンハッタンのアイルランド移民中心のギャング／ジョン・モリッシー）。
//   比較：ザ・ダブリナー 5,000／ダブリン・リバティーズ オーク・デビル 8,000／コッパー・アレイ 12,000（税抜）。
//   ヤフオクは 3語で 318件を確認＝デッド・ラビット（ウイスキー）の落札は0件。中央値・範囲なし。
// ⚠️ 落札の件数はこのディレクトリの data.json（ヤフオク落札の実測・タイトル目視）のみ。

type Agg = {
  label: string;
  query: string;
  fetched_at: string;
  raw_n: number;
  filtered_n: number;
};

const Y = data.yahoo as unknown as Record<string, Agg>;
const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const y = Y["none"];
const fetchedAt = y?.fetched_at ?? "2026-12-10";

const P_EX = 8000; // 参考売価（税抜）
const P_IN = 8800; // 当サイト計算（消費税10%）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "デッド・ラビット（アイリッシュウイスキー）の定価｜参考売価8,000円（税抜）・5年熟成",
  description: "アイリッシュウイスキー「デッド・ラビット」（700ml・5年熟成）の定価は、輸入元・国分グループ本社の商品ページで参考売価8,000円（税抜）です。名前の由来、同社が扱うアイリッシュとの価格差、ヤフオクでの流通状況をまとめています。",
  alternates: { canonical: "/articles/dead-rabbit-teika/" },
};

const faqs = [
  {
    q: "デッド・ラビットの定価はいくらですか？",
    a: `輸入元の国分グループ本社の商品ページでは、デッド・ラビット（700ml）の参考売価は${yenFmt(P_EX)}（税抜）です。消費税10%を加えると${yenFmt(P_IN)}になります（税込額は当サイトの計算）。`,
  },
  {
    q: "デッド・ラビットのアルコール度数は何%ですか？",
    a: `${off.checked_at}時点の国分の商品ページには、アルコール度数の記載がありません。このページでは度数を掲載していません。購入時はボトルの表示をご確認ください。`,
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトが ${fetchedAt} に「デッドラビット」「デッド ラビット ウイスキー」「dead rabbit whiskey」で落札済みオークションを確認したところ、ウイスキーのデッド・ラビットの落札は0件でした。落札の相場は出せないため、売却時は買取店の査定額を基準にしてください。`,
  },
  {
    q: "「デッド・ラビット」という名前の由来は何ですか？",
    a: "国分グループ本社のウイスキー紹介ページによると、19世紀のニューヨーク・マンハッタンにいた、アイルランド移民を中心とするギャング集団の名前です。その集団を率いたのが、ストリートボクサーとして知られたジョン・モリッシーと紹介されています。",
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
  { id: "teika", label: "1. デッド・ラビットの定価と商品情報" },
  { id: "irish", label: "2. 同じ輸入元のアイリッシュとの価格差" },
  { id: "souba", label: "3. ヤフオクでの流通状況" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function DeadRabbitTeikaPage() {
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
            <li><span className="text-foreground">デッド・ラビットの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">デッド・ラビットの定価｜参考売価と商品情報</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と流通の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>デッド・ラビットの参考売価は<strong>700ml {yenFmt(P_EX)}（税抜）</strong>です（輸入元・国分グループ本社の商品ページ、{off.checked_at}確認）。</li>
              <li>熟成は5年。同じ国分が扱うダブリン・リバティーズ オーク・デビルと同じ価格です。</li>
              <li>ヤフオクの落札済みオークションでは、{fetchedAt}時点でデッド・ラビットの落札を確認できませんでした。</li>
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

          <h2 id="teika">1. デッド・ラビットの定価と商品情報</h2>
          <p>
            デッド・ラビットはアイルランド産のウイスキーで、日本では国分グループ本社が取り扱っています。
            商品名は、19世紀のニューヨークに実在したアイルランド移民中心のギャング集団の名前から取られたと、同社のウイスキー紹介ページで説明されています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>デッド・ラビット（Dead Rabbit）</td></tr>
                <tr><th>容量</th><td>700ml</td></tr>
                <tr><th>熟成</th><td>5年</td></tr>
                <tr><th>参考売価</th><td>{yenFmt(P_EX)}（税抜）／税込 {yenFmt(P_IN)}（当サイト計算）</td></tr>
                <tr><th>度数</th><td>商品ページに記載なし</td></tr>
                <tr><th>原産地</th><td>アイルランド</td></tr>
                <tr><th>JANコード</th><td>5390424122637</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※国分グループ本社「デッド・ラビット」商品ページより（{off.checked_at}確認）。同社は「参考売価」と表記しています。発売日・価格改定日・度数は記載がないため掲載していません。
          </p>
          <p>
            商品ページの説明では、蜂蜜のような外観で、まずバーボンの香り、続いてバニラの香りが感じられ、後味には長く深い甘さが残るとされています。
            度数は商品ページに書かれていないため、このページでは扱っていません。
          </p>

          <h2 id="irish">2. 同じ輸入元のアイリッシュとの価格差</h2>
          <p>国分グループ本社の商品ページに掲載されているアイリッシュ・ウイスキーのうち、デッド・ラビットと比べやすい3品の参考売価です。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>熟成（商品ページの記載）</th><th>参考売価（税抜）</th><th>デッド・ラビットとの差</th></tr>
              </thead>
              <tbody>
                <tr><td><Link href="/articles/the-dubliner-teika/" className={linkCls}>ザ・ダブリナー</Link></td><td>リフィルのバーボン樽で3年以上</td><td>5,000円</td><td>−3,000円</td></tr>
                <tr><td><strong>デッド・ラビット</strong>（このページ）</td><td>5年</td><td>8,000円</td><td>—</td></tr>
                <tr><td>ザ・ダブリン・リバティーズ オーク・デビル</td><td>5年以上熟成の原酒・バーボン・カスクで後熟</td><td>8,000円</td><td>±0円</td></tr>
                <tr><td>ザ・ダブリン・リバティーズ コッパー・アレイ</td><td>10年熟成後にオロロソシェリー樽で後熟</td><td>12,000円</td><td>+4,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※いずれも700ml。国分グループ本社の各商品ページより（{off.checked_at}確認）。</p>
          <p>
            デッド・ラビットとオーク・デビルは、どちらも熟成5年（オーク・デビルは「5年以上」）で同じ8,000円です。
            3年以上熟成のザ・ダブリナーより3,000円高く、10年熟成のコッパー・アレイより4,000円安い位置づけです。
          </p>

          <h2 id="souba">3. ヤフオクでの流通状況</h2>
          <p>
            ヤフオクの落札済みオークションを「デッドラビット」「デッド ラビット ウイスキー」「dead rabbit whiskey」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            検索結果はブレンデッドモルトの別銘柄や、ウイスキー以外の商品（電子タバコ用品・釣り具・雑貨など）がほとんどで、ウイスキーのデッド・ラビットの落札は{y?.filtered_n ?? 0}件でした。
          </p>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。落札がないため、中央値・範囲は掲載していません。
          </p>
          <p>
            個人間の売買がほとんど見られないため、手放す場合の価格の目安は落札額からは得られません。
            売却を考える場合は、複数の買取店に査定を依頼し、提示額を比べてください。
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
            <li>国分グループ本社「<a href={off.kokubu_dead_rabbit} className={linkCls} rel="noopener" target="_blank">デッド・ラビット</a>」商品ページ（{off.checked_at}確認）</li>
            <li>国分グループ本社「<a href={off.kokubu_dubliner} className={linkCls} rel="noopener" target="_blank">ザ・ダブリナー</a>」「<a href={off.kokubu_oak_devil} className={linkCls} rel="noopener" target="_blank">ザ・ダブリン・リバティーズ オーク・デビル</a>」「<a href={off.kokubu_copper_alley} className={linkCls} rel="noopener" target="_blank">コッパー・アレイ</a>」商品ページ（{off.checked_at}確認）</li>
            <li>国分グループ本社「<a href={off.kokubu_whisky} className={linkCls} rel="noopener" target="_blank">ウイスキー</a>」商品紹介ページ（名前の由来・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/the-dubliner-teika/" className={linkCls}>ザ・ダブリナーの定価</Link></li>
              <li><Link href="/articles/tomatin-18-teika/" className={linkCls}>トマーティン 18年の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
