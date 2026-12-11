import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-04 新規「グレングラント アルボラリス 定価」受け皿（kw-expansion amademeshi・深夜02時の回・手書き＝週次再生成の対象外）。
// 定価は輸入元 CAMPARI JAPAN の PR TIMES「製品価格改定のお知らせ」（2026/9/4）の表（画像）に載っている希望小売価格のみ。
//   700ml：現行 2,500円（税抜）・2,750円（税込）→ 2026/10/1 出荷分から 2,760円（税抜）・3,036円（税込）・改定率 10.4%。
//   カスクストレングスの希望小売価格はこのリリースに記載なし＝書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。出品タイトルを目視で確認した出品だけで集計。
//    fetch-yahoo-medians.py の closedsearch・extract_items・JUNK_RE・ML_RE・IQR と n>=20 の規則（スクリプト本体は未変更）。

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
const ok = (a: Agg | undefined): a is Agg => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const med = (k: string) => (ok(Y[k]) ? yenFmt(Y[k].median as number) : null);
const range = (a: { min: number | null; max: number | null } | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const yStd = Y["std"];
const yCs = Y["cs"];
const fetchedAt = yStd?.fetched_at ?? "2026-12-04";

// 希望小売価格（700ml）＝CAMPARI JAPAN 2026/9/4 リリースの表
const OLD_EX = 2500;
const OLD_IN = 2750;
const NEW_EX = 2760;
const NEW_IN = 3036;
const pctOf = (a: Agg | undefined, p: number) => (ok(a) ? Math.round(((a.median as number) / p) * 100) : null);

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `グレングラント アルボラリスの定価｜2026年10月から希望小売価格3,036円（税込）・ヤフオク落札中央値${med("std") ?? ""}`,
  description: `グレングラント アルボラリス（700ml）の希望小売価格は、輸入元CAMPARI JAPANの発表で2026年10月1日出荷分から2,760円（税抜）・3,036円（税込）に改定されました（改定前2,750円・税込）。ヤフオクの落札中央値${med("std") ?? "（集計中）"}との差もまとめています。`,
  alternates: { canonical: "/articles/glen-grant-arboralis-teika/" },
};

