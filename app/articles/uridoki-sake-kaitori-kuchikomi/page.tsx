import type { Metadata } from "next";
import Link from "next/link";
import { pageOpenGraph } from "@/lib/og";

const PUBLISHED = "2026-12-04";
const UPDATED = "2026-12-24";
const UPDATED_JA = "2026年12月24日";
const URL = "https://peatbid.com/articles/uridoki-sake-kaitori-kuchikomi/";
const TITLE = "ウリドキのお酒買取の口コミ・評判｜一括査定の仕組みと査定記録【2026年12月】";
const DESC =
  "ウリドキでお酒・ウイスキーを売る前に確認したい口コミ・評判と仕組みを、公式の利用規約・FAQで整理しました。最大10社の一括査定・無料の範囲・開栓済みは不可・5日ルール、当サイトが記事で引いた12銘柄35件の査定記録、公式の査定実績21件で見た店ごとの差、年末年始の注意点も掲載しています。";

// ウリドキ RT 12400（scripts/apply-rentracks-buysell-uridoki-20261202.py と同じコード）
const UR_HREF = "https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.5221.12400&dna=145873";
const UR_PIX = "https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.5221.12400&dna=145873";

const toc = [
  ["kotae", "結論：ウリドキはどんなサービスか"],
  ["yabai", "ウリドキはやばい？怪しい？と言われる点を公式の記載で確認"],
  ["toha", "ウリドキとは（仕組み・運営会社・お酒カテゴリ）"],
  ["nagare", "お酒を査定に出してから入金までの流れ"],
  ["nenmatsu", "年末年始にお酒を査定に出す場合の注意点"],
  ["chuui", "申し込む前に確認したい7つの点（規約・FAQ）"],
  ["hyoban", "口コミ・評判（公式に掲載されているもの）"],
  ["kiroku", "当サイトが記事で引いたウリドキの査定記録（12銘柄・35件）"],
  ["hikaku", "ヒカカク！との違い"],
  ["muki", "利用に適している方・適していない方"],
  ["faq", "よくある質問"],
  ["shutten", "出典"],
];

// 当サイトの既存記事が引いているウリドキの公開査定記録（各記事の確認日の値。査定額は見積もりで、買取の成立額ではない）
const records: { name: string; href: string; n: string; period: string; top: string; spread: string; checked: string }[] = [
  { name: "白州12年", href: "/articles/hakushu-12-kaitori/", n: "5件（各2〜4社）", period: "2026-08-24〜10-04", top: "19,500〜20,700円", spread: "20,000円と9,000円（2026-09-19・3社）", checked: "2026-11-18" },
  { name: "竹鶴21年", href: "/articles/taketsuru-21-kaitori/", n: "6件（1〜2社）", period: "2024-04-13〜2026-06-15", top: "52,000〜115,500円（多くは52,000〜58,000円）", spread: "115,500円と58,000円（2026-06-15・2社）", checked: "2026-11-19" },
  { name: "山崎18年", href: "/articles/yamazaki-18-kihaku/", n: "4件（2〜3社）", period: "2026-04-26〜07-19", top: "83,000〜181,500円", spread: "181,500円と70,000円（2026-07-17・2社）", checked: "2026-11-19" },
  { name: "余市10年", href: "/articles/yoichi-10-kaitori/", n: "6件", period: "2024-12〜2026-09", top: "17,000〜30,000円", spread: "30,000円と20,000円（2025-04-25・2社）", checked: "2026-11-20" },
  { name: "宮城峡（年数表記なし）", href: "/articles/miyagikyo-nv-kaitori/", n: "5件", period: "2024-07-17〜2026-10", top: "3,000〜5,500円", spread: "5,500円と3,500円（2026-10-06）", checked: "2026-11-21" },
  { name: "白州（年数表記なし）", href: "/articles/hakushu-nv-kaitori/", n: "1件（1社）", period: "2026-09-28", top: "9,700円", spread: "—（1社のみ）", checked: "2026-11-22" },
  { name: "山崎（年数表記なし）", href: "/articles/yamazaki-nv-hako-nashi/", n: "2件", period: "2026-10-25〜11-03", top: "10,000〜10,500円", spread: "10,000円と9,000円（2026-11-02〜03・4社）", checked: "2026-11-22" },
  { name: "響30年", href: "/articles/hibiki-30-kaitori/", n: "1件（4社）", period: "2026-03-21", top: "570,000円", spread: "570,000円と525,000円", checked: "2026-11-24" },
  { name: "余市20年", href: "/articles/yoichi-20-kaitori/", n: "1件（4社）", period: "2025-04-24", top: "386,000円", spread: "386,000円と140,000円", checked: "2026-11-24" },
  { name: "ボウモア25年", href: "/articles/bowmore-25-kaitori/", n: "1件（3社）", period: "2025-09-25", top: "42,000円", spread: "42,000円と33,000円", checked: "2026-11-24" },
  { name: "ブラックボウモア42年（木箱のみ）", href: "/articles/bowmore-blackbowmore-kaitori/", n: "1件（1人）", period: "2019-10-23", top: "20,000円", spread: "—（1人のみ）", checked: "2026-11-25" },
  { name: "イチローズモルト MWR", href: "/articles/ichirosu-mwr-kaitori/", n: "2件（1〜2社）", period: "2026-07-29〜08-20", top: "7,500円", spread: "7,500円と6,000円（2026-08-20・2社）", checked: "2026-11-26" },
];

// 公式の「買取査定実績PICK UP」（お酒・ウイスキー・マッカラン・サントリー響・サントリー山崎の5ページ、2026-12-24 確認）。
// 重複を除いた21件のうち、品名からボトルを特定しやすいもの。品名は公式の表示どおり
const pickups: { name: string; date: string; high: string; low: string; ratio: string }[] = [
  { name: "山崎18年", date: "2026-12-20", high: "90,000円", low: "80,000円", ratio: "約1.1倍" },
  { name: "ウイスキー ワイルドターキー", date: "2026-12-20", high: "33,000円", low: "28,000円", ratio: "約1.2倍" },
  { name: "サントリーウイスキーローヤル", date: "2026-12-16", high: "8,000円", low: "1,500円", ratio: "約5.3倍" },
  { name: "響21年花鳥風月 意匠ボトル 700ml", date: "2026-12-15", high: "93,000円", low: "90,000円", ratio: "約1.0倍" },
  { name: "響30年", date: "2026-12-08", high: "537,000円", low: "530,000円", ratio: "約1.0倍" },
  { name: "The McAllen 30", date: "2026-12-02", high: "400,000円", low: "300,000円", ratio: "約1.3倍" },
  { name: "響30年 700ml・43%・現行（新型）", date: "2026-11-29", high: "870,000円", low: "530,000円", ratio: "約1.6倍" },
];

