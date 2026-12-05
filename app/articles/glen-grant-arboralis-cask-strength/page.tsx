import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";
import std from "../glen-grant-arboralis-teika/data.json";

// 2026-12-06 新規「グレングラント アルボラリス カスクストレングス」受け皿（kw-expansion whisky777・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は CAMPARI JAPAN の PR TIMES リリース（2025/8/19）の「製品概要」のみ：700ml・58%・希望小売価格 5,500円（税抜）・ギフトボックス入り・2025/9/1 数量限定発売・日本と韓国のみ。
//   2026/9/4 の価格改定リリース（000000228.000058608）にはカスクストレングスの記載なし（12/4 glen-grant-arboralis-teika で確認済み）＝発売時の価格として書く。
//   通常品アルボラリスの値は ../glen-grant-arboralis-teika/data.json（12/4 集計）を参照する。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。n<20 のため範囲だけを出す。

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
const S = std.yahoo as unknown as Record<string, Agg>;
const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const ok = (a: Agg | undefined): a is Agg => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const cs = Y["700"];
const sd = S["std"];
const fetchedAt = cs?.fetched_at ?? "2026-12-06";

const P_EX = 5500; // 希望小売価格（税抜）・2025/9/1 発売時
const P_IN = Math.round(P_EX * 1.1); // 税込換算（当サイト計算）
const STD_IN = 3036; // 通常品アルボラリス 700ml・2026/10/1 出荷分からの希望小売価格（税込）

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "グレングラント アルボラリス カスクストレングスの価格｜希望小売価格5,500円（税抜）・ヤフオク落札額",
  description: "グレングラント アルボラリス カスクストレングスは2025年9月1日に日本と韓国のみで数量限定発売され、輸入元CAMPARI JAPANの発表で700ml・58%・希望小売価格5,500円（税抜）です。通常品との違いとヤフオクの落札額をまとめています。",
  alternates: { canonical: "/articles/glen-grant-arboralis-cask-strength/" },
};

