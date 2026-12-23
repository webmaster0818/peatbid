import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-23 新規「沖縄BLUE ウイスキー」の受け皿（kw-expansion queue・12/22 宣言の既定案A＝発売時と現行の両方を公式で確認できたため併記）。手書き＝週次再生成の対象外。
// 発売時：久米仙酒造 PR TIMES 12.89081（2023/5/2・59度・希望小売価格 8,800円税込）／13.89081（2023/5/11・43度 4,950円・8年 10,780円＝希望小売価格税込）／DreamNews 0000247749（8年 750ml・通販限定販売価格 12,000円税込送料込・2021/11/1）。
// 現行：公式オンラインショップの販売価格（59度 11,000円・8年 13,200円は送料無料）。⚠️ 現行は「希望小売価格」の表示ではない＝必ず「公式ショップの販売価格」と書く。
// ⚠️ 落札は 700ml の表記がある1本の出品だけ・全区分 n<20＝範囲のみ。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

type Row = { name: string; launch: number; now: number; note: string; src: string };
const rows: Row[] = [
  { name: "59度 カスクストレングス", launch: 8800, now: 11000, note: "送料無料・ショットグラス付き", src: off.s59 },
  { name: "8年 40度", launch: 10780, now: 13200, note: "送料無料", src: off.s8 },
  { name: "43度", launch: 4950, now: 5500, note: "—", src: off.s43 },
];

export const metadata: Metadata = {
  title: "沖縄 ISLAND BLUE（沖縄BLUE）ウイスキーの定価｜59度は8,800円→11,000円・8年・43度の価格",
  description: "久米仙酒造のウイスキー「沖縄 ISLAND BLUE」（旧表記 沖縄BLUE）の価格を、プレスリリースの希望小売価格と公式オンラインショップの現在の販売価格で並べました。59度は8,800円から11,000円、8年は13,200円、43度は5,500円（税込）です。ヤフオクの落札額も載せています。",
  alternates: { canonical: "/articles/okinawa-island-blue-teika/" },
};

