import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-02 新規「オールドパー 定価」受け皿（kw-expansion liquorjoy・手書き＝週次再生成の対象外）。
// 定価は輸入元（MHD モエ ヘネシー ディアジオ → 2026/9 はディアジオ ジャパン）の PR TIMES リリースに載っている希望小売価格のみ。
//   12年の希望小売価格はギフトセット・限定デザインの値（単品の通常品の価格はリリースに記載なし＝書かない）。
//   2025/10/17 のシルバー ギフトパックは内容欄が「オールドパー 12年 750ml」となっている（リリースの記載のまま。シルバーの価格は 2026/4/27 の値を使う）。
// ⚠️ 価格はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。出品タイトルを目視で確認した出品だけで集計。
//    fetch-yahoo-medians.py と同じ closedsearch・extract_items・JUNK_RE・ML_RE・IQR・n>=20 の規則（スクリプト本体は未変更）。
//    12年は出品タイトルの度数（40%／43%）で分け、陶器ボトル・「特級」「ティンキャップ」表記は別区分。15年・18年・スーペリア・エクストラリッチ等は除外。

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
const med = (k: string) => (ok(Y[k]) ? yenFmt(Y[k].median as number) : null);
const range = (a: { min: number | null; max: number | null } | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const y40 = Y["12-40"];
const y43 = Y["12-43"];
const ySilver = Y["silver"];
const yToki = Y["toki"];
const yTokkyu = Y["tokkyu"];
const fetchedAt = y40?.fetched_at ?? "2026-12-02";

// 希望小売価格（税別）＝輸入元のリリース
const P12_GIFT = 6100; // 12年 750ml ギフトセット（2024/12・2025/11・2026/5）
const P12_EMAKI = 6700; // 12年 絵巻物 限定デザイン（2026/10）
const PSILVER = 3650; // シルバー 750ml ヒノキコースター セット（2026/5）
const pct = (a: Agg | undefined, p: number) => (ok(a) ? Math.round(((a.median as number) / Math.round(p * 1.1)) * 100) : null);

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `オールドパーの定価｜12年は希望小売価格6,100円（税別）・ヤフオク落札中央値${med("12-40") ?? ""}との差`,
  description: `オールドパー12年（750ml）の希望小売価格は、輸入元のリリースでギフトセットが6,100円、2026年10月の限定デザインが6,700円（いずれも税別）、シルバーは3,650円（税別）です。ヤフオクの落札中央値（12年 40%は${med("12-40") ?? "集計中"}）と比べると定価を大きく下回っています。`,
  alternates: { canonical: "/articles/old-parr-teika/" },
};

