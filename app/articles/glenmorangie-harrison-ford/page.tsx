import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-06 新規「グレンモーレンジィ ハリソン・フォード リミテッドエディション」受け皿（kw-expansion whisky777・20時の回・手書き＝週次再生成の対象外）。
// 価格は MHD モエ ヘネシー ディアジオ（モエ ヘネシー ジャパン）の PR TIMES リリース（2026/5/7）の「商品概要」のみ：
//   700ml・46.5度・熟成年数 非公開・バーボン樽＋ポルトガル産赤ワイン樽・希望小売価格 13,700円（税抜）/15,070円（税込）・2026/5/13 数量限定発売。
//   限定本数はリリースに記載なし＝書かない。
// 2026-12-27 取り直し：20件を下回ったため中央値を取り下げ（20件前後を行き来するので、本文は中央値あり・なしの両方に対応）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。n>=20 のときだけ中央値を出す。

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
const y = Y["700"];
const fetchedAt = y?.fetched_at ?? "2026-12-27";
const med = ok(y) ? yenFmt(y.median as number) : null;

const cnt = y?.filtered_n ?? 0;
const rng = y?.min && y?.max ? `${yenFmt(y.min)}〜${yenFmt(y.max)}` : null;

const P_EX = 13700; // 希望小売価格（税抜）
const P_IN = 15070; // 希望小売価格（税込）
const pct = ok(y) ? Math.round(((y.median as number) / P_IN) * 100) : null;

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `グレンモーレンジィ ハリソン・フォードの定価｜希望小売価格15,070円（税込）${med ? `・ヤフオク落札中央値${med}` : "とヤフオク落札額"}`,
  description: `グレンモーレンジィ ハリソン・フォード リミテッドエディションは2026年5月13日に数量限定で発売され、希望小売価格は700ml・46.5度で13,700円（税抜）です。${med ? `ヤフオクの落札中央値（${med}）` : `ヤフオクの落札額（${rng ?? "—"}）`}と比べています。`,
  alternates: { canonical: "/articles/glenmorangie-harrison-ford/" },
};

