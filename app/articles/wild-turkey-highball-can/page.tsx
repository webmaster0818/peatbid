import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-06 新規「ワイルドターキー ハイボール缶」受け皿（kw-expansion whisky315・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は CAMPARI JAPAN の PR TIMES リリース（2025/9/10）の「製品概要」のみ：
//   ワイルドターキー バーボンハイボール 8% 350ml・希望小売価格（税抜）238円・2025/9/24 リニューアル発売・原産国 日本・品目 ウイスキー（発泡性）。
//   同リリースに「本年3月お買い求めやすい価格に改定」とあるが、改定前の価格は書かれていない＝書かない。
//   CAMPARI 2026/9/4「製品価格改定のお知らせ」（2026/10/1 出荷分〜）の表（画像）はボトル7品のみで、ハイボール缶は載っていない（12/4 に目視）。
//   既存 wild-turkey-kaitori は「朝に確認」の対象のため触らない（このページからのリンクのみ）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・20缶以上のまとめ売り）のみ。15件＝n<20 のため中央値は出さない。

type Row = { cans: number; price: number; per_can: number; end_date: string; title: string };

const C = data.cases as unknown as { label: string; query: string; fetched_at: string; rows: Row[] };
const off = data.official;
const rows = C.rows;
const yenFmt = (v: number) => `${Math.round(v).toLocaleString("ja-JP")}円`;
const fetchedAt = C.fetched_at ?? "2026-12-06";
const perCans = rows.map((r) => r.per_can);
const lo = perCans.length ? Math.min(...perCans) : null;
const hi = perCans.length ? Math.max(...perCans) : null;
const n48 = rows.filter((r) => r.cans === 48).length;
const ends = rows.map((r) => r.end_date).sort();

const P_EX = 238; // 希望小売価格（税抜）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "ワイルドターキー ハイボール缶の定価｜希望小売価格238円（税抜）・ヤフオクのケース落札は1缶あたり約150〜200円",
  description: "ワイルドターキー バーボンハイボール 8% 350mlは、CAMPARI JAPANの発表で希望小売価格238円（税抜）です。2025年9月にリニューアル。ヤフオクでケース単位で落札された額を1缶あたりに直して比べています。",
  alternates: { canonical: "/articles/wild-turkey-highball-can/" },
};

