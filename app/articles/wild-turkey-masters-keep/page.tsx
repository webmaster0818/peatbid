import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-09 新規「ワイルドターキー マスターズキープ」受け皿（kw-expansion whisky315・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は PR TIMES（配信元 CAMPARI JAPAN）の3本のリリースのみ：
//   000000052.000058608（2022/7/20）ワン＝2022/10/18 発売・750ml・50.5%・20,000円/22,000円（税抜/税込）・国内 約5,000本・9〜10年＋14年をブレンドしトースト樽で追加熟成
//   000000130.000058608（2024/1/24・CT Spirits Japan）ボヤージュ＝2024/3/5 発売・750ml・53%・35,000円（税抜）・国内 約2,100本・10年をアプルトン エステートのラム樽でフィニッシュ
//   000000207.000058608（2025/9/1）ビーコン＝2025/9/1 出荷開始・750ml・59.0%・49,500円（税込）・第10弾でシリーズ完了・16年（2007〜08蒸溜）＋10年（2015蒸溜）
//   過去作（リバイバル 2018・コーナーストーン 2019・ボトルドインボンド 2020・ワン 2022・アンフォーガットン 2023）は 2024 リリースの紹介文のまま＝価格は書かない。
// ⚠️ 落札額は data.json（ヤフオク落札の実測値・タイトル目視）のみ。エディション別は n<20 のため範囲のみ。全エディション合算は参考値。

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
const all = Y["all"];
const fetchedAt = all?.fetched_at ?? "2026-12-09";

type Ed = { key: string; name: string; release: string; launch: string; abv: string; price: string; bottles: string; note: string; url: string };
const EDS: Ed[] = [
  { key: "one", name: "マスターズキープ ワン", release: "2022年7月20日", launch: "2022年10月18日", abv: "50.5%", price: "20,000円（税抜）／22,000円（税込）", bottles: "約5,000本", note: "9〜10年熟成と14年熟成の原酒をブレンドし、トーストした樽で追加熟成", url: off.campari_2022_0720 },
  { key: "voy", name: "マスターズキープ ボヤージュ", release: "2024年1月24日", launch: "2024年3月5日", abv: "53%", price: "35,000円（税抜）", bottles: "約2,100本", note: "10年熟成のバーボンを、アプルトン エステートのジャマイカ産ラムの樽でフィニッシュ", url: off.campari_2024_0124 },
  { key: "bea", name: "マスターズキープ ビーコン", release: "2025年9月1日", launch: "2025年9月1日（出荷開始）", abv: "59.0%", price: "49,500円（税込）", bottles: "記載なし", note: "16年熟成（2007〜2008年蒸溜）と10年熟成（2015年蒸溜）の原酒をブレンド。シリーズ第10弾で最終作", url: off.campari_2025_0901 },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "ワイルドターキー マスターズキープの定価｜ワン・ボヤージュ・ビーコンの希望小売価格とヤフオク落札額",
  description: "ワイルドターキーの限定シリーズ「マスターズキープ」の日本での希望小売価格を、輸入元のリリースからワン（22,000円税込）・ボヤージュ（35,000円税抜）・ビーコン（49,500円税込）の3本分まとめました。国内の販売数量とヤフオクの落札額も掲載しています。",
  alternates: { canonical: "/articles/wild-turkey-masters-keep/" },
};

