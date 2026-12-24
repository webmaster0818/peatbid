import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-08 新規「ニッカ ザ グレーン 定価」受け皿（kw-expansion whisky777・20時の回・手書き＝週次再生成の対象外）。
// 価格はアサヒビールの PR TIMES リリース 000000998.000016166（2023/2/28）の【商品概要】のみ：
//   NIKKA DISCOVERY シリーズ第3弾『ニッカ ザ・グレーン』＝瓶700ml・48%・参考小売価格 12,000円（税別）/13,200円（税込）・
//   2023/3/28 発売・国内10,000本・海外10,000本・発売地域 全国・飲食店中心の業務用展開・海外は欧州中心。
//   西宮工場（1963年カフェ式連続式蒸溜機導入・1999年宮城峡へ移設）・宮城峡・門司工場・さつま司蒸溜蔵の4拠点のグレーン原酒をブレンド（同リリース）。
//   比較：第1弾 余市ノンピーテッド／宮城峡ピーテッド（2021・20,000円税抜）・第2弾 アロマティックイースト（2022・20,000円税抜）＝既存ページの出典どおり。
//   2023年以外の版は確認できず＝「2023年発売の版」として書く。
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
const fetchedAt = y?.fetched_at ?? "2026-12-08";

const P_EX = 12000; // 参考小売価格（税別）
const P_IN = 13200; // 参考小売価格（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `ニッカ ザ・グレーンの定価｜2023年限定・参考小売価格13,200円（税込）とヤフオク落札中央値${med ?? ""}`,
  description: `ニッカ ザ・グレーンは NIKKA DISCOVERY シリーズ第3弾として2023年3月28日に発売されました。700ml・48%で参考小売価格12,000円（税別）／13,200円（税込）、国内10,000本。ヤフオクの落札中央値（${med ?? "集計中"}）と比べています。`,
  alternates: { canonical: "/articles/nikka-the-grain-teika/" },
};

