import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-13 新規「養父 ウイスキー」定価の受け皿（kw-expansion jpwhisky・20時の回・手書き＝週次再生成の対象外）。
// shindo-whisky-teika・ryuka-whisky-teika と同じブランド別定価一覧の型（現時点の商品は1本）。
// 価格は発売元の一次情報のみ（2026-12-13 確認）:
//   ・PR TIMES 2026/12/1（000000004.000152703・株式会社ウィズワン）＝養父シングルモルトウイスキー 700mL・48%・税抜13,800円／税込15,180円・2026/12/12 発売・初回出荷2,500本予定・数量限定
//   ・公式オンラインショップ shop.yabu-distillery.co.jp（products.json）＝一般向け 15,180円（12/13 時点で在庫なし表示）・会員先行予約100本・一般は1人2本まで
//   ・公式サイト お知らせ 2026/12/8＝12/10 19:00 会員先行予約・12/12 全国発売
// 2026-12-29 再確認: 公式オンラインショップは「完売いたしました」（再入荷通知・次回優先案内の受付あり）。価格・お知らせは変更なし。落札が出たため 0件・1件以上・20件以上の表示に対応（週次・computed）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。NEW BORN・フェス限定品は除外。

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
const off = data.official as Record<string, string>;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const y = Y["yabu"];
const fetchedAt = y?.fetched_at ?? data.official.checked_at;
const med = y && !y.insufficient && typeof y.median === "number" && y.filtered_n >= 20 ? yenFmt(y.median) : null;
const range = y && y.min && y.max ? (y.min === y.max ? yenFmt(y.min) : `${yenFmt(y.min)}〜${yenFmt(y.max)}`) : null;
const P_IN = 15180; // 販売価格（税込）
const rawN = Y["yabu"]?.raw_n ?? 0;
const keptN = Y["yabu"]?.filtered_n ?? 0;

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "養父 ウイスキーの定価｜養父シングルモルトウイスキーは税抜13,800円（税込15,180円）・2026年12月12日発売",
  description: "兵庫県養父市の養父蒸溜所が造る初のシングルモルト「養父シングルモルトウイスキー」の価格を、発売時のプレスリリースと公式オンラインショップでまとめました。700mL・48%で税抜13,800円（税込15,180円）、初回出荷2,500本の予定です。",
  alternates: { canonical: "/articles/yabu-whisky-teika/" },
};