const faqs = [
  {
    q: "マスターズキープ ビーコンの定価はいくらですか？",
    a: "2025年9月1日のリリースでは、750ml・59.0%で希望小売価格49,500円（税込）です。マスターズキープの第10弾で、このビーコンを一区切りとしてシリーズは完了すると発表されています。",
  },
  {
    q: "マスターズキープ ワンとボヤージュの定価はいくらですか？",
    a: "ワンは2022年7月20日のリリースで20,000円（税抜）／22,000円（税込）、ボヤージュは2024年1月24日のリリースで35,000円（税抜）です。いずれも750mlです。",
  },
  {
    q: "日本では何本販売されましたか？",
    a: "リリースに記載された日本での販売数量は、ワンが約5,000本、ボヤージュが約2,100本です。ビーコンの本数はリリースに記載がありません。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: all && ok(all)
      ? `当サイトが ${fetchedAt} に集計したマスターズキープの750ml単品は、全エディション合算で中央値${yenFmt(all.median as number)}（${all.filtered_n}件・参考値）でした。エディション別はいずれも20件未満のため、範囲だけを掲載しています。`
      : "当サイトの集計では20件に届かず、中央値は出していません。",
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
  { id: "teika", label: "1. 日本で発表された3本の定価" },
  { id: "series", label: "2. マスターズキープ シリーズの位置づけ" },
  { id: "souba", label: "3. ヤフオクの落札額と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function WildTurkeyMastersKeepPage() {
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
            <li><span className="text-foreground">ワイルドターキー マスターズキープ</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">ワイルドターキー マスターズキープの定価｜日本で発表された希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>日本での希望小売価格は<strong>ワン 22,000円（税込）・ボヤージュ 35,000円（税抜）・ビーコン 49,500円（税込）</strong>です（いずれも750ml）。</li>
              <li>2025年9月発売のビーコンがシリーズ第10弾で、<strong>これを一区切りにシリーズは完了</strong>すると発表されています。</li>
              {all && ok(all) && <li>ヤフオクの750ml単品は全エディション合算で中央値<strong>{yenFmt(all.median as number)}</strong>（{all.filtered_n}件・参考値）です。</li>}
              <li>掲載している価格は発売時のものです。現在の店頭価格や在庫は確認していません。</li>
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

          <h2 id="teika">1. 日本で発表された3本の定価</h2>
          <p>
            マスターズキープは、ワイルドターキーのマスターディスティラー、エディー・ラッセルが毎回テーマを決めて造る数量限定のシリーズです。
            PR TIMES で日本の輸入元が配信したリリースのうち、価格が記載されている3本を発売順に並べました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>発売</th><th>度数</th><th>希望小売価格</th><th>国内販売数量</th></tr>
              </thead>
              <tbody>
                {EDS.map((e) => (
                  <tr key={e.key}>
                    <td><a href={e.url} className={linkCls} rel="noopener" target="_blank">{e.name}</a></td>
                    <td>{e.launch}</td>
                    <td>{e.abv}</td>
                    <td>{e.price}</td>
                    <td>{e.bottles}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※いずれも750ml・箱入り。各リリース（PR TIMES）より（{off.checked_at}確認）。税込・税抜はリリースの表記のままです（ボヤージュは税抜のみ、ビーコンは税込のみの記載）。
          </p>
          <ul>
            {EDS.map((e) => (
              <li key={e.key}><strong>{e.name}</strong>：{e.note}（{e.release}のリリース）</li>
            ))}
          </ul>
          <p>
            発表された価格は、ワンの22,000円（税込）からボヤージュ、ビーコンと回を追うごとに上がっています。
            度数もワンの50.5%からビーコンの59.0%（118プルーフ）まで高くなり、ビーコンはリリースで「シリーズ史上最高」のプルーフと紹介されています。
          </p>

          <h2 id="series">2. マスターズキープ シリーズの位置づけ</h2>
          <p>
            2024年1月のリリースでは、マスターズキープを「ワイルドターキーのラインナップの中でも最上級に位置づけられるシリーズ」と説明し、過去の作品として次の名前を挙げています。
          </p>
          <ul>
            <li>リバイバル（2018）：伝説のバーボンと呼ばれる味を復活させたボトル</li>
            <li>コーナーストーン（2019）：ライウイスキー</li>
            <li>ボトルドインボンド（2020）：ボトルドインボンド法に沿って造られた17年熟成</li>
            <li>ワン（2022）：父子のマスターディスティラーがそれぞれ好む2つのタイプのバーボンをブレンド</li>
            <li>アンフォーガットン（2023）：長期熟成のバーボンとライをブレンド</li>
          </ul>
          <p>
            同じリリースでは、これらは「既に完売」とされています。リバイバル・コーナーストーンなどの日本での価格は、当サイトが確認したリリースには記載がないため掲載していません。
            定番品の相場は<Link href="/articles/wild-turkey-kaitori/" className={linkCls}>ワイルドターキーの買取価格</Link>にまとめています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「マスターズキープ」「ワイルドターキー マスターズ キープ」で検索し、重複を除いた{all?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            750mlの単品だけを数え、タイトルのエディション名（ワン／ONE、ボヤージュ、ビーコン／BEACON）で分けています。外れ値はIQR（四分位範囲の1.5倍）で除きました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>希望小売価格</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {EDS.map((e) => {
                  const a = Y[e.key] as Agg | undefined;
                  return (
                    <tr key={e.key}>
                      <td><strong>{e.name}</strong></td>
                      <td>{e.price}</td>
                      <td>{a && ok(a) ? yenFmt(a.median as number) : "データ不足（n<20）"}</td>
                      <td>n={a?.filtered_n ?? 0}件</td>
                      <td>{range(a)}</td>
                      <td>{fmtDate(a?.end_date_from ?? null)}〜{fmtDate(a?.end_date_to ?? null)}</td>
                    </tr>
                  );
                })}
                {all && (
                  <tr>
                    <td>全エディション合算（参考値）</td>
                    <td>—</td>
                    <td>{ok(all) ? yenFmt(all.median as number) : "データ不足（n<20）"}</td>
                    <td>n={all.filtered_n}件</td>
                    <td>{range(all)}</td>
                    <td>{fmtDate(all.end_date_from)}〜{fmtDate(all.end_date_to)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。全エディション合算には、リバイバル・コーナーストーン・17年 ボトルドインボンドなど価格を掲載していないボトルも含みます。
          </p>
          <p>
            件数は少ないものの、ビーコンは集計した落札（{range(Y["bea"])}）がすべて税込の希望小売価格（49,500円）を上回りました。
            ワンの落札（{range(Y["one"])}）も、いずれも税込の希望小売価格（22,000円）以上でした。
            一方、ボヤージュの落札（{range(Y["voy"])}）はすべて税抜の希望小売価格（35,000円）を下回っています。
            同じシリーズでも、エディションによって定価との差の向きが異なります。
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
            <li>CAMPARI JAPAN「<a href={off.campari_2022_0720} className={linkCls} rel="noopener" target="_blank">数量限定のウルトラプレミアムバーボン ワイルドターキーマスターズキープ ワン 新発売</a>」（2022年7月20日・PR TIMES・{off.checked_at}確認）</li>
            <li>CAMPARI JAPAN「<a href={off.campari_2024_0124} className={linkCls} rel="noopener" target="_blank">ジャマイカ産ラムの樽でフィニッシュしたクラフトバーボン「ワイルドターキー マスターズキープ ボヤージュ」新発売</a>」（2024年1月24日・PR TIMES・{off.checked_at}確認）</li>
            <li>CAMPARI JAPAN「<a href={off.campari_2025_0901} className={linkCls} rel="noopener" target="_blank">プレミアムバーボン「ワイルドターキー」から伝説のシリーズ最終章。「ワイルドターキー マスターズキープ ビーコン」を数量限定で発売</a>」（2025年9月1日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{all?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/wild-turkey-kaitori/" className={linkCls}>ワイルドターキーの買取価格</Link></li>
              <li><Link href="/articles/wild-turkey-highball-can/" className={linkCls}>ワイルドターキー ハイボール缶の価格</Link></li>
              <li><Link href="/articles/buffalo-trace-teika/" className={linkCls}>バッファロートレースの定価</Link></li>
              <li><Link href="/articles/wild-turkey-archives-teika/" className={linkCls}>ワイルドターキー アーカイブズ ゴールドフォイル エディションの定価</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
