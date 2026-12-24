import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-09 新規「アードベッグ ドルチェ 定価」受け皿（kw-expansion whisky315・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は PR TIMES リリース 000000877.000006986（2026/4/1・MHD モエ ヘネシー ディアジオ）の商品概要のみ：
//   アードベッグ・デー 2026 限定「アードベッグ ドルチェ」・700ml・47.8度・マルサラドルチェワイン樽＋バーボン樽・ノンチルフィルター。
//   希望小売価格 18,000円（税別）/19,800円（税込）。コミッティーストア 2026/5/12 19:00〜・一般 2026/5/12 より順次。
//   本数はリリースに記載なし＝書かない。
//   比較表の過去のアードベッグ・デー限定品は、各ページ（kelpie〜smokiverse）の出典リリースの発表時価格（税別・税抜）。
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

const P_EX = 18000; // 希望小売価格（税別）
const P_IN = 19800; // 希望小売価格（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `アードベッグ ドルチェの定価｜希望小売価格18,000円（税別）とヤフオク落札中央値${med ?? ""}`,
  description: `アードベッグ・デー 2026限定「アードベッグ ドルチェ」（700ml・47.8度）の希望小売価格は18,000円（税別）／19,800円（税込）です。マルサラドルチェワイン樽の構成、ヤフオクの落札中央値（${med ?? "集計中"}）、歴代アードベッグ・デー限定品の価格を掲載しています。`,
  alternates: { canonical: "/articles/ardbeg-dolce/" },
};

