import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import brandsData from "@/data/brands.json";

export const metadata: Metadata = {
  title: "響の買取相場2026 — NV/17年/21年/30年の全銘柄を解説 [業者比較・高く売る7つのポイント]",
  description:
    "響の買取価格を買取店6店の掲示で年数別に比較（2027年1月1日確認）。箱ありで響21年65,000〜69,500円、響30年515,000〜540,000円、響17年36,000〜50,000円、ノンエイジ8,000〜9,800円。箱なし・ホログラムシールなしの価格、ヤフオク落札中央値、高く売るコツも掲載。",
};

type Brand = {
  slug: string;
  name_ja: string;
  origin: string;
  yahoo_median_jpy_180d: number | null;
  yahoo_sample_n: number;
  yahoo_fetched_at: string | null;
};

const brands = (brandsData as Brand[]).filter((b) => b.origin === 'サントリー');
const fetchedDates = brands
  .map((b) => b.yahoo_fetched_at)
  .filter((d): d is string => !!d)
  .sort();
const latestFetch = fetchedDates[fetchedDates.length - 1] ?? "—";

function formatJPY(n: number | null, sufficient: boolean): string {
  if (!sufficient || n == null) return "市場相場データ集計中";
  return `¥${n.toLocaleString("ja-JP")}`;
}

// 本文の中央値・件数は brands.json（週次更新）から出す。20件未満は「集計中」（2027-01-01 直書きをやめた）
const medianText = (slug: string): string => {
  const b = brands.find((x) => x.slug === slug);
  if (!b || b.yahoo_median_jpy_180d == null || b.yahoo_sample_n < 20) return "集計中";
  return `${b.yahoo_median_jpy_180d.toLocaleString("ja-JP")}円`;
};
const sampleN = (slug: string): number => brands.find((x) => x.slug === slug)?.yahoo_sample_n ?? 0;

// 買取店の掲示価格（2027-01-01 に6店の掲載ページで確認）。更新日・条件は各店の表記。取り直すときは6店まとめて。
const STORE_CHECKED = "2027年1月1日";
const storeRows: { slug: string; name: string; boxed: string; noBox: string; detail: string }[] = [
  {
    slug: "hibiki-nv",
    name: "響 ジャパニーズハーモニー（NV）",
    boxed: "8,000〜9,800円",
    noBox: "8,500〜9,000円",
    detail: "ストックラボ 8,800〜9,800円・ファイブニーズ 9,400円・LINXAS／キングラムリカー 9,000円（箱の有無を問わず）・リカスタ 8,800円（箱なし 8,500円）・大黒屋 8,000円（箱の区分なし）",
  },
  {
    slug: "hibiki-12",
    name: "響12年",
    boxed: "30,000〜35,000円",
    noBox: "27,000〜31,000円",
    detail: "ファイブニーズ 35,000円・ストックラボ 34,000〜35,000円・リカスタ 34,000円・LINXAS 33,000円・大黒屋 30,000円",
  },
  {
    slug: "hibiki-17",
    name: "響17年",
    boxed: "36,000〜50,000円",
    noBox: "36,000〜45,000円",
    detail: "キングラムリカー 50,000円（休売直前タイプ・上開き箱）・大黒屋 48,000円・LINXAS／リカスタ 45,000円・ファイブニーズ 40,000円・ストックラボ 36,000〜37,000円",
  },
  {
    slug: "hibiki-21",
    name: "響21年（ホログラムシール付き）",
    boxed: "65,000〜69,500円",
    noBox: "55,000〜62,000円",
    detail: "ファイブニーズ 69,500円（シールの区別なし）・LINXAS 67,000円・ストックラボ 66,000〜67,000円・リカスタ 66,000円・大黒屋／キングラムリカー 65,000円",
  },
  {
    slug: "hibiki-30",
    name: "響30年（ホログラムシール付き・完品）",
    boxed: "515,000〜540,000円",
    noBox: "450,000〜451,000円",
    detail: "LINXAS 540,000円・ファイブニーズ 537,000円（シールの区別なし）・リカスタ 530,000円・ストックラボ 515,000〜516,000円・大黒屋 515,000円。箱なしの欄はストックラボの「付属品欠如 or ダメージあり」",
  },
];
const storeSources: [string, string, string][] = [
  ["LINXAS", "https://linxas.shop/whiskey/hibiki/", "2026-12-23 更新"],
  ["ストックラボ", "https://www.stock-lab.com/osake-kaitori/whiskey/hibiki/", "2026-12-31 更新"],
  ["大黒屋", "https://kaitori.e-daikoku.com/liquor/whisky/hibiki/", "2026-12-29 更新"],
  ["キングラムリカー", "https://kingram-liquor.jp/price-list/", "2026-12-29 更新"],
  ["ファイブニーズ", "https://www.sakekaitori.com/whisky/japanese_whiskey/hibiki_brand/", "価格の更新日の記載なし"],
  ["リカスタ", "https://www.licasta.com/item/whisky/hibiki/", "日付表記なし"],
];

const faqPrice = `買取店の掲示価格は、箱ありで 響ジャパニーズハーモニー 8,000〜9,800円、響12年 30,000〜35,000円、響17年 36,000〜50,000円、響21年 65,000〜69,500円、響30年 515,000〜540,000円です（${STORE_CHECKED}に6店の掲載ページで確認）。参考として、ヤフオクの過去180日落札中央値は、NV ${medianText("hibiki-nv")}、17年 ${medianText("hibiki-17")}、21年 ${medianText("hibiki-21")}、30年 ${medianText("hibiki-30")}です（個人間の落札額で、店舗の買取額ではありません）。`;

