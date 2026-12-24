import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-02 新規「宮城峡10年 定価」受け皿（kw-expansion liquorjoy・手書き＝週次再生成の対象外）。
// 定価はアサヒビール 2025/9/9 のリリース（国内の参考小売価格 12,000円 税抜・13,200円 税込／国内9,000本）。
//   同リリースは「延期していましたが、2026年2月3日から数量限定で順次発売」と追記済み（2025/10/6 のシステム障害による発売延期のリリースあり）。
//   2015年以前の宮城峡10年はオープン価格（2011/7/19）で、2015年8月末で販売終了（2015/6/15）。旧ボトルの参考小売価格は確認できず＝書かない。
// ⚠️ 価格はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。出品タイトルを目視で確認した出品だけで集計。
//    fetch-yahoo-medians.py と同じ closedsearch・extract_items・JUNK_RE・ML_RE・IQR・n>=20 の規則（スクリプト本体は未変更）。
//    700ml・45% は新旧ラベルを出品タイトルで区別できないものが大半のため合算し、「旧」「新ラベル/新ボトル」とある出品だけ別に範囲を出す。
//    シングルカスク（蒸溜所限定・55〜59%）は別区分。余市・12年・15年との混在、セット、ミニ、原酒（180ml）は除外。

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
const y700 = Y["10-700"];
const yOld = Y["10-700-old"];
const yNew = Y["10-700-new"];
const yCask = Y["10-cask"];
const fetchedAt = y700?.fetched_at ?? "2026-12-02";

// アサヒビール 2025年9月9日「『シングルモルト宮城峡10年』10月7日数量限定発売」
const TEIKA = 12000; // 国内の参考小売価格（税抜）
const TEIKA_TAX = 13200; // 同（税込）
const ratio = (a: Agg | undefined) => (ok(a) ? ((a.median as number) / TEIKA_TAX).toFixed(2) : null);

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `宮城峡10年の定価は13,200円（税込）｜2026年発売の参考小売価格とヤフオク落札中央値${med("10-700") ?? ""}`,
  description: `シングルモルト宮城峡10年の国内の参考小売価格は12,000円（税抜）・13,200円（税込）です（アサヒビール 2025年9月9日発表・2026年2月3日から数量限定で順次発売）。ヤフオクの落札中央値${med("10-700") ?? "集計中"}（n=${y700?.filtered_n ?? 0}件）との差と、2015年に販売を終えた旧ボトルの扱いを掲載しています。`,
  alternates: { canonical: "/articles/miyagikyo-10-teika/" },
};

