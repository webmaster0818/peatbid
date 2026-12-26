import type { Metadata } from "next";
import Link from "next/link";
import brands from "@/data/brands.json";

const SITE_URL = "https://peatbid.com";

export const metadata: Metadata = {
  title: "ウイスキー買取 銘柄一覧｜相場・査定ガイド全リスト",
  description:
    "ウイスキー買取の銘柄別ガイド一覧。山崎・響・白州・マッカラン・アードベッグなど主要銘柄の買取相場（Yahoo!オークション実勢中央値）と、箱なし・開封済み・偽物の見分け方など切り口別ガイドへの入口です。",
};

type Brand = {
  slug: string;
  name_ja: string;
  name_en: string;
  category: string;
  origin: string;
  rarity_tier: string;
  yahoo_median_jpy_180d: number | string | null;
  yahoo_sample_n: number | string | null;
};

const CAT_ORDER = ["japanese-whisky", "scotch-whisky"] as const;
const CAT_LABEL: Record<string, string> = {
  "japanese-whisky": "ジャパニーズウイスキー",
  "scotch-whisky": "スコッチウイスキー",
};

function fmtYen(v: number | string | null): string {
  const n = typeof v === "string" ? parseInt(v, 10) : v;
  if (!n || Number.isNaN(n) || n <= 0) return "相場データ集計中";
  return `中央値 約${n.toLocaleString("ja-JP")}円`;
}

function BreadcrumbSchema() {
  const d = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "銘柄一覧", item: `${SITE_URL}/articles/` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />;
}