const faqs = [
  {
    q: "ワイルドターキー ハイボール缶の定価はいくらですか？",
    a: `CAMPARI JAPANが2025年9月10日に発表したリリースでは、「ワイルドターキー バーボンハイボール 8% 350ml」の希望小売価格は${P_EX}円（税抜）です。2025年9月24日からリニューアル品が発売されています。`,
  },
  {
    q: "2026年10月の価格改定でハイボール缶も値上げされましたか？",
    a: "CAMPARI JAPANが2026年9月4日に発表した価格改定（2026年10月1日出荷分から）の表に載っているのはボトル製品で、ハイボール缶は含まれていません。",
  },
  {
    q: "中身は本物のバーボンですか？",
    a: "製品概要では、品目は「ウイスキー（発泡性）」、原産国は「日本（ケンタッキーストレートバーボンを日本で加工）」と記載されています。",
  },
  {
    q: "ハイボール缶は売れますか？",
    a: `ヤフオクでは20缶以上のまとめ売りが落札されており、当サイトの集計（取得日 ${fetchedAt}）では1缶あたり${lo !== null ? yenFmt(lo) : "—"}〜${hi !== null ? yenFmt(hi) : "—"}でした。買取店の多くはボトルのウイスキーを主な対象としているため、缶の買取可否は各店にご確認ください。`,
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
  { id: "teika", label: "1. ハイボール缶の定価（希望小売価格）" },
  { id: "renewal", label: "2. 2025年9月のリニューアルと2026年10月の価格改定" },
  { id: "souba", label: "3. ヤフオクのケース落札額（1缶あたり）" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function WildTurkeyHighballCanPage() {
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
            <li><span className="text-foreground">ワイルドターキー ハイボール缶</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ワイルドターキー ハイボール缶の定価｜希望小売価格とヤフオクのケース落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>ワイルドターキー バーボンハイボール 8% 350mlの希望小売価格は<strong>{P_EX}円（税抜）</strong>です（2025年9月10日 CAMPARI JAPAN発表）。</li>
              <li>2025年9月24日にリニューアル発売。2026年10月1日出荷分からの価格改定の表には含まれていません。</li>
              <li>ヤフオクで20缶以上のまとめ売りとして落札された{rows.length}件を1缶あたりに直すと、<strong>{lo !== null ? yenFmt(lo) : "—"}〜{hi !== null ? yenFmt(hi) : "—"}</strong>でした。</li>
              <li>掲載している落札額は<strong>落札された市場価格</strong>です。買取店での扱いは店ごとに異なります。</li>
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

          <h2 id="teika">1. ハイボール缶の定価（希望小売価格）</h2>
          <p>
            ワイルドターキーを扱うCAMPARI JAPANは、2025年9月10日に PR TIMES でハイボール缶のリニューアルを発表しました。製品概要の記載は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>製品概要の記載</th></tr>
              </thead>
              <tbody>
                <tr><td>品名</td><td>ワイルドターキー バーボンハイボール 8% 350ml</td></tr>
                <tr><td>容量・度数</td><td>350ml・8%</td></tr>
                <tr><td>希望小売価格</td><td><strong>{P_EX}円（税抜）</strong></td></tr>
                <tr><td>品目</td><td>ウイスキー（発泡性）</td></tr>
                <tr><td>原産国</td><td>日本（ケンタッキーストレートバーボンを日本で加工）</td></tr>
                <tr><td>リニューアル発売日</td><td>2025年9月24日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※CAMPARI JAPAN「プレミアムバーボンが手軽に飲めるRTD『ワイルドターキー バーボンハイボール 8% 350ml』がリニューアル」（2025年9月10日・PR TIMES）より（{off.checked_at}確認）。
          </p>

          <h2 id="renewal">2. 2025年9月のリニューアルと2026年10月の価格改定</h2>
          <p>
            同じリリースには、ブランドを試してもらう目的で「本年3月お買い求めやすい価格に改定」したと書かれています。2025年3月に価格を見直したうえで、9月に中身とパッケージを新しくした流れです。改定前の価格はリリースに記載がないため、当サイトでは掲載していません。
            リニューアル後のパッケージは白を基調に、ブランドの象徴である七面鳥のアイコンを大きく配置したデザインです。
          </p>
          <p>
            その後、CAMPARI JAPANは2026年9月4日に「製品価格改定のお知らせ」を発表し、2026年10月1日出荷分からワイルドターキーのスタンダードと8年（700ml・1000ml）などを値上げしました。
            当サイトでこの表を確認したところ、対象はボトル製品で、ハイボール缶は載っていませんでした。そのため、2025年9月の発表の{P_EX}円（税抜）が、確認できる最新の希望小売価格です。
            ボトルの相場は<Link href="/articles/wild-turkey-kaitori/" className={linkCls}>ワイルドターキーの買取相場</Link>をご覧ください。
          </p>

          <h2 id="souba">3. ヤフオクのケース落札額（1缶あたり）</h2>
          <p>
            ヤフオクの落札済みオークションを2つの検索語（「ワイルドターキー ハイボール」「ワイルドターキー 缶」）で検索し、ハイボール缶を20缶以上まとめて出品した{rows.length}件を抜き出しました（うち48缶＝2ケースが{n48}件）。
            ボトルの「缶箱付き」、グラス、他社の缶との詰め合わせ、3缶・12缶などの少数の出品は除いています。落札額を缶数で割り、1缶あたりの額を当サイトで計算しました。
            <strong>件数が20件に満たないため、中央値は掲載せず一覧で示します。</strong>
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>終了日</th><th>缶数</th><th>落札額</th><th>1缶あたり</th></tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={`${r.end_date}-${i}`}>
                    <td>{r.end_date.replace(/-/g, "/")}</td>
                    <td>{r.cans}缶</td>
                    <td>{yenFmt(r.price)}</td>
                    <td>{yenFmt(r.per_can)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}（終了日 {ends[0]?.replace(/-/g, "/")}〜{ends[ends.length - 1]?.replace(/-/g, "/")}）。検索1回あたり最大150件です。落札額は送料の扱いが出品ごとに異なり、リニューアル前後のどちらの缶かはタイトルから判別できません。
          </p>
          <p>
            1缶あたりの落札額は{lo !== null ? yenFmt(lo) : "—"}〜{hi !== null ? yenFmt(hi) : "—"}で、すべて希望小売価格（税抜{P_EX}円）を下回っていました。
            48缶（2ケース）の出品に限ると、落札額は{yenFmt(Math.min(...rows.filter((r) => r.cans === 48).map((r) => r.price)))}〜{yenFmt(Math.max(...rows.filter((r) => r.cans === 48).map((r) => r.price)))}で、定価を上回る取引は見られませんでした。
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>缶数と状態を伝える</strong>: ケース単位の出品が中心です。缶数、外箱（段ボール）の有無、へこみの有無を正確に伝えてください。</li>
            <li><strong>買取の対象か確認する</strong>: ウイスキー買取店の多くはボトル製品を主な対象としています。缶の扱いは店ごとに確認してください。</li>
            <li><strong>ボトルと一緒に売る場合</strong>: ボトルのワイルドターキー（8年・12年・レアブリードなど）は個別の相場があります。手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>をご覧ください。</li>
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
            <li>CAMPARI JAPAN「<a href={off.campari_2025_09} className={linkCls} rel="noopener" target="_blank">プレミアムバーボンが手軽に飲めるRTD「ワイルドターキー バーボンハイボール 8% 350ml」がリニューアル</a>」（2025年9月10日・PR TIMES・{off.checked_at}確認）</li>
            <li>CAMPARI JAPAN「<a href={off.campari_2026_09} className={linkCls} rel="noopener" target="_blank">製品価格改定のお知らせ</a>」（2026年9月4日・PR TIMES。改定対象の表は画像のため目視で確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{C.query}」。タイトルを目視で確認し、缶数が読み取れる20缶以上の出品だけを集計。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/wild-turkey-kaitori/" className={linkCls}>ワイルドターキーの買取相場</Link></li>
              <li><Link href="/articles/nikka-frontier-teika/" className={linkCls}>ニッカ フロンティアの定価と落札相場</Link></li>
              <li><Link href="/articles/glen-grant-arboralis-teika/" className={linkCls}>グレングラント アルボラリスの定価と落札相場</Link></li>
              <li><Link href="/articles/wild-turkey-masters-keep/" className={linkCls}>ワイルドターキー マスターズキープの定価</Link></li>
              <li><Link href="/articles/legendary-scot-highball-teika/" className={linkCls}>レジェンダリースコット ハイボールの値段</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