const faqs = [
  {
    q: "宮城峡10年の定価はいくらですか？",
    a: `アサヒビールの2025年9月9日のリリースでは、シングルモルト宮城峡10年（700ml・45%）の国内の参考小売価格は${yenFmt(TEIKA)}（税抜）・${yenFmt(TEIKA_TAX)}（税込）と記載されています。販売本数は国内9,000本・海外9,000本です。`,
  },
  {
    q: "宮城峡10年はいつ発売されましたか？",
    a: "2025年9月9日の発表時点の発売日は10月7日でしたが、2025年10月6日のアサヒビールのリリースで、システム障害の影響により発売延期の対象商品に挙げられました。2025年9月9日のリリースには、延期のあと2026年2月3日から数量限定で順次発売すると追記されています。",
  },
  {
    q: "2015年以前の宮城峡10年にも定価はありますか？",
    a: "2011年7月19日のアサヒビールのリリースでは、シングルモルト宮城峡10年（45%・700ml/180ml）の価格はオープン価格と記載されています。参考小売価格は当サイトでは公式の資料で確認できていないため掲載していません。この宮城峡10年は、2015年6月15日の発表どおり2015年8月末で販売を終えています。",
  },
  {
    q: "宮城峡10年はヤフオクで定価より高く売れますか？",
    a: ok(y700)
      ? `当サイトの集計では、出品タイトルに700ml（または容量の記載なし）とある宮城峡10年のヤフオク落札中央値は${med("10-700")}で（n=${y700.filtered_n}件・取得日 ${fetchedAt}）、税込の参考小売価格${yenFmt(TEIKA_TAX)}の約${ratio(y700)}倍です。新旧ラベルを区別できない出品が多いため、合算した値です。`
      : "落札データの件数が20件に満たないため、中央値は掲載していません。",
  },
  {
    q: "シングルカスクの宮城峡10年は別の商品ですか？",
    a: `出品タイトルに「シングルカスク」とある宮城峡10年は、蒸溜年（例: 2009-2019）と度数（55〜59%）がボトルごとに異なり、今回${yCask?.filtered_n ?? 0}件の落札がありました。中央値は${med("10-cask") ?? "データ不足"}で、通常の宮城峡10年とは別の価格帯です。販売場所や当時の価格は当サイトでは公式の資料で確認できていないため掲載していません。`,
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
  { id: "teika", label: "1. 宮城峡10年の定価（参考小売価格）" },
  { id: "souba", label: "2. ヤフオク落札中央値と定価の差" },
  { id: "old", label: "3. 2015年までの宮城峡10年（旧ボトル）" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

const rows: { key: string; name: string; spec: string }[] = [
  { key: "10-700", name: "シングルモルト宮城峡10年（新旧ラベル合算）", spec: "700ml・45%" },
  { key: "10-700-old", name: "うち出品タイトルに「旧」とあるもの", spec: "700ml・45%" },
  { key: "10-700-new", name: "うち出品タイトルに「新ラベル」「新ボトル」とあるもの", spec: "700ml・45%" },
  { key: "10-cask", name: "シングルカスクモルト宮城峡10年", spec: "700ml・750ml・55〜59%" },
];

export default function Miyagikyo10TeikaPage() {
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
            <li><span className="text-foreground">宮城峡10年 定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">宮城峡10年の定価｜参考小売価格13,200円（税込）とヤフオク落札中央値の差</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>シングルモルト宮城峡10年（700ml・45%）の国内の参考小売価格は<strong>{yenFmt(TEIKA)}（税抜）・{yenFmt(TEIKA_TAX)}（税込）</strong>です（アサヒビール 2025年9月9日発表）。</li>
              <li>システム障害による発売延期のあと、<strong>2026年2月3日から数量限定（国内9,000本）</strong>で順次発売されています。</li>
              {ok(y700) && <li>ヤフオクの落札中央値は<strong>{med("10-700")}</strong>です（n={y700.filtered_n}件・中央の半数は{yenFmt(y700.q1 as number)}〜{yenFmt(y700.q3 as number)}）。税込の参考小売価格の約{ratio(y700)}倍です。</li>}
              <li>掲載している落札額は<strong>落札された市場価格</strong>です。業者の買取額はここから手数料等を引いた水準になります。</li>
            </ul>
          </div>

          <div className="bg-cream/40 border border-amber/40 rounded-xl p-4 my-5 not-prose">
            <p className="text-sm text-ink">年数表記のない宮城峡は <Link href="/articles/miyagikyo-nv-kaitori/" className="text-amber-dark underline font-bold">宮城峡NV（ノンエイジ）の買取価格</Link>、12年は <Link href="/articles/miyagikyo-12-kaitori/" className="text-amber-dark underline font-bold">宮城峡12年の買取相場</Link> をご覧ください。</p>
          </div>

          <div className="bg-cream/40 border border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-semibold text-ink mb-2">目次</p>
            <ul className="text-sm space-y-1 list-disc list-inside text-warm-gray">
              {tocItems.map((t) => (
                <li key={t.id}><a href={`#${t.id}`} className={linkCls}>{t.label}</a></li>
              ))}
            </ul>
          </div>

          <h2 id="teika">1. 宮城峡10年の定価（参考小売価格）</h2>
          <p>
            アサヒビールは2025年9月9日、ニッカウヰスキーが製造する『シングルモルト宮城峡10年』を数量限定で発売すると発表しました。
            リリースの商品概要は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>容器・容量</th><td>瓶700ml</td></tr>
                <tr><th>アルコール分</th><td>45%</td></tr>
                <tr><th>国内の参考小売価格</th><td><strong>{yenFmt(TEIKA)}（税抜）・{yenFmt(TEIKA_TAX)}（税込）</strong></td></tr>
                <tr><th>販売本数</th><td>国内9,000本・海外9,000本</td></tr>
                <tr><th>発売日</th><td>当初 2025年10月7日 → 延期のあと 2026年2月3日から数量限定で順次発売</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※アサヒビール 2025年9月9日・2025年10月6日のニュースリリースより（{off.checked_at}確認）。</p>
          <p>
            リリースでは、仙台宮城峡蒸溜所で10年以上熟成した原酒を使ったシングルモルトで、リンゴやシトラスを思わせるフルーティーな香りと、ほのかに甘いバニラの香りが特徴と説明されています。
            ラベルには和紙を使い、キャップシールとラベルの一部に深緑色を使っています。2015年以前のボトルとはラベルが異なるため、新旧の区別はラベルの素材と色で確認できます。
          </p>

          <h2 id="souba">2. ヤフオク落札中央値と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを3つの検索語（「宮城峡 10年」「宮城峡10年」「シングルモルト宮城峡 10年」）で検索し、重複を除いた{y700?.raw_n}件の出品タイトルを確認しました。
            余市・12年・15年が含まれる出品、2本以上のセット、ミニボトル・180ml、蒸溜所限定の原酒、空箱、「液面低下」などの記載がある出品は除き、シングルカスクは別の区分にしています。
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
            ※取得日 {fetchedAt}。検索1回あたり最大150件のため、区分ごとに集計期間が異なります（終了日の範囲を参照）。
            これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。
          </p>
          <p>
            700mlの出品の大半は、タイトルだけでは2026年発売のボトルか2015年以前のボトルかを区別できません。このため中央値は新旧を合算した値です。
            タイトルに「旧」とある出品は{yOld?.filtered_n ?? 0}件・{range(yOld)}、「新ラベル」「新ボトル」とある出品は{yNew?.filtered_n ?? 0}件・{range(yNew)}で、旧ボトルのほうが高く落札される傾向が見られます（いずれも20件未満のため中央値なし）。
            {ok(y700) && <>合算の中央値{med("10-700")}は、税込の参考小売価格{yenFmt(TEIKA_TAX)}を約{yenFmt((y700.median as number) - TEIKA_TAX)}上回っています。</>}
          </p>

          <h2 id="old">3. 2015年までの宮城峡10年（旧ボトル）</h2>
          <ul>
            <li><strong>2011年のラベル変更</strong>: アサヒビールは2011年7月19日、「シングルモルト宮城峡（10年・12年・15年）」のラベルを「MIYAGIKYO」とローマ字表記をわかりやすくした国内・輸出共通のものに変え、700mlはスリムな新しい瓶型にすると発表しています。宮城峡10年は45%・700ml/180mlで、価格はオープン価格です。</li>
            <li><strong>2015年8月末で販売終了</strong>: 2015年6月15日のリリースで、熟成年数を表さない『シングルモルト宮城峡』の発売（2015年9月1日）にあわせ、「シングルモルト宮城峡10年・12年・15年」を2015年8月末で販売終了すると発表しています。</li>
            <li><strong>2026年の再発売</strong>: 2025年9月9日の発表で、熟成年数表記のある宮城峡が再び発売されることになりました。新しい宮城峡10年は和紙のラベルで、旧ボトルとは見た目が異なります。</li>
          </ul>
          <p className="text-xs text-warm-gray">
            ※アサヒビールのニュースリリースより（{off.checked_at}確認）。販売者はアサヒビール、製造者はニッカウヰスキーです。
            ニッカウヰスキーの公式サイトは当サイトから取得できなかったため参照していません。
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>新旧を確認する</strong>: 和紙のラベルとキャップシールの深緑色が2026年発売のボトルの特徴です。2011〜2015年に出荷されたボトルは「MIYAGIKYO」のローマ字表記のラベルです。査定の申込みでは、どちらのボトルかをラベルの写真で示してください。</li>
            <li><strong>度数を確認する</strong>: 通常の宮城峡10年は45%です。55〜59%と書かれたボトルはシングルカスクで、別の価格帯です。</li>
            <li><strong>状態を伝える</strong>: 今回の集計では、液面低下・汚れ・開封済みの記載がある出品を除いています。保管については<Link href="/articles/whisky-hokan-houhou/" className={linkCls}>ウイスキーの保管方法</Link>にまとめています。</li>
            <li><strong>相見積もり</strong>: 業者ごとに販売先と在庫が異なるため、複数の業者で比べてください。手順は<Link href="/articles/whisky-takaku-uru/" className={linkCls}>ウイスキーを高く売るコツ</Link>にまとめています。</li>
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
            <li>アサヒビール「<a href={off.asahi_2025_0909} className={linkCls} rel="noopener" target="_blank">『シングルモルト宮城峡10年』10月7日数量限定発売</a>」（2025年9月9日・発売延期後の追記を含む・{off.checked_at}確認）</li>
            <li>アサヒビール「<a href={off.asahi_2025_1006} className={linkCls} rel="noopener" target="_blank">アサヒビール全6工場稼働・一部出荷再開および新商品発売延期のお知らせ</a>」（2025年10月6日・{off.checked_at}確認）</li>
            <li>アサヒビール「<a href={off.asahi_2015_0615} className={linkCls} rel="noopener" target="_blank">『シングルモルト余市』『シングルモルト宮城峡』新発売</a>」（2015年6月15日・{off.checked_at}確認）</li>
            <li>アサヒビール「<a href={off.asahi_2011_0719} className={linkCls} rel="noopener" target="_blank">『竹鶴21年ピュアモルトWWA2011受賞記念ラベル』発売 同時に、モルトウイスキーシリーズのラベル・ボトルデザインをリニューアル</a>」（2011年7月19日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y700?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の中央値を算出。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/miyagikyo-nv-kaitori/" className={linkCls}>宮城峡NV（ノンエイジ）の買取価格</Link></li>
              <li><Link href="/articles/miyagikyo-12-kaitori/" className={linkCls}>宮城峡12年の買取相場</Link></li>
              <li><Link href="/articles/miyagikyo-15-kaitori/" className={linkCls}>宮城峡15年の買取相場</Link></li>
              <li><Link href="/articles/yoichi-10-kaitori/" className={linkCls}>余市10年の買取相場</Link></li>
              <li><Link href="/articles/taketsuru-17-teika/" className={linkCls}>竹鶴17年の定価と落札相場</Link></li>
              <li><Link href="/articles/nikka-frontier-teika/" className={linkCls}>ニッカ フロンティアの定価と落札額</Link></li>
              <li><Link href="/articles/miyagikyo-peated/" className={linkCls}>宮城峡 ピーテッド（2021年限定）の定価と落札額</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
