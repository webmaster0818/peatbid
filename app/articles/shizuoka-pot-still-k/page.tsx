import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-08 新規「静岡 ポットスティルK」受け皿（kw-expansion whisky777・20時の回・手書き＝週次再生成の対象外）。
// 価格・仕様はガイアフロー公式ブログの各商品告知のみ（2026-12-08 確認。WP REST の検索で「ポットスティル」を含む告知を洗い出し、K の商品告知10本を確認）:
//   press-release/14288 純日本大麦 初版（2022/6中旬・55.5%・700ml・18,150円税込/本体16,500円・2,500本）
//   press-release/15290 純外国産大麦 初版（2023/3上旬・55.5%・700ml・13,970円/本体12,700円・3,000本）
//   16559 純日本大麦 2023年版（2023/11下旬・55.5%・500ml・14,905円/本体13,550円・6,000本）
//   44293 純外国産大麦 2024年版（2024/6下旬・55.5%・500ml・11,473円/本体10,430円・6,000本）
//   45240 純日本大麦 2024年版（2024/12下旬・55.5%・500ml・5年・14,905円/本体13,550円・5,000本）
//   45821 純外国産大麦 2025年版 シークレット・ウェアハウス 北 5年 パンチョン（1,500本）／南 5年 バレル（3,000本）（2025/4下旬・55.5%・500ml・各11,473円税込）
//   46141 純外国産大麦 2025年版 シズオカ・ウェアハウス 5年 バレル（2025/6下旬・55.5%・500ml・11,473円税込・本数記載なし）
//   46890 5年 純日本大麦 2025年版（2025/11中旬・55.5%・500ml・14,905円/本体13,550円・本数記載なし）
//   47106 同 カスクストレングス（2025/12下旬・62.5%・500ml・16,830円/本体15,300円・会員向け抽選のみ・酒販店での一般販売なし）
//   48476 5年 100%外国産大麦 ゴールデンプロミス 2026年版（10月下旬発売予定・50.5%・500ml・税抜12,680円/税込13,948円）
// 告知に記載のない本数は「—」。発売後の価格改定は確認していない＝告知時の価格として掲載。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視で版ごとに分類）のみ。全区分 n<20＝中央値は出さない。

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
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const fetchedAt = Y["jp1"]?.fetched_at ?? "2026-12-08";
const rawN = Y["jp1"]?.raw_n ?? 0;

