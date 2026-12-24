import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-10 新規「サーデイヴィス」定価の受け皿（kw-expansion whisky-lab・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は Moët Hennessy の日本発売リリースのみ（共同通信PRワイヤー 2024/8/21・2026-12-10 確認）:
//   サーデイヴィス シグネチャー 700ml・44度・希望小売価格 11,550円（税込）/10,500円（税別）・2024/9/4〜順次発売。
//   ライ麦51%・モルト大麦49%・アメリカンオーク樽＋シェリー樽で二次熟成・テキサス州で仕上げ・ブレンド・瓶詰め。
//   販売先（発売時）：東京都内のホテル・レストラン・バー・百貨店など＋モエ ヘネシー公式ヤフー店。
//   その後の価格改定はリリースで確認できていない＝「改定なし」とは書かない。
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
const fetchedAt = y?.fetched_at ?? "2026-12-10";

const P_EX = 10500; // 希望小売価格（税別）
const P_IN = 11550; // 希望小売価格（税込・リリース記載）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `サーデイヴィスの定価｜希望小売価格11,550円（税込）とヤフオク落札中央値${med ?? ""}`,
  description: `ビヨンセとモエ・ヘネシーが共同開発したアメリカンウイスキー「サーデイヴィス シグネチャー」（700ml・44度）の定価は、日本発売時のリリースで希望小売価格11,550円（税込）です。ヤフオクの落札中央値（${med ?? "集計中"}）との差と、原料・熟成の仕様をまとめています。`,
  alternates: { canonical: "/articles/sirdavis-teika/" },
};

