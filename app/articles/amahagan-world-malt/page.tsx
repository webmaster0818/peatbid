import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-07 新規「アマハガン ワールドモルト」受け皿（kw-expansion whisky777・深夜02時の回・手書き＝週次再生成の対象外）。
// 仕様・価格・本数・発売年月は長濱浪漫ビールの商品ページ（romanbeer.com/item/amahagan/）のみ（2026-12-07 確認）：
//   定番5種（ベーシックブレンド／レッドワインウッドフィニッシュ／ミズナラウッドフィニッシュ／山桜／ピーテッド スモーキーモルト）＝いずれも 700ml・47%。定番の価格はページに無い＝書かない。
//   「AMAHAGAN LINE UP」の一覧から「ワールドモルト」名の商品と Edition No.1〜3・山桜・Peated の発売年月・本数・参考小売価格（税抜）を転記（空欄は空欄のまま）。
//   まどろみバーメイドは /articles/madoromi-bartender-amahagan/ が主役（ここでは触れるだけ）。ワールドブレンデッド・缶ハイボールは対象外。
//   Edition No.1 とベーシックブレンドが同じ中身かは公式に記載がない＝分けて扱う。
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
const fetchedAt = Y["mizunara"]?.fetched_at ?? "2026-12-07";
const medMiz = ok(Y["mizunara"]) ? yenFmt(Y["mizunara"].median as number) : null;

// 定番5種（公式の商品紹介。価格の記載なし）
const core: { key: string; name: string; note: string }[] = [
  { key: "basic", name: "ベーシックブレンド", note: "海外のモルトに長濱蒸溜所のモルトをブレンド。ノンチルフィルター・ノンカラー" },
  { key: "redwine", name: "レッドワインウッドフィニッシュ", note: "ベーシックブレンドを赤ワイン樽で後熟" },
  { key: "mizunara", name: "ミズナラウッドフィニッシュ", note: "ベーシックブレンドをミズナラ樽で後熟" },
  { key: "yamazakura", name: "山桜", note: "ベーシックブレンドを山桜樽で後熟" },
  { key: "peated", name: "ピーテッド スモーキーモルト", note: "海外産のピートモルトとノンピートモルトをブレンドし、一部をバーボン樽で追加熟成" },
];

// 公式一覧「AMAHAGAN LINE UP」のうち、ワールドモルト名の商品と初期エディション（発売年月・詰口本数・参考小売価格〔税抜〕）
const lineup: { release: string; name: string; count: string; price: number | null; country: string }[] = [
  { release: "2026年10月", name: "ワールドモルト 干支ボトル＜丁未＞", count: "—", price: 8300, country: "日本" },
  { release: "2025年10月", name: "ワールドモルト 干支ボトル＜丙午＞", count: "3,000本", price: 8300, country: "日本/海外" },
  { release: "2025年4月", name: "ワールドモルト 沖縄エイジング シェリーカスク", count: "500本", price: 9000, country: "日本" },
  { release: "2025年4月", name: "ワールドモルト 沖縄エイジング バーボンカスク", count: "2,000本", price: 8000, country: "日本" },
  { release: "2024年10月", name: "ワールドモルト エディションNo.1 干支ボトル 乙巳", count: "3,600本", price: 8300, country: "日本/海外" },
  { release: "2024年8月", name: "ワールドモルト エディション コーヴァル", count: "5,800本", price: 7500, country: "日本/海外" },
  { release: "2024年4月", name: "ワールドモルト エディション ヴィノ・デ・パゴ", count: "5,000本", price: 6900, country: "日本/海外" },
  { release: "2023年12月", name: "ワールドモルト Edition 5th Anniversary", count: "4,000本", price: 9000, country: "日本/海外" },
  { release: "2023年10月", name: "ワールドモルト エディションNo.1 干支ボトル 甲辰", count: "4,000本", price: 8000, country: "日本" },
  { release: "2023年9月", name: "World Malt Metalic Label Edition", count: "2,900本", price: 9000, country: "日本/海外" },
  { release: "2022年4月", name: "ワールドモルト テストバッチ No.11 サケ カスクフィニッシュ", count: "642本", price: 6900, country: "日本" },
  { release: "2022年3月", name: "ワールドモルト エディション シャトー モンペラ", count: "6,000本", price: 6900, country: "日本" },
  { release: "2021年12月", name: "ワールドモルト 歌舞伎座エディション", count: "6,000本", price: 7000, country: "日本" },
  { release: "2021年11月", name: "ワールドモルト エディション ウインター", count: "6,000本", price: 5900, country: "日本" },
  { release: "2021年7月", name: "Edition Peated", count: "—", price: 5400, country: "日本" },
  { release: "2020年4月", name: "World Malt Test Batch Edition PX Sherry Cask", count: "830本", price: 6000, country: "日本" },
  { release: "2020年2月", name: "Edition 山桜", count: "—", price: null, country: "日本" },
  { release: "2019年5月", name: "Edition No.2 Red Wine Wood Finish", count: "—", price: 6000, country: "日本" },
  { release: "2019年3月", name: "Edition No.3 Mizunara Wood Finish", count: "—", price: null, country: "日本" },
  { release: "2018年11月", name: "Edition No.1", count: "—", price: 5500, country: "日本" },
];

