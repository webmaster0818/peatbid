import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-08 新規「アイル オブ ラッセイ」受け皿（kw-expansion whisky777・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は 株式会社都光（国内正規販売代理店）の PR TIMES リリース 000000081.000145363（2025/12/25）のみ：
//   「アイル・オブ・ラッセイ ヘブリディアン シングルモルト」ALC. 46.4%・700ml・希望小売価格 7,000円＋税。TWSC2025 ベスト・デザイン賞（来場者300名の一般投票）・TWSC2023 ベストクラフトスコッチウイスキー。
//   ノンピートとピート（約50ppm）の2種の麦芽×3種の樽＝6種類の原酒・2017年設立（アラスデア・デイ氏ら）・硬水の仕込み水・フリッリ社製の蒸留器（同リリース）。
//   限定品（シングルカスク・ダンカナ・ナ シア 等）の価格はリリースに無い＝書かない。税込額はリリースに無い＝書かない。
// ⚠️ 落札額は data.json（ヤフオク落札の実測値・タイトル目視）のみ。ヘブリディアン（46.4%）単品だけ。
//    件数は20件前後を行き来するため、本文は中央値あり・なしの両方に対応。シングルカスク（ライカスク・5年）は除く（2026-12-28）。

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
const y = Y["heb"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-08";

const P_EX = 7000; // 希望小売価格（税別）2025年12月のリリース

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "アイル・オブ・ラッセイの定価｜ヘブリディアン 希望小売価格7,000円＋税・ヤフオク落札額",
  description: "アイル・オブ・ラッセイ ヘブリディアン シングルモルトは、国内正規販売代理店・都光の2025年12月のリリースで46.4%・700ml・希望小売価格7,000円＋税と案内されています。蒸溜所の概要、TWSCの受賞、ヤフオクの落札額を掲載しています。",
  alternates: { canonical: "/articles/isle-of-raasay/" },
};

