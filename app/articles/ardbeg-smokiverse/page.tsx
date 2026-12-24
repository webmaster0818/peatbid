import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-06 新規「アードベッグ スモーキバース」受け皿（kw-expansion whisky315・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は MHD モエ ヘネシー ディアジオの PR TIMES リリース（2025/4/24）の「商品概要」のみ：
//   アードベッグ・デー 2025 限定・700ml・48.3%・バーボン樽・ノンチルフィルター・希望小売価格 18,000円（税別）/19,800円（税込）・2025/5/14 から順次発売。
//   同じリリースのアードベッグ 10年 7,150円（税別）・ウィー ビースティー 5年 5,950円（税別）は 2025年4月時点の値として比較にだけ使う。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。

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
const y = Y["700"];
const med = ok(y) ? yenFmt(y.median as number) : null;
const fetchedAt = y?.fetched_at ?? "2026-12-06";

const P_EX = 18000; // 希望小売価格（税別）
const P_IN = 19800; // 希望小売価格（税込）
const pct = ok(y) ? Math.round(((y.median as number) / P_IN) * 100) : null;

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `アードベッグ スモーキバースの定価｜希望小売価格19,800円（税込）・ヤフオク落札中央値${med ?? ""}との差`,
  description: `アードベッグ スモーキバースはアードベッグ・デー 2025の限定ボトルで、輸入元の発表では700ml・48.3%・希望小売価格18,000円（税別）・19,800円（税込）です。ヤフオクの落札中央値（${med ?? "集計中"}）と比べています。`,
  alternates: { canonical: "/articles/ardbeg-smokiverse/" },
};

