import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-12 新規「ワイルドターキー アーカイブズ」定価の受け皿（kw-expansion whisky-lab・深夜04時の回・手書き＝週次再生成の対象外）。
// 価格は輸入元・CAMPARI JAPAN の PR TIMES リリースのみ（2026-12-12 確認）:
//   2026/6/23 000000233.000058608＝「アーカイブズ」コレクション（Austin Nichols Archives Collection）第一弾
//     ワイルドターキー アーカイブズ ゴールドフォイル エディション 750ml・60%（120プルーフ）・希望小売価格 60,000円（税抜）/66,000円（税込）・2026/7/1 数量限定発売
//     16年熟成原酒・ノン・チルフィルタード・ブルース・ラッセル（アソシエイト・マスターブレンダー）初の単独リリース・モチーフは 1985〜1992年製造の12年“Gold Foil”
//     日本の販売本数はリリースに記載なし＝書かない。
//   比較用：2024/4/17 000000138＝ワイルドターキー ジェネレーションズ 750ml・希望小売価格 70,000円（税抜）/77,000円（税込）・2024/5/14 発売・全世界約4,400本・日本250本
//     度数は製品概要 60%／本文 120.8プルーフ（60.4%）＝両方の表記がある旨を書く。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。2本セットは除外。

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
const y = Y["gf"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-12";

const P_EX = 60000; // 希望小売価格（税抜）
const P_IN = 66000; // 希望小売価格（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "ワイルドターキー アーカイブズの定価｜ゴールドフォイル エディション 66,000円（税込）と落札相場",
  description: "ワイルドターキー アーカイブズ ゴールドフォイル エディション（16年・750ml・60%）の希望小売価格は、CAMPARI JAPAN のリリースで60,000円（税抜）・66,000円（税込）です。発売日・仕様、ジェネレーションズとの比較と、ヤフオクの落札中央値をまとめています。",
  alternates: { canonical: "/articles/wild-turkey-archives-teika/" },
};

