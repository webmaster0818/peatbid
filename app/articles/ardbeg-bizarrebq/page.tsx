import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-09 新規「アードベッグ ビザーベキュー 定価」受け皿（kw-expansion whisky315・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は PR TIMES リリース 000000633.000006986（2023/7/12・MHD モエ ヘネシー ディアジオ）の商品概要のみ：
//   ARDBEG BizarreBQ・発売日 2023/7/19・希望小売価格 11,000円（税抜）/12,100円（税込）・700ml・50.9度・ノンチルフィルター。
//   樽＝2度チャーしたバーボン樽・ペドロヒメネス シェリー樽・火鉢でチャーした「バーベキュー樽」。DJ BBQ（クリスチャン・スティーブンソン）とのコラボ。
//   本数・終売時期はリリースに記載なし＝書かない。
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
const fetchedAt = y?.fetched_at ?? "2026-12-09";

const P_EX = 11000; // 希望小売価格（税抜）
const P_IN = 12100; // 希望小売価格（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `アードベッグ ビザーベキューの定価｜希望小売価格11,000円（税抜）とヤフオク落札中央値${med ?? ""}`,
  description: `アードベッグ ビザーベキュー（BizarreBQ・700ml・50.9度）は2023年7月19日発売、希望小売価格11,000円（税抜）／12,100円（税込）です。3種類の樽の構成と、ヤフオクの落札中央値（${med ?? "集計中"}）を掲載しています。`,
  alternates: { canonical: "/articles/ardbeg-bizarrebq/" },
};

