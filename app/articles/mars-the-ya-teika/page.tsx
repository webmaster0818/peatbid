import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-12 新規「MARS Y.A.（マルス ザ ワイエー）」定価の受け皿（kw-expansion whisky-lab・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は製造元・本坊酒造の商品ページのみ（2026-12-12 確認）。各ページの「ラインアップ」表の希望小売価格（税込）:
//   #01 2022年発売・700ml・52%・12,000本・9,900円・JAN 4976881504530・生産終了
//   #02 2023年発売・700ml・49%・12,000本・9,900円・JAN 4976881505544・生産終了
//   #03 2024年発売・700ml・51%・8,500本・10,450円・JAN 4976881506664・生産終了
//   #04 2025年発売・700ml・50%・9,000本・10,450円・JAN 4976881507630・生産終了
//   #05 2026年発売・700ml・49%・9,000本・10,450円・JAN 4976881508521（生産終了の表示なし）
//   共通：ブレンデッドモルト・原材料 モルト・原料原産地 国内製造（モルトウイスキー）・熟成地 マルス屋久島エージングセラー・蒸溜所 マルス駒ヶ岳／マルス津貫。
//   樽は #01・#02「バーボン樽主体」、#03〜#05「バーボンバレル主体」（ページの表記どおり）。
//   商品ページの「公開日」はページの公開日＝発売日としては書かない（発売年は各ページ見出しの「20XX年発売」）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。複数本・他銘柄とのセット・after the rain 等の別商品・オリありは除外。

type Agg = {
  label: string;
  query: string;
  fetched_at: string;
  end_date_from: string | null;
  end_date_to: string | null;
  raw_n: number;
  title_filtered_n: number;
  filtered_n: number;
  median: number | null;
  q1: number | null;
  q3: number | null;
  min: number | null;
  max: number | null;
  insufficient: boolean;
};

const Y = data.yahoo as unknown as Record<string, Agg>;
const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const ok = (a: Agg | undefined): boolean => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const fetchedAt = Y["n05"]?.fetched_at ?? "2026-12-12";

const editions = [
  { key: "n01", no: "#01", year: "2022年", abv: "52%", bottles: "12,000本", price: 9900, jan: "4976881504530", cask: "バーボン樽主体", status: "生産終了", url: off.hombo_ya01 },
  { key: "n02", no: "#02", year: "2023年", abv: "49%", bottles: "12,000本", price: 9900, jan: "4976881505544", cask: "バーボン樽主体", status: "生産終了", url: off.hombo_ya02 },
  { key: "n03", no: "#03", year: "2024年", abv: "51%", bottles: "8,500本", price: 10450, jan: "4976881506664", cask: "バーボンバレル主体", status: "生産終了", url: off.hombo_ya03 },
  { key: "n04", no: "#04", year: "2025年", abv: "50%", bottles: "9,000本", price: 10450, jan: "4976881507630", cask: "バーボンバレル主体", status: "生産終了", url: off.hombo_ya04 },
  { key: "n05", no: "#05", year: "2026年", abv: "49%", bottles: "9,000本", price: 10450, jan: "4976881508521", cask: "バーボンバレル主体", status: "表示なし", url: off.hombo_ya05 },
];
const y5 = Y["n05"];
const med5 = ok(y5) ? yenFmt(y5.median as number) : null;

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "MARS The Y.A.（マルス ワイエー）の定価｜#01〜#05の希望小売価格とヤフオクの落札",
  description: "本坊酒造の屋久島熟成ブレンデッドモルト「MARS The Y.A.」の定価は、#01・#02が9,900円、#03〜#05が10,450円（いずれも税込・700ml）です。各エディションの度数・生産本数と、ヤフオクでの落札額をまとめています。",
  alternates: { canonical: "/articles/mars-the-ya-teika/" },
};

