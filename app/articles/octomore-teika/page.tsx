import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-06 新規「オクトモア 定価」受け皿（kw-expansion peaty・20時の回・手書き＝週次再生成の対象外）。
// 価格はレミー コアントロー ジャパンの PR TIMES リリース（2026/9/7）の「商品概要」のみ：
//   オクトモア 17シリーズ（2026/9/14 出荷開始・数量限定）＝17.1 スコティッシュ・バーレイ 21,000円／17.2 ヨーロピアン・カスク 23,000円／17.3 アイラ・バーレイ 27,800円（いずれも希望小売価格・税抜・700ml・5年）。
//   税込額はリリースに無い＝書かない。過去のエディション（14.x・15.x など）の希望小売価格は確認していない＝書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。17.x は各20件未満＝中央値は出さず明細と範囲だけ。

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
type Row = { price: number; end_date: string; title: string };

const Y = data.yahoo as unknown as Record<string, Agg>;
const RW = data.rows as unknown as { query: string; fetched_at: string; rows: Row[] };
const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const fetchedAt = RW.fetched_at ?? "2026-12-06";

const EDITIONS = [
  { key: "17.1", name: "オクトモア 17.1 スコティッシュ・バーレイ", barley: "スコットランド本土産コンチェルト種", cask: "全期間ファーストフィルのバーボン樽", ppm: "81.0", abv: "59.7%", price: 21000 },
  { key: "17.2", name: "オクトモア 17.2 ヨーロピアン・カスク", barley: "スコットランド本土産コンチェルト種（17.1と同じロット）", cask: "セカンドフィルのフレンチオーク樽で4年→ファーストフィルのポート樽で仕上げ", ppm: "81.0", abv: "59.5%", price: 23000 },
  { key: "17.3", name: "オクトモア 17.3 アイラ・バーレイ", barley: "アイラ島オクトモア農場産コンチェルト種（単一農場・単一ヴィンテージ）", cask: "バーボン樽・リベラ・デル・ドゥエロ樽・ソーテルヌ樽・アイスワイン樽・シラー樽", ppm: "132.1", abv: "60.9%", price: 27800 },
];
const SET_TOTAL = EDITIONS.reduce((s, e) => s + e.price, 0);
const ed = (t: string) => {
  const hits = EDITIONS.filter((e) => new RegExp(`${e.key.replace(".", "\\.")}(?!\\d)`).test(t));
  return hits.length === 1 ? hits[0].key : hits.length > 1 ? "3本セット" : "—";
};
const rows = [...RW.rows].sort((a, b) => (a.end_date < b.end_date ? -1 : 1));
const rng = (k: string) => {
  const a = Y[k];
  return a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
};

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "オクトモアの定価｜17シリーズ（17.1〜17.3）の希望小売価格21,000〜27,800円とヤフオクの落札額",
  description: "オクトモアの最新エディション17シリーズは2026年9月14日に数量限定で発売され、希望小売価格（税抜）は17.1が21,000円、17.2が23,000円、17.3が27,800円です。ヤフオクの落札額と比べています。",
  alternates: { canonical: "/articles/octomore-teika/" },
};

