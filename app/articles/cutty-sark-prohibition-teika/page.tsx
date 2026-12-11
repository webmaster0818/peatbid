import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-11 新規「カティサーク プロヒビション」定価の受け皿（kw-expansion whisky-lab・20時の回〔12/10分の再実行〕・手書き＝週次再生成の対象外）。
// 価格はアサヒビールの PR TIMES 2023/3/30（販売権取得・4/1 発売）の商品概要（画像の表）のみ:
//   プロヒビション 700ml・50%・参考小売価格 2,080円（税別）／2,288円（税込）。オリジナル 700ml 1,340円（税別）・1L 1,850円（税別）。
//   asahibeer.co.jp の商品ページは 403（回避しない）＝その後の改定は確認できていない旨を明記。
//   発売の経緯：サッポロビール PR TIMES 2015/1/27（業務用 3/17・家庭用 5/26 発売・オープン価格・禁酒法廃止80年記念・ウィリアム・マッコイ）。
//   ヤフオクは n=3＝中央値なし・範囲のみ。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。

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
const y = Y["700"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-11";

const P_EX = 2080; // 参考小売価格（税別）
const P_IN = 2288; // 参考小売価格（税込・アサヒのリリース記載）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "カティサーク プロヒビションの定価｜参考小売価格2,080円（税別）とヤフオクの落札額",
  description: "カティサーク プロヒビション（700ml・50%）の定価は、アサヒビールが2023年4月に販売を始めた際の発表で参考小売価格2,080円（税別）・2,288円（税込）です。カティサーク オリジナルとの価格差、サッポロビール時代の発売の経緯、ヤフオクでの落札額をまとめています。",
  alternates: { canonical: "/articles/cutty-sark-prohibition-teika/" },
};