const priced = lineup.filter((l) => l.price !== null).map((l) => l.price as number);
const pMin = Math.min(...priced);
const pMax = Math.max(...priced);

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: `アマハガン ワールドモルトの定価と相場｜定番5種と限定品の参考小売価格・ヤフオク落札中央値${medMiz ? `（ミズナラ ${medMiz}）` : ""}`,
  description: `長濱蒸溜所のアマハガン ワールドモルトは、海外のモルトに長濱蒸溜所のモルトをブレンドした700ml・47%のウイスキーです。定番5種の仕様、限定品の発売年月・本数・参考小売価格（${yenFmt(pMin)}〜${yenFmt(pMax)}・税抜）と、ヤフオクの落札額をまとめています。`,
  alternates: { canonical: "/articles/amahagan-world-malt/" },
};

const faqs = [
  {
    q: "アマハガン ワールドモルトの定価はいくらですか？",
    a: `長濱浪漫ビールの商品ページでは、定番5種（ベーシックブレンド・レッドワイン・ミズナラ・山桜・ピーテッド）の価格は掲載されていません。同じページの一覧に載っている限定品の参考小売価格は${yenFmt(pMin)}〜${yenFmt(pMax)}（税抜）です。`,
  },
  {
    q: "「ワールドモルト」とはどういう意味ですか？",
    a: "長濱浪漫ビールの説明では、海外のモルトウイスキーをベースに長濱蒸溜所のモルトをブレンドしたウイスキーです。商品ページには「この商品は、一部輸入原酒を使用しています」と記載されています。度数は定番5種とも47%です。",
  },
  {
    q: "どの種類が多く取引されていますか？",
    a: `当サイトの集計（取得日 ${fetchedAt}）では、ミズナラウッドフィニッシュ（${Y["mizunara"]?.filtered_n ?? 0}件）と山桜（${Y["yamazakura"]?.filtered_n ?? 0}件）の落札件数が多く、レッドワイン・ピーテッド・ベーシックブレンドは20件未満でした。`,
  },
  {
    q: "まどろみバーメイドのボトルもワールドモルトですか？",
    a: "長濱浪漫ビールの一覧では、まどろみバーメイドボトルのうち月川雪が「ワールドモルト」の名前で掲載されています。3種の価格と落札額は、まどろみバーメイドのページにまとめています。",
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
  { id: "core", label: "1. 定番5種の仕様" },
  { id: "lineup", label: "2. 限定品の発売年月と参考小売価格" },
  { id: "souba", label: "3. ヤフオクの落札額（定番5種）" },
  { id: "uru-mae", label: "4. 売る前の確認事項" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function AmahaganWorldMaltPage() {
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
            <li><span className="text-foreground">アマハガン ワールドモルト</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">アマハガン ワールドモルトの定価と相場｜定番5種・限定品の参考小売価格とヤフオク落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">価格と落札額の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>アマハガン ワールドモルトの定番は<strong>5種（いずれも700ml・47%）</strong>です。定番品の価格は長濱浪漫ビールの商品ページに掲載されていません。</li>
              <li>同じページの一覧に載る限定品の参考小売価格は<strong>{yenFmt(pMin)}〜{yenFmt(pMax)}（税抜）</strong>です。</li>
              {medMiz && <li>ヤフオクの落札中央値は、ミズナラウッドフィニッシュが<strong>{medMiz}</strong>（n={Y["mizunara"].filtered_n}件）{ok(Y["yamazakura"]) && <>、山桜が<strong>{yenFmt(Y["yamazakura"].median as number)}</strong>（n={Y["yamazakura"].filtered_n}件）</>}です。</li>}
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

          <h2 id="core">1. 定番5種の仕様</h2>
          <p>
            アマハガンは、滋賀県長浜市の長濱蒸溜所を運営する長濱浪漫ビールのウイスキーブランドです。ワールドモルトは、海外のモルトウイスキーをベースに長濱蒸溜所のモルトをブレンドしたもので、商品ページには「この商品は、一部輸入原酒を使用しています」と記載されています。
            定番として紹介されている5種は次のとおりです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>特徴（公式の説明）</th></tr>
              </thead>
              <tbody>
                {core.map((c) => (
                  <tr key={c.key}><td><strong>{c.name}</strong></td><td>700ml・47%</td><td>{c.note}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※長濱浪漫ビール「アマハガン」商品ページより（{off.checked_at}確認）。定番5種の価格はページに記載がないため掲載していません。
          </p>
          <p>
            ベーシックブレンドは度数を47%と高めにして瓶詰めしたものと説明されています。レッドワイン・ミズナラ・山桜の3種は、このベーシックブレンドをそれぞれの樽で後熟したもので、ピーテッドはシリーズで初めてのスモーキーなタイプです。
          </p>

          <h2 id="lineup">2. 限定品の発売年月と参考小売価格</h2>
          <p>
            同じ商品ページの「AMAHAGAN LINE UP」には、発売年月・詰口本数・参考小売価格（税抜）・販売国の一覧があります。このうち「ワールドモルト」の名前が付く商品と、初期のエディション（No.1〜No.3・山桜・Peated）を発売の新しい順に転記しました。空欄は一覧に記載がない項目です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>発売</th><th>商品</th><th>詰口本数</th><th>参考小売価格（税抜）</th><th>販売国</th></tr>
              </thead>
              <tbody>
                {lineup.map((l) => (
                  <tr key={l.release + l.name}><td>{l.release}</td><td>{l.name}</td><td>{l.count}</td><td>{l.price ? yenFmt(l.price) : "—"}</td><td>{l.country}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※長濱浪漫ビール「アマハガン」商品ページの一覧より（{off.checked_at}確認・度数はいずれも47%）。ワールドブレンデッド、缶ハイボール、まどろみバーメイドボトルは表から除いています。
          </p>
          <p>
            価格の記載がある{priced.length}品の参考小売価格は{yenFmt(pMin)}〜{yenFmt(pMax)}（税抜）です。2018年のEdition No.1は{yenFmt(5500)}、2023年以降の限定品は6,900〜9,000円でした。
            初期のEdition No.1とベーシックブレンドが同じ中身かどうかは公式の記載がないため、当サイトでは別の商品として扱っています。
          </p>

          <h2 id="souba">3. ヤフオクの落札額（定番5種）</h2>
          <p>
            ヤフオクの落札済みオークションを6つの検索語（「アマハガン ワールドモルト」「AMAHAGAN ワールドモルト」「アマハガン ミズナラ」「アマハガン レッドワイン」「アマハガン 山桜」「アマハガン ピーテッド」）で検索し、重複を除いた{Y["mizunara"]?.raw_n}件の出品タイトルを確認しました。
            定番5種とEdition No.1の700ml単品だけを残し、まどろみバーメイド・干支・沖縄エイジングなどの限定品、ワールドブレンデッド、セット品、ミニボトルは除いています。IQR（四分位範囲の1.5倍）で外れ値を除いた中央値です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>落札中央値</th><th>件数</th><th>中央の半数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {[...core.map((c) => ({ key: c.key, name: c.name })), { key: "no1", name: "Edition No.1" }].map((c) => {
                  const a = Y[c.key];
                  if (!a) return null;
                  return (
                    <tr key={c.key}>
                      <td><strong>{c.name}</strong>（700ml・47%）</td>
                      <td>{ok(a) ? yenFmt(a.median as number) : "データ不足（n<20）"}</td>
                      <td>n={a.filtered_n}件</td>
                      <td>{ok(a) ? `${yenFmt(a.q1 as number)}〜${yenFmt(a.q3 as number)}` : "—"}</td>
                      <td>{range(a)}</td>
                      <td>{fmtDate(a.end_date_from)}〜{fmtDate(a.end_date_to)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。検索1回あたり最大150件です。これは<strong>落札された市場価格</strong>であり、買取業者の提示額ではありません。
          </p>
          <p>
            集計した定番5種とEdition No.1の落札額は、すべて2,100〜5,300円の範囲でした。一覧の限定品の参考小売価格（{yenFmt(pMin)}〜{yenFmt(pMax)}・税抜）より低い水準です。
            一方、限定品のまどろみバーメイド 月川雪は、参考小売価格（6,900円・税抜）を上回る16,000〜20,000円台で落札されています（3件・<Link href="/articles/madoromi-bartender-amahagan/" className={linkCls}>まどろみバーメイドのページ</Link>）。
          </p>

          <h2 id="uru-mae">4. 売る前の確認事項</h2>
          <ul>
            <li><strong>ラベルの名前を確認する</strong>: 定番品か、干支・沖縄エイジング・コラボなどの限定品かで取引額が変わります。ラベルのエディション名をそのまま伝えてください。</li>
            <li><strong>ワールドブレンデッドと区別する</strong>: 公式の一覧では「ワールドブレンデッド」は「ワールドモルト」と別の名前で掲載されています。ラベルの表記をそのまま伝えてください。</li>
            <li><strong>複数本をまとめて査定に出す</strong>: 1本あたりの落札額が数千円の銘柄は、ほかのウイスキーと合わせて査定に出す方法もあります。手順は<Link href="/articles/whisky-sell-guide/" className={linkCls}>ウイスキーの売り方ガイド</Link>をご覧ください。</li>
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
            <li>長濱浪漫ビール「<a href={off.romanbeer_amahagan} className={linkCls} rel="noopener" target="_blank">アマハガン</a>」商品ページ（定番5種の紹介・AMAHAGAN LINE UP の一覧・{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{Y["mizunara"]?.query}」。タイトルを目視で確認し、IQR外れ値除去後の中央値を算出。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/amahagan-highball-teika/" className={linkCls}>アマハガン ハイボール缶の定価</Link></li>
              <li><Link href="/articles/yazuka-whisky-teika/" className={linkCls}>YAZŪKA（ヤズーカ）の定価</Link></li>
              <li><Link href="/articles/madoromi-bartender-amahagan/" className={linkCls}>まどろみバーメイドボトルの定価と落札額</Link></li>
              <li><Link href="/articles/amahanyan-teika/" className={linkCls}>アマハニャン（ひこにゃんコラボ）の定価</Link></li>
              <li><Link href="/articles/samachagan-teika/" className={linkCls}>サマチャガン（sAMAcHAGAN）の定価</Link></li>
              <li><Link href="/articles/akashi-whisky/" className={linkCls}>シングルモルトあかしの定価と落札額</Link></li>
              <li><Link href="/articles/gaiaflow-blended-m/" className={linkCls}>ガイアフロー ブレンデッドMの定価と落札額</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取価格</Link></li>
              <li><Link href="/articles/tiger-mask-whisky/" className={linkCls}>タイガーマスク ウイスキーの定価と落札額</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/nagahama-inazuma/" className={linkCls}>長濱 INAZUMA（イナズマ）の定価と落札額</Link></li>
              <li><Link href="/articles/nagahama-fifth-batch-teika/" className={linkCls}>長濱 ザ・フィフス バッチの定価</Link></li>
              <li><Link href="/articles/hamaie-whisky-teika/" className={linkCls}>濱家 ウイスキー（ジャパニーズ コメディアン ウイスキー）の定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