const faqs = [
  {
    q: "アードベッグ ドルチェの定価はいくらですか？",
    a: `2026年4月1日に PR TIMES で配信された MHD モエ ヘネシー ディアジオのリリースでは、700mlで希望小売価格${yenFmt(P_EX)}（税別）／${yenFmt(P_IN)}（税込）です。`,
  },
  {
    q: "発売日はいつですか？",
    a: "リリースでは、アードベッグ コミッティーストア（ECサイト）で2026年5月12日（火）19時から、全国の酒類販売店では同日から順次発売と案内されています。コミッティーストアでの購入には、事前のコミッティーメンバー登録（無料・20歳以上）が必要です。販売本数はリリースに記載がありません。",
  },
  {
    q: "「ドルチェ」とはどういう意味ですか？",
    a: "リリースによると、シチリア島の酒精強化ワイン「マルサラ」のうち、最も甘いスタイルを指す「ドルチェ」に由来します。この樽で熟成した原酒と、バーボン樽で熟成したアードベッグ原酒をヴァッティングしています。",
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
  { id: "teika", label: "1. ドルチェの定価と商品概要" },
  { id: "cask", label: "2. マルサラドルチェワイン樽と2026年のテーマ" },
  { id: "souba", label: "3. ヤフオクの落札額と定価の差" },
  { id: "hikaku", label: "4. 歴代アードベッグ・デー限定品との価格比較" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function ArdbegDolcePage() {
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
            <li><span className="text-foreground">アードベッグ ドルチェ</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">アードベッグ ドルチェの定価｜アードベッグ・デー 2026限定の希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>希望小売価格は<strong>700ml {yenFmt(P_EX)}（税別）／{yenFmt(P_IN)}（税込）</strong>です（2026年4月1日のリリース）。</li>
              <li>アードベッグ・デー 2026の限定ボトルで、<strong>2026年5月12日</strong>に発売されました。度数は47.8度です。</li>
              {med && y && <li>ヤフオクの落札中央値は<strong>{med}</strong>（n={y.filtered_n}件）で、税込の希望小売価格を下回っていました。</li>}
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

          <h2 id="teika">1. ドルチェの定価と商品概要</h2>
          <p>
            「アードベッグ ドルチェ」は、毎年のアードベッグ・デーに合わせて出る限定ボトルの2026年版です。
            2026年4月1日に MHD モエ ヘネシー ディアジオが PR TIMES で配信したリリースの商品概要を、次の表にまとめています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>アードベッグ・デー 2026限定商品「アードベッグ ドルチェ」</td></tr>
                <tr><th>容量・度数</th><td>700ml・47.8度（ノンチルフィルター）</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税別）／{yenFmt(P_IN)}（税込）</td></tr>
                <tr><th>熟成樽</th><td>マルサラドルチェワイン樽・バーボン樽</td></tr>
                <tr><th>発売日</th><td>コミッティーストア 2026年5月12日（火）19時〜／一般 同日より順次</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※2026年4月1日のリリース（PR TIMES）より（{off.checked_at}確認）。発売時の価格です。販売本数はリリースに記載がないため掲載していません。
          </p>

          <h2 id="cask">2. マルサラドルチェワイン樽と2026年のテーマ</h2>
          <p>
            リリースによると、ドルチェはシチリア島の酒精強化ワイン「マルサラ」の中で最も甘いスタイルである「ドルチェ」の樽で熟成した原酒と、
            バーボン樽で熟成したアードベッグ原酒をヴァッティング（複数の樽の原酒を混ぜ合わせること）して造られています。
            アプリコットやチョコレートを思わせる甘みと、アイラ島のピートのスモークが交差する味わいと説明されています。
          </p>
          <p>
            2026年のアードベッグ・デーのテーマは「La Dolce Islay（ラ・ドルチェ・アイラ）」です。
            1960年代のイタリア映画を象徴する「ラ・ドルチェ・ヴィータ（甘い生活）」から着想を得ており、シチリアとアイラという二つの島の出会いを表現しています。
            リリースのテイスティングノートでは、色合いはサンセットオレンジ、余韻は燻製の木・乾いたタバコ・焚き火の燃え残りとピートオイルが続くとされています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「アードベッグ ドルチェ」「ardbeg dolce」で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            ドルチェの700ml単品だけを数え、ほかの銘柄との2本セットや、アードベッグ・デーの記念Tシャツなどボトル以外の出品は除いています。外れ値はIQR（四分位範囲の1.5倍）で除きました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>ドルチェ</strong>（700ml・47.8度）</td>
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
          {y && ok(y) && y.max && y.q1 && y.q3 && (
            <p>
              落札中央値（{med}）は、税込の希望小売価格（{yenFmt(P_IN)}）の約{Math.round(((y.median as number) / P_IN) * 100)}%でした。
              中央の半分（第1四分位〜第3四分位）は{yenFmt(y.q1)}〜{yenFmt(y.q3)}で、集計した中で最も高い落札（{yenFmt(y.max)}）も税込の希望小売価格には届いていません。
              発売（2026年5月12日）から約7か月の時点の集計である点にご注意ください。
              売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取業者の査定額を比べることをおすすめします。
            </p>
          )}

          <h2 id="hikaku">4. 歴代アードベッグ・デー限定品との価格比較</h2>
          <p>当サイトで定価を掲載しているアードベッグ・デーの限定ボトルを、発表された希望小売価格（税別・税抜）で並べました。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>アードベッグ・デー</th><th>ボトル</th><th>希望小売価格（税別）</th></tr>
              </thead>
              <tbody>
                <tr><td>2017年</td><td><Link href="/articles/ardbeg-kelpie/" className={linkCls}>ケルピー</Link></td><td>12,000円</td></tr>
                <tr><td>2018年</td><td><Link href="/articles/ardbeg-grooves/" className={linkCls}>グルーヴス</Link></td><td>12,000円</td></tr>
                <tr><td>2019年</td><td><Link href="/articles/ardbeg-drum/" className={linkCls}>ドラム</Link></td><td>12,000円</td></tr>
                <tr><td>2021年</td><td><Link href="/articles/ardbeg-scorch/" className={linkCls}>スコーチ</Link></td><td>15,000円</td></tr>
                <tr><td>2023年</td><td><Link href="/articles/ardbeg-heavy-vapours/" className={linkCls}>ヘビーヴェーパー</Link></td><td>18,000円</td></tr>
                <tr><td>2024年</td><td><Link href="/articles/ardbeg-spectacular/" className={linkCls}>スペクタキュラー</Link></td><td>18,000円</td></tr>
                <tr><td>2025年</td><td><Link href="/articles/ardbeg-smokiverse/" className={linkCls}>スモーキバース</Link></td><td>18,000円</td></tr>
                <tr><td>2026年</td><td>ドルチェ（このページ）</td><td>18,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※各ページの出典（輸入元のリリース）に記載された発表時の価格です。2020年・2022年の限定品は当サイトで定価ページを作成していないため掲載していません。</p>
          <p>
            希望小売価格（税別）は2017〜2019年の12,000円から段階的に上がり、2023年以降は18,000円が続いています。
            ドルチェの度数47.8度は、46度が多い歴代の限定品より高く、表の中では2025年のスモーキバース（48.3%）に次ぐ設定です。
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
            <li>MHD モエ ヘネシー ディアジオ「<a href={off.mhd_2026_0401} className={linkCls} rel="noopener" target="_blank">「アードベッグ・デー 2026」限定ボトル『アードベッグ ドルチェ』誕生</a>」（2026年4月1日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ardbeg-smokiverse/" className={linkCls}>アードベッグ スモーキバースの定価</Link></li>
              <li><Link href="/articles/ardbeg-unicorns-tale/" className={linkCls}>アードベッグ ユニコーンズ・テールの定価</Link></li>
              <li><Link href="/articles/ardbeg-bizarrebq/" className={linkCls}>アードベッグ ビザーベキューの定価</Link></li>
              <li><Link href="/articles/ardbeg-nv-kaitori/" className={linkCls}>アードベッグの買取価格</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
