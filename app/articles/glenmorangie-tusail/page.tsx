import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-08 新規「グレンモーレンジ トゥサイル」受け皿（kw-expansion whisky315・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は PR TIMES リリース 000000035.000006986（2015/2/23・MHD モエ ヘネシー ディアジオ）の＜商品概要＞のみ：
//   希望小売価格 11,000円（税別）・2015/4/6（月）より数量限定発売・内容量 700ml・取り扱い 全国百貨店／酒類専門店など。
//   プライベート・エディション第6弾・マリス・オッター大麦・フロア・モルティング（同リリース）。
//   アルコール度数・税込価格・本数はリリースに記載なし＝書かない（ヤフオクの出品タイトルにある度数も使わない）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。該当1件のため金額と日付だけを出す。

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
const y = Y["700"];
const fetchedAt = y?.fetched_at ?? "2026-12-08";

const P_EX = 11000; // 希望小売価格（税別）2015年発表

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "グレンモーレンジィ トゥサイルの定価｜希望小売価格11,000円（税別）・2015年プライベート・エディション第6弾",
  description: "グレンモーレンジィ トゥサイルは2015年4月6日に数量限定で発売されたプライベート・エディション第6弾です。700ml・希望小売価格11,000円（税別）。マリス・オッター大麦とフロア・モルティングの内容と、ヤフオクで確認できた落札を掲載しています。",
  alternates: { canonical: "/articles/glenmorangie-tusail/" },
};

