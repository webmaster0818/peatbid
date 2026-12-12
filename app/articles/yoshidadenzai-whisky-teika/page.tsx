import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-13 新規「吉田電材 ウイスキー」定価の受け皿（kw-expansion jpwhisky・深夜04時の回・手書き＝週次再生成の対象外）。
// shindo-whisky-teika・tsunuki-whisky-teika と同じブランド別定価一覧の型。
// 価格は吉田電材工業のプレスリリース（PR TIMES 147104）のみ（2026-12-13 確認）:
//   ・2026/7/30（000000004）＝シングルグレーン スターデルタ2Y 700ml・53%・希望小売価格 8,800円（税込）／8,000円（税抜）・2026/8/8 発売・北海道産デントコーン70%・ライモルト15%・モルト15%・アメリカンホワイトオーク新樽・熟成3年未満＝ジャパニーズウイスキー表示基準に該当しない
//   ・2024/12/18（000000001）＝シングルグレーン 1year 1st 250ml・55%・3,600円（税抜き）・限定4,000本・2024/12/15 発売・TWSC2024 ベスト・ジャパニーズ・クラフト・ディスティラリー
//   ・2026/5/19（000000003）＝シングルグレーン 1年 2nd 55%・希望小売価格 3,600円（税抜）・TWSC2026 銀賞（容量の記載なし＝書かない）
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。セット・ミニボトル・シングルバレル（イベント品）は除外。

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
const off = data.official as Record<string, string>;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const ok = (a: Agg | undefined): boolean => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const fetchedAt = Y["sd2y"]?.fetched_at ?? "2026-12-13";
const rawN = Y["sd2y"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "sd2y", name: "吉田電材蒸留所 シングルグレーン スターデルタ2Y", spec: "700ml・53%", n: "—", price: "8,000円（税込8,800円）", rel: "2026年8月8日", src: "pr_sd2y" },
  { key: "g1y2", name: "吉田電材蒸留所 シングルグレーン 1年 2nd", spec: "—・55%", n: "—", price: "3,600円", rel: "—", src: "pr_2nd" },
  { key: "g1y1", name: "吉田電材蒸留所 シングルグレーン 1year 1st", spec: "250ml・55%", n: "4,000本", price: "3,600円", rel: "2024年12月15日", src: "pr_1st" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "吉田電材 ウイスキーの定価｜スターデルタ2Y 8,000円（税抜）・シングルグレーン1年 3,600円とヤフオクの落札",
  description: "新潟県村上市の吉田電材蒸留所（吉田電材工業）のグレーンウイスキーの希望小売価格を、発売時のプレスリリースでまとめました。シングルグレーン スターデルタ2Yは8,000円（税抜・税込8,800円）、シングルグレーン1年熟成は3,600円（税抜）。ヤフオクの落札額も掲載しています。",
  alternates: { canonical: "/articles/yoshidadenzai-whisky-teika/" },
};