function FaqSchema() {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "響の市場相場はいくらですか？", acceptedAnswer: { "@type": "Answer", text: faqPrice } },
      { "@type": "Question", name: "開封済みの響は買い取ってもらえますか？", acceptedAnswer: { "@type": "Answer", text: "業者によりますが、開封済みは買取不可とする業者が多くなっています。買取対応している場合でも査定額は未開封品より下がります。未開封維持を強く推奨します。" } },
      { "@type": "Question", name: "箱や付属品がなくても売れますか？", acceptedAnswer: { "@type": "Answer", text: "本体のみでも買取可能ですが、化粧箱付きより掲示価格は下がります。大黒屋の響17年は箱あり48,000円・箱なし38,000円です（2027年1月1日確認）。可能な限り元の状態で保管しておくことが重要です。" } },
      { "@type": "Question", name: "響17年は終売だと聞きましたが、今後相場はどうなりますか？", acceptedAnswer: { "@type": "Answer", text: "サントリー公式の表記は「休売中」です。2018年の休売以降、流通在庫が減少し、相場は中長期的な上昇基調にあります。ただし短期的にはオークション需給で変動するため、本サイトの週次中央値で直近相場を確認した上で売却タイミングを判断してください。" } },
      { "@type": "Question", name: "響と山崎、どちらが高く売れますか？", acceptedAnswer: { "@type": "Answer", text: "同熟成年数で比較した場合、シングルモルトである山崎の方が二次流通価値は高い傾向です（特に12年以上）。ブレンデッドの響は安定した需要があり、流動性が高い傾向があります。" } },
      { "@type": "Question", name: "個人売買とプロ買取、どちらが有利ですか？", acceptedAnswer: { "@type": "Answer", text: "フリマアプリ・オークションは市場相場に近い金額で売却できる可能性がある一方、贋作トラブル・送料・梱包リスク・手数料が発生します。手間と保証を考えると、複数業者の相見積もりで売却するのが現実的な選択肢です。" } },
      { "@type": "Question", name: "査定で減額される主な理由は何ですか？", acceptedAnswer: { "@type": "Answer", text: "主な減額要因は (1)液面減少、(2)ラベル汚れ・破れ、(3)キャップ錆び、(4)外箱欠品・破損、(5)シリアル不鮮明、(6)保管環境の悪さによる劣化です。減額の幅は業者やボトルによって異なります。" } },
      { "@type": "Question", name: "古い響でも買い取ってもらえますか？", acceptedAnswer: { "@type": "Answer", text: "古いロットはヴィンテージ価値が加算されるケースがあります。特に終売前の17年や旧ボトルデザインは、コレクター需要から高値が付く可能性があります。ヴィンテージ評価ができる専門業者での査定を推奨します。" } },
      { "@type": "Question", name: "査定後にキャンセルできますか？", acceptedAnswer: { "@type": "Answer", text: "多くの業者で査定後・契約前のキャンセルは可能です。出張買取の場合も多くはクーリングオフの対象となりますが、業者ごとに約款が異なるため、契約前に必ずキャンセル条件・期限を確認してください。" } },
      { "@type": "Question", name: "海外オークションに自分で出品する選択肢はありますか？", acceptedAnswer: { "@type": "Answer", text: "理論上は可能です。手数料の例として、イギリスのオークション Whisky.Auction の公式の料金表（2027年1月2日確認）では、出品者に1点5ポンドの出品料と落札額の2.5〜20%（落札額が高いほど低い率。20〜999.99ポンドは10%）、落札者に落札額の15%がかかります（出品者の料金にはVATを加算）。ほかに輸出書類・関税対応、梱包・配送のリスク管理、入金タイミングも考えると、個人で実施するのは容易ではありません。海外バイヤー網を持つ業者を経由する方が、手取り・スピード両面で有利になる傾向があります。" } },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />;
}

