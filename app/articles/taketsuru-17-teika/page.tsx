import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-02 新規「竹鶴17年 定価」受け皿（kw-expansion liquorjoy・手書き＝週次再生成の対象外）。
// 定価はアサヒビールのニュースリリースに載っている参考小売価格のみ（2015/5/13 の価格改定 5,170→7,000円・税別）。
// nikka.com は 403 のため使っていない。販売終了を発表したアサヒビールのリリースは見つけられなかった＝終売の時期は書かない。
// ⚠️ 価格はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。出品タイトルを目視で確認した出品だけで集計。
//    fetch-yahoo-medians.py と同じ closedsearch・extract_items・JUNK_RE・ML_RE・IQR・n>=20 の規則（スクリプト本体は未変更）。
//    21年・25年・12年・ノンチルフィルタード・受賞記念ラベル等との混在、セット、ミニ、液面低下・キャップ破れ等の表記がある出品は除外。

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
const y700 = Y["17-700"];
const y180 = Y["17-180"];
const fetchedAt = y700?.fetched_at ?? "2026-12-02";

// アサヒビール 2015年5月13日「国産洋酒、輸入洋酒、輸入ワインの価格改定についてのお知らせ」（参考小売価格・消費税別）
const TEIKA_OLD = 5170;
const TEIKA_NEW = 7000;
const TEIKA_NEW_TAX10 = Math.round(TEIKA_NEW * 1.1);
const ratio = (a: Agg | undefined) => (ok(a) ? ((a.median as number) / TEIKA_NEW_TAX10).toFixed(1) : null);

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `竹鶴17年の定価は7,000円（税別）｜2015年の参考小売価格とヤフオク落札中央値${med("17-700") ?? ""}の比較`,
  description: `竹鶴17年ピュアモルトの定価（参考小売価格）は、アサヒビールの2015年5月13日の発表で5,170円から7,000円（税別）に改定されています。ヤフオクの落札中央値は${med("17-700") ?? "集計中"}（n=${y700?.filtered_n ?? 0}件）で、定価との差を掲載しています。`,
  alternates: { canonical: "/articles/taketsuru-17-teika/" },
};

