import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-13 新規「津貫 ウイスキー」定価の受け皿（kw-expansion jpwhisky・深夜02時の回・手書き＝週次再生成の対象外）。
// shindo-whisky-teika・yuza-whisky-teika と同じブランド別定価一覧の型。
// 価格は本坊酒造の公式商品ページの「希望小売価格(税込)」のみ（2026-12-13 確認・いずれも 700ml）:
//   2026 エディション 49% 9,020円（現行）／Minami-satsuma Art Collection #04 49% 12,100円（蒸溜所限定）
//   2025 エディション 49% 9,020円／2024 エディション 50% 48,200本 9,020円／2023 エディション 50% 47,000本 8,800円／2022 エディション 50% 35,800本 8,580円
//   THE FIRST 59% 9,984本 11,000円／PEATED 50% 14,830本 9,680円／シングルカスク津貫 AGED 6 YEARS Cask No.T121 53% 215本 15,400円（以上 生産終了）
//   発売日は商品ページに年（「2026年発売」等）しか無いものが多い＝日付は書かない。
//   以前の queue「津貫 定価」skip（PR TIMES に価格なし）は、本坊の商品ページで価格が取れたので本ページで受ける。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。セット・他蒸溜所との共同品・アートコレクション #01〜#03・周年記念・ウイスキートーク等は除外。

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
const fetchedAt = Y["e2024"]?.fetched_at ?? "2026-12-13";