const faqs = [
  {
    q: "ウリドキは無料で使えますか？",
    a: "公式のよくある質問に「入会費・年会費はもちろん、査定依頼手数料なども不要」とあり、査定の申し込みは無料です。ただし宅配の送料・キャンセル時の返送料は「買取依頼をする買取店による」とされ、利用規約第7条でも、買取店が集荷費用・返送料を利用者負担と提示している場合は利用者が負担すると定められています。",
  },
  {
    q: "買取代金が5,000円未満だと手数料を引かれますか？",
    a: "利用規約で5,000円未満のときに250円の手数料がかかると定められているのは、ウリドキボーナスの出金申請です（第10条）。ボトルの買取代金は、利用者と買取店が直接受け渡します（第6条）。買取店が振込手数料を差し引くかどうかは店によるため、取引の前にチャットで確認してください。",
  },
  {
    q: "ウリドキは年末年始も利用できますか？",
    a: "2026年12月24日に公式のトップページ・よくある質問・お問い合わせフォーム・運営会社のニュース一覧を確認した範囲では、年末年始の休業案内は見当たりませんでした。お問い合わせへの返信は通常、月〜金の10:00〜17:00で、土日祝は対応なしと案内されています。査定と買取を行うのは各買取店のため、営業日とボトルの受け取り日は、選んだ店にチャットで確認してください。",
  },
  {
    q: "ウリドキ自体がお酒を買い取るのですか？",
    a: "いいえ。利用規約では、買取契約は利用者（ウリドキ会員）と買取店の間で成立するもので、ウリドキは取引の成否や履行について責任を負わないと定められています。査定額の提示と買取は、ウリドキに登録している各買取店（査定士）が行います。",
  },
  {
    q: "開封済みのウイスキーも査定に出せますか？",
    a: "出せません。利用規約の禁止事項（第19条）に「開栓済の酒類」の買取申込みが含まれており、公式のお酒買取ページのQ&Aでも開封済みのお酒の査定依頼は禁止と案内されています。開封済みのボトルは、扱いのある買取店に直接相談する必要があります。",
  },
  {
    q: "何社から査定が届きますか？",
    a: "公式は「最大10社」と表示しています（2024年4月〜2026年3月の実績にもとづく表記で、査定がつかない場合や10社を超える場合もあると注記）。当サイトが記事で引いた査定記録35件では、1件あたり1〜4社でした。",
  },
  {
    q: "査定結果はいつ届きますか？",
    a: "公式FAQでは「通常は1〜2営業日以内、遅くとも1週間以内」とされています。価格が付かない商品は、査定依頼から1週間で自動的に受付終了になります。また、査定士が表示されてから誰も選ばずに2週間たった場合も受付終了です。",
  },
  {
    q: "査定額に納得できなければ売らなくてもいいですか？",
    a: "はい。公式FAQに「査定結果が届いても必ず売らなければならないわけではございません」とあり、買取依頼をしていなければ放置でキャンセルと同じ扱いです。ただし、宅配でボトルを送った後は、利用規約第7条により、査定結果の提示から最大5日間に意思表示がないと「承諾」として扱われます。発送後は返事を忘れないでください。",
  },
  {
    q: "申し込んだら電話がかかってきますか？",
    a: "公式FAQには、査定の前後に加盟店から商品の確認などの連絡（メッセージ・電話・メールなど）が行われる場合があると書かれています。利用規約第6条でも、買取申込み後に買取店から電話などで連絡を受ける場合があることを利用者があらかじめ承諾するとされています。",
  },
  {
    q: "査定に出したボトルの情報はサイトに公開されますか？",
    a: "公開される場合があります。公式FAQによると、査定依頼時の商品名・商品画像・商品説明は「過去の査定実績」としてウリドキ上で一部公開されることがあり、査定依頼を完了した時点で公開に同意したとみなされます。住所・氏名などの個人情報は公開されず、査定する買取店にだけ提供されます。",
  },
  {
    q: "ウリドキの運営会社はどこですか？",
    a: "ウリドキ株式会社（東京都新宿区新宿1-6-3 新宿御苑フロント9F・代表取締役 木暮康雄・2014年12月1日設立）です。公式の会社概要には、名古屋証券取引所ネクスト市場への上場（証券コード418A）、古物商許可（東京都公安委員会 第302171706809号）、洋酒卸売業免許・輸出酒類卸売業免許の記載があります。",
  },
  {
    q: "ウリドキの口コミは信用できますか？",
    a: "公式に掲載されている口コミ・評価は、ウリドキが自社サイトで公開しているものです。公式の「査定満足度97.5%」は、2025年の利用者レビューのうち査定結果に5段階で5点・4点を付けた人の割合と説明されています。店舗ごとのレビューは各店舗ページで読めます。第三者の比較記事には、別の口コミサイトからの引用（投稿日・件数の記載なし）や、お酒以外（ブランドバッグなど）の利用記録はありますが、お酒の利用者の評価を出典・件数つきで集計したものは確認できなかったため、本記事では載せていません。",
  },
  {
    q: "ウリドキはやばい・怪しいサービスですか？",
    a: "運営のウリドキ株式会社は名古屋証券取引所ネクスト市場に上場し（証券コード418A）、古物商許可・酒類販売業免許を会社概要に掲げ、プライバシーマークを取得していると公式に表示しています。「やばい」と感じやすいのは、写真の査定額が確定額ではないこと（公式FAQ：送る前に買取価格は決められない）、届く査定が1〜数社のこともあること、送料・返送料が店ごとに違うことの3点です。本記事の「やばい？怪しい？」の章で、それぞれの確認方法をまとめています。",
  },
  {
    q: "宅配で送る前に買取価格を確定してもらえますか？",
    a: "できません。公式FAQは「状態を細かく確認した上での最終査定価格の算出となるため、できません」と答えています。写真で届く査定額は見積もりで、実物の確認後に最終額が出ます。断った場合の返送料も買取店によるため、送る前に確認してください。",
  },
  {
    q: "出張買取は無料ですか？断ったら居座られませんか？",
    a: "公式FAQでは、出張料金は「買取依頼をする買取店によりますが、無料であることがほとんど」とされています。断った後に居座る・後日訪問するといった押し買いは「基本的には行っていない買取店がほとんど」で、万一あれば地域の消費者センターなどに相談するよう案内されています。近所に知られずに来てもらえるかは店のサービスによります。",
  },
];

