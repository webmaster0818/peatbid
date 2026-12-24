import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-07 新規「余市 アロマティックイースト」受け皿（kw-expansion whisky315・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格はアサヒビールの PR TIMES リリース（2022/8/30）の「商品概要」のみ：
//   NIKKA DISCOVERY シリーズ第2弾『シングルモルト余市 アロマティックイースト』＝700ml・48%／『シングルモルト宮城峡 アロマティックイースト』＝700ml・47%。
//   参考小売価格 20,000円（税抜）/22,000円（税込）・2022/9/27 発売・各商品 国内10,000本・海外10,000本・飲食店中心の業務用展開・海外は欧州中心。
//   リリース中の「7月26日から北海道内で先行発売」の注記は余市10年（2022/11 全国発売）に付いたもの＝アロマティックイーストには使わない。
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
const yy = Y["yoichi"];
const ym = Y["miyagikyo"];
const medY = ok(yy) ? yenFmt(yy.median as number) : null;
const medM = ok(ym) ? yenFmt(ym.median as number) : null;
const fetchedAt = yy?.fetched_at ?? "2026-12-07";

const P_EX = 20000; // 参考小売価格（税抜）
const P_IN = 22000; // 参考小売価格（税込）
const pctY = ok(yy) ? Math.round(((yy.median as number) / P_IN) * 100) : null;