const faqs = [
  {
    q: "オクトモアの定価はいくらですか？",
    a: "レミー コアントロー ジャパンが2026年9月7日に発表した最新の17シリーズでは、希望小売価格（税抜）は17.1 スコティッシュ・バーレイが21,000円、17.2 ヨーロピアン・カスクが23,000円、17.3 アイラ・バーレイが27,800円です。いずれも700mlです。",
  },
  {
    q: "17.1・17.2・17.3は何が違いますか？",
    a: "17.1と17.2は同じロットのスコットランド本土産大麦（フェノール値81.0ppm）で、樽が違います（17.1はバーボン樽のみ、17.2はポート樽で仕上げ）。17.3はアイラ島の単一農場で育てた大麦を使い、フェノール値は132.1ppmです。",
  },
  {
    q: "過去のエディションの定価は？",
    a: "このページでは、輸入元のリリースで確認できた17シリーズの希望小売価格だけを掲載しています。ヤフオクには14.3や15.1など過去のエディションも出品されていますが、当時の価格は確認していないため載せていません。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（取得日 ${fetchedAt}）では、単品の落札額は17.1が${rng("17.1")}、17.2が${rng("17.2")}、17.3が${rng("17.3")}でした。いずれも20件に満たないため中央値は出していません。`,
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
  { id: "teika", label: "1. オクトモア 17シリーズの定価（希望小売価格）" },
  { id: "chigai", label: "2. 17.1・17.2・17.3の違い" },
  { id: "souba", label: "3. ヤフオクの落札額（エディション別）" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function OctomoreTeikaPage() {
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
            <li><span className="text-foreground">オクトモアの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">オクトモアの定価｜17シリーズ（17.1・17.2・17.3）の希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>最新の17シリーズの希望小売価格（税抜）は<strong>17.1が21,000円・17.2が23,000円・17.3が27,800円</strong>です（2026年9月7日 レミー コアントロー ジャパン発表）。</li>
              <li>2026年9月14日から<strong>数量限定</strong>で出荷が始まりました。3種とも700ml・熟成5年です。</li>
              <li>ヤフオクの単品の落札額は17.1が<strong>{rng("17.1")}</strong>、17.2が<strong>{rng("17.2")}</strong>、17.3が<strong>{rng("17.3")}</strong>でした（各20件未満のため範囲のみ）。</li>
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

          <h2 id="teika">1. オクトモア 17シリーズの定価（希望小売価格）</h2>
          <p>
            オクトモアは、アイラ島のブルックラディ蒸留所が造るスーパーヘビリーピーテッドのシングルモルトです。毎年エディションが入れ替わる数量限定のシリーズで、日本ではレミー コアントロー ジャパンが取り扱っています。
            同社は2026年9月7日、最新の「オクトモア 17シリーズ」3種を9月14日から数量限定で発売すると PR TIMES で発表しました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>エディション</th><th>度数</th><th>フェノール値</th><th>希望小売価格（税抜）</th></tr>
              </thead>
              <tbody>
                {EDITIONS.map((e) => (
                  <tr key={e.key}><td><strong>{e.name}</strong></td><td>{e.abv}</td><td>{e.ppm} ppm</td><td>{yenFmt(e.price)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※レミー コアントロー ジャパン「スーパーヘビリーピーテッドのシングルモルト『オクトモア』最新エディション『オクトモア 17シリーズ』を数量限定で発売」（2026年9月7日・PR TIMES）より（{off.checked_at}確認）。容量はいずれも700ml、熟成期間は5年。税込価格はリリースに記載がありません。
          </p>
          <p>
            3本の希望小売価格の合計は{yenFmt(SET_TOTAL)}（税抜）です。全エディションとも構想・蒸留・熟成・ボトリングをアイラ島で行い、ノン・チルフィルター、着色料無添加で、度数の調整にはアイラ島のオクトモア湧水を使っていると説明されています。
          </p>

          <h2 id="chigai">2. 17.1・17.2・17.3の違い</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>エディション</th><th>大麦</th><th>熟成樽</th></tr>
              </thead>
              <tbody>
                {EDITIONS.map((e) => (
                  <tr key={e.key}><td>{e.key}</td><td>{e.barley}</td><td>{e.cask}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            17.1は17シリーズの基準になる1本で、ファーストフィルのバーボン樽だけで熟成しています。17.2は17.1と同じ大麦・同じフェノール値のまま樽だけを変え、オクトモアで初めてポート樽で仕上げたエディションです。
            17.3は蒸留所から約3.2kmのオクトモア農場の単一の畑で育てた大麦を使い、フェノール値が132.1ppmと最も高くなっています。希望小売価格も3種の中で17.3が最も高く設定されています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額（エディション別）</h2>
          <p>
            ヤフオクの落札済みオークションを「オクトモア 17」「octomore 17」で検索し、重複を除いた{Y["17.1"]?.raw_n ?? "—"}件の出品タイトルを目視で確認しました。17シリーズ以外のエディション（14.3・15.1・09.1）と空き箱だけの出品は除き、残りを下の表にすべて載せています。
            <strong>各エディションとも20件に満たないため、中央値は掲載せず範囲と明細を示します。</strong>
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>エディション</th><th>件数</th><th>落札額の範囲</th><th>希望小売価格（税抜）</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {EDITIONS.map((e) => {
                  const a = Y[e.key];
                  return (
                    <tr key={e.key}>
                      <td>{e.key}</td>
                      <td>n={a?.filtered_n ?? 0}件</td>
                      <td>{rng(e.key)}</td>
                      <td>{yenFmt(e.price)}</td>
                      <td>{a ? `${fmtDate(a.end_date_from)}〜${fmtDate(a.end_date_to)}` : "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-sm font-semibold mt-4">落札の明細（17シリーズ・{rows.length}件）</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>終了日</th><th>区分</th><th>落札額</th><th>出品タイトル（抜粋）</th></tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}><td className="whitespace-nowrap">{fmtDate(r.end_date)}</td><td>{ed(r.title)}</td><td className="whitespace-nowrap">{yenFmt(r.price)}</td><td className="text-xs">{r.title.slice(0, 60)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。落札額は税・送料の扱いが出品ごとに異なります。
          </p>
          <p>
            17.1と17.2の落札額は、税抜の希望小売価格（21,000円・23,000円）を下回る水準でした。17.3は最も高い落札で{Y["17.3"]?.max ? yenFmt(Y["17.3"].max as number) : "—"}と、税抜の希望小売価格27,800円には届いていません。
            3本セットの出品も1件あり、3本分の希望小売価格（税抜{yenFmt(SET_TOTAL)}）を下回る額で落札されています。発売から3か月ほどで件数が少ないため、今後の落札で範囲が変わる可能性があります。
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>エディション番号を伝える</strong>: オクトモアは毎年番号（17.1・17.2・17.3など）が変わり、番号ごとに価格が違います。ラベルの番号と度数を伝えてください。</li>
            <li><strong>箱（筒）の有無</strong>: 出品タイトルには「箱付」「筒箱付」の記載が多く見られます。付属品はまとめて査定に出してください。</li>
            <li><strong>同じ蒸留所の他のボトル</strong>: ブルックラディ蒸留所のザ・クラシック・ラディは<Link href="/articles/classic-laddie-teika/" className={linkCls}>クラシック・ラディの定価と落札相場</Link>にまとめています。</li>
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
            <li>レミー コアントロー ジャパン「<a href={off.remy_2026_09} className={linkCls} rel="noopener" target="_blank">スーパーヘビリーピーテッドのシングルモルト「オクトモア」最新エディション「オクトモア 17シリーズ」を数量限定で発売</a>」（2026年9月7日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{RW.query}」。タイトルを目視で確認し、エディション別の範囲は単品のIQR外れ値除去後の値。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/classic-laddie-teika/" className={linkCls}>ザ・クラシック・ラディの定価と落札相場</Link></li>
              <li><Link href="/articles/ardbeg-smokiverse/" className={linkCls}>アードベッグ スモーキバースの定価と落札額</Link></li>
              <li><Link href="/articles/port-charlotte-10-teika/" className={linkCls}>ポートシャーロット 10年の定価と落札中央値</Link></li>
              <li><Link href="/articles/glenmorangie-harrison-ford/" className={linkCls}>グレンモーレンジィ ハリソン・フォードの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