const faqs = [
  {
    q: "グレンモーレンジィ ハリソン・フォードの定価はいくらですか？",
    a: `輸入元のMHD モエ ヘネシー ディアジオが2026年5月7日に発表したリリースでは、希望小売価格は${yenFmt(P_EX)}（税抜）、${yenFmt(P_IN)}（税込）です（700ml・46.5度）。`,
  },
  {
    q: "いつ発売されましたか？限定本数は？",
    a: "2026年5月13日（水）から全国の酒類販売店とモエ ヘネシー公式ECサイトで数量限定発売されました。リリースには限定本数の記載はありません。",
  },
  {
    q: "熟成年数や樽は？",
    a: "熟成年数は非公開です。熟成樽はバーボン樽とポルトガル産赤ワイン樽と発表されています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: ok(y)
      ? `当サイトの集計では、700mlの落札中央値は${med}（n=${y.filtered_n}件・取得日 ${fetchedAt}）で、希望小売価格（税込${yenFmt(P_IN)}）の約${pct}%です。`
      : `当サイトの集計（取得日 ${fetchedAt}）では、700mlの落札額は${rng ?? "—"}（${cnt}件）でした。20件に満たないため、中央値は掲載していません。`,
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
  { id: "teika", label: "1. ハリソン・フォード リミテッドエディションの定価" },
  { id: "about", label: "2. どんなボトルか（発表内容）" },
  { id: "souba", label: "3. ヤフオク落札額と定価の差" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function GlenmorangieHarrisonFordPage() {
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
            <li><span className="text-foreground">グレンモーレンジィ ハリソン・フォード</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレンモーレンジィ ハリソン・フォードの定価｜2026年限定品の希望小売価格とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>希望小売価格は<strong>700ml・46.5度で{yenFmt(P_EX)}（税抜）・{yenFmt(P_IN)}（税込）</strong>です（2026年5月7日 MHD モエ ヘネシー ディアジオ発表）。</li>
              <li>2026年5月13日に<strong>数量限定</strong>で発売されました。グレンモーレンジィで初めて人物の名前を冠した限定品です。</li>
              {ok(y) && <li>ヤフオクの落札中央値は<strong>{med}</strong>（n={y.filtered_n}件）で、税込の希望小売価格の約{pct}%です。</li>}
              {!med && rng && <li>ヤフオクの落札額は<strong>{rng}</strong>（{cnt}件・中央値は20件未満のため非掲載）です。</li>}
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

          <h2 id="teika">1. ハリソン・フォード リミテッドエディションの定価</h2>
          <p>
            グレンモーレンジィを取り扱う MHD モエ ヘネシー ディアジオは、2026年5月7日に「グレンモーレンジィ ハリソン・フォード リミテッドエディション」の発売を PR TIMES で発表しました。商品概要の記載は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>発表内容</th></tr>
              </thead>
              <tbody>
                <tr><td>商品名</td><td><strong>グレンモーレンジィ ハリソン・フォード リミテッドエディション</strong></td></tr>
                <tr><td>容量・度数</td><td>700ml・46.5度</td></tr>
                <tr><td>希望小売価格</td><td><strong>{yenFmt(P_EX)}（税抜）／{yenFmt(P_IN)}（税込）</strong></td></tr>
                <tr><td>熟成年数</td><td>非公開</td></tr>
                <tr><td>熟成樽</td><td>バーボン樽、ポルトガル産赤ワイン樽</td></tr>
                <tr><td>発売日</td><td>2026年5月13日（水）数量限定発売</td></tr>
                <tr><td>販売先</td><td>全国の酒類販売店、モエ ヘネシー公式ECサイト（ヤフー店・楽天市場店）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※モエ ヘネシー ジャパン「ハリソン・フォードを起用したグローバルキャンペーン第二弾『グレンモーレンジィ ハリソン・フォード リミテッドエディション』2026年5月13日（水）より数量限定発売」（2026年5月7日・PR TIMES）より（{off.checked_at}確認）。限定本数の記載はありません。
          </p>

          <h2 id="about">2. どんなボトルか（発表内容）</h2>
          <p>
            ハリソン・フォードは2025年からグレンモーレンジィのグローバルキャンペーンに起用されています。リリースによると、撮影で蒸留所を訪れた際に最高蒸留・製造責任者のビル・ラムズデン博士と複数の樽をテイスティングし、その後もサンプルのやり取りを重ねて味を決めました。
            ブランドとして初めて人物の名前を冠した限定品で、キャンペーン第二弾の位置づけです。
          </p>
          <p>
            味わいは、エレガントで滑らかなグレンモーレンジィの個性に、本人が好む「少しの刺激」をバーボン樽とポルトガル産赤ワイン樽で重ねたものと説明されています。色合いはサンセットオレンジで、香りはマーマレードのような柑橘、味わいはセビルオレンジやレモン、グレープフルーツ、余韻はオレンジオイルやレザー、オークのタンニンと紹介されています。
          </p>
          <p>
            定番のグレンモーレンジィとは別の限定品なので、売るときは「ハリソン・フォード」の名前が入ったボトルかどうかを最初に確認してください。
          </p>

          <h2 id="souba">3. ヤフオク落札額と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを3つの検索語（「グレンモーレンジ ハリソン」「グレンモーレンジィ ハリソン」「glenmorangie harrison」）で検索し、重複を除いた{y?.raw_n}件の出品タイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            別の銘柄とのセット、空き瓶、新聞広告、液面やオリの記載がある出品、「×1本」のように数量の表記がある出品は除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>容量</th><th>落札中央値</th><th>件数</th><th>中央の半数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td>700ml</td>
                    <td>{ok(y) ? yenFmt(y.median as number) : "データ不足（n<20）"}</td>
                    <td>n={y.filtered_n}件</td>
                    <td>{ok(y) && y.q1 && y.q3 ? `${yenFmt(y.q1)}〜${yenFmt(y.q3)}` : "—"}</td>
                    <td>{y.min && y.max ? `${yenFmt(y.min)}〜${yenFmt(y.max)}` : "—"}</td>
                    <td>{fmtDate(y.end_date_from)}〜{fmtDate(y.end_date_to)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。IQR外れ値除去後の値です。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。比較の割合は当サイトの計算です。
          </p>
          {ok(y) && (
            <p>
              700mlの落札中央値{med}は、税込の希望小売価格{yenFmt(P_IN)}より{yenFmt(P_IN - (y.median as number))}低い水準です。
            </p>
          )}
          {y && y.min && y.max && y.max < P_IN && (
            <p>
              集計した範囲では、最高額が{yenFmt(y.max)}、最低額が{yenFmt(y.min)}で、希望小売価格（税込{yenFmt(P_IN)}）の約{Math.round((y.min / P_IN) * 100)}〜{Math.round((y.max / P_IN) * 100)}%です。希望小売価格を上回る落札は見られませんでした。
            </p>
          )}

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>化粧箱の有無</strong>: 出品タイトルの多くは「箱付き」「化粧箱付」と書いています。箱がある場合は一緒に査定に出してください。</li>
            <li><strong>商品名と度数を伝える</strong>: 「ハリソン・フォード リミテッドエディション」の名前と度数（46.5度）を伝えると、グレンモーレンジィの他のボトルと取り違えられにくくなります。</li>
            <li><strong>定番品の相場</strong>: グレンモーレンジィ全体の相場は<Link href="/articles/glenmorangie-kaitori/" className={linkCls}>グレンモーレンジの買取価格</Link>、シグネットは<Link href="/articles/glenmorangie-signet-kaitori/" className={linkCls}>シグネットの買取価格</Link>にまとめています。</li>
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
            <li>モエ ヘネシー ジャパン「<a href={off.mhd_2026_05} className={linkCls} rel="noopener" target="_blank">ハリソン・フォードを起用したグローバルキャンペーン第二弾「グレンモーレンジィ ハリソン・フォード リミテッドエディション」2026年5月13日（水）より数量限定発売</a>」（2026年5月7日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glenmorangie-kaitori/" className={linkCls}>グレンモーレンジの買取価格</Link></li>
              <li><Link href="/articles/glenmorangie-signet-kaitori/" className={linkCls}>グレンモーレンジ シグネットの買取価格</Link></li>
              <li><Link href="/articles/ardbeg-smokiverse/" className={linkCls}>アードベッグ スモーキバースの定価と落札額</Link></li>
              <li><Link href="/articles/glenfiddich-16-aston-martin/" className={linkCls}>グレンフィディック16年 アストンマーティンの価格</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