const rows: { key: string; name: string; abv: string }[] = [
  { key: "yoichi", name: "シングルモルト余市 アロマティックイースト", abv: "48%" },
  { key: "miyagikyo", name: "シングルモルト宮城峡 アロマティックイースト", abv: "47%" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `余市 アロマティックイーストの定価｜参考小売価格22,000円（税込）・ヤフオク落札中央値${medY ?? ""}`,
  description: `シングルモルト余市 アロマティックイーストは、NIKKA DISCOVERYシリーズ第2弾として2022年9月27日に発売された限定品で、700ml・48%・参考小売価格20,000円（税抜）・22,000円（税込）です。ヤフオクの落札中央値（${medY ?? "集計中"}）と宮城峡版の相場もまとめています。`,
  alternates: { canonical: "/articles/yoichi-aromatic-yeast/" },
};

const faqs = [
  {
    q: "余市 アロマティックイーストの定価はいくらですか？",
    a: `アサヒビールが2022年8月30日に発表したリリースでは、シングルモルト余市 アロマティックイースト（700ml・48%）の参考小売価格は${yenFmt(P_EX)}（税抜）、${yenFmt(P_IN)}（税込）です。同時発売の宮城峡 アロマティックイースト（47%）も同じ価格です。`,
  },
  {
    q: "何本販売されましたか？",
    a: "リリースの販売数量は、余市・宮城峡の各商品で国内10,000本・海外10,000本です。国内は飲食店を中心とした業務用での展開、海外は欧州を中心に販売すると記載されています。",
  },
  {
    q: "「アロマティックイースト」とはどういう意味ですか？",
    a: "発酵工程で使う酵母の違いによって生まれる香りに着目した商品という意味です。リリースでは、余市はりんごやバナナのフルーティーさに吟醸香を思わせる洋梨のような香りが重なり、宮城峡は熟したアプリコットのような香りが重なると説明されています。",
  },
  {
    q: "余市 アロマティックイーストはヤフオクでいくらで落札されていますか？",
    a: ok(yy)
      ? `当サイトの集計では、余市 アロマティックイーストの700ml単品の落札中央値は${medY}（n=${yy.filtered_n}件・取得日 ${fetchedAt}）で、税込の参考小売価格（${yenFmt(P_IN)}）の約${pctY}%です。`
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
  { id: "teika", label: "1. アロマティックイーストの定価（参考小売価格）" },
  { id: "discovery", label: "2. NIKKA DISCOVERYシリーズ第2弾とは" },
  { id: "souba", label: "3. ヤフオク落札中央値と定価の差" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function YoichiAromaticYeastPage() {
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
            <li><span className="text-foreground">余市 アロマティックイースト</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">余市 アロマティックイーストの定価｜NIKKA DISCOVERY第2弾の参考小売価格とヤフオク落札中央値</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>シングルモルト余市 アロマティックイーストの参考小売価格は<strong>700ml {yenFmt(P_EX)}（税抜）・{yenFmt(P_IN)}（税込）</strong>です（2022年8月30日 アサヒビール発表）。</li>
              <li>NIKKA DISCOVERYシリーズ第2弾の限定品で、<strong>2022年9月27日</strong>に発売されました。国内の販売数量は10,000本です。</li>
              {ok(yy) && <li>ヤフオクの余市 アロマティックイースト（700ml単品）の落札中央値は<strong>{medY}</strong>（n={yy.filtered_n}件）で、税込の参考小売価格の約{pctY}%です。</li>}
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

          <h2 id="teika">1. アロマティックイーストの定価（参考小売価格）</h2>
          <p>
            アサヒビールは2022年8月30日に PR TIMES で、ニッカウヰスキーが製造する『シングルモルト余市 アロマティックイースト』『シングルモルト宮城峡 アロマティックイースト』の2商品を、9月27日から全国で数量限定発売すると発表しました。
            リリースの商品概要では、2商品の参考小売価格は同じです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>参考小売価格（税抜／税込）</th><th>販売数量</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>シングルモルト余市 アロマティックイースト</strong></td><td>700ml・48%</td><td>{yenFmt(P_EX)}／{yenFmt(P_IN)}</td><td>国内10,000本・海外10,000本</td></tr>
                <tr><td>シングルモルト宮城峡 アロマティックイースト</td><td>700ml・47%</td><td>{yenFmt(P_EX)}／{yenFmt(P_IN)}</td><td>国内10,000本・海外10,000本</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※アサヒビールのリリース（2022年8月30日・PR TIMES）の「商品概要」より（{off.checked_at}確認）。参考小売価格は酒販店の小売価格設定を拘束するものではないと記載されています。
          </p>
          <p>
            国内は飲食店を中心とした業務用での展開とされ、海外では欧州を中心に販売すると記載されています。2021年の第1弾（余市 ノンピーテッド・宮城峡 ピーテッド）と同じく、参考小売価格は{yenFmt(P_EX)}（税抜）です。
          </p>

          <h2 id="discovery">2. NIKKA DISCOVERYシリーズ第2弾とは</h2>
          <p>
            NIKKA DISCOVERYシリーズは、ウイスキーの多様性や奥深さを「発見する」シリーズとして2021年から展開されている限定品です。第1弾は原材料の違い（ピートの有無）に、2022年の第2弾は発酵工程で使う酵母の違いによって生まれる香りに着目しました。
          </p>
          <p>
            リリースでは、余市 アロマティックイーストは石炭直火蒸溜による力強い味わいを生かしつつ、りんごやバナナのフルーティーさに吟醸香を思わせる洋梨のような香りがほのかに重なると説明されています。
            ラベルは香りをイメージした色のグラデーションで、余市と宮城峡でそれぞれ異なる色が使われています。
          </p>

          <h2 id="souba">3. ヤフオク落札中央値と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「アロマティックイースト」「余市 アロマティック」で検索し、重複を除いた{yy?.raw_n}件の出品タイトルを確認しました。
            余市と宮城峡を分け、2本セットや他商品とのセットを除いた700mlの単品だけを集計しています。IQR（四分位範囲の1.5倍）で外れ値を除いた中央値です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>中央の半数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const a = Y[r.key];
                  if (!a) return null;
                  return (
                    <tr key={r.key}>
                      <td><strong>{r.name}</strong>（700ml・{r.abv}）</td>
                      <td>{ok(a) ? yenFmt(a.median as number) : "データ不足（n<20）"}</td>
                      <td>n={a.filtered_n}件</td>
                      <td>{ok(a) ? `${yenFmt(a.q1 as number)}〜${yenFmt(a.q3 as number)}` : "—"}</td>
                      <td>{range(a)}</td>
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
          {ok(yy) && (
            <p>
              余市 アロマティックイーストの落札中央値{medY}は、税込の参考小売価格（{yenFmt(P_IN)}）より{yenFmt(P_IN - (yy.median as number))}低い水準です。
              {medM && <>宮城峡 アロマティックイーストの中央値は{medM}で、余市とほぼ同じ水準でした。</>}
              集計した落札の最高額（{yy.max ? yenFmt(yy.max) : "—"}）も税込の参考小売価格には届いていません。
            </p>
          )}

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>余市か宮城峡かを確認する</strong>: 同じ名前の商品が2つあります。ラベルの「余市」「宮城峡」のロゴと度数（余市48%・宮城峡47%）を伝えてください。</li>
            <li><strong>ほかの限定品と区別する</strong>: 余市の年数表記のない限定品には、ノンピーテッドやアロマティックイーストなどがあり、通常の余市（ノンエイジ）とは別の価格で取引されています。通常品の相場は<Link href="/articles/yoichi-nv-kaitori/" className={linkCls}>余市の買取価格</Link>をご覧ください。</li>
            <li><strong>売り方を確認する</strong>: 手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。</li>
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
            <li>アサヒビール「<a href={off.asahi_2022_0830} className={linkCls} rel="noopener" target="_blank">「シングルモルト余市／シングルモルト宮城峡 アロマティックイースト」9月27日 数量限定発売</a>」（2022年8月30日・PR TIMES・{off.checked_at}確認）</li>
            <li>アサヒビール「<a href={off.asahi_2021_peated} className={linkCls} rel="noopener" target="_blank">NIKKA DISCOVERYシリーズ第1弾（余市 ノンピーテッド／宮城峡 ピーテッド）</a>」（PR TIMES・第1弾の参考小売価格の比較に使用）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{yy?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の中央値を算出。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/yoichi-non-peated/" className={linkCls}>余市 ノンピーテッドの定価と落札額</Link></li>
              <li><Link href="/articles/miyagikyo-peated/" className={linkCls}>宮城峡 ピーテッドの定価と落札額</Link></li>
              <li><Link href="/articles/yoichi-nv-kaitori/" className={linkCls}>余市の買取価格</Link></li>
              <li><Link href="/articles/yoichi-10-kaitori/" className={linkCls}>余市10年の買取相場</Link></li>
              <li><Link href="/articles/the-nikka-limited-2025/" className={linkCls}>ザ・ニッカ リミテッドの定価と落札額</Link></li>
              <li><Link href="/articles/nikka-the-grain-teika/" className={linkCls}>ニッカ ザ・グレーン（DISCOVERY 第3弾）の定価と落札額</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