const faqs = [
  {
    q: "サーデイヴィスの定価はいくらですか？",
    a: `モエ・ヘネシーが2024年8月21日に出した日本発売のリリースでは、サーデイヴィス シグネチャー（700ml・44度）の希望小売価格は${yenFmt(P_IN)}（税込）／${yenFmt(P_EX)}（税別）です。その後の価格改定は、当サイトでは確認できていません。`,
  },
  {
    q: "いつ日本で発売されましたか？",
    a: "同じリリースでは、2024年9月4日から順次発売とされ、東京都内のホテル・レストラン・バー・百貨店などで扱う予定と書かれています。モエ ヘネシー公式ヤフー店での予約注文は2024年8月21日から受け付けていました。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した700ml単品の落札中央値は${med}（n=${y.filtered_n}件・範囲${range(y)}）で、希望小売価格を下回っていました。`
      : "当サイトの集計では20件に届かず、中央値は出していません。",
  },
  {
    q: "「ライ シェリーカスク フィニッシュ」と書かれたボトルは別の商品ですか？",
    a: "ヤフオクの出品タイトルには「ライ シェリーカスク フィニッシュ」と書かれたものがありますが、容量700ml・44度で、リリースにある「サーデイヴィス シグネチャー」の仕様（ライ麦主体・シェリー樽で二次熟成）と同じです。当サイトでは同じ商品として集計しました。",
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
  { id: "teika", label: "1. サーデイヴィスの定価と商品情報" },
  { id: "spec", label: "2. 原料と熟成の特徴" },
  { id: "souba", label: "3. ヤフオクの落札中央値と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function SirdavisTeikaPage() {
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
            <li><span className="text-foreground">サーデイヴィスの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">サーデイヴィスの定価｜希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>サーデイヴィス シグネチャーの希望小売価格は<strong>700ml {yenFmt(P_IN)}（税込）</strong>／{yenFmt(P_EX)}（税別）です（モエ・ヘネシーの日本発売リリース、2024年8月21日）。</li>
              {med && y && <li>ヤフオクの落札中央値は<strong>{med}</strong>（n={y.filtered_n}件）で、希望小売価格の半分以下でした。</li>}
              <li>ライ麦51%・モルト大麦49%のマッシュビルで、シェリー樽で二次熟成したアメリカンウイスキーです。</li>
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

          <h2 id="teika">1. サーデイヴィスの定価と商品情報</h2>
          <p>
            サーデイヴィス（SirDavis）は、歌手のビヨンセ・ノウルズ・カーターと、LVMHグループのモエ・ヘネシーが共同で開発したアメリカンウイスキーです。
            名前は、禁酒法時代に密造酒を造っていたノウルズ・カーターの父方の曽祖父、デイヴィス・ホーグにちなむとリリースで説明されています。
            日本では2024年9月から販売が始まりました。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>サーデイヴィス シグネチャー（SirDavis）</td></tr>
                <tr><th>容量・度数</th><td>700ml・44度</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_IN)}（税込）／{yenFmt(P_EX)}（税別）</td></tr>
                <tr><th>熟成樽</th><td>アメリカンオーク樽、シェリー樽</td></tr>
                <tr><th>日本での発売</th><td>2024年9月4日より順次（東京都内のホテル・レストラン・バー・百貨店など）</td></tr>
                <tr><th>仕上げ・瓶詰め</th><td>米国テキサス州</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※モエ・ヘネシー「SirDavis（サーデイヴィス）日本初上陸」リリース（共同通信PRワイヤー・2024年8月21日、{off.checked_at}確認）より。リリース以降の価格改定は確認できていないため、現在の店頭価格は販売店でご確認ください。
          </p>

          <h2 id="spec">2. 原料と熟成の特徴</h2>
          <p>
            リリースによると、製造を指揮したのはグレンモーレンジィやアードベッグを手がけるビル・ラムズデン博士です。
            原料はライ麦51%・モルト大麦49%という、アメリカンウイスキーでは珍しい比率のマッシュビルで、熟成後にシェリー樽で二次熟成しています。
            ブレンドと瓶詰めは、ノウルズ・カーターの故郷であるテキサス州で行われています。
          </p>
          <p>
            テイスティングノートでは、色はコッパーからリッチなマホガニー、香りはセビリアオレンジとトフィー風味のバタークリーム、
            味わいは濃い赤系果実とクローヴやシナモンなどのスパイスが重なると説明されています。
            発売前に匿名で出品された品評会では、2023年SIPアワードのアメリカンウイスキー部門でクラス最高賞を受けたとも書かれています。
          </p>

          <h2 id="souba">3. ヤフオクの落札中央値と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「サーデイヴィス」「サーデイビス」「sirdavis」で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            「デイヴィス」を含む別の商品（バッグ・クラシック音楽のCDなど）、空き瓶、2本以上のセットを除き、700mlの単品だけを数えています。外れ値はIQR（四分位範囲の1.5倍）で除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>サーデイヴィス シグネチャー</strong>（700ml・44度）</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>
          {y && ok(y) && y.q1 && y.q3 && y.max && (
            <p>
              落札中央値（{med}）は、税込の希望小売価格（{yenFmt(P_IN)}）の約{Math.round(((y.median as number) / P_IN) * 100)}%でした。
              中央の半分は{yenFmt(y.q1)}〜{yenFmt(y.q3)}で、集計した中で最も高い落札（{yenFmt(y.max)}）も希望小売価格に届いていません。
              話題性のある新しいブランドでも、二次流通では定価を下回る水準で取引されていることがわかります。
            </p>
          )}
          <p>
            ほかのアメリカンウイスキーの定価は、<Link href="/articles/woodford-reserve-teika/" className={linkCls}>ウッドフォードリザーブの定価</Link>、<Link href="/articles/buffalo-trace-teika/" className={linkCls}>バッファロートレースの定価</Link>、<Link href="/articles/wild-turkey-masters-keep/" className={linkCls}>ワイルドターキー マスターズキープ</Link>のページにまとめています。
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
            <li>Moët Hennessy「<a href={off.release_20240821} className={linkCls} rel="noopener" target="_blank">モエ・ヘネシーとビヨンセ・ノウルズ・カーターが共同開発 革新的なアメリカンウイスキー「SirDavis（サーデイヴィス）」日本初上陸</a>」（共同通信PRワイヤー・2024年8月21日、{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/woodford-reserve-teika/" className={linkCls}>ウッドフォードリザーブの定価</Link></li>
              <li><Link href="/articles/buffalo-trace-teika/" className={linkCls}>バッファロートレースの定価</Link></li>
              <li><Link href="/articles/wild-turkey-masters-keep/" className={linkCls}>ワイルドターキー マスターズキープ</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