const faqs = [
  {
    q: "カティサーク プロヒビションの定価はいくらですか？",
    a: `アサヒビールが2023年3月30日に発表した商品概要では、カティサーク プロヒビション（700ml・50%）の参考小売価格は${yenFmt(P_EX)}（税別）・${yenFmt(P_IN)}（税込）です。アサヒビールの商品ページは当サイトから確認できなかったため、その後の価格改定の有無は確認できていません。`,
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した単品の落札中央値は${med}（n=${y.filtered_n}件）でした。`
      : `当サイトが ${fetchedAt} に確認した単品の落札は${y?.filtered_n ?? 0}件で、金額は${range(y)}でした。20件に届かないため中央値は出していません。単品より、2〜5本のセットでの出品が多く見られました。`,
  },
  {
    q: "カティサーク オリジナルとの違いは何ですか？",
    a: "アサヒビールの商品概要では、オリジナルは40%で「ハーブやバニラの香りとフルーティーですっきりとした余韻」、プロヒビションは50%で「熟した柑橘や蜂蜜、バニラの複雑で力強い香りとほのかなスパイスの余韻」と説明されています。参考小売価格は700mlでオリジナルより740円（税別）高い設定です。",
  },
  {
    q: "プロヒビションはいつから日本で販売されていますか？",
    a: "サッポロビールの2015年1月27日の発表では、2015年3月17日に業務用、5月26日に家庭用で発売されました。当時の参考小売価格はオープン価格でした。2023年4月1日からは、カティサークの日本国内での販売権を取得したアサヒビールが販売しています。",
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
  { id: "teika", label: "1. カティサーク プロヒビションの定価と商品情報" },
  { id: "history", label: "2. 日本での発売と販売元の移り変わり" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function CuttySarkProhibitionTeikaPage() {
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
            <li><span className="text-foreground">カティサーク プロヒビションの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">カティサーク プロヒビションの定価｜参考小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>カティサーク プロヒビションの参考小売価格は<strong>700ml {yenFmt(P_EX)}（税別）・{yenFmt(P_IN)}（税込）</strong>です（アサヒビール 2023年3月30日発表）。</li>
              <li>同時に発表されたカティサーク オリジナル（700ml・40%）は1,340円（税別）で、プロヒビションは740円高い設定です。</li>
              {y && <li>ヤフオクで確認できた単品の落札は{y.filtered_n}件で、金額は{range(y)}でした（20件未満のため中央値は出していません）。</li>}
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

          <h2 id="teika">1. カティサーク プロヒビションの定価と商品情報</h2>
          <p>
            カティサークは1923年に発売されたブレンデッド・スコッチ・ウイスキーで、名前はイギリスの快速帆船「カティサーク号」に由来します。
            ブランドはフランスのラ・マルティニケーズ社が保有し、日本では2023年4月1日からアサヒビールが販売しています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>カティサーク プロヒビション</th><th>カティサーク オリジナル</th></tr>
              </thead>
              <tbody>
                <tr><th>容量</th><td>700ml</td><td>700ml／1L</td></tr>
                <tr><th>度数</th><td>50%</td><td>40%</td></tr>
                <tr><th>参考小売価格</th><td>{yenFmt(P_EX)}（税別）・{yenFmt(P_IN)}（税込）</td><td>700ml 1,340円（税別）・1,474円（税込）／1L 1,850円（税別）・2,035円（税込）</td></tr>
                <tr><th>商品特長（発表資料の記載）</th><td>熟した柑橘や蜂蜜、バニラの複雑で力強い香りとほのかなスパイスの余韻が残る、軽やかな味わい</td><td>ハーブやバニラの香りとフルーティーですっきりとした余韻が心地よく続く、ライトな味わい</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※アサヒビール「スコッチウイスキー『カティサーク』の日本国内での販売権を取得」（PR TIMES・2023年3月30日）の商品概要より。発表資料には「参考小売価格は単なる参考価格であり、酒販店様の小売価格設定を拘束するものではありません」と記載されています。アサヒビールの商品ページは当サイトから閲覧できず（{off.checked_at}）、その後の価格改定の有無は確認できていません。
          </p>
          <p>
            アサヒビールが発表した2品のうち、度数が高いのはプロヒビションです。
            700mlどうしで比べると、参考小売価格の差は740円（税別）・814円（税込）です。
          </p>

          <h2 id="history">2. 日本での発売と販売元の移り変わり</h2>
          <p>
            プロヒビション（禁酒法）の名前は、アメリカの禁酒法時代にカティサークをアメリカで売り続けたウィリアム・マッコイの業績に敬意を表したものです。
            サッポロビールの2015年の発表では、禁酒法の廃止から80年を記念して造られた商品で、コルク栓とブラックボトルが当時の伝統を引き継いでいると説明されています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>時期</th><th>内容（各社の発表）</th></tr>
              </thead>
              <tbody>
                <tr><td>2015年3月17日</td><td>サッポロビールが全国の業務用市場で発売（700ml・50%・参考小売価格はオープン価格・発売日〜12月の販売数量1,000函〔700ml×6本換算〕）</td></tr>
                <tr><td>2015年5月26日</td><td>同じく全国の家庭用市場で発売</td></tr>
                <tr><td>2023年4月1日</td><td>アサヒビールが日本国内の販売権を取得して販売開始（参考小売価格 2,080円〔税別〕）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※サッポロビール「カティサーク プロヒビション新発売」（PR TIMES・2015年1月27日）、アサヒビール（PR TIMES・2023年3月30日）より。</p>
          <p>
            サッポロビールの発表では、アメリカンオークで熟成したシングルモルトと上質なグレーンウイスキーをブレンドしたと説明されています。
            販売元が変わっても、容量700ml・度数50%の仕様は両社の発表で同じです。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「カティサーク プロヒビション」「cutty sark prohibition」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            英語の検索語ではほかのカティサークやほかの銘柄も多く表示されるため、タイトルに「プロヒビション」を含むものだけを対象にし、2本以上のセットと空き瓶を除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>カティサーク プロヒビション</strong>（700ml・50%）</td>
                    <td>{med ?? "データ不足（n<20）"}</td>
                    <td>n={y.filtered_n}件</td>
                    <td>{range(y)}</td>
                    <td>{fmtDate(y.end_date_from)}〜{fmtDate(y.end_date_to)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満のため中央値は出していません。
          </p>
          <p>
            単品の落札は{range(y)}で、税込の参考小売価格（{yenFmt(P_IN)}）の約5〜6割でした。
            同じ期間には、2〜5本のセットやオリジナルとの飲み比べセットでの出品が単品より多く見られました。
            1本あたりの価格が低いため、売る場合はほかのお酒とまとめて査定に出すほうが、送料や手数料の負担を抑えやすくなります。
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
            <li>アサヒビール株式会社「<a href={off.asahi_2023} className={linkCls} rel="noopener" target="_blank">スコッチウイスキー「カティサーク」の日本国内での販売権を取得 4月1日から販売開始</a>」（PR TIMES・2023年3月30日、{off.checked_at}確認）</li>
            <li>サッポロビール「<a href={off.sapporo_2015} className={linkCls} rel="noopener" target="_blank">「カティサーク プロヒビション」新発売</a>」（PR TIMES・2015年1月27日、{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/nikka-frontier-teika/" className={linkCls}>ニッカ フロンティアの定価</Link></li>
              <li><Link href="/articles/sogaini-whisky-teika/" className={linkCls}>SOGAINI（ソガイニ）の定価</Link></li>
              <li><Link href="/articles/the-dubliner-teika/" className={linkCls}>ザ・ダブリナーの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
