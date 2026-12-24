import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-06 新規「ニッカ フロンティア 定価」受け皿（kw-expansion whisky315・深夜02時の回・手書き＝週次再生成の対象外）。
// 定価はアサヒビールの PR TIMES リリース（2024/7/5）の「商品概要」のみ：500ml・48%・参考小売価格 2,000円（税別）・2,200円（税込）・2024/10/1 発売。
//   2025/7/28 リリース＝発売約1カ月で年末目標5万箱を突破・2024年末までに8万8千箱。2026/6/11 リリース＝缶ハイボール 350ml 238円（税別）・7/14 数量限定。
//   その後の価格改定は PR TIMES のアサヒビールのリリースで見つからず（12/6）＝「改定なし」とは断定しない。nikka.com は取得していない（403 の前例）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。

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
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const y = Y["500"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-06";

const P_EX = 2000; // 参考小売価格（税別）
const P_IN = 2200; // 参考小売価格（税込）
const pct = ok(y) ? Math.round(((y.median as number) / P_IN) * 100) : null;

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `ニッカ フロンティアの定価｜参考小売価格2,200円（税込）・ヤフオク落札中央値${med ?? ""}との差`,
  description: `ニッカ フロンティアは2024年10月1日発売のブレンデッドウイスキーで、アサヒビールの発表では500ml・48%・参考小売価格2,000円（税別）・2,200円（税込）です。ヤフオクの落札中央値（${med ?? "集計中"}）と比べています。`,
  alternates: { canonical: "/articles/nikka-frontier-teika/" },
};

