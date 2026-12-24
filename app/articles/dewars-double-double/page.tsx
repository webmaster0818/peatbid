import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-06 新規「デュワーズ ダブルダブル」受け皿（kw-expansion whisky777・20時の回・手書き＝週次再生成の対象外）。
// 価格はバカルディ ジャパンの PR TIMES リリース（2023/5/11・TWSC2023 最高金賞の発表）の記載のみ：
//   ダブルダブル 32年 56,000円／27年 34,000円／21年 17,000円（参考小売価格・税抜）・500ml びん・46%・全国・年間数量限定。
//   輸入 バカルディ ジャパン・販売 サッポロビール（2023/5 時点）。その後の改定は未確認＝「2023年5月の発表時」と書く。税込額は書かない。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値）のみ。各年数とも20件未満＝中央値は出さず明細と範囲だけ。

type Row = { price: number; end_date: string; title: string };

const Y = data.yahoo as unknown as { query: string; fetched_at: string; raw_n: number; rows: Record<string, Row[]> };
const off = data.official;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const fetchedAt = Y.fetched_at ?? "2026-12-06";

const AGES = [
  { key: "21", finish: "オロロッソシェリー樽", price: 17000 },
  { key: "27", finish: "パロ・コルタドシェリー樽", price: 34000 },
  { key: "32", finish: "ペドロ・ヒメネスシェリー樽", price: 56000 },
];
const stat = (k: string) => {
  const r = Y.rows[k] ?? [];
  const p = r.map((x) => x.price);
  return { n: r.length, lo: p.length ? Math.min(...p) : null, hi: p.length ? Math.max(...p) : null };
};
const rng = (k: string) => {
  const s = stat(k);
  return s.lo !== null && s.hi !== null ? `${yenFmt(s.lo)}〜${yenFmt(s.hi)}` : "—";
};
const allRows = AGES.flatMap((a) => (Y.rows[a.key] ?? []).map((r) => ({ ...r, age: a.key }))).sort((a, b) =>
  a.age === b.age ? (a.end_date < b.end_date ? -1 : 1) : Number(a.age) - Number(b.age),
);

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "デュワーズ ダブルダブルの定価｜21年・27年・32年の参考小売価格とヤフオクの落札額",
  description: "デュワーズの最上位シリーズ「ダブルダブル」の参考小売価格（税抜）は、2023年5月の発表時点で21年17,000円・27年34,000円・32年56,000円（500ml・46%）。ヤフオクの落札額と年数別に比べています。",
  alternates: { canonical: "/articles/dewars-double-double/" },
};

