import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-09 新規「グレンファークラス 定価」受け皿（kw-expansion peaty・深夜02時の回・手書き＝週次再生成の対象外）。
// 価格は輸入元ミリオン商事の商品ページ（milliontd.co.jp/product/glenfarclas/・12/9 curl）の「参考小売価格（税別）」のみ：
//   8年 40度 6,500円／12年 43度 9,000円／15年 46度 16,000円／17年 43度 22,000円／25年 43度 50,000円／105 60度 13,000円／
//   30年 レッド・ドア 150,000円／35年 210,000円／40年 260,000円。いずれも700ml。改定日・税込額は商品ページに記載なし＝書かない（税込は当サイト計算と明記）。
//   既存 glenfarclas-nv-kaitori（年代表記なしの買取）・glenfarclas-25/105-kaitori（買取）・glenfarclas-decades（日本限定品の定価）とは意図が違う＝定番の参考小売価格の一覧。
// ⚠️ 落札額は data.json（ヤフオク落札の実測値・タイトル目視）のみ。17年は n<20 のため範囲のみ。25年はこのページでは集計していない（既存 25年ページへ）。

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
const fetchedAt = Y["12"]?.fetched_at ?? "2026-12-09";
const withTax = (v: number) => Math.round(v * 1.1);

type Line = { key: string | null; name: string; abv: string; ex: number; url: string };
const CORE: Line[] = [
  { key: "8", name: "グレンファークラス 8年", abv: "40度", ex: 6500, url: off.million_glc8 },
  { key: "12", name: "グレンファークラス 12年", abv: "43度", ex: 9000, url: off.million_glc12 },
  { key: "105", name: "グレンファークラス 105", abv: "60度", ex: 13000, url: off.million_glc105 },
  { key: "15", name: "グレンファークラス 15年", abv: "46度", ex: 16000, url: off.million_glc15 },
  { key: "17", name: "グレンファークラス 17年", abv: "43度", ex: 22000, url: off.million_glc17 },
  { key: null, name: "グレンファークラス 25年", abv: "43度", ex: 50000, url: off.million_glc25 },
];
const RED: Line[] = [
  { key: null, name: "30年 レッド・ドア", abv: "43度", ex: 150000, url: off.million_glc30 },
  { key: null, name: "35年 レッド・ドア", abv: "43度", ex: 210000, url: off.million_glc35 },
  { key: null, name: "40年 レッド・ドア", abv: "43度", ex: 260000, url: off.million_glc40 },
];

const y12 = Y["12"];
const med12 = ok(y12) ? yenFmt(y12.median as number) : null;

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "グレンファークラスの定価｜8年・12年・15年・17年・25年・105の参考小売価格とヤフオク落札中央値",
  description: `グレンファークラスの定番ボトルの定価（輸入元ミリオン商事の参考小売価格・税別）を一覧にしました。12年は700ml 9,000円（税別）、105は13,000円（税別）です。年数ごとのヤフオク落札中央値（12年 ${med12 ?? "集計中"}）も並べています。`,
  alternates: { canonical: "/articles/glenfarclas-teika/" },
};

