import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-04 新規「クラシックラディ 定価」受け皿（kw-expansion amademeshi・深夜02時の回・手書き＝週次再生成の対象外）。
// 定価はレミー コアントロー ジャパンの PR TIMES リリース（2026/2/12）の「商品概要」のみ：
//   ブルックラディ ザ・クラシック・ラディ 10年／200ml 2,640円・700ml 7,370円（税込）／50%／200ml は 2026/2/17 ローソン先行・700ml は 2026/3/2 発売。
//   リニューアル前（年数表記なし）の希望小売価格は、このリリースに記載なし＝書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。出品タイトルを目視で確認した出品だけで集計。
//    タイトルに「10年」がある出品と、年数のない出品を分けた（年数のない出品にもリニューアル後の10年が含まれうる＝区別できない旨を本文に明記）。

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
const y10 = Y["10-700"];
const yNas = Y["nas-700"];
const fetchedAt = y10?.fetched_at ?? "2026-12-04";

const P700 = 7370; // 700ml（税込）
const P200 = 2640; // 200ml（税込）
const pct = (a: Agg | undefined, p: number) => (ok(a) ? Math.round(((a.median as number) / p) * 100) : null);

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `クラシックラディの定価｜10年 700mlは7,370円（税込）・ヤフオク落札中央値${med("10-700") ?? ""}との差`,
  description: `ブルックラディ ザ・クラシック・ラディは2026年に「10年」へリニューアルされ、輸入元レミー コアントロー ジャパンの発表で価格は700ml 7,370円・200ml 2,640円（いずれも税込）です。ヤフオクの落札中央値（10年 700mlは${med("10-700") ?? "集計中"}）と比べています。`,
  alternates: { canonical: "/articles/classic-laddie-teika/" },
};

