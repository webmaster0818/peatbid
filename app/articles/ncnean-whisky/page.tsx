import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-06 新規「ノックニーアン」受け皿（kw-expansion whisky777・20時の回・手書き＝週次再生成の対象外）。
// 価格は正規輸入代理店 株式会社サイズ（サイズ酒販）の PR TIMES リリース（2024/5/9）のみ：
//   2024/5/23 販売開始。オーガニック シングルモルト 700ml 46% 9,980円（税込）／AON シングルカスク STR 17-115 700ml 59% 295本 16,940円／
//   クワイエット レベルズ ゴードン 700ml 48% 13,970円／ボタニカル スピリット 500ml 40% 6,490円（いずれも希望小売価格・税込）。
//   その後の価格改定・他のボトル（エイミー・ハントレス等）の価格はリリースに無い＝書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。5件＝中央値は出さず明細だけ。

type Row = { price: number; end_date: string; title: string };

const Y = data.yahoo as unknown as { query: string; fetched_at: string; rows: Row[] };
const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const fetchedAt = Y.fetched_at ?? "2026-12-06";
const rows = [...Y.rows].sort((a, b) => (a.end_date < b.end_date ? -1 : 1));
const lo = rows.length ? Math.min(...rows.map((r) => r.price)) : null;
const hi = rows.length ? Math.max(...rows.map((r) => r.price)) : null;
const kind = (t: string) =>
  /クワイエット|QUIET/i.test(t) ? "クワイエット レベルズ" : /ハントレス|HUNTRESS/i.test(t) ? "ハントレス" : /シングルモルト/.test(t) ? "オーガニック シングルモルト" : "—";

const LINEUP = [
  { name: "オーガニック シングルモルト（ORGANIC SINGLE MALT）", spec: "700ml・46%", note: "スタンダード。日本では化粧箱なしで販売", price: 9980 },
  { name: "AON シングルカスク STR 17-115", spec: "700ml・59%", note: "日本限定のシングルカスク・295本", price: 16940 },
  { name: "クワイエット レベルズ ゴードン（QUIET REBELS GORDON）", spec: "700ml・48%", note: "2023年秋冬の季節限定", price: 13970 },
  { name: "ボタニカル スピリット（BOTANICAL SPIRIT）", spec: "500ml・40%", note: "ジンタイプのスピリッツ（ウイスキーではない）", price: 6490 },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "ノックニーアン（NC'NEAN）の定価｜オーガニック シングルモルト9,980円（税込）とヤフオクの落札額",
  description: "スコットランド西ハイランドのノックニーアン蒸留所のウイスキーは、2024年5月にサイズ酒販が正規輸入を始めました。オーガニック シングルモルトの希望小売価格は700ml・46%で9,980円（税込）。ヤフオクの落札額と比べています。",
  alternates: { canonical: "/articles/ncnean-whisky/" },
};

