import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-07 新規「アードベッグ ヘビーヴェーパー」受け皿（kw-expansion whisky315・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は MHD モエ ヘネシー ディアジオの PR TIMES リリース（2023/4/7）のみ：
//   通常品＝アードベッグ・デー 2023 限定・700ml・46度・ノンチルフィルター・希望小売 18,000円（税別）/19,800円（税込）・2023/5/24 発売。
//   コミッティーリリース＝700ml・50.2度・同価格・2023/4/18 正午からコミッティー会員限定EC。
//   ピュリファイアー（精留器）を外して蒸留した、という説明はリリースの記載どおり。
// ⚠️ 落札額は data.json（ヤフオク落札の実測値）のみ。度数（46/50.2）で区分。「コミッティ…46%」のように矛盾するタイトルは両方から除外。n<20 のため範囲のみ。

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
const std = Y["std"];
const comm = Y["comm"];
const fetchedAt = std?.fetched_at ?? "2026-12-07";

const P_EX = 18000; // 希望小売価格（税別）通常品・コミッティーとも
const P_IN = 19800; // 同（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

const rows: { key: string; name: string; abv: string; a: Agg | undefined }[] = [
  { key: "std", name: "ヘビー・ヴェーパー（通常品）", abv: "46度", a: std },
  { key: "comm", name: "ヘビー・ヴェーパー コミッティーリリース", abv: "50.2度", a: comm },
];

export const metadata: Metadata = {
  title: "アードベッグ ヘビーヴェーパーの定価｜希望小売価格18,000円（税別）・通常品とコミッティー版のヤフオク落札額",
  description: "アードベッグ ヘビー・ヴェーパーはアードベッグ・デー 2023の限定ボトルで、輸入元の発表では700ml・46度・希望小売価格18,000円（税別）／19,800円（税込）、2023年5月24日発売。50.2度のコミッティーリリースとの違いと、度数別のヤフオク落札額を掲載しています。",
  alternates: { canonical: "/articles/ardbeg-heavy-vapours/" },
};