const faqs = [
  {
    q: "グレンモーレンジィ トゥサイルの定価はいくらですか？",
    a: `2015年2月23日に PR TIMES で配信された MHD モエ ヘネシー ディアジオのリリースでは、700mlで希望小売価格${yenFmt(P_EX)}（税別）です。税込価格はリリースに記載がありません。`,
  },
  {
    q: "トゥサイルの発売日はいつですか？",
    a: "2015年4月6日（月）からの数量限定発売で、取り扱いは全国の百貨店・酒類専門店などと案内されています。販売本数はリリースに記載がありません。",
  },
  {
    q: "「トゥサイル」とはどういう意味ですか？",
    a: "リリースでは、シングルモルトの原点である大麦を見つめ直したという意味で、ゲール語の「Tùsail」を名前に用いたと説明されています。原料には希少なマリス・オッター大麦が使われています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && y.filtered_n > 0
      ? `当サイトが ${fetchedAt} に検索した範囲では、トゥサイルの700ml単品の落札は${y.filtered_n}件（${range(y)}・${fmtDate(y.end_date_to)}終了）だけでした。件数が少ないため相場とはいえません。`
      : "当サイトの検索では、落札が確認できませんでした。",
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
  { id: "teika", label: "1. トゥサイルの定価と商品概要" },
  { id: "barley", label: "2. マリス・オッター大麦とフロア・モルティング" },
  { id: "souba", label: "3. ヤフオクの落札" },
  { id: "hikaku", label: "4. ほかのグレンモーレンジィとの比較" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function GlenmorangieTusailPage() {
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
            <li><span className="text-foreground">グレンモーレンジィ トゥサイル</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレンモーレンジィ トゥサイルの定価｜2015年プライベート・エディションの希望小売価格とヤフオクの落札</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>希望小売価格は<strong>700ml {yenFmt(P_EX)}（税別）</strong>です（2015年2月23日のリリース）。</li>
              <li>発売は<strong>2015年4月6日</strong>。プライベート・エディションの第6弾で、数量限定品です。</li>
              {y && y.filtered_n > 0 && <li>ヤフオクで確認できた700ml単品の落札は<strong>{y.filtered_n}件（{range(y)}）</strong>だけでした。</li>}
              <li>掲載している価格は発売時のものです。現在の店頭価格や在庫は確認していません。</li>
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

          <h2 id="teika">1. トゥサイルの定価と商品概要</h2>
          <p>
            グレンモーレンジィ トゥサイルは、2015年2月23日に MHD モエ ヘネシー ディアジオが PR TIMES で配信したリリースで発表されました。
            リリースの＜商品概要＞に記載された項目を表にまとめています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>グレンモーレンジィ トゥサイル（GLENMORANGIE TÙSAIL）</td></tr>
                <tr><th>内容量</th><td>700ml</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税別）</td></tr>
                <tr><th>発売開始日</th><td>2015年4月6日（月）より数量限定発売</td></tr>
                <tr><th>取り扱い</th><td>全国百貨店／酒類専門店など</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※2015年2月23日のリリース（PR TIMES）より（{off.checked_at}確認）。発売時の価格です。アルコール度数・税込価格・販売本数はリリースに記載がないため掲載していません。
          </p>

          <h2 id="barley">2. マリス・オッター大麦とフロア・モルティング</h2>
          <p>
            リリースによると、トゥサイルは2010年から毎年発売されてきた「プライベート・エディション」の第6弾です。
            樽の使い分けで知られるグレンモーレンジィが、樽ではなく原料の大麦に目を向け、「マリス・オッター」という品種を初めて使ったボトルと紹介されています。
          </p>
          <p>
            マリス・オッター大麦は1960年代に英国ケンブリッジ近郊で生まれた品種です。
            当初はクラフトビールの原料として評価されたものの、1970年代に収量の多い品種へ置き換えられて衰え、1980年代後半には他品種との交雑で絶滅の危機にあったとリリースは説明しています。
            1992年に英国の種商人2人が種の買い戻しを始めたことで、品種が守られました。
          </p>
          <p>
            製麦には、発芽中の大麦をコンクリートの床に広げて数時間ごとにかき混ぜる「フロア・モルティング」が施されています。
            テイスティング・コメントには、桃やオレンジ、スモークした洋梨に、ナッツやトフィー、生姜、シナモン、糖蜜、デーツの味わいが加わると書かれています。
          </p>

          <h2 id="souba">3. ヤフオクの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「トゥサイル」「グレンモーレンジ トゥサイル」で検索したところ、該当は{y?.raw_n}件でした。
            タイトルを確認し、トゥサイルの700ml単品であることを確かめています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>件数</th><th>落札額</th><th>終了日</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>グレンモーレンジィ トゥサイル</strong>（700ml）</td>
                    <td>n={y.filtered_n}件</td>
                    <td>{range(y)}</td>
                    <td>{fmtDate(y.end_date_from)}{y.end_date_to !== y.end_date_from ? `〜${fmtDate(y.end_date_to)}` : ""}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。1件だけの取引のため、相場として扱うことはできません。
          </p>
          {y && y.max && (
            <p>
              確認できた落札額（{yenFmt(y.max)}）は、発売時の希望小売価格（税別{yenFmt(P_EX)}）を{yenFmt(y.max - P_EX)}上回っていました。
              流通量が少ない銘柄は、1件ごとの価格差が大きくなりやすいため、売却を検討する場合は複数の買取業者に査定を依頼して比べることをおすすめします。
            </p>
          )}

          <h2 id="hikaku">4. ほかのグレンモーレンジィとの比較</h2>
          <p>当サイトで定価を掲載しているグレンモーレンジィを、発表された希望小売価格（税抜・税別）で並べました。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>発表</th><th>ボトル</th><th>希望小売価格（税抜）</th></tr>
              </thead>
              <tbody>
                <tr><td>2015年</td><td>トゥサイル（このページ）</td><td>11,000円</td></tr>
                <tr><td>2023年</td><td><Link href="/articles/glenmorangie-forest/" className={linkCls}>フォレスト</Link></td><td>12,400円</td></tr>
                <tr><td>2024年</td><td><Link href="/articles/glenmorangie-original-12/" className={linkCls}>オリジナル 12年</Link>（700ml）</td><td>6,250円</td></tr>
                <tr><td>2026年</td><td><Link href="/articles/glenmorangie-harrison-ford/" className={linkCls}>ハリソン・フォード リミテッドエディション</Link></td><td>13,700円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※各ページの出典（輸入元のリリース）に記載された発表時の価格です。</p>
          <p>
            定番品の相場は<Link href="/articles/glenmorangie-kaitori/" className={linkCls}>グレンモーレンジの買取価格</Link>、売却の手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。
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
            <li>MHD モエ ヘネシー ディアジオ「<a href={off.mhd_2015_0223} className={linkCls} rel="noopener" target="_blank">グレンモーレンジィ 「トゥサイル」限定新発売－2015年4月より 全国にて発売開始－</a>」（2015年2月23日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glenmorangie-forest/" className={linkCls}>グレンモーレンジィ フォレストの定価と落札額</Link></li>
              <li><Link href="/articles/glenmorangie-harrison-ford/" className={linkCls}>グレンモーレンジィ ハリソン・フォードの定価</Link></li>
              <li><Link href="/articles/glenmorangie-signet-kaitori/" className={linkCls}>グレンモーレンジ シグネットの買取価格</Link></li>
              <li><Link href="/articles/glenmorangie-kaitori/" className={linkCls}>グレンモーレンジの買取価格</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
