import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-24 新規「ラディ ハイボール」の受け皿（kw-expansion queue・深夜02時の回）。手書き＝週次再生成の対象外。瓶は /articles/classic-laddie-teika/ が主役。
// 価格は輸入元レミー コアントロー ジャパンの PR TIMES（表記は「価格」）とローソン公式（表記は「ローソン標準価格」）。2026-12-24 確認。
// 「希望小売価格」の表記はない＝そう書かない。⚠️ 落札は2件だけ＝中央値なし・一覧のみ。

const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string) => d.replace(/-/g, "/");
const linkCls = "text-amber-dark underline hover:text-burgundy";
const Y = data.yahoo;

const cans: { name: string; rel: string; abv: number; price: number; base: string; src: string }[] = [
  { name: "ザ・ラディ・ハイボール2.0（シェリーカスク）", rel: "2026年12月1日", abv: 9, price: 628, base: "シェリーカスクの影響を受けた原酒を3分の2以上使用", src: off.v2 },
  { name: "ザ・ラディ・ハイボール", rel: "2025年9月23日", abv: 8, price: 600, base: "「ザ・クラシック・ラディ」をベースにした日本向けブレンド", src: off.v1 },
];
// 瓶換算：缶の純アルコール量と同じ量を、クラシック・ラディ 10年（700ml・50%・7,370円税込）から取った場合の金額
const BOTTLE = { ml: 700, abv: 50, price: 7370 };
const eqMl = (abv: number) => Math.round((350 * abv) / BOTTLE.abv);
const eqYen = (abv: number) => Math.round((BOTTLE.price / BOTTLE.ml) * eqMl(abv));

export const metadata: Metadata = {
  title: "ラディ ハイボールの値段｜ローソン限定2.0は628円・初代600円との違い",
  description: "ブルックラディの缶「ザ・ラディ・ハイボール2.0（シェリーカスク）」の価格は350mlで628円（税込）です。輸入元とローソンの発表をもとに、2025年の初代600円との違い、度数、販売店、瓶のクラシック・ラディで作る場合の費用をまとめました。",
  alternates: { canonical: "/articles/laddie-highball-teika/" },
};

