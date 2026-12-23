import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-12 新規「日の丸ウイスキー 常陸野」定価の受け皿（kw-expansion whisky-lab・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は製造元・木内酒造のニュースリリースのみ（2026-12-12 確認）:
//   kodawari.cc/img/news/20250428/release.pdf（2025/4/28 LSC2025 受賞）＝常陸野 シェリーカスクフィニッシュ 700ml・48%・希望小売価格 15,000円＋税・桐箱付・数量限定（発売日の記載なし）
//   kodawari.cc/img/news/20251105/20251105_1.pdf（2025/11/5）＝常陸野 シェリーカスク 2026 Edition 700ml・48%・9,900円（参考小売価格・税込）桐箱付・2025/12/20 発売・国産大麦50%以上・4種のシェリー樽で各3年以上
//   kiuchibrewery.co.jp/news/2026-06-30/＝同 2026 Edition を TWSC2026 最高金賞の受賞記念で再発売・9,000円＋税・木箱付・7月中旬頃順次
//   kiuchibrewery.co.jp/news/2026-11-05/＝常陸野 2027 Edition カスクストレングス 700ml・60%・9,900円（参考小売価格・税込）木箱付・2026/12/21 発売（予約 11/5〜）・茨城県産小麦50%以上のシングルグレーン・3年以上
//   常陸野の名の付く製品でも、価格を木内酒造の一次情報で確認できないもの（さくらカスクフィニッシュ 43% 等・ヤフオクに出品あり）は表に載せない。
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
const y = Y["sh"];
const fetchedAt = y?.fetched_at ?? "2026-12-12";

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "日の丸ウイスキー 常陸野の定価｜シェリーカスク・2027 Edition カスクストレングスの価格",
  description: "木内酒造・八郷蒸溜所の「日の丸ウイスキー 常陸野」シリーズの定価を、木内酒造のニュースリリースで確認しました。シェリーカスク 2026 Edition 9,900円・2027 Edition カスクストレングス 9,900円（いずれも税込）ほか、原料と発売日をまとめています。",
  alternates: { canonical: "/articles/hinomaru-whisky-hitachino-teika/" },
};