const LINEUP: { key: string | null; name: string; abv: string; n: string; price: number; status: string; src: string }[] = [
  { key: "e2026", name: "シングルモルト津貫 2026 エディション", abv: "49%", n: "—", price: 9020, status: "販売中", src: "p2026" },
  { key: "art04", name: "シングルモルト津貫 Minami-satsuma Art Collection #04", abv: "49%", n: "—", price: 12100, status: "蒸溜所限定", src: "part04" },
  { key: "e2025", name: "シングルモルト津貫 2025 エディション", abv: "49%", n: "—", price: 9020, status: "生産終了", src: "p2025" },
  { key: "e2024", name: "シングルモルト津貫 2024 エディション", abv: "50%", n: "48,200本", price: 9020, status: "生産終了", src: "p2024" },
  { key: "e2023", name: "シングルモルト津貫 2023 エディション", abv: "50%", n: "47,000本", price: 8800, status: "生産終了", src: "p2023" },
  { key: "e2022", name: "シングルモルト津貫 2022 エディション", abv: "50%", n: "35,800本", price: 8580, status: "生産終了", src: "p2022" },
  { key: "first", name: "シングルモルト津貫 THE FIRST", abv: "59%", n: "9,984本", price: 11000, status: "生産終了", src: "pfirst" },
  { key: "peated", name: "シングルモルト津貫 PEATED", abv: "50%", n: "14,830本", price: 9680, status: "生産終了", src: "ppeated" },
  { key: null, name: "シングルカスク津貫 AGED 6 YEARS Cask No.T121", abv: "53%", n: "215本", price: 15400, status: "生産終了", src: "pt121" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "津貫 ウイスキーの定価｜シングルモルト津貫 2026 エディション 9,020円ほか9本の希望小売価格とヤフオクの落札",
  description: "本坊酒造 マルス津貫蒸溜所（鹿児島県）のウイスキー「シングルモルト津貫」の希望小売価格を、公式の商品ページでまとめました。2024〜2026 エディションは9,020円、THE FIRSTは11,000円（いずれも税込・700ml）。エディション別のヤフオク落札中央値も掲載しています。",
  alternates: { canonical: "/articles/tsunuki-whisky-teika/" },
};

const faqs = [
  {
    q: "津貫 ウイスキーの定価はいくらですか？",
    a: "本坊酒造の商品ページの希望小売価格（税込・700ml）は、現行の2026 エディションが9,020円、蒸溜所限定のMinami-satsuma Art Collection #04が12,100円です。生産終了品では、2022 エディションが8,580円、2023 エディションが8,800円、2024・2025 エディションが9,020円、THE FIRSTが11,000円、PEATEDが9,680円でした。",
  },
  {
    q: "どこで造られていますか？",
    a: "鹿児島県の薩摩半島南西にある、本坊酒造のマルス津貫蒸溜所です。津貫は本坊酒造の創業の地で、蒸溜所は鹿児島で32年ぶりに稼働したウイスキー蒸溜所と紹介されています。",
  },
  {
    q: "毎年のエディションは何が違いますか？",
    a: "いずれもマルス津貫蒸溜所で熟成したモルト原酒をヴァッティングしたシングルモルトです。商品ページの樽の表記は、2022・2023 エディションが「バーボン主体」、2024〜2026 エディションが「バーボンバレル・シェリーカスク 主体」です。度数は2022〜2024が50%、2025・2026が49%です。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、2022〜2025 エディションの落札中央値はいずれも5,900〜6,400円台で、希望小売価格を下回っていました。2026 エディション・THE FIRST・PEATED は20件に届かないため範囲だけを掲載しています。`,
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
  { id: "teika", label: "1. 津貫 ウイスキーの希望小売価格一覧" },
  { id: "line", label: "2. マルス津貫蒸溜所と各商品の特徴" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function TsunukiWhiskyTeikaPage() {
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
            <li><span className="text-foreground">津貫 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">津貫 ウイスキーの定価｜シングルモルト津貫 9本の希望小売価格とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li>現行の<strong>シングルモルト津貫 2026 エディションは9,020円</strong>（税込・700ml）です。</li>
              <li>蒸溜所限定の<strong>Minami-satsuma Art Collection #04は12,100円</strong>（税込）です。</li>
              <li>生産終了品は、2022 エディション8,580円・2023 エディション8,800円・2024／2025 エディション9,020円・THE FIRST 11,000円・PEATED 9,680円でした。</li>
              <li>価格はいずれも本坊酒造の公式商品ページの「希望小売価格（税込）」です（{off.checked_at}確認）。</li>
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

          <h2 id="teika">1. 津貫 ウイスキーの希望小売価格一覧</h2>
          <p>
            「津貫」は、本坊酒造が鹿児島県のマルス津貫蒸溜所で造るシングルモルトのブランドです。
            本坊酒造の公式サイトの「津貫」の製品紹介に載っている9本の価格を、新しい順に並べました。容量はいずれも700mlです。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>度数</th><th>生産数</th><th>希望小売価格（税込）</th><th>状況</th></tr>
              </thead>
              <tbody>
                {LINEUP.map((r) => (
                  <tr key={r.name}>
                    <td><a href={(off as Record<string, string>)[r.src]} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{r.abv}</td>
                    <td>{r.n}</td>
                    <td>{yenFmt(r.price)}</td>
                    <td>{r.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※本坊酒造の各商品ページの「希望小売価格(税込)」「度数」「生産数」より（{off.checked_at}確認）。生産数の記載がない商品は「—」にしています。「状況」は商品ページの「生産終了」「蒸溜所限定」の表示です。
          </p>
          <p>
            毎年出ている「エディション」は、2022年の8,580円から2023年に8,800円、2024年以降は9,020円になっています。
            このほか、津貫の原酒を使った他蒸溜所との共同商品（厚岸蒸溜所との<Link href="/articles/malt-duo-tsunuki-akkeshi/" className={linkCls}>モルトデュオ 津貫×厚岸</Link>など）や、イベント・周年記念の限定ボトルもありますが、本坊酒造の「津貫」の製品紹介に価格が載っていないものはこの表に入れていません。
          </p>

          <h2 id="line">2. マルス津貫蒸溜所と各商品の特徴</h2>
          <p>
            本坊酒造の紹介によると、マルス津貫蒸溜所は薩摩半島南西の山あいにあり、東を蔵多山、西を長屋山に囲まれ、盆地特有の寒暖差のある気候と蔵多山山系の湧水に恵まれているとされています。
            津貫は本坊酒造の創業の地で、鹿児島では32年ぶりに稼働したウイスキー蒸溜所とされています。
          </p>
          <p>
            「THE FIRST」は、津貫の名前を冠した最初のシングルモルトで、度数は59%、生産数は9,984本でした。
            「PEATED」は、初年度に蒸溜してバーボンバレルで熟成したピーテッド原酒を主体にヴァッティングしたものです。
            毎年のエディションは、商品ページの樽の表記が2022・2023年は「バーボン主体」、2024〜2026年は「バーボンバレル・シェリーカスク 主体」で、2025年から度数が49%になりました。
          </p>
          <p>
            受賞歴では、2024 エディションがワールド・ウイスキー・アワード（WWA）2025でベストジャパニーズ シングルモルト、Minami-satsuma Art Collection #04がWWA 2026のシングルモルト部門（スモールバッチ）でベストジャパニーズ シングルモルトに選ばれたと本坊酒造が掲載しています。
            同じ本坊酒造の長野県の蒸溜所の商品は<Link href="/articles/mars-komagatake-kaitori/" className={linkCls}>マルス駒ヶ岳の買取価格</Link>や<Link href="/articles/mars-the-ya-teika/" className={linkCls}>マルス The Y.A.の定価</Link>で扱っています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「シングルモルト津貫」「津貫 ウイスキー」「津貫 エディション」「津貫 THE FIRST」「津貫 PEATED」で検索し、重複を除いた{Y["e2024"]?.raw_n}件のタイトルを1件ずつ確認しました。
            2本以上のセット、他の蒸溜所との共同商品、アートコレクションの別の号、周年記念・イベント限定のボトル、オリ・箱汚れの記載があるものは除いています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>希望小売価格（税込）</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {LINEUP.filter((r) => r.key).map((r) => {
                  const a = Y[r.key as string];
                  if (!a) return null;
                  return (
                    <tr key={r.key}>
                      <td><strong>{r.name.replace("シングルモルト津貫 ", "")}</strong></td>
                      <td>{yenFmt(r.price)}</td>
                      <td>{ok(a) ? yenFmt(a.median as number) : "データ不足（n<20）"}</td>
                      <td>n={a.filtered_n}件</td>
                      <td>{range(a)}</td>
                      <td>{fmtDate(a.end_date_from)}〜{fmtDate(a.end_date_to)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満の区分は中央値を出していません。
          </p>
          <p>
            件数が20件を超えた2022〜2025 エディションは、落札中央値がいずれも5,900〜6,400円台で、希望小売価格（8,580〜9,020円）の7割前後でした。
            生産数が数万本と多く、出品も多いため、定価を上回る取引は少なくなっています。
            一方、生産数が1万本前後のTHE FIRSTとPEATEDは、20件未満ながら希望小売価格を上回る落札も見られました。
            売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
            ジャパニーズウイスキー全般の売り方は<Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link>にまとめています。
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
            <li>本坊酒造「<a href={off.brand} className={linkCls} rel="noopener" target="_blank">津貫 | ウイスキー | 本坊酒造 公式サイト</a>」（{off.checked_at}確認）</li>
            <li>本坊酒造 各商品ページ（2022〜2026 エディション・THE FIRST・PEATED・Minami-satsuma Art Collection #04・シングルカスク津貫 Cask No.T121。リンクは1章の表）（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/malt-duo-tsunuki-akkeshi/" className={linkCls}>マルス モルトデュオ 津貫×厚岸の定価</Link></li>
              <li><Link href="/articles/mars-the-ya-teika/" className={linkCls}>マルス The Y.A.の定価</Link></li>
              <li><Link href="/articles/ontake-whisky-teika/" className={linkCls}>御岳 ウイスキー（西酒造 御岳蒸留所）の定価</Link></li>
              <li><Link href="/articles/mars-komagatake-kaitori/" className={linkCls}>マルス駒ヶ岳の買取価格</Link></li>
              <li><Link href="/articles/shindo-whisky-teika/" className={linkCls}>SHINDO ウイスキーの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
              <li><Link href="/articles/komagatake-peated-sherry-teika/" className={linkCls}>駒ヶ岳 ピーテッド（Peated × Sherry）の定価</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