const faqs = [
  {
    q: "ラディ ハイボールの値段はいくらですか？",
    a: "2026年12月1日発売の「ザ・ラディ・ハイボール2.0（シェリーカスク）」は、350mlで628円（税込）です。2025年9月23日発売の初代は600円（税込）でした。",
  },
  {
    q: "ラディ ハイボールはどこで買えますか？",
    a: "全国のローソンとナチュラルローソンの限定販売です。酒類を扱う店舗のみで、一部店舗は対象外です。2.0はローソンストア100とLミニマートでは販売されません。",
  },
  {
    q: "アルコール度数は何%ですか？",
    a: "2.0は9%、初代は8%です。",
  },
  {
    q: "初代と2.0の違いは何ですか？",
    a: "2.0はシェリーカスクの影響を受けた原酒を3分の2以上使っています。初代はクラシック・ラディをベースにしたブレンドです。度数は1ポイント、価格は28円上がりました。",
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
  { id: "teika", label: "1. 2.0と初代の価格" },
  { id: "bottle", label: "2. 瓶で作る場合との比較" },
  { id: "souba", label: "3. ヤフオクでの落札例" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function LaddieHighballTeikaPage() {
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
            <li><span className="text-foreground">ラディ ハイボールの値段</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ザ・ラディ・ハイボールの値段｜ローソン限定缶の価格と初代との違い</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {off.checked_at} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>「ザ・ラディ・ハイボール2.0（シェリーカスク）」は350mlで628円（税込）</strong>、度数は9%です。</li>
              <li>2025年9月発売の初代は600円（税込）・8%で、2.0は28円高くなりました。</li>
              <li>販売は全国のローソンとナチュラルローソンに限られます（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 2.0と初代の価格</h2>
          <p>
            ザ・ラディ・ハイボールは、スコットランド・アイラ島のブルックラディ蒸留所とローソンが共同で企画したハイボール缶です。これまでに2種類が発売されています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>発売日</th><th>容量</th><th>度数</th><th>価格（税込）</th><th>中身</th></tr>
              </thead>
              <tbody>
                {cans.map((r) => (
                  <tr key={r.name}>
                    <td><a href={r.src} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{r.rel}</td>
                    <td>350ml</td>
                    <td>{r.abv}%</td>
                    <td>{yenFmt(r.price)}</td>
                    <td>{r.base}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※輸入元のレミー コアントロー ジャパンのプレスリリース（{off.checked_at}確認）によります。リリースでは「価格」、ローソンの公式サイトでは「ローソン標準価格」と表記されています。
          </p>
          <p>
            2.0には、少なくとも7年間オロロソシェリーカスクで熟成した原酒と、免税店限定の「ザ・クラシック・ラディ シェリーカスク」に使われた原酒が入っています。残りはバーボンカスク熟成の原酒です。ブルックラディのシングルモルト原酒を99%以上使用していると発表されています。
          </p>
          <p>
            販売先は全国のローソンとナチュラルローソンのうち、酒類を扱う店舗です。一部に対象外の店舗があり、ローソンストア100とLミニマートでは販売されません。
          </p>

          <h2 id="bottle">2. 瓶で作る場合との比較</h2>
          <p>
            瓶の「ザ・クラシック・ラディ 10年」（700ml・50%）は、7,370円（税込）です。缶1本と同じアルコール量になるようにウイスキーを注いだ場合の費用を計算しました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>缶</th><th>缶の価格</th><th>瓶から使う量</th><th>瓶で作る場合の費用</th></tr>
              </thead>
              <tbody>
                {cans.map((r) => (
                  <tr key={r.name}>
                    <td>{r.name}（{r.abv}%）</td>
                    <td>{yenFmt(r.price)}</td>
                    <td>約{eqMl(r.abv)}ml</td>
                    <td>約{yenFmt(eqYen(r.abv))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※当サイトの計算です。炭酸水と氷の費用は含みません。缶と瓶では使われている原酒の構成が異なるため、価格の目安としてご覧ください。
          </p>
          <p>
            2.0は瓶で作る場合の約{yenFmt(eqYen(9))}より安く、初代の600円は瓶で作る場合の約{yenFmt(eqYen(8))}とほぼ同じ水準です。1缶628円はハイボール缶としては高めですが、原酒の量で比べると瓶と大きな差はありません。瓶の価格と相場は<Link href="/articles/classic-laddie-teika/" className={linkCls}>クラシックラディの定価</Link>にまとめています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札例</h2>
          <p>
            ヤフオクの落札済みオークションを「ラディ ハイボール」「ブルックラディ ハイボール」などで検索し、該当した{Y.raw_n}件です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>出品の内容</th><th>落札額</th><th>終了日</th></tr>
              </thead>
              <tbody>
                {Y.sold.map((s) => (
                  <tr key={s.label + s.end}>
                    <td>{s.label}</td>
                    <td>{yenFmt(s.price)}</td>
                    <td>{fmtDate(s.end)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {Y.fetched_at}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が少ないため、中央値は出していません。12缶セットは、初代か2.0かがタイトルに書かれていません。
          </p>
          <p>
            3本セットは2.0の発売前に終了しているため、初代の缶です。1本あたり約1,327円で、発売時の600円を上回りました。12缶セットは1缶あたり625円で、2.0の店頭価格とほぼ同じです。取引が少なく、値上がりを見込んだ保管には向きません。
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
            <li>レミー コアントロー ジャパン プレスリリース <a href={off.v2} className={linkCls} rel="noopener" target="_blank">「ザ・ラディ・ハイボール」第2弾</a>（2026年11月25日）・<a href={off.v1} className={linkCls} rel="noopener" target="_blank">ザ・ラディ・ハイボール</a>（2025年9月12日）・<a href={off.classic} className={linkCls} rel="noopener" target="_blank">ザ・クラシック・ラディ 10年</a>（2026年2月12日）（いずれもPR TIMES・{off.checked_at}確認）</li>
            <li>ローソン研究所 <a href={off.lawson} className={linkCls} rel="noopener" target="_blank">ローソン限定「ブルックラディハイボール」</a>（2026年11月25日・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {Y.fetched_at}）。タイトルを目視で確認しています。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/classic-laddie-teika/" className={linkCls}>クラシックラディの定価</Link></li>
              <li><Link href="/articles/octomore-teika/" className={linkCls}>オクトモアの定価</Link></li>
              <li><Link href="/articles/port-charlotte-10-teika/" className={linkCls}>ポートシャーロット 10年の定価</Link></li>
              <li><Link href="/articles/legendary-scot-highball-teika/" className={linkCls}>レジェンダリースコット ハイボールの値段</Link></li>
              <li><Link href="/articles/kanosuke-highball-teika/" className={linkCls}>嘉之助 ハイボールの定価</Link></li>
              <li><Link href="/articles/orchard-house-highball-teika/" className={linkCls}>オーチャードハウス ハイボール缶の値段</Link></li>
              <li><Link href="/articles/clonakilty-highball-teika/" className={linkCls}>クロナキルティ ハイボールの値段</Link></li>
              <li><Link href="/articles/roulette-whisky-teika/" className={linkCls}>ルーレット ウイスキーの値段</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
