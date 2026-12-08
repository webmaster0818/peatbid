import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-09 新規「三郎丸 ギルティギア」受け皿（kw-expansion whisky777・深夜02時の回・手書き＝週次再生成の対象外）。
// 製品情報は若鶴酒造 三郎丸蒸留所 公式 Product Lineup > COLLABORATION の4ページ（12/9 curl）のみ：
//   ブレンデッドウイスキー 25周年記念ボトル＝モルト・グレーン・700ml・46度・8,000円（税込8,800円）
//   ブレンデッドモルト ディズィー ver.＝モルト・700ml・50度・12,000円（税込13,200円）・三郎丸モルト50%以上＋英国産モルト
//   シングルモルト カイ＝キスク ver.＝700ml・50度・蒸留年2019年・21,000円（税込23,100円）
//   シングルモルト ソル＝バッドガイ ver.＝700ml・50度・蒸留年2019年・22,000円（税込24,200円）
//   4本とも「すでに完売しております」。発売年月・本数は公式に記載なし＝書かない。
// ⚠️ 落札額は data.json（ヤフオク落札の実測値・タイトル目視）のみ。どのボトルも n<20 のため範囲のみ。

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
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const fetchedAt = Y["bl"]?.fetched_at ?? "2026-12-09";

type Bottle = { key: string; name: string; type: string; abv: string; ex: number; inc: number; extra: string; url: string };
const BOTTLES: Bottle[] = [
  { key: "bl", name: "25周年記念ボトル", type: "ブレンデッドウイスキー（モルト・グレーン）", abv: "46度", ex: 8000, inc: 8800, extra: "—", url: off.wakatsuru_blended },
  { key: "dz", name: "ディズィー ver.", type: "ブレンデッドモルト", abv: "50度", ex: 12000, inc: 13200, extra: "三郎丸モルトを50%以上使用", url: off.wakatsuru_dizzy },
  { key: "ky", name: "カイ＝キスク ver.", type: "シングルモルト", abv: "50度", ex: 21000, inc: 23100, extra: "蒸留年 2019年", url: off.wakatsuru_kai },
  { key: "sol", name: "ソル＝バッドガイ ver.", type: "シングルモルト", abv: "50度", ex: 22000, inc: 24200, extra: "蒸留年 2019年", url: off.wakatsuru_sol },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "三郎丸 ギルティギアの定価｜25周年コラボ4本の価格とヤフオク落札額",
  description: "三郎丸蒸留所と『GUILTY GEAR』シリーズの25周年コラボボトル4本（25周年記念ボトル 8,000円・ディズィー ver. 12,000円・カイ＝キスク ver. 21,000円・ソル＝バッドガイ ver. 22,000円／いずれも税抜）の公式価格・度数と、ヤフオクの落札額をまとめました。",
  alternates: { canonical: "/articles/saburomaru-guilty-gear/" },
};