const faqs = [
  {
    q: "ノックニーアンの定価はいくらですか？",
    a: "正規輸入代理店の株式会社サイズ（サイズ酒販）が2024年5月9日に発表したリリースでは、スタンダードの「オーガニック シングルモルト」（700ml・46%）の希望小売価格は9,980円（税込）です。",
  },
  {
    q: "日本ではいつから買えますか？",
    a: "サイズ酒販が正規輸入代理店として2024年5月23日から販売を始めました。発表時のラインナップはウイスキー3種とスピリッツ1種です。",
  },
  {
    q: "どんな蒸留所ですか？",
    a: "スコットランド西ハイランドのモーヴァン半島にある蒸留所で、2017年に蒸留を始めました。原料はスコットランド産のオーガニック大麦100%で、英国で初めてネットゼロ認証を受けたウイスキー蒸留所と紹介されています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（取得日 ${fetchedAt}）では、ノックニーアンの落札は${rows.length}件で、落札額は${lo !== null && hi !== null ? `${yenFmt(lo)}〜${yenFmt(hi)}` : "—"}でした。件数が少ないため中央値は出していません。`,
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
  { id: "teika", label: "1. ノックニーアンの定価（2024年の日本上陸時）" },
  { id: "about", label: "2. ノックニーアン蒸留所とは" },
  { id: "souba", label: "3. ヤフオクの落札額" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function NcneanWhiskyPage() {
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
            <li><span className="text-foreground">ノックニーアン</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ノックニーアン（NC&apos;NEAN）の定価｜オーガニック シングルモルトの希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>スタンダードの<strong>オーガニック シングルモルト（700ml・46%）の希望小売価格は9,980円（税込）</strong>です（2024年5月9日 サイズ酒販発表）。</li>
              <li>日本では2024年5月23日に、サイズ酒販が正規輸入代理店として販売を始めました。</li>
              <li>ヤフオクの落札は{rows.length}件で、落札額は<strong>{lo !== null && hi !== null ? `${yenFmt(lo)}〜${yenFmt(hi)}` : "—"}</strong>でした（件数が少ないため明細のみ）。</li>
              <li>掲載している落札額は<strong>落札された市場価格</strong>です。業者の買取額はここから手数料等を引いた水準になります。</li>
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

          <h2 id="teika">1. ノックニーアンの定価（2024年の日本上陸時）</h2>
          <p>
            千葉県松戸市の株式会社サイズ（サイズ酒販）は2024年5月9日、スコットランドのノックニーアン（NC&apos;NEAN）蒸留所のウイスキーとスピリッツを正規輸入代理店として5月23日から販売すると PR TIMES で発表しました。発表時のラインナップと希望小売価格は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>特徴（発表内容）</th><th>希望小売価格（税込）</th></tr>
              </thead>
              <tbody>
                {LINEUP.map((l) => (
                  <tr key={l.name}><td><strong>{l.name}</strong></td><td>{l.spec}</td><td>{l.note}</td><td>{yenFmt(l.price)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※株式会社サイズ「スコットランド西ハイランド、NC’NEAN(ノックニーアン)蒸留所のウイスキー&amp;スピリッツが日本正式上陸」（2024年5月9日・PR TIMES）より（{off.checked_at}確認）。ウイスキー3種はいずれもノンチルフィルタード・ノンカラーです。
          </p>
          <p>
            価格は2024年5月の発表時のものです。その後の価格改定や、2024年5月以降に入荷したボトル（季節限定のクワイエット レベルズの別エディションなど）の価格は、このリリースでは確認できません。
          </p>

          <h2 id="about">2. ノックニーアン蒸留所とは</h2>
          <p>
            ノックニーアン蒸留所は、スコットランド西ハイランドのモーヴァン半島西岸、マル島と海峡をはさんだ海沿いにあります。アナベル・トーマスが古い農場の建物を改修して設立し、2017年に蒸留を始めました。初めてボトルを出したのは2020年です。
            名前はゲール語で「精霊や妖精の女王」を意味すると紹介されています。
          </p>
          <p>
            リリースでは、原料にスコットランド産のオーガニック大麦を100%使い、再生可能エネルギーで蒸留していること、英国で初めてネットゼロ認証を受けたウイスキー蒸留所であること、B Corp認証を取得していることが説明されています。
            ボトルは100%リサイクルガラスで、スタンダードのオーガニック シングルモルトは日本では化粧箱なしで販売されます（限定品は化粧箱付き）。
          </p>

          <h2 id="souba">3. ヤフオクの落札額</h2>
          <p>
            ヤフオクの落札済みオークションを「ノックニーアン」「ncnean」で検索し、重複を除いた{rows.length}件をすべて下の表に載せています。
            <strong>件数が少ないため、中央値は掲載せず明細だけを示します。</strong>
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>終了日</th><th>ボトル</th><th>落札額</th><th>出品タイトル（抜粋）</th></tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}><td className="whitespace-nowrap">{fmtDate(r.end_date)}</td><td>{kind(r.title)}</td><td className="whitespace-nowrap">{yenFmt(r.price)}</td><td className="text-xs">{r.title.slice(0, 60)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。
          </p>
          <p>
            スタンダードのオーガニック シングルモルトは1件で8,140円と、希望小売価格（税込9,980円）を下回っていました。
            ほかの4件は、2024年5月のリリースに載っていないボトル（クワイエット レベルズ エイミー、ハントレスの2種）で、希望小売価格はこのページでは確認できていないため比較していません。
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>ボトル名を伝える</strong>: ノックニーアンはスタンダードのほかに季節限定や日本限定のボトルがあり、それぞれ度数（46%・48%・59%など）が違います。ラベルの名前と度数を伝えてください。</li>
            <li><strong>化粧箱</strong>: スタンダードは日本では化粧箱なしで販売されているため、箱がないことで評価が下がるとは限りません。限定品は箱付きで販売されているので、箱がある場合は一緒に出してください。</li>
            <li><strong>他の銘柄の相場</strong>: 主なウイスキーの相場は<Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link>にまとめています。</li>
          </ul>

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
            <li>株式会社サイズ「<a href={off.scythe_2024_05} className={linkCls} rel="noopener" target="_blank">スコットランド西ハイランド、NC’NEAN(ノックニーアン)蒸留所のウイスキー&amp;スピリッツが日本正式上陸</a>」（2024年5月9日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{Y.query}」。タイトルを目視で確認し、該当する全件を掲載。n&lt;20のため中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glenmorangie-harrison-ford/" className={linkCls}>グレンモーレンジィ ハリソン・フォードの定価</Link></li>
              <li><Link href="/articles/classic-laddie-teika/" className={linkCls}>ザ・クラシック・ラディの定価と落札相場</Link></li>
              <li><Link href="/articles/kavalan-triple-sherry-cask/" className={linkCls}>カバラン トリプルシェリーカスクの定価</Link></li>
              <li><Link href="/articles/isle-of-raasay/" className={linkCls}>アイル・オブ・ラッセイの定価と落札額</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
