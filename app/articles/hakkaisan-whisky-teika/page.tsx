import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-13 新規「八海山 ウイスキー」定価の受け皿（kw-expansion jpwhisky・20時の回・手書き＝週次再生成の対象外）。
// shindo-whisky-teika・ryuka-whisky-teika と同じブランド別定価一覧の型。
// 価格は製造元・八海醸造の一次情報のみ（2026-12-13 確認）:
//   ・公式特設ページ hakkaisan.co.jp/uonuma-whisky/＝シングルグレーン 魚沼8年 ライスウイスキー 2026LIMITED／2025LIMITED とも 700ml・52%・原材料 米（国産）・麦芽・小売価格 13,200円（税込）
//   ・公式オンラインストア 記事 2026/9/25＝2026LIMITED は「八海山本格米焼酎 オーク樽貯蔵 風媒花」の樽を使用・抽選販売（2026年第2回 10/2〜10/13・次回は1月頃予定）
//   公式特設ページ（焼酎 2008年〜）とオンラインストア記事（2005年〜）で深沢原蒸溜所の焼酎の開始年が食い違う＝年は書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。まとめ売り・他の酒との同梱は除外。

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
const fetchedAt = Y["l2026"]?.fetched_at ?? "2026-12-13";
const rawN = Y["l2026"]?.raw_n ?? 0;