export default function HibikiKaitoriPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"\u97ff\u306e\u5e02\u5834\u76f8\u5834\u3068\u696d\u8005\u6bd4\u8f03\u30ac\u30a4\u30c9\", \"description\": \"\u97ff\u306e\u5e02\u5834\u76f8\u5834\uff08Yahoo Auctions \u904e\u53bb180\u65e5\u843d\u672d\u4e2d\u592e\u5024\uff09\u3092\u5168\u30b0\u30ec\u30fc\u30c9\u7db2\u7f85\u3002\u6700\u65b0\u6570\u5024\u3001\u8cb7\u53d6\u5e976\u5e97\u306e\u63b2\u793a\u4fa1\u683c\u3001\u696d\u8005\u6bd4\u8f03\u30ea\u30f3\u30af\u3092\u63b2\u8f09\u3002\", \"url\": \"https://peatbid.com/articles/hibiki-kaitori/\", \"datePublished\": \"2026-05-14T00:00:00+09:00\", \"dateModified\": \"2026-05-18T00:00:00+09:00\", \"author\": {\"@type\": \"Organization\", \"name\": \"PeatBid\u7de8\u96c6\u90e8\", \"url\": \"https://peatbid.com/editorial/\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"PeatBid\", \"url\": \"https://peatbid.com\"}, \"mainEntityOfPage\": {\"@type\": \"WebPage\", \"@id\": \"https://peatbid.com/articles/hibiki-kaitori/\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"\u30db\u30fc\u30e0\", \"item\": \"https://peatbid.com/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"\u97ff\u306e\u5e02\u5834\u76f8\u5834\"}]}" }} />
      <FaqSchema />
      <div className="max-w-3xl mx-auto px-4 py-10 md:py-16">
        <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
          <ol className="flex items-center gap-1">
            <li><Link href="/" className="hover:text-amber-dark transition-colors">ホーム</Link></li>
            <li className="breadcrumb-sep" />
            <li><span className="text-foreground">響の市場相場</span></li>
          </ol>
        </nav>

        <div className="article-hero mb-8">
          <Image src="/images/article-hibiki.png" alt="響の市場相場" width={1200} height={400} className="w-full h-[220px] object-cover rounded-xl" priority />
          <div className="article-hero-overlay rounded-xl" />
        </div>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">響の市場相場と業者比較ガイド</h1>
          <p className="text-warm-gray text-sm mb-8">最終更新: {latestFetch}（週次自動取得）</p>

          <section aria-labelledby="quick-price" className="bg-white border-2 border-amber/40 rounded-xl p-5 mb-8 not-prose">
            <h2 id="quick-price" className="text-lg font-bold text-ink mb-2">響の買取価格一覧（年数別・{STORE_CHECKED}確認）</h2>
            <p className="text-sm text-ink mb-3"><strong>響の買取価格は、買取店6店の掲示（箱あり・未開封・700ml）で、21年が 65,000〜69,500円、30年が 515,000〜540,000円、17年が 36,000〜50,000円、ノンエイジが 8,000〜9,800円</strong>です。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b-2 border-amber/40 text-left text-warm-gray text-xs"><th className="py-2 pr-3">銘柄</th><th className="py-2 pr-3 text-right">箱あり</th><th className="py-2 text-right">箱なし</th></tr></thead>
                <tbody>
                  {storeRows.map((r) => (
                    <tr key={r.slug} className="border-b border-warm-border/60">
                      <th scope="row" className="py-2 pr-3 text-left font-normal"><Link href={`/articles/${r.slug}-kaitori/`} className="text-amber-dark underline hover:text-burgundy">{r.name}</Link></th>
                      <td className="py-2 pr-3 text-right font-bold whitespace-nowrap">{r.boxed}</td>
                      <td className="py-2 text-right whitespace-nowrap">{r.noBox}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="text-xs text-warm-gray leading-relaxed mt-3 space-y-1">
              {storeRows.map((r) => (
                <li key={r.slug}><strong>{r.name}</strong>: {r.detail}</li>
              ))}
            </ul>
            <p className="text-xs text-warm-gray leading-relaxed mt-3">ホログラムシールの無い響は価格が下がります。21年は LINXAS 59,000円・大黒屋 53,000円（箱あり）、30年は大黒屋 455,000円・リカスタ 450,000円（完品）の掲示です。観音開きの箱や花鳥風月などの意匠ボトルは別の価格です（<Link href="/articles/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy">響30年の仕様別の買取価格</Link>・<Link href="/articles/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy">響21年の買取相場</Link>）。</p>
            <p className="text-xs text-warm-gray leading-relaxed mt-2">出典: {storeSources.map(([n, u, d], i) => (
              <span key={n}>{i > 0 ? "・" : ""}<a href={u} target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">{n}</a>（{d}）</span>
            ))}。掲示価格は各店の参考額で、実際の買取額はボトルの状態・付属品と査定で決まります。</p>
          </section>

          <p>サントリー響は、1989年に発売された日本を代表するブレンデッドウイスキーです。山崎・白州・知多の3つの蒸溜所原酒をブレンドしたフラッグシップで、国際品評会での連続受賞、終売・休売による供給制限、アジア富裕層からの強い需要などを背景に、二次流通市場でも安定した高値で取引されています。</p>

          <p>本記事では、響シリーズの<strong>全銘柄を網羅</strong>し、それぞれの市場相場（Yahoo Auctions 過去180日落札中央値、IQR外れ値除去後）、特徴、価格背景、そして高値で売却するための実践テクニックまで一気通貫で解説します。</p>

          <div className="bg-cream border border-warm-border rounded-lg p-5 my-6 not-prose text-sm">
            <p className="font-bold mb-2 text-foreground">この記事でわかること</p>
            <ul className="list-disc pl-5 space-y-1 text-warm-gray">
              <li>響シリーズ全4銘柄（NV / 17年 / 21年 / 30年）の最新市場相場</li>
              <li>各銘柄の特徴・テイスティングノート・価格背景</li>
              <li>状態・付属品と査定額に影響する要素</li>
              <li>響を高く売るための実践テクニック7つ</li>
              <li>偽物・贋作を見分けるチェックポイント</li>
              <li>おすすめ買取業者3社の比較と選び方</li>
              <li>売却の5つのステップ</li>
            </ul>
          </div>

          <h2 id="lineup">響シリーズ全銘柄の市場相場一覧</h2>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>グレード</th>
                  <th>市場相場（Yahoo中央値）</th>
                  <th>サンプル数</th>
                </tr>
              </thead>
              <tbody>
                {brands.map((b) => {
                  const sufficient = b.yahoo_median_jpy_180d != null && b.yahoo_sample_n >= 20;
                  return (
                    <tr key={b.slug}>
                      <td><Link href={`/articles/${b.slug}-kaitori/`} className="text-amber-dark hover:text-burgundy underline"><strong>{b.name_ja}</strong></Link></td>
                      <td>{formatJPY(b.yahoo_median_jpy_180d, sufficient)}</td>
                      <td className="text-xs text-warm-gray">{sufficient ? `n=${b.yahoo_sample_n}` : "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-warm-gray">※市場相場は Yahoo Auctions 過去180日の落札データの中央値（IQR外れ値除去後）です。業者の買取査定額はこの市場相場をベースに各社の在庫・キャンペーン・状態評価で算出されます。最新の業者査定額は各業者ページでご確認ください。</p>

          <h2 id="each-lineup">響シリーズ 銘柄別ガイド</h2>

          <p>響は単一の商品ではなくシリーズで構成されており、銘柄ごとに価格帯・流通量・買い手層が大きく異なります。ここでは現行・代表的な4銘柄について、特徴・市場相場・価格背景を整理します。</p>

          <h3>響ジャパニーズハーモニー（NV）</h3>
          <p>響シリーズの入門グレードで、年数表記のないノンエイジです。2015年の発売以来、世界中で響ブランドの裾野を広げてきました。Yahoo中央値は <strong>{medianText("hibiki-nv")}</strong>と、響シリーズの中では比較的入手しやすい価格帯です。サンプル数 n={sampleN("hibiki-nv")} と流通量も多く、市場が安定しているのが特徴です。</p>
          <ul>
            <li><strong>テイスティング傾向</strong>: 蜂蜜・オレンジピール・白檀のような甘やかさとフローラルな広がり。フィニッシュは短〜中程度で軽やか</li>
            <li><strong>買い手層</strong>: ウイスキー入門者から日常飲用層まで幅広い</li>
            <li><strong>査定のポイント</strong>: 付属の化粧箱の有無、未開封・液面、ラベルの汚れ。比較的相場通りの査定が出やすい銘柄</li>
            <li><Link href="/articles/hibiki-nv-kaitori/">響ジャパニーズハーモニー 詳細ガイド →</Link></li>
            <li><Link href="/articles/hibiki-blossom-harmony-kaitori/">響 ブロッサムハーモニー（2021〜2026年版）の買取相場 →</Link></li>
            <li><Link href="/articles/hibiki-12-kaitori/">響12年（700ml・免税店版 TRAVEL EXCLUSIVE）の買取相場 →</Link></li>
          </ul>

          <h3>響17年</h3>
          <p>長年にわたり響シリーズの中核を担ってきた17年熟成のボトルです。<strong>2018年に休売</strong>が報じられて以降（サントリー公式の表記は「休売中」）、市場流通量が急減し、現在のYahoo中央値は <strong>{medianText("hibiki-17")}</strong>と発売当時の数倍水準で取引されています。サンプル数 n={sampleN("hibiki-17")} と取引は活発で、買取業者の在庫需要も継続的に高い水準です。</p>
          <ul>
            <li><strong>テイスティング傾向</strong>: 山崎・白州モルトを軸に、ミズナラ樽由来の伽羅・香木様の余韻が長く続く。バランスの良い厚みと複雑性</li>
            <li><strong>買い手層</strong>: ジャパニーズウイスキー愛飲家、コレクター、海外バイヤー</li>
            <li><strong>査定のポイント</strong>: 箱の有無で掲示価格が分かれます。大黒屋は 48,000円／38,000円、LINXAS は 45,000円／38,000円、キングラムリカーは 50,000円／45,000円（箱あり／箱なし・2027年1月1日確認）</li>
            <li><Link href="/articles/hibiki-17-kaitori/">響17年 詳細ガイド →</Link></li>
          </ul>

          <h3>響21年</h3>
          <p>21年以上熟成原酒のみをブレンドした、響シリーズの最高峰の一つです。<strong>ISC（International Spirits Challenge）で2010年・2013年など複数回トロフィー受賞</strong>歴を持つフラッグシップです。Yahoo中央値は <strong>{medianText("hibiki-21")}</strong>、サンプル数 n={sampleN("hibiki-21")} です。</p>
          <ul>
            <li><strong>テイスティング傾向</strong>: 熟したフルーツ、蜂蜜、シェリー樽由来の重層的な甘み、ミズナラの伽羅香。フィニッシュは非常に長い</li>
            <li><strong>買い手層</strong>: 中級〜上級コレクター、贈答用需要、海外オークション参加層</li>
            <li><strong>査定のポイント</strong>: 付属品の有無、化粧箱の傷み、ラベルの色褪せ。シリアル管理や購入証明があれば査定が伸びる傾向</li>
            <li><Link href="/articles/hibiki-21-kaitori/">響21年 詳細ガイド →</Link></li>
          </ul>

          <h3>響30年</h3>
          <p>響シリーズの頂点に位置する長期熟成ボトルです。年間生産本数が極端に限られ、Yahoo中央値は <strong>{medianText("hibiki-30")}</strong>、サンプル数 n={sampleN("hibiki-30")} と、希少性が直接価格に反映される銘柄です。国内オークション・海外オークションの双方で高額落札が常態化しています。</p>
          <ul>
            <li><strong>テイスティング傾向</strong>: 深い琥珀色、濃厚なドライフルーツ、ナッツ、シガーボックス、ミズナラ由来の伽羅香が複合的に重なる</li>
            <li><strong>買い手層</strong>: 国内外コレクター、投資家、海外ハイエンドオークション参加層</li>
            <li><strong>査定のポイント</strong>: 木箱・冊子・保証書・カートンが揃っているかが最重要。輸出向け査定ルートを持つ業者で大きな差が出ます</li>
            <li><Link href="/articles/hibiki-30-kaitori/">響30年 詳細ガイド →</Link></li>
          </ul>

          <div className="bg-cream border border-warm-border rounded-lg p-5 my-6 not-prose">
            <p className="text-sm font-bold mb-2">編集部メモ：銘柄選びと売却タイミング</p>
            <p className="text-sm text-warm-gray leading-relaxed">同じ「響」でも、年式が上がるにつれて<strong>付属品の重要度</strong>と<strong>査定業者の選定精度</strong>が査定額に与える影響が指数関数的に大きくなります。NV→17→21→30と進むほど、地元のリサイクルショップではなく<strong>ウイスキー専門業者・海外バイヤー網を持つ業者</strong>での査定をおすすめします。</p>
          </div>

          <h2 id="history">響ブランドの歴史と市場価値の形成</h2>

          <h3>1. 1989年: サントリー創業90周年記念ボトルとしての誕生</h3>
          <p>響は、サントリー創業90周年を記念して1989年に登場しました。当初は<strong>「響17年」</strong>のみのラインナップで、山崎・白州・知多原酒の高度なブレンドにより、ジャパニーズウイスキーの新基準を打ち立てた製品です。</p>

          <h3>2. 国際的品評会での連続受賞</h3>
          <p>2003年以降、響17年・21年・30年は ISC（International Spirits Challenge）、WSC（Whisky Magazine Awards 等）で最高賞を複数回獲得しています。日本のブレンデッドウイスキーが世界最高水準であることを示し、海外コレクター需要を急拡大させました。</p>

          <h3>3. 2018年: 響17年の休売と市場急変</h3>
          <p>2018年、響17年の<strong>休売</strong>が報じられました（サントリー公式の表記は「休売中」）。流通在庫が急減する中、コレクター・投資家・海外バイヤーが一斉に取得に動き、休売前の希望小売価格を大きく上回る価格で取引される状況が定着しました。これは響シリーズ全体の市場価値再評価のきっかけとなっています。</p>

          <h3>4. アジア富裕層の参入</h3>
          <p>2010年代後半以降、中国本土・香港・台湾・シンガポール・中東圏の富裕層がジャパニーズウイスキー市場に本格的に参入しています。ボウモア・マッカランと並んで響はアジア圏の二次流通市場で看板銘柄となり、国内相場を海外落札が押し上げる構造が定着しました。</p>

          <h3>5. 「液体資産」としての地位</h3>
          <p>近年、株式・債券・不動産以外の代替資産として、ジャパニーズウイスキーは<strong>「液体資産」</strong>と呼ばれる投資対象として認知されています。響はこのカテゴリーの中核銘柄で、ポートフォリオの一部として保有されるケースが増えています。</p>

          <h3>6. 模倣品・贋作リスクの増加</h3>
          <p>市場価格の上昇に伴い、模倣品・贋作も国内外で確認されています。後述の<a href="#fake">偽物の見分け方</a>で具体的なチェックポイントを解説しますが、特に響21年・30年は購入経路・付属品の整合性確認が高額査定の鍵となります。</p>

          <h2 id="why-expensive">なぜ響シリーズは高額になるのか</h2>

          <p>響の市場価格が高水準で安定している背景には、需給両面の構造的な要因があります。</p>

          <h3>需給ギャップが恒常的に大きい</h3>
          <ul>
            <li><strong>原酒の枯渇</strong>: 山崎・白州蒸溜所の高熟成原酒（17年以上）は仕込み年が限られ、現在の出荷ペースで枯渇に向かっている</li>
            <li><strong>新規仕込み増産の効果は最低17年後</strong>: 増産策が市場に反映されるまで物理的なタイムラグが大きく、短期的な需給改善は困難</li>
            <li><strong>世界的な日本ウイスキー需要拡大</strong>: 既存ファン層 + 新興市場（特にアジア）からの需要が継続的に拡大</li>
          </ul>

          <h3>ブランド価値の三層構造</h3>
          <ul>
            <li><strong>飲用価値</strong>: テイスティング体験そのものの価値</li>
            <li><strong>コレクション価値</strong>: ボトル所有によるステータス・ライフスタイル価値</li>
            <li><strong>投資価値</strong>: 値上がり益を期待した資産保有としての価値</li>
          </ul>
          <p>響はこの3層すべてに該当する稀有なブランドで、需要層が広いため、相場が下落しにくい特性を持ちます。</p>

          <h2 id="state-price">箱・ホログラムシール・状態による価格の違い</h2>

          <p>買取店の掲示価格で差が分かるのは、箱とホログラムシールの有無です（2027年1月1日確認）。</p>

          <ul>
            <li><strong>箱の有無</strong>: {storeRows.filter((r) => r.slug !== "hibiki-nv").map((r) => `${r.name.replace(/（.*?）/, "")} ${r.boxed}→${r.noBox}`).join("、")}（箱あり→箱なし。響30年の箱なしは「付属品欠如 or ダメージあり」の価格）</li>
            <li><strong>ホログラムシールの有無</strong>: 大黒屋の響21年は箱ありで 65,000円→53,000円、リカスタの響30年（完品）は 530,000円→450,000円（シールあり→なし）</li>
            <li><strong>ラベルの汚れ・液面の低下・開封済み</strong>: 掲示価格に区分がなく、実物の査定で決まります。写真を送って事前に確認してください</li>
          </ul>

          <h2 id="takaku-uru">響を高く売る7つの実践テクニック</h2>

          <ol>
            <li>
              <strong>付属品をすべて揃える</strong> — 外箱・冊子・カートン・ホログラムシールの有無で査定額が変わります。年式が上がる（21年・30年）ほど影響度が大きく、特に木箱・保証書は必ず保管してください。
            </li>
            <li>
              <strong>未開封のまま売却する</strong> — 開封済みは買取不可とする業者が多く、買い取る場合も査定額は下がります。コレクション・投資目的で取得したボトルは、未開封のまま保管することをおすすめします。
            </li>
            <li>
              <strong>複数業者で必ず相見積もりを取る</strong> — 同じ響でも業者ごとの販路（国内卸 / 海外バイヤー網 / オークション出品）の違いで <strong>数万〜数十万円</strong>の差が出ます。最低3社、可能なら5社の見積もり比較を推奨します。
            </li>
            <li>
              <strong>適切な保管環境を維持する</strong> — 直射日光と急激な温度変化を避け、室温（15〜20℃）の暗所で<strong>縦置き</strong>保管。横置きはコルク劣化の原因になります。
            </li>
            <li>
              <strong>需要が高まる時期を狙う</strong> — 12月の歳暮シーズン、3月の年度末贈答需要、お盆前など、業者の在庫補充タイミングを狙うとキャンペーン上乗せが期待できます。
            </li>
            <li>
              <strong>購入証明・シリアル・購入経路を明示する</strong> — 正規輸入品・並行輸入品・抽選当選品など、購入経路を説明できる個体は査定が伸びる傾向があります。特に響30年は <strong>シリアル番号・購入時のレシート</strong>の保管が査定額に影響します。
            </li>
            <li>
              <strong>ウイスキー専門業者を優先する</strong> — 総合リサイクル業者と専門業者では、響の二次流通価値を正しく評価できる体制が異なります。海外オークション出品ルートを持つ業者ほど、響21年・30年の査定上限が高くなる傾向にあります。
            </li>
          </ol>

          <h2 id="fake">響の偽物・贋作を見分けるチェックポイント</h2>

          <p>市場価格の上昇とともに、響シリーズの模倣品・贋作も国内外で確認されています。買取に出す前に、自分自身でも以下のポイントを確認しておくと安心です。</p>

          <h3>パッケージ・ラベルのチェック</h3>
          <ul>
            <li><strong>箱の質感・印字</strong>: 正規品は紙質・箔押しの精度が高いのが特徴です。色味が薄い、印字がずれている、書体がわずかに異なる場合は注意が必要です</li>
            <li><strong>ラベルの貼付精度</strong>: わずかな傾き、糊のはみ出し、文字の滲みがあれば疑わしい</li>
            <li><strong>ホログラムシール</strong>: 響17年・21年・30年には正規品識別の要素が含まれており、角度を変えて見たときの輝き方が均一かを確認</li>
          </ul>

          <h3>ボトル本体のチェック</h3>
          <ul>
            <li><strong>24面カット</strong>: 響の特徴である24面カットのボトルです。面の角度・対称性が不正確なものは注意が必要です</li>
            <li><strong>ガラスの厚み・重量感</strong>: 正規品はしっかりとした重量があり、底面の刻印やロゴが鮮明</li>
            <li><strong>液面・色合い</strong>: 同年式・同熟成度の他個体と比較して、色味が極端に異なる場合は疑わしい</li>
          </ul>

          <h3>キャップ・封緘のチェック</h3>
          <ul>
            <li><strong>キャップの色・印字</strong>: 響17年・21年などはキャップに細かな印字が施されています。版ずれ・かすれは要警戒</li>
            <li><strong>封緘シール</strong>: 開封防止の封緘が雑、または明らかに再貼付された痕跡がある場合は注意</li>
          </ul>

          <div className="bg-cream border border-warm-border rounded-lg p-5 my-6 not-prose">
            <p className="text-sm font-bold mb-2">編集部メモ：疑わしい場合は</p>
            <p className="text-sm text-warm-gray leading-relaxed">「もしかして偽物では？」と少しでも感じたら、ウイスキー専門の買取業者で<strong>真贋鑑定を含む査定</strong>を依頼するのが安全です。専門業者は鑑定経験が豊富で、買取後の流通責任を負う立場から、無料で鑑定を行う場合が多くあります。</p>
          </div>

          <h2 id="partners">おすすめ買取業者3社の特徴と選び方</h2>

          <p>響の買取に対応している主要業者は多数ありますが、響シリーズに適した販路と査定体制を持つ業者を選ぶことで、最終手取り額が大きく変わります。ここでは、編集部が選定した主要3社の特徴を整理します。</p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-6 my-8 not-prose">
            <h3 className="font-bold text-base mb-3 text-center">参考買取相場（各業者公式ページ）</h3>
            <p className="text-sm text-warm-gray text-center mb-4">業者買取額は各社の在庫状況・キャンペーンにより変動します。最新の査定額は各業者ページで直接ご確認ください。</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <a href="https://linxas.shop/whiskey/" target="_blank" rel="noopener noreferrer nofollow" className="block bg-white border border-amber/40 rounded-lg text-amber-dark text-center text-sm font-semibold py-2 hover:bg-amber/10 transition-colors">LINXAS →</a>
              <a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.1195.3067&dna=48268" target="_blank" rel="nofollow noopener sponsored" className="block bg-white border border-amber/40 rounded-lg text-amber-dark text-center text-sm font-semibold py-2 hover:bg-amber/10 transition-colors">バイセル →</a><img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.1195.3067&dna=48268" width={1} height={1} alt="" style={{ border: "none" }} />
              <a href="https://px.a8.net/svt/ejp?a8mat=4BGV64+87B8JM+35HU+1NO9YQ" target="_blank" rel="nofollow noopener sponsored" className="block bg-white border border-amber/40 rounded-lg text-amber-dark text-center text-sm font-semibold py-2 hover:bg-amber/10 transition-colors">福ちゃん →</a><img src="https://www14.a8.net/0.gif?a8mat=4BGV64+87B8JM+35HU+1NO9YQ" width={1} height={1} alt="" style={{ border: "none" }} />
              
            </div>
          </div>

          <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
            <div className="border border-warm-border bg-white rounded-lg p-5">
              <p className="text-xs text-amber-dark font-bold mb-1">LINXAS</p>
              <p className="text-sm font-bold mb-2">ウイスキー専門の高額査定路線</p>
              <p className="text-xs text-warm-gray leading-relaxed">ジャパニーズウイスキー専門の査定体制を整えています。海外の販路を持ち、響21年・30年など高額帯で高い見積もりが出やすい傾向があります。</p>
            </div>
            <div className="border border-warm-border bg-white rounded-lg p-5">
              <p className="text-xs text-amber-dark font-bold mb-1">バイセル</p>
              <p className="text-sm font-bold mb-2">出張買取の全国対応力</p>
              <p className="text-xs text-warm-gray leading-relaxed">出張は離島を除く全国に対応し、申込から最短即日で訪問します（公式）。複数本のまとめ売りや引っ越し時の処分など、まとまった量の売却に適しています。</p>
            </div>
            <div className="border border-warm-border bg-white rounded-lg p-5">
              <p className="text-xs text-amber-dark font-bold mb-1">福ちゃん</p>
              <p className="text-sm font-bold mb-2">古酒対応とバランス型</p>
              <p className="text-xs text-warm-gray leading-relaxed">骨董・古酒を含めて幅広く取り扱っており、響NV〜17年など流通量の多い銘柄で安定した買取実績があります。</p>
            </div>
          </div>

          <p className="text-xs text-warm-gray">※ 上記は、各社の公式情報と編集部の独自評価にもとづきます。最終的な査定額は個別状況により異なるため、複数社の相見積もりを推奨します。アフィリエイトリンクを含みます。</p>

          <h2 id="process">響を売却する5ステップ</h2>

          <ol>
            <li>
              <strong>STEP 1: 銘柄・状態の確認</strong>
              <p>手元の響がどのグレードか（NV / 17年 / 21年 / 30年）、付属品（外箱・冊子・カートン・ホログラム）が揃っているか、未開封かどうかを確認します。本記事の<a href="#lineup">相場一覧</a>で、おおよその目安をご確認ください。</p>
            </li>
            <li>
              <strong>STEP 2: 複数業者で仮見積もりを取る</strong>
              <p>専門業者・総合業者を含めて3〜5社に仮見積もりを依頼します。各社のLINE査定・写真送信査定を活用すると効率的です。</p>
            </li>
            <li>
              <strong>STEP 3: 査定方法を選ぶ</strong>
              <p>主な選択肢は<strong>出張買取 / 宅配買取 / 店頭買取</strong>の3つです。1本のみであれば店頭または宅配、複数本・高額（21年・30年）であれば出張が便利です。</p>
            </li>
            <li>
              <strong>STEP 4: 正式査定を受ける</strong>
              <p>業者の鑑定担当者による正式な査定を受け、提示金額を確認します。査定明細（市場相場、状態評価、減額理由）を必ず確認し、納得した上で買取契約に進みます。</p>
            </li>
            <li>
              <strong>STEP 5: 支払い・引渡し</strong>
              <p>多くの業者で当日現金支払または銀行振込（即日〜翌営業日）が選べます。クーリングオフ対応の有無を確認し、買取契約書の控えを保管してください。</p>
            </li>
          </ol>

          <h2 id="faq">響シリーズに関するよくある質問（FAQ）</h2>

          <div className="not-prose space-y-3 my-6">
            <details className="bg-white border border-warm-border rounded-lg overflow-hidden">
              <summary className="p-4 font-semibold text-sm cursor-pointer hover:bg-cream">Q1. 響の市場相場はいくらですか？</summary>
              <div className="px-4 pb-4 text-sm text-warm-gray leading-relaxed">{faqPrice}</div>
            </details>
            <details className="bg-white border border-warm-border rounded-lg overflow-hidden">
              <summary className="p-4 font-semibold text-sm cursor-pointer hover:bg-cream">Q2. 開封済みの響は買い取ってもらえますか？</summary>
              <div className="px-4 pb-4 text-sm text-warm-gray leading-relaxed">業者によりますが、開封済みは買取不可とする業者が多くなっています。買取対応している場合でも査定額は未開封品より下がります。未開封維持を強く推奨します。</div>
            </details>
            <details className="bg-white border border-warm-border rounded-lg overflow-hidden">
              <summary className="p-4 font-semibold text-sm cursor-pointer hover:bg-cream">Q3. 箱や付属品がなくても売れますか？</summary>
              <div className="px-4 pb-4 text-sm text-warm-gray leading-relaxed">本体のみでも買取可能ですが、化粧箱付きより掲示価格は下がります。大黒屋の響17年は箱あり48,000円・箱なし38,000円です（2027年1月1日確認）。可能な限り元の状態で保管しておくことが重要です。</div>
            </details>
            <details className="bg-white border border-warm-border rounded-lg overflow-hidden">
              <summary className="p-4 font-semibold text-sm cursor-pointer hover:bg-cream">Q4. 響17年は終売だと聞きましたが、今後相場はどうなりますか？</summary>
              <div className="px-4 pb-4 text-sm text-warm-gray leading-relaxed">サントリー公式の表記は「休売中」です。2018年の休売以降、流通在庫が減少し、相場は中長期的な上昇基調にあります。ただし短期的にはオークション需給で変動するため、本サイトの週次中央値で<strong>直近相場を確認した上で売却タイミング</strong>を判断してください。</div>
            </details>
            <details className="bg-white border border-warm-border rounded-lg overflow-hidden">
              <summary className="p-4 font-semibold text-sm cursor-pointer hover:bg-cream">Q5. 響と山崎、どちらが高く売れますか？</summary>
              <div className="px-4 pb-4 text-sm text-warm-gray leading-relaxed">同熟成年数で比較した場合、シングルモルトである山崎の方が二次流通価値は高い傾向です（特に12年以上）。ブレンデッドの響は安定した需要があり、流動性が高い傾向があります。詳細は <Link href="/articles/yamazaki-kaitori/">山崎の市場相場ガイド</Link> を参照してください。</div>
            </details>
            <details className="bg-white border border-warm-border rounded-lg overflow-hidden">
              <summary className="p-4 font-semibold text-sm cursor-pointer hover:bg-cream">Q6. 個人売買とプロ買取、どちらが有利ですか？</summary>
              <div className="px-4 pb-4 text-sm text-warm-gray leading-relaxed">フリマアプリ・オークションは市場相場に近い金額で売却できる可能性がある一方、贋作トラブル・送料・梱包リスク・手数料が発生します。手間と保証を考えると、複数業者の相見積もりで売却するのが現実的な選択肢です。</div>
            </details>
            <details className="bg-white border border-warm-border rounded-lg overflow-hidden">
              <summary className="p-4 font-semibold text-sm cursor-pointer hover:bg-cream">Q7. 査定で減額される主な理由は何ですか？</summary>
              <div className="px-4 pb-4 text-sm text-warm-gray leading-relaxed">主な減額要因は (1)液面減少、(2)ラベル汚れ・破れ、(3)キャップ錆び、(4)外箱欠品・破損、(5)シリアル不鮮明、(6)保管環境の悪さによる劣化です。減額の幅は業者やボトルによって異なります。</div>
            </details>
            <details className="bg-white border border-warm-border rounded-lg overflow-hidden">
              <summary className="p-4 font-semibold text-sm cursor-pointer hover:bg-cream">Q8. 古い響（10年以上前のロット）でも買い取ってもらえますか？</summary>
              <div className="px-4 pb-4 text-sm text-warm-gray leading-relaxed">古いロットは<strong>ヴィンテージ価値が加算</strong>されるケースがあります。特に終売前の17年や旧ボトルデザインは、コレクター需要から高値が付く可能性があります。ヴィンテージ評価ができる専門業者での査定を推奨します。</div>
            </details>
            <details className="bg-white border border-warm-border rounded-lg overflow-hidden">
              <summary className="p-4 font-semibold text-sm cursor-pointer hover:bg-cream">Q9. 査定後にキャンセルできますか？</summary>
              <div className="px-4 pb-4 text-sm text-warm-gray leading-relaxed">多くの業者で査定後・契約前のキャンセルは可能です。出張買取の場合も多くはクーリングオフの対象となりますが、業者ごとに約款が異なるため、契約前に必ず<strong>キャンセル条件・期限</strong>を確認してください。</div>
            </details>
            <details className="bg-white border border-warm-border rounded-lg overflow-hidden">
              <summary className="p-4 font-semibold text-sm cursor-pointer hover:bg-cream">Q10. 海外オークションに自分で出品する選択肢はありますか？</summary>
              <div className="px-4 pb-4 text-sm text-warm-gray leading-relaxed">理論上は可能です。手数料の例として、イギリスのオークション Whisky.Auction の公式の料金表（2027年1月2日確認）では、出品者に1点5ポンドの出品料と落札額の2.5〜20%（落札額が高いほど低い率。20〜999.99ポンドは10%）、落札者に落札額の15%がかかります（出品者の料金にはVATを加算）（出典: <a href="https://whisky.auction/our-fees" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">Whisky.Auction「Our Fees」</a>）。ほかに輸出書類・関税対応、梱包・配送のリスク管理、入金タイミングも考えると、個人で実施するのは容易ではありません。海外バイヤー網を持つ業者を経由する方が、手取り・スピード両面で有利になる傾向があります。</div>
            </details>
          </div>

          
        <h2 className="font-display text-xl md:text-2xl font-semibold mt-12 mb-4 text-foreground">都道府県別に売る</h2>
        <p className="text-warm-gray text-sm mb-4">お住まいの地域での年式別買取相場をご確認ください。47都道府県 × 各銘柄ごとに地元業者・地域別査定額傾向を解説しています。</p>

        <div className="not-prose space-y-3 mb-8">

          <details className="bg-white border border-warm-border rounded-lg overflow-hidden">
            <summary className="flex justify-between items-center p-4 font-bold cursor-pointer hover:bg-cream">
              <span>北海道・東北（7都道府県）</span>
              <svg className="w-5 h-5 text-warm-gray faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className="px-5 pb-5 pt-2 space-y-3">
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">北海道</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/hokkaido/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/hokkaido/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/hokkaido/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/hokkaido/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">青森県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/aomori/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/aomori/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/aomori/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/aomori/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">岩手県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/iwate/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/iwate/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/iwate/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/iwate/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">宮城県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/miyagi/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/miyagi/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/miyagi/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/miyagi/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">秋田県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/akita/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/akita/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/akita/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/akita/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">山形県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/yamagata/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/yamagata/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/yamagata/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/yamagata/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">福島県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/fukushima/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/fukushima/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/fukushima/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/fukushima/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
            </div>
          </details>

          <details className="bg-white border border-warm-border rounded-lg overflow-hidden">
            <summary className="flex justify-between items-center p-4 font-bold cursor-pointer hover:bg-cream">
              <span>関東（7都道府県）</span>
              <svg className="w-5 h-5 text-warm-gray faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className="px-5 pb-5 pt-2 space-y-3">
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">茨城県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/ibaraki/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/ibaraki/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/ibaraki/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/ibaraki/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">栃木県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/tochigi/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/tochigi/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/tochigi/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/tochigi/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">群馬県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/gunma/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/gunma/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/gunma/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/gunma/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">埼玉県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/saitama/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/saitama/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/saitama/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/saitama/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">千葉県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/chiba/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/chiba/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/chiba/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/chiba/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">東京都</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/tokyo/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/tokyo/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/tokyo/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/tokyo/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">神奈川県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/kanagawa/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/kanagawa/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/kanagawa/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/kanagawa/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
            </div>
          </details>

          <details className="bg-white border border-warm-border rounded-lg overflow-hidden">
            <summary className="flex justify-between items-center p-4 font-bold cursor-pointer hover:bg-cream">
              <span>中部（9都道府県）</span>
              <svg className="w-5 h-5 text-warm-gray faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className="px-5 pb-5 pt-2 space-y-3">
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">新潟県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/niigata/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/niigata/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/niigata/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/niigata/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">富山県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/toyama/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/toyama/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/toyama/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/toyama/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">石川県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/ishikawa/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/ishikawa/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/ishikawa/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/ishikawa/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">福井県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/fukui/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/fukui/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/fukui/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/fukui/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">山梨県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/yamanashi/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/yamanashi/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/yamanashi/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/yamanashi/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">長野県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/nagano/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/nagano/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/nagano/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/nagano/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">岐阜県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/gifu/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/gifu/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/gifu/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/gifu/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">静岡県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/shizuoka/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/shizuoka/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/shizuoka/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/shizuoka/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">愛知県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/aichi/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/aichi/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/aichi/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/aichi/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
            </div>
          </details>

          <details className="bg-white border border-warm-border rounded-lg overflow-hidden">
            <summary className="flex justify-between items-center p-4 font-bold cursor-pointer hover:bg-cream">
              <span>近畿（7都道府県）</span>
              <svg className="w-5 h-5 text-warm-gray faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className="px-5 pb-5 pt-2 space-y-3">
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">三重県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/mie/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/mie/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/mie/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/mie/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">滋賀県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/shiga/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/shiga/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/shiga/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/shiga/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">京都府</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/kyoto/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/kyoto/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/kyoto/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/kyoto/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">大阪府</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/osaka/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/osaka/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/osaka/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/osaka/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">兵庫県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/hyogo/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/hyogo/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/hyogo/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/hyogo/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">奈良県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/nara/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/nara/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/nara/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/nara/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">和歌山県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/wakayama/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/wakayama/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/wakayama/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/wakayama/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
            </div>
          </details>

          <details className="bg-white border border-warm-border rounded-lg overflow-hidden">
            <summary className="flex justify-between items-center p-4 font-bold cursor-pointer hover:bg-cream">
              <span>中国・四国（9都道府県）</span>
              <svg className="w-5 h-5 text-warm-gray faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className="px-5 pb-5 pt-2 space-y-3">
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">鳥取県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/tottori/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/tottori/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/tottori/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/tottori/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">島根県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/shimane/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/shimane/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/shimane/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/shimane/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">岡山県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/okayama/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/okayama/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/okayama/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/okayama/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">広島県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/hiroshima/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/hiroshima/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/hiroshima/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/hiroshima/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">山口県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/yamaguchi/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/yamaguchi/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/yamaguchi/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/yamaguchi/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">徳島県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/tokushima/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/tokushima/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/tokushima/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/tokushima/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">香川県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/kagawa/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/kagawa/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/kagawa/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/kagawa/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">愛媛県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/ehime/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/ehime/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/ehime/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/ehime/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">高知県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/kochi/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/kochi/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/kochi/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/kochi/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
            </div>
          </details>

          <details className="bg-white border border-warm-border rounded-lg overflow-hidden">
            <summary className="flex justify-between items-center p-4 font-bold cursor-pointer hover:bg-cream">
              <span>九州・沖縄（8都道府県）</span>
              <svg className="w-5 h-5 text-warm-gray faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className="px-5 pb-5 pt-2 space-y-3">
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">福岡県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/fukuoka/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/fukuoka/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/fukuoka/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/fukuoka/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">佐賀県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/saga/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/saga/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/saga/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/saga/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">長崎県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/nagasaki/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/nagasaki/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/nagasaki/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/nagasaki/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">熊本県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/kumamoto/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/kumamoto/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/kumamoto/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/kumamoto/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">大分県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/oita/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/oita/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/oita/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/oita/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">宮崎県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/miyazaki/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/miyazaki/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/miyazaki/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/miyazaki/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">鹿児島県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/kagoshima/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/kagoshima/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/kagoshima/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/kagoshima/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
              <div className="border-b border-warm-border pb-2 last:border-b-0">
                <p className="font-semibold text-sm mb-1">沖縄県</p>
                <ul className="flex flex-wrap"><li className="inline-block mr-3"><Link href="/tier2/okinawa/hibiki-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響NV</Link></li><li className="inline-block mr-3"><Link href="/tier2/okinawa/hibiki-17-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響17年</Link></li><li className="inline-block mr-3"><Link href="/tier2/okinawa/hibiki-21-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響21年</Link></li><li className="inline-block mr-3"><Link href="/tier2/okinawa/hibiki-30-kaitori/" className="text-amber-dark underline hover:text-burgundy text-xs">響30年</Link></li></ul>
              </div>
            </div>
          </details>

        </div>

        <h2>関連記事</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
            <Link href="/articles/yamazaki-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow">
              <span className="text-xs text-amber-dark font-bold">銘柄ガイド</span>
              <p className="text-sm font-bold mt-1">山崎の市場相場ガイド</p>
            </Link>
            <Link href="/articles/hakushu-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow">
              <span className="text-xs text-amber-dark font-bold">銘柄ガイド</span>
              <p className="text-sm font-bold mt-1">白州の市場相場ガイド</p>
            </Link>
            <Link href="/articles/macallan-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow">
              <span className="text-xs text-amber-dark font-bold">銘柄ガイド</span>
              <p className="text-sm font-bold mt-1">マッカランの市場相場ガイド</p>
            </Link>
            <Link href="/articles/whisky-kaitori-souba/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow">
              <span className="text-xs text-amber-dark font-bold">相場情報</span>
              <p className="text-sm font-bold mt-1">ウイスキー市場相場一覧</p>
            </Link>
          </div>

          <p className="text-xs text-warm-gray mt-8">※本記事の市場相場は Yahoo Auctions 過去180日落札データの中央値（取得日 {latestFetch}）です。業者の買取査定額は各社の在庫状況・キャンペーンにより変動するため、最新の査定額は各業者ページで直接ご確認ください。PRリンクを含みます。</p>
        </article>
      </div>
    </>
  );
}