const faqs = [
  {
    q: "アードベッグ ヘビー・ヴェーパーの定価はいくらですか？",
    a: `2023年4月7日のMHD モエ ヘネシー ディアジオのリリースでは、通常品（700ml・46度）の希望小売価格は${yenFmt(P_EX)}（税別）／${yenFmt(P_IN)}（税込）です。50.2度のコミッティーリリースも同じ価格と記載されています。`,
  },
  {
    q: "通常品とコミッティーリリースは何が違いますか？",
    a: "度数と販売方法が違います。通常品は46度で2023年5月24日発売、コミッティーリリースは加水しないカスクストレングスの50.2度で、2023年4月18日正午からアードベッグ コミッティー会員限定のECサイトで先行発売されました。",
  },
  {
    q: "「ピュリファイアーを外した」とはどういう意味ですか？",
    a: "ピュリファイアー（精留器）は、蒸留器の本体とコンデンサーの間のラインアームに付いた銅製の部品です。リリースでは、この部品がない状態で造った原酒を使ったことが、このボトルの特徴として説明されています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: std && comm
      ? `${fetchedAt} の集計では、46度の通常品が${range(std)}（${std.filtered_n}件）、50.2度のコミッティーリリースが${range(comm)}（${comm.filtered_n}件）でした。どちらも20件未満のため中央値は出していません。`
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
  { id: "teika", label: "1. 通常品とコミッティーリリースの定価" },
  { id: "purifier", label: "2. ピュリファイアーを外した造り" },
  { id: "souba", label: "3. 度数別のヤフオク落札額" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function ArdbegHeavyVapoursPage() {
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
            <li><span className="text-foreground">アードベッグ ヘビー・ヴェーパー</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">アードベッグ ヘビーヴェーパーの定価｜アードベッグ・デー 2023限定ボトルの希望小売価格と度数別の落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>通常品（700ml・46度）の希望小売価格は<strong>{yenFmt(P_EX)}（税別）／{yenFmt(P_IN)}（税込）</strong>です（2023年4月7日 MHD モエ ヘネシー ディアジオ発表）。</li>
              <li>50.2度の<strong>コミッティーリリース</strong>も同額で、会員限定ECで先行発売されました。</li>
              {std && comm && <li>ヤフオクの落札額は、46度が<strong>{range(std)}</strong>（{std.filtered_n}件）、50.2度が<strong>{range(comm)}</strong>（{comm.filtered_n}件）です。</li>}
              <li>度数で別の商品として扱われるため、売却時はラベルの度数を確認してください。</li>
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

          <h2 id="teika">1. 通常品とコミッティーリリースの定価</h2>
          <p>
            2023年4月7日、MHD モエ ヘネシー ディアジオは PR TIMES で、アードベッグ・デー 2023の限定ボトル「アードベッグ ヘビー・ヴェーパー」を発表しました。
            同じリリースの中で、ファンクラブ「アードベッグ コミッティー」の会員向けに、度数の高いコミッティーリリースも案内されています。2つの商品概要を並べると次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>通常品</th><th>コミッティーリリース</th></tr>
              </thead>
              <tbody>
                <tr><th>容量</th><td>700ml</td><td>700ml</td></tr>
                <tr><th>アルコール度数</th><td>46度</td><td>50.2度</td></tr>
                <tr><th>希望小売価格</th><td>{yenFmt(P_EX)}（税別）／{yenFmt(P_IN)}（税込）</td><td>{yenFmt(P_EX)}（税別）／{yenFmt(P_IN)}（税込）</td></tr>
                <tr><th>発売日</th><td>2023年5月24日（水）</td><td>2023年4月18日（火）正午</td></tr>
                <tr><th>販売</th><td>一般発売</td><td>コミッティー会員限定のECサイト</td></tr>
                <tr><th>ろ過</th><td colSpan={2}>ノンチルフィルター（両方）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※MHD モエ ヘネシー ディアジオのリリース（2023年4月7日・PR TIMES）より（{off.checked_at}確認）。発売時の価格です。コミッティーは会費無料・20歳以上が登録できるファンクラブと記載されています。
          </p>

          <h2 id="purifier">2. ピュリファイアーを外した造り</h2>
          <p>
            アードベッグの蒸留器には、本体とコンデンサーの間のラインアームにピュリファイアー（精留器）という銅製の部品が付いています。
            リリースの説明では、この部品の働きでアルコール蒸気の還流が起こり、強いスモーキーさと繊細さを併せ持つ味わいになるとされています。
          </p>
          <p>
            ヘビー・ヴェーパーは、このピュリファイアーがない状態で造った原酒を使ったボトルです。輸入元は「無敵のアードベッグ」という別名を付け、スパイシーで温かみのある口当たりと、長い余韻を特徴に挙げています。
            名前の「ヘビー・ヴェーパー（重い蒸気）」も、この蒸留方法に由来します。
          </p>

          <h2 id="souba">3. 度数別のヤフオク落札額</h2>
          <p>
            ヤフオクの落札済みオークションを3つの検索語（「ヘビーヴェーパー」「ヘビー・ヴェーパー」「ardbeg heavy vapours」）で検索し、重複を除いた{std?.raw_n}件のタイトルを確認しました。
            タイトルに46度と書かれたものを通常品、50.2度またはコミッティーと書かれたものをコミッティーリリースとして分けています。「コミッティ」と「46%」が同時に書かれた出品はどちらとも判断できないため、集計から外しました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>区分</th><th>度数</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {rows.map((r) =>
                  r.a ? (
                    <tr key={r.key}>
                      <td><strong>{r.name}</strong></td>
                      <td>{r.abv}</td>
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
            ※取得日 {fetchedAt}。検索1回あたり最大150件、700mlの単品のみ、IQR外れ値除去後。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。
          </p>
          {std && std.max && comm && comm.max && (
            <p>
              46度の通常品は、落札額の上限（{yenFmt(std.max)}）が発売時の税込価格（{yenFmt(P_IN)}）の約{Math.round((std.max / P_IN) * 100)}%でした。
              50.2度のコミッティーリリースは上限が{yenFmt(comm.max)}（税込価格の約{Math.round((comm.max / P_IN) * 100)}%）で、通常品より高い価格帯で取引されています。どちらも件数が少ないため、目安としてご覧ください。
            </p>
          )}

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>度数を確認する</strong>: 46度と50.2度で落札額の分布が異なります。査定の申込みには度数を書いてください。</li>
            <li><strong>外箱の有無</strong>: 出品タイトルには「箱付き」と書かれたものが多く見られます。箱の有無と状態も伝えてください。</li>
            <li><strong>ほかの年の限定品と区別する</strong>: アードベッグ・デーの限定品は毎年名前が変わります。2019年の<Link href="/articles/ardbeg-drum/" className={linkCls}>ドラム</Link>や2025年の<Link href="/articles/ardbeg-smokiverse/" className={linkCls}>スモーキバース</Link>の定価も掲載しています。</li>
          </ul>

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
            <li>MHD モエ ヘネシー ディアジオ「<a href={off.mhd_2023_0407} className={linkCls} rel="noopener" target="_blank">アードベッグ・デー 2023 限定ボトル「アードベッグ ヘビー・ヴェーパー」2023年5月24日(水)より発売</a>」（2023年4月7日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{std?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の値を掲載。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ardbeg-drum/" className={linkCls}>アードベッグ ドラムの定価と落札額</Link></li>
              <li><Link href="/articles/ardbeg-kelpie/" className={linkCls}>アードベッグ ケルピーの定価と落札額</Link></li>
              <li><Link href="/articles/ardbeg-smokiverse/" className={linkCls}>アードベッグ スモーキバースの定価と落札相場</Link></li>
              <li><Link href="/articles/ardbeg-scorch/" className={linkCls}>アードベッグ スコーチ（2021年）の定価と落札額</Link></li>
              <li><Link href="/articles/ardbeg-nv-kaitori/" className={linkCls}>アードベッグの買取価格</Link></li>
              <li><Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