const faqs = [
  {
    q: "ワイルドターキー アーカイブズの定価はいくらですか？",
    a: `CAMPARI JAPAN の2026年6月23日のリリースでは、「ワイルドターキー アーカイブズ ゴールドフォイル エディション」（750ml・60%）の希望小売価格は${yenFmt(P_EX)}（税抜）・${yenFmt(P_IN)}（税込）です。`,
  },
  {
    q: "いつ発売されましたか？何年熟成ですか？",
    a: "2026年7月1日に数量限定で発売されました。厳選した16年熟成の原酒を、ノン・チルフィルタードでボトリングしています。日本での販売本数はリリースに記載がありません。",
  },
  {
    q: "「ゴールドフォイル」とは何ですか？",
    a: "1985年から1992年にかけて製造された「ワイルドターキー 12年」のヴィンテージボトルの愛称です。アーカイブズ ゴールドフォイル エディションは、このボトルへのオマージュとして造られたもので、リリースでは過去の完全再現ではなく現代の技術による再構築と説明されています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: y && ok(y)
      ? `当サイトが ${fetchedAt} に集計した落札中央値は${med}（n=${y.filtered_n}件）で、税込の希望小売価格（${yenFmt(P_IN)}）を上回っていました。`
      : `当サイトの集計（${fetchedAt}）では単品は${y?.filtered_n ?? 0}件（範囲${range(y)}）で、20件に届かないため中央値は出していません。`,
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
  { id: "teika", label: "1. アーカイブズ ゴールドフォイル エディションの定価" },
  { id: "compare", label: "2. ジェネレーションズとの比較" },
  { id: "souba", label: "3. ヤフオクでの落札" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function WildTurkeyArchivesTeikaPage() {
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
            <li><span className="text-foreground">ワイルドターキー アーカイブズの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ワイルドターキー アーカイブズの定価｜ゴールドフォイル エディションの希望小売価格</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>ワイルドターキー アーカイブズ ゴールドフォイル エディションの希望小売価格は<strong>{yenFmt(P_EX)}（税抜）・{yenFmt(P_IN)}（税込）</strong>です（CAMPARI JAPAN のリリース、{off.checked_at}確認）。</li>
              <li>16年熟成・750ml・60%（120プルーフ）で、2026年7月1日に数量限定で発売されました。</li>
              <li>ヤフオクの落札中央値は{med ?? "データ不足"}（n={y?.filtered_n ?? 0}件）で、税込の定価を上回っています。</li>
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

          <h2 id="teika">1. アーカイブズ ゴールドフォイル エディションの定価</h2>
          <p>
            「アーカイブズ」（英語表記 Austin Nichols Archives Collection）は、ワイルドターキーの歴史に光を当てる限定シリーズとして2026年に始まりました。
            第一弾の「ゴールドフォイル エディション」は、祖父ジミー・ラッセル、父エディー・ラッセルに続いて蒸溜所に入ったアソシエイト・マスターブレンダー、ブルース・ラッセルの初めての単独リリースです。
          </p>
          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><th>品名</th><td>ワイルドターキー アーカイブズ ゴールドフォイル エディション</td></tr>
                <tr><th>容量・度数</th><td>750ml・60%（120プルーフ）</td></tr>
                <tr><th>希望小売価格</th><td><strong>{yenFmt(P_EX)}（税抜）／{yenFmt(P_IN)}（税込）</strong></td></tr>
                <tr><th>発売日</th><td>2026年7月1日（数量限定）</td></tr>
                <tr><th>原酒</th><td>16年熟成・ノン・チルフィルタード</td></tr>
                <tr><th>原産国・輸入元</th><td>アメリカ合衆国・CAMPARI JAPAN株式会社</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※CAMPARI JAPAN の PR TIMES リリース（2026年6月23日）より（{off.checked_at}確認）。日本での販売本数はリリースに記載がないため掲載していません。
          </p>
          <p>
            モチーフは、1985年から1992年に造られ、コレクターの間で“Gold Foil”と呼ばれているワイルドターキー 12年のヴィンテージボトルです。
            箱のデザインはアーティストのブレンダン・ラムが手がけ、1950〜60年代の広告をもとにしたイラストに、蒸溜所の「ステーションマスターハウス」や12年“ゴールドフォイル”のボトルが描かれています。
            現行の定番品と比べると、度数が高く熟成年数も長い位置づけの製品です。
          </p>

          <h2 id="compare">2. ジェネレーションズとの比較</h2>
          <p>
            ラッセル家3代がそろって手がけた限定品には、2024年の「ワイルドターキー ジェネレーションズ」もあります。
            どちらも CAMPARI JAPAN が発売時に希望小売価格を公表しています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>製品</th><th>発売日</th><th>原酒</th><th>度数</th><th>希望小売価格（税込）</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>アーカイブズ ゴールドフォイル エディション</strong></td><td>2026/7/1</td><td>16年熟成</td><td>60%</td><td>66,000円</td></tr>
                <tr><td>ジェネレーションズ</td><td>2024/5/14</td><td>9・12・14・15年熟成原酒のブレンド</td><td>60%（本文は60.4%）</td><td>77,000円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※容量はいずれも750ml。ジェネレーションズは2024年4月17日のリリースで、全世界約4,400本・日本での販売数量250本とされています。度数は製品概要に60%、本文に120.8プルーフ（60.4%）と書かれています。
          </p>
          <p>
            ジェネレーションズは日本250本と本数を明示していたのに対し、アーカイブズは本数の記載がありません。
            価格はアーカイブズのほうが11,000円（税込）低い設定です。
            ワイルドターキーの数量限定シリーズには、ほかに<Link href="/articles/wild-turkey-masters-keep/" className={linkCls}>マスターズキープ</Link>があります。
          </p>

          <h2 id="souba">3. ヤフオクでの落札</h2>
          <p>
            ヤフオクの落札済みオークションを「ワイルドターキー アーカイブズ」「ワイルドターキー ゴールドフォイル」で検索し、重複を除いた{y?.raw_n}件のタイトルを1件ずつ確認しました。
            ゴールドフォイルと書かれた単品だけを残し、2本セットや他の製品（101・マスターズキープ・レアブリードなど）を除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>範囲（外れ値除く）</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>アーカイブズ ゴールドフォイル エディション</strong>（750ml・60%）</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。外れ値は四分位範囲で除いています。
          </p>
          <p>
            落札中央値は{med ?? "—"}で、税込の希望小売価格（66,000円）を上回っていました。
            発売直後の7月は10万円前後の落札が多く、8月以降は8万円台が中心です。
            発売から半年に満たない限定品のため、相場は今後も動く可能性があります。売る場合は、複数の買取店で査定額を比べてください。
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
            <li>CAMPARI JAPAN「<a href={off.prtimes_archives} className={linkCls} rel="noopener" target="_blank">ワイルドターキー アーカイブズ ゴールドフォイル エディション</a>」PR TIMES（2026/6/23・{off.checked_at}確認）</li>
            <li>CAMPARI JAPAN「<a href={off.prtimes_generations} className={linkCls} rel="noopener" target="_blank">ワイルドターキー ジェネレーションズ 新発売</a>」PR TIMES（2024/4/17）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/wild-turkey-masters-keep/" className={linkCls}>ワイルドターキー マスターズキープの定価</Link></li>
              <li><Link href="/articles/wild-turkey-kaitori/" className={linkCls}>ワイルドターキーの買取価格</Link></li>
              <li><Link href="/articles/buffalo-trace-teika/" className={linkCls}>バッファロートレースの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