export default function ArticlesIndexPage() {
  const all = brands as Brand[];
  const median = (b: Brand) => {
    const v = b.yahoo_median_jpy_180d;
    const n = typeof v === "string" ? parseInt(v, 10) : v;
    return n && !Number.isNaN(n) ? n : 0;
  };
  const grouped: Record<string, Brand[]> = {};
  for (const b of all) (grouped[b.category] ||= []).push(b);
  for (const k of Object.keys(grouped)) grouped[k].sort((a, z) => median(z) - median(a));

  return (
    <>
      <BreadcrumbSchema />
      <div className="max-w-4xl mx-auto px-4 py-10 md:py-16">
        <nav aria-label="パンくずリスト" className="text-xs text-warm-gray mb-6">
          <ol className="flex items-center gap-1">
            <li><Link href="/" className="hover:text-amber-dark transition-colors">ホーム</Link></li>
            <li className="breadcrumb-sep" />
            <li><span className="text-foreground">銘柄一覧</span></li>
          </ol>
        </nav>

        <h1 className="font-display text-3xl md:text-4xl font-semibold mb-3">ウイスキー買取 銘柄一覧</h1>
        <p className="text-warm-gray text-sm mb-6 leading-relaxed">
          主要{all.length}銘柄の買取相場ガイドです。各銘柄ページでは、Yahoo!オークションの実勢中央値、状態別の概算額、箱なし・開封済み・ラベル汚れ・偽物の見分け方・オークション推移など、切り口別の詳細ガイドにアクセスできます。
        </p>

        <div className="flex flex-wrap gap-2 mb-10 not-prose">
          <Link href="/articles/whisky-kaitori-souba/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">ウイスキー買取相場の総合ガイド</Link>
          <Link href="/articles/whisky-takaku-uru/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">高く売る方法の総合ガイド</Link>
          <Link href="/tier2/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">地域別の買取ガイド</Link>
          <Link href="/articles/whisky-sell-guide/" className="text-sm bg-amber/15 border border-amber/50 text-amber-dark font-bold rounded-lg px-3 py-2 hover:bg-amber/25">売る前の基礎ガイド（総まとめ）</Link>
          <Link href="/articles/whisky-toushi-hajimekata/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">ウイスキー投資の始め方</Link>
          <Link href="/articles/whisky-kaitori-zeikin/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">買取の税金・確定申告</Link>
          <Link href="/articles/whisky-naze-takai/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">なぜ高い？高騰の理由</Link>
          <Link href="/articles/whisky-hokan-houhou/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">保管方法</Link>
          <Link href="/articles/whisky-alcohol-dosu/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">アルコール度数</Link>
          <Link href="/articles/furui-whisky-kachi/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">古いウイスキーの価値（特級表記）</Link>
          <Link href="/articles/whisky-akibin-kaitori/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">空き瓶は売れる？</Link>
          <Link href="/articles/whisky-nisemono-miwakekata/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">偽物の見分け方</Link>
          <Link href="/articles/whisky-nv-toha/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">年代指定なし(NV)とは</Link>
          <Link href="/articles/whisky-souzoku-baikyaku/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">相続・遺品のウイスキーを売る</Link>
          <Link href="/articles/whisky-souba-kimarikata/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">買取相場の決まり方</Link>
          <Link href="/articles/hikakaku-sake-kaitori-kuchikomi/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">ヒカカクの酒買取 口コミ・評判</Link>
          <Link href="/articles/uridoki-sake-kaitori-kuchikomi/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">ウリドキのお酒買取 口コミ・評判</Link>
          <Link href="/souba-ranking/" className="text-sm bg-gold-bg border border-amber/40 text-amber-dark rounded-lg px-3 py-2 hover:bg-amber/10">今週の相場ランキング</Link>
        </div>

        <section className="mb-10">
          <h2 className="font-display text-xl font-semibold text-ink mb-3 pb-2 border-b border-warm-border">銘柄ごとのまとめ（全年数・年数表記なし）</h2>
          <p className="text-xs text-warm-gray mb-3">年数ごとのページの前に、銘柄全体の買取価格を1ページで比べられます。</p>
          <div className="flex flex-wrap gap-2 not-prose">
            {[
              { name: "山崎", slug: "yamazaki-kaitori" },
              { name: "響", slug: "hibiki-kaitori" },
              { name: "白州", slug: "hakushu-kaitori" },
              { name: "竹鶴", slug: "taketsuru-kaitori" },
              { name: "マッカラン", slug: "macallan-kaitori" },
              { name: "スプリングバンク", slug: "springbank-kaitori" },
              { name: "ボウモア", slug: "bowmore-nv-kaitori" },
              { name: "グレンフィディック", slug: "glenfiddich-kaitori" },
              { name: "グレンモーレンジ", slug: "glenmorangie-kaitori" },
              { name: "アードベッグ（年数表記なし）", slug: "ardbeg-nv-kaitori" },
              { name: "ラフロイグ（年数表記なし）", slug: "laphroaig-nv-kaitori" },
              { name: "タリスカー（年数表記なし）", slug: "talisker-nv-kaitori" },
              { name: "スプリングバンク（年数表記なし）", slug: "springbank-nv-kaitori" },
              { name: "グレンファークラス（年数表記なし）", slug: "glenfarclas-nv-kaitori" },
              { name: "響 ブロッサムハーモニー", slug: "hibiki-blossom-harmony-kaitori" },
              { name: "イチローズモルト ワインウッドリザーブ", slug: "ichirosu-wwr-kaitori" },
              { name: "厚岸", slug: "akkeshi-kaitori" },
              { name: "ブッカーズ", slug: "bookers-kaitori" },
              { name: "ジャパニーズウイスキー", slug: "japanese-whisky-kaitori" },
              { name: "ジャックダニエル", slug: "jack-daniels-kaitori" },
              { name: "ブラントン", slug: "blantons-kaitori" },
              { name: "デュワーズ", slug: "dewars-kaitori" },
              { name: "フォアローゼス", slug: "four-roses-kaitori" },
              { name: "グレングラント", slug: "glen-grant-kaitori" },
              { name: "グレンリベット", slug: "glenlivet-kaitori" },
              { name: "ジョニーウォーカー", slug: "johnnie-walker-kaitori" },
              { name: "ワイルドターキー", slug: "wild-turkey-kaitori" },
              { name: "100パイパーズ", slug: "100-pipers-kaitori" },
              { name: "嘉之助", slug: "kanosuke-kaitori" },
              { name: "メーカーズマーク", slug: "makers-mark-kaitori" },
              { name: "グランツ", slug: "grants-kaitori" },
              { name: "ロイヤルサルート", slug: "royal-salute-kaitori" },
              { name: "ホワイトホース", slug: "white-horse-kaitori" },
              { name: "シーバスリーガル18年", slug: "chivas-regal-18-kaitori" },
              { name: "アードベッグ17年", slug: "ardbeg-17-kaitori" },
              { name: "余市 グランデ", slug: "yoichi-grande-kaitori" },
              { name: "バランタイン12年", slug: "ballantines-12-kaitori" },
              { name: "響12年", slug: "hibiki-12-kaitori" },
              { name: "余市12年", slug: "yoichi-12-kaitori" },
            ].map((b) => (
              <Link key={b.slug} href={`/articles/${b.slug}/`} className="text-sm bg-white border border-warm-border text-ink rounded-lg px-3 py-2 hover:border-amber/50 hover:text-amber-dark">
                {b.name}の買取
              </Link>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <h2 className="font-display text-xl font-semibold text-ink mb-4 pb-2 border-b border-warm-border">定価（希望小売価格）と落札相場</h2>
          <div className="flex flex-wrap gap-2">
            {[
              { name: "竹鶴17年", slug: "taketsuru-17-teika" },
              { name: "宮城峡10年", slug: "miyagikyo-10-teika" },
              { name: "オールドパー", slug: "old-parr-teika" },
              { name: "グレングラント アルボラリス", slug: "glen-grant-arboralis-teika" },
              { name: "クラシックラディ", slug: "classic-laddie-teika" },
              { name: "グレンフィディック16年 アストンマーティン", slug: "glenfiddich-16-aston-martin" },
              { name: "ニッカ フロンティア", slug: "nikka-frontier-teika" },
              { name: "アルボラリス カスクストレングス", slug: "glen-grant-arboralis-cask-strength" },
              { name: "アードベッグ スモーキバース", slug: "ardbeg-smokiverse" },
              { name: "シングルモルトあかし", slug: "akashi-whisky" },
              { name: "まどろみバーメイドボトル", slug: "madoromi-bartender-amahagan" },
              { name: "カバラン トリプルシェリーカスク", slug: "kavalan-triple-sherry-cask" },
              { name: "シーバスリーガル クリスタルゴールド", slug: "chivas-regal-crystal-gold" },
              { name: "ワイルドターキー ハイボール缶", slug: "wild-turkey-highball-can" },
              { name: "ガイアフロー ブレンデッドM", slug: "gaiaflow-blended-m" },
              { name: "宮城峡 ピーテッド", slug: "miyagikyo-peated" },
              { name: "余市 ノンピーテッド", slug: "yoichi-non-peated" },
              { name: "オクトモア 17シリーズ", slug: "octomore-teika" },
              { name: "グレンモーレンジィ ハリソン・フォード", slug: "glenmorangie-harrison-ford" },
              { name: "デュワーズ ダブルダブル", slug: "dewars-double-double" },
              { name: "ノックニーアン", slug: "ncnean-whisky" },
              { name: "アマハガン ワールドモルト", slug: "amahagan-world-malt" },
              { name: "ロングロウ", slug: "longrow-teika" },
              { name: "余市 アロマティックイースト", slug: "yoichi-aromatic-yeast" },
              { name: "アードベッグ ケルピー", slug: "ardbeg-kelpie" },
              { name: "ザ・ニッカ リミテッド", slug: "the-nikka-limited-2025" },
              { name: "グレンモーレンジィ オリジナル 12年", slug: "glenmorangie-original-12" },
              { name: "遊佐（YUZA）", slug: "yuza-whisky-teika" },
              { name: "アードベッグ ドラム", slug: "ardbeg-drum" },
              { name: "アードベッグ ヘビー・ヴェーパー", slug: "ardbeg-heavy-vapours" },
              { name: "新潟亀田 Capricorn", slug: "kameda-distillery-whisky" },
              { name: "キルケラン", slug: "kilkerran-teika" },
              { name: "グレンファークラス ディケイズ", slug: "glenfarclas-decades" },
              { name: "ポートシャーロット 10年", slug: "port-charlotte-10-teika" },
              { name: "三郎丸 玉兎", slug: "saburomaru-gyokuto" },
              { name: "アードベッグ グルーヴス", slug: "ardbeg-grooves" },
              { name: "アードベッグ スコーチ", slug: "ardbeg-scorch" },
              { name: "モルトデュオ 津貫×厚岸", slug: "malt-duo-tsunuki-akkeshi" },
              { name: "アイル・オブ・ラッセイ", slug: "isle-of-raasay" },
              { name: "ウッドフォードリザーブ", slug: "woodford-reserve-teika" },
              { name: "ファーイーストオブピート", slug: "far-east-of-peat" },
              { name: "グレンモーレンジィ フォレスト", slug: "glenmorangie-forest" },
              { name: "バッファロートレース", slug: "buffalo-trace-teika" },
              { name: "アードベッグ スペクタキュラー", slug: "ardbeg-spectacular" },
              { name: "グレンモーレンジィ トゥサイル", slug: "glenmorangie-tusail" },
              { name: "嘉之助 アーティストエディション", slug: "kanosuke-artist-edition" },
              { name: "岩井トラディション ワインカスク", slug: "iwai-tradition-wine-cask" },
              { name: "静岡 ポットスティルK", slug: "shizuoka-pot-still-k" },
              { name: "ヘーゼルバーン 10年", slug: "hazelburn-10-teika" },
              { name: "アードベッグ ハーピーズ・テール", slug: "ardbeg-harpys-tale" },
              { name: "ニッカ ザ・グレーン", slug: "nikka-the-grain-teika" },
              { name: "タイガーマスク ウイスキー", slug: "tiger-mask-whisky" },
              { name: "ワイルドターキー マスターズキープ", slug: "wild-turkey-masters-keep" },
              { name: "三郎丸 ギルティギア", slug: "saburomaru-guilty-gear" },
              { name: "グレンファークラス", slug: "glenfarclas-teika" },
              { name: "アードベッグ ビザーベキュー", slug: "ardbeg-bizarrebq" },
              { name: "スプリングバンク 15年", slug: "springbank-15-teika" },
              { name: "アードベッグ ドルチェ", slug: "ardbeg-dolce" },
              { name: "アードベッグ ユニコーンズ・テール", slug: "ardbeg-unicorns-tale" },
              { name: "長濱 INAZUMA", slug: "nagahama-inazuma" },
              { name: "トマーティン 12年", slug: "tomatin-12-teika" },
              { name: "アンノック 12年", slug: "ancnoc-12-teika" },
              { name: "トマーティン レガシー", slug: "tomatin-legacy-teika" },
              { name: "サーデイヴィス", slug: "sirdavis-teika" },
              { name: "マルスウイスキー 信州", slug: "mars-whisky-shinshu-teika" },
              { name: "バルブレア 12年", slug: "balblair-12-teika" },
              { name: "ザ・ダブリナー", slug: "the-dubliner-teika" },
              { name: "トマーティン 18年", slug: "tomatin-18-teika" },
              { name: "デッド・ラビット", slug: "dead-rabbit-teika" },
              { name: "グレンロセス 18年", slug: "glenrothes-18-teika" },
              { name: "グレンスコシア 10年", slug: "glen-scotia-10-teika" },
              { name: "カティサーク プロヒビション", slug: "cutty-sark-prohibition-teika" },
              { name: "グレンタレット トリプルウッド", slug: "glenturret-triple-wood-teika" },
              { name: "グレングラント 21年", slug: "glen-grant-21-teika" },
              { name: "SOGAINI", slug: "sogaini-whisky-teika" },
              { name: "戸河内 MISTY", slug: "togouchi-misty-teika" },
              { name: "マルス エクストラ", slug: "mars-extra-teika" },
              { name: "ツインアルプス", slug: "mars-twin-alps-teika" },
              { name: "アードベッグ 15年", slug: "ardbeg-15-teika" },
              { name: "SHINDO（新道蒸溜所）", slug: "shindo-whisky-teika" },
              { name: "MARS The Y.A.", slug: "mars-the-ya-teika" },
              { name: "山鹿ザ・ファースト", slug: "yamaga-the-first-teika" },
              { name: "山鹿ピーテッド", slug: "yamaga-peated-teika" },
              { name: "ワイルドターキー アーカイブズ", slug: "wild-turkey-archives-teika" },
              { name: "日の丸ウイスキー 常陸野", slug: "hinomaru-whisky-hitachino-teika" },
              { name: "日の丸ウイスキー KOME", slug: "hinomaru-whisky-kome-teika" },
              { name: "グレンロセス 15年", slug: "glenrothes-15-teika" },
              { name: "ハイウエスト バーボン", slug: "high-west-bourbon-teika" },
              { name: "グレンモーレンジィ 30年", slug: "glenmorangie-30-teika" },
              { name: "マルス モルテージ（越百）", slug: "mars-maltage-cosmo-teika" },
              { name: "長濱 ラムカスク", slug: "nagahama-rum-cask-teika" },
              { name: "長濱 ザ・フィフス バッチ", slug: "nagahama-fifth-batch-teika" },
              { name: "グレンモーレンジィ アルタス 25年", slug: "glenmorangie-altus-25-teika" },
              { name: "津貫 ウイスキー", slug: "tsunuki-whisky-teika" },
              { name: "濱家 ウイスキー", slug: "hamaie-whisky-teika" },
              { name: "琉歌 ウイスキー", slug: "ryuka-whisky-teika" },
              { name: "久住 ウイスキー", slug: "kuju-whisky-teika" },
              { name: "吉田電材 ウイスキー", slug: "yoshidadenzai-whisky-teika" },
              { name: "アマハニャン", slug: "amahanyan-teika" },
              { name: "三郎丸 龍虎", slug: "saburomaru-ryuko-teika" },
              { name: "養父 ウイスキー", slug: "yabu-whisky-teika" },
              { name: "林太郎 ウイスキー", slug: "rintaro-whisky-teika" },
              { name: "小牧 ウイスキー", slug: "komaki-whisky-teika" },
              { name: "ヤズーカ ウイスキー", slug: "yazuka-whisky-teika" },
              { name: "八海山 ウイスキー", slug: "hakkaisan-whisky-teika" },
              { name: "御岳 ウイスキー", slug: "ontake-whisky-teika" },
              { name: "サマチャガン", slug: "samachagan-teika" },
              { name: "三郎丸 エンペラー", slug: "saburomaru-emperor-teika" },
              { name: "霧島 ウイスキー", slug: "kirishima-whisky-teika" },
              { name: "羽生 ジェネシス", slug: "hanyu-genesis-teika" },
              { name: "尾鈴山 ウイスキー", slug: "osuzuyama-whisky-teika" },
              { name: "三郎丸 チャリオット", slug: "saburomaru-chariot-teika" },
              { name: "三郎丸 ラバーズ", slug: "saburomaru-lovers-teika" },
              { name: "嘉之助 ハイボール", slug: "kanosuke-highball-teika" },
              { name: "長濱 コーヒーカスク", slug: "nagahama-coffee-cask-teika" },
              { name: "馬追 ウイスキー", slug: "maoi-whisky-teika" },
              { name: "高藏 ウイスキー", slug: "takazo-whisky-teika" },
              { name: "駒ヶ岳 ピーテッド", slug: "komagatake-peated-sherry-teika" },
              { name: "ラッキーキャット ウイスキー", slug: "lucky-cat-whisky-teika" },
              { name: "燦景 ウイスキー", slug: "sankei-whisky-teika" },
              { name: "まさひろ ウイスキー", slug: "masahiro-whisky-teika" },
              { name: "野沢温泉 ウイスキー", slug: "nozawa-onsen-whisky-teika" },
              { name: "天鏡 ウイスキー", slug: "tenkyo-whisky-teika" },
              { name: "飛騨高山 ウイスキー", slug: "hidatakayama-whisky-teika" },
              { name: "京都みやこ ウイスキー", slug: "kyoto-miyako-whisky-teika" },
              { name: "トルベイグ アルトグラン", slug: "torabhaig-allt-gleann-teika" },
              { name: "リンドーズアビー", slug: "lindores-abbey-teika" },
              { name: "インチマリン", slug: "inchmurrin-teika" },
              { name: "キングウイスキー 凜（凛）", slug: "king-whisky-rin-teika" },
              { name: "沖縄 ISLAND BLUE（沖縄BLUE）", slug: "okinawa-island-blue-teika" },
              { name: "963 ウイスキー", slug: "963-whisky-teika" },
              { name: "アマハガン ハイボール缶", slug: "amahagan-highball-teika" },
              { name: "常陸野ハイボール", slug: "hitachino-highball-teika" },
              { name: "ザ・ラディ・ハイボール", slug: "laddie-highball-teika" },
              { name: "レジェンダリースコット ハイボール", slug: "legendary-scot-highball-teika" },
              { name: "ネイキッドモルト", slug: "naked-malt-teika" },
              { name: "KOMORO ORIGIN（小諸蒸留所）", slug: "komoro-origin-teika" },
              { name: "ウマ娘 ウイスキー", slug: "uma-musume-whisky-teika" },
              { name: "オーチャードハウス ハイボール", slug: "orchard-house-highball-teika" },
              { name: "デュワーズ12年ハイボール", slug: "dewars-12-highball-teika" },
              { name: "ノーブルレブル", slug: "noble-rebel-teika" },
              { name: "クロナキルティ ハイボール", slug: "clonakilty-highball-teika" },
              { name: "イーガンズ ハイボール", slug: "egans-highball-teika" },
              { name: "アードナッホー 5年", slug: "ardnahoe-5-teika" },
              { name: "グレンリベット 12年 プロヴァンス", slug: "glenlivet-provence-teika" },
              { name: "スカリーワグ ウインターエディション", slug: "scallywag-winter-edition-teika" },
              { name: "ベンロマック 12年", slug: "benromach-12-teika" },
              { name: "コーヴァル ライ アメリカ250", slug: "koval-rye-america-250-teika" },
              { name: "アードベッグ 10年 カスクストレングス", slug: "ardbeg-10-cask-strength-teika" },
              { name: "神路", slug: "kamiji-whisky-teika" },
              { name: "十年明", slug: "junenmyo-teika" },
              { name: "尾張", slug: "owari-whisky-teika" },
              { name: "KOBE WHISKY", slug: "kobe-whisky-teika" },
              { name: "松井 ピーテッド", slug: "matsui-peated-teika" },
              { name: "マツイウイスキー 山陰", slug: "sanin-whisky-teika" },
              { name: "長濱 梅酒", slug: "nagahama-umeshu-teika" },
              { name: "ジョニーウォーカー スペイサイドオリジン", slug: "johnnie-walker-speyside-origin-teika" },
              { name: "倉吉 シングルモルト", slug: "kurayoshi-single-malt-teika" },
              { name: "ワイルドフォックス ハイボール", slug: "wild-fox-highball-teika" },
              { name: "ルーレット", slug: "roulette-whisky-teika" },
            ].map((b) => (
              <Link key={b.slug} href={`/articles/${b.slug}/`} className="text-sm bg-white border border-warm-border text-ink rounded-lg px-3 py-2 hover:border-amber/50 hover:text-amber-dark">
                {b.name}の定価
              </Link>
            ))}
          </div>
        </section>

        <div className="space-y-10">
          {CAT_ORDER.map((cat) => {
            const list = grouped[cat];
            if (!list || list.length === 0) return null;
            return (
              <section key={cat}>
                <h2 className="font-display text-xl font-semibold text-ink mb-4 pb-2 border-b border-warm-border">
                  {CAT_LABEL[cat] ?? cat}（{list.length}銘柄）
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {list.map((b) => (
                    <Link
                      key={b.slug}
                      href={`/articles/${b.slug}-kaitori/`}
                      className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md hover:border-amber/50 transition-all"
                    >
                      <p className="font-bold text-sm text-ink">{b.name_ja}</p>
                      <p className="text-xs text-warm-gray mt-0.5">{b.origin}</p>
                      <p className="text-xs text-amber-dark font-medium mt-2">{fmtYen(b.yahoo_median_jpy_180d)}</p>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <p className="text-xs text-warm-gray mt-10">
          ※相場はYahoo!オークション過去180日の落札中央値（外れ値除去後）です。算出方法は<Link href="/methodology/" className="text-amber-dark underline">編集ポリシー</Link>をご覧ください。
        </p>
      </div>
    </>
  );
}
