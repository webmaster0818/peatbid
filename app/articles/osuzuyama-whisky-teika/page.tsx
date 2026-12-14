import type { Metadata } from "next";
import Link from "next/link";
import data from "./data.json";

// 2026-12-14 新規「尾鈴山 ウイスキー」定価の受け皿（kw-expansion jpwhisky・深夜04時の回・手書き＝週次再生成の対象外）。
// ontake-whisky-teika・kirishima-whisky-teika と同じブランド別定価一覧の型。
// 価格は尾鈴山蒸留所（黒木本店）の公式オンラインショップ osuzuyama-ec.jp の商品ページのみ（2026-12-14 確認・700ml・税込／税抜併記）:
//   detail/148 Chestnut Barrel 46% 13,530円（税抜12,300）抽選 3/22(日)＝2026／detail/81 Chestnut Barrel 59% 15,994円（税抜14,540）2023/4/9
//   detail/131 American Oak Barrel 46% 13,530円 抽選 4/11(金)＝2025／detail/110 Sakura Barrel 46% 13,530円 抽選 2024/3/15
//   detail/89 Cedar Barrel 46% 13,530円 抽選 2023/10/10／detail/142 26 Twenty-Six 2025 edition 43% 16,500円（税抜15,000）
//   200ml・NEW BORN（2021/8/14 700ml 11,550円）・NEW MAKE は本文で触れるだけ（表は 700ml の熟成品のみ）。
// ⚠️ 落札額はこのディレクトリの data.json（ヤフオク落札の実測値・タイトル目視）のみ。ウイスキーフェスティバル限定・百人一首シリーズ・200ml・セットは除外。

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
const off = data.official as Record<string, string>;
const yenFmt = (v: number) => `${v.toLocaleString("ja-JP")}円`;
const fmtDate = (d: string | null) => (d ? d.replace(/-/g, "/") : "—");
const ok = (a: Agg | undefined): boolean => !!a && !a.insufficient && typeof a.median === "number" && a.filtered_n >= 20;
const range = (a: Agg | undefined) =>
  a && a.min && a.max ? (a.min === a.max ? yenFmt(a.min) : `${yenFmt(a.min)}〜${yenFmt(a.max)}`) : "—";
const fetchedAt = Y["cb46"]?.fetched_at ?? "2026-12-14";
const rawN = Y["cb46"]?.raw_n ?? 0;

const LINEUP: { key: string | null; name: string; spec: string; n: string; price: string; rel: string; src: string }[] = [
  { key: "cb46", name: "OSUZU MALT Chestnut Barrel", spec: "700ml・46%", n: "—", price: "13,530円（税抜12,300円）", rel: "2026年3月（抽選）", src: "ec_cb46" },
  { key: "aob", name: "OSUZU MALT American Oak Barrel", spec: "700ml・46%", n: "—", price: "13,530円（税抜12,300円）", rel: "2025年4月（抽選）", src: "ec_aob" },
  { key: "tw", name: "26 Twenty-Six 2025 edition", spec: "700ml・43%", n: "—", price: "16,500円（税抜15,000円）", rel: "2025年", src: "ec_tw" },
  { key: "sak", name: "OSUZU MALT Sakura Barrel", spec: "700ml・46%", n: "—", price: "13,530円（税抜12,300円）", rel: "2024年3月（抽選）", src: "ec_sak" },
  { key: "ced", name: "OSUZU MALT Cedar Barrel", spec: "700ml・46%", n: "—", price: "13,530円（税抜12,300円）", rel: "2023年10月（抽選）", src: "ec_ced" },
  { key: "cb59", name: "OSUZU MALT Chestnut Barrel（カスクストレングス）", spec: "700ml・59%", n: "—", price: "15,994円（税抜14,540円）", rel: "2023年4月", src: "ec_cb59" },
];

const linkCls = "text-amber-dark underline hover:text-burgundy";

export const metadata: Metadata = {
  title: "尾鈴山 ウイスキーの定価｜OSUZU MALT（尾鈴山蒸留所）は700ml 13,530円から・ヤフオク落札額",
  description: "宮崎県の尾鈴山蒸留所（黒木本店）のシングルモルト「OSUZU MALT」の価格を、公式オンラインショップの商品ページでまとめました。チェスナット・アメリカンオーク・サクラ・シダーの各バレル（46%）は700ml 13,530円（税込）、59%のチェスナットは15,994円です。",
  alternates: { canonical: "/articles/osuzuyama-whisky-teika/" },
};