const faqs = [
  {
    q: "吉田電材 ウイスキーの定価はいくらですか？",
    a: "吉田電材工業の発表では、シングルグレーン スターデルタ2Y（700ml・53%）の希望小売価格は8,000円（税抜）、税込8,800円です。1年熟成のシングルグレーン 1year 1st（250ml・55%）と1年 2nd（55%）は、いずれも3,600円（税抜）です。",
  },
  {
    q: "どこで造られていますか？",
    a: "新潟県村上市にある吉田電材蒸留所です。運営は東京都台東区に本社を置く吉田電材工業株式会社で、グレーンウイスキーを専門に造っています。",
  },
  {
    q: "ジャパニーズウイスキーですか？",
    a: "スターデルタ2Yの発表では、国内で蒸留・熟成しているものの、熟成期間が3年未満のため日本洋酒酒造組合のジャパニーズウイスキーの表示基準には該当しないと説明されています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、スターデルタ2Yが${range(Y["sd2y"])}（${Y["sd2y"]?.filtered_n ?? 0}件）でした。20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. 吉田電材 ウイスキーの希望小売価格一覧" },
  { id: "line", label: "2. 吉田電材蒸留所と各商品の特徴" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function YoshidadenzaiWhiskyTeikaPage() {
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
            <li><span className="text-foreground">吉田電材 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">吉田電材 ウイスキーの定価｜吉田電材蒸留所のシングルグレーン3本の希望小売価格と落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>2年熟成の<strong>シングルグレーン スターデルタ2Yは8,000円（税抜）</strong>、税込8,800円です（700ml・53%・2026年8月8日発売）。</li>
              <li>1年熟成の<strong>シングルグレーン 1year 1st・1年 2ndは、いずれも3,600円（税抜）</strong>です（55%）。</li>
              <li>新潟県村上市にある、グレーンウイスキー専業のクラフト蒸留所の商品です。</li>
              <li>価格はいずれも吉田電材工業のプレスリリースの記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 吉田電材 ウイスキーの希望小売価格一覧</h2>
          <p>
            「吉田電材蒸留所」は、変圧器などの産業機器を造る吉田電材工業株式会社（本社：東京都台東区）が新潟県村上市で運営するウイスキー蒸留所です。同社が発売時に出したプレスリリースで価格を確認できた3本を、新しい順に並べました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>希望小売価格（税抜）</th><th>発売</th></tr>
              </thead>
              <tbody>
                {LINEUP.map((r) => (
                  <tr key={r.name}>
                    <td><a href={off[r.src]} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{r.spec}</td>
                    <td>{r.n}</td>
                    <td>{r.price}</td>
                    <td>{r.rel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※スターデルタ2Yはプレスリリース（2026年7月30日）の「希望小売価格 8,800円（税込）／8,000円（税抜）」、1year 1stはプレスリリース（2024年12月18日）の「【価格】3,600円（税抜き）」、1年 2ndはプレスリリース（2026年5月19日）の「希望小売価格：3,600円(税抜）」です。1年 2ndの容量・発売日は記載がないため「—」にしています。
          </p>
          <p>
            1year 1stは250mlの小瓶、スターデルタ2Yは700mlのフルボトルです。100mlあたりに直すと、1year 1stは1,440円（税抜）、スターデルタ2Yは約1,143円（税抜）になります（当サイトの計算）。
          </p>

          <h2 id="line">2. 吉田電材蒸留所と各商品の特徴</h2>
          <p>
            吉田電材蒸留所は、モルトウイスキーではなくグレーンウイスキーだけを造る蒸留所です。同社は「日本初のグレーンウイスキー専業蒸留所」（自社調べ）としていて、原料の70%に北海道産のデントコーンを使っています。2024年には東京ウイスキー＆スピリッツコンペティション（TWSC）で「ベスト・ジャパニーズ・クラフト・ディスティラリー」を受賞しました。
          </p>
          <p>
            スターデルタ2Yは、デントコーン70%・ライモルト15%・モルト15%（ライモルトとモルトは輸入）を原料に、アメリカンホワイトオークの新樽で2年間熟成させたシングルグレーンです。名前は吉田電材工業が造る変圧器の結線方式「スターデルタ結線」に由来し、キャップは同社の機械加工課と共同で設計したアルミ製です。熟成期間が3年未満のため、日本洋酒酒造組合の定めるジャパニーズウイスキーの表示基準には当たらないと発表に明記されています。
          </p>
          <p>
            1year 1stは2024年12月15日に4,000本限定で発売された、イベント販売を除く初の「プレ定番商品」です。1年 2ndは同じ配合（コーン70%・ライモルト15%・モルト15%）をヴァージンアメリカンホワイトオーク樽で1年熟成させたもので、TWSC2026で銀賞を受賞しています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「吉田電材 ウイスキー」「吉田電材蒸留所」「スターデルタ ウイスキー」「吉田電材 シングルグレーン」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本以上のセット、ミニボトル、他の銘柄との詰め合わせ、イベント向けのシングルバレルは除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>定価</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {LINEUP.filter((r) => r.key).map((r) => {
                  const a = Y[r.key as string];
                  if (!a) return null;
                  return (
                    <tr key={r.key}>
                      <td><strong>{a.label}</strong></td>
                      <td>{r.price}</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満の区分は中央値を出していません。範囲は極端な値（四分位範囲の外側）を除いた値です。
          </p>
          <p>
            スターデルタ2Yは確認できた落札がすべて4,300〜5,300円前後で、税込の希望小売価格（8,800円）の5〜6割にとどまっています。1年熟成の2本も落札は2件ずつで、1,500〜3,400円でした。いずれも20件未満のため中央値は出していません。
          </p>
          <p>
            流通量が少ないため、出品のタイミングで落札額は大きく動きます。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>吉田電材工業「<a href={off.pr_sd2y} className={linkCls} rel="noopener" target="_blank">吉田電材蒸留所、初の2年熟成を販売</a>」（PR TIMES・2026年7月30日）</li>
            <li>吉田電材工業「<a href={off.pr_1st} className={linkCls} rel="noopener" target="_blank">吉田電材蒸留所が初のプレ定番商品を発売</a>」（PR TIMES・2024年12月18日）</li>
            <li>吉田電材工業「<a href={off.pr_2nd} className={linkCls} rel="noopener" target="_blank">TWSC2026にて吉田電材蒸留所が金賞を受賞</a>」（PR TIMES・2026年5月19日）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/kameda-distillery-whisky/" className={linkCls}>新潟亀田蒸溜所のウイスキー</Link></li>
              <li><Link href="/articles/nikka-the-grain-teika/" className={linkCls}>ニッカ ザ・グレーンの定価</Link></li>
              <li><Link href="/articles/tsunuki-whisky-teika/" className={linkCls}>津貫 ウイスキーの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