const faqs = [
  {
    q: "MARS The Y.A. の定価はいくらですか？",
    a: "本坊酒造の商品ページでは、希望小売価格（税込・700ml）は#01と#02が9,900円、#03・#04・#05が10,450円です。#03（2024年発売）から550円高くなっています。",
  },
  {
    q: "「Y.A.」とは何ですか？",
    a: "本坊酒造の屋久島の熟成庫「マルス屋久島エージングセラー」で熟成させたブレンデッドモルトのシリーズです。商品ページでは、マルス駒ヶ岳蒸溜所とマルス津貫蒸溜所のモルト原酒を屋久島で熟成させたジャパニーズウイスキーと説明されています。",
  },
  {
    q: "今も買えるのはどのエディションですか？",
    a: "2026年12月12日時点の商品ページでは、#01〜#04に「生産終了」の表示があり、#05には表示がありません。店頭の在庫は販売店ごとに異なります。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y5 && ok(y5)
      ? `当サイトが ${fetchedAt} に集計した#05（700ml）の落札中央値は${med5}（n=${y5.filtered_n}件）で、希望小売価格の10,450円を下回っています。#01〜#04は単品の件数が20件未満のため範囲のみ掲載しています。`
      : `当サイトの集計（${fetchedAt}）では、各エディションとも単品の件数が20件に届かないため、中央値は出していません。`,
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
  { id: "teika", label: "1. MARS The Y.A. の定価（#01〜#05）" },
  { id: "spec", label: "2. 屋久島熟成と原酒の構成" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function MarsTheYaTeikaPage() {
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
            <li><span className="text-foreground">MARS The Y.A. の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">MARS The Y.A.（マルス ワイエー）の定価｜#01〜#05の希望小売価格</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>MARS The Y.A. の希望小売価格（税込・700ml）は<strong>#01・#02が9,900円、#03〜#05が10,450円</strong>です（本坊酒造の商品ページ、{off.checked_at}確認）。</li>
              <li>毎年1本ずつ発売される数量限定品で、生産本数は#01・#02が12,000本、#03が8,500本、#04・#05が9,000本です。</li>
              <li>ヤフオクの#05単品の落札中央値は{med5 ?? "データ不足"}（n={y5?.filtered_n ?? 0}件）でした。</li>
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

          <h2 id="teika">1. MARS The Y.A. の定価（#01〜#05）</h2>
          <p>
            「MARS The Y.A.」は、本坊酒造が鹿児島県・屋久島の熟成庫で寝かせた原酒を使うブレンデッドモルトです。
            2022年の#01から毎年1本ずつ発売されており、エディションごとに度数と生産本数が異なります。
            本坊酒造の各商品ページに載っている希望小売価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>エディション</th><th>発売</th><th>度数</th><th>生産本数</th><th>希望小売価格（税込）</th><th>商品ページの表示</th></tr>
              </thead>
              <tbody>
                {editions.map((e) => (
                  <tr key={e.key}>
                    <td><strong>{e.no}</strong></td>
                    <td>{e.year}</td>
                    <td>{e.abv}</td>
                    <td>{e.bottles}</td>
                    <td>{yenFmt(e.price)}</td>
                    <td>{e.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※容量はいずれも700ml・瓶／化粧箱入。本坊酒造「MARS The Y.A.」各エディションの商品ページより（{off.checked_at}確認）。発売年は各ページの「20XX年発売」の記載です。月日の記載はないため掲載していません。
          </p>
          <p>
            価格は#03（2024年発売）で9,900円から10,450円に上がり、#04・#05も同じ10,450円です。
            一方で生産本数は#02までの12,000本から、#03で8,500本、#04以降は9,000本に減っています。
            度数は49〜52%の範囲で、エディションごとに異なります。#01の52%がいちばん高く、#02と#05が49%です。
          </p>

          <h2 id="spec">2. 屋久島熟成と原酒の構成</h2>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>品目・タイプ</th><td>ジャパニーズウイスキー・ブレンデッドモルト</td></tr>
                <tr><th>原材料・原料原産地</th><td>モルト／国内製造（モルトウイスキー）</td></tr>
                <tr><th>熟成地</th><td>マルス屋久島エージングセラー</td></tr>
                <tr><th>原酒の蒸溜所</th><td>マルス駒ヶ岳蒸溜所（長野県）・マルス津貫蒸溜所（鹿児島県）</td></tr>
                <tr><th>樽</th><td>#01・#02：バーボン樽主体／#03〜#05：バーボンバレル主体</td></tr>
                <tr><th>製造者</th><td>本坊酒造株式会社</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            商品ページによると、マルス屋久島エージングセラーは鹿児島本土から南南西約60kmの海上にある世界自然遺産の島・屋久島にあります。
            長野の駒ヶ岳と鹿児島の津貫の2つの蒸溜所で造ったモルト原酒を、この熟成庫で寝かせてからヴァッティングしています。
            原料原産地はすべて国内製造で、同じマルスのブレンデッドでも輸入原酒を使う<Link href="/articles/mars-twin-alps-teika/" className={linkCls}>ツインアルプス</Link>とは位置づけが異なります。
          </p>
          <p>
            香味の説明はエディションごとに変わっています。#02は「スモーキーフレーバー」、#04は「ピート由来の香り」、#05は「ほんのり白煙をともなう甘い香り」と、ピートに触れた説明があります。
            #01は潮風、#03は柑橘とミネラル感が中心の説明です。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「MARS The Y.A.」「マルス Y.A.」「マルス ワイエー」で検索し、重複を除いた{y5?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            タイトルのエディション番号（#01〜#05）で分け、2本以上のセット、駒ヶ岳など他の銘柄との組み合わせ、「after the rain」など別の商品、オリありと書かれたものを除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>エディション</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {editions.map((e) => {
                  const a = Y[e.key];
                  if (!a) return null;
                  return (
                    <tr key={e.key}>
                      <td><strong>{e.no}</strong>（定価 {yenFmt(e.price)}）</td>
                      <td>{ok(a) ? yenFmt(a.median as number) : "データ不足（n<20）"}</td>
                      <td>n={a.filtered_n}件</td>
                      <td>{range(a)}</td>
                      <td>{fmtDate(a.end_date_from)}〜{fmtDate(a.end_date_to)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満のエディションは中央値を出していません。
          </p>
          <p>
            件数が20件を超えた#05の落札中央値は{med5 ?? "—"}で、希望小売価格の10,450円を下回っていました。
            生産終了の#01〜#04も、範囲を見るかぎり定価を大きく上回る落札は少数です。
            複数のエディションをまとめたセットは単品より高い総額で落札されていますが、1本あたりでは単品と大きく変わらない水準でした。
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
            <li>本坊酒造「<a href={off.hombo_brand} className={linkCls} rel="noopener" target="_blank">MARS The Y.A.</a>」ブランドページ（{off.checked_at}確認）</li>
            {editions.map((e) => (
              <li key={e.key}>本坊酒造「<a href={e.url} className={linkCls} rel="noopener" target="_blank">MARS The Y.A. {e.no}</a>」商品ページ（{off.checked_at}確認）</li>
            ))}
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y5?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/mars-twin-alps-teika/" className={linkCls}>マルスウイスキー ツインアルプスの定価</Link></li>
              <li><Link href="/articles/mars-whisky-shinshu-teika/" className={linkCls}>マルスウイスキー 信州の定価</Link></li>
              <li><Link href="/articles/mars-komagatake-kaitori/" className={linkCls}>マルス駒ヶ岳の買取価格</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/lucky-cat-whisky-teika/" className={linkCls}>ザ・ラッキーキャット（マルスウイスキー）の定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
