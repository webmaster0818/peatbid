import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-13 新規「ヤズーカ ウイスキー」定価の受け皿（kw-expansion jpwhisky・20時の回・手書き＝週次再生成の対象外）。
// hamaie-whisky-teika（長濱のアーティストコラボ）と同じ定価一覧の型。
// 価格は製造元・長濱浪漫ビール（長濱蒸溜所）公式サイトの商品一覧「アーティストコラボ」のみ（2026-12-13 確認）:
//   ・YAZŪKA Father／BEAUTIFUL Ride on AMAHAGAN Selected by 吉井和哉＝2021年8月・47%・各6,000本・参考小売価格（税抜）8,000円
//   ・YAZŪKA ワールド ブレンデッド "BURN"／ワールドモルト "TALI" Ride on AMAHAGAN Selected by 吉井和哉＝2023年11月・47%・各5,000本・8,000円
//   容量は一覧に記載なし＝表に書かない（ヤフオクの集計は 700ml 表記の出品に限定）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。2本セット・他銘柄との同梱は除外。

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
const ok = (a: Agg | undefined): boolean => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const fetchedAt = Y["beautiful"]?.fetched_at ?? "2026-12-13";
const rawN = Y["beautiful"]?.raw_n ?? 0;

const LINEUP: { key: string; name: string; abv: string; n: string; price: string; rel: string }[] = [
  { key: "burn", name: "YAZŪKA ワールド ブレンデッド “BURN” Ride on AMAHAGAN Selected by 吉井和哉", abv: "47%", n: "5,000本", price: "8,000円", rel: "2023年11月" },
  { key: "tali", name: "YAZŪKA ワールドモルト “TALI” Ride on AMAHAGAN Selected by 吉井和哉", abv: "47%", n: "5,000本", price: "8,000円", rel: "2023年11月" },
  { key: "beautiful", name: "YAZŪKA BEAUTIFUL Ride on AMAHAGAN Selected by 吉井和哉", abv: "47%", n: "6,000本", price: "8,000円", rel: "2021年8月" },
  { key: "father", name: "YAZŪKA Father Ride on AMAHAGAN Selected by 吉井和哉", abv: "47%", n: "6,000本", price: "8,000円", rel: "2021年8月" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "ヤズーカ ウイスキーの定価｜YAZŪKA 4本はいずれも参考小売価格8,000円（税抜）・長濱蒸溜所×吉井和哉",
  description: "長濱蒸溜所が吉井和哉さんと組んだウイスキー「YAZŪKA（ヤズーカ）」の価格を、長濱浪漫ビールの公式サイトでまとめました。Father・BEAUTIFUL（2021年8月）、BURN・TALI（2023年11月）の4本はいずれも参考小売価格8,000円（税抜）です。ヤフオクの落札額も掲載しています。",
  alternates: { canonical: "/articles/yazuka-whisky-teika/" },
};

const faqs = [
  {
    q: "ヤズーカ ウイスキーの定価はいくらですか？",
    a: "長濱浪漫ビールの公式サイトの商品一覧では、YAZŪKA（ヤズーカ）の4本（Father・BEAUTIFUL・BURN・TALI）の参考小売価格はいずれも8,000円（税抜）です。度数はすべて47%です。",
  },
  {
    q: "何本造られましたか？",
    a: "公式サイトの詰口本数は、2021年8月発売のFatherとBEAUTIFULが各6,000本、2023年11月発売のBURNとTALIが各5,000本です。",
  },
  {
    q: "「Ride on AMAHAGAN」とは何ですか？",
    a: "4本とも商品名に「Ride on AMAHAGAN Selected by 吉井和哉」と入っており、長濱蒸溜所のウイスキー「アマハガン」の名前を冠しています。アマハガンの定番品の価格は、当サイトの「アマハガン ワールドモルトの定価」で扱っています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、BEAUTIFULが${range(Y["beautiful"])}、BURNが${range(Y["burn"])}、TALIが${range(Y["tali"])}、Fatherが${range(Y["father"])}でした。いずれも20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. ヤズーカ ウイスキーの価格一覧" },
  { id: "line", label: "2. YAZŪKAシリーズの4本" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function YazukaWhiskyTeikaPage() {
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
            <li><span className="text-foreground">ヤズーカ ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ヤズーカ ウイスキーの定価｜長濱蒸溜所「YAZŪKA」4本の価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>YAZŪKA（ヤズーカ）の4本は、<strong>いずれも参考小売価格8,000円（税抜）</strong>です（47%）。</li>
              <li>2021年8月にFatherとBEAUTIFUL（各6,000本）、2023年11月にBURNとTALI（各5,000本）が発売されました。</li>
              <li>造り手は滋賀県長浜市の長濱浪漫ビール（長濱蒸溜所）で、商品名に「Selected by 吉井和哉」と入ったアーティストコラボの商品です。</li>
              <li>価格は長濱浪漫ビールの公式サイト「アーティストコラボ」の商品一覧の記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. ヤズーカ ウイスキーの価格一覧</h2>
          <p>
            「YAZŪKA（ヤズーカ）」は、滋賀県長浜市の長濱蒸溜所が、吉井和哉さんと組んで発売したウイスキーのシリーズです。長濱浪漫ビールの公式サイトの商品一覧「アーティストコラボ」に掲載されている4本を、新しい順に並べました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>度数</th><th>詰口本数</th><th>参考小売価格（税抜）</th><th>発売</th></tr>
              </thead>
              <tbody>
                {LINEUP.map((r) => (
                  <tr key={r.key}>
                    <td><a href={off.artists} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{r.abv}</td>
                    <td>{r.n}</td>
                    <td>{r.price}</td>
                    <td>{r.rel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※商品名・度数・詰口本数・参考小売価格（税抜）・発売月は、長濱浪漫ビールの公式サイト「アーティストコラボ」の記載です（{off.checked_at}確認）。容量は一覧に記載がないため表に入れていません。
          </p>
          <p>
            4本の合計は22,000本で、価格は発売時期にかかわらず同じ8,000円（税抜）です。同じ一覧に並ぶアーティストコラボの中では、<Link href="/articles/hamaie-whisky-teika/" className={linkCls}>濱家 ワールドモルト</Link>（3,000本）と同じ価格帯で、布袋寅泰さんの「BEAT EMOTION」シリーズ（10,000円・税抜）よりも低い設定です。
          </p>

          <h2 id="line">2. YAZŪKAシリーズの4本</h2>
          <p>
            第1弾の「Father」と「BEAUTIFUL」は2021年8月に同時に発売されました。2023年11月にはBURNとTALIが発売されています。商品名では、BURNが「ワールド ブレンデッド」、TALIが「ワールドモルト」とされています。
          </p>
          <p>
            4本とも商品名に「Ride on AMAHAGAN」と入っており、長濱蒸溜所のウイスキー「アマハガン」の名前を冠した商品です。アマハガンの定番品・限定品の価格は<Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価</Link>をご覧ください。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「ヤズーカ」「YAZUKA」「ヤズーカ ウイスキー」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本セット、他の銘柄との同梱、空き瓶は除き、容量の表記がある出品は700mlのものだけを数えています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>定価（税抜）</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {LINEUP.map((r) => {
                  const a = Y[r.key];
                  if (!a) return null;
                  return (
                    <tr key={r.key}>
                      <td><strong>{a.label}</strong></td>
                      <td>{r.price}</td>
                      <td>{ok(a) ? yenFmt(a.median as number) : "データ不足（n<20）"}</td>
                      <td>n={a.filtered_n}件</td>
                      <td>{range(a)}</td>
                      <td>{a.filtered_n > 0 ? `${fmtDate(a.end_date_from)}〜${fmtDate(a.end_date_to)}` : "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取店の提示額ではありません。件数が20件未満の区分は中央値を出していません。範囲は極端な値（四分位範囲の外側）を除いた値です。
          </p>
          <p>
            確認できた単品の落札は4本合わせて10件で、3,421〜7,000円でした。いずれも税込の参考小売価格（8,800円）を下回っています。2本セットの落札（BEAUTIFUL・Father）も2件ありましたが、単品の集計には入れていません。件数が少ないため、売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>長濱浪漫ビール 公式サイト「<a href={off.artists} className={linkCls} rel="noopener" target="_blank">アーティストコラボ</a>」（商品名・度数・詰口本数・参考小売価格・発売月。{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/hamaie-whisky-teika/" className={linkCls}>濱家 ウイスキーの定価</Link></li>
              <li><Link href="/articles/amahagan-world-malt/" className={linkCls}>アマハガン ワールドモルトの定価</Link></li>
              <li><Link href="/articles/nagahama-inazuma/" className={linkCls}>長濱 INAZUMAの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
