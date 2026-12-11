import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-12 新規「戸河内 MISTY」定価の受け皿（kw-expansion whisky-lab・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は製造元・サクラオブルワリーアンドディスティラリーのニュース（2024/5/9）のみ（2026-12-12 確認）:
//   シングルモルトジャパニーズウイスキー戸河内 MISTY STILLMAN'S SELECTION・700ml・瓶・48%・原材料 モルト・数量限定・
//   参考小売価格 16,500円（税込）・2024年5月中旬より発売。本数・税抜額はニュースに記載なし＝書かない。
//   現在のブレンデッド商品ページ（/blended/）に MISTY は掲載なし＝現行品かどうかは書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。桜尾とのセットは除外。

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
const y = Y["700"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-12";

const P = 16500; // 参考小売価格（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "戸河内 MISTYの定価｜参考小売価格16,500円（税込）・700ml 48%とヤフオクの落札",
  description: "サクラオB&Dの数量限定シングルモルト「戸河内 MISTY STILLMAN'S SELECTION」の定価は、2024年5月の発売時の発表で参考小売価格16,500円（税込・700ml）です。戸河内貯蔵庫での熟成と、ヤフオクでの落札の範囲をまとめています。",
  alternates: { canonical: "/articles/togouchi-misty-teika/" },
};

const faqs = [
  {
    q: "戸河内 MISTYの定価はいくらですか？",
    a: `製造元のサクラオブルワリーアンドディスティラリーが2024年5月9日に公開したお知らせでは、参考小売価格は${yenFmt(P)}（税込）です。容量は700ml、アルコール分は48%です。`,
  },
  {
    q: "いつ発売されましたか？",
    a: "同じお知らせで、2024年5月中旬からの発売と案内されています。数量限定の商品で、販売本数は記載されていません。",
  },
  {
    q: "ブレンデッドの「戸河内」と同じ商品ですか？",
    a: "いいえ。MISTYは原材料がモルトのみのシングルモルトジャパニーズウイスキーです。製造元のブレンデッドの商品ページに載っている「戸河内」「戸河内 PREMIUM」やカスクフィニッシュシリーズとは別の商品です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した落札中央値は${med}（n=${y.filtered_n}件）でした。`
      : `当サイトの集計（${fetchedAt}）では700mlの単品は${y?.filtered_n ?? 0}件（範囲${range(y)}）で、20件に届かないため中央値は出していません。`,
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
  { id: "teika", label: "1. 戸河内 MISTYの定価と商品概要" },
  { id: "tunnel", label: "2. 戸河内貯蔵庫とSTILLMAN'S SELECTION" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function TogouchiMistyTeikaPage() {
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
            <li><span className="text-foreground">戸河内 MISTYの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">戸河内 MISTYの定価｜参考小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>戸河内 MISTY STILLMAN&apos;S SELECTIONの参考小売価格は<strong>{yenFmt(P)}（税込・700ml）</strong>です（製造元の2024年5月9日のお知らせ、{off.checked_at}確認）。</li>
              <li>アルコール分48%、原材料モルトのシングルモルトで、2024年5月中旬から数量限定で発売されました。</li>
              <li>ヤフオクの700ml単品の落札は{y?.filtered_n ?? 0}件（{range(y)}）で、件数が少ないため中央値は出していません。</li>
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

          <h2 id="teika">1. 戸河内 MISTYの定価と商品概要</h2>
          <p>
            正式な商品名は「シングルモルトジャパニーズウイスキー戸河内 MISTY（ミスティー） STILLMAN&apos;S SELECTION」です。
            広島県廿日市市の株式会社サクラオブルワリーアンドディスティラリー（サクラオB&amp;D）が、2024年5月9日に自社サイトで発売を告知しました。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>参考小売価格</th><td><strong>16,500円（税込）</strong></td></tr>
                <tr><th>容量・容器</th><td>700ml・瓶</td></tr>
                <tr><th>品目</th><td>ウイスキー（シングルモルトジャパニーズウイスキー）</td></tr>
                <tr><th>アルコール分</th><td>48%</td></tr>
                <tr><th>原材料名</th><td>モルト</td></tr>
                <tr><th>発売</th><td>2024年5月中旬より・数量限定</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※サクラオB&amp;D「戸河内の自然を象徴するウイスキー…を2024年5月中旬よりリリース」（2024/5/9）より（{off.checked_at}確認）。販売本数と税抜の価格は記載がないため掲載していません。
          </p>
          <p>
            お知らせに載っているテイスティングノートは、色が明るい琥珀色、香りがバナナ・オレンジ・リンゴ・若草、味わいがアップルパイ・シュークリーム・ジャスミンティーです。
            なお、{off.checked_at}時点の製造元のブレンデッドウイスキーの商品ページには、MISTYは掲載されていません（掲載されているのはブレンデッドの「戸河内」「戸河内 PREMIUM」、CASK FINISHシリーズなどです）。
          </p>

          <h2 id="tunnel">2. 戸河内貯蔵庫とSTILLMAN&apos;S SELECTION</h2>
          <p>
            商品名の「戸河内」は、広島県安芸太田町戸河内にある貯蔵庫の名前です。
            製造元によると、かつて鉄道用に使われていたトンネルを利用した貯蔵庫で、四季を通して冷涼な気温が保たれ、樽のフープが錆びるほど湿度が高いとされています。
            MISTYは、霧の満ちたこのトンネルの中で熟成した樽から選ばれた原酒で、商品名もその環境に由来しています。
          </p>
          <p>
            「STILLMAN&apos;S SELECTION」は、蒸留に携わるスティルマンがモルト原酒を選んだシリーズです。
            製造元は、瀬戸内海に面した桜尾貯蔵庫と山あいの戸河内貯蔵庫の2か所で熟成しており、環境の違いから異なる原酒が生まれると説明しています。
            同じ製造元のブレンデッドで価格が公表されているものは<Link href="/articles/sogaini-whisky-teika/" className={linkCls}>SOGAINI（ソガイニ）の定価</Link>にまとめています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「戸河内 MISTY」「戸河内 ミスティ」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            桜尾シェリーカスクとの2本セットを除くと、700mlの単品は{y?.title_filtered_n ?? 0}件で、外れ値処理後は{y?.filtered_n ?? 0}件でした。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>戸河内 MISTY</strong>（700ml・48%）</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満のため中央値は出していません。
          </p>
          <p>
            件数は少ないものの、落札額はいずれも参考小売価格（16,500円）の約4倍の水準でした。
            数量限定品で出品自体が少ないため、1件ごとの金額の振れが大きい点にご注意ください。売却を考える場合は、箱の有無や保管状態を確認したうえで複数の買取店に査定を依頼すると比較しやすくなります。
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
            <li>サクラオB&amp;D「<a href={off.sakurao_misty} className={linkCls} rel="noopener" target="_blank">戸河内の自然を象徴するウイスキー「シングルモルトジャパニーズウイスキー戸河内 MISTY（ミスティー）STILLMAN&apos;S SELECTION」を2024年5月中旬よりリリース</a>」（2024/5/9・{off.checked_at}確認）</li>
            <li>サクラオB&amp;D「<a href={off.sakurao_blended} className={linkCls} rel="noopener" target="_blank">BLENDED WHISKY</a>」商品ページ（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/sogaini-whisky-teika/" className={linkCls}>SOGAINI（ソガイニ）の定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