const faqs = [
  {
    q: "アルボラリス カスクストレングスの定価はいくらですか？",
    a: `輸入元のCAMPARI JAPANが2025年8月19日に発表したリリースでは、「グレングラント アルボラリス カスクストレングス 700ml」の希望小売価格は${yenFmt(P_EX)}（税抜・ギフトボックス入り）です。税込に換算すると${yenFmt(P_IN)}です（当サイト計算）。`,
  },
  {
    q: "通常のアルボラリスとの違いは何ですか？",
    a: `カスクストレングスは加水をせず原酒そのままの度数（リリースの記載は58%）で瓶詰めした数量限定品です。オロロソシェリー樽とバーボン樽で熟成させた原酒を使っています。通常品のアルボラリス 700mlの希望小売価格は、2026年10月1日出荷分から${yenFmt(STD_IN)}（税込）です。`,
  },
  {
    q: "どこで販売されましたか？",
    a: "2023年に台湾で限定発売したものを、デザインとアルコール度数を変えて、日本と韓国のみで2025年9月1日から数量限定で発売するとリリースに記載されています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（取得日 ${fetchedAt}）では、700mlの単品の落札は${cs?.filtered_n ?? 0}件で、範囲は${range(cs)}でした。20件に満たないため中央値は出していません。`,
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
  { id: "teika", label: "1. アルボラリス カスクストレングスの希望小売価格" },
  { id: "chigai", label: "2. 通常品アルボラリスとの比較" },
  { id: "souba", label: "3. ヤフオクの落札額" },
  { id: "dosu", label: "4. 出品タイトルの度数表記について" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function ArboralisCaskStrengthPage() {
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
            <li><span className="text-foreground">アルボラリス カスクストレングス</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレングラント アルボラリス カスクストレングスの価格｜希望小売価格とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>アルボラリス カスクストレングスの希望小売価格は<strong>700ml {yenFmt(P_EX)}（税抜）</strong>です（2025年8月19日 CAMPARI JAPAN発表・税込換算{yenFmt(P_IN)}）。</li>
              <li><strong>2025年9月1日</strong>に、日本と韓国のみで数量限定発売されました。</li>
              <li>ヤフオクの700ml単品の落札は{cs?.filtered_n ?? 0}件で、範囲は<strong>{range(cs)}</strong>でした（20件未満のため中央値は出していません）。</li>
              <li>掲載している落札額は<strong>落札された市場価格</strong>です。業者の買取額はここから手数料等を引いた水準になります。</li>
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

          <h2 id="teika">1. アルボラリス カスクストレングスの希望小売価格</h2>
          <p>
            グレングラントの日本の輸入元であるCAMPARI JAPANは、2025年8月19日に PR TIMES で「グレングラント アルボラリス カスクストレングス 700ml」を同年9月1日から数量限定で発売すると発表しました。
            2023年に台湾で限定発売したカスクストレングスを、デザインとアルコール度数を変えて日本と韓国のみで発売すると説明されています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>項目</th><th>内容</th></tr>
              </thead>
              <tbody>
                <tr><td>容量</td><td>700ml（ギフトボックス入り）</td></tr>
                <tr><td>アルコール度数</td><td>58%</td></tr>
                <tr><td>希望小売価格</td><td>{yenFmt(P_EX)}（税抜）</td></tr>
                <tr><td>発売日</td><td>2025年9月1日（数量限定・日本と韓国のみ）</td></tr>
                <tr><td>熟成樽</td><td>オロロソシェリー樽とバーボン樽の原酒をヴァッティング</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※CAMPARI JAPANのリリース（2025年8月19日・PR TIMES）の「製品概要」より（{off.checked_at}確認）。2026年9月4日の同社の価格改定のお知らせには、カスクストレングスの記載はありませんでした。
          </p>

          <h2 id="chigai">2. 通常品アルボラリスとの比較</h2>
          <p>
            通常品のアルボラリスは通年の定番品で、カスクストレングスは加水をしない数量限定品です。価格と落札額を並べると次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>希望小売価格（税込）</th><th>ヤフオク落札額</th></tr>
              </thead>
              <tbody>
                <tr><td>アルボラリス（通常品・700ml）</td><td>{yenFmt(STD_IN)}（2026年10月1日出荷分から）</td><td>{ok(sd) ? `中央値 ${yenFmt(sd.median as number)}（n=${sd.filtered_n}件・${sd.fetched_at}集計）` : `範囲 ${range(sd)}`}</td></tr>
                <tr><td>アルボラリス カスクストレングス（700ml）</td><td>{yenFmt(P_IN)}（税抜{yenFmt(P_EX)}の換算・発売時）</td><td>範囲 {range(cs)}（n={cs?.filtered_n ?? 0}件・{fetchedAt}集計）</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            希望小売価格はカスクストレングスが通常品の約{Math.round((P_IN / STD_IN) * 10) / 10}倍です。
            落札額でも、カスクストレングスの最も低い落札（{cs?.min ? yenFmt(cs.min) : "—"}）が通常品の中央値を上回っており、両者は別の価格帯で取引されています。
            通常品の定価と落札相場は<Link href="/articles/glen-grant-arboralis-teika/" className={linkCls}>グレングラント アルボラリスの定価</Link>にまとめています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額</h2>
          <p>
            ヤフオクの落札済みオークションを3つの検索語（「アルボラリス カスクストレングス」「アルボラリス」「Arboralis cask」）で検索し、重複を除いた{cs?.raw_n}件の出品タイトルを確認しました。
            タイトルに「カスクストレングス」または度数58%台の記載がある700mlの単品だけを集計し、2本以上のセット、ほかの銘柄との組み合わせ、「訳あり」やフィルム破れなど状態の記載がある出品は除いています。
            <strong>件数が20件に満たないため、中央値は掲載せず範囲だけを示します。</strong>
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>件数</th><th>落札額の範囲</th><th>税込換算の希望小売価格との比較</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {cs && (
                  <tr>
                    <td><strong>アルボラリス カスクストレングス</strong>（700ml）</td>
                    <td>n={cs.filtered_n}件</td>
                    <td>{ok(cs) ? `中央値 ${yenFmt(cs.median as number)}` : range(cs)}</td>
                    <td>{cs.min && cs.max ? `${Math.round((cs.min / P_IN) * 100)}〜${Math.round((cs.max / P_IN) * 100)}%` : "—"}</td>
                    <td>{fmtDate(cs.end_date_from)}〜{fmtDate(cs.end_date_to)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大150件です。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。比較の割合は税込換算{yenFmt(P_IN)}に対する当サイトの計算です。
          </p>
          <p>
            落札額は税込換算の希望小売価格をはさんで上下に分かれており、発売から1年あまりの時点では、定価を大きく上回る水準にはなっていません。
          </p>

          <h2 id="dosu">4. 出品タイトルの度数表記について</h2>
          <p>
            リリースの製品概要ではアルコール度数を58%と記載していますが、ヤフオクの出品タイトルで度数を書いたもの19件のうち16件は「58.5%」、3件は「58%」でした。
            当サイトではボトルの実物を確認していないため、どちらが正しいかは判断していません。売却の際は、ラベルの度数表記をそのまま査定の申込みに書いてください。
            ギフトボックスの有無も出品タイトルに書かれることが多い項目です。手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>にまとめています。
          </p>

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
            <li>CAMPARI JAPAN「<a href={off.campari_2025_08} className={linkCls} rel="noopener" target="_blank">シングルモルトスコッチウイスキーの名門、グレングラントより数量限定にて「アルボラリス カスクストレングス」が登場</a>」（2025年8月19日・PR TIMES・{off.checked_at}確認）</li>
            <li>通常品の希望小売価格・落札中央値は<Link href="/articles/glen-grant-arboralis-teika/" className={linkCls}>グレングラント アルボラリスの定価</Link>の出典・集計によります。</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{cs?.query}」。タイトルを目視で確認し、IQR外れ値除去後の値を集計。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glen-grant-arboralis-teika/" className={linkCls}>グレングラント アルボラリスの定価と落札相場</Link></li>
              <li><Link href="/articles/glen-grant-kaitori/" className={linkCls}>グレングラントの買取価格</Link></li>
              <li><Link href="/articles/ardbeg-smokiverse/" className={linkCls}>アードベッグ スモーキバースの価格と落札相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