type Ed = { key: string; name: string; url: string; release: string; ml: number; abv: string; inc: number; bottles: string };
const EDS: Ed[] = [
  { key: "jp1", name: "純日本大麦 初版", url: off.gf_14288, release: "2022年6月中旬", ml: 700, abv: "55.5%", inc: 18150, bottles: "2,500本" },
  { key: "im1", name: "純外国産大麦 初版", url: off.gf_15290, release: "2023年3月上旬", ml: 700, abv: "55.5%", inc: 13970, bottles: "3,000本" },
  { key: "jp23", name: "純日本大麦 2023年版", url: off.gf_16559, release: "2023年11月下旬", ml: 500, abv: "55.5%", inc: 14905, bottles: "6,000本" },
  { key: "im24", name: "純外国産大麦 2024年版", url: off.gf_44293, release: "2024年6月下旬", ml: 500, abv: "55.5%", inc: 11473, bottles: "6,000本" },
  { key: "jp24", name: "純日本大麦 2024年版（5年）", url: off.gf_45240, release: "2024年12月下旬", ml: 500, abv: "55.5%", inc: 14905, bottles: "5,000本" },
  { key: "swn", name: "純外国産大麦 2025年版 シークレット・ウェアハウス 北 5年 パンチョン", url: off.gf_45821, release: "2025年4月下旬", ml: 500, abv: "55.5%", inc: 11473, bottles: "1,500本" },
  { key: "sws", name: "純外国産大麦 2025年版 シークレット・ウェアハウス 南 5年 バレル", url: off.gf_45821, release: "2025年4月下旬", ml: 500, abv: "55.5%", inc: 11473, bottles: "3,000本" },
  { key: "wh25", name: "純外国産大麦 2025年版 シズオカ・ウェアハウス 5年 バレル", url: off.gf_46141, release: "2025年6月下旬", ml: 500, abv: "55.5%", inc: 11473, bottles: "—" },
  { key: "jp25", name: "5年 純日本大麦 2025年版", url: off.gf_46890, release: "2025年11月中旬", ml: 500, abv: "55.5%", inc: 14905, bottles: "—" },
  { key: "cs25", name: "純日本大麦 5年 2025年版 カスクストレングス", url: off.gf_47106, release: "2025年12月下旬", ml: 500, abv: "62.5%", inc: 16830, bottles: "—" },
  { key: "gp26", name: "5年 100%外国産大麦 ゴールデンプロミス 2026年版", url: off.gf_48476, release: "2026年10月下旬（予定と告知）", ml: 500, abv: "50.5%", inc: 13948, bottles: "—" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "静岡 ポットスティルKの定価｜初版〜2026年版11本の希望小売価格・本数とヤフオク落札額",
  description: "ガイアフロー静岡蒸溜所「ポットスティルK」の希望小売価格を、公式ブログの商品告知から2022年の純日本大麦 初版（18,150円・700ml）〜2026年版ゴールデンプロミスまで11本まとめました。販売本数と、ヤフオクで確認できた版ごとの落札額も掲載しています。",
  alternates: { canonical: "/articles/shizuoka-pot-still-k/" },
};

const faqs = [
  {
    q: "静岡 ポットスティルKの定価はいくらですか？",
    a: "版によって異なります。ガイアフローの告知では、2022年の純日本大麦 初版（700ml）が18,150円（税込）、2024年以降の500mlの通常版は純外国産大麦が11,473円、純日本大麦が14,905円（いずれも税込）です。2026年版ゴールデンプロミスは13,948円（税込）と告知されています。",
  },
  {
    q: "「K」とは何ですか？",
    a: "静岡蒸溜所にある初留蒸留機の名前です。閉鎖した軽井沢蒸溜所から移設した間接加熱式の蒸留機で、ポットスティルKはこの蒸留機「K」で初留した原酒だけで造られています。もう一基の薪直火式の蒸留機「W」の原酒は「ポットスティルW」として別に発売されています。",
  },
  {
    q: "純日本大麦と純外国産大麦の違いは何ですか？",
    a: "原料の麦芽の産地です。日本産大麦麦芽100%のものが「純日本大麦」、輸入大麦麦芽だけのものが「純外国産大麦」です。告知時の価格は、同じ500mlで純日本大麦の版のほうが高く設定されています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトが ${fetchedAt} にタイトルで版を分けて集計したところ、どの版も20件に届かず、中央値は出していません。700mlの初版2種は5,800〜9,130円、500mlの版は3,850〜7,980円の範囲でした。`,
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
  { id: "teika", label: "1. ポットスティルKの定価一覧（11本）" },
  { id: "k", label: "2. 蒸留機「K」と大麦の産地" },
  { id: "souba", label: "3. ヤフオクの落札額（版ごと）" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function ShizuokaPotStillKPage() {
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
            <li><span className="text-foreground">静岡 ポットスティルK</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">静岡 ポットスティルKの定価｜各版の希望小売価格・本数とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>ガイアフローの商品告知で確認できたポットスティルKは<strong>{EDS.length}本</strong>です（2022年の初版〜2026年版）。</li>
              <li>希望小売価格（税込）は<strong>11,473円〜18,150円</strong>。2023年11月の版から容量が700mlから500mlに変わっています。</li>
              <li>最新の2026年版（ゴールデンプロミス・50.5%）は<strong>13,948円（税込）</strong>と告知されています。</li>
              <li>ヤフオクの落札は版ごとに20件未満のため、中央値ではなく範囲だけを掲載しています。</li>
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

          <h2 id="teika">1. ポットスティルKの定価一覧（11本）</h2>
          <p>
            ガイアフロー株式会社の公式ブログに掲載された各商品の告知から、商品名・発売時期・容量・度数・希望小売価格・販売数量を転記しました。発売時期の古い順に並べています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>版</th><th>発売</th><th>容量・度数</th><th>希望小売価格（税込）</th><th>販売数量</th></tr>
              </thead>
              <tbody>
                {EDS.map((e) => (
                  <tr key={e.key}>
                    <td><a href={e.url} className={linkCls} rel="noopener" target="_blank">{e.name}</a></td>
                    <td>{e.release}</td>
                    <td>{e.ml}ml・{e.abv}</td>
                    <td>{yenFmt(e.inc)}</td>
                    <td>{e.bottles}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※各告知より（{off.checked_at}確認）。「—」は告知に販売数量の記載がない版です。カスクストレングスは会員向けの抽選販売のみで、酒類販売店での一般販売は行わないと案内されています。価格は告知時のもので、その後の改定は確認していません。
          </p>
          <p>
            1mlあたりで比べると、700mlの純日本大麦 初版は約25.9円、500mlの純日本大麦（2023年版以降）は約29.8円、純外国産大麦の500ml版は約22.9円です（当サイト計算）。
            容量が500mlに変わってからは、同じ大麦の区分では価格がそろっており、純日本大麦の版が純外国産大麦の版より3,432円高い設定が続いています。
          </p>

          <h2 id="k">2. 蒸留機「K」と大麦の産地</h2>
          <p>
            静岡蒸溜所には、初留（1回目の蒸留）用の蒸留機が2基あります。
            「K」は閉鎖した軽井沢蒸溜所から移設した、1950年代に国内で製作された間接加熱式の蒸留機で、細く長いラインアームを持ち、軽やかで華やかな原酒になると告知では説明されています。
            もう一基の「W」は薪を使う直火式です。静岡蒸溜所は初留蒸留機ごとに原酒を分けて熟成させ、単一の初留蒸留機の原酒だけで造る製品を「シングルウォッシュスティル・ウイスキー」と呼んでいます。
          </p>
          <p>
            ポットスティルKは、さらに大麦の産地で「純日本大麦」と「純外国産大麦」に分けて発売されています。
            2022年の純日本大麦 初版は国内販売2,500本で、日本産大麦麦芽での蒸留が全体の生産量の中でまだ少ないことが理由とされていました。
            2026年版は、かつて軽井沢蒸溜所が採用していた英国の大麦品種「ゴールデンプロミス」を100%使い、蒸留機Kで初留した点が告知で強調されています。
            ガイアフローのブレンデッドウイスキーの定価は<Link href="/articles/gaiaflow-blended-m/" className={linkCls}>ガイアフロー ブレンデッドM</Link>にまとめています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額（版ごと）</h2>
          <p>
            ヤフオクの落札済みオークションを「ポットスティルK」「ポットスティルＫ」「ポットスティル K 静岡」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。
            タイトルの「初版」「2023」「北」「南」「シズオカ」などの表記で版を分け、2本セット・ユナイテッドSなどとの組み合わせ、ほかの蒸溜所の「ポットスティル」を含む商品は除いています。外れ値はIQR（四分位範囲の1.5倍）で除きました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>版</th><th>件数</th><th>落札額の範囲</th><th>希望小売価格（税込）</th></tr>
              </thead>
              <tbody>
                {EDS.map((e) => {
                  const a = Y[e.key];
                  const n = a ? a.filtered_n : 0;
                  return (
                    <tr key={e.key}>
                      <td>{e.name}（{e.ml}ml）</td>
                      <td>{n > 0 ? `n=${n}件` : "0件"}</td>
                      <td>{n > 0 ? range(a) : "確認できず"}</td>
                      <td>{yenFmt(e.inc)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。すべての版が20件未満のため中央値は掲載していません。
          </p>
          <p>
            確認できた落札は、すべての版で希望小売価格（税込）を下回っていました。
            最も高い価格で告知された純日本大麦 初版（18,150円）でも落札は6,500〜9,130円の範囲です。
            版ごとの取引数が少なく、1件の結果で範囲が大きく動くため、売却を考える場合は複数の買取業者に査定を依頼し、版名と容量を正確に伝えることをおすすめします。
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
            <li>ガイアフロー株式会社 公式ブログの各商品告知（2022年5月16日〜2026年9月18日の10本。各版のリンクは1章の表、{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認し、版ごとに分けています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/gaiaflow-blended-m/" className={linkCls}>ガイアフロー ブレンデッドMの定価</Link></li>
              <li><Link href="/articles/far-east-of-peat/" className={linkCls}>ファーイーストオブピートの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
