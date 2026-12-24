import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-07 新規「アードベッグ ケルピー」受け皿（kw-expansion whisky315・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は MHD モエ ヘネシー ディアジオの PR TIMES リリース（2017/4/6）の「商品概要」のみ：
//   アードベッグ・デー 2017 限定・700ml・46度・ノンチルフィルター・希望小売価格 12,000円（税別）・2017/6/3 発売・全国百貨店／酒類専門店など。
//   黒海（アディゲ共和国）産ヴァージンオーク樽の原酒とバーボン樽原酒をヴァッティング（同リリース）。
//   税込額はリリースに無い＝当時の消費税8%で当サイトが計算した参考値のみ。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。n<20 のため範囲だけを出す。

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
const y = Y["700"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-07";

const P_EX = 12000; // 希望小売価格（税別）2017年発表
const P_IN8 = Math.round(P_EX * 1.08); // 当時の消費税8%での税込換算（当サイト計算）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "アードベッグ ケルピーの定価｜希望小売価格12,000円（税別）・2017年限定ボトルのヤフオク落札額",
  description: "アードベッグ ケルピーはアードベッグ・デー 2017の限定ボトルで、輸入元の発表では700ml・46度・希望小売価格12,000円（税別）、2017年6月3日発売です。黒海産オーク樽の特徴と、ヤフオクの落札額をまとめています。",
  alternates: { canonical: "/articles/ardbeg-kelpie/" },
};