const faqs = [
  {
    q: "竹鶴17年の定価はいくらですか？",
    a: `アサヒビールが2015年5月13日に発表した価格改定で、竹鶴17年ピュアモルト（瓶700ml）の参考小売価格は${yenFmt(TEIKA_OLD)}から${yenFmt(TEIKA_NEW)}（消費税別）に改定されました（2015年9月1日出荷分から）。商品の価格区分はオープン価格で、参考小売価格はメーカーが示す目安です。`,
  },
  {
    q: "竹鶴17年は定価で買えますか？",
    a: "アサヒビールのニュースリリースのうち、2023年12月19日の価格改定（2024年4月1日から）で対象として挙がっている竹鶴のブランドは「竹鶴ピュアモルト」で、17年の記載はありません。当サイトでは、竹鶴17年の現在の出荷状況を公式の資料で確認できていないため、店頭で定価で購入できるかどうかは掲載していません。",
  },
  {
    q: "竹鶴17年のヤフオクの落札相場は定価の何倍ですか？",
    a: ok(y700)
      ? `当サイトの集計では、竹鶴17年ピュアモルト（700ml）のヤフオク落札中央値は${med("17-700")}です（n=${y700.filtered_n}件・取得日 ${fetchedAt}）。2015年改定後の参考小売価格${yenFmt(TEIKA_NEW)}に消費税10%を加えた${yenFmt(TEIKA_NEW_TAX10)}と比べると約${ratio(y700)}倍です。`
      : "落札データの件数が20件に満たないため、中央値は掲載していません。",
  },
  {
    q: "ノンチルフィルタードの竹鶴17年は別の商品ですか？",
    a: "アサヒビールは2012年9月10日のリリースで、『ニッカ竹鶴17年ピュアモルト ノンチルフィルタード』（46%・700ml・3,000本の数量限定）を2012年9月25日に発売すると発表しています。価格はオープン価格で、アサヒグループのオンラインショップでの販売価格は6,305円（消費税込み）と記載されています。通常の竹鶴17年（43%）とは度数が異なる別の商品です。",
  },
  {
    q: "竹鶴17年の度数と容量は？",
    a: "2014年5月13日のアサヒビールのリリース（WWA2014受賞記念ラベル）では、アルコール分43%・瓶700mlと記載されています。中味は既存商品と同じと説明されています。",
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
  { id: "teika", label: "1. 竹鶴17年の定価（参考小売価格）" },
  { id: "souba", label: "2. ヤフオク落札中央値と定価の差" },
  { id: "history", label: "3. アサヒビールの発表でたどる竹鶴17年" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function Taketsuru17TeikaPage() {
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
            <li><span className="text-foreground">竹鶴17年 定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">竹鶴17年の定価｜2015年改定の参考小売価格7,000円とヤフオク落札中央値の差</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>竹鶴17年ピュアモルト（700ml）の参考小売価格は、アサヒビールの2015年5月13日の発表で<strong>{yenFmt(TEIKA_OLD)} → {yenFmt(TEIKA_NEW)}（税別）</strong>に改定されています（2015年9月1日出荷分から）。</li>
              {ok(y700) && <li>ヤフオクの落札中央値は<strong>{med("17-700")}</strong>です（n={y700.filtered_n}件・中央の半数は{yenFmt(y700.q1 as number)}〜{yenFmt(y700.q3 as number)}）。税込に換算した定価{yenFmt(TEIKA_NEW_TAX10)}の約{ratio(y700)}倍です。</li>}
              <li>価格の区分はオープン価格です。参考小売価格はメーカーが示す目安で、店頭の販売価格は店舗ごとに異なります。</li>
              <li>掲載している落札額は<strong>落札された市場価格</strong>です。業者の買取額はここから手数料等を引いた水準になります。</li>
            </ul>
          </div>

          <div className="bg-cream/40 border border-amber/40 rounded-xl p-4 my-5 not-prose">
            <p className="text-sm text-ink">買取店ごとの掲示価格は <Link href="/articles/taketsuru-17-kaitori/" className="text-amber-dark underline font-bold">竹鶴17年の買取相場</Link>、竹鶴の年数ごとの違いは <Link href="/articles/taketsuru-kaitori/" className="text-amber-dark underline font-bold">竹鶴の買取価格（年数別）</Link> をご覧ください。</p>
          </div>

          <div className="bg-cream/40 border border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-semibold text-ink mb-2">目次</p>
            <ul className="text-sm space-y-1 list-disc list-inside text-warm-gray">
              {tocItems.map((t) => (
                <li key={t.id}><a href={`#${t.id}`} className={linkCls}>{t.label}</a></li>
              ))}
            </ul>
          </div>

          <h2 id="teika">1. 竹鶴17年の定価（参考小売価格）</h2>
          <p>
            アサヒビールは2015年5月13日、国産洋酒19ブランド43品目の出荷価格を2015年9月1日出荷分から改定すると発表しました。
            このリリースの「主な価格改定対象商品」に竹鶴17年ピュアモルトが含まれており、参考小売価格（消費税別）は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品（瓶700ml）</th><th>改定前</th><th>改定後（2015年9月1日出荷分から）</th></tr>
              </thead>
              <tbody>
                <tr><td>竹鶴ピュアモルト</td><td>2,290円</td><td>3,000円</td></tr>
                <tr><td><strong>竹鶴17年ピュアモルト</strong></td><td><strong>{yenFmt(TEIKA_OLD)}</strong></td><td><strong>{yenFmt(TEIKA_NEW)}</strong></td></tr>
                <tr><td>竹鶴21年ピュアモルト</td><td>10,410円</td><td>15,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※参考小売価格・消費税別。アサヒビール 2015年5月13日のニュースリリースより（{off.checked_at}確認）。</p>
          <p>
            改定幅は17年で約35%です。リリースでは、大麦・トウモロコシなどの原材料やエネルギーなど、ウイスキー原酒の製造に関わるコストの高騰を理由に挙げています。
            当サイトがアサヒビールのニュースリリース（2016年〜2026年）を確認した範囲では、このあと竹鶴17年の参考小売価格を示したリリースは見つかりませんでした。
            2023年12月19日の価格改定（2024年4月1日から）の対象ブランドに「竹鶴ピュアモルト」はありますが、17年の記載はありません。
          </p>

          <h2 id="souba">2. ヤフオク落札中央値と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを3つの検索語（「竹鶴 17年」「竹鶴17年」「竹鶴 17年 ピュアモルト」）で検索し、重複を除いた{y700?.raw_n}件の出品タイトルを確認しました。
            21年・25年・12年・ノンチルフィルタード・受賞記念ラベルなどが含まれる出品、2本以上のセット、ミニボトル、空箱、「液面低下」「キャップ破れ」「開封済み」などの記載がある出品は除いています。
            IQR（四分位範囲の1.5倍）で外れ値を除いた中央値です。<strong>件数（n）が20件未満の区分は中央値を掲載していません。</strong>
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>中央の半数／範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {[
                  { key: "17-700", name: "竹鶴17年ピュアモルト", spec: "700ml・43%" },
                  { key: "17-180", name: "竹鶴17年ピュアモルト ベビーボトル", spec: "180ml" },
                ].map((r) => {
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
            ※取得日 {fetchedAt}。検索1回あたり最大150件のため、集計期間は終了日の範囲のとおりです。
            これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。
          </p>
          <p>
            700mlの落札額は外れ値を除いて{range(y700)}の範囲に収まっていました。
            {ok(y700) && <>中央値{med("17-700")}は、2015年改定後の参考小売価格（税込換算{yenFmt(TEIKA_NEW_TAX10)}）を約{yenFmt((y700.median as number) - TEIKA_NEW_TAX10)}上回っています。</>}
            出品タイトルの「旧ボトル」「角瓶」「スリムボトル」の表記の有無で、落札額に目立った差は見られませんでした。
            180mlのベビーボトルは{y180?.filtered_n ?? 0}件・{range(y180)}で、20件に満たないため中央値は出していません。
          </p>
          <p>
            定価と落札額の差は、販売時期や在庫の状況で変わります。参考小売価格は2015年時点のメーカーの目安であり、現在の店頭価格や買取額を保証するものではありません。
          </p>

          <h2 id="history">3. アサヒビールの発表でたどる竹鶴17年</h2>
          <ul>
            <li><strong>2011年7月19日</strong>: 「竹鶴ピュアモルト（12年・17年・21年）」のラベルとボトルのデザインを変更し、700mlはスリムな新しい瓶型にすると発表しています。価格はオープン価格です。</li>
            <li><strong>2012年9月10日</strong>: 『ニッカ竹鶴17年ピュアモルト ノンチルフィルタード』（46%・700ml・3,000本）を2012年9月25日に数量限定で発売すると発表しています。同年3月のワールド・ウイスキー・アワード（WWA）2012で竹鶴17年ピュアモルトが世界最高賞を受けたことを受けた商品と説明されています。</li>
            <li><strong>2014年5月13日</strong>: WWA2014で再び最高賞を受けたことを記念し、『竹鶴17年ピュアモルト WWA2014受賞記念ラベル』（43%・700ml）を2014年6月3日から8月末までの期間限定で発売すると発表しています。中味は既存商品と同じです。</li>
            <li><strong>2015年5月13日</strong>: 参考小売価格を{yenFmt(TEIKA_OLD)}から{yenFmt(TEIKA_NEW)}（税別）に改定すると発表しています（2015年9月1日出荷分から）。</li>
            <li><strong>2020年1月16日</strong>: 年数表記のない『竹鶴ピュアモルト』を2020年3月31日にリニューアルすると発表しています（参考小売価格4,000円・税別）。このリリースに17年の記載はありません。</li>
          </ul>
          <p className="text-xs text-warm-gray">
            ※アサヒビールのニュースリリースより（{off.checked_at}確認）。販売者はアサヒビール、製造者はニッカウヰスキーです。
            ニッカウヰスキーの公式サイトは当サイトから取得できなかったため参照していません。竹鶴17年の販売終了を発表したアサヒビールのリリースは見つからなかったため、終売の時期は掲載していません。
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>度数を確認する</strong>: 通常の竹鶴17年は43%です。46%と書かれたボトルは2012年発売のノンチルフィルタードで、別の商品として扱われます。</li>
            <li><strong>ラベルを確認する</strong>: WWA2012・WWA2014の受賞記念ラベルや、2011年以前の旧デザインのボトルがあります。ラベルの表記をそのまま査定の申込みに書き、写真を添えて依頼してください。</li>
            <li><strong>状態を伝える</strong>: 今回の集計では、液面低下・キャップの破れや汚れ・開封済みの記載がある出品を除いています。該当する場合は、掲載額より低くなる可能性があります。保管については<Link href="/articles/whisky-hokan-houhou/" className={linkCls}>ウイスキーの保管方法</Link>にまとめています。</li>
            <li><strong>相見積もり</strong>: 業者ごとに販売先と在庫が異なるため、複数の業者で比べてください。手順は<Link href="/articles/whisky-takaku-uru/" className={linkCls}>ウイスキーを高く売るコツ</Link>と<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。</li>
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
            <li>アサヒビール「<a href={off.asahi_2015_price} className={linkCls} rel="noopener" target="_blank">国産洋酒、輸入洋酒、輸入ワインの価格改定についてのお知らせ</a>」（2015年5月13日・{off.checked_at}確認）</li>
            <li>アサヒビール「<a href={off.asahi_2012_nonchill} className={linkCls} rel="noopener" target="_blank">『ニッカ竹鶴17年ピュアモルト ノンチルフィルタード』新発売</a>」（2012年9月10日・{off.checked_at}確認）</li>
            <li>アサヒビール「<a href={off.asahi_2014_wwa} className={linkCls} rel="noopener" target="_blank">『竹鶴17年ピュアモルトＷＷＡ2014受賞記念ラベル』を発売</a>」（2014年5月13日・{off.checked_at}確認）</li>
            <li>アサヒビール「<a href={off.asahi_2020_renewal} className={linkCls} rel="noopener" target="_blank">『竹鶴ピュアモルト』リニューアル</a>」（2020年1月16日・{off.checked_at}確認）</li>
            <li>アサヒビール「<a href={off.asahi_2023_price} className={linkCls} rel="noopener" target="_blank">国産洋酒・輸入洋酒の一部商品の価格改定について</a>」（2023年12月19日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y700?.query}」。タイトルを目視で確認し、IQR外れ値除去後の中央値を算出。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/taketsuru-17-kaitori/" className={linkCls}>竹鶴17年の買取相場</Link></li>
              <li><Link href="/articles/taketsuru-21-kaitori/" className={linkCls}>竹鶴21年の買取相場</Link></li>
              <li><Link href="/articles/taketsuru-25-kaitori/" className={linkCls}>竹鶴25年の買取相場</Link></li>
              <li><Link href="/articles/taketsuru-kaitori/" className={linkCls}>竹鶴の買取価格（年数別）</Link></li>
              <li><Link href="/articles/miyagikyo-10-teika/" className={linkCls}>宮城峡10年の定価と落札相場</Link></li>
              <li><Link href="/articles/nikka-frontier-teika/" className={linkCls}>ニッカ フロンティアの定価と落札額</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