const faqs = [
  {
    q: "デュワーズ ダブルダブルの定価はいくらですか？",
    a: "輸入元のバカルディ ジャパンが2023年5月11日に発表したリリースでは、参考小売価格（税抜）は21年が17,000円、27年が34,000円、32年が56,000円です。いずれも500ml・46%です。",
  },
  {
    q: "「ダブルダブル」とはどういう意味ですか？",
    a: "リリースでは、モルトとグレーンをそれぞれ混ぜて樽で後熟し、再びブレンドして3度目の熟成、最後に年数ごとに別のシェリー樽で仕上げる「4段階の熟成プロセス」と説明されています。",
  },
  {
    q: "「ダブルエイジ」と同じですか？",
    a: "違う商品です。デュワーズ12年・15年・18年などの出品名にある「ダブルエイジ（ド）」は二段階熟成の定番品で、ダブルダブル（21年・27年・32年・500ml）とは別のシリーズです。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（取得日 ${fetchedAt}）では、21年が${rng("21")}、27年が${rng("27")}、32年が${rng("32")}でした。いずれも20件に満たないため中央値は出していません。`,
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
  { id: "teika", label: "1. ダブルダブルの定価（参考小売価格）" },
  { id: "about", label: "2. 4段階の熟成と年数ごとの仕上げ樽" },
  { id: "souba", label: "3. ヤフオクの落札額（年数別）" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function DewarsDoubleDoublePage() {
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
            <li><span className="text-foreground">デュワーズ ダブルダブル</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">デュワーズ ダブルダブルの定価｜21年・27年・32年の参考小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札価格の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>参考小売価格（税抜）は<strong>21年 17,000円・27年 34,000円・32年 56,000円</strong>です（2023年5月11日 バカルディ ジャパン発表時点・500ml・46%）。</li>
              <li>デュワーズの最上位シリーズで、全国で<strong>年間数量限定</strong>の販売と案内されています。</li>
              <li>ヤフオクの落札額は21年が<strong>{rng("21")}</strong>、27年が<strong>{rng("27")}</strong>、32年が<strong>{rng("32")}</strong>でした（各20件未満のため範囲のみ）。</li>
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

          <h2 id="teika">1. ダブルダブルの定価（参考小売価格）</h2>
          <p>
            デュワーズを輸入するバカルディ ジャパンは2023年5月11日、「東京ウイスキー＆スピリッツコンペティション2023」でダブルダブル32年・27年・21年の3品が最高金賞を受賞したと PR TIMES で発表しました。このリリースに記載された商品情報は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>仕上げの樽</th><th>参考小売価格（税抜）</th></tr>
              </thead>
              <tbody>
                {AGES.map((a) => (
                  <tr key={a.key}><td><strong>デュワーズ ダブルダブル {a.key}年</strong></td><td>500ml・46%</td><td>{a.finish}</td><td>{yenFmt(a.price)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※バカルディ ジャパン「『東京ウイスキー＆スピリッツ コンペティション2023』にて『デュワーズ ダブルダブル32年、27年、21年』の3品が最高金賞を受賞!」（2023年5月11日・PR TIMES）より（{off.checked_at}確認）。品目はウイスキー（ブレンデッドスコッチ）、販売エリアは全国・年間数量限定です。
          </p>
          <p>
            発表時点では、バカルディ ジャパンが輸入し、サッポロビールが販売していました。価格は2023年5月の発表時のもので、その後の改定は確認できていません。税込の価格はリリースに記載がないため載せていません。
          </p>

          <h2 id="about">2. 4段階の熟成と年数ごとの仕上げ樽</h2>
          <p>
            ダブルダブルは、熟成させた数十種類のモルトウイスキーとグレーンウイスキーをそれぞれ混ぜ合わせて樽で後熟し、モルトとグレーンを再びブレンドして樽で3度目の熟成を行い、最後に年数ごとに別のシェリー樽で仕上げる、という4段階の熟成プロセスで造られます。ブレンドはマスターブレンダーのステファニー・マクラウドが手がけています。
          </p>
          <p>
            仕上げの樽は、21年が重厚な香りのオロロッソ、27年が繊細でドライなパロ・コルタド、32年が甘く濃厚なペドロ・ヒメネスです。リリースでは、21年はシナモンと完熟ぶどう、27年はフローラルなアロマとハニー、32年は蜜の香りにごくわずかなスモーキーさ、と紹介されています。
          </p>
          <p>
            なお、デュワーズ12年・15年・18年などの出品名に見られる「ダブルエイジ（ド）」は、定番品の二段階熟成を指す表記で、ダブルダブルとは別の商品です。ヤフオクでは検索結果に両方が混ざるため、このページの集計ではタイトルに「ダブルダブル」と年数（21・27・32）がそろう出品だけを数えています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額（年数別）</h2>
          <p>
            ヤフオクの落札済みオークションを「デュワーズ ダブルダブル」「dewar&apos;s double double」で検索し、重複を除いた{Y.raw_n}件の出品タイトルを目視で確認しました。ダブルエイジの定番品、25年 ザ・シグネチャー、30年のトラベル向けボトル、他のボトルとのセットは除いています。
            <strong>各年数とも20件に満たないため、中央値は掲載せず範囲と明細を示します。</strong>
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>年数</th><th>件数</th><th>落札額の範囲</th><th>参考小売価格（税抜）</th></tr>
              </thead>
              <tbody>
                {AGES.map((a) => {
                  const s = stat(a.key);
                  return (
                    <tr key={a.key}><td>{a.key}年</td><td>n={s.n}件</td><td>{rng(a.key)}</td><td>{yenFmt(a.price)}</td></tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-sm font-semibold mt-4">落札の明細（{allRows.length}件）</p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>年数</th><th>終了日</th><th>落札額</th><th>出品タイトル（抜粋）</th></tr>
              </thead>
              <tbody>
                {allRows.map((r, i) => (
                  <tr key={i}><td>{r.age}年</td><td className="whitespace-nowrap">{fmtDate(r.end_date)}</td><td className="whitespace-nowrap">{yenFmt(r.price)}</td><td className="text-xs">{r.title.slice(0, 60)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。
          </p>
          <p>
            3つの年数とも、落札額は2023年5月発表時の参考小売価格（税抜）を下回っていました。差が最も大きいのは32年で、最高額の{stat("32").hi !== null ? yenFmt(stat("32").hi as number) : "—"}でも参考小売価格56,000円の7割に届いていません。
            21年は{rng("21")}で、参考小売価格17,000円との差は27年・32年より小さい水準です。
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>「ダブルダブル」と年数を伝える</strong>: 定番の「ダブルエイジ」と取り違えられると、価格の桁が変わります。ラベルの「DOUBLE DOUBLE」と年数、500mlの容量を伝えてください。</li>
            <li><strong>箱の有無</strong>: 出品タイトルには「箱付」「箱あり」の記載が見られます。付属品はまとめて査定に出してください。</li>
            <li><strong>定番品の相場</strong>: デュワーズ12年・18年などの相場は<Link href="/articles/dewars-kaitori/" className={linkCls}>デュワーズの買取相場</Link>にまとめています。</li>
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
            <li>バカルディ ジャパン「<a href={off.bacardi_2023_05} className={linkCls} rel="noopener" target="_blank">「東京ウイスキー＆スピリッツ コンペティション2023」にて『デュワーズ ダブルダブル32年、27年、21年』の3品が最高金賞を受賞!</a>」（2023年5月11日・PR TIMES・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{Y.query}」。タイトルを目視で確認し、該当する全件を掲載。n&lt;20のため中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/dewars-kaitori/" className={linkCls}>デュワーズの買取相場</Link></li>
              <li><Link href="/articles/chivas-regal-crystal-gold/" className={linkCls}>シーバスリーガル クリスタルゴールドの定価</Link></li>
              <li><Link href="/articles/old-parr-teika/" className={linkCls}>オールドパーの定価と落札相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/dewars-12-highball-teika/" className={linkCls}>デュワーズ12年ハイボールの値段</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
