import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-07 新規「亀田蒸留所 ウイスキー」受け皿（kw-expansion whisky777・深夜04時の回・手書き＝週次再生成の対象外）。
// 事実は株式会社新潟小規模蒸溜所の PR TIMES リリース3本のみ：
//   2025/12/22 Capricorn（Zodiac Sign Series 第2弾・700ml・50%・10,978円税込/化粧箱入・全国の酒販店。第1弾は Pisces＝価格の記載なし）
//   2025/2/25 WWA2025（ニューボーン Sweet & Peated ほか5商品・200ml・55%/ニューポット60%）
//   2025/5/19 TWSC2025（ニューボーン シェリーカスクフィニッシュ＝ジャパングランプリ・最高金賞。クラウドファンディング製造で一般販売なし）
//   会社概要（創業2019年・2021年製造開始・新潟市江南区亀田工業団地）はリリース末尾の記載。
// ⚠️ 公式ネットショップ（kameda-distillery.com）の products.json は 429＝回避せず使っていない。Capricorn 以外の価格は書かない。
// 2026-12-27 取り直し：検索を6ページに広げて直近180日を全件集計。第3弾 Gemini（2026年）を追加＝公式リリースは確認できず、価格は販売店ページの税込10,978円。第4弾 Sagittarius（2026/11/25 発売・販売店ページ）は落札が少なく表に入れない。
// ⚠️ 落札額は data.json（ヤフオク落札の実測値）のみ。n<20 は範囲のみ。ニューボーンは各エディション合算の参考値。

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
const cap = Y["capricorn"];
const pis = Y["pisces"];
const gem = Y["gemini"];
const nb = Y["newborn200"];
const fetchedAt = cap?.fetched_at ?? "2026-12-27";

const P_CAP = 10978; // Capricorn 税込（化粧箱入）

const linkCls = "text-amber-dark underline hover:text-burgundy";

const rows: { key: string; name: string; spec: string; price: string; a: Agg | undefined }[] = [
  { key: "capricorn", name: "Zodiac Sign Series「Capricorn」（No.2）", spec: "700ml・50%", price: `${yenFmt(P_CAP)}（税込）`, a: cap },
  { key: "pisces", name: "Zodiac Sign Series「Pisces」（第1弾）", spec: "700ml・50%（出品タイトルの表記）", price: "リリースに記載なし", a: pis },
  { key: "gemini", name: "Zodiac Sign Series「Gemini」（第3弾）", spec: "700ml・50%", price: `リリース未確認（販売店 ${yenFmt(P_CAP)}・税込）`, a: gem },
  { key: "newborn200", name: "新潟亀田 ニューボーン（各エディション合算）", spec: "200ml・主に55%", price: "リリースに記載なし", a: nb },
];

export const metadata: Metadata = {
  title: "亀田蒸留所（新潟亀田蒸溜所）のウイスキー｜Capricorn 10,978円・受賞歴とヤフオク落札額",
  description: "新潟亀田蒸溜所は2021年にウイスキーの製造を始めた新潟市江南区の蒸溜所です。Zodiac Sign Series「Capricorn」（700ml・50%・10,978円税込）の商品概要、WWA・TWSCでの受賞商品、ヤフオクの落札額を発表資料と実測データで掲載しています。",
  alternates: { canonical: "/articles/kameda-distillery-whisky/" },
};