const faqs = [
  {
    q: "沖縄 ISLAND BLUE 59度の定価はいくらですか？",
    a: "久米仙酒造のプレスリリースでは、2023年4月24日の発売時の希望小売価格は8,800円（税込・700ml）でした。2026年12月23日時点の公式オンラインショップの販売価格は11,000円（税込・送料無料・ショットグラス付き）です。",
  },
  {
    q: "沖縄BLUEと沖縄 ISLAND BLUEは同じウイスキーですか？",
    a: "どちらも久米仙酒造のライスウイスキーのブランド名です。2023年5月のプレスリリースでは「沖縄BLUE」、2024年6月のプレスリリースと現在の公式オンラインショップでは「沖縄 ISLAND BLUE」と表記されています。",
  },
  {
    q: "8年と43度の価格は？",
    a: "2026年12月23日時点の公式オンラインショップでは、8年 40度（700ml）が13,200円、43度（700ml）が5,500円です（いずれも税込）。2023年5月のプレスリリースの希望小売価格は、8年が10,780円、43度が4,950円（税込）でした。",
  },
  {
    q: "原材料は何ですか？",
    a: "公式オンラインショップの商品ページでは、59度・8年・43度の原材料は、いずれもグレーンとモルトと記載されています。久米仙酒造は、お米を原料としたライスウイスキーと説明しています。",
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
  { id: "teika", label: "1. 発売時の希望小売価格と現在の販売価格" },
  { id: "about", label: "2. 沖縄 ISLAND BLUEの種類" },
  { id: "souba", label: "3. ヤフオクでの落札額" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function OkinawaIslandBlueTeikaPage() {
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
            <li><span className="text-foreground">沖縄 ISLAND BLUEの価格</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">沖縄 ISLAND BLUE（沖縄BLUE）ウイスキーの定価｜2023年の希望小売価格と現在の公式ショップ価格</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>59度 カスクストレングス（700ml）は、2023年4月の発売時の希望小売価格が8,800円、現在の公式オンラインショップの販売価格が11,000円</strong>です（いずれも税込）。</li>
              <li>8年 40度（700ml）は13,200円、43度（700ml）は5,500円で販売されています（税込）。</li>
              <li>現在の価格は、製造元の久米仙酒造の公式オンラインショップの販売価格です。希望小売価格としての表示ではありません（{off.checked_at}確認）。</li>
              <li>ヤフオクの落札は59度が{Y.rows[0].n}件・{yenFmt(Y.rows[0].min)}〜{yenFmt(Y.rows[0].max)}で、件数が少ないため中央値は出していません。</li>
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

          <h2 id="teika">1. 発売時の希望小売価格と現在の販売価格</h2>
          <p>
            沖縄 ISLAND BLUEは、沖縄県那覇市の泡盛メーカー、久米仙酒造のライスウイスキーです。同社が2023年5月のプレスリリースで示した希望小売価格と、現在の公式オンラインショップの販売価格を並べると次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>2023年5月の希望小売価格（税込）</th><th>現在の公式ショップの販売価格（税込）</th><th>差</th><th>現在の販売条件</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name}>
                    <td><a href={r.src} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{yenFmt(r.launch)}</td>
                    <td>{yenFmt(r.now)}</td>
                    <td>+{yenFmt(r.now - r.launch)}</td>
                    <td>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※現在の価格は久米仙酒造オンラインショップの700mlの販売価格です（{off.checked_at}確認）。希望小売価格とは表示されておらず、送料や付属品の条件も異なるため、差は値上げ額そのものではありません。8年と43度の2023年5月のプレスリリースには容量の記載がありません。
          </p>
          <p>
            59度は2023年4月24日に発売され、久米仙酒造の発表では初回の200本が予約開始から24時間で完売しました。2024年6月のプレスリリースでも販売価格は8,800円（税込）でしたが、2026年8月に製造本数1,400本限定での再販が案内され、現在の公式オンラインショップでは11,000円です。
          </p>
          <p>
            8年は2021年11月1日に一般販売が始まった、ブランドで最初の商品です。当時は750mlで、通販限定の販売価格は12,000円（税込・送料込）でした。現在販売されているのは700mlで、容量が異なります。
          </p>

          <h2 id="about">2. 沖縄 ISLAND BLUEの種類</h2>
          <ul>
            <li><strong>59度 カスクストレングス</strong>: ホワイトオークの新樽で熟成した原酒を、加水せずに瓶詰めしたもの</li>
            <li><strong>8年 40度</strong>: バーボン樽での熟成、泡盛古酒による熟成、沖縄の亜熱帯での熟成を重ねたもの</li>
            <li><strong>43度</strong>: ホワイトオークの新樽で熟成した、シリーズのエントリーモデル</li>
            <li><strong>エメラルド 40度</strong>: 日本米を原料に、スパニッシュオーク樽で熟成したもの。<a href={off.s40e} className={linkCls} rel="noopener" target="_blank">公式オンラインショップ</a>の販売価格は700mlで5,445円（税込）</li>
          </ul>
          <p>
            説明は久米仙酒造のプレスリリースと商品ページによります。ブランド名は、2023年5月のプレスリリースでは「沖縄BLUE」、2024年6月のプレスリリースでは「沖縄 ISLAND BLUE」と表記されています。ヤフオクには両方の表記の出品があるため、探すときは両方で検索してください。
          </p>

          <h2 id="souba">3. ヤフオクでの落札額</h2>
          <p>
            ヤフオクの落札済みオークションを「沖縄 ISLAND BLUE」「沖縄BLUE ウイスキー」「沖縄アイランドブルー」「久米仙 ウイスキー」で検索し、{Y.raw_n}件のタイトルを1件ずつ確認しました。タイトルに700mlと書かれた1本の出品だけを数え、セット・500ml・750ml・コラボ商品・泡盛は除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>公式ショップ（税込）</th><th>落札額の範囲</th><th>件数</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {Y.rows.map((a) => (
                  <tr key={a.label}>
                    <td><strong>{a.label}</strong></td>
                    <td>{yenFmt(a.now)}</td>
                    <td>{yenFmt(a.min)}〜{yenFmt(a.max)}</td>
                    <td>n={a.n}件</td>
                    <td>{fmtDate(a.from)}〜{fmtDate(a.to)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {Y.fetched_at}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。いずれも20件未満のため、中央値は出していません。8年の最低額980円の2件は、発送先を兵庫県に限定した出品です。
          </p>
          <p>
            落札額は、3種類とも現在の公式オンラインショップの販売価格を下回っています。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>久米仙酒造オンラインショップ <a href={off.s59} className={linkCls} rel="noopener" target="_blank">59度 カスクストレングス</a>・<a href={off.s8} className={linkCls} rel="noopener" target="_blank">8年 40度</a>・<a href={off.s43} className={linkCls} rel="noopener" target="_blank">43度</a>・<a href={off.s40e} className={linkCls} rel="noopener" target="_blank">エメラルド 40度</a>（販売価格・容量・度数・原材料・{off.checked_at}確認）</li>
            <li>久米仙酒造 プレスリリース 2023年5月2日「<a href={off.pr59} className={linkCls} rel="noopener" target="_blank">カスクストレングスを新発売</a>」（59度の希望小売価格・発売日）、2023年5月11日「<a href={off.prTwsc} className={linkCls} rel="noopener" target="_blank">TWSC 2023 受賞</a>」（43度・8年の希望小売価格）、2024年6月28日「<a href={off.prIsc2024} className={linkCls} rel="noopener" target="_blank">品評会で2年連続金賞受賞</a>」（59度の販売価格・ブランド表記）</li>
            <li>久米仙酒造 プレスリリース「<a href={off.dn8} className={linkCls} rel="noopener" target="_blank">沖縄 BLUE 8年 一般販売スタート</a>」（DreamNews・2021年の販売価格と容量）、公式ブログ 2026年8月17日「<a href={off.blog59} className={linkCls} rel="noopener" target="_blank">59度 カスクストレングスの再販決定</a>」</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ryuka-whisky-teika/" className={linkCls}>琉歌 ウイスキーの定価（沖縄・新里酒造）</Link></li>
              <li><Link href="/articles/masahiro-whisky-teika/" className={linkCls}>まさひろ ウイスキー（昌廣）の定価</Link></li>
              <li><Link href="/articles/king-whisky-rin-teika/" className={linkCls}>キングウイスキー「凜」の定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