const faqs = [
  {
    q: "アードベッグ ケルピーの定価はいくらですか？",
    a: `MHD モエ ヘネシー ディアジオが2017年4月6日に発表したリリースでは、アードベッグ ケルピー（700ml・46度）の希望小売価格は${yenFmt(P_EX)}（税別）です。税込の記載はなく、当時の消費税8%で計算すると${yenFmt(P_IN8)}です（当サイト計算）。`,
  },
  {
    q: "ケルピーはいつ発売されましたか？",
    a: "2017年6月3日（土）のアードベッグ・デーに合わせて発売されました。取扱いは全国の百貨店や酒類専門店などと記載されています。数量限定の商品です。",
  },
  {
    q: "ケルピーはどんな樽で熟成されていますか？",
    a: "リリースによると、アードベッグで初めて黒海（アディゲ共和国）産のヴァージンオークで作った樽を使って熟成させた原酒と、バーボン樽で熟成させた原酒をヴァッティングしています。ノンチルフィルター（冷却ろ過をしない）で瓶詰めされています。",
  },
  {
    q: "ケルピーはヤフオクでいくらで落札されていますか？",
    a: y
      ? `当サイトの集計（取得日 ${fetchedAt}）では、700mlの単品の落札額は${range(y)}（${y.filtered_n}件）でした。20件に満たないため中央値は出していません。`
      : "落札データを集計中です。",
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
  { id: "teika", label: "1. ケルピーの定価（希望小売価格）" },
  { id: "taru", label: "2. 黒海産オーク樽と名前の由来" },
  { id: "souba", label: "3. ヤフオクの落札額と定価の比較" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function ArdbegKelpiePage() {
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
            <li><span className="text-foreground">アードベッグ ケルピー</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">アードベッグ ケルピーの定価｜アードベッグ・デー 2017限定ボトルの希望小売価格とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>アードベッグ ケルピーの希望小売価格は<strong>700ml {yenFmt(P_EX)}（税別）</strong>です（2017年4月6日 MHD モエ ヘネシー ディアジオ発表）。</li>
              <li><strong>アードベッグ・デー 2017</strong>の限定ボトルで、2017年6月3日に発売されました。</li>
              {y && <li>ヤフオクの700ml単品の落札額は<strong>{range(y)}</strong>（{y.filtered_n}件・中央値は20件未満のため非掲載）です。</li>}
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

          <h2 id="teika">1. ケルピーの定価（希望小売価格）</h2>
          <p>
            アードベッグを取り扱うMHD モエ ヘネシー ディアジオは、2017年4月6日に PR TIMES で、アードベッグ・デー 2017の限定商品「ケルピー」を6月3日から数量限定で発売すると発表しました。
            リリースの商品概要は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>アードベッグ ケルピー</td></tr>
                <tr><th>容量・度数</th><td>700ml・46度（ノンチルフィルター）</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税別）</td></tr>
                <tr><th>税込換算（参考）</th><td>{yenFmt(P_IN8)}（当時の消費税8%で当サイト計算）</td></tr>
                <tr><th>発売日</th><td>2017年6月3日（土）</td></tr>
                <tr><th>取扱い</th><td>全国百貨店／酒類専門店 など</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※MHD モエ ヘネシー ディアジオのリリース（2017年4月6日・PR TIMES）の「商品概要」より（{off.checked_at}確認）。2017年の発売時の価格です。現在の販売状況は確認していません。
          </p>
          <p>
            当サイトで掲載しているほかのアードベッグ・デー限定品と比べると、2025年の<Link href="/articles/ardbeg-smokiverse/" className={linkCls}>スモーキバース</Link>は18,000円（税別）で、ケルピーの発売時の価格はその3分の2の水準でした。
          </p>

          <h2 id="taru">2. 黒海産オーク樽と名前の由来</h2>
          <p>
            リリースによると、ケルピーはアードベッグで初めて、黒海（アディゲ共和国）産のヴァージンオークで作られた樽を使って熟成させた原酒を使っています。この原酒とバーボン樽で熟成した原酒をヴァッティングし、ピーティーかつスモーキーな風味に、クローブやハーブ、トフィーの余韻を重ねたと説明されています。
          </p>
          <p>
            名前は、アイラ島を囲む海に住むと言い伝えられる伝説の海の精「ケルピー」にちなみ、アードベッグを育んだ海へのオマージュとして名付けられました。
            アードベッグ・デーの限定品は年ごとに名前と中身が変わるため、売却の際は「ケルピー」の名前と度数（46%）で特定できます。
          </p>

          <h2 id="souba">3. ヤフオクの落札額と定価の比較</h2>
          <p>
            ヤフオクの落札済みオークションを3つの検索語（「アードベッグ ケルピー」「ケルピー アードベッグ」「ardbeg kelpie」）で検索し、重複を除いた{y?.raw_n}件の出品タイトルを確認しました。
            700mlの単品だけを残し、IQR（四分位範囲の1.5倍）で外れ値を除いています。件数が20件に満たないため、中央値は出さずに範囲だけを掲載します。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>アードベッグ ケルピー</strong>（700ml・46%）</td>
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
            ※取得日 {fetchedAt}。検索1回あたり最大150件です。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。
          </p>
          {y && y.min && (
            <p>
              集計した落札額の下限（{yenFmt(y.min)}）でも、発売時の希望小売価格（{yenFmt(P_EX)}・税別）の約{Math.round((y.min / P_EX) * 10) / 10}倍でした。
              ただし件数が少ないため、1件ごとの状態（箱の有無・ラベルの傷）による差が大きく出ています。実際に売る際は、複数の業者の査定額を比べてください。
            </p>
          )}

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>外箱をそろえる</strong>: 出品タイトルには「箱あり」「箱キズ」と書かれたものがあります。箱の有無と状態は査定の申込みに書いてください。</li>
            <li><strong>ほかの限定ボトルと区別する</strong>: アードベッグ・デーの限定品は毎年名前が変わります。ラベルの名前と度数をそのまま伝えると特定しやすくなります。</li>
            <li><strong>定番品も一緒に確認する</strong>: アードベッグの定番品の相場は<Link href="/articles/ardbeg-nv-kaitori/" className={linkCls}>アードベッグの買取価格</Link>にまとめています。手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>をご覧ください。</li>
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
            <li>MHD モエ ヘネシー ディアジオ「<a href={off.mhd_2017_0406} className={linkCls} rel="noopener" target="_blank">深い深い余韻とともに漆黒の海に引き込まれるARDBEG KELPIE（アードベッグ ケルピー）2017年6月3日（土）から数量限定発売</a>」（2017年4月6日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ardbeg-smokiverse/" className={linkCls}>アードベッグ スモーキバースの定価と落札相場</Link></li>
              <li><Link href="/articles/ardbeg-drum/" className={linkCls}>アードベッグ ドラム（2019年）の定価と落札額</Link></li>
              <li><Link href="/articles/ardbeg-grooves/" className={linkCls}>アードベッグ グルーヴス（2018年）の定価と落札額</Link></li>
              <li><Link href="/articles/ardbeg-nv-kaitori/" className={linkCls}>アードベッグの買取価格</Link></li>
              <li><Link href="/articles/ardbeg-uigeadail-kaitori/" className={linkCls}>アードベッグ ウーガダールの買取相場</Link></li>
              <li><Link href="/articles/ardbeg-corryvreckan-kaitori/" className={linkCls}>アードベッグ コリーヴレッカンの買取相場</Link></li>
              <li><Link href="/articles/longrow-teika/" className={linkCls}>ロングロウの定価と落札相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