const faqs = [
  {
    q: "グレングラント アルボラリスの定価はいくらですか？",
    a: `輸入元のCAMPARI JAPANが2026年9月4日に発表した「製品価格改定のお知らせ」では、グレングラント アルボラリス 700mlの希望小売価格は2026年10月1日出荷分から${yenFmt(NEW_EX)}（税抜）・${yenFmt(NEW_IN)}（税込）です。改定前は${yenFmt(OLD_EX)}（税抜）・${yenFmt(OLD_IN)}（税込）で、改定率は10.4%と記載されています。`,
  },
  {
    q: "2026年10月より前に買ったアルボラリスは、今の定価で比べるべきですか？",
    a: `購入時期によって比べる定価が異なります。2026年9月までの出荷分は改定前の${yenFmt(OLD_IN)}（税込）、2026年10月1日出荷分からは${yenFmt(NEW_IN)}（税込）が希望小売価格です。ボトルの中身やラベルが改定で変わったという記載はリリースにありません。`,
  },
  {
    q: "アルボラリスはヤフオクでいくらで落札されていますか？",
    a: ok(yStd)
      ? `当サイトの集計では、出品タイトルに「アルボラリス」「700ml」とある通常品（カスクストレングスを除く）のヤフオク落札中央値は${med("std")}（n=${yStd.filtered_n}件・取得日 ${fetchedAt}）で、改定後の希望小売価格（税込）の約${pctOf(yStd, NEW_IN)}%です。`
      : "落札データの件数が20件に満たないため、中央値は掲載していません。",
  },
  {
    q: "アルボラリス カスクストレングスの定価はいくらですか？",
    a: `2026年9月4日の価格改定のリリースに、カスクストレングスは対象製品として記載されていません。発売時の希望小売価格は、CAMPARI JAPAN の2025年8月19日のリリースで5,500円（税抜）です。ヤフオクでは出品タイトルに「カスクストレングス」とあるアルボラリスが${yCs?.filtered_n ?? 0}件・${range(yCs)}で落札されています（20件未満のため中央値なし）。`,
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
  { id: "teika", label: "1. アルボラリスの定価（希望小売価格）と2026年10月の改定" },
  { id: "souba", label: "2. ヤフオク落札中央値と定価の差" },
  { id: "cask", label: "3. カスクストレングスの落札額" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

const rows: { key: string; name: string; spec: string }[] = [
  { key: "std", name: "グレングラント アルボラリス", spec: "700ml・カスクストレングスを除く" },
  { key: "cs", name: "アルボラリス カスクストレングス", spec: "700ml・58.5%" },
];

export default function GlenGrantArboralisTeikaPage() {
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
            <li><span className="text-foreground">グレングラント アルボラリス 定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレングラント アルボラリスの定価｜2026年10月改定後の希望小売価格とヤフオク落札中央値</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>グレングラント アルボラリス（700ml）の希望小売価格は、2026年10月1日出荷分から<strong>{yenFmt(NEW_EX)}（税抜）・{yenFmt(NEW_IN)}（税込）</strong>です（輸入元 CAMPARI JAPAN 発表）。</li>
              <li>改定前は<strong>{yenFmt(OLD_EX)}（税抜）・{yenFmt(OLD_IN)}（税込）</strong>で、{yenFmt(NEW_IN - OLD_IN)}（税込）の値上げです。</li>
              {ok(yStd) && <li>ヤフオクの落札中央値は<strong>{med("std")}</strong>（n={yStd.filtered_n}件）で、改定後の希望小売価格（税込）の約{pctOf(yStd, NEW_IN)}%です。</li>}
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

          <h2 id="teika">1. アルボラリスの定価（希望小売価格）と2026年10月の改定</h2>
          <p>
            グレングラントの日本の輸入元であるCAMPARI JAPANは、2026年9月4日に PR TIMES で「製品価格改定のお知らせ」を発表しました。
            理由は「製品の調達費および国内物流費の大幅な上昇」と説明されており、対象はワイルドターキー（スタンダード・8年）、グレングラント アルボラリス、エスポロン（ブランコ・レポサド）の7製品です。
            アルボラリスの部分は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>製品</th><th>区分</th><th>税抜</th><th>税込</th></tr>
              </thead>
              <tbody>
                <tr><td rowSpan={2}>グレングラント アルボラリス 700ml</td><td>改定前（〜2026年9月出荷分）</td><td>{yenFmt(OLD_EX)}</td><td>{yenFmt(OLD_IN)}</td></tr>
                <tr><td>改定後（2026年10月1日出荷分〜）</td><td>{yenFmt(NEW_EX)}</td><td>{yenFmt(NEW_IN)}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※CAMPARI JAPAN「製品価格改定のお知らせ」（2026年9月4日・PR TIMES）の表より（{off.checked_at}確認）。リリースに記載の改定率は10.4%です。
          </p>
          <p>
            同じリリースで改定されたワイルドターキー 8年 700mlは{yenFmt(4378)}→{yenFmt(4488)}（税込・改定率2.5%）で、アルボラリスの改定率10.4%は対象のウイスキー5製品のうち最も大きい値です。
            店頭の価格は販売店が決めるため、2026年10月以降も在庫の状況によって改定前の価格で並んでいる場合があります。
          </p>

          <h2 id="souba">2. ヤフオク落札中央値と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを3つの検索語（「グレングラント アルボラリス」「Glen Grant Arboralis」「アルボラリス」）で検索し、重複を除いた{yStd?.raw_n}件の出品タイトルを確認しました。
            カスクストレングス、2本以上のセット、ほかの銘柄との組み合わせ、グラス・コースターなどの非売品、空き瓶は除いています。
            IQR（四分位範囲の1.5倍）で外れ値を除いた中央値です。<strong>件数（n）が20件未満の区分は中央値を掲載していません。</strong>
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>中央の半数／範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const a = Y[r.key];
                  if (!a) return null;
                  return (
                    <tr key={r.key}>
                      <td><strong>{r.name}</strong>（{r.spec}）</td>
                      <td>{med(r.key) ?? "データ不足（n<20）"}</td>
                      <td>n={a.filtered_n}件</td>
                      <td>{ok(a) ? `${yenFmt(a.q1 as number)}〜${yenFmt(a.q3 as number)}` : `範囲 ${range(a)}`}</td>
                      <td>{fmtDate(a.end_date_from)}〜{fmtDate(a.end_date_to)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大150件です。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。
          </p>
          <p>
            {ok(yStd) && <>通常品の中央値{med("std")}は、改定前の希望小売価格（税込{yenFmt(OLD_IN)}）の約{pctOf(yStd, OLD_IN)}%、改定後（税込{yenFmt(NEW_IN)}）の約{pctOf(yStd, NEW_IN)}%です。</>}
            中央の半数は{ok(yStd) ? `${yenFmt(yStd.q1 as number)}〜${yenFmt(yStd.q3 as number)}` : "—"}に収まっており、外れ値を除く前の{yStd?.title_filtered_n ?? 0}件のうち、改定後の希望小売価格（税込）を上回った落札は4件（3,100円〜3,586円）でした。
            集計期間の大半は改定前の2026年6月〜9月を含むため、改定後の定価が落札額に反映されるかどうかは、今後のデータで確認が必要です。
          </p>

          <h2 id="cask">3. カスクストレングスの落札額</h2>
          <p>
            出品タイトルに「カスクストレングス」とあるアルボラリス（700ml・58.5%）は{yCs?.filtered_n ?? 0}件で、落札額は{range(yCs)}でした。
            20件に満たないため中央値は出していません。通常品の中央値と比べるとおおむね2〜4倍の水準ですが、出品ごとの差が大きく、2026年11月の落札4件は3,905円〜5,498円でした。
            カスクストレングスは2026年9月の価格改定のリリースには記載がありません。発売時（2025年9月1日・日本と韓国のみの数量限定）の希望小売価格は5,500円（税抜）と、CAMPARI JAPAN の2025年8月19日のリリースに記載されています（2026年12月6日確認）。詳しくは<Link href="/articles/glen-grant-arboralis-cask-strength/" className={linkCls}>アルボラリス カスクストレングスの価格と落札額</Link>にまとめています。
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>通常品とカスクストレングスを区別する</strong>: ラベルの「CASK STRENGTH」の表記とアルコール度数（出品タイトルでは通常品は40%、カスクストレングスは58.5%の表記が中心）を確認してください。</li>
            <li><strong>まとめて依頼する</strong>: 通常品の落札額は2,000円前後の水準のため、ほかのお酒とまとめて査定を依頼すると手間を抑えられます。手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。</li>
            <li><strong>年数表記のあるボトルは別に確認する</strong>: 10年・12年・18年などの年数表記のあるグレングラントは、<Link href="/articles/glen-grant-kaitori/" className={linkCls}>グレングラントの買取相場</Link>で落札中央値をまとめています。</li>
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
            <li>CAMPARI JAPAN「<a href={off.campari_2026_09} className={linkCls} rel="noopener" target="_blank">製品価格改定のお知らせ</a>」（2026年9月4日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{yStd?.query}」。タイトルを目視で確認し、IQR外れ値除去後の中央値を算出。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glen-grant-kaitori/" className={linkCls}>グレングラントの買取相場</Link></li>
              <li><Link href="/articles/glen-grant-arboralis-cask-strength/" className={linkCls}>アルボラリス カスクストレングスの価格と落札額</Link></li>
              <li><Link href="/articles/glen-grant-21-teika/" className={linkCls}>グレングラント 21年の定価と落札額</Link></li>
              <li><Link href="/articles/glenfiddich-kaitori/" className={linkCls}>グレンフィディックの買取相場</Link></li>
              <li><Link href="/articles/old-parr-teika/" className={linkCls}>オールドパーの定価と落札相場</Link></li>
              <li><Link href="/articles/classic-laddie-teika/" className={linkCls}>ブルックラディ ザ・クラシック・ラディの定価と落札相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