const faqs = [
  {
    q: "ニッカ ザ・グレーンの定価はいくらですか？",
    a: `アサヒビールが2023年2月28日に発表したリリースでは、『ニッカ ザ・グレーン』（700ml・48%）の参考小売価格は${yenFmt(P_EX)}（税別）、${yenFmt(P_IN)}（税込）です。リリースには「参考小売価格は単なる参考価格であり、酒販店様の小売価格設定を拘束するものではありません」と記載されています。`,
  },
  {
    q: "発売日と本数は？",
    a: "2023年3月28日に全国で数量限定発売され、本数は国内10,000本・海外10,000本です。飲食店を中心とした業務用での展開が予定され、海外では欧州を中心に販売するとされていました。",
  },
  {
    q: "カフェグレーンとの違いは何ですか？",
    a: "リリースによると、ザ・グレーンは西宮工場と宮城峡蒸溜所で蒸溜したグレーンウイスキーに、門司工場とさつま司蒸溜蔵で新たに蒸溜したグレーン原酒を加え、4拠点の原酒をブレンドした限定品です。ライ麦由来の爽やかでコクのある味わいと説明されています。",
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
  { id: "teika", label: "1. ザ・グレーンの定価（参考小売価格）" },
  { id: "genshu", label: "2. 4拠点のグレーン原酒" },
  { id: "souba", label: "3. ヤフオクの落札中央値と定価の差" },
  { id: "discovery", label: "4. NIKKA DISCOVERYシリーズの価格比較" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function NikkaTheGrainTeikaPage() {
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
            <li><span className="text-foreground">ニッカ ザ・グレーンの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ニッカ ザ・グレーンの定価｜2023年発売の限定品の参考小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>ニッカ ザ・グレーンの参考小売価格は<strong>700ml・48%で{yenFmt(P_EX)}（税別）・{yenFmt(P_IN)}（税込）</strong>です（2023年2月28日 アサヒビール発表）。</li>
              <li>NIKKA DISCOVERYシリーズ第3弾として、2023年3月28日に<strong>国内10,000本限定</strong>で発売されました。</li>
              {med && y && <li>ヤフオクの落札中央値は<strong>{med}</strong>（n={y.filtered_n}件）で、税込の参考小売価格を下回っています。</li>}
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

          <h2 id="teika">1. ザ・グレーンの定価（参考小売価格）</h2>
          <p>
            『ニッカ ザ・グレーン』は、アサヒビールが2023年2月28日に PR TIMES で発表した限定品です。リリースの【商品概要】を表にまとめました。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>ニッカ ザ・グレーン（NIKKA THE GRAIN）</td></tr>
                <tr><th>品目</th><td>ウイスキー</td></tr>
                <tr><th>容器・容量・度数</th><td>瓶 700ml・48%</td></tr>
                <tr><th>参考小売価格</th><td>{yenFmt(P_EX)}（税別）／{yenFmt(P_IN)}（税込）</td></tr>
                <tr><th>数量</th><td>国内 10,000本／海外 10,000本</td></tr>
                <tr><th>発売日・地域</th><td>2023年3月28日・全国</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※アサヒビール 2023年2月28日のリリース（PR TIMES）より（{off.checked_at}確認）。発売時の価格です。2023年以外に発売された版は、当サイトでは確認できていません。
          </p>

          <h2 id="genshu">2. 4拠点のグレーン原酒</h2>
          <p>
            リリースによると、ニッカウヰスキーは1963年にグレーンウイスキーの製造を目的として「カフェ式連続式蒸溜機」を西宮工場に導入し（1999年に宮城峡蒸溜所へ移設）、2023年で60周年を迎えました。
            これを機に、同社が持つ「グレーンウイスキーの多様性」に着目して開発されたのがザ・グレーンです。
          </p>
          <p>
            西宮工場・宮城峡蒸溜所で蒸溜したグレーンウイスキーに、主に本格焼酎を造っている門司工場とさつま司蒸溜蔵で新たに蒸溜したグレーン原酒を加えています。
            ラベルの4段の市松模様は、4拠点の原酒を調和させたことを表すと説明されています。
            味わいは、甘く香ばしい穀物の香りと、ライ麦由来の爽やかでコクのある味わい、ビターでスイートな余韻と紹介されています。
          </p>

          <h2 id="souba">3. ヤフオクの落札中央値と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「ニッカ ザ グレーン」「ニッカ ザ・グレーン」「NIKKA THE GRAIN」で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            ザ・グレーンの700ml単品だけを数え、カフェグレーン・フロム・ザ・バレル・ザ・ニッカ 12年などの別商品、セット出品は除いています。外れ値はIQR（四分位範囲の1.5倍）で除きました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>ニッカ ザ・グレーン</strong>（700ml・48%）</td>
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
          {y && ok(y) && y.max && (
            <p>
              落札中央値（{med}）は、税込の参考小売価格（{yenFmt(P_IN)}）の約{Math.round(((y.median as number) / P_IN) * 100)}%でした。
              外れ値を除いた範囲の上限（{yenFmt(y.max)}）も、税別の参考小売価格（{yenFmt(P_EX)}）を下回っています。
              国内1万本の限定品ですが、集計した範囲では税込の参考小売価格を上回る取引は確認できませんでした。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取業者の査定額を比べることをおすすめします。
            </p>
          )}

          <h2 id="discovery">4. NIKKA DISCOVERYシリーズの価格比較</h2>
          <p>当サイトで定価を掲載している NIKKA DISCOVERY シリーズを、アサヒビールのリリースの参考小売価格（税抜・税別）で並べました。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>発売</th><th>商品</th><th>容量・度数</th><th>参考小売価格（税抜）</th></tr>
              </thead>
              <tbody>
                <tr><td>2021年9月（第1弾）</td><td><Link href="/articles/yoichi-non-peated/" className={linkCls}>シングルモルト余市 ノンピーテッド</Link></td><td>700ml・47%</td><td>20,000円</td></tr>
                <tr><td>2021年9月（第1弾）</td><td><Link href="/articles/miyagikyo-peated/" className={linkCls}>シングルモルト宮城峡 ピーテッド</Link></td><td>700ml・48%</td><td>20,000円</td></tr>
                <tr><td>2022年9月（第2弾）</td><td><Link href="/articles/yoichi-aromatic-yeast/" className={linkCls}>余市／宮城峡 アロマティックイースト</Link></td><td>700ml・48%／47%</td><td>各20,000円</td></tr>
                <tr><td>2023年3月（第3弾）</td><td>ニッカ ザ・グレーン（このページ）</td><td>700ml・48%</td><td>12,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※各ページの出典（アサヒビールのリリース）に記載された発表時の価格です。</p>
          <p>
            シリーズの中で、ザ・グレーンは唯一のグレーンウイスキーで、参考小売価格もシングルモルトの各商品より8,000円低い設定でした。
            ニッカの定番品の相場は<Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link>にまとめています。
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
            <li>アサヒビール「<a href={off.asahi_2023_0228} className={linkCls} rel="noopener" target="_blank">『ニッカ ザ・グレーン』 3月28日 数量限定発売</a>」（2023年2月28日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/yoichi-aromatic-yeast/" className={linkCls}>余市 アロマティックイーストの定価</Link></li>
              <li><Link href="/articles/nikka-frontier-teika/" className={linkCls}>ニッカ フロンティアの定価</Link></li>
              <li><Link href="/articles/the-nikka-limited-2025/" className={linkCls}>ザ・ニッカ リミテッド 2025</Link></li>
              <li><Link href="/articles/hinomaru-whisky-hitachino-teika/" className={linkCls}>日の丸ウイスキー 常陸野の定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
