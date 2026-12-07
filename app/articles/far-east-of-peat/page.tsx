import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-08 新規「ファーイーストオブピート」受け皿（kw-expansion whisky777・深夜02時の回・手書き＝週次再生成の対象外）。
// 製品情報は若鶴酒造 三郎丸蒸留所 公式 Product Lineup（/saburomaru/far-east-of-peat/）と各バッチの個別ページ（12/8 curl）のみ：
//   FIRST 50%・700ml・700本・15,000円（税込16,500円）・完売／SECOND 5,000本・5,900円（6,490円）・完売／THIRD 600本・15,000円（16,500円）／
//   FOURTH 5,000本・6,350円（6,985円）／5TH 7,000本・6,600円（7,260円）／6TH 7,200本・8,000円（8,800円）・完売／7TH 7,200本・8,000円（8,800円）。いずれも50%・700ml。
//   ⚠️ 6TH と 7TH の個別ページは商品概要・説明文が同じ記載（2020年製造の三郎丸ヘビリーピーテッド＋ピーテッドスコッチモルト）＝そのまま転記し、同じ記載である旨を注記。
//   各バッチの発売年は公式ページに記載なし＝書かない。1st/2nd＝長濱、3rd/4th＝江井ヶ嶋の原酒（公式の説明文）。
// ⚠️ 落札額は data.json（ヤフオク落札の実測値・タイトル目視）のみ。バッチ別は n<20 のため範囲のみ。全バッチ合算は参考値。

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
const all = Y["all"];
const fetchedAt = all?.fetched_at ?? "2026-12-08";

