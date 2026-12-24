import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-06 新規「宮城峡 ピーテッド」受け皿（kw-expansion whisky777・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格はアサヒビールの PR TIMES リリース（2021/7/21）の「商品概要」のみ：
//   NIKKA DISCOVERY シリーズ第1弾『シングルモルト宮城峡 ピーテッド』＝700ml・48%・参考小売価格 20,000円（税抜）/22,000円（税込）・2021/9/28 発売・各10,000本。
//   同時発売の『シングルモルト余市 ノンピーテッド』（47%）は比較とセット出品の説明にだけ使う（主役は宮城峡 ピーテッド）。
//   「宮城峡 2012 ピーテッド」等の別商品は対象外。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。単品14件・2本セット10件＝n<20 のため中央値は出さない。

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
type SetRow = { price: number; end_date: string; title: string };

const Y = data.yahoo as unknown as Record<string, Agg>;
const S = data.set as unknown as { label: string; query: string; fetched_at: string; rows: SetRow[] };
const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const y = Y["700"];
const fetchedAt = y?.fetched_at ?? "2026-12-06";
const setPrices = S.rows.map((r) => r.price);
const setLo = setPrices.length ? Math.min(...setPrices) : null;
const setHi = setPrices.length ? Math.max(...setPrices) : null;
const setEnds = S.rows.map((r) => r.end_date).sort();

const P_EX = 20000; // 参考小売価格（税抜）
const P_IN = 22000; // 参考小売価格（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "宮城峡 ピーテッドの定価｜2021年限定・参考小売価格22,000円（税込）とヤフオクの落札額",
  description: `シングルモルト宮城峡 ピーテッドは、NIKKA DISCOVERYシリーズ第1弾として2021年9月に1万本限定で発売されました。参考小売価格は700ml・48%で20,000円（税抜）。ヤフオクの落札額（単品${range(y)}）と比べています。`,
  alternates: { canonical: "/articles/miyagikyo-peated/" },
};