const faqs = [
  {
    q: "尾鈴山 ウイスキーの定価はいくらですか？",
    a: "尾鈴山蒸留所の公式オンラインショップでは、OSUZU MALTの46%ボトル（Chestnut・American Oak・Sakura・Cedar Barrel・700ml）がいずれも13,530円（税込・税抜12,300円）です。2023年のChestnut Barrel（59%）は15,994円、26 Twenty-Six 2025 editionは16,500円です。",
  },
  {
    q: "どこで買えますか？",
    a: "新作は尾鈴山蒸留所の公式オンラインショップで抽選販売されることが多く、申込み期間は各商品ページと同ショップのお知らせで案内されています。数量限定のため、発売後は酒販店の在庫や二次流通が中心になります。",
  },
  {
    q: "OSUZU MALTはどんなウイスキーですか？",
    a: "黒木本店のグループが栽培した大麦を手仕事でモルティングした麦芽から造るシングルモルトです。宮崎県産の栗・桜・杉とアメリカンオークを組み合わせた樽など、樽の違いでシリーズが分かれています。",
  },
  {
    q: "ヤフオクではいくらで落札されていますか？",
    a: `当サイトの集計（${fetchedAt}）では、Chestnut Barrel（46%）の落札中央値は${ok(Y["cb46"]) ? yenFmt(Y["cb46"].median as number) : "—"}（${Y["cb46"]?.filtered_n ?? 0}件）でした。そのほかのボトルは20件未満のため、範囲だけを載せています。`,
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
  { id: "teika", label: "1. 尾鈴山蒸留所のウイスキーの価格一覧" },
  { id: "line", label: "2. OSUZU MALTの造りと各ボトルの違い" },
  { id: "souba", label: "3. ヤフオクでの落札と定価の差" },
  { id: "faq", label: "4. よくある質問" },
  { id: "sources", label: "5. 出典・集計方法" },
];

export default function OsuzuyamaWhiskyTeikaPage() {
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
            <li><span className="text-foreground">尾鈴山 ウイスキーの定価</span></li>
          </ol>
        </nav>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">尾鈴山 ウイスキーの定価｜OSUZU MALTの価格一覧とヤフオクの落札額</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: {fetchedAt} / 編集: <Link href="/editorial/" className={linkCls}>PeatBid編集部</Link></p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 not-prose">
            <p className="font-bold text-ink mb-2">定価の概要</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>OSUZU MALTの46%ボトル（Chestnut・American Oak・Sakura・Cedar Barrel）は、いずれも700ml 13,530円（税込）</strong>です。</li>
              <li>2023年に出た<strong>Chestnut Barrel のカスクストレングス（59%）は15,994円</strong>、パク・ソジュン氏が参画した<strong>26 Twenty-Six 2025 editionは16,500円</strong>です。</li>
              <li>新作の多くは尾鈴山蒸留所の公式オンラインショップで抽選販売されています。2026年12月14日時点では、表の6商品とも同ショップで「ただいま品切れ中です」の表示です。</li>
              <li>当サイトの集計では、Chestnut Barrel（46%）の落札中央値は公式価格の前後です（{fetchedAt}時点）。</li>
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

          <h2 id="teika">1. 尾鈴山蒸留所のウイスキーの価格一覧</h2>
          <p>
            「尾鈴山 ウイスキー」は、焼酎「百年の孤独」で知られる黒木本店が、宮崎県の尾鈴山の山中に持つ別蔵「尾鈴山蒸留所」で造るウイスキーです。ブランド名は「OSUZU MALT（オスズモルト）」です。尾鈴山蒸留所の公式オンラインショップに価格が載っている700mlの熟成品を、新しい順に並べました。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>商品</th><th>容量・度数</th><th>本数</th><th>公式通販の価格（税込）</th><th>発売</th></tr>
              </thead>
              <tbody>
                {LINEUP.map((r) => (
                  <tr key={r.name}>
                    <td><a href={off[r.src]} className={linkCls} rel="noopener" target="_blank">{r.name}</a></td>
                    <td>{r.spec}</td>
                    <td>{r.n}</td>
                    <td>{r.price}</td>
                    <td>{r.rel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-warm-gray">
            ※価格は尾鈴山蒸留所 公式オンラインショップの各商品ページに表示されている税込価格（カッコ内は同ページの税抜価格）です。本数は公表されていないため「—」にしています。表の6商品とNEW BORNの商品ページは、いずれも「ただいま品切れ中です」の表示でした（{off.checked_at}確認）。
          </p>
          <p>
            46%の4種類は、樽の種類が違うだけで価格はそろっています。2026年3月のChestnut Barrel、2025年4月のAmerican Oak Barrel、2024年3月のSakura Barrel、2023年10月のCedar Barrelは、いずれも公式オンラインショップで抽選の申込みを受け付ける形で販売されました。
          </p>
          <p>
            このほか、200mlのボトル（46%は5,500円、2023年のChestnut Barrel 59%は6,600円）や、2021年8月に出た熟成18か月の「OSUZU MALT NEW BORN」（700ml 11,550円・59%）、ニューメイク（200ml 2,750円）もありました。表は700mlの熟成品だけにしています。
          </p>

          <h2 id="line">2. OSUZU MALTの造りと各ボトルの違い</h2>
          <p>
            公式オンラインショップの商品説明によると、OSUZU MALTは蒸留所の運営元が営む「甦る大地の会」が栽培した大麦を、手仕事でモルティングした麦芽から造られています。原料の麦づくりから自社で行っている点が、ほかのクラフト蒸留所との大きな違いです。
          </p>
          <p>
            シリーズの名前は熟成に使った樽に由来します。Chestnut Barrelは宮崎県産の栗、Sakura Barrelは宮崎県産の桜、Cedar Barrelは宮崎県産の杉と、アメリカンオークを組み合わせた樽で熟成させたものです。American Oak Barrelはアメリカンオーク樽のみで熟成させています。2023年4月のChestnut Barrelは、熟成3年を迎えた原酒を加水せずに瓶詰めしたカスクストレングス（59%）でした。
          </p>
          <p>
            26 Twenty-Sixは、手仕事で造ったモルトウイスキーと、自社製造の麹スピリッツを尾鈴山で熟成させてブレンドしたボトルで、俳優のパク・ソジュン氏がクリエイターとして参画したと説明されています。
          </p>

          <h2 id="souba">3. ヤフオクでの落札と定価の差</h2>
          <p>
            ヤフオクの落札済みオークションを「尾鈴山 ウイスキー」「OSUZU MALT」「尾鈴山 モルト」「オスズモルト」で検索し、重複を除いた{rawN}件のタイトルを1件ずつ確認しました。2本以上のセット、200ml、ウイスキーフェスティバル限定や百人一首シリーズなどの別企画、ニューボーン・ニューメイク、箱の傷や汚れを書いた出品は除き、樽の種類と度数でボトルを分けています。
          </p>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ボトル</th><th>定価</th><th>落札中央値</th><th>件数</th><th>範囲</th><th>終了日の範囲</th></tr>
              </thead>
              <tbody>
                {LINEUP.filter((r) => r.key).map((r) => {
                  const a = Y[r.key as string];
                  if (!a) return null;
                  return (
                    <tr key={r.key}>
                      <td><strong>{a.label}</strong></td>
                      <td>{r.price}</td>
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
            ※取得日 {fetchedAt}。表の金額は<strong>落札額</strong>であり、買取業者の提示額ではありません。件数が20件未満の区分は中央値を出していません。範囲は極端な値（四分位範囲の外側）を除いた値です。
          </p>
          <p>
            Chestnut Barrel（46%）は件数が20件を超え、落札中央値は公式価格13,530円（税込）の前後でした。American Oak・Sakura・Cedarの各バレルも、落札はおおむね1万2,000円台〜1万6,000円台で、公式価格から大きくは離れていません。
          </p>
          <p>
            2023年のChestnut Barrel（59%）は、1万3,000円台から2万円台まで幅があります。26 Twenty-Sixは公式価格16,500円を下回る落札が中心でした。どちらも件数が少ないため、目安として見てください。売却を考える場合は、落札額から手数料・送料を差し引いた手取りと、買取店の査定額を比べてください。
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
            <li>尾鈴山蒸留所 Online shop「<a href={off.ec_cb46} className={linkCls} rel="noopener" target="_blank">OSUZU MALT Chestnut Barrel 700ml（46%）</a>」「<a href={off.ec_aob} className={linkCls} rel="noopener" target="_blank">American Oak Barrel 700ml</a>」「<a href={off.ec_sak} className={linkCls} rel="noopener" target="_blank">Sakura Barrel 700ml</a>」「<a href={off.ec_ced} className={linkCls} rel="noopener" target="_blank">Cedar Barrel 700ml</a>」（{off.checked_at}確認）</li>
            <li>尾鈴山蒸留所 Online shop「<a href={off.ec_cb59} className={linkCls} rel="noopener" target="_blank">OSUZU MALT Chestnut Barrel 700ml（59%・2023年）</a>」「<a href={off.ec_tw} className={linkCls} rel="noopener" target="_blank">26 Twenty-Six 700ml【2025 edition】</a>」「<a href={off.ec_nb} className={linkCls} rel="noopener" target="_blank">OSUZU MALT NEW BORN 700ml</a>」（{off.checked_at}確認）</li>
            <li>ヤフオク 落札済みオークション検索（取得日 {fetchedAt}）。タイトルを目視で確認しています。n&lt;20の区分は中央値を出しません。詳しくは<Link href="/methodology/" className={linkCls}>集計方法</Link>をご覧ください。</li>
          </ul>

          <div className="bg-cream/40 border border-amber/30 rounded-2xl p-6 my-10 not-prose">
            <h2 className="font-display text-xl font-semibold mb-4 text-ink !border-none !pb-0 !mt-0">関連ページ</h2>
            <ul className="list-disc list-inside text-sm space-y-1 text-warm-gray">
              <li><Link href="/articles/kirishima-whisky-teika/" className={linkCls}>霧島 ウイスキー（霧島横川蒸留所）の定価</Link></li>
              <li><Link href="/articles/ontake-whisky-teika/" className={linkCls}>御岳 ウイスキーの定価</Link></li>
              <li><Link href="/articles/kuju-whisky-teika/" className={linkCls}>久住 ウイスキーの定価</Link></li>
              <li><Link href="/articles/japanese-whisky-kaitori/" className={linkCls}>ジャパニーズウイスキーの買取</Link></li>
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}