const faqs = [
  {
    q: "アイル・オブ・ラッセイの定価はいくらですか？",
    a: `国内正規販売代理店の株式会社都光が2025年12月25日に配信したリリースでは、フラッグシップの「ヘブリディアン シングルモルト」（700ml・46.4%）が希望小売価格${yenFmt(P_EX)}＋税です。限定品の価格はこのリリースに記載がありません。`,
  },
  {
    q: "どこの蒸溜所のウイスキーですか？",
    a: "スコットランドのスカイ島と本島の間にあるラッセイ島（人口161名とリリースに記載）の蒸溜所です。2017年にアラスデア・デイ氏が共同経営者とともに設立しました。",
  },
  {
    q: "ピートは効いていますか？",
    a: "リリースによると、ノンピートとピート（約50ppm）の2種類の麦芽と3種類の樽を組み合わせ、6種類の原酒をつくり分けています。テイスティングコメントは「穏やかなピートフレーバー」です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y
      ? `当サイトが ${fetchedAt} に集計したヘブリディアン（700ml・46.4%）単品の${med ? `落札中央値は${med}（${y.filtered_n}件・範囲 ${range(y)}）です。` : `落札額は${range(y)}（${y.filtered_n}件）です。20件未満のため中央値は掲載していません。`}`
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
  { id: "teika", label: "1. ヘブリディアン シングルモルトの定価" },
  { id: "distillery", label: "2. ラッセイ島の蒸溜所とつくり" },
  { id: "souba", label: "3. ヤフオクの落札額" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function IsleOfRaasayPage() {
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
            <li><span className="text-foreground">アイル・オブ・ラッセイ</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">アイル・オブ・ラッセイの定価｜ヘブリディアン シングルモルトの希望小売価格とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>ヘブリディアン シングルモルトの希望小売価格は<strong>700ml {yenFmt(P_EX)}＋税</strong>です（国内正規販売代理店 都光・2025年12月25日のリリース）。</li>
              <li>アルコール度数は<strong>46.4%</strong>。TWSC2025で「ベスト・デザイン賞」を受賞しています。</li>
              {y && (med
                ? <li>ヤフオクのヘブリディアン単品の落札中央値は<strong>{med}</strong>です（{y.filtered_n}件・範囲 {range(y)}）。</li>
                : <li>ヤフオクのヘブリディアン単品は<strong>{range(y)}</strong>で落札されています（{y.filtered_n}件・中央値は20件未満のため非掲載）。</li>)}
              <li>落札額は個人間の取引価格です。買取業者の査定額は、ここから販売経費を差し引いた水準になるのが一般的です。</li>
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

          <h2 id="teika">1. ヘブリディアン シングルモルトの定価</h2>
          <p>
            日本では、株式会社都光（東京都台東区）が国内正規販売代理店としてアイル・オブ・ラッセイを扱っています。
            同社が2025年12月25日に PR TIMES で配信した受賞のリリースに、フラッグシップボトルの商品詳細が載っています。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>商品名</th><td>アイル・オブ・ラッセイ ヘブリディアン シングルモルト</td></tr>
                <tr><th>容量</th><td>700ml</td></tr>
                <tr><th>アルコール度数</th><td>46.4%</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}＋税</td></tr>
                <tr><th>受賞</th><td>TWSC2025 ベスト・デザイン賞／TWSC2023 ベストクラフトスコッチウイスキー</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※2025年12月25日のリリース（PR TIMES）より（{off.checked_at}確認）。シングルカスクなどの限定品はリリースに価格の記載がないため掲載していません。現在の店頭価格や在庫は確認していません。
          </p>
          <p>
            ベスト・デザイン賞は、実行委員会が選んだノミネート72本を対象に、2025年12月6日・7日の「ウイスキーフェスティバル2025 in 東京」の来場者300名が投票して決まる賞です。
            リリースによると、スコッチウイスキーのカテゴリーでは96アイテムが受賞し、デザイン賞にノミネートされたのは8アイテム、選ばれたのは3アイテムでした。
            ボトルにはラッセイ島で発掘された化石や岩石の模様がガラスに型押しされている、と説明されています。
          </p>

          <h2 id="distillery">2. ラッセイ島の蒸溜所とつくり</h2>
          <p>
            ラッセイ島は、スカイ島とスコットランド本島の間にある島です。蒸溜所は2017年、アラスデア・デイ氏が共同経営者とともに設立しました。
            デイ氏は曽祖父のレシピをもとにブレンデッドウイスキーのブランドを復刻していた人物で、リリースは「ブレンダーならではのウイスキーづくり」と紹介しています。
          </p>
          <ul>
            <li>麦芽：ノンピートとピート（約50ppm）の2種類</li>
            <li>樽：3種類。麦芽との組み合わせで6種類の原酒をつくり分ける</li>
            <li>仕込み水：スコットランドでは珍しい硬水</li>
            <li>蒸留器：フリッリ社のオーダーメイド。後留（テール）を大きくカットしてクリアなニューポットにする</li>
          </ul>
          <p>
            同じスコットランドのクラフト蒸溜所では、<Link href="/articles/ncnean-whisky/" className={linkCls}>ノックニーアン</Link>（正規輸入 9,980円税込）のページも掲載しています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額</h2>
          <p>
            ヤフオクの落札済みオークションを「アイル オブ ラッセイ」「ラッセイ ウイスキー」「raasay」で検索し、重複を除いた{y?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            出品の多くはシングルカスクや「ダンカナ」「ナ シア」などの限定品で、度数も50〜62%台に分かれます。
            ここでは、商品名「ヘブリディアン」、バッチ表記（R-01・R-02 など）、または46.4%の記載がある700mlの単品だけを数え、樽名や「5年」の記載がある限定品は除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>ヘブリディアン シングルモルト</strong>（700ml・46.4%・バッチ合算）</td>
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
            ※取得日 {fetchedAt}。外れ値はIQR（四分位範囲の1.5倍）で除いています。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>
          {y && y.max && (
            <p>
              {med ? `落札中央値（${med}）は、希望小売価格（税抜 ${yenFmt(P_EX)}）の約${Math.round(((y.median as number) / P_EX) * 100)}%です。` : ""}
              {y.max < P_EX ? `落札額の上限（${yenFmt(y.max)}）でも、希望小売価格（${yenFmt(P_EX)}＋税）を下回っていました。` : ""}
              今回の範囲は希望小売価格（税抜）の約{Math.round(((y.min ?? 0) / P_EX) * 100)}〜{Math.round((y.max / P_EX) * 100)}%にあたります。出品の多い限定品とは価格帯が異なるため、売却の際はラベルの商品名・度数で定番品か限定品かを確かめてから査定に出すことをおすすめします。
            </p>
          )}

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
            <li>株式会社都光「<a href={off.toko_2025_1225} className={linkCls} rel="noopener" target="_blank">アイル・オブ・ラッセイ蒸溜所がTWSC2025にてベスト・デザイン賞を受賞</a>」（2025年12月25日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ncnean-whisky/" className={linkCls}>ノックニーアンの定価と落札額</Link></li>
              <li><Link href="/articles/torabhaig-allt-gleann-teika/" className={linkCls}>トルベイグ アルトグランの定価</Link></li>
              <li><Link href="/articles/lindores-abbey-teika/" className={linkCls}>リンドーズアビーの定価（同じ都光の取り扱い）</Link></li>
              <li><Link href="/articles/kilkerran-teika/" className={linkCls}>キルケランの定価と落札額</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