const faqs = [
  {
    q: "三郎丸 ギルティギアの定価はいくらですか？",
    a: "三郎丸蒸留所の公式ページでは、25周年記念ボトルが8,000円（税込8,800円）、ディズィー ver. が12,000円（税込13,200円）、カイ＝キスク ver. が21,000円（税込23,100円）、ソル＝バッドガイ ver. が22,000円（税込24,200円）です。いずれも700mlです。",
  },
  {
    q: "今も購入できますか？",
    a: `公式ページでは4本とも「すでに完売しております」と表示されています（${off.checked_at}確認）。`,
  },
  {
    q: "シングルモルトの2本はいつ蒸留された原酒ですか？",
    a: "公式ページの商品概要では、カイ＝キスク ver. とソル＝バッドガイ ver. の蒸留年はいずれも2019年です。度数はどちらも50度です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: "当サイトの集計では、どのボトルも落札が20件に届かなかったため中央値は出していません。ボトルごとの落札額の範囲を本文の表に掲載しています。",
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
  { id: "teika", label: "1. コラボ4本の定価と商品概要" },
  { id: "naiyou", label: "2. 4本の中身の違い" },
  { id: "souba", label: "3. ヤフオクの落札額と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function SaburomaruGuiltyGearPage() {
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
            <li><span className="text-foreground">三郎丸 ギルティギア</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">三郎丸 ギルティギアの定価｜25周年コラボボトル4本の価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>公式価格（税抜・700ml）は<strong>25周年記念ボトル 8,000円・ディズィー ver. 12,000円・カイ＝キスク ver. 21,000円・ソル＝バッドガイ ver. 22,000円</strong>です。</li>
              <li>4本とも公式ページで<strong>「すでに完売」</strong>と表示されています。</li>
              <li>ヤフオクの落札はボトルごとに数件しかなく、中央値は出していません（範囲のみ掲載）。</li>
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

          <h2 id="teika">1. コラボ4本の定価と商品概要</h2>
          <p>
            アークシステムワークスの対戦型格闘ゲーム『GUILTY GEAR』シリーズの25周年を記念して、富山県砺波市の三郎丸蒸留所（若鶴酒造）がコラボボトルを4本出しました。
            公式サイトの Product Lineup（COLLABORATION）にある各商品ページの記載を、価格の低い順に並べています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>種類</th><th>度数</th><th>価格（税抜）</th><th>税込</th><th>備考</th></tr>
              </thead>
              <tbody>
                {BOTTLES.map((b) => (
                  <tr key={b.key}>
                    <td><a href={b.url} className={linkCls} rel="noopener" target="_blank">{b.name}</a></td>
                    <td>{b.type}</td>
                    <td>{b.abv}</td>
                    <td>{yenFmt(b.ex)}</td>
                    <td>{yenFmt(b.inc)}</td>
                    <td>{b.extra}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※いずれも700ml。三郎丸蒸留所 公式の各商品ページより（{off.checked_at}確認）。発売時期・販売本数は公式ページに記載がないため掲載していません。
          </p>

          <h2 id="naiyou">2. 4本の中身の違い</h2>
          <p>
            4本は、原酒の種類と度数で大きく2つに分かれます。46度のブレンデッドウイスキー（記念ボトル）だけがグレーン原酒を含み、ほかの3本はモルト原酒だけで造られた50度のボトルです。
          </p>
          <ul>
            <li><strong>25周年記念ボトル</strong>：公式の説明では、格闘ゲームとしてのスピード感や自由度の高さを盛り込んだブレンドです。</li>
            <li><strong>ディズィー ver.</strong>：三郎丸の原酒と英国産のモルト原酒をブレンドし、三郎丸モルトを50%以上使っています。ピーテッド原酒の個性を抑え、シェリーカスクのニュアンスをまとわせた味わいと説明されています。</li>
            <li><strong>カイ＝キスク ver.</strong>：2019年蒸留のシングルモルト。キャラクターのイメージに合わせて原酒をバッティングしています。</li>
            <li><strong>ソル＝バッドガイ ver.</strong>：同じく2019年蒸留のシングルモルトで、公式では「カスクセレクト」と紹介されています。4本の中で最も高い22,000円（税抜）です。</li>
          </ul>
          <p>
            三郎丸蒸留所のほかの限定品は、<Link href="/articles/saburomaru-gyokuto/" className={linkCls}>三郎丸 玉兎</Link>・<Link href="/articles/far-east-of-peat/" className={linkCls}>ファーイーストオブピート</Link>のページで価格を掲載しています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「ギルティギア ウイスキー」「GUILTY GEAR 三郎丸」「ギルティギア 三郎丸」で検索し、重複を除いた{Y["bl"]?.raw_n}件のタイトルを1件ずつ確認しました。
            タイトルのキャラクター名と度数（46%／50%）でボトルを分け、2本セットは除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>税込価格</th><th>件数</th><th>落札額の範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {BOTTLES.map((b) => {
                  const a = Y[b.key] as Agg | undefined;
                  return (
                    <tr key={b.key}>
                      <td><strong>{b.name}</strong></td>
                      <td>{yenFmt(b.inc)}</td>
                      <td>n={a?.filtered_n ?? 0}件</td>
                      <td>{range(a)}</td>
                      <td>{a && a.filtered_n > 0 ? `${fmtDate(a.end_date_from)}〜${fmtDate(a.end_date_to)}` : "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。どのボトルも20件未満のため、中央値は出していません。
          </p>
          <p>
            件数が少ないため傾向は参考程度ですが、25周年記念ボトルの落札（{range(Y["bl"])}）はすべて税込価格（8,800円）を下回り、ディズィー ver. の1件も税込価格の半分以下でした。
            ソル＝バッドガイ ver. は2件で、税込価格（24,200円）を上回った落札と下回った落札が1件ずつです。カイ＝キスク ver. の単品の落札は、集計期間中に見つかりませんでした。
            出品タイトルには記念ボトルを「ブレンデッドモルト」と書いたものがありますが、公式ページの種類はブレンデッドウイスキー（原材料 モルト、グレーン）です。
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
            <li>三郎丸蒸留所（若鶴酒造）「<a href={off.wakatsuru_collab} className={linkCls} rel="noopener" target="_blank">Product Lineup ― COLLABORATION</a>」および GUILTY GEAR 25th Anniversary の各商品ページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{Y["bl"]?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/saburomaru-gyokuto/" className={linkCls}>三郎丸 玉兎の定価と落札額</Link></li>
              <li><Link href="/articles/far-east-of-peat/" className={linkCls}>ファーイーストオブピートの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取価格</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