const faqs = [
  {
    q: "養父 ウイスキーの定価はいくらですか？",
    a: "発売元の株式会社ウィズワンの発表では、養父シングルモルトウイスキー（700mL・48%）は税抜13,800円、税込15,180円です。養父蒸溜所の公式オンラインショップでも一般向けに税込15,180円で掲載されています。",
  },
  {
    q: "いつ、どこで発売されましたか？",
    a: "2026年12月12日（土）に、養父蒸溜所の公式オンラインストアと全国の百貨店などで数量限定で発売されました。公式オンラインショップでは、これに先立ち12月10日19時から会員向けの先行予約が行われています。",
  },
  {
    q: "何本造られていますか？",
    a: "発表では初回出荷2,500本の予定とされています。公式オンラインショップでは、一般のお客様は1人2本までの購入制限があり、2026年12月29日の確認時点では「完売いたしました」と表示されていました。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトが${fetchedAt}に確認した時点では、養父シングルモルトウイスキー（700mL）の落札は${keptN}件${range ? `で、落札額は${range}` : ""}でした。${med ? `中央値は${med}です。` : "件数が20件に届かないため、中央値は出していません。"}`,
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
  { id: "teika", label: "1. 養父 ウイスキーの価格" },
  { id: "line", label: "2. 養父蒸溜所と養父シングルモルトウイスキーの特徴" },
  { id: "souba", label: "3. ヤフオクでの落札状況" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function YabuWhiskyTeikaPage() {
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
            <li><span className="text-foreground">養父 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">養父 ウイスキーの定価｜養父蒸溜所の初のシングルモルトの価格と発売情報</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>養父シングルモルトウイスキーは税抜13,800円（税込15,180円）</strong>です（700mL・48%）。</li>
              <li>2026年12月12日に、公式オンラインストアと全国の百貨店などで数量限定で発売されました。初回出荷は2,500本の予定です。</li>
              <li>造り手は兵庫県養父市の株式会社養父蒸溜所、販売者は株式会社ウィズワンです。</li>
              {range && <li>ヤフオクで確認できた落札は<strong>{keptN}件・{range}</strong>です（取得日 {fetchedAt}{med ? `・中央値 ${med}` : "・20件未満のため中央値なし"}）。</li>}
              <li>価格は発売時のプレスリリースと公式オンラインショップの記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 養父 ウイスキーの価格</h2>
          <p>
            「養父（やぶ）」は、兵庫県養父市大屋町の養父蒸溜所が造るシングルモルトウイスキーです。2026年12月時点で一般に発売されている商品は、蒸溜所として初めてのシングルモルト「養父シングルモルトウイスキー」の1本です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>価格（税抜）</th><th>発売</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><a href={off.pr} className={linkCls} rel="noopener" target="_blank">養父シングルモルトウイスキー</a></td>
                  <td>700mL・48%</td>
                  <td>初回出荷2,500本予定</td>
                  <td>13,800円（税込15,180円）</td>
                  <td>2026年12月12日</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※価格・本数・発売日は株式会社ウィズワンのプレスリリース（2026年12月1日）の記載です。公式オンラインショップの一般向け商品ページでも税込15,180円と表示されています（{off.checked_at}確認）。
          </p>
          <p>
            公式オンラインショップでは、12月10日19時から会員向けの先行予約（100本）が行われ、先行予約で購入した人にはオリジナルコースター2枚が付くと案内されていました。一般向けの購入は1人2本までで、{off.checked_at}の確認時点では「完売いたしました」と表示され、再入荷通知・次回優先案内の登録を受け付けています。発表では販売先として全国の百貨店も挙げられているため、店頭の在庫状況は各店舗に問い合わせる必要があります。
          </p>

          <h2 id="line">2. 養父蒸溜所と養父シングルモルトウイスキーの特徴</h2>
          <p>
            公式サイトによると、養父蒸溜所は兵庫県最高峰の氷ノ山などの山々に囲まれた養父市に2023年秋に竣工しました。近畿地方でも有数の豪雪地で、寒暖差の大きい気候を熟成に生かしているとされています。TWSC2026では特別賞「ベスト・ディスティラリー・オブ・ザ・イヤー」を受賞したと紹介されています。
          </p>
          <p>
            養父シングルモルトウイスキーは、バーボン樽の原酒を中心にバッティングした3年熟成のシングルモルトで、原料原産地名は「国内製造（モルトウイスキー）」です。公式サイトでは、伝統的な木製発酵槽と独自の酵母による発酵、出光興産の特許技術を用いた濾過で、樽詰めの前に未熟な香味成分を取り除いている点を特長としています。公式の商品説明では、フローラルやジンジャー、グリーンフレーバーの香りと、カスタードクリームのような余韻が挙げられています。
          </p>
          <p>
            発売元の株式会社ウィズワンは大阪市の企業で、養父蒸溜所はそのグループ会社です。大阪では、蒸溜所の樽出しウイスキーを提供するレストラン「Yabu Distillery Restaurant 大阪」も運営されています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札状況</h2>
          <p>
            ヤフオクの落札済みオークションを「養父 ウイスキー」「養父 シングルモルト」で検索し、重複を除いた{rawN}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。養父シングルモルトウイスキー（700mL）と確認できた落札は{keptN}件でした（取得日 {fetchedAt}）。
          </p>
          {range && y && y.min && y.max ? (
            <>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>落札額の範囲</th><th>終了日の範囲</th></tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>養父シングルモルトウイスキー</strong>（700mL・48%）</td>
                      <td>{med ?? "データ不足（n<20）"}</td>
                      <td>n={keptN}件</td>
                      <td>{range}</td>
                      <td>{fmtDate(y.end_date_from)}〜{fmtDate(y.end_date_to)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                落札額は、税込の販売価格（{yenFmt(P_IN)}）の約{Math.round((y.min / P_IN) * 100)}〜{Math.round((y.max / P_IN) * 100)}%でした。
                {med ? "" : "発売から間もなく件数が少ないため、相場として見るには注意が必要です。当サイトでは、落札データが20件以上集まった段階で中央値を掲載します。"}
                「New Born Whisky」など、養父蒸溜所の別の商品の落札は含めていません。
                売却や購入を考える場合は、手数料・送料を差し引いた手取りと買取店の査定額を比べてください。
              </p>
            </>
          ) : (
            <p>
              シングルモルトは発売から間もないため、落札額の目安はまだありません。当サイトでは、落札データが20件以上集まった段階で中央値を掲載します。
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
            <li>株式会社ウィズワン「<a href={off.pr} className={linkCls} rel="noopener" target="_blank">養父蒸溜所から、初のシングルモルト「養父(やぶ)シングルモルトウイスキー」が2026年12月12日(土)遂にデビュー!!</a>」（PR TIMES・2026年12月1日）</li>
            <li>養父蒸溜所 公式オンラインショップ「<a href={off.shop} className={linkCls} rel="noopener" target="_blank">養父シングルモルトウイスキー</a>」（{off.checked_at}確認）</li>
            <li>養父蒸溜所 公式サイト「<a href={off.top} className={linkCls} rel="noopener" target="_blank">トップページ</a>」・「<a href={off.news_shop} className={linkCls} rel="noopener" target="_blank">お知らせ</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/komaki-whisky-teika/" className={linkCls}>小牧 ウイスキー（小牧醸造）の定価</Link></li>
              <li><Link href="/articles/ryuka-whisky-teika/" className={linkCls}>琉歌 ウイスキーの定価</Link></li>
              <li><Link href="/articles/hanyu-genesis-teika/" className={linkCls}>羽生 ジェネシス（羽生GENESIS）の定価</Link></li>
              <li><Link href="/articles/tsunuki-whisky-teika/" className={linkCls}>津貫 ウイスキーの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/maoi-whisky-teika/" className={linkCls}>馬追 ウイスキー（馬追蒸溜所）の定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