const faqs = [
  {
    q: "アードベッグ ビザーベキューの定価はいくらですか？",
    a: `2023年7月12日に PR TIMES で配信された MHD モエ ヘネシー ディアジオのリリースでは、700mlで希望小売価格${yenFmt(P_EX)}（税抜）／${yenFmt(P_IN)}（税込）です。`,
  },
  {
    q: "発売日はいつですか？",
    a: "リリースに記載された発売日は2023年7月19日（水）です。販売本数や販売終了の時期はリリースに記載がありません。",
  },
  {
    q: "「ビザーベキュー」とはどういう意味ですか？",
    a: "リリースの注記では、Bizarre（風変わりな、型破りな）と BBQ（バーベキュー）を組み合わせた造語と説明されています。バーベキューに着想を得た、アードベッグとして初めての限定ボトルです。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した700ml単品の落札中央値は${med}（n=${y.filtered_n}件・範囲${range(y)}）でした。`
      : "当サイトの集計では20件に届かず、中央値は出していません。",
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
  { id: "teika", label: "1. ビザーベキューの定価と商品概要" },
  { id: "cask", label: "2. 3種類の樽とバーベキューの関係" },
  { id: "souba", label: "3. ヤフオクの落札額と定価の差" },
  { id: "hikaku", label: "4. ほかのアードベッグ限定品との比較" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function ArdbegBizarreBqPage() {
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
            <li><span className="text-foreground">アードベッグ ビザーベキュー</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">アードベッグ ビザーベキューの定価｜2023年発売の希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>希望小売価格は<strong>700ml {yenFmt(P_EX)}（税抜）／{yenFmt(P_IN)}（税込）</strong>です（2023年7月12日のリリース）。</li>
              <li>発売日は<strong>2023年7月19日</strong>、度数は50.9度（ノンチルフィルター）です。</li>
              {med && y && <li>ヤフオクの落札中央値は<strong>{med}</strong>（n={y.filtered_n}件）で、発売時の税込価格を上回っていました。</li>}
              <li>掲載している価格は発売時のものです。現在の店頭価格や在庫は確認していません。</li>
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

          <h2 id="teika">1. ビザーベキューの定価と商品概要</h2>
          <p>
            「アードベッグ ビザーベキュー（ARDBEG BizarreBQ）」は、2023年7月12日に MHD モエ ヘネシー ディアジオが PR TIMES で配信したリリースで発表されました。
            リリースの商品概要に記載された項目を、次の表にまとめています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>ARDBEG BizarreBQ（アードベッグ ビザーベキュー）</td></tr>
                <tr><th>容量・度数</th><td>700ml・50.9度（ノンチルフィルター）</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税抜）／{yenFmt(P_IN)}（税込）</td></tr>
                <tr><th>発売日</th><td>2023年7月19日（水）</td></tr>
                <tr><th>熟成樽</th><td>バーボン樽（2度チャー）・ペドロヒメネス シェリー樽・バーベキュー樽</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※2023年7月12日のリリース（PR TIMES）より（{off.checked_at}確認）。発売時の価格です。販売本数はリリースに記載がないため掲載していません。
          </p>

          <h2 id="cask">2. 3種類の樽とバーベキューの関係</h2>
          <p>
            リリースによると、ビザーベキューはアードベッグの最高蒸留・製造責任者ビル・ラムズデン博士と、バーベキュー料理で知られるクリスチャン・スティーブンソン（DJ BBQ）の共同企画から生まれました。
            ウイスキーとバーベキューの共通点として「火」を挙げ、樽づくりにその考え方を取り入れています。
          </p>
          <ul>
            <li><strong>バーボン樽</strong>：内側を2度チャーリング（強く焦がす加熱処理）した樽</li>
            <li><strong>ペドロヒメネス シェリー樽</strong>：甘口シェリーの熟成に使われた樽</li>
            <li><strong>バーベキュー樽</strong>：蒸留所独自のレシピにより、昔ながらの火鉢でチャーリングした樽</li>
          </ul>
          <p>
            リリースでは、この組み合わせが甘さと辛さ、スモーキーな風味を生み、グリル料理に合わせやすい味わいになったと説明しています。
            度数50.9度は、当サイトで定価を掲載しているアードベッグの限定品の中では、グルーヴス・スコーチ（いずれも46度）より高い設定です。
          </p>

          <h2 id="souba">3. ヤフオクの落札額と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「ビザーベキュー」「BizarreBQ」「ビザー ベキュー」で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            ビザーベキューの700ml単品だけを数え、ほかのアードベッグとの空き瓶セットは除いています。外れ値はIQR（四分位範囲の1.5倍）で除きました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>ビザーベキュー</strong>（700ml・50.9度）</td>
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
          {y && ok(y) && y.min && (
            <p>
              落札中央値（{med}）は、発売時の税込価格（{yenFmt(P_IN)}）の約{Math.round(((y.median as number) / P_IN) * 100)}%でした。
              集計した中で最も低い落札（{yenFmt(y.min)}）も税込の希望小売価格を上回っており、発売から3年余りたった時点で、二次流通では定価より高い水準で取引されています。
              売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取業者の査定額を比べることをおすすめします。
            </p>
          )}

          <h2 id="hikaku">4. ほかのアードベッグ限定品との比較</h2>
          <p>当サイトで定価を掲載しているアードベッグの限定品を、発表された希望小売価格（税抜・税別）で並べました。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>発売</th><th>ボトル</th><th>希望小売価格（税抜）</th></tr>
              </thead>
              <tbody>
                <tr><td>2018年</td><td><Link href="/articles/ardbeg-grooves/" className={linkCls}>グルーヴス</Link></td><td>12,000円</td></tr>
                <tr><td>2021年</td><td><Link href="/articles/ardbeg-scorch/" className={linkCls}>スコーチ</Link></td><td>15,000円</td></tr>
                <tr><td>2023年</td><td>ビザーベキュー（このページ）</td><td>11,000円</td></tr>
                <tr><td>2023年</td><td><Link href="/articles/ardbeg-harpys-tale/" className={linkCls}>ハーピーズ・テール 13年</Link></td><td>19,000円</td></tr>
                <tr><td>2024年</td><td><Link href="/articles/ardbeg-spectacular/" className={linkCls}>スペクタキュラー</Link></td><td>18,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※各ページの出典（輸入元のリリース）に記載された発表時の価格です。</p>
          <p>
            定番品の相場は<Link href="/articles/ardbeg-nv-kaitori/" className={linkCls}>アードベッグの買取価格</Link>、売却の手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。
          </p>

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
            <li>MHD モエ ヘネシー ディアジオ「<a href={off.mhd_2023_0712} className={linkCls} rel="noopener" target="_blank">スモークを愛する全ての人に捧げる、「アードベッグ ビザーベキュー」を7月19日（水）より発売</a>」（2023年7月12日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ardbeg-harpys-tale/" className={linkCls}>アードベッグ ハーピーズ・テールの定価</Link></li>
              <li><Link href="/articles/ardbeg-smokiverse/" className={linkCls}>アードベッグ スモーキバースの定価</Link></li>
              <li><Link href="/articles/ardbeg-nv-kaitori/" className={linkCls}>アードベッグの買取価格</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