const LINEUP: { key: string; name: string; spec: string; price: string; note: string }[] = [
  { key: "l2026", name: "Hakkaisan シングルグレーン 魚沼8年 ライスウイスキー 2026LIMITED", spec: "700ml・52%", price: "13,200円", note: "風媒花の樽を使用・抽選販売" },
  { key: "l2025", name: "Hakkaisan シングルグレーン 魚沼8年 ライスウイスキー 2025LIMITED", spec: "700ml・52%", price: "13,200円", note: "前年の限定品" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "八海山 ウイスキーの定価｜Hakkaisan 魚沼8年 ライスウイスキー 2026LIMITEDは13,200円（税込）",
  description: "「八海山」の八海醸造が新潟県魚沼で造る米が主原料のウイスキー「Hakkaisan シングルグレーン 魚沼8年 ライスウイスキー」の価格を、公式サイトでまとめました。2026LIMITED・2025LIMITEDとも700ml・52%で13,200円（税込）です。ヤフオクの落札額も掲載しています。",
  alternates: { canonical: "/articles/hakkaisan-whisky-teika/" },
};

const faqs = [
  {
    q: "八海山 ウイスキーの定価はいくらですか？",
    a: "八海醸造の公式サイトでは、Hakkaisan シングルグレーン 魚沼8年 ライスウイスキー 2026LIMITED（700ml・52%）の小売価格は13,200円（税込）です。前年の2025LIMITEDも同じ13,200円（税込）と記載されています。",
  },
  {
    q: "どこで買えますか？",
    a: "八海醸造のHakkaisanオンラインストアで抽選販売が行われています。2026年の第2回は10月2日〜10月13日に受付があり、次回の抽選は1月頃の予定と案内されています。",
  },
  {
    q: "なぜ「シングルグレーン」なのですか？",
    a: "原材料が米（国産）と麦芽で、米の使用割合が麦芽より多いためです。八海醸造は「ライスグレーンウイスキー」と説明しており、清酒酵母で発酵させたもろみを単式蒸溜機で2回蒸溜し、8年熟成させています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、2026LIMITEDが${range(Y["l2026"])}（${Y["l2026"]?.filtered_n ?? 0}件）、2025LIMITEDが${range(Y["l2025"])}（${Y["l2025"]?.filtered_n ?? 0}件）でした。いずれも20件未満のため中央値は出していません。`,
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
  { id: "teika", label: "1. 八海山 ウイスキーの価格" },
  { id: "line", label: "2. 魚沼8年 ライスウイスキーの特徴" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function HakkaisanWhiskyTeikaPage() {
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
            <li><span className="text-foreground">八海山 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">八海山 ウイスキーの定価｜八海醸造「魚沼8年 ライスウイスキー」の価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>Hakkaisan シングルグレーン 魚沼8年 ライスウイスキー 2026LIMITEDは13,200円（税込）</strong>です（700ml・52%）。</li>
              <li>前年の2025LIMITEDも同じ13,200円（税込）・700ml・52%です。</li>
              <li>清酒「八海山」の八海醸造が、新潟県魚沼の深沢原蒸溜所で造る、米が主原料のウイスキーです。販売は公式オンラインストアの抽選です。</li>
              <li>価格は八海醸造の公式特設ページの「小売価格」の記載です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 八海山 ウイスキーの価格</h2>
          <p>
            「八海山 ウイスキー」として検索されるのは、八海醸造が造る「Hakkaisan シングルグレーン 魚沼8年 ライスウイスキー」です。八海醸造の公式特設ページに掲載されている2本を並べました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>小売価格（税込）</th><th>備考</th></tr>
              </thead>
              <tbody>
                {LINEUP.map((r) => (
                  <tr key={r.key}>
                    <td><a href={off.lp} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{r.spec}</td>
                    <td>{r.price}</td>
                    <td>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※容量・度数・小売価格は八海醸造の公式特設ページ（New Release／Latest Release）の記載です（{off.checked_at}確認）。本数は公表されていません。
          </p>
          <p>
            販売は、八海醸造の公式オンラインストア（Hakkaisanオンラインストア）での抽選です。オンラインストアの案内（2026年9月25日）では、生産本数に限りがあるため抽選販売にしていると説明されています。2026年の第2回は10月2日〜10月13日に受付があり、当選発表は10月20日前後、次回の抽選は1月頃の予定です。応募にはオンラインストアへのログインが必要です。
          </p>

          <h2 id="line">2. 魚沼8年 ライスウイスキーの特徴</h2>
          <p>
            八海醸造は、魚沼の深沢原蒸溜所で米や酒粕を主原料にした本格焼酎を造ってきた酒蔵で、2016年から米を主原料とするライスグレーンウイスキーの製造を始めています。原料は国産米と麦芽で、米の割合が麦芽より多いのが特徴です。仕込み水には清酒「八海山」と同じ「雷電様の清水」を使い、清酒酵母で発酵させたもろみを単式蒸溜機で2回蒸溜しています。
          </p>
          <p>
            2026LIMITEDは、自社のオーク樽貯蔵の本格米焼酎「風媒花」の樽で8年熟成させた原酒を使っています。公式のテイスティングノートは、色が明るい琥珀色、香りが熟した柑橘やはちみつ・黒糖、味わいが米由来のやさしい甘みとマーマレードのような風味です。2025LIMITEDは、柑橘やチョコレート・バニラの香り、ドライフルーツやナツメグのような味わいと説明されています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「八海山 ウイスキー」「魚沼 ライスウイスキー」「魚沼8年」「Hakkaisan 魚沼」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。日本酒などとのまとめ売り、2本以上のセットは除き、年版（2026・2025）の表記で分けています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>定価（税込）</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {(["l2026", "l2025", "none"] as const).map((k) => {
                  const a = Y[k];
                  if (!a) return null;
                  return (
                    <tr key={k}>
                      <td><strong>{a.label}</strong></td>
                      <td>{k === "none" ? "—" : "13,200円"}</td>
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
            2026LIMITEDは、確認できた6件のうち極端な値を除いた4件が18,300〜18,500円で、税込の価格（13,200円）を5,000円ほど上回っています。2025LIMITEDは7件で14,000〜18,700円でした。どちらの年版も確認できた落札はすべて定価を上回っていますが、件数が少ないため中央値は出していません。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>八海醸造「<a href={off.lp} className={linkCls} rel="noopener" target="_blank">Hakkaisan シングルグレーン 魚沼8年 ライスウイスキー 2026LIMITED</a>」公式特設ページ（{off.checked_at}確認）</li>
            <li>Hakkaisanオンラインストア「<a href={off.ec_blog} className={linkCls} rel="noopener" target="_blank">日本の蒸溜酒文化を横断した、新たな試み。「Hakkaisan シングルグレーン 魚沼8年 ライスウイスキー 2026LIMITED」</a>」（2026年9月25日）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/yoshidadenzai-whisky-teika/" className={linkCls}>吉田電材蒸留所（新潟県村上市）のウイスキーの定価</Link></li>
              <li><Link href="/articles/rintaro-whisky-teika/" className={linkCls}>林太郎 ウイスキー（千代むすび酒造）の定価</Link></li>
              <li><Link href="/articles/shindo-whisky-teika/" className={linkCls}>SHINDO ウイスキーの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