const faqs = [
  {
    q: "オールドパー12年の定価はいくらですか？",
    a: `輸入元のMHD モエ ヘネシー ディアジオが2024年12月2日・2025年10月17日・2026年4月27日に発表したギフトセット（オールドパー12年 750ml＋オリジナルアイテム）の希望小売価格は、いずれも${yenFmt(P12_GIFT)}（税別）です。2026年9月15日にディアジオ ジャパンが発表した「オールド パー 12年 絵巻物 限定デザイン」（750ml・40度）は${yenFmt(P12_EMAKI)}（税別）です。アイテムの付かない通常品の希望小売価格は、これらのリリースには記載がありません。`,
  },
  {
    q: "オールドパー シルバーの定価はいくらですか？",
    a: `2026年4月27日のMHDのリリースでは、「オールドパー シルバー ヒノキコースター セット」（シルバー 750ml・40度＋国産ヒノキのコースター）の希望小売価格は${yenFmt(PSILVER)}（税別）・4,015円（税込）と記載されています。`,
  },
  {
    q: "オールドパーはヤフオクで定価より高く売れますか？",
    a: ok(y40)
      ? `当サイトの集計では、出品タイトルに「12年」「750ml」「40%」とあるオールドパーのヤフオク落札中央値は${med("12-40")}で（n=${y40.filtered_n}件・取得日 ${fetchedAt}）、ギフトセットの希望小売価格（税込換算${yenFmt(Math.round(P12_GIFT * 1.1))}）の約${pct(y40, P12_GIFT)}%です。今回集計した区分では、定価を上回る中央値は出ていません。`
      : "落札データの件数が20件に満たないため、中央値は掲載していません。",
  },
  {
    q: "43%のオールドパー12年と40%のものは違う商品ですか？",
    a: "ヤフオクの出品タイトルには「43%」と「40%」の両方の12年があります。輸入元の2024年以降のリリースに記載されている12年のアルコール度数は40度です。43%のボトルがいつまで販売されていたかは、当サイトでは公式の資料で確認できていないため掲載していません。",
  },
  {
    q: "「特級」「ティンキャップ」と書かれたオールドパーはいくらですか？",
    a: `出品タイトルに「特級」「ティンキャップ」とあるオールドパー（750ml・760ml）は${yTokkyu?.filtered_n ?? 0}件で、落札額は${range(yTokkyu)}と幅がありました。20件に満たないため中央値は出していません。古いボトルは保存状態によって評価が大きく変わります。`,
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
  { id: "teika", label: "1. オールドパーの定価（希望小売価格）" },
  { id: "souba", label: "2. ヤフオク落札中央値と定価の差" },
  { id: "other", label: "3. 陶器ボトル・「特級」表記のボトル" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

const rows: { key: string; name: string; spec: string }[] = [
  { key: "12-40", name: "オールドパー12年", spec: "750ml・40%" },
  { key: "12-43", name: "オールドパー12年 デラックス", spec: "750ml・43%・陶器ボトル以外" },
  { key: "silver", name: "オールドパー シルバー", spec: "750ml・40%" },
  { key: "toki", name: "オールドパー 陶器ボトル", spec: "750ml" },
  { key: "tokkyu", name: "「特級」「ティンキャップ」表記", spec: "750ml・760ml" },
];

export default function OldParrTeikaPage() {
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
            <li><span className="text-foreground">オールドパー 定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">オールドパーの定価｜12年・シルバーの希望小売価格とヤフオク落札中央値の差</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>オールドパー12年（750ml）の希望小売価格は、輸入元が発表したギフトセットで<strong>{yenFmt(P12_GIFT)}（税別）</strong>、2026年10月発売の限定デザインで<strong>{yenFmt(P12_EMAKI)}（税別）</strong>です。</li>
              <li>オールドパー シルバー（750ml）は、2026年5月発売のセットで<strong>{yenFmt(PSILVER)}（税別）</strong>です。</li>
              {ok(y40) && <li>ヤフオクの落札中央値は、12年（40%）が<strong>{med("12-40")}</strong>（n={y40.filtered_n}件）、シルバーが<strong>{med("silver") ?? "集計中"}</strong>（n={ySilver?.filtered_n ?? 0}件）で、いずれも税込換算の定価の半分以下です。</li>}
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

          <h2 id="teika">1. オールドパーの定価（希望小売価格）</h2>
          <p>
            オールドパーの日本の輸入元が PR TIMES で発表したリリースのうち、希望小売価格が記載されているものは次のとおりです。
            いずれもギフトセットや限定デザインの価格で、アイテムの付かない通常品の希望小売価格は記載がありません。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>発表日・発表元</th><th>商品</th><th>希望小売価格（税別）</th></tr>
              </thead>
              <tbody>
                <tr><td>2024年12月2日・MHD</td><td>オールドパー 12年 ギフトセット（12年 750ml＋店舗別のオリジナルアイテム）</td><td>{yenFmt(P12_GIFT)}</td></tr>
                <tr><td>2025年10月17日・MHD</td><td>オールドパー 12年 ギフトパック（12年 750ml＋販売店ごとのバーツール）</td><td>{yenFmt(P12_GIFT)}</td></tr>
                <tr><td>2026年4月27日・MHD</td><td>オールドパー 12年 美濃焼 和小皿セット（12年 750ml・40度）</td><td>{yenFmt(P12_GIFT)}（税込6,710円）</td></tr>
                <tr><td>2026年4月27日・MHD</td><td>オールドパー シルバー ヒノキコースター セット（シルバー 750ml・40度）</td><td>{yenFmt(PSILVER)}（税込4,015円）</td></tr>
                <tr><td>2026年9月15日・ディアジオ ジャパン</td><td>オールド パー 12年 絵巻物 限定デザイン（750ml・40度・10月6日から順次発売）</td><td>{yenFmt(P12_EMAKI)}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※各社の PR TIMES 掲載リリースより（{off.checked_at}確認）。リリースには「店舗によって販売価格が異なる場合があります」と記載されています。
            2025年10月17日のリリースは、シルバーのギフトパックの内容欄も「オールドパー 12年 750ml」と記載されているため、シルバーの価格は2026年4月27日の値を使っています。
          </p>
          <p>
            2026年4月までのリリースはMHD モエ ヘネシー ディアジオ、2026年9月のリリースはディアジオ ジャパンが発表元です。
            12年の希望小売価格は2024年12月から2026年5月まで{yenFmt(P12_GIFT)}で変わっておらず、限定デザインは{yenFmt(P12_EMAKI - P12_GIFT)}高い設定です。
          </p>

          <h2 id="souba">2. ヤフオク落札中央値と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを7つの検索語（「オールドパー 12年」「オールドパー12年」「オールドパー」「Old Parr 12」「オールドパー 12年 40%」「Grand Old Parr 12年 40」「オールドパー シルバー」）で検索し、重複を除いた{y40?.raw_n}件の出品タイトルを確認しました。
            12年は出品タイトルの度数（40%・43%）で分け、陶器ボトルと「特級」「ティンキャップ」の表記があるボトルは別の区分にしています。
            15年・18年・スーペリア・エクストラリッチ、1000ml、ほかの銘柄との混在、2本以上のセット、「液面低下」「汚れ」などの記載がある出品は除きました。
            IQR（四分位範囲の1.5倍）で外れ値を除いた中央値です。<strong>件数（n）が20件未満の区分は中央値を掲載していません。</strong>
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>中央の半数／範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const a = Y[r.key];
                  if (!a) return null;
                  return (
                    <tr key={r.key}>
                      <td><strong>{r.name}</strong>（{r.spec}）</td>
                      <td>{med(r.key) ?? "データ不足（n<20）"}</td>
                      <td>n={a.filtered_n}件</td>
                      <td>{ok(a) ? `${yenFmt(a.q1 as number)}〜${yenFmt(a.q3 as number)}` : `範囲 ${range(a)}`}</td>
                      <td>{fmtDate(a.end_date_from)}〜{fmtDate(a.end_date_to)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大150件（「オールドパー」「オールドパー 12年」は最大300件）のため、区分ごとに集計期間が異なります（終了日の範囲を参照）。
            これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。
          </p>
          <p>
            {ok(y40) && <>12年（40%）の中央値{med("12-40")}は、ギフトセットの希望小売価格を税込に換算した{yenFmt(Math.round(P12_GIFT * 1.1))}の約{pct(y40, P12_GIFT)}%です。</>}
            {ok(y43) && ok(y40) && <>43%の12年 デラックスも中央値{med("12-43")}で、40%の中央値との差は{yenFmt(Math.abs((y43.median as number) - (y40.median as number)))}です。</>}
            {ok(ySilver) && <>シルバーの中央値{med("silver")}は、希望小売価格（税込4,015円）の約{pct(ySilver, PSILVER)}%です。</>}
            オールドパーは現行品として流通しており、出品数も多いため、未開栓でも定価を下回る価格で落札されています。
            限定ボトルや付属品の有無で差が出る場合があるため、手元のボトルの表記を確かめてから比べてください。
          </p>

          <h2 id="other">3. 陶器ボトル・「特級」表記のボトル</h2>
          <ul>
            <li>
              <strong>陶器ボトル</strong>: 出品タイトルに「陶器」とあるオールドパーは{yToki?.filtered_n ?? 0}件・{range(yToki)}でした（20件未満のため中央値なし）。限定品など、金額が大きく離れた落札は範囲に含めていません。
            </li>
            <li>
              <strong>「特級」「ティンキャップ」表記</strong>: {yTokkyu?.filtered_n ?? 0}件・{range(yTokkyu)}でした。金額が大きく離れた高額の落札は、外れ値として範囲に含めていません。古いボトルは、キャップの種類や保存状態、付属品によって評価が変わります。
            </li>
          </ul>
          <p>
            これらの古いボトルの発売時期や当時の価格は、当サイトでは公式の資料で確認できていないため掲載していません。
            ラベル・キャップ・箱の写真を添えて、複数の業者に査定を依頼してください。
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>度数と容量を確認する</strong>: 12年には40%と43%のボトルがあります。750ml・760ml・1000mlでも区分が変わります。ラベルの表示をそのまま査定の申込みに書いてください。</li>
            <li><strong>種類を確認する</strong>: 12年・シルバー・スーペリア・18年などで価格が異なります。年数表記がない場合は、ラベルの商品名を確認してください。</li>
            <li><strong>状態を伝える</strong>: 今回の集計では、液面低下・汚れ・開封済みの記載がある出品を除いています。保管については<Link href="/articles/whisky-hokan-houhou/" className={linkCls}>ウイスキーの保管方法</Link>にまとめています。</li>
            <li><strong>まとめて依頼する</strong>: 落札額が数千円の水準のため、ほかのお酒とまとめて査定を依頼すると手間を抑えられます。手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。</li>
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
            <li>MHD モエ ヘネシー ディアジオ「<a href={off.mhd_2024_12} className={linkCls} rel="noopener" target="_blank">「オールドパー 12年 ギフトセット」数量限定発売</a>」（2024年12月2日・PR TIMES・{off.checked_at}確認）</li>
            <li>MHD モエ ヘネシー ディアジオ「<a href={off.mhd_2025_10} className={linkCls} rel="noopener" target="_blank">「オールドパー シルバー」「オールドパー 12年」から年末年始のひとときを彩るギフトパックが数量限定発売</a>」（2025年10月17日・PR TIMES・{off.checked_at}確認）</li>
            <li>MHD モエ ヘネシー ディアジオ「<a href={off.mhd_2026_04} className={linkCls} rel="noopener" target="_blank">『オールドパー 父の日 ギフトセット』5月16日（土）より順次発売</a>」（2026年4月27日・PR TIMES・{off.checked_at}確認）</li>
            <li>ディアジオ ジャパン「<a href={off.diageo_2026_09} className={linkCls} rel="noopener" target="_blank">「オールド パー 12年」×現代美術作家・京森康平 限定デザインボトル</a>」（2026年9月15日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y40?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の中央値を算出。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ballantines-12-kaitori/" className={linkCls}>バランタイン12年の買取相場</Link></li>
              <li><Link href="/articles/white-horse-kaitori/" className={linkCls}>ホワイトホースの買取相場</Link></li>
              <li><Link href="/articles/chivas-regal-18-kaitori/" className={linkCls}>シーバスリーガル18年の買取相場</Link></li>
              <li><Link href="/articles/talisker-nv-kaitori/" className={linkCls}>タリスカーの買取価格</Link></li>
              <li><Link href="/articles/taketsuru-17-teika/" className={linkCls}>竹鶴17年の定価と落札相場</Link></li>
              <li><Link href="/articles/classic-laddie-teika/" className={linkCls}>クラシックラディの定価と落札相場</Link></li>
              <li><Link href="/articles/chivas-regal-crystal-gold/" className={linkCls}>シーバスリーガル クリスタルゴールドの定価と落札額</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