const faqs = [
  {
    q: "ニッカ フロンティアの定価はいくらですか？",
    a: `アサヒビールが2024年7月5日に発表したリリースでは、ニッカ フロンティア（500ml・アルコール分48%）の参考小売価格は${yenFmt(P_EX)}（税別）、${yenFmt(P_IN)}（税込）です。`,
  },
  {
    q: "ニッカ フロンティアはいつ発売されましたか？",
    a: "2024年10月1日に全国で発売されました。2020年発売の「ニッカ セッション」以来、ウイスキーの通年商品としては4年ぶりの新ブランドとリリースに記載されています。",
  },
  {
    q: "ニッカ フロンティアはどんなウイスキーですか？",
    a: "余市蒸溜所のヘビーピートモルト原酒をキーモルトにしたブレンデッドウイスキーです。モルトウイスキーの比率を51%以上にし、冷却ろ過を行わない「ノンチルフィルタード」で造られているとリリースで説明されています。",
  },
  {
    q: "ニッカ フロンティアはヤフオクでいくらで落札されていますか？",
    a: ok(y)
      ? `当サイトの集計では、500mlの単品の落札中央値は${med}（n=${y.filtered_n}件・取得日 ${fetchedAt}）で、参考小売価格（税込${yenFmt(P_IN)}）の約${pct}%です。`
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
  { id: "teika", label: "1. ニッカ フロンティアの定価（参考小売価格）" },
  { id: "hanbai", label: "2. 発売後の動き（販売数量・缶ハイボール）" },
  { id: "souba", label: "3. ヤフオク落札中央値と定価の差" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function NikkaFrontierTeikaPage() {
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
            <li><span className="text-foreground">ニッカ フロンティア 定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ニッカ フロンティアの定価｜参考小売価格とヤフオク落札中央値の差</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>ニッカ フロンティアの参考小売価格は<strong>500ml {yenFmt(P_EX)}（税別）・{yenFmt(P_IN)}（税込）</strong>です（2024年7月5日 アサヒビール発表）。</li>
              <li>発売日は<strong>2024年10月1日</strong>、アルコール分は48%です。</li>
              {ok(y) && <li>ヤフオクの500ml単品の落札中央値は<strong>{med}</strong>（n={y.filtered_n}件）で、参考小売価格（税込）の約{pct}%です。</li>}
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

          <h2 id="teika">1. ニッカ フロンティアの定価（参考小売価格）</h2>
          <p>
            アサヒビールは2024年7月5日、ニッカウヰスキーが製造する新ブランド「ニッカ フロンティア」を同年10月1日から発売すると発表しました。
            ニッカウヰスキー創業90周年を機に、創業者・竹鶴政孝のフロンティアスピリットを受け継ぐ思いを込めて開発したと説明されています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>内容</th></tr>
              </thead>
              <tbody>
                <tr><td>容量</td><td>500ml</td></tr>
                <tr><td>アルコール分</td><td>48%</td></tr>
                <tr><td>参考小売価格</td><td>{yenFmt(P_EX)}（税別）・{yenFmt(P_IN)}（税込）</td></tr>
                <tr><td>発売日・地域</td><td>2024年10月1日・全国</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※アサヒビールのリリース（2024年7月5日・PR TIMES）の「商品概要」より（{off.checked_at}確認）。発売後の価格改定は、PR TIMES 上のアサヒビールのリリースでは確認できませんでした。店頭価格は販売店ごとに異なります。
          </p>
          <p>
            中身は、余市蒸溜所のヘビーピートモルト原酒をキーモルトにしたブレンデッドウイスキーです。モルトウイスキーの比率を51%以上とし、常温でろ過する「ノンチルフィルタード」で仕上げています。
            ボトル正面には企業ロゴと同じ書体の「Ｎ」を大きく配し、裏面には竹鶴政孝の生家が造り酒屋だったことに由来するしめ縄の刻印があります。
          </p>

          <h2 id="hanbai">2. 発売後の動き（販売数量・缶ハイボール）</h2>
          <ul>
            <li><strong>販売数量</strong>: 2025年7月28日のアサヒビールのリリースでは、発売約1カ月で2024年末までの販売目標だった5万箱を突破し、2024年末までに8万8千箱を販売したと記載されています。</li>
            <li><strong>缶ハイボール</strong>: 2026年6月11日のリリースで、原酒をベースにした缶ハイボール「ニッカ フロンティア ハイボール」（350ml・7%・希望小売価格238円（税別）・262円（税込））を2026年7月14日から数量限定で発売すると発表されました。</li>
          </ul>
          <p>
            ボトルのニッカ フロンティアは通年商品として全国で販売されており、数量限定品ではありません（数量限定は缶ハイボールのみ）。
          </p>

          <h2 id="souba">3. ヤフオク落札中央値と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを3つの検索語（「ニッカ フロンティア」「ニッカフロンティア」「NIKKA FRONTIER」）で検索し、重複を除いた{y?.raw_n}件の出品タイトルを確認しました。
            メジャーカップ・グラス・コースターなどの販促品、缶ハイボール、2本以上のセット、ほかの銘柄との組み合わせは除き、500mlの単品だけを集計しています。IQR（四分位範囲の1.5倍）で外れ値を除いた中央値です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>中央の半数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>ニッカ フロンティア</strong>（500ml・48%）</td>
                    <td>{med ?? "データ不足（n<20）"}</td>
                    <td>n={y.filtered_n}件</td>
                    <td>{ok(y) ? `${yenFmt(y.q1 as number)}〜${yenFmt(y.q3 as number)}` : "—"}</td>
                    <td>{range(y)}</td>
                    <td>{fmtDate(y.end_date_from)}〜{fmtDate(y.end_date_to)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大150件です。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。
          </p>
          {ok(y) && (
            <p>
              落札中央値{med}は、参考小売価格（税込{yenFmt(P_IN)}）の約{pct}%で、{yenFmt(P_IN - (y.median as number))}下回っています。
              中央の半数は{yenFmt(y.q1 as number)}〜{yenFmt(y.q3 as number)}と幅が狭く、出品ごとの差は小さい結果でした。
              販促品のメジャーカップやグラスも多く出品されていますが、本体とは別に扱われています。
            </p>
          )}

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>まとめて依頼する</strong>: 落札額が千円台の水準のため、1本だけでは送料や手数料の比率が大きくなります。ほかのお酒とまとめて査定を依頼すると手間を抑えられます。</li>
            <li><strong>販促品は別に伝える</strong>: メジャーカップやグラスなどのノベルティは、ウイスキー本体とは別の品目として扱われます。</li>
            <li><strong>手順を確認する</strong>: 申込みから入金までの流れは<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。</li>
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
            <li>アサヒビール「<a href={off.asahi_2024_07} className={linkCls} rel="noopener" target="_blank">4年ぶりのウイスキー新ブランド『ニッカ フロンティア』10月1日発売</a>」（2024年7月5日・PR TIMES・{off.checked_at}確認）</li>
            <li>アサヒビール「<a href={off.asahi_2025_07} className={linkCls} rel="noopener" target="_blank">『ニッカ フロンティア』飲食店と協業した新プロモーション</a>」（2025年7月28日・PR TIMES・{off.checked_at}確認）</li>
            <li>アサヒビール「<a href={off.asahi_2026_06_can} className={linkCls} rel="noopener" target="_blank">缶ハイボール『ニッカ フロンティア ハイボール』</a>」（2026年6月11日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の中央値を算出。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/yoichi-nv-kaitori/" className={linkCls}>余市（ノンエイジ）の買取価格</Link></li>
              <li><Link href="/articles/yoichi-non-peated/" className={linkCls}>余市 ノンピーテッドの定価と落札額</Link></li>
              <li><Link href="/articles/taketsuru-17-teika/" className={linkCls}>竹鶴17年の定価と落札相場</Link></li>
              <li><Link href="/articles/miyagikyo-10-teika/" className={linkCls}>宮城峡10年の定価と落札相場</Link></li>
              <li><Link href="/articles/akashi-whisky/" className={linkCls}>あかし ウイスキーの価格と落札額</Link></li>
              <li><Link href="/articles/sogaini-whisky-teika/" className={linkCls}>SOGAINI（ソガイニ）の定価と落札額</Link></li>
              <li><Link href="/articles/miyagikyo-peated/" className={linkCls}>宮城峡 ピーテッドの定価と落札額</Link></li>
              <li><Link href="/articles/wild-turkey-highball-can/" className={linkCls}>ワイルドターキー ハイボール缶の定価</Link></li>
              <li><Link href="/articles/the-nikka-limited-2025/" className={linkCls}>ザ・ニッカ リミテッドの定価と落札額</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