const faqs = [
  {
    q: "宮城峡 ピーテッドの定価はいくらですか？",
    a: `アサヒビールが2021年7月21日に発表したリリースでは、『シングルモルト宮城峡 ピーテッド』（700ml・48%）の参考小売価格は${yenFmt(P_EX)}（税抜）、${yenFmt(P_IN)}（税込）です。`,
  },
  {
    q: "何本発売されましたか？",
    a: "販売数量は各10,000本と発表されています。同時に発売された『シングルモルト余市 ノンピーテッド』も同じく10,000本です。",
  },
  {
    q: "通常の宮城峡と何が違いますか？",
    a: "通常の宮城峡は華やかで軽やかな味わいですが、宮城峡 ピーテッドはあえてピーテッドモルト原酒だけで造った限定品です。リリースでは、レーズンやドライチェリーの甘さと軽快なピート感が特徴と説明されています。瓶は通年品のスモーク瓶ではなく透明瓶です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（取得日 ${fetchedAt}）では、単品の落札額は${range(y)}（${y?.filtered_n ?? 0}件）、余市 ノンピーテッドとの2本セットは${setLo !== null && setHi !== null ? `${yenFmt(setLo)}〜${yenFmt(setHi)}` : "—"}（${S.rows.length}件）でした。いずれも20件に満たないため中央値は出していません。`,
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
  { id: "teika", label: "1. 宮城峡 ピーテッドの定価（参考小売価格）" },
  { id: "discovery", label: "2. NIKKA DISCOVERYシリーズ第1弾とは" },
  { id: "souba", label: "3. ヤフオクの落札額（単品・2本セット）" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function MiyagikyoPeatedPage() {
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
            <li><span className="text-foreground">宮城峡 ピーテッド</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">宮城峡 ピーテッドの定価｜2021年発売の限定品の参考小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>シングルモルト宮城峡 ピーテッドの参考小売価格は<strong>700ml・48%で{yenFmt(P_EX)}（税抜）・{yenFmt(P_IN)}（税込）</strong>です（2021年7月21日 アサヒビール発表）。</li>
              <li>NIKKA DISCOVERYシリーズ第1弾として、2021年9月28日に<strong>10,000本限定</strong>で発売されました。</li>
              <li>ヤフオクの単品の落札額は<strong>{range(y)}</strong>（{y?.filtered_n ?? 0}件）で、税込の参考小売価格を下回っています（20件未満のため範囲のみ）。</li>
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

          <h2 id="teika">1. 宮城峡 ピーテッドの定価（参考小売価格）</h2>
          <p>
            アサヒビールは2021年7月21日、ニッカウヰスキーが製造する『シングルモルト宮城峡 ピーテッド』と『シングルモルト余市 ノンピーテッド』を、9月28日から全国で数量限定発売すると PR TIMES で発表しました。商品概要の記載は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>参考小売価格（税抜／税込）</th><th>販売数量</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>シングルモルト宮城峡 ピーテッド</strong></td><td>700ml・48%</td><td>{yenFmt(P_EX)}／{yenFmt(P_IN)}</td><td>10,000本</td></tr>
                <tr><td>シングルモルト余市 ノンピーテッド（同時発売）</td><td>700ml・47%</td><td>{yenFmt(P_EX)}／{yenFmt(P_IN)}</td><td>10,000本</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※アサヒビール「～2024年ニッカウヰスキー創業90周年に向けた“NIKKA DISCOVERYシリーズ”第1弾商品～『シングルモルト余市 ノンピーテッド』『シングルモルト宮城峡 ピーテッド』9月28日 数量限定発売」（2021年7月21日・PR TIMES）より（{off.checked_at}確認）。発売日は2021年9月28日、発売地域は全国です。
          </p>
          <p>
            2本は同じ参考小売価格で、違いは度数（宮城峡 48%・余市 47%）と原酒の造り分けです。業務用を中心に展開し、海外では欧州を中心に販売する予定と案内されていました。
          </p>

          <h2 id="discovery">2. NIKKA DISCOVERYシリーズ第1弾とは</h2>
          <p>
            NIKKA DISCOVERYシリーズは、2024年のニッカウヰスキー創業90周年に向けて、ウイスキーの多様性や意外性を「発見する」ことをテーマにした限定シリーズです。2021年の第1弾は「原材料の違いがもたらす個性」に焦点を当てました。
          </p>
          <p>
            宮城峡は本来、華やかで軽やかな味わいのシングルモルトです。宮城峡 ピーテッドはそこをあえてピーテッドモルト原酒だけで造り、宮城峡らしい華やかさにピートと芳醇な甘み、しっかりしたボディ感を加えたと説明されています。
            反対に、ピートの効いた余市をノンピーテッド原酒だけで造ったのが余市 ノンピーテッドで、2本は対になる企画です。
            パッケージには通年品のスモーク瓶ではなく透明瓶が使われており、ラベルの「宮城峡」のロゴとあわせて、通常品と見分ける目印になります。
          </p>

          <h2 id="souba">3. ヤフオクの落札額（単品・2本セット）</h2>
          <p>
            ヤフオクの落札済みオークションを2つの検索語（「宮城峡 ピーテッド」「宮城峡ピーテッド」）で検索し、重複を除いた{y?.raw_n}件の出品タイトルを確認しました。
            「宮城峡 2012 ピーテッド」と表記された出品、アロマティックイーストなど他の限定品とのセット、6本セットは除いています。単品と、余市 ノンピーテッドとの2本セットを分けて数えました。
            <strong>どちらも件数が20件に満たないため、中央値は掲載せず範囲だけを示します。</strong>
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>区分</th><th>件数</th><th>落札額の範囲</th><th>参考小売価格（税込）との比較</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>宮城峡 ピーテッド 単品</strong>（700ml）</td>
                    <td>n={y.filtered_n}件</td>
                    <td>{range(y)}</td>
                    <td>{y.min && y.max ? `${Math.round((y.min / P_IN) * 100)}〜${Math.round((y.max / P_IN) * 100)}%` : "—"}</td>
                    <td>{fmtDate(y.end_date_from)}〜{fmtDate(y.end_date_to)}</td>
                  </tr>
                )}
                {setLo !== null && setHi !== null && (
                  <tr>
                    <td><strong>余市 ノンピーテッドとの2本セット</strong></td>
                    <td>n={S.rows.length}件</td>
                    <td>{yenFmt(setLo)}〜{yenFmt(setHi)}</td>
                    <td>{`${Math.round((setLo / (P_IN * 2)) * 100)}〜${Math.round((setHi / (P_IN * 2)) * 100)}%`}（2本分{yenFmt(P_IN * 2)}に対して）</td>
                    <td>{fmtDate(setEnds[0])}〜{fmtDate(setEnds[setEnds.length - 1])}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大150件です。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。比較の割合は当サイトの計算です。
          </p>
          <p>
            単品の落札額は最も高いものでも{y?.max ? yenFmt(y.max) : "—"}で、税込の参考小売価格{yenFmt(P_IN)}を下回っていました。
            余市 ノンピーテッドとの2本セットは{setLo !== null ? yenFmt(setLo) : "—"}〜{setHi !== null ? yenFmt(setHi) : "—"}で、2本分の参考小売価格（税込{yenFmt(P_IN * 2)}）を下回っています。
            セットには余市 ノンピーテッドの価値も含まれるため、2で割った額を宮城峡 ピーテッド単品の相場とみなすことはできません。
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>年号と度数を伝える</strong>: ラベルの「2021」と度数（48%）を伝えると、「2012」と表記された出品など別の商品と区別できます。</li>
            <li><strong>余市 ノンピーテッドと一緒に持っている場合</strong>: ヤフオクでは2本セットでの出品も見られます。セットで売るか別々に売るかで額が変わるため、査定の際は両方の見積もりを依頼してください。</li>
            <li><strong>通常の宮城峡の相場</strong>: 年数表記のない宮城峡は<Link href="/articles/miyagikyo-nv-kaitori/" className={linkCls}>宮城峡の買取価格</Link>、10年は<Link href="/articles/miyagikyo-10-teika/" className={linkCls}>宮城峡10年の定価と落札相場</Link>にまとめています。</li>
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
            <li>アサヒビール「<a href={off.asahi_2021_07} className={linkCls} rel="noopener" target="_blank">～2024年ニッカウヰスキー創業90周年に向けた“NIKKA DISCOVERYシリーズ”第1弾商品～『シングルモルト余市 ノンピーテッド』『シングルモルト宮城峡 ピーテッド』9月28日 数量限定発売</a>」（2021年7月21日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、単品はIQR外れ値除去後の値、2本セットは該当する全件を集計。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/miyagikyo-nv-kaitori/" className={linkCls}>宮城峡の買取価格</Link></li>
              <li><Link href="/articles/miyagikyo-10-teika/" className={linkCls}>宮城峡10年の定価と落札相場</Link></li>
              <li><Link href="/articles/nikka-frontier-teika/" className={linkCls}>ニッカ フロンティアの定価と落札相場</Link></li>
              <li><Link href="/articles/yoichi-nv-kaitori/" className={linkCls}>余市の買取価格</Link></li>
              <li><Link href="/articles/yoichi-non-peated/" className={linkCls}>余市 ノンピーテッドの定価と落札額</Link></li>
              <li><Link href="/articles/gaiaflow-blended-m/" className={linkCls}>ガイアフロー ブレンデッドMの定価と落札額</Link></li>
              <li><Link href="/articles/yoichi-aromatic-yeast/" className={linkCls}>余市・宮城峡 アロマティックイーストの定価と落札相場</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