const faqs = [
  {
    q: "グレンファークラス 12年の定価はいくらですか？",
    a: "輸入元ミリオン商事の商品ページでは、グレンファークラス 12年（700ml・43度）の参考小売価格は9,000円（税別）です。税込に直すと9,900円です（当サイト計算）。",
  },
  {
    q: "グレンファークラス 105の定価はいくらですか？",
    a: "同じく商品ページでは、グレンファークラス 105（700ml・60度）の参考小売価格は13,000円（税別）です。",
  },
  {
    q: "このページの定価はどこの情報ですか？",
    a: "当サイトが参照したのは、輸入元ミリオン商事株式会社の商品ページです。同社のブランド紹介にグレンファークラス蒸留所が掲載されており、8年〜25年・105・レッド・ドアシリーズの参考小売価格が個別に記載されています。",
  },
  {
    q: "ヤフオクでは定価より高く売れますか？",
    a: `当サイトが ${fetchedAt} に集計した700ml単品の落札中央値は、8年・12年・15年・105のいずれも参考小売価格（税別）を下回りました。定番品は流通量が多く、定価を超える取引は多くありません。`,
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
  { id: "teika", label: "1. 定番ボトルの定価一覧" },
  { id: "red-door", label: "2. 長期熟成のレッド・ドアシリーズ" },
  { id: "souba", label: "3. ヤフオクの落札額と定価の差" },
  { id: "erabi", label: "4. 年数による価格の差" },
  { id: "faq", label: "5. よくある質問" },
  { id: "sources", label: "6. 出典・集計方法" },
];

export default function GlenfarclasTeikaPage() {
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
            <li><span className="text-foreground">グレンファークラスの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">グレンファークラスの定価｜年数別の参考小売価格とヤフオクの落札中央値</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価と落札の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>輸入元ミリオン商事の参考小売価格（税別・700ml）は、<strong>8年 6,500円・12年 9,000円・15年 16,000円・17年 22,000円・25年 50,000円・105 13,000円</strong>です。</li>
              {med12 && y12 && <li>12年のヤフオク落札中央値は<strong>{med12}</strong>（n={y12.filtered_n}件）で、参考小売価格（税別）を下回っていました。</li>}
              <li>商品ページに価格の改定日は記載されていません。{fetchedAt}時点の記載です。</li>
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

          <h2 id="teika">1. 定番ボトルの定価一覧</h2>
          <p>
            グレンファークラスは、スコットランド・スペイサイドの蒸留所が造るシングルモルトです。
            日本では輸入元のミリオン商事が商品ごとのページを公開しており、そこに記載された参考小売価格（税別）を年数順に並べました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>度数</th><th>参考小売価格（税別）</th><th>税込（当サイト計算）</th></tr>
              </thead>
              <tbody>
                {CORE.map((l) => (
                  <tr key={l.name}>
                    <td><a href={l.url} className={linkCls} rel="noopener" target="_blank">{l.name}</a></td>
                    <td>{l.abv}</td>
                    <td>{yenFmt(l.ex)}</td>
                    <td>{yenFmt(withTax(l.ex))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※いずれも700ml。ミリオン商事の各商品ページより（{off.checked_at}確認）。税込は税別価格に消費税10%を加えた当サイトの計算です。
            200mlボトル・カスクストレングスの限定品・日本限定の<Link href="/articles/glenfarclas-decades/" className={linkCls}>ディケイズ</Link>はこの表に含めていません。
          </p>

          <h2 id="red-door">2. 長期熟成のレッド・ドアシリーズ</h2>
          <p>
            ミリオン商事の商品一覧では、30年・35年・40年が「レッドドアシリーズ（限定品）」として分けて掲載されています。いずれも700ml・43度です。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>参考小売価格（税別）</th></tr>
              </thead>
              <tbody>
                {RED.map((l) => (
                  <tr key={l.name}>
                    <td><a href={l.url} className={linkCls} rel="noopener" target="_blank">{l.name}</a></td>
                    <td>{yenFmt(l.ex)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">※ミリオン商事の各商品ページより（{off.checked_at}確認）。レッド・ドアシリーズの落札額は件数が少ないため集計していません。</p>

          <h2 id="souba">3. ヤフオクの落札額と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「グレンファークラス 8年」「12年」「15年」「17年」「105」で検索し、重複を除いた{Y["12"]?.raw_n}件のタイトルを、銘柄名・容量・除外する語の条件で絞り込みました。
            現行の700ml単品だけを数え、カスクストレングス・ファミリーカスク・酒販店向けのプライベートボトル・旧ラベル・ミニボトル・複数本のセットは除いています（105は1000mlも含めました）。外れ値はIQR（四分位範囲の1.5倍）で除きました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>参考小売価格（税別）</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {CORE.filter((l) => l.key).map((l) => {
                  const a = Y[l.key as string] as Agg | undefined;
                  return (
                    <tr key={l.name}>
                      <td><strong>{l.name}</strong></td>
                      <td>{yenFmt(l.ex)}</td>
                      <td>{a && ok(a) ? yenFmt(a.median as number) : "データ不足（n<20）"}</td>
                      <td>n={a?.filtered_n ?? 0}件</td>
                      <td>{range(a)}</td>
                      <td>{fmtDate(a?.end_date_from ?? null)}〜{fmtDate(a?.end_date_to ?? null)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。25年の落札額は<Link href="/articles/glenfarclas-25-kaitori/" className={linkCls}>グレンファークラス 25年の買取価格</Link>のページに掲載しています。
          </p>
          <p>
            集計した4本（8年・12年・15年・105）はいずれも、落札中央値が税別の参考小売価格を下回りました。
            12年の中央値は参考小売価格の約{y12 && ok(y12) ? Math.round(((y12.median as number) / 9000) * 100) : "—"}%、105は約{ok(Y["105"]) ? Math.round(((Y["105"].median as number) / 13000) * 100) : "—"}%です。
            17年も20件に届きませんでしたが、集計した落札はすべて参考小売価格（税別）を下回っていました。
          </p>

          <h2 id="erabi">4. 年数による価格の差</h2>
          <p>
            参考小売価格は、8年から12年で2,500円、12年から15年で7,000円、15年から17年で6,000円上がり、25年は17年の2倍を超える50,000円です。
            度数60度の105は、12年と15年の間の13,000円に設定されています。
          </p>
          <p>
            落札額で見ると、15年の中央値は12年の約{ok(Y["15"]) && y12 && ok(y12) ? ((Y["15"].median as number) / (y12.median as number)).toFixed(1) : "—"}倍でした。
            105と年代表記なしのボトルの買取相場は<Link href="/articles/glenfarclas-105-kaitori/" className={linkCls}>グレンファークラス 105の買取価格</Link>・<Link href="/articles/glenfarclas-nv-kaitori/" className={linkCls}>グレンファークラスの買取価格（年代表記なし）</Link>をご覧ください。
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
            <li>ミリオン商事株式会社「グレンファークラス蒸留所」商品ページ（8年・12年・15年・17年・25年・105・30年/35年/40年 レッド・ドア／{off.checked_at}確認）。各ボトルのリンクは上の表をご覧ください。</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。検索語「{Y["12"]?.query}」。絞り込みの条件は、出品タイトルを目視で確認して設定しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/glenfarclas-decades/" className={linkCls}>グレンファークラス ディケイズの定価と落札額</Link></li>
              <li><Link href="/articles/glenfarclas-25-kaitori/" className={linkCls}>グレンファークラス 25年の買取価格</Link></li>
              <li><Link href="/articles/kilkerran-teika/" className={linkCls}>キルケランの定価と落札相場</Link></li>
              <li><Link href="/articles/whisky-kaitori-souba/" className={linkCls}>ウイスキーの買取相場一覧</Link></li>
              <li><Link href="/articles/tomatin-12-teika/" className={linkCls}>トマーティン 12年の定価と落札額</Link></li>
              <li><Link href="/articles/ancnoc-12-teika/" className={linkCls}>アンノック 12年の定価と落札額</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