const faqs = [
  {
    q: "クラシックラディの定価はいくらですか？",
    a: `輸入元のレミー コアントロー ジャパンが2026年2月12日に発表したリリースでは、「ブルックラディ ザ・クラシック・ラディ 10年」の価格は700mlが${yenFmt(P700)}、200mlが${yenFmt(P200)}（いずれも税込）です。`,
  },
  {
    q: "年数表記のないクラシックラディと10年は違う商品ですか？",
    a: "同じリリースで、フラッグシップの「ブルックラディ ザ・クラシック・ラディ」を「ザ・クラシック・ラディ 10年」へリニューアルすると発表されています。アイラ島で10年間熟成させた原酒を使い、50%で冷却濾過を行わずに瓶詰めすると記載されています。リニューアル前の年数表記のないボトルの希望小売価格は、このリリースには記載がないため掲載していません。",
  },
  {
    q: "クラシックラディ10年はいつ発売されましたか？",
    a: "200mlは2026年2月17日から全国のローソン店舗（ローソンストア100を除く・お酒の取扱店のみ）で先行発売、700mlは2026年3月2日発売とリリースに記載されています。",
  },
  {
    q: "クラシックラディはヤフオクでいくらで落札されていますか？",
    a: ok(y10)
      ? `当サイトの集計では、出品タイトルに「10年」とある700mlの落札中央値は${med("10-700")}（n=${y10.filtered_n}件・取得日 ${fetchedAt}）で、700mlの価格（税込${yenFmt(P700)}）の約${pct(y10, P700)}%です。`
      : "落札データの件数が20件に満たないため、中央値は掲載していません。",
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
  { id: "teika", label: "1. クラシックラディの定価（2026年の10年へのリニューアル）" },
  { id: "souba", label: "2. ヤフオク落札中央値と定価の差" },
  { id: "kubun", label: "3. 「10年」表記のない出品の扱い" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

const rows: { key: string; name: string; spec: string }[] = [
  { key: "10-700", name: "ザ・クラシック・ラディ 10年", spec: "700ml・タイトルに「10年」" },
  { key: "nas-700", name: "ザ・クラシック・ラディ", spec: "700ml・タイトルに年数なし" },
];

export default function ClassicLaddieTeikaPage() {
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
            <li><span className="text-foreground">クラシックラディ 定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">クラシックラディの定価｜ブルックラディ ザ・クラシック・ラディ 10年の価格とヤフオク落札中央値の差</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>2026年にリニューアルされた「ザ・クラシック・ラディ 10年」の価格は、<strong>700ml {yenFmt(P700)}・200ml {yenFmt(P200)}（いずれも税込）</strong>です（輸入元 レミー コアントロー ジャパン発表）。</li>
              <li>700mlの発売日は<strong>2026年3月2日</strong>、200mlは2026年2月17日からローソンで先行発売されました。</li>
              {ok(y10) && <li>ヤフオクの落札中央値は、タイトルに「10年」とある700mlで<strong>{med("10-700")}</strong>（n={y10.filtered_n}件）、700mlの価格の約{pct(y10, P700)}%です。</li>}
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

          <h2 id="teika">1. クラシックラディの定価（2026年の10年へのリニューアル）</h2>
          <p>
            ブルックラディの日本の輸入元であるレミー コアントロー ジャパンは、2026年2月12日に PR TIMES で、蒸留所のフラッグシップ「ブルックラディ ザ・クラシック・ラディ」を「ザ・クラシック・ラディ 10年」へリニューアルすると発表しました。
            2001年の蒸留所再開から積み上げた原酒により、熟成年数「10年」の表示が可能になったと説明されています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>価格（税込）</th><th>発売日</th></tr>
              </thead>
              <tbody>
                <tr><td>700ml</td><td>{yenFmt(P700)}</td><td>2026年3月2日</td></tr>
                <tr><td>200ml</td><td>{yenFmt(P200)}</td><td>2026年2月17日（全国のローソン店舗で先行発売・ローソンストア100を除く）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※レミー コアントロー ジャパンのリリース（2026年2月12日・PR TIMES）の「商品概要」より（{off.checked_at}確認）。アルコール度数は50%、熟成期間は10年と記載されています。
          </p>
          <p>
            リリースでは、100%スコットランド産の大麦を使ったアイラ島産のノンピート・シングルモルトで、蒸留から瓶詰めまでを蒸留所で行い、冷却濾過をしていないと説明されています。
            700mlを容量あたりで比べると、200ml（{yenFmt(P200)}）を3.5本分にした{yenFmt(Math.round(P200 * 3.5))}より700ml（{yenFmt(P700)}）の方が{yenFmt(Math.round(P200 * 3.5) - P700)}安い設定です（当サイト計算）。
          </p>

          <h2 id="souba">2. ヤフオク落札中央値と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを4つの検索語（「クラシックラディ」「クラシック ラディ」「ブルックラディ クラシック」「Classic Laddie」）で検索し、重複を除いた{y10?.raw_n}件の出品タイトルを確認しました。
            シェリーカスクエディション、ギフトセット、2本以上のセット、ほかの銘柄との組み合わせ、「旧ボトル」と書かれた出品、空き瓶、チョコレートなどの関連商品は除いています。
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
            {ok(y10) && <>タイトルに「10年」とある700mlの中央値{med("10-700")}は、700mlの価格（税込{yenFmt(P700)}）の約{pct(y10, P700)}%です。</>}
            {ok(yNas) && <>年数のない出品の中央値は{med("10-700") ? `${med("nas-700")}で、「10年」の出品より${yenFmt((yNas.median as number) - (y10?.median as number))}高い結果でした` : med("nas-700")}。</>}
            今回の集計では、700mlのどちらの区分も中央値が価格を下回っています。
          </p>

          <h2 id="kubun">3. 「10年」表記のない出品の扱い</h2>
          <p>
            リニューアル前のザ・クラシック・ラディは年数表記のないボトルで、リニューアル後は「10年」の表記が入ります。
            ただし、ヤフオクの出品タイトルには年数を書いていないものも多く、年数のない出品にはリニューアル後の10年も含まれている可能性があります。
            このため当サイトでは、タイトルの表記どおりに2つの区分に分けて集計し、旧ボトルと新ボトルの価格差としては扱っていません。
          </p>
          <p>
            200mlの出品は5件と少なく、旧ボトルと10年が混在していたため集計していません。シェリーカスクエディションなど限定品も別の商品として除いています。
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>ラベルの年数表記を確認する</strong>: 「10年」の表記の有無を査定の申込みにそのまま書いてください。限定品（シェリーカスクエディション等）は通常品と別に扱われます。</li>
            <li><strong>容量を確認する</strong>: 700mlと200mlでは価格が大きく異なります。</li>
            <li><strong>まとめて依頼する</strong>: 落札額が数千円の水準のため、ほかのお酒とまとめて査定を依頼すると手間を抑えられます。手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。</li>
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
            <li>レミー コアントロー ジャパン「<a href={off.remy_2026_02} className={linkCls} rel="noopener" target="_blank">ブルックラディ ザ・クラシック・ラディ 10年 リニューアル発売</a>」（2026年2月12日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y10?.query}」。タイトルを目視で確認し、IQR外れ値除去後の中央値を算出。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/bowmore-blackbowmore-kaitori/" className={linkCls}>ブラックボウモアの買取相場</Link></li>
              <li><Link href="/articles/talisker-nv-kaitori/" className={linkCls}>タリスカーの買取価格</Link></li>
              <li><Link href="/articles/glen-grant-arboralis-teika/" className={linkCls}>グレングラント アルボラリスの定価と落札相場</Link></li>
              <li><Link href="/articles/glenfiddich-16-aston-martin/" className={linkCls}>グレンフィディック16年 アストンマーティンの価格と落札額</Link></li>
              <li><Link href="/articles/ardbeg-smokiverse/" className={linkCls}>アードベッグ スモーキバースの定価と落札相場</Link></li>
              <li><Link href="/articles/laddie-highball-teika/" className={linkCls}>ザ・ラディ・ハイボールの価格</Link></li>
              <li><Link href="/articles/octomore-teika/" className={linkCls}>オクトモア（17シリーズ）の定価と落札額</Link></li>
              <li><Link href="/articles/ncnean-whisky/" className={linkCls}>ノックニーアンの定価と落札額</Link></li>
              <li><Link href="/articles/longrow-teika/" className={linkCls}>ロングロウの定価と落札相場</Link></li>
              <li><Link href="/articles/port-charlotte-10-teika/" className={linkCls}>ポートシャーロット 10年の定価と落札中央値</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