const faqs = [
  {
    q: "日の丸ウイスキー 常陸野の定価はいくらですか？",
    a: "木内酒造のリリースでは、「常陸野 シェリーカスク 2026 Edition」が9,900円（参考小売価格・税込）、2026年12月21日発売の「常陸野 2027 Edition カスクストレングス」も9,900円（参考小売価格・税込）です。2025年4月のリリースに載った「常陸野 シェリーカスクフィニッシュ」は希望小売価格15,000円＋税です。容量はいずれも700mlです。",
  },
  {
    q: "「常陸野」はどんなウイスキーですか？",
    a: "木内酒造が茨城県石岡市の八郷蒸溜所で造る「日の丸ウイスキー」のシリーズ名です。リリースで原料を確認できた2品は、どちらも茨城県産の原料を50%以上使っています。シェリーカスク 2026 Editionは茨城で契約栽培した国産大麦を50%以上使ったシングルモルト、2027 Edition カスクストレングスは茨城県産小麦を50%以上使ったシングルグレーンです。",
  },
  {
    q: "2027 Edition はいつ発売されますか？",
    a: "木内酒造のリリースでは2026年12月21日（月）発売で、11月5日から直営店とオンラインショップで予約を受け付けています。この記事の更新日（2026年12月12日）時点では発売前です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計したシェリーカスクの落札中央値は${yenFmt(y.median as number)}（n=${y.filtered_n}件）でした。`
      : `当サイトの集計（${fetchedAt}）では、常陸野 シェリーカスクの700ml単品は${y?.filtered_n ?? 0}件（範囲${range(y)}）と少なく、中央値は出していません。`,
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
  { id: "teika", label: "1. 日の丸ウイスキー 常陸野の定価" },
  { id: "spec", label: "2. 原料と熟成の違い" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function HinomaruWhiskyHitachinoTeikaPage() {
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
            <li><span className="text-foreground">日の丸ウイスキー 常陸野の定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">日の丸ウイスキー 常陸野の定価｜木内酒造・八郷蒸溜所の価格一覧</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>「常陸野 シェリーカスク 2026 Edition」は<strong>700ml 9,900円（参考小売価格・税込）</strong>です（木内酒造のリリース）。</li>
              <li>2026年12月21日発売の「常陸野 2027 Edition カスクストレングス」も<strong>9,900円（参考小売価格・税込）</strong>で、こちらは小麦を使うシングルグレーンです。</li>
              <li>ヤフオクでは常陸野 シェリーカスクの単品落札が{y?.filtered_n ?? 0}件（{range(y)}）と少なく、中央値は出していません。</li>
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

          <h2 id="teika">1. 日の丸ウイスキー 常陸野の定価</h2>
          <p>
            「日の丸ウイスキー」は、常陸野ネストビールで知られる茨城県那珂市の木内酒造が造るウイスキーです。
            2016年にウイスキーの製造を始め、2020年に稼働した石岡市八郷地区の八郷蒸溜所で蒸溜しています。
            「常陸野」の名が付く製品のうち、木内酒造のリリースで価格を確認できたものは次の3つです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>製品</th><th>発売</th><th>度数</th><th>価格</th><th>付属</th></tr>
              </thead>
              <tbody>
                <tr><td>常陸野 シェリーカスクフィニッシュ</td><td>記載なし（2025/4 のリリースに掲載・数量限定）</td><td>48%</td><td>15,000円＋税（希望小売価格）</td><td>桐箱</td></tr>
                <tr><td><strong>常陸野 シェリーカスク 2026 Edition</strong></td><td>2025/12/20（2026/7 中旬に再発売）</td><td>48%</td><td>9,900円（参考小売価格・税込）</td><td>桐箱（再発売は木箱）</td></tr>
                <tr><td><strong>常陸野 2027 Edition カスクストレングス</strong></td><td>2026/12/21</td><td>60%</td><td>9,900円（参考小売価格・税込）</td><td>木箱</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※容量はいずれも700ml。木内酒造のニュースリリース（2025/4/28・2025/11/5・2026/6/30・2026/11/5）より（{off.checked_at}確認）。再発売時の価格は「9,000円＋税」と書かれており、税込にすると9,900円で初回と同じです。
          </p>
          <p>
            シェリーカスク 2026 Editionは、東京ウイスキー＆スピリッツコンペティション（TWSC）2026で最高金賞を受けたことを記念して、2026年7月中旬に数量限定で再発売されました。
            2027 Edition カスクストレングスは2026年12月21日の発売で、11月5日から予約を受け付けています。
            2025年4月のリリースにあるシェリーカスクフィニッシュは、15,000円＋税と3つの中でいちばん高い価格です。
          </p>

          <h2 id="spec">2. 原料と熟成の違い</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>製品</th><th>タイプ</th><th>原料</th><th>熟成</th></tr>
              </thead>
              <tbody>
                <tr><td>シェリーカスク 2026 Edition</td><td>シングルモルト</td><td>モルト（茨城で契約栽培した国産大麦を50%以上）</td><td>4種のシェリー樽でそれぞれ3年以上熟成しブレンド</td></tr>
                <tr><td>2027 Edition カスクストレングス</td><td>シングルグレーン</td><td>小麦・モルト（茨城県産小麦を50%以上）</td><td>筑波山の東麓で3年以上熟成・バーボン樽とワイン樽の原酒</td></tr>
                <tr><td>シェリーカスクフィニッシュ</td><td>（リリースに記載なし）</td><td>モルト</td><td>（リリースに記載なし）</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            同じ「常陸野」でも、2026 Editionは大麦のシングルモルト、2027 Editionは小麦を使うシングルグレーンで、原料から違う製品です。
            2027 Editionは加水しないカスクストレングスのため、度数が60%と高くなっています。
            同時に発売される「日の丸ウイスキー 2027 Edition」（5年以上熟成のシングルモルト・48%・6,600円税込）は、名前に「常陸野」が付かない別の製品です。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「日の丸ウイスキー 常陸野」「日の丸 常陸野」「日の丸ウイスキー」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            常陸野のシェリーカスク（フィニッシュ・2026 Edition）と書かれた700mlの単品だけを残し、さくらカスクなど別の樽の製品と2本セットを除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>常陸野 シェリーカスク</strong>（700ml・48%）</td>
                    <td>{ok(y) ? yenFmt(y.median as number) : "データ不足（n<20）"}</td>
                    <td>n={y.filtered_n}件</td>
                    <td>{range(y)}</td>
                    <td>{fmtDate(y.end_date_from)}〜{fmtDate(y.end_date_to)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満のため中央値は出していません。
          </p>
          <p>
            単品の落札は2件だけで、いずれもシェリーカスクフィニッシュでした。
            2026 Editionは2本セットでの落札が1件あるのみです。
            常陸野シリーズは数量限定のエディションが続いているため、売る場合はラベルのエディション名（年号・樽の種類）を確認したうえで査定に出してください。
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
            <li>木内酒造「<a href={off.kiuchi_2027} className={linkCls} rel="noopener" target="_blank">日の丸ウイスキー 常陸野 2027 Edition カスクストレングス／日の丸ウイスキー 2027 Edition 12月21日発売</a>」（2026/11/5・{off.checked_at}確認）</li>
            <li>木内酒造「<a href={off.kiuchi_2026_rerelease} className={linkCls} rel="noopener" target="_blank">日の丸ウイスキー 常陸野 シェリーカスク 2026 Edition 7月中旬再発売</a>」（2026/6/30）</li>
            <li>木内酒造 ニュースリリース「<a href={off.kiuchi_2026_pdf} className={linkCls} rel="noopener" target="_blank">常陸野 シェリーカスク 2026 Edition／日の丸ウイスキー 2026 Edition 12月中旬発売</a>」（PDF・2025/11/5）</li>
            <li>木内酒造 ニュースリリース「<a href={off.kiuchi_lsc2025_pdf} className={linkCls} rel="noopener" target="_blank">LONDON SPIRITS COMPETITION 2025 受賞</a>」（PDF・2025/4/28）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/hitachino-highball-teika/" className={linkCls}>常陸野ハイボールの定価</Link></li>
              <li><Link href="/articles/nikka-the-grain-teika/" className={linkCls}>ニッカ ザ・グレーンの定価</Link></li>
              <li><Link href="/articles/yamaga-the-first-teika/" className={linkCls}>山鹿ザ・ファーストの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/hinomaru-whisky-kome-teika/" className={linkCls}>日の丸ウイスキー KOMEの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/takazo-whisky-teika/" className={linkCls}>高藏 ウイスキー（茨城・高藏蒸留所）の定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