type Batch = { key: string; name: string; url: string; bottles: number; ex: number; inc: number; soldOut: boolean; malt: string };
const BATCHES: Batch[] = [
  { key: "1st", name: "FIRST BATCH", url: off.b1, bottles: 700, ex: 15000, inc: 16500, soldOut: true, malt: "三郎丸（2017年蒸留・ヘビリーピーテッド）＋長濱（アイラクオーターカスク熟成・ライトリーピーテッド）" },
  { key: "2nd", name: "SECOND BATCH", url: off.b2, bottles: 5000, ex: 5900, inc: 6490, soldOut: true, malt: "1stと同じ2蒸留所の原酒＋スコッチモルト" },
  { key: "3rd", name: "THIRD BATCH", url: off.b3, bottles: 600, ex: 15000, inc: 16500, soldOut: false, malt: "三郎丸（2018年蒸留・ヘビリーピーテッド）＋江井ヶ嶋（バーボンカスク熟成・ライトリーピーテッド）" },
  { key: "4th", name: "FOURTH BATCH", url: off.b4, bottles: 5000, ex: 6350, inc: 6985, soldOut: false, malt: "3rdと同じ2蒸留所の原酒＋スコッチモルト" },
  { key: "5th", name: "5TH BATCH", url: off.b5, bottles: 7000, ex: 6600, inc: 7260, soldOut: false, malt: "三郎丸（ZEMON・2019年製造・ヘビリーピーテッド）＋スコッチモルト" },
  { key: "6th", name: "6TH BATCH", url: off.b6, bottles: 7200, ex: 8000, inc: 8800, soldOut: true, malt: "三郎丸（ZEMON・2020年製造・ヘビリーピーテッド）＋ピーテッドスコッチモルト" },
  { key: "7th", name: "7TH BATCH", url: off.b7, bottles: 7200, ex: 8000, inc: 8800, soldOut: false, malt: "三郎丸（ZEMON・2020年製造・ヘビリーピーテッド）＋ピーテッドスコッチモルト" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "ファーイーストオブピートの定価｜1st〜7th BATCHの希望小売価格・本数とヤフオク落札額",
  description: "三郎丸蒸留所のブレンデッドモルト「FAR EAST OF PEAT（ファーイーストオブピート）」の希望小売価格と販売本数を、公式サイトの各バッチのページから1st〜7thまで一覧にしました。7TH BATCHは8,000円（税込8,800円）・7,200本。ヤフオクの落札額も掲載しています。",
  alternates: { canonical: "/articles/far-east-of-peat/" },
};

const faqs = [
  {
    q: "ファーイーストオブピートの定価はいくらですか？",
    a: "三郎丸蒸留所の公式サイトでは、最新の7TH BATCH（700ml・50%）が希望小売価格8,000円（税込8,800円）・販売本数7,200本と掲載されています。バッチごとの価格は本文の表のとおりで、5,900円から15,000円（いずれも税抜）まで幅があります。",
  },
  {
    q: "どのバッチが高いですか？",
    a: "公式の希望小売価格が最も高いのは FIRST BATCH と THIRD BATCH の15,000円（税込16,500円）で、販売本数はそれぞれ700本・600本と少ない設定です。ほかのバッチは5,000〜7,200本です。",
  },
  {
    q: "どのような原酒が使われていますか？",
    a: "三郎丸蒸留所のヘビリーピーテッドモルトが中心で、1st・2ndは長濱蒸溜所、3rd・4thは江井ヶ嶋酒造のライトリーピーテッドモルトを組み合わせています。2nd・4th以降はスコッチモルトも使われています。モルト原酒だけを使ったブレンデッドモルトです。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: all
      ? `当サイトが ${fetchedAt} に集計した単品の落札額は、全バッチ合算で中央値${ok(all) ? yenFmt(all.median as number) : "—"}（${all.filtered_n}件・範囲${range(all)}）です。バッチ別はいずれも20件未満のため、範囲だけを掲載しています。`
      : "落札データを集計中です。",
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
  { id: "teika", label: "1. バッチ別の希望小売価格と販売本数" },
  { id: "genshu", label: "2. バッチごとの原酒の違い" },
  { id: "souba", label: "3. ヤフオクの落札額（バッチ別）" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function FarEastOfPeatPage() {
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
            <li><span className="text-foreground">ファーイーストオブピート</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ファーイーストオブピートの定価｜1st〜7th BATCHの希望小売価格・販売本数とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>最新の<strong>7TH BATCH は 8,000円（税込8,800円）</strong>・700ml・50%・7,200本です（三郎丸蒸留所 公式）。</li>
              <li>希望小売価格はバッチにより<strong>5,900円〜15,000円（税抜）</strong>。15,000円の1st・3rdは700本・600本の少量です。</li>
              {all && ok(all) && <li>ヤフオクの単品は全バッチ合算で中央値<strong>{yenFmt(all.median as number)}</strong>（{all.filtered_n}件・参考値）です。</li>}
              <li>落札額は個人間の取引価格です。買取業者の査定額は、ここから販売経費を差し引いた水準になるのが一般的です。</li>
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

          <h2 id="teika">1. バッチ別の希望小売価格と販売本数</h2>
          <p>
            FAR EAST OF PEAT は、富山県砺波市の三郎丸蒸留所（若鶴酒造）が出しているブレンデッドモルトのシリーズです。
            公式サイトでは「日本のクラフト蒸留所同士によるコラボレーション商品」と紹介され、バッチごとに個別のページがあります。
            各ページの「商品概要」を1つの表にまとめました（いずれも700ml・アルコール分50%）。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>バッチ</th><th>希望小売価格（税抜）</th><th>税込</th><th>販売本数</th><th>公式の表示</th></tr>
              </thead>
              <tbody>
                {BATCHES.map((b) => (
                  <tr key={b.key}>
                    <td><a href={b.url} className={linkCls} rel="noopener" target="_blank">{b.name}</a></td>
                    <td>{yenFmt(b.ex)}</td>
                    <td>{yenFmt(b.inc)}</td>
                    <td>{b.bottles.toLocaleString("ja-JP")}本</td>
                    <td>{b.soldOut ? "完売" : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※三郎丸蒸留所 公式サイトの各バッチのページより（{off.checked_at}確認）。「完売」は公式ページに「すでに完売しております」と表示されているバッチです。各バッチの発売年は公式ページに記載がないため掲載していません。6TH・7TH BATCH のページは、商品概要と説明文が同じ内容で掲載されています。
          </p>
          <p>
            販売本数が600〜700本の1st・3rdは15,000円、5,000本以上のバッチは5,900〜8,000円と、本数の少ないバッチほど価格が高く設定されています。
            5,000本以上のバッチどうしでは、2ndの5,900円から6th・7thの8,000円まで、価格が段階的に上がっています。
          </p>

          <h2 id="genshu">2. バッチごとの原酒の違い</h2>
          <p>公式ページの説明文に書かれた原酒の組み合わせです。どのバッチもモルト原酒だけを使っています。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>バッチ</th><th>原酒（公式の説明文より）</th></tr>
              </thead>
              <tbody>
                {BATCHES.map((b) => (
                  <tr key={b.key}><td>{b.name}</td><td>{b.malt}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            1st・3rdは2つの日本のクラフト蒸留所の原酒だけで構成され、2nd・4thはそこにスコッチモルトを加えた「多層的な味わい」を目指したと説明されています。
            5th以降は、鋳造製ポットスチル「ZEMON」で蒸留した三郎丸のヘビリーピーテッドモルトが主役です。
            三郎丸蒸留所のシングルモルトでは、<Link href="/articles/saburomaru-gyokuto/" className={linkCls}>三郎丸 玉兎（ぎょくと）</Link>の定価と落札額も掲載しています。
            3rd・4thの原酒を出した江井ヶ嶋酒造のシングルモルトは<Link href="/articles/akashi-whisky/" className={linkCls}>あかし</Link>のページをご覧ください。
          </p>

          <h2 id="souba">3. ヤフオクの落札額（バッチ別）</h2>
          <p>
            ヤフオクの落札済みオークションを「ファーイーストオブピート」「far east of peat」「ファー イースト オブ ピート」で検索し、重複を除いた{all?.raw_n}件のタイトルを1件ずつ確認しました。
            タイトルにバッチの表記（FIRST・セカンド・4th など）がある700mlの単品をバッチ別に数え、他銘柄とのセット・まとめ売りは除外しています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>バッチ</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>希望小売価格（税込）</th></tr>
              </thead>
              <tbody>
                {BATCHES.map((b) => {
                  const a = Y[b.key] as Agg | undefined;
                  const n = a ? a.filtered_n : 0;
                  const med = a && ok(a) ? yenFmt(a.median as number) : null;
                  return (
                    <tr key={b.key}>
                      <td>{b.name}</td>
                      <td>{med ?? (n > 0 ? "データ不足（n<20）" : "落札なし")}</td>
                      <td>{`n=${n}件`}</td>
                      <td>{n > 0 ? range(a) : "—"}</td>
                      <td>{yenFmt(b.inc)}</td>
                    </tr>
                  );
                })}
                {all && (
                  <tr>
                    <td><strong>全バッチ合算（参考値）</strong></td>
                    <td>{ok(all) ? yenFmt(all.median as number) : "データ不足（n<20）"}</td>
                    <td>n={all.filtered_n}件</td>
                    <td>{range(all)}</td>
                    <td>—</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}（落札の終了日 {fmtDate(all?.end_date_from ?? null)}〜{fmtDate(all?.end_date_to ?? null)}）。外れ値はIQR（四分位範囲の1.5倍）で除いています。全バッチ合算はバッチの表記がない出品を含み、価格帯の違うバッチが混ざるため参考値です。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>
          <p>
            5TH・6TH・7TH BATCH は、集計したすべての落札が税込の希望小売価格を下回っていました。
            これに対し、公式で完売と表示されている SECOND BATCH は10件中6件が税込価格（6,490円）を上回っており、同じ5,000本以上のバッチでも完売の有無で差が出ています。
            一方、700本の FIRST BATCH は落札が1件だけで、相場を判断できる件数がありません。600本の THIRD BATCH は今回の集計期間に単品の落札が見つかりませんでした。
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
            <li>三郎丸蒸留所（若鶴酒造）「<a href={off.lineup} className={linkCls} rel="noopener" target="_blank">Product Lineup：FAR EAST OF PEAT</a>」および各バッチのページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{all?.query}」。タイトルを目視で確認し、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/saburomaru-gyokuto/" className={linkCls}>三郎丸 玉兎（ぎょくと）の定価と落札額</Link></li>
              <li><Link href="/articles/akashi-whisky/" className={linkCls}>シングルモルトあかしの定価と落札額</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