const faqs = [
  {
    q: "アードベッグ スモーキバースの定価はいくらですか？",
    a: `MHD モエ ヘネシー ディアジオが2025年4月24日に発表したリリースでは、アードベッグ スモーキバース（700ml・48.3%）の希望小売価格は${yenFmt(P_EX)}（税別）、${yenFmt(P_IN)}（税込）です。`,
  },
  {
    q: "スモーキバースはいつ発売されましたか？",
    a: "2025年5月14日から、アードベッグ コミッティーストア（ECサイト）と全国の酒類販売店で順次発売されました。コミッティーストアで購入するには、事前にアードベッグ コミッティーのメンバー登録が必要とリリースに記載されています。",
  },
  {
    q: "スモーキバースはどんなウイスキーですか？",
    a: "アードベッグ・デー 2025のテーマ「高重力実験（ハイ・グラビティ・エクスペリメント）」に合わせた限定ボトルです。通常より多量の麦芽を使う「ハイ・グラビティ・マッシュ」で仕込んだ原酒を、バーボン樽で熟成させ、ノンチルフィルターで瓶詰めしています。",
  },
  {
    q: "スモーキバースはヤフオクでいくらで落札されていますか？",
    a: ok(y)
      ? `当サイトの集計では、700mlの単品の落札中央値は${med}（n=${y.filtered_n}件・取得日 ${fetchedAt}）で、希望小売価格（税込${yenFmt(P_IN)}）の約${pct}%です。`
      : "落札データの件数が20件に満たないため、中央値は掲載していません。",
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
  { id: "teika", label: "1. スモーキバースの定価（希望小売価格）" },
  { id: "ardbeg-day", label: "2. アードベッグ・デーの限定ボトルとは" },
  { id: "souba", label: "3. ヤフオク落札中央値と定価の差" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function ArdbegSmokiversePage() {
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
            <li><span className="text-foreground">アードベッグ スモーキバース</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">アードベッグ スモーキバースの定価｜アードベッグ・デー 2025限定ボトルの希望小売価格とヤフオク落札中央値</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>アードベッグ スモーキバースの希望小売価格は<strong>700ml {yenFmt(P_EX)}（税別）・{yenFmt(P_IN)}（税込）</strong>です（2025年4月24日 MHD モエ ヘネシー ディアジオ発表）。</li>
              <li><strong>アードベッグ・デー 2025</strong>の限定ボトルで、2025年5月14日から順次発売されました。</li>
              {ok(y) && <li>ヤフオクの700ml単品の落札中央値は<strong>{med}</strong>（n={y.filtered_n}件）で、希望小売価格（税込）の約{pct}%です。</li>}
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

          <h2 id="teika">1. スモーキバースの定価（希望小売価格）</h2>
          <p>
            アードベッグを取り扱うMHD モエ ヘネシー ディアジオは、2025年4月24日に PR TIMES で、アードベッグ・デー 2025の限定ボトル「アードベッグ スモーキバース」を5月14日から発売すると発表しました。
            同じリリースには、キャンペーン対象として定番品の希望小売価格も載っています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>希望小売価格（税別／税込）</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>アードベッグ スモーキバース</strong>（限定）</td><td>700ml・48.3%</td><td>{yenFmt(P_EX)}／{yenFmt(P_IN)}</td></tr>
                <tr><td>アードベッグ 10年</td><td>700ml・46%</td><td>7,150円／7,865円</td></tr>
                <tr><td>アードベッグ ウィー ビースティー 5年</td><td>700ml・47.4%</td><td>5,950円／6,545円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※MHD モエ ヘネシー ディアジオのリリース（2025年4月24日・PR TIMES）の「商品概要」より（{off.checked_at}確認）。10年・ウィー ビースティーの価格は2025年4月時点の記載で、現在の価格とは異なる場合があります。
          </p>
          <p>
            スモーキバースの希望小売価格は、同じ時点のアードベッグ 10年の約{Math.round((P_EX / 7150) * 10) / 10}倍です。
            熟成樽はバーボン樽で、ノンチルフィルター（冷却ろ過をしない）と記載されています。販売先はアードベッグ コミッティーストアと全国の酒類販売店です。
          </p>

          <h2 id="ardbeg-day">2. アードベッグ・デーの限定ボトルとは</h2>
          <p>
            アードベッグ・デーは、毎年5月末から6月初めにアイラ島で開かれるウイスキーの祭典「フェス・アイラ」の最終日にあたるアードベッグの日です。リリースによると、2012年以降は日本を含む世界各国でも同時に開催されています。
            アードベッグは毎年この日のテーマに合わせた限定ボトルを出しており、2025年のテーマは「高重力実験（ハイ・グラビティ・エクスペリメント）」でした。
          </p>
          <p>
            スモーキバースは、通常より多量の麦芽を使って仕込む「ハイ・グラビティ・マッシュ」で造った原酒を使っています。リリースでは、トロピカルフルーツや黒糖の甘み、たき火の余韻が際立つ味わいと説明されています。
            年ごとに中身もボトル名も変わるため、売却の際は「スモーキバース」の名前と度数（48.3%）で特定できます。
          </p>

          <h2 id="souba">3. ヤフオク落札中央値と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを5つの検索語（「スモーキバース」「アードベッグ スモーキバース」「スモーキーバース」「アードベッグ スモーキーバース」「smokiverse」）で検索し、重複を除いた{y?.raw_n}件の出品タイトルを確認しました。
            表記ゆれ（スモーキバース／スモーキーバース）は同じ商品として扱い、ほかのアードベッグとのセットやグラス・Tシャツなどの関連品は除いています。IQR（四分位範囲の1.5倍）で外れ値を除いた中央値です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>中央の半数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {y && (
                  <tr>
                    <td><strong>アードベッグ スモーキバース</strong>（700ml・48.3%）</td>
                    <td>{med ?? "データ不足（n<20）"}</td>
                    <td>n={y.filtered_n}件</td>
                    <td>{ok(y) ? `${yenFmt(y.q1 as number)}〜${yenFmt(y.q3 as number)}` : "—"}</td>
                    <td>{range(y)}</td>
                    <td>{fmtDate(y.end_date_from)}〜{fmtDate(y.end_date_to)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大150件です。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。
          </p>
          {ok(y) && (
            <p>
              落札中央値{med}は、希望小売価格（税込{yenFmt(P_IN)}）の約{pct}%で、{yenFmt(P_IN - (y.median as number))}下回っています。
              集計した落札の最高額（{y.max ? yenFmt(y.max) : "—"}）も税込の希望小売価格には届いておらず、発売から約1年半の時点では、限定品であっても定価を上回る取引は見られませんでした。
            </p>
          )}

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>外箱をそろえる</strong>: 出品タイトルの多くに「箱付」と書かれています。箱の有無は査定の申込みに書いてください。</li>
            <li><strong>ほかの限定ボトルと区別する</strong>: アードベッグ・デーの限定品は毎年名前が変わります。ラベルの名前と度数をそのまま伝えると特定しやすくなります。</li>
            <li><strong>定番品も一緒に確認する</strong>: アードベッグの定番品の相場は<Link href="/articles/ardbeg-nv-kaitori/" className={linkCls}>アードベッグの買取価格</Link>にまとめています。手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>をご覧ください。</li>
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
            <li>MHD モエ ヘネシー ディアジオ「<a href={off.mhd_2025_04} className={linkCls} rel="noopener" target="_blank">アードベッグ・デー 2025 限定ボトル、テーマは「高重力実験」『アードベッグ スモーキバース』登場</a>」（2025年4月24日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{y?.query}」。タイトルを条件で絞り込み（条件は目視で確認して設定）、IQR外れ値除去後の中央値を算出。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/ardbeg-nv-kaitori/" className={linkCls}>アードベッグの買取価格</Link></li>
              <li><Link href="/articles/ardbeg-heavy-vapours/" className={linkCls}>アードベッグ ヘビー・ヴェーパー（2023年）の定価と落札額</Link></li>
              <li><Link href="/articles/ardbeg-spectacular/" className={linkCls}>アードベッグ スペクタキュラー（2024年）の定価と落札額</Link></li>
              <li><Link href="/articles/ardbeg-uigeadail-kaitori/" className={linkCls}>アードベッグ ウーガダールの買取相場</Link></li>
              <li><Link href="/articles/ardbeg-corryvreckan-kaitori/" className={linkCls}>アードベッグ コリーヴレッカンの買取相場</Link></li>
              <li><Link href="/articles/classic-laddie-teika/" className={linkCls}>クラシックラディの定価と落札相場</Link></li>
              <li><Link href="/articles/kavalan-triple-sherry-cask/" className={linkCls}>カバラン トリプルシェリーカスクの定価と落札相場</Link></li>
              <li><Link href="/articles/ardbeg-kelpie/" className={linkCls}>アードベッグ ケルピーの定価と落札額</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/ardbeg-dolce/" className={linkCls}>アードベッグ ドルチェ（2026年）の定価と落札額</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