function Cta({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="not-prose bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6 text-center" data-pr="uridoki">
      <p className="font-bold text-ink mb-2">{title}</p>
      <p className="text-sm text-warm-gray mb-4">{lead}</p>
      <p className="text-xs text-warm-gray mb-3">
        <span className="inline-block align-middle border border-warm-gray/50 rounded px-1.5 py-0.5 mr-2 text-[11px] font-bold tracking-wide">PR</span>
        ウリドキ（一括査定・最大10社・査定依頼は無料）
      </p>
      <img src={UR_PIX} width={1} height={1} alt="" style={{ border: "none" }} />
      <a
        href={UR_HREF}
        target="_blank"
        rel="nofollow noopener sponsored"
        className="amber-cta inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm"
      >
        ウリドキでお酒の一括査定を依頼する →
      </a>
    </div>
  );
}

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/articles/uridoki-sake-kaitori-kuchikomi/" },
  openGraph: pageOpenGraph({ title: TITLE, description: DESC, url: URL, type: "article" }),
};

export default function Page() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESC,
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    mainEntityOfPage: URL,
    author: { "@type": "Organization", name: "PeatBid編集部", url: "https://peatbid.com/editorial/" },
    publisher: { "@type": "Organization", name: "PeatBid" },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://peatbid.com/" },
      { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://peatbid.com/articles/" },
      { "@type": "ListItem", position: 3, name: "ウリドキのお酒買取 口コミ・評判", item: URL },
    ],
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 md:py-14">
      <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
        <ol className="flex items-center gap-1">
          <li><Link href="/" className="hover:text-amber-dark">ホーム</Link></li>
          <li className="breadcrumb-sep" />
          <li><Link href="/articles/" className="hover:text-amber-dark">記事一覧</Link></li>
          <li className="breadcrumb-sep" />
          <li><span className="text-foreground">ウリドキのお酒買取 口コミ・評判</span></li>
        </ol>
      </nav>

      <article className="prose">
        <h1 className="font-display text-3xl md:text-4xl font-semibold !mt-0 mb-2">
          ウリドキのお酒買取の口コミ・評判｜一括査定の仕組みと査定記録
        </h1>

        <div id="kotae" className="not-prose bg-gold-bg border-2 border-amber/30 rounded-xl p-5 my-6">
          <p className="font-bold text-ink mb-2">結論：ウリドキはどんなサービスか</p>
          <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
            <li><strong>どんなサービスか</strong>：ボトルの写真と説明を送ると、登録している買取店（査定士）から<strong>最大10社</strong>の査定額がマイページに届き、選んだ1社と取引する一括査定サイトです。ウリドキ自体は買い取らず、買取契約は利用者と買取店の間で結びます。</li>
            <li><strong>手数料</strong>：入会費・年会費・査定依頼手数料は<strong>無料</strong>（公式FAQ）。宅配の送料・キャンセル時の返送料は<strong>買取店ごとに異なり</strong>、利用者負担になることがあります。</li>
            <li><strong>お酒の注意点</strong>：<strong>開栓済みのお酒は査定に出せません</strong>（利用規約 第19条）。査定に出した商品名・画像・説明は、過去の査定実績としてサイト上に公開される場合があります。</li>
            <li><strong>向いている方</strong>：未開封のウイスキーを、店頭に行かずに複数の店で比べたい方。当サイトが記事で引いた35件では、余市20年で386,000円と140,000円、山崎18年で181,500円と70,000円のように、同じ依頼でも店によって大きな差が出た例があります。</li>
            <li><strong>向いていない方</strong>：開封済みのボトルを売りたい方、会員登録や店とのチャット・電話のやり取りを避けたい方、送ったボトルの査定結果に5日以内に返事をする時間が取れない方。</li>
          </ul>
        </div>

        <p className="text-warm-gray text-sm not-prose mb-6">
          最終更新: {UPDATED_JA} ／ 執筆: <Link href="/editorial/" className="text-amber-dark underline">PeatBid編集部</Link>
          （公式サイトのご利用ガイド・よくある質問・利用規約・お酒買取ページ・会社概要を{UPDATED_JA}に確認。本記事は広告（PR）リンクを含みます）
        </p>

        <Cta title="未開封のお酒の査定額を複数の店で比べる" lead="ボトルの写真と、箱・付属品・液面の状態を書いて依頼します。査定額に納得できなければ売る必要はありません。" />

        <nav className="not-prose border border-warm-border rounded-xl p-5 my-8" aria-label="目次">
          <p className="font-bold text-ink mb-3">目次</p>
          <ol className="list-decimal pl-5 space-y-1.5 text-sm text-amber-dark">
            {toc.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className="hover:underline">{label}</a></li>
            ))}
          </ol>
        </nav>

        <h2 id="yabai">ウリドキはやばい？怪しい？と言われる点を公式の記載で確認</h2>
        <p>
          「ウリドキ」で調べると「やばい」「怪しい」という言葉が一緒に出てきます。運営の実態と、利用者が戸惑いやすい点を、公式の会社概要・よくある質問・利用規約（{UPDATED_JA}確認）で分けて確認します。
        </p>
        <div className="not-prose overflow-x-auto my-4">
          <table className="w-full text-sm border border-warm-border">
            <thead className="bg-cream"><tr><th className="text-left px-3 py-2">気になる点</th><th className="text-left px-3 py-2">公式の記載・当サイトの記録</th></tr></thead>
            <tbody>
              <tr className="border-t border-warm-border"><td className="px-3 py-2 align-top">運営会社は確かか</td><td className="px-3 py-2">ウリドキ株式会社。名古屋証券取引所 ネクスト市場（証券コード 418A）、古物商許可（東京都公安委員会）、洋酒卸売業免許・輸出酒類卸売業免許を会社概要に掲載。お酒買取ページでプライバシーマークの取得とSSL暗号化を表示</td></tr>
              <tr className="border-t border-warm-border"><td className="px-3 py-2 align-top">ウリドキが買い取るのか</td><td className="px-3 py-2">買い取らない。買取契約は利用者と買取店の間で結び、代金も買取店から直接受け取る（利用規約 第6条）。取引の相手は、届いた査定から自分で選ぶ店</td></tr>
              <tr className="border-t border-warm-border"><td className="px-3 py-2 align-top">写真の査定額で売れるか</td><td className="px-3 py-2">確定ではない。公式FAQは「送る前に買取価格を決定してもらうことはできませんか？」に「状態を細かく確認した上での最終査定価格の算出となるため、できません」と回答</td></tr>
              <tr className="border-t border-warm-border"><td className="px-3 py-2 align-top">10社から届くのか</td><td className="px-3 py-2">「最大10社」は上限。公式は査定がつかない場合もあると注記。当サイトが記事で引いた35件では1件あたり1〜4社</td></tr>
              <tr className="border-t border-warm-border"><td className="px-3 py-2 align-top">お金がかかるのか</td><td className="px-3 py-2">入会費・年会費・査定依頼手数料は不要。送料・宅配中の保険・キャンセル時の返送料は「買取依頼をする買取店による」（公式FAQ）。「5,000円未満は手数料250円」は特典のウリドキボーナスを出金するときの規定で、買取代金は店から直接受け取る（利用規約 第10条・第6条）</td></tr>
              <tr className="border-t border-warm-border"><td className="px-3 py-2 align-top">電話が多いのか</td><td className="px-3 py-2">査定の前後に加盟店から電話・メッセージが来る場合がある（公式FAQ・利用規約 第6条）。1商品の査定は最大10社まで</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          まとめると、運営の素性は公式に開示されており、「やばい」と感じる原因の多くは<strong>写真の査定額と実物確認後の最終額の差</strong>、<strong>思ったより少ない査定の数</strong>、<strong>店ごとに違う送料・返送料</strong>です。高額なボトルを宅配で送る前に、返送料と保険の有無を店に確かめ、最終額の提示から5日以内に返事をする（利用規約 第7条）ことで、多くは避けられます。
        </p>

        <h2 id="toha">ウリドキとは（仕組み・運営会社・お酒カテゴリ）</h2>
        <p>
          ウリドキ（uridoki.net）は、売りたい品物の買取価格を比べられる一括査定サイトです。公式のお酒買取ページは「複数のプロの査定士による一括査定で価格がすぐに分かり」と説明しています。
          利用者が依頼すると、ウリドキに登録している買取店が査定額を出し、利用者は<strong>価格や店の評価を見て1社を選んで</strong>チャットで取引を進めます。
        </p>
        <div className="not-prose overflow-x-auto my-4">
          <table className="w-full text-sm border border-warm-border">
            <tbody>
              <tr className="border-b border-warm-border"><th className="text-left bg-cream px-3 py-2 w-36">サービス名</th><td className="px-3 py-2">ウリドキ（一括査定サイト）</td></tr>
              <tr className="border-b border-warm-border"><th className="text-left bg-cream px-3 py-2">運営会社</th><td className="px-3 py-2">ウリドキ株式会社（uridoki Inc.）東京都新宿区新宿1-6-3 新宿御苑フロント9F／代表取締役 木暮 康雄／設立 2014年12月1日</td></tr>
              <tr className="border-b border-warm-border"><th className="text-left bg-cream px-3 py-2">上場・許可</th><td className="px-3 py-2">名古屋証券取引所 ネクスト市場（証券コード 418A）／古物商許可 東京都公安委員会 第302171706809号／酒類販売業免許 洋酒卸売業免許・輸出酒類卸売業免許（四法第614号）／プライバシーマーク取得（お酒買取ページの表示）</td></tr>
              <tr className="border-b border-warm-border"><th className="text-left bg-cream px-3 py-2">料金</th><td className="px-3 py-2">入会費・年会費・査定依頼手数料は不要（公式FAQ）。送料・返送料は買取店による</td></tr>
              <tr className="border-b border-warm-border"><th className="text-left bg-cream px-3 py-2">査定社数</th><td className="px-3 py-2">最大10社（2024年4月〜2026年3月の実績にもとづく表記。査定がつかない場合や10社を超える場合もあると注記）</td></tr>
              <tr className="border-b border-warm-border"><th className="text-left bg-cream px-3 py-2">買取方法</th><td className="px-3 py-2">宅配・店頭・出張の3つから、選んだ買取店とチャットで決める。宅配は47都道府県から利用できると表示</td></tr>
              <tr className="border-b border-warm-border"><th className="text-left bg-cream px-3 py-2">申込・入金</th><td className="px-3 py-2">「かんたん60秒申込」「最短即日入金」と表示（入金までの速さは取引する店舗により異なると注記）</td></tr>
              <tr className="border-b border-warm-border"><th className="text-left bg-cream px-3 py-2">会員登録</th><td className="px-3 py-2">査定依頼には会員登録が必要（依頼時に氏名・電話番号などを入れるとそのまま登録できる）</td></tr>
              <tr className="border-b border-warm-border"><th className="text-left bg-cream px-3 py-2">お酒カテゴリ</th><td className="px-3 py-2">ブランデー・ウイスキー・ワイン・シャンパン・焼酎・日本酒・リキュール・ラム。お酒ページの「お酒のおすすめ買取店」に、おたからや・ファイブニーズ・買取大吉・LIQUORJOY・お酒買取専門店 リカー999・バイセルの6店が並んでいます</td></tr>
              <tr><th className="text-left bg-cream px-3 py-2">公式の規模表示</th><td className="px-3 py-2">「500人以上の専門査定士が登録」「月間査定実績30億円以上」（いずれも公式の表示）。30億円は2025年の<strong>査定依頼総額</strong>の月平均で、実際に買い取られた金額ではありません（公式記事の注記）</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray">※ {UPDATED_JA}に公式の会社概要・ご利用ガイド・よくある質問・お酒買取ページ・利用の流れの記事を確認した内容です。表示は変わることがあります。</p>
        <p>
          ウリドキの特徴は、<strong>査定の結果をマイページで比べ、店の評価・レビューを見て取引相手を選ぶ</strong>点です。LINEアカウントを連携すると、査定結果をLINEで受け取ることもできます（公式記事）。査定士への質問や価格交渉もウリドキ上のメッセージで行えます（公式FAQ）。
          なお、公式FAQは本人確認書類やキャッシュカード・通帳の画像をチャットで送らないよう注意を促しています（振込先口座の文字での送信は問題なしとされています）。
        </p>

        <h2 id="nagare">お酒を査定に出してから入金までの流れ</h2>
        <p>公式の記事「ウリドキで査定・買取を依頼する流れ」（2026年8月26日）の6つの手順を、ウイスキーを出す場合に当てはめると次のとおりです。</p>
        <ol>
          <li><strong>写真を撮って査定依頼</strong>：会員はマイページの「査定依頼する」から、未登録の場合はトップの診断ボタンから依頼します。画像は最大10枚まで登録でき、1枚目は商品の正面全体を撮るよう案内されています（公式FAQ）。ラベル・キャップ・液面・箱や冊子も撮っておくと、後の減額を避けやすくなります。複数本を1件にまとめることもできますが、公式FAQは「単品でのご出品のほうが査定がされやすくなります」と案内しています。</li>
          <li><strong>査定結果が届く</strong>：通常は1〜2営業日以内、遅くとも1週間以内（公式FAQ）。届いた金額を<Link href="/souba-ranking/">相場ランキング</Link>や各銘柄の買取ページと照らして、極端に低い提示を外します。</li>
          <li><strong>査定士を選んで買取依頼</strong>：「この査定士に買取をお願いする」から1社を選び、チャットで宅配・店頭・出張のどれにするかを決めます。出張料金は「買取依頼をする買取店によりますが、無料であることがほとんど」とされ、断った後の押し買いがあれば消費者センターなどに相談するよう公式FAQが案内しています。</li>
          <li><strong>ボトルを送る（宅配の場合）</strong>：公式記事は「送料は無料（着払い）の場合がほとんど」としていますが、FAQでは送料・返送料・宅配中の保険はいずれも「買取依頼をする買取店による」とされています。送る前に店に確認してください。</li>
          <li><strong>最終査定額が提示される</strong>：店が実物を確認し、メッセージで最終額を出します。公式FAQのとおり、送る前に買取価格を確定してもらうことはできません。写真に写っていない傷などがあれば減額されることがあり、大幅な減額に納得できず取引しない場合は<strong>返送料を利用者が負担するケースもある</strong>と公式記事に書かれています。</li>
          <li><strong>代金を受け取る</strong>：代金は各買取店から対面か振込で受け取ります（利用規約第6条でも代金の授受は利用者と買取店の直接に限るとされています）。</li>
        </ol>

        <h2 id="nenmatsu">年末年始にお酒を査定に出す場合の注意点</h2>
        <p>
          {UPDATED_JA}に公式のトップページ・よくある質問・お問い合わせフォーム・運営会社のニュース一覧を確認した範囲では、年末年始の休業案内は見当たりませんでした。申し込む場合は、次の3点にご注意ください。
        </p>
        <ul>
          <li><strong>店の営業日は店ごとに違う</strong>：査定・受け取り・振込を行うのは各買取店です。宅配で送る前に、年末年始の営業日と、ボトルを受け取れる日をチャットで確認してください。</li>
          <li><strong>5日間の返答期限は年末年始も同じ</strong>：利用規約第7条は、最終査定の提示から最大5日間に意思表示がなければ「承諾」として扱うと定めており、休業日や祝日を除く旨の記載はありません。帰省や旅行で返事ができない期間があるなら、年明けに送る方が安全です。</li>
          <li><strong>事務局の返信は平日のみ</strong>：お問い合わせフォームの返信対応時間は月〜金の10:00〜17:00で、土日祝は対応なし、電話での受付もありません。取引についての連絡は、買取店へのメッセージで行います。</li>
        </ul>

        <h2 id="chuui">申し込む前に確認したい7つの点（規約・FAQ）</h2>
        <h3>1. 開栓済みのお酒は出せない</h3>
        <p>
          利用規約の禁止事項（第19条）に「開栓済の酒類」の買取申込みが含まれています。お酒買取ページのQ&amp;Aも、開封済みのお酒の査定依頼は禁止と案内しています（Q&amp;Aは「利用規約第18条」と書いていますが、{UPDATED_JA}時点の利用規約では第18条は退会手続で、「開栓済の酒類」は第19条にあります）。飲みかけのボトルは対象外です。
          一方で、古い未開封のボトルは査定に出せ、液面低下・ラベルの汚れや破れ・箱潰れ・保存臭は減額の可能性があるとされています（同Q&amp;A）。
        </p>
        <h3>2. 査定に出した内容はサイトに公開されることがある</h3>
        <p>
          公式FAQによると、査定依頼時の商品名・商品画像・商品説明は「過去の査定実績として他の利用者が参考にできるよう」一部公開される場合があり、<strong>査定依頼を完了した時点で公開に同意したとみなされます</strong>。住所・氏名は公開されませんが、画像に人物や部屋の様子が写り込んでいるとそのまま公開されることがあるので、背景に注意して撮ってください。
          当サイトが下の章で引いている査定記録も、この公開ページから集めたものです。
        </p>
        <h3>3. 宅配で送った後は「5日以内に返事」</h3>
        <p>
          利用規約第7条は、買取店が商品を預かる期間を「商品到着後、査定結果を提示してから最大5日間」とし、<strong>その間に意思表示がない場合は「承諾」として扱う</strong>と定めています。買取契約が成立すると、買取価格などの内容は変更できません。最終査定額が届いたら、売るか断るかを5日以内に必ず伝えてください。
        </p>
        <h3>4. 送料・返送料・保険は店ごとに違う</h3>
        <p>
          ウリドキの利用自体は無料ですが、FAQでは送料・送付キットの届く日数・宅配中の保険・キャンセル時の返送料がいずれも「買取依頼をする買取店による」とされています。利用規約第7条でも、買取店が集荷費用・返送料を利用者負担と提示している場合は利用者が負担すると定められています。また「送る前に買取価格を決定してもらうことはできませんか？」には「状態を細かく確認した上での最終査定価格の算出となるため、できません」と答えており、<strong>写真の査定額のまま売れるとは限りません</strong>。高額なボトルほど、送る前に<strong>返送料と保険の有無</strong>を確認してください。
        </p>
        <h3>5. 店からの電話・メッセージがある</h3>
        <p>
          公式FAQは、査定の前後に複数の加盟店から商品確認などの連絡（メッセージ・電話・メールなど）が行われる場合があるとしています。利用規約第6条でも、買取申込み後に買取店から電話などで連絡を受ける場合があることを、利用者があらかじめ承諾するとされています。
          なお公式は「1つの商品につき査定が出来るのは最大10社まで」で、大量の査定や連絡が来て困ることもない、と説明しています。反対に、査定士に連絡しても3日以上返信がない場合は、ウリドキへ連絡するよう案内しています（公式FAQ）。
          また、ウリドキで知った店とサービスの外で取引することは、利用規約第19条で禁止されています。
        </p>
        <h3>6. 受付は自動で終わる</h3>
        <p>
          価格が付かない商品は査定依頼から1週間で、査定士が表示されてから誰とも取引を始めずに2週間たった場合も、自動で受付終了になります（公式FAQ）。売らない場合は放置すればキャンセルと同じ扱いで、取引は勝手に進みません。
        </p>
        <h3>7. 本人確認と年齢</h3>
        <p>
          ウリドキへの依頼時は不要ですが、買取店で売る際は運転免許証・マイナンバーカードなどの身分証が必要です。お酒買取ページには「18歳未満のお客様の場合は買取いたしません」、200万円を超える取引は顔写真付きの身分証が必要（ない場合は公共料金の明細などを追加）と書かれています。
          売却額が大きくなる場合の申告の目安は<Link href="/articles/whisky-kaitori-zeikin/">ウイスキー買取の税金</Link>をご覧ください。
        </p>
        <p className="text-sm text-warm-gray">
          ほかに、初めての買取成立で買取金額の最大10%（上限1,000円分。2商品目以降は3%・上限300円分）の「ウリドキボーナス」があり、付与から6か月で失効、5,000円未満の出金は手数料250円と定められています（公式FAQ・利用規約第8条・第10条）。もう1つ、「対象店舗に予約・成約で最大10万円プレゼント」の特典もあり、取引結果を報告した月の翌月最終日（土日祝を除く）に付与されます。翌月末が年末にあたる11月の報告分は、年内最終営業日の付与です。ただし、対象店舗と電話しただけの方、予約して売らなかった方、期間中の成約金額の合計が10万円未満の方は、抽選で当選した方のみの付与です（公式FAQ）。FAQには「期間中」とありますが、特典の開始日・終了日は書かれていません（{UPDATED_JA}確認）。利用する場合は、申し込み時の表示で条件をお確かめください。
        </p>

        <h2 id="hyoban">口コミ・評判（公式に掲載されているもの）</h2>
        <p>
          ウリドキの口コミ・評判として確認できたのは、ウリドキが自社サイトに載せている「査定満足度」「利用者の口コミ」「店舗ごとのレビュー」の3つです。いずれも運営会社が掲載しているもので、掲載の基準は公開されていません。利用者全体の評価ではなく、公開されている範囲の情報としてお読みください。
        </p>
        <div className="not-prose overflow-x-auto my-4">
          <table className="w-full text-sm border border-warm-border">
            <thead className="bg-cream"><tr><th className="text-left px-3 py-2">掲載されているもの</th><th className="text-left px-3 py-2">内容（{UPDATED_JA}確認）</th></tr></thead>
            <tbody>
              <tr className="border-t border-warm-border"><td className="px-3 py-2 align-top">査定満足度</td><td className="px-3 py-2">97.5%。2025年1月1日〜12月31日の利用者レビューのうち、査定結果に5段階で5点・4点を付けた人の割合（公式の注記）</td></tr>
              <tr className="border-t border-warm-border"><td className="px-3 py-2 align-top">お酒ページの「利用した方々の口コミ」</td><td className="px-3 py-2">4件。2026-12-15 サントリー山崎 45,000円（石川県・50代）／11-30 シャトー・ディケム1995年 450,000円（福岡県・50代）／11-19 マッカラン 15,500円（東京都・40代。初めてお酒を売ったが安心して取引できた）／11-13 響・山崎（箱あり・箱なし）各1本 29,000円（兵庫県・50代）。いずれも対応の丁寧さ・満足を述べる内容です</td></tr>
              <tr className="border-t border-warm-border"><td className="px-3 py-2 align-top">お酒関連5ページの口コミ（当サイト集計）</td><td className="px-3 py-2">お酒・ウイスキー・マッカラン・サントリー響・サントリー山崎の各ページの口コミは、重複を除くと14件（2025年8月〜2026年12月）。評価は<strong>14件すべて5点</strong>、売却額は15,500〜600,000円です。低い評価の声はこの欄では確認できません</td></tr>
              <tr className="border-t border-warm-border"><td className="px-3 py-2 align-top">店舗ごとのレビュー</td><td className="px-3 py-2">各買取店のページに「口コミ・評判」があり、例としてお酒買取専門店DEゴザルは92件。投稿の注意点として「ご自身の買取体験に基づいた投稿」「ショップに非のない悪評価は投稿しない」などが示されています</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          公式の説明では、ウリドキの評価・レビューは<strong>ウリドキそのものより、取引相手の店（査定士）を選ぶための情報</strong>として置かれています。査定結果が届いたら、金額だけでなく店のレビューを見て、送料・返送料の扱いと合わせて選ぶのが公式の想定する使い方です。
          検索上位の第三者の記事には、別の口コミサイトからの引用（投稿日・件数の記載なし）やお酒以外の品物の利用記録はありましたが、お酒の利用者の評価を出典・件数つきで集計したものは確認できなかったため、本記事には載せていません。
        </p>
        <h3>参考：第三者の利用記録（お酒以外・1件）</h3>
        <p>
          お酒ではありませんが、買取比較サイト「kaitorireview.jp」に、ルイ・ヴィトンのバッグをウリドキで査定に出した1人の記録があります（同サイトの表示日は2026年12月23日。利用した時期の記載はなく、広告を含む記事です）。要点は次のとおりです。
        </p>
        <ul>
          <li>写真の査定が25,000〜50,000円だった店に送ったところ、実物の査定は20,000円。他社と比べていると伝えて、30,000円に上がった</li>
          <li>電話やLINEの連絡が続いたのは、当日から翌日までの2日間</li>
          <li>売らずに返してもらい、返送料1,830円は自己負担</li>
        </ul>
        <p>
          1人・1回の例のため、お酒でも同じ結果になるとは限りません。ただし、写真の査定額が下がることがある点と、返送料が利用者負担になることがある点は、前述の公式記事・公式FAQの説明と一致しています。
        </p>
        <p className="text-xs text-warm-gray">※ この章の数字・口コミの要約は公式サイトの表示を転記・要約したものです。口コミ本文の長い引用はしていません。</p>

        <h2 id="kiroku">当サイトが記事で引いたウリドキの査定記録（12銘柄・35件）</h2>
        <p>
          当サイトはウイスキーの銘柄別の買取ページで、「同じボトルでも店によって査定額がどれだけ違うか」を示すために、ウリドキで公開されている査定記録を引いてきました。12記事で引いた35件を1つの表にまとめます。金額は<strong>写真と説明にもとづく見積もり</strong>で、買取の成立額ではありません。
        </p>
        <div className="not-prose overflow-x-auto my-4">
          <table className="w-full text-sm border border-warm-border">
            <thead className="bg-cream">
              <tr>
                <th className="text-left px-3 py-2">銘柄（記事）</th>
                <th className="text-left px-3 py-2">件数</th>
                <th className="text-left px-3 py-2">査定の時期</th>
                <th className="text-left px-3 py-2">各依頼の最高額</th>
                <th className="text-left px-3 py-2">同じ依頼の中での差（例）</th>
                <th className="text-left px-3 py-2">確認日</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r.name} className="border-t border-warm-border">
                  <td className="px-3 py-2 align-top"><Link href={r.href} className="text-amber-dark underline">{r.name}</Link></td>
                  <td className="px-3 py-2 align-top whitespace-nowrap">{r.n}</td>
                  <td className="px-3 py-2 align-top">{r.period}</td>
                  <td className="px-3 py-2 align-top">{r.top}</td>
                  <td className="px-3 py-2 align-top">{r.spread}</td>
                  <td className="px-3 py-2 align-top whitespace-nowrap">{r.checked}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray">※ 各記事でウリドキの公開ページを確認した日の値です（各記事に個別の出典リンクがあります）。宮城峡は品名「宮城峡NV」1件と「宮城峡」のみの4件の合計、山崎（年数表記なし）は「山崎ノンエイジ」「サントリー山崎ノンエイジ」の2件です。180ml・限定品など本体と条件の違う記録は各記事で除いています。</p>
        <p>読み取れることは3つです。</p>
        <ul>
          <li><strong>高額・希少なボトルでは、店による差が大きく開くことがある</strong>：余市20年（386,000円と140,000円）、山崎18年（181,500円と70,000円）、竹鶴21年（115,500円と58,000円）では、同じ依頼の中で高い方が低い方の約2〜2.8倍でした。1社だけで決めると、この差をそのまま失うことがあります。</li>
          <li><strong>流通量の多い年数表記なしの銘柄は差が小さい</strong>：山崎（年数表記なし）は4社で10,000〜9,000円、宮城峡も差は2,000円でした。数千円〜1万円台のボトル1本なら、店舗の掲示価格を見て近くの店に持ち込む方が手間は少なく済みます。</li>
          <li><strong>返ってくる査定は1〜4社</strong>：公式の表示は「最大10社」ですが、当サイトが引いた35件では1件あたり1〜4社でした（記事で社数を書いた範囲）。1社だけの記録も複数あります。</li>
        </ul>
        <h3>公式の「査定実績PICK UP」21件で見る店ごとの差</h3>
        <p>
          ウリドキのお酒関連ページには、1つの依頼に付いた査定の最高額と最低額が「買取査定実績PICK UP」として載っています。お酒・ウイスキー・マッカラン・サントリー響・サントリー山崎の5ページを{UPDATED_JA}に確認し、重複を除いた21件（査定完了日 2026年10月4日〜12月21日）で、最高額が最低額の何倍かを当サイトが計算しました。
        </p>
        <ul>
          <li>中央値は<strong>約1.2倍</strong>。21件のうち12件は1.2倍未満でした</li>
          <li>1.3倍以上の差が付いたのは9件、2倍以上は3件（最大は約5.3倍）</li>
        </ul>
        <div className="not-prose overflow-x-auto my-4">
          <table className="w-full text-sm border border-warm-border">
            <thead className="bg-cream">
              <tr>
                <th className="text-left px-3 py-2">品名（公式の表示）</th>
                <th className="text-left px-3 py-2">査定完了日</th>
                <th className="text-left px-3 py-2">最高額</th>
                <th className="text-left px-3 py-2">最低額</th>
                <th className="text-left px-3 py-2">差</th>
              </tr>
            </thead>
            <tbody>
              {pickups.map((r) => (
                <tr key={r.name} className="border-t border-warm-border">
                  <td className="px-3 py-2 align-top">{r.name}</td>
                  <td className="px-3 py-2 align-top whitespace-nowrap">{r.date}</td>
                  <td className="px-3 py-2 align-top whitespace-nowrap">{r.high}</td>
                  <td className="px-3 py-2 align-top whitespace-nowrap">{r.low}</td>
                  <td className="px-3 py-2 align-top whitespace-nowrap">{r.ratio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-warm-gray">※ 21件のうち、品名からボトルを特定しやすい7件を掲載しています。いずれも査定額で、買取の成立額ではありません。公式が選んで載せている実績のため、全体の傾向とは異なる場合があります。上の35件の表とは別の集計です。</p>
        <p>
          響30年は12月8日の依頼では最高額と最低額の差が7,000円、11月29日の依頼では340,000円でした。<strong>同じ銘柄でも、差の大きさは依頼ごとに変わります</strong>。高額なボトルでも差が付かないことはあり、反対にローヤルのような手頃な銘柄で大きく開くこともあります。
        </p>
        <p>
          極端に高い査定は、写真と説明にもとづく見積もりです。実物の確認後に変わることがあり、その場合は前述の返送料の扱いが効いてきます。銘柄ごとの店舗の掲示価格・ヤフオクの落札相場は、表の各記事と<Link href="/souba-ranking/">相場ランキング</Link>で確認できます。
        </p>

        <h2 id="hikaku">ヒカカク！との違い</h2>
        <p>
          お酒の一括査定でよく比べられるヒカカク！について、当サイトの<Link href="/articles/hikakaku-sake-kaitori-kuchikomi/">ヒカカクの酒買取 口コミ・評判</Link>（2026年12月20日確認）とウリドキ公式（12月24日確認）の記載を並べると、次のとおりです。
        </p>
        <div className="not-prose overflow-x-auto my-4">
          <table className="w-full text-sm border border-warm-border">
            <thead className="bg-cream"><tr><th className="text-left px-3 py-2">項目</th><th className="text-left px-3 py-2">ウリドキ</th><th className="text-left px-3 py-2">ヒカカク！</th></tr></thead>
            <tbody>
              <tr className="border-t border-warm-border"><th className="text-left bg-cream px-3 py-2 align-top">運営会社</th><td className="px-3 py-2 align-top">ウリドキ株式会社</td><td className="px-3 py-2 align-top">株式会社じげん</td></tr>
              <tr className="border-t border-warm-border"><th className="text-left bg-cream px-3 py-2 align-top">査定社数の表示</th><td className="px-3 py-2 align-top">最大10社</td><td className="px-3 py-2 align-top">最大20社</td></tr>
              <tr className="border-t border-warm-border"><th className="text-left bg-cream px-3 py-2 align-top">結果の受け取り</th><td className="px-3 py-2 align-top">マイページ（会員登録が必要）。LINE連携でLINEにも届く。店とはチャットでやり取り</td><td className="px-3 py-2 align-top">登録したメールアドレスに届く</td></tr>
              <tr className="border-t border-warm-border"><th className="text-left bg-cream px-3 py-2 align-top">店の選び方</th><td className="px-3 py-2 align-top">届いた査定と店のレビューを見て1社を選ぶ</td><td className="px-3 py-2 align-top">ヒカカク！が選んだ提携業者に情報が送られ、返信した業者から選ぶ</td></tr>
              <tr className="border-t border-warm-border"><th className="text-left bg-cream px-3 py-2 align-top">開封済みのお酒</th><td className="px-3 py-2 align-top">査定に出せない（利用規約 第19条）</td><td className="px-3 py-2 align-top">開栓済み・飲みかけは「買取不可となることがほとんど」と案内</td></tr>
              <tr className="border-t border-warm-border"><th className="text-left bg-cream px-3 py-2 align-top">公式の評価表示</th><td className="px-3 py-2 align-top">査定満足度97.5%（2025年のレビューで5点・4点の割合）</td><td className="px-3 py-2 align-top">クチコミ総合3.4・1,083件</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          評価の数字は算出方法が違う（ウリドキは査定結果への満足の割合、ヒカカク！はサービス全体の星の平均）ため、そのまま比べることはできません。
        </p>

        <h2 id="muki">利用に適している方・適していない方</h2>
        <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
          <div className="border border-amber/40 bg-gold-bg rounded-xl p-4">
            <p className="font-bold text-ink mb-2">適している方</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>未開封</strong>のウイスキー・ブランデー・ワインなどを売りたい</li>
              <li>山崎18年・響・余市の年数ものなど、<strong>店による差が出やすい高額ボトル</strong>を売る</li>
              <li>店頭に行かず、写真で<strong>複数の店の金額</strong>を比べたい</li>
              <li>店のレビューを見て取引相手を選びたい</li>
            </ul>
          </div>
          <div className="border border-warm-border rounded-xl p-4">
            <p className="font-bold text-ink mb-2">適していない方</p>
            <ul className="text-sm text-ink/80 space-y-1 list-disc pl-5">
              <li><strong>開封済み</strong>のボトルを売りたい（規約で査定依頼できない）</li>
              <li>会員登録や、店とのチャット・電話を避けたい</li>
              <li>査定に出した商品情報・写真が公開されるのを避けたい</li>
              <li>今日中に1本を現金化したい（近くの店頭に持ち込む方が早い）</li>
            </ul>
          </div>
        </div>
        <p>
          相続などで本数が多い場合は<Link href="/articles/whisky-souzoku-baikyaku/">相続・遺品のウイスキーを売る</Link>、売る前の確認事項は<Link href="/articles/whisky-sell-guide/">売る前の基礎ガイド</Link>にまとめています。
        </p>

        <Cta title="銘柄・状態を書いて複数の店の査定を比べる" lead="ラベル・キャップ・液面・箱の写真を添えると、実物の確認後の減額を避けやすくなります。" />

        <h2 id="faq">よくある質問</h2>
        {faqs.map((f) => (
          <div key={f.q} className="mb-4">
            <p className="font-bold text-ink mb-1">Q. {f.q}</p>
            <p className="text-sm leading-relaxed text-ink/80">A. {f.a}</p>
          </div>
        ))}

        <h2 id="shutten">出典</h2>
        <ul className="text-sm">
          <li><a href="https://uridoki.net/sake" target="_blank" rel="noopener noreferrer nofollow">ウリドキ お酒買取（最大10社・査定満足度・60秒申込・プライバシーマーク・利用者の口コミ・おすすめ買取店・お酒買取Q&amp;A・買取に必要なもの）</a></li>
          <li>査定実績PICK UPと口コミの集計元：<a href="https://uridoki.net/sake/whisky" target="_blank" rel="noopener noreferrer nofollow">ウイスキー買取</a>・<a href="https://uridoki.net/sake/whisky/macallan" target="_blank" rel="noopener noreferrer nofollow">マッカラン買取</a>・<a href="https://uridoki.net/sake/whisky/suntory_hibiki" target="_blank" rel="noopener noreferrer nofollow">サントリー響買取</a>・<a href="https://uridoki.net/sake/whisky/suntory_yamazaki" target="_blank" rel="noopener noreferrer nofollow">サントリー山崎買取</a>（ほかに上記のお酒買取ページ）</li>
          <li><a href="https://uridoki.net/policies/faq" target="_blank" rel="noopener noreferrer nofollow">ウリドキ よくある質問（無料・会員登録・商品情報の公開・査定期間・連絡・宅配・出張・送る前の価格確定・ボーナス）</a></li>
          <li><a href="https://uridoki.net/policies/terms" target="_blank" rel="noopener noreferrer nofollow">ウリドキ 利用規約（第6条・第7条・第8条・第10条・第19条。改訂 2026年8月17日）</a></li>
          <li><a href="https://uridoki.net/guide" target="_blank" rel="noopener noreferrer nofollow">ウリドキ ご利用ガイド（最大10社の注記）</a></li>
          <li><a href="https://uridoki.net/others/kiji_319482" target="_blank" rel="noopener noreferrer nofollow">ウリドキで査定・買取を依頼する流れ（2026年8月26日。LINE連携・月間30億円の算出方法）</a></li>
          <li><a href="https://uridoki.net/pix/inquiry/new" target="_blank" rel="noopener noreferrer nofollow">ウリドキ お問い合わせフォーム（返信対応時間）</a></li>
          <li><a href="https://uridoki.net/company" target="_blank" rel="noopener noreferrer nofollow">ウリドキ 会社概要</a></li>
          <li><a href="https://uridoki.net/shops/3405/reviews" target="_blank" rel="noopener noreferrer nofollow">店舗レビューの例（お酒買取専門店DEゴザルの口コミ・評判）</a></li>
          <li><a href="https://kaitorireview.jp/category-ranking-uridoki/" target="_blank" rel="noopener noreferrer nofollow">kaitorireview.jp ウリドキの利用記録（ブランドバッグ・第三者の記事）</a></li>
        </ul>
        <p className="text-xs text-warm-gray not-prose border-t border-warm-border pt-4 mt-8">
          ※ 公式サイトの各ページと第三者の記事を{UPDATED_JA}に確認して記載しています。査定記録の表は、当サイトの各記事が確認日にウリドキの公開ページから引いた値です。サービス内容・表示は変わることがあるため、最新情報は公式サイトでご確認ください。本記事はPRリンクを含みます。
        </p>
      </article>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </div>
  );
}