const faqs = [
  {
    q: "亀田蒸留所（新潟亀田蒸溜所）とはどのような蒸溜所ですか？",
    a: "株式会社新潟小規模蒸溜所（2019年創業）が新潟市江南区の亀田工業団地に所有するウイスキー製造施設で、2021年にウイスキーの製造を始めました。発表資料では、シングルモルトウイスキーを主軸に製造していると説明されています。",
  },
  {
    q: "Capricorn（カプリコーン）の価格はいくらですか？",
    a: `2025年12月22日のリリースでは、Zodiac Sign Series 第2弾「Capricorn」は700ml・アルコール度数50%で、価格は${yenFmt(P_CAP)}（税込・化粧箱入）、販売場所は全国の酒販店と記載されています。`,
  },
  {
    q: "どのような賞を受賞していますか？",
    a: "発表資料によると、ワールド・ウイスキー・アワード（WWA）では2022年の初出品以来5年連続で入賞し、2023年と2026年に世界最高賞（World's Best）を受賞しています。2026年の受賞商品は「ニューポット ピーテッド 2026エディション」です。東京ウイスキー＆スピリッツコンペティション（TWSC）2025では、ニューボーン「シェリーカスクフィニッシュ」がジャパングランプリと最高金賞を受賞しました。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: cap
      ? `当サイトの集計（取得日 ${fetchedAt}）では、Capricorn 700mlの落札額は${range(cap)}（${cap.filtered_n}件）でした。20件未満のため中央値は出していません。`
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
  { id: "about", label: "1. 新潟亀田蒸溜所の概要" },
  { id: "capricorn", label: "2. Zodiac Sign Series「Capricorn」の価格" },
  { id: "awards", label: "3. 受賞した商品（WWA2026・WWA2025・TWSC2025）" },
  { id: "souba", label: "4. ヤフオクの落札額" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function KamedaDistilleryWhiskyPage() {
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
            <li><span className="text-foreground">新潟亀田蒸溜所のウイスキー</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">亀田蒸留所（新潟亀田蒸溜所）のウイスキー｜Capricornの価格・受賞歴とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>新潟亀田蒸溜所は、株式会社新潟小規模蒸溜所が<strong>2021年</strong>にウイスキーの製造を始めた新潟市江南区の蒸溜所です。</li>
              <li>2025年12月22日発売の Zodiac Sign Series 第2弾<strong>「Capricorn」は700ml・50%・{yenFmt(P_CAP)}（税込）</strong>です。</li>
              {cap && <li>ヤフオクでのCapricornの落札額は<strong>{range(cap)}</strong>（{cap.filtered_n}件・中央値は20件未満のため非掲載）です。</li>}
              {ok(gem) && <li>第3弾「Gemini」の落札中央値は<strong>{yenFmt(gem.median as number)}</strong>（n={gem.filtered_n}件）です。</li>}
              <li>200mlのニューボーン・ニューポットは、WWA2025・TWSC2025で金賞などを受賞しています。2026年のWWAでは「ニューポット ピーテッド 2026エディション」が<strong>世界最高賞</strong>に選ばれました。</li>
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

          <h2 id="about">1. 新潟亀田蒸溜所の概要</h2>
          <p>
            「亀田蒸留所」「新潟亀田」と呼ばれるウイスキーは、株式会社新潟小規模蒸溜所が新潟市江南区に所有する製造施設「新潟亀田蒸溜所」で造られています。
            同社の発表資料の会社概要は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>会社名</th><td>株式会社新潟小規模蒸溜所</td></tr>
                <tr><th>創業</th><td>2019年</td></tr>
                <tr><th>ウイスキー製造開始</th><td>2021年</td></tr>
                <tr><th>所在地</th><td>新潟県新潟市江南区亀田工業団地1-3-5</td></tr>
                <tr><th>事業内容</th><td>酒類製造・販売</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※株式会社新潟小規模蒸溜所のリリース（2025年2月25日・5月19日・12月22日、いずれも PR TIMES）の会社概要より（{off.checked_at}確認）。</p>
          <p>
            2025年の発表資料で受賞商品として挙がっているのは、熟成の若い「ニューボーン」と、蒸留したての「ニューポット」の200mlボトルが中心です。
            一方、700mlの Capricorn は商品名に「OHTANI WHISKY 新潟亀田」と付いたシングルモルトとして発売されています。
          </p>

          <h2 id="capricorn">2. Zodiac Sign Series「Capricorn」の価格</h2>
          <p>
            2025年12月22日、新潟小規模蒸溜所は Zodiac Sign Series の第2弾「Capricorn（山羊座）」を全国で発売しました。リリースの商品概要は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>OHTANI WHISKY 新潟亀田 Zodiac Sign Series「Capricorn」</td></tr>
                <tr><th>発売日</th><td>2025年12月22日（月）</td></tr>
                <tr><th>容量・度数</th><td>700ml・50%</td></tr>
                <tr><th>原材料</th><td>モルト</td></tr>
                <tr><th>価格</th><td>{yenFmt(P_CAP)}（税込）／化粧箱入</td></tr>
                <tr><th>販売場所</th><td>全国の酒販店</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            主原料にピーテッドモルトを使い、主にファーストフィルのバーボン樽で熟成した原酒に、シェリー樽の原酒をアクセントとして合わせたシングルモルトです。
            ラベルと外箱はイラストレーターの飯田淳氏によるもので、第1弾「Pisces」から続くパッケージは、横に並べると1枚の絵になる構成と説明されています。
            第1弾 Pisces の価格はこのリリースに記載がないため、当ページでは掲載していません。
          </p>
          <p>
            シリーズはその後も続いています。第3弾「Gemini（双子座）」と、2026年11月25日発売の「Sagittarius（射手座）」は、どちらも700ml・50%で、販売店のページでは税込10,978円です（{off.checked_at}確認）。
            この2本は蒸溜所のリリースを確認できていないため、価格は販売店の表示として掲載しています。
          </p>

          <h2 id="awards">3. 受賞した商品（WWA2026・WWA2025・TWSC2025）</h2>
          <p>2025年と2026年の品評会で受賞した商品を、各リリースの記載から抜き出しました。いずれも200ml（ライオンエディション2のみ500ml）の商品です。</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>品評会</th><th>商品</th><th>度数</th><th>結果</th></tr>
              </thead>
              <tbody>
                <tr><td>WWA2026</td><td>ニューポット ピーテッド2026エディション</td><td>60%</td><td>世界最高賞・国内最高賞・部門最高賞・金賞</td></tr>
                <tr><td>WWA2026</td><td>カスクストレングス シェリーブランデー</td><td>58%</td><td>国内最高賞・部門最高賞・金賞</td></tr>
                <tr><td>WWA2026</td><td>スイート＆ピーテッド</td><td>55%</td><td>国内最高賞・部門最高賞・金賞</td></tr>
                <tr><td>WWA2026</td><td>カスクストレングス シェリーカスクフィニッシュ</td><td>58%</td><td>銀賞</td></tr>
                <tr><td>WWA2025</td><td>ニューボーン Sweet &amp; Peated</td><td>55%</td><td>金賞・部門最高賞</td></tr>
                <tr><td>WWA2025</td><td>ニューボーン 2Year／Sherry Cask</td><td>55%</td><td>銀賞</td></tr>
                <tr><td>WWA2025</td><td>ニューポット2025 Peated／Nonpeat</td><td>60%</td><td>銀賞／銅賞</td></tr>
                <tr><td>TWSC2025</td><td>ニューボーン シェリーカスクフィニッシュ</td><td>55%</td><td>ジャパングランプリ・最高金賞</td></tr>
                <tr><td>TWSC2025</td><td>ニューボーン ライオンエディション2（500ml）</td><td>55%</td><td>金賞</td></tr>
                <tr><td>TWSC2025</td><td>ニューポット ピーテッド2025／ニューボーン ピーテッド2024</td><td>60%／55%</td><td>銀賞</td></tr>
                <tr><td>TWSC2025</td><td>ニューボーン ノンピート2024</td><td>55%</td><td>銅賞</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※リリース（2025年2月25日・4月17日・5月19日、2026年2月13日・3月26日）より。TWSC2025でジャパングランプリを受けたシェリーカスクフィニッシュは、クラウドファンディングで製造した商品で一般販売は行っていないと記載されています。
          </p>

          <h2 id="souba">4. ヤフオクの落札額</h2>
          <p>
            ヤフオクの落札済みオークションを「新潟亀田」「亀田蒸溜所」「亀田蒸留所」の3語で検索し、重複を除いた{cap?.raw_n}件のタイトルを確認しました。
            ジン、他の蒸溜所との共同ボトル、イベント向けの限定品、セット出品は外し、商品名ごとに単品を数えています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>価格（発表資料）</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {rows.map((r) =>
                  r.a ? (
                    <tr key={r.key}>
                      <td><strong>{r.name}</strong></td>
                      <td>{r.spec}</td>
                      <td>{r.price}</td>
                      <td>{ok(r.a) ? yenFmt(r.a.median as number) : "データ不足（n<20）"}</td>
                      <td>n={r.a.filtered_n}件</td>
                      <td>{range(r.a)}</td>
                      <td>{fmtDate(r.a.end_date_from)}〜{fmtDate(r.a.end_date_to)}</td>
                    </tr>
                  ) : null
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大300件、IQR外れ値除去後。ニューボーンはノンピート・ピーテッド・2年・ワインカスクなど、度数の異なるものを含む複数のエディションを合算した参考値です。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>
          {cap && cap.min && cap.max && (
            <p>
              Capricornの落札額は、下限（{yenFmt(cap.min)}）が発売時の税込価格（{yenFmt(P_CAP)}）の約{Math.round((cap.min / P_CAP) * 100)}%、上限（{yenFmt(cap.max)}）が約{Math.round((cap.max / P_CAP) * 100)}%でした。
              件数が20件に満たないため、相場の目安としては幅をもって見てください。売却を検討する場合は、複数の業者の査定額も比べてください。
              国産クラフトウイスキー全体の相場は<Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link>にまとめています。
            </p>
          )}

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
            <li>株式会社新潟小規模蒸溜所「<a href={off.capricorn_2025_1222} className={linkCls} rel="noopener" target="_blank">新潟亀田蒸溜所 Zodiac Sign Series第2弾「Capricorn」を12月22日に全国発売</a>」（2025年12月22日・PR TIMES・{off.checked_at}確認）</li>
            <li>同「<a href={off.wwa_2025_0225} className={linkCls} rel="noopener" target="_blank">新潟亀田蒸溜所「ワールド ウイスキー アワード 2025」2年連続で出品全商品入賞</a>」（2025年2月25日・PR TIMES・{off.checked_at}確認）</li>
            <li>同「<a href={off.twsc_2025_0519} className={linkCls} rel="noopener" target="_blank">アジア最大級の酒類品評会『TWSC 2025』にて新潟亀田ニューボーン「シェリーカスクフィニッシュ」がジャパングランプリと最高金賞をダブル受賞！</a>」（2025年5月19日・PR TIMES・{off.checked_at}確認）</li>
            <li>同「<a href={off.twsc_2025_0417} className={linkCls} rel="noopener" target="_blank">新潟亀田蒸溜所「東京ウイスキー＆スピリッツコンペティション 2025」ジャパングランプリ受賞</a>」（2025年4月17日・PR TIMES・{off.checked_at}確認）</li>
            <li>同「<a href={off.wwa_2026_0213} className={linkCls} rel="noopener" target="_blank">新潟亀田蒸溜所が「ワールドウイスキーアワード2026」国内最高賞・部門最高賞・金賞・銀賞を受賞！入賞は5年連続で世界評価を獲得！</a>」（2026年2月13日・PR TIMES・{off.checked_at}確認）</li>
            <li>同「<a href={off.wwa_2026_0326} className={linkCls} rel="noopener" target="_blank">新潟亀田ニューポット ピーテッド 2026 EDITIONが「WORLD WHISKIES AWARDS 2026」にて世界最高賞 “WORLD&apos;S BEST”を受賞</a>」（2026年3月26日・PR TIMES・{off.checked_at}確認）</li>
            <li>販売店の商品ページ：銘酒館倉松「<a href={off.shop_gemini} className={linkCls} rel="noopener" target="_blank">Gemini</a>」、三代目 酒やしもだいら「<a href={off.shop_sagittarius} className={linkCls} rel="noopener" target="_blank">Sagittarius</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{cap?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/hakkaisan-whisky-teika/" className={linkCls}>八海山 ウイスキー（魚沼8年 ライスウイスキー）の定価</Link></li>
              <li><Link href="/articles/yuza-whisky-teika/" className={linkCls}>遊佐 ウイスキー（YUZA）の定価一覧と落札額</Link></li>
              <li><Link href="/articles/yoshidadenzai-whisky-teika/" className={linkCls}>吉田電材蒸留所（新潟県村上市）のウイスキーの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link></li>
              <li><Link href="/articles/saburomaru-gyokuto/" className={linkCls}>三郎丸 玉兎（ぎょくと）の定価と落札額</Link></li>
              <li><Link href="/articles/akashi-whisky/" className={linkCls}>シングルモルトあかしの定価と落札額</Link></li>
              <li><Link href="/articles/gaiaflow-blended-m/" className={linkCls}>ガイアフロー ブレンデッドMの定価と落札額</Link></li>
              <li><Link href="/articles/shindo-whisky-teika/" className={linkCls}>SHINDO（新道蒸溜所）ウイスキーの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
