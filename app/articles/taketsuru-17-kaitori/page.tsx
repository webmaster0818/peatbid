import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import MarketPriceCard from "@/components/MarketPriceCard";
import priceData from "@/data/price-history/taketsuru-17.json";

export const metadata: Metadata = {
  title: '竹鶴17年の買取相場【2026年12月最新】30,580円｜箱なし・開封済みの査定額も',
  description: '竹鶴17年の買取価格を7店の掲示価格で比較（2027年1月2日確認・店舗別の表）。箱あり28,000〜32,000円、箱なし26,000〜27,000円。角瓶・旧ラベル・ノンチルフィルタードの掲示額、買取実績、ストックラボの月別推移、ヤフオク落札中央値も掲載。',
};

function FaqSchema() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{ "@type": "Question", "name": '竹鶴17年の市場相場はいくらですか？', "acceptedAnswer": { "@type": "Answer", "text": '竹鶴17年の市場相場は30,580円（Yahoo Auctions 過去180日の落札中央値、サンプル数 n=264、取得日 2026-12-28）。業者の買取査定額は各社の在庫状況・キャンペーン・状態評価により変動するため、最新の査定額は LINXAS / バイセル / 福ちゃん など各業者のページで直接ご確認ください。' } }, { "@type": "Question", "name": '竹鶴17年の買取価格は店舗によって異なりますか？', "acceptedAnswer": { "@type": "Answer", "text": '異なります。2027-01-02 に各店の公開ページで確認した掲示価格は、ファイブニーズ 32,000円（竹鶴 17年（参考買取価格）・日付表記なし更新）、LINXAS（リンクサス） 31,000円／27,000円（竹鶴17年・2026-12-29更新）、ストックラボ 30,000円〜31,000円（竹鶴 17年・2026-12-31更新）、大黒屋 30,000円／26,000円（竹鶴 17年 ピュアモルト・2026-12-29更新）、キングラムリカー 30,000円（竹鶴 17年・2026-12-29更新）、買取虎福 28,000円（竹鶴17年・2026-12-15更新）でした。ボトルの仕様や付属品、店舗の在庫状況によっても変わるため、売却前に複数の店舗で査定を受けて比較してください。' } }, { "@type": "Question", "name": '竹鶴17年を高く売るコツは？', "acceptedAnswer": { "@type": "Answer", "text": '(1)外箱・冊子・カートン等の付属品を揃える、(2)未開封のまま売る、(3)複数の業者で相見積もりを取る、(4)直射日光を避けて縦置きで保管する、(5)売却の時期を年末年始・お中元の時期に合わせる、の5点が基本です。' } }, { "@type": "Question", "name": '開封済みの竹鶴17年でも買取できますか？', "acceptedAnswer": { "@type": "Answer", "text": 'はい、買取の対象となる場合があります。業界一般の目安として、残量9割以上の場合は市場相場の30〜40%程度、半分以下では大幅な減額となる傾向があります（評価基準は業者により異なります）。蓋が確実に閉まっており、ラベル・付属品の状態が良好であれば、査定額が高くなる傾向があります。実際の査定額は各業者のページでご確認ください。' } }, { "@type": "Question", "name": '竹鶴17年は箱なしでも買取してもらえますか？', "acceptedAnswer": { "@type": "Answer", "text": 'はい、買取可能です。未開封・箱なし（ラベル良好）の業界一般の目安は市場相場の80〜90%程度（約24,460〜27,520円）で、完品と比べて1〜2割の減額が目安です。冊子やカートンが一部でも残っている場合は、あわせて査定に出すと評価の対象になります。減額幅は業者により異なるため、箱なしの場合は特に複数社での相見積もりをおすすめします。' } }, { "@type": "Question", "name": '竹鶴17年に偽物・贋作はありますか？', "acceptedAnswer": { "@type": "Answer", "text": '高額銘柄ほど贋作のリスクが高くなります。**ラベルの印刷品質・キャップとホログラム・液色・瓶の刻印・購入経路の信頼性**の5点で確認します。疑わしい場合は、お酒の買取に関する専門知識を持つ業者に鑑定査定をご依頼ください。' } }, { "@type": "Question", "name": '竹鶴17年の保管方法は？', "acceptedAnswer": { "@type": "Answer", "text": '(1)直射日光・蛍光灯を避ける、(2)室温15〜20℃・湿度50〜70%を保つ、(3)縦置きで保管する（横置きはコルクの劣化につながります）、(4)外箱に入れて保管する、(5)振動の少ない場所に置く、の5点が基本です。長期保有の場合は、保険への加入もご検討ください。' } }, { "@type": "Question", "name": '竹鶴17年は税金がかかりますか？', "acceptedAnswer": { "@type": "Answer", "text": '年間の売却益が50万円を超え、給与所得者の場合に他の所得と合わせて20万円を超えると、譲渡所得として確定申告が必要です。保有期間5年超の場合、長期譲渡所得として課税対象額が1/2に軽減されます。' } }, { "@type": "Question", "name": '竹鶴17年は箱なしだといくら下がりますか？', "acceptedAnswer": { "@type": "Answer", "text": '2027-01-02 に確認した掲示価格では、大黒屋が箱あり 30,000円・箱なし 26,000円、LINXAS が箱あり 31,000円・箱なし 27,000円 で、どちらも差は 4,000円 です。' } }, { "@type": "Question", "name": '竹鶴17年の角瓶やノンチルフィルタードの買取価格はいくらですか？', "acceptedAnswer": { "@type": "Answer", "text": '2027-01-02 に確認した掲示価格は、角瓶が 大黒屋 27,000円・LINXAS 25,000円・買取エリート 〜27,000円、ノンチルフィルタードが LINXAS 50,000円・大黒屋 40,000円・買取エリート 〜39,000円 です。' } }, { "@type": "Question", "name": '竹鶴17年を売る時期はいつがよいですか？', "acceptedAnswer": { "@type": "Answer", "text": '需要が高まる**年末年始・お中元・お歳暮の時期**は高値の傾向があります。また、終売・休売の報道直後にプレミア価格が上昇する場合もあります。' } }, { "@type": "Question", "name": '竹鶴17年と他の銘柄は、どちらを先に売るべきですか？', "acceptedAnswer": { "@type": "Answer", "text": '市場の流動性・価格の安定性・ご自身の保有目的を踏まえてご判断ください。希少度が高い銘柄ほど長期保有でプレミア価格が付く傾向があるため、**急ぎでなければ希少銘柄は保有を続け、流通量の多い銘柄から先に売却する**方法があります。' } }] }) }} />;
}

const tocItems = [
  { id: "summary", label: "1. 竹鶴17年の概要" },
  { id: "distillery", label: "2. 蒸溜所の歴史と特徴" },
  { id: "tasting", label: "3. テイスティングノート" },
  { id: "current-price", label: "4. 現在の市場相場（Yahoo中央値）" },
  { id: "store-prices", label: "4-2. 買取店の掲示価格（7店・月別推移）" },
  { id: "state-price", label: "5. 状態別の業界目安" },
  { id: "price-reasons", label: "6. 価格を左右する要因" },
  { id: "auction", label: "7. オークション落札データ" },
  { id: "takaku-uru", label: "8. 高く売るための7つのポイント" },
  { id: "fake", label: "9. 偽物・贋作の見分け方" },
  { id: "edition-check", label: "9-2. エディションの確認方法" },
  { id: "partners", label: "10. おすすめ買取業者3社" },
  { id: "process", label: "11. 売却プロセス5ステップ" },
  { id: "faq", label: "12. よくある質問" },
];

export default function Taketsuru17KaitoriPage() {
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
            <li><span className="text-foreground">竹鶴17年</span></li>
          </ol>
        </nav>

        <div className="article-hero mb-8">
          <Image src="/images/heroes/taketsuru-17.png" alt="竹鶴17年の買取相場" width={1200} height={440} className="w-full h-[220px] object-cover rounded-xl" priority />
          <div className="article-hero-overlay rounded-xl" />
        </div>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">竹鶴17年の買取相場と業者比較ガイド【2026年12月】</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: 2027-01-02 / 編集: <Link href="/editorial/" className="text-amber-dark underline hover:text-burgundy">PeatBid編集部</Link>（<Link href="/methodology/" className="text-amber-dark underline hover:text-burgundy">編集ポリシー</Link>）</p>

          <div className="bg-gold-bg border-2 border-amber rounded-xl p-4 mb-6 not-prose">
            <p className="text-sm text-ink leading-relaxed">このページは<strong>竹鶴17年</strong>だけの買取価格です。竹鶴の買取相場を全年数で比べる場合（ピュアモルト（年数表記なし）・12年・21年・25年・35年・限定品）は <Link href="/articles/taketsuru-kaitori/" className="text-amber-dark underline font-bold">竹鶴の買取価格一覧（全ボトル・7店比較） →</Link></p>
          </div>

          <section aria-labelledby="quick-price" className="bg-white border-2 border-amber/40 rounded-xl p-5 mb-8 not-prose">
            <h2 id="quick-price" className="text-lg font-bold text-ink mb-2">竹鶴17年の店舗別の買取価格（2027年1月2日確認）</h2>
            <p className="text-sm text-ink mb-3"><strong>竹鶴17年（通常品・700ml・未開封）の買取価格は、7店の掲示で 28,000〜32,000円、箱なしは 26,000〜27,000円</strong> です（2027年1月2日に7店の掲載ページを確認）。ストックラボの買取実績（箱あり・月別中央値）は、2026年10月 23,100円 → 11月 26,000円 → 12月 28,000円 です（<a href="#store-trend" className="text-amber-dark underline hover:text-burgundy">月別の推移</a>）。店ごとの出典リンクは <a href="#store-prices" className="text-amber-dark underline hover:text-burgundy">4-2. 買取店の掲示価格</a> へ。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b-2 border-amber/40 text-left text-warm-gray text-xs"><th className="py-2 pr-3">店舗</th><th className="py-2 pr-3 text-right">買取価格（700ml・掲示）</th><th className="py-2">箱・付属品の条件／店舗側の更新日</th></tr></thead>
                <tbody><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">ファイブニーズ</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">32,000円</td><td className="py-2 text-xs text-warm-gray">箱の有無の区別なし／日付表記なし</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">LINXAS（リンクサス）</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">31,000円</td><td className="py-2 text-xs text-warm-gray">箱あり。箱なし 27,000円・角瓶 25,000円・WWA受賞記念ラベル 28,000円・ノンチルフィルタード 50,000円／最終更新 2026-12-29</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">買取エリート</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">〜31,000円</td><td className="py-2 text-xs text-warm-gray">買取上限価格（箱の有無の区別なし）。角瓶 〜27,000円・ノンチルフィルタード 〜39,000円／2027-01-02</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">ストックラボ</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">30,000〜31,000円</td><td className="py-2 text-xs text-warm-gray">箱あり／最終更新 2026-12-31</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">大黒屋</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">30,000円</td><td className="py-2 text-xs text-warm-gray">17年表記の箱あり。箱なし 26,000円・角瓶／旧ラベル／WWA受賞記念ラベル 各27,000円・ノンチルフィルタード 40,000円／更新日 2026-12-29</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">キングラムリカー</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">30,000円</td><td className="py-2 text-xs text-warm-gray">更新日 2026-12-29</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">買取虎福</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">28,000円</td><td className="py-2 text-xs text-warm-gray">更新日 2026-12-15</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">直近の買取実績（参考）</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">23,000〜31,000円</td><td className="py-2 text-xs text-warm-gray">LINXAS 2026-09-10 23,000円・2026年11月の最高額 31,000円（19本）／ファイブニーズ 2026-10-01 28,000円／ストックラボ 2026-11-01 〜26,000円</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">参考: ヤフオク落札中央値（個人間の取引）</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">30,580円</td><td className="py-2 text-xs text-warm-gray">PeatBid 集計・取得日 2026-12-28・毎週更新（店舗の買取額ではありません）</td></tr></tbody>
              </table>
            </div>
            <p className="text-[12px] text-warm-gray leading-relaxed mt-3">PeatBid編集部が 2027年1月2日に各店の掲載ページで確認した値です。掲示価格は未開封・状態良好を前提にした参考額で、実際の買取額は査定で決まります。買取実績は掲示価格より低い例もあります。</p>
          </section>

          <MarketPriceCard data={priceData as Parameters<typeof MarketPriceCard>[0]["data"]} />

          {/* Table of Contents */}
          <div className="bg-cream/40 border border-amber/30 rounded-xl p-5 mb-8 not-prose">
            <p className="font-bold text-base mb-3 text-ink">📑 目次</p>
            <ol className="space-y-1.5 text-sm text-amber-dark">
              {tocItems.map((item) => (
                <li key={item.id}><a href={`#${item.id}`} className="hover:underline">{item.label}</a></li>
              ))}
            </ol>
          </div>

          <h2 id="summary">1. 竹鶴17年の概要</h2>

          <p>竹鶴17年はジャパニーズウイスキーの代表的な銘柄の一つで、ニッカが手がける17年熟成のボトルです。竹鶴17年。ニッカの最高傑作の一つ。</p>

          

          <div className="bg-cream/40 border border-amber/40 rounded-xl p-4 my-5 not-prose">
            <p className="text-sm text-ink">🔀 竹鶴の全ボトル（年数表記のないピュアモルト・12年・17年・21年・25年・35年）の買取価格を一覧で比べる場合はこちら → <Link href="/articles/taketsuru-kaitori/" className="text-amber-dark underline font-bold">竹鶴の買取価格一覧</Link></p>
          </div>


          <p>本記事の市場相場は <strong>Yahoo Auctions 過去180日の落札データを集計した中央値</strong>（IQR外れ値除去後）に基づきます。竹鶴17年は希少度<strong>ハイ</strong>クラスに分類しています。希少性と国際的な評価により、二次流通市場で高値が定着している銘柄帯です。コレクターや投資目的の需要に支えられています。</p>

          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><td><strong>カテゴリ</strong></td><td>ジャパニーズウイスキー</td></tr>
                <tr><td><strong>蒸溜所/メーカー</strong></td><td>ニッカ</td></tr>
                <tr><td><strong>熟成年数</strong></td><td>17年熟成</td></tr>
                <tr><td><strong>アルコール度数</strong></td><td>43%</td></tr>
                <tr><td><strong>容量</strong></td><td>700ml</td></tr>
                <tr><td><strong>希少度</strong></td><td>ハイ</td></tr>
                <tr><td><strong>市場相場（Yahoo中央値）</strong></td><td><strong>30,580円</strong></td></tr>
              </tbody>
            </table>
          </div>

          <h2 id="distillery">2. ニッカの歴史と特徴</h2>

          <div className="relative w-full h-[200px] md:h-[260px] rounded-xl overflow-hidden mb-5 not-prose">
            <Image src="/images/distillery-japanese.png" alt="ニッカの蒸溜所イメージ" fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" />
          </div>

          <p>1934年に竹鶴政孝が創業した「大日本果汁株式会社」を起源とする、日本の主要ウイスキーメーカーの一つです。余市・宮城峡の2つの蒸溜所を運営し、竹鶴・余市・宮城峡などの銘柄を製造しています。</p>

          <p>ニッカのジャパニーズウイスキーは、二次流通市場で継続的に取引されています。蒸溜所の歴史と製法は、竹鶴17年のような銘柄の市場価値に影響しています。</p>

          <p>同じ蒸溜所の他の銘柄や同年代の銘柄と比べることで、竹鶴17年の市場における位置付けを確認できます。他のグレード・他の蒸溜所の銘柄は、ページ下部の関連銘柄のリンクからご覧いただけます。</p>

          <h2 id="tasting">3. テイスティングノート</h2>

          <p>竹鶴17年の味わいは、熟成期間中に樽から溶け出した成分と、ニッカの蒸溜技術によって形成されています。</p>

          <p>レーズン・プラムなどのドライフルーツ、シナモン・クローブのスパイス、ミズナラ樽由来の伽羅・白檀を思わせる香りがあります。ふくよかな甘みと長いフィニッシュが特徴です。</p>

          <p>飲用ではなくコレクション・投資目的で保有する場合は、開栓せずに保管することが価値を保つための基本です。開栓すると、香味の揮発と空気との接触による酸化が進み、二次流通市場での評価が大きく下がります。</p>

          <h2 id="current-price">4. 現在の市場相場（Yahoo中央値）</h2>

          <p>竹鶴17年の市場相場は、本記事冒頭の <strong>市場相場カード</strong> に記載の通り <strong>30,580円</strong> です。これは Yahoo Auctions の過去180日の落札データから IQR 外れ値を除去した上で算出した中央値（n=264件）であり、特定の業者の買取価格ではなく、二次流通市場の実勢値を反映しています。</p>

          <div className="bg-white border border-warm-border rounded-xl p-5 my-6 not-prose">
            <p className="text-sm font-bold text-ink mb-3">竹鶴17年の買取相場 直近12週の推移（ヤフオク落札中央値・毎週更新）</p>
            <svg viewBox="0 0 640 210" role="img" aria-label="竹鶴17年のヤフオク落札中央値の週次推移グラフ" className="w-full h-auto">
              <line x1="66" y1="38.9" x2="622" y2="38.9" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="60" y="42.4" fontSize="10" fill="#807565" textAnchor="end">32,554</text>
              <line x1="66" y1="97.0" x2="622" y2="97.0" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="60" y="100.5" fontSize="10" fill="#807565" textAnchor="end">31,562</text>
              <line x1="66" y1="155.1" x2="622" y2="155.1" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="60" y="158.6" fontSize="10" fill="#807565" textAnchor="end">30,569</text>
              <polyline points="66.0,38.9 116.5,85.5 167.1,109.4 217.6,119.9 268.2,132.5 318.7,138.3 369.3,154.4 419.8,155.1 470.4,148.0 520.9,148.1 571.5,154.4 622.0,154.4" fill="none" stroke="#C9923D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="66.0" cy="38.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-10-12: 32,554円（サンプル n=284件）</title></circle>
              <circle cx="116.5" cy="85.5" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-10-19: 31,758円（サンプル n=284件）</title></circle>
              <circle cx="167.1" cy="109.4" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-10-26: 31,350円（サンプル n=286件）</title></circle>
              <circle cx="217.6" cy="119.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-02: 31,170円（サンプル n=276件）</title></circle>
              <circle cx="268.2" cy="132.5" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-09: 30,955円（サンプル n=276件）</title></circle>
              <circle cx="318.7" cy="138.3" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-16: 30,855円（サンプル n=276件）</title></circle>
              <circle cx="369.3" cy="154.4" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-23: 30,580円（サンプル n=270件）</title></circle>
              <circle cx="419.8" cy="155.1" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-30: 30,569円（サンプル n=268件）</title></circle>
              <circle cx="470.4" cy="148.0" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-12-07: 30,690円（サンプル n=268件）</title></circle>
              <circle cx="520.9" cy="148.1" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-12-14: 30,689円（サンプル n=260件）</title></circle>
              <circle cx="571.5" cy="154.4" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-12-21: 30,580円（サンプル n=258件）</title></circle>
              <circle cx="622.0" cy="154.4" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-12-28: 30,580円（サンプル n=264件）</title></circle>
              <text x="618.0" y="144.4" fontSize="11" fontWeight="bold" fill="#8A5A18" textAnchor="end">30,580円</text>
              <text x="66.0" y="198" fontSize="10" fill="#807565" textAnchor="middle">10/12</text>
              <text x="318.7" y="198" fontSize="10" fill="#807565" textAnchor="middle">11/16</text>
              <text x="622.0" y="198" fontSize="10" fill="#807565" textAnchor="middle">12/28</text>
            </svg>
            <p className="text-[11px] text-warm-gray leading-relaxed mt-2">期間 2026-10-12〜2026-12-28（週次12点・各点のサンプル数 n=258〜286件）。出典: ヤフオク実落札データの週次中央値（過去180日・IQR外れ値除去）・毎週月曜に更新。買取額を保証するものではありません。</p>
          </div>

          <p>業者の<strong>買取査定額</strong>は、この市場相場をベースに各社が在庫状況・キャンペーン・状態評価・利益率を加味して算出するため、市場相場よりも低めに出るのが一般的です（業界一般の目安として市場相場の60〜80%程度のレンジ）。同じボトルでも業者により査定額が<strong>10〜20%</strong>異なることもあるため、<strong>3社以上、できれば4社以上で相見積もり</strong>を取ることをおすすめします。</p>

          <p>当サイトでは、以下の3業者のページへのリンクを参考として掲載しています（各社の最新の査定額・キャンペーンは、各社のページでご確認ください）。</p>

          <ul>
            <li><a href="https://linxas.shop/whiskey/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">LINXAS</a> — 銘柄別の買取参考価格を公開している専門店です</li>
            <li><a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.1195.3067&dna=48268" target="_blank" rel="nofollow noopener sponsored" className="text-amber-dark underline hover:text-burgundy">バイセル</a><img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.1195.3067&dna=48268" width={1} height={1} alt="" style={{ border: "none" }} /> — 東証グロース上場企業が運営し、出張・店頭・宅配の3つの方式に対応しています</li>
            <li><a href="https://px.a8.net/svt/ejp?a8mat=4BGV64+87B8JM+35HU+1NO9YQ" target="_blank" rel="nofollow noopener sponsored" className="text-amber-dark underline hover:text-burgundy">福ちゃん</a><img src="https://www14.a8.net/0.gif?a8mat=4BGV64+87B8JM+35HU+1NO9YQ" width={1} height={1} alt="" style={{ border: "none" }} /> — 株式会社REGATEが運営する買取専門店で、お酒の査定にも対応しています</li>
          </ul>

          <h3 id="store-prices">竹鶴17年の買取店の掲示価格（店舗別比較・2027年1月2日確認）</h3>

          <p>各店が自社サイトに公開している竹鶴17年（ピュアモルト・700ml）の参考買取価格を、PeatBid編集部が 2027-01-02 に各ページで確認した値です。「店舗側の更新日」は、各ページに記載されている価格の更新日です。角瓶・受賞記念ラベル・ノンチルフィルタードは通常品と別の価格で掲示されています。</p>

          <div className="overflow-x-auto my-5 not-prose">
            <table className="w-full text-sm">
              <thead><tr className="border-b-2 border-amber/40 text-left text-warm-gray text-xs"><th className="py-2 pr-3">店舗</th><th className="py-2 pr-3">ボトル・条件</th><th className="py-2 pr-3 text-right">掲示価格</th><th className="py-2 pr-3">店舗側の更新日</th><th className="py-2">出典</th></tr></thead>
              <tbody><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">ファイブニーズ</td><td className="py-2 pr-3">竹鶴 17年（参考買取価格）<br /><span className="text-warm-gray text-xs">箱の有無の区別なし</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">32,000円</td><td className="py-2 pr-3 whitespace-nowrap">日付表記なし</td><td className="py-2"><a href="https://www.sakekaitori.com/whisky/japanese_whiskey/taketsuru_brand/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">LINXAS（リンクサス）</td><td className="py-2 pr-3">竹鶴17年<br /><span className="text-warm-gray text-xs">箱あり／箱なし</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">31,000円／27,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://linxas.shop/whiskey/nikka-taketsuru/taketsuru17years/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">買取エリート</td><td className="py-2 pr-3">竹鶴 17年（買取上限価格）<br /><span className="text-warm-gray text-xs">箱の有無の区別なし</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">〜31,000円</td><td className="py-2 pr-3 whitespace-nowrap">2027-01-02</td><td className="py-2"><a href="https://kaitori-off.net/liquor/whisky/takedzuru/25years" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">ストックラボ</td><td className="py-2 pr-3">竹鶴 17年<br /><span className="text-warm-gray text-xs">箱あり</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">30,000円〜31,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-31</td><td className="py-2"><a href="https://www.stock-lab.com/osake-kaitori/whiskey/taketsuru/taketsuru-age17/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">竹鶴 17年 ピュアモルト<br /><span className="text-warm-gray text-xs">箱有り（17年表記の箱）／箱無し</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">30,000円／26,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/taketsuru/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">キングラムリカー</td><td className="py-2 pr-3">竹鶴 17年<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">30,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://kingram-liquor.jp/price-list/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">買取虎福</td><td className="py-2 pr-3">竹鶴17年<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">28,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-15</td><td className="py-2"><a href="https://kaitori-torafuku.jp/kaitori-list-sake/whisky/taketsuru" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">竹鶴 17年 角瓶・旧ラベル・WWA受賞記念ラベル<br /><span className="text-warm-gray text-xs">3種とも同額</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">各27,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/taketsuru/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">LINXAS（リンクサス）</td><td className="py-2 pr-3">竹鶴17年 角瓶／WWA受賞記念ラベル<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">25,000円／28,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://linxas.shop/whiskey/nikka-taketsuru/taketsuru17years/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">LINXAS（リンクサス）</td><td className="py-2 pr-3">竹鶴17年 ノンチルフィルタード<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">50,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://linxas.shop/whiskey/nikka-taketsuru/taketsuru17years/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">竹鶴 17年 ノンチルフィルタード<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">40,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/taketsuru/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">買取エリート</td><td className="py-2 pr-3">竹鶴 17年 角瓶／ノンチルフィルタード（買取上限価格）<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">〜27,000円／〜39,000円</td><td className="py-2 pr-3 whitespace-nowrap">2027-01-02</td><td className="py-2"><a href="https://kaitori-off.net/liquor/whisky/takedzuru/25years" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr></tbody>
            </table>
          </div>
          <p>標準的な700mlボトルの掲示価格は <strong>26,000〜32,000円</strong> で、PeatBid が集計しているヤフオク落札中央値 <strong>30,580円</strong>（取得日 2026-12-28）の <strong>85〜105%</strong> にあたります。中央値は個人間の落札額、掲示価格は店舗が買い取る際の参考額であり、両者を比較することで店舗に売却した場合のおおよその金額を把握できます。</p>
          <p>竹鶴17年（通常品・700ml）の掲示価格は、箱ありと箱の区別なしを合わせて7店で 28,000〜32,000円 です（最も高いのはファイブニーズ 32,000円、最も低いのは買取虎福 28,000円）。箱なしを分けて掲示しているのは大黒屋（26,000円）と LINXAS（27,000円）で、どちらも箱ありより 4,000円 低い金額です。ノンチルフィルタードは通常品より高く、LINXAS 50,000円・大黒屋 40,000円・買取エリート 〜39,000円 と店による差が大きくなっています。LINXAS が公開している買取額の中央値は、2024年10月 28,800円 → 2025年11月 25,000円 → 2026年11月 25,000円 です。バイセルの 〜21,200円（旧ボトル 〜25,500円）は2025年11月時点の値のため表に含めていません。ほかの年数は <Link href="/articles/taketsuru-21-kaitori/" className="text-amber-dark underline hover:text-burgundy">竹鶴21年の買取価格</Link>・<Link href="/articles/taketsuru-25-kaitori/" className="text-amber-dark underline hover:text-burgundy">竹鶴25年の買取価格</Link>・<Link href="/articles/taketsuru-pure-kaitori/" className="text-amber-dark underline hover:text-burgundy">竹鶴ピュアモルト（年数表記なし）の買取価格</Link> をご覧ください。</p>

          <h3 id="store-trend">竹鶴17年（箱あり）の買取価格の推移（ストックラボの買取実績・月別中央値）</h3>

          <div className="bg-white border border-warm-border rounded-xl p-5 my-6 not-prose">
            <p className="text-sm font-bold text-ink mb-3">竹鶴17年（箱あり）の買取実績の月次推移（ストックラボ掲示・2024年1月〜2026年12月）</p>
            <p className="text-[12px] text-warm-gray mb-2">2024年1月から2026年12月までのうち、買取実績のある29か月の値です（実績の無い月は飛ばしています）。期間内の最高は 29,700円（2024年4月）、最低は 19,500円（2025年5月）で、2026年12月は 28,000円 です。</p>
            <svg viewBox="0 0 640 205" role="img" aria-label="竹鶴17年の買取店掲示価格の月次推移グラフ" className="w-full h-auto">
              <line x1="70" y1="30.0" x2="622" y2="30.0" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="64" y="33.5" fontSize="10" fill="#807565" textAnchor="end">29,700</text>
              <line x1="70" y1="95.0" x2="622" y2="95.0" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="64" y="98.5" fontSize="10" fill="#807565" textAnchor="end">24,600</text>
              <line x1="70" y1="160.0" x2="622" y2="160.0" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="64" y="163.5" fontSize="10" fill="#807565" textAnchor="end">19,500</text>
              <polyline points="70.0,102.6 85.8,59.3 101.5,128.1 117.3,30.0 133.1,70.8 148.9,70.8 211.9,77.2 227.7,89.9 259.3,102.6 275.0,153.6 290.8,153.6 306.6,70.8 322.3,160.0 369.7,70.8 385.4,74.6 401.2,64.4 417.0,64.4 432.7,64.4 448.5,64.4 464.3,77.2 480.1,77.2 495.8,83.5 511.6,58.0 527.4,153.6 543.1,77.2 558.9,77.2 590.5,114.1 606.2,77.2 622.0,51.7" fill="none" stroke="#C9923D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="70.0" cy="102.6" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年1月: 24,000円</title></circle>
              <circle cx="85.8" cy="59.3" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年2月: 27,400円</title></circle>
              <circle cx="101.5" cy="128.1" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年3月: 22,000円</title></circle>
              <circle cx="117.3" cy="30.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年4月: 29,700円</title></circle>
              <circle cx="133.1" cy="70.8" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年5月: 26,500円</title></circle>
              <circle cx="148.9" cy="70.8" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年6月: 26,500円</title></circle>
              <circle cx="211.9" cy="77.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年10月: 26,000円</title></circle>
              <circle cx="227.7" cy="89.9" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年11月: 25,000円</title></circle>
              <circle cx="259.3" cy="102.6" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年1月: 24,000円</title></circle>
              <circle cx="275.0" cy="153.6" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年2月: 20,000円</title></circle>
              <circle cx="290.8" cy="153.6" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年3月: 20,000円</title></circle>
              <circle cx="306.6" cy="70.8" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年4月: 26,500円</title></circle>
              <circle cx="322.3" cy="160.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年5月: 19,500円</title></circle>
              <circle cx="369.7" cy="70.8" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年8月: 26,500円</title></circle>
              <circle cx="385.4" cy="74.6" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年9月: 26,200円</title></circle>
              <circle cx="401.2" cy="64.4" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年10月: 27,000円</title></circle>
              <circle cx="417.0" cy="64.4" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年11月: 27,000円</title></circle>
              <circle cx="432.7" cy="64.4" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年12月: 27,000円</title></circle>
              <circle cx="448.5" cy="64.4" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年1月: 27,000円</title></circle>
              <circle cx="464.3" cy="77.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年2月: 26,000円</title></circle>
              <circle cx="480.1" cy="77.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年3月: 26,000円</title></circle>
              <circle cx="495.8" cy="83.5" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年4月: 25,500円</title></circle>
              <circle cx="511.6" cy="58.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年5月: 27,500円</title></circle>
              <circle cx="527.4" cy="153.6" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年6月: 20,000円</title></circle>
              <circle cx="543.1" cy="77.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年7月: 26,000円</title></circle>
              <circle cx="558.9" cy="77.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年8月: 26,000円</title></circle>
              <circle cx="590.5" cy="114.1" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年10月: 23,100円</title></circle>
              <circle cx="606.2" cy="77.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年11月: 26,000円</title></circle>
              <circle cx="622.0" cy="51.7" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年12月: 28,000円</title></circle>
              <text x="70.0" y="192" fontSize="10" fill="#807565" textAnchor="middle">2024年1月</text>
              <text x="385.4" y="192" fontSize="10" fill="#807565" textAnchor="middle">2025年9月</text>
              <text x="622.0" y="192" fontSize="10" fill="#807565" textAnchor="middle">2026年12月</text>
              
            </svg>
            <p className="text-[12px] text-ink leading-relaxed mt-2">2024年1月 24,000円 → 2026年12月 28,000円（期間中の最高 29,700円・最低 19,500円）。</p>
            <details className="mt-2 text-[12px] text-warm-gray">
              <summary className="cursor-pointer">月別の数値を表で見る（29か月）</summary>
              <table className="mt-2"><tbody><tr><td className="py-1 pr-4">2024年1月</td><td className="py-1 text-right">24,000円</td></tr><tr><td className="py-1 pr-4">2024年2月</td><td className="py-1 text-right">27,400円</td></tr><tr><td className="py-1 pr-4">2024年3月</td><td className="py-1 text-right">22,000円</td></tr><tr><td className="py-1 pr-4">2024年4月</td><td className="py-1 text-right">29,700円</td></tr><tr><td className="py-1 pr-4">2024年5月</td><td className="py-1 text-right">26,500円</td></tr><tr><td className="py-1 pr-4">2024年6月</td><td className="py-1 text-right">26,500円</td></tr><tr><td className="py-1 pr-4">2024年10月</td><td className="py-1 text-right">26,000円</td></tr><tr><td className="py-1 pr-4">2024年11月</td><td className="py-1 text-right">25,000円</td></tr><tr><td className="py-1 pr-4">2025年1月</td><td className="py-1 text-right">24,000円</td></tr><tr><td className="py-1 pr-4">2025年2月</td><td className="py-1 text-right">20,000円</td></tr><tr><td className="py-1 pr-4">2025年3月</td><td className="py-1 text-right">20,000円</td></tr><tr><td className="py-1 pr-4">2025年4月</td><td className="py-1 text-right">26,500円</td></tr><tr><td className="py-1 pr-4">2025年5月</td><td className="py-1 text-right">19,500円</td></tr><tr><td className="py-1 pr-4">2025年8月</td><td className="py-1 text-right">26,500円</td></tr><tr><td className="py-1 pr-4">2025年9月</td><td className="py-1 text-right">26,200円</td></tr><tr><td className="py-1 pr-4">2025年10月</td><td className="py-1 text-right">27,000円</td></tr><tr><td className="py-1 pr-4">2025年11月</td><td className="py-1 text-right">27,000円</td></tr><tr><td className="py-1 pr-4">2025年12月</td><td className="py-1 text-right">27,000円</td></tr><tr><td className="py-1 pr-4">2026年1月</td><td className="py-1 text-right">27,000円</td></tr><tr><td className="py-1 pr-4">2026年2月</td><td className="py-1 text-right">26,000円</td></tr><tr><td className="py-1 pr-4">2026年3月</td><td className="py-1 text-right">26,000円</td></tr><tr><td className="py-1 pr-4">2026年4月</td><td className="py-1 text-right">25,500円</td></tr><tr><td className="py-1 pr-4">2026年5月</td><td className="py-1 text-right">27,500円</td></tr><tr><td className="py-1 pr-4">2026年6月</td><td className="py-1 text-right">20,000円</td></tr><tr><td className="py-1 pr-4">2026年7月</td><td className="py-1 text-right">26,000円</td></tr><tr><td className="py-1 pr-4">2026年8月</td><td className="py-1 text-right">26,000円</td></tr><tr><td className="py-1 pr-4">2026年10月</td><td className="py-1 text-right">23,100円</td></tr><tr><td className="py-1 pr-4">2026年11月</td><td className="py-1 text-right">26,000円</td></tr><tr><td className="py-1 pr-4">2026年12月</td><td className="py-1 text-right">28,000円</td></tr></tbody></table>
            </details>
            <p className="text-[11px] text-warm-gray leading-relaxed mt-2">出典: <a href="https://www.stock-lab.com/osake-kaitori/whiskey/taketsuru/taketsuru-age17/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">ストックラボ「竹鶴17年（箱あり）の買取実績」の価格推移グラフ</a>（同ページ掲載のグラフの値を転記）。ストックラボの買取実績にもとづく月ごとの中央値（箱あり・税込換算・グラフの更新日 2027/01/02）であり、実際の買取額を保証するものではありません。</p>
          </div>

          <h3 id="store-records">竹鶴17年の買取実績（各店の公開分・日付付き）</h3>
          <p>各店が自社サイトに掲載している竹鶴17年の買取実績です。実績は、その日にその店舗で買い取った金額であり、ボトルの状態や付属品の有無の記載方法は店舗により異なります（2027年1月2日確認）。</p>

          <p className="text-sm font-bold mt-6">ファイブニーズ</p>
          <ul className="text-sm"><li>2026年10月1日　竹鶴17年　<strong>28,000円</strong></li><li>2025年12月23日　竹鶴17年　<strong>21,000円</strong></li></ul>
          <p className="text-[11px] text-warm-gray">出典: <a href="https://www.sakekaitori.com/whisky/japanese_whiskey/taketsuru_brand/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">ファイブニーズの掲載ページ</a>（竹鶴の買取実績のうち17年）</p>

          <p className="text-sm font-bold mt-6">LINXAS（リンクサス）</p>
          <ul className="text-sm"><li>2026年9月10日　竹鶴17年　<strong>23,000円</strong></li></ul>
          <p className="text-[11px] text-warm-gray">出典: <a href="https://linxas.shop/whiskey/nikka-taketsuru/taketsuru17years/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">LINXAS（リンクサス）の掲載ページ</a>（竹鶴17年の買取実績）</p>

          <p className="text-sm font-bold mt-6">ストックラボ</p>
          <ul className="text-sm"><li>2026年11月1日　竹鶴17年　<strong>〜26,000円</strong></li><li>2025年7月21日　竹鶴17年　<strong>31,000円</strong></li></ul>
          <p className="text-[11px] text-warm-gray">出典: <a href="https://www.stock-lab.com/osake-kaitori/whiskey/taketsuru/taketsuru-age17/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">ストックラボの掲載ページ</a>（竹鶴17年の買取実績）</p>

          <h2 id="state-price">5. 状態別の業界目安（パーセンテージ）</h2>

          <p>竹鶴17年の査定額は、ボトルの状態と付属品の有無により大きく変動します。以下は <strong>業界一般の目安（％）</strong> で、市場相場（Yahoo中央値）を基準とした概算レンジです。<strong>実際の査定額は業者により異なります</strong>ので、最終的な金額は各業者のページでご確認ください。</p>

          {/* State condition gallery (5 images) */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 my-5 not-prose">
            <div className="text-center">
              <div className="relative w-full h-24 sm:h-28 rounded-lg overflow-hidden">
                <Image src="/images/state-perfect.png" alt="未開封・付属品完備" fill sizes="200px" className="object-cover" />
              </div>
              <p className="text-[10px] text-warm-gray mt-1">未開封<br/>付属品完備</p>
            </div>
            <div className="text-center">
              <div className="relative w-full h-24 sm:h-28 rounded-lg overflow-hidden">
                <Image src="/images/state-no-box.png" alt="未開封・箱なし" fill sizes="200px" className="object-cover" />
              </div>
              <p className="text-[10px] text-warm-gray mt-1">未開封<br/>箱なし</p>
            </div>
            <div className="text-center">
              <div className="relative w-full h-24 sm:h-28 rounded-lg overflow-hidden">
                <Image src="/images/state-label-dirty.png" alt="ラベル汚れ" fill sizes="200px" className="object-cover" />
              </div>
              <p className="text-[10px] text-warm-gray mt-1">ラベル<br/>軽度汚れ</p>
            </div>
            <div className="text-center">
              <div className="relative w-full h-24 sm:h-28 rounded-lg overflow-hidden">
                <Image src="/images/state-low-liquid.png" alt="液面減少" fill sizes="200px" className="object-cover" />
              </div>
              <p className="text-[10px] text-warm-gray mt-1">液面<br/>減少</p>
            </div>
            <div className="text-center">
              <div className="relative w-full h-24 sm:h-28 rounded-lg overflow-hidden">
                <Image src="/images/state-opened.png" alt="開封済み" fill sizes="200px" className="object-cover" />
              </div>
              <p className="text-[10px] text-warm-gray mt-1">開封済み</p>
            </div>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>状態</th><th>付属品</th><th>業界目安（市場相場対比）</th><th>概算額（中央値基準）</th></tr>
              </thead>
              <tbody>
                <tr><td>未開封・付属品完備</td><td>箱・冊子・カートン揃い</td><td>市場相場の95〜100%程度</td><td><strong>約29,050〜30,580円</strong></td></tr>
                <tr><td>未開封・箱なし</td><td>ラベル良好</td><td>市場相場の80〜90%程度</td><td><strong>約24,460〜27,520円</strong></td></tr>
                <tr><td>未開封・冊子なし</td><td>外箱あり</td><td>市場相場の85〜95%程度</td><td><strong>約25,990〜29,050円</strong></td></tr>
                <tr><td>未開封・ラベル軽度汚れ</td><td>付属あり</td><td>市場相場の75〜88%程度</td><td><strong>約22,940〜26,910円</strong></td></tr>
                <tr><td>未開封・ラベル損傷</td><td>付属あり</td><td>市場相場の60〜75%程度</td><td><strong>約18,350〜22,940円</strong></td></tr>
                <tr><td>未開封・液面減少</td><td>やや進行</td><td>市場相場の55〜70%程度</td><td><strong>約16,820〜21,410円</strong></td></tr>
                <tr><td>開封済み・9割以上残</td><td>付属あり</td><td>市場相場の30〜40%程度</td><td><strong>約9,170〜12,230円</strong></td></tr>
                <tr><td>開封済み・半分以下残</td><td>付属あり</td><td>市場相場の15〜25%程度</td><td><strong>約4,590〜7,640円</strong></td></tr>
              </tbody>
            </table>
          </div>

          <p>未開封・付属品完備（箱・冊子・カートン揃い）を基準（100%）として、各状態の業界一般の目安は概ね上記の通りです。概算額は実勢中央値に各％を乗じた<strong>目安</strong>であり、<strong>業者により評価基準が異なる</strong>ため実際の査定額とは差が生じます。査定時には、業者が以下の要素を総合的に判断します。</p>

          <ul>
            <li>ボトル本体の傷・汚れ</li>
            <li>ラベルの褪色・破れ・汚れ</li>
            <li>キャップ・封蝋・ホログラムの状態</li>
            <li>液面の高さ（目減りの度合い）</li>
            <li>外箱・冊子・カートンの有無と状態</li>
            <li>製造ロット・ボトリング年代</li>
            <li>付属の保証書・購入レシート</li>
          </ul>

          <h3 id="hako-nashi-souba">竹鶴17年を箱なし・付属品なしで売る場合の買取相場</h3>

          <p>箱や付属品がない場合の目安です。未開封・箱なし（ラベル良好）の場合、業界一般の目安は<strong>市場相場の80〜90%程度（約24,460〜27,520円）</strong>です。外箱・冊子の揃った完品と比べて1〜2割の減額が目安のため、<strong>箱がない場合でも売却は可能です</strong>。</p>

          <ul>
            <li>減額幅は業者の評価基準によって異なります。箱なしの場合は特に<strong>複数業者での相見積もり</strong>が有効です</li>
            <li>冊子・カートンなど<strong>一部の付属品が残っている場合は、あわせて査定に出してください</strong>（一部でも評価の対象になります）</li>
            <li>詳しくは<Link href="/articles/taketsuru-17-hako-nashi/" className="text-amber-dark hover:underline">竹鶴17年を箱なしで売る場合の解説</Link>をご覧ください</li>
          </ul>

          <h2 id="price-reasons">6. 竹鶴17年の価格を左右する要因</h2>

          <p>竹鶴17年の二次流通価格を左右する主な要因は、次の4つです。</p>

          <ol>
            <li><strong>需給バランスと供給制限</strong> — 17年熟成の銘柄は供給量が限られており、需要が拡大すると価格が上昇しやすい傾向があります</li>
            <li><strong>為替レートの影響</strong> — 円安の局面では海外の購入者の購買力が高まり、国内相場も連動して上昇する傾向があります</li>
            <li><strong>ニッカの国際的評価</strong> — World Whiskies Awards、ISC等の品評会での評価は、国際的な需要に影響します</li>
            <li><strong>季節要因・贈答需要</strong> — 年末年始・お中元・お歳暮の時期に需要が高まり、相場が上昇する傾向があります</li>
          </ol>

          <p>売却の時期は、上記の要因と市場の動向を確認したうえでご判断ください。将来の価格は保証されるものではありません。</p>

          <h2 id="auction">7. オークション落札データ</h2>

          <div className="relative w-full h-[200px] md:h-[260px] rounded-xl overflow-hidden mb-5 not-prose">
            <Image src="/images/auction-scene.png" alt="ウイスキーのオークションのイメージ" fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-peat/30 to-transparent" />
          </div>

          <p>PeatBid の相場は、ヤフオクの落札結果を銘柄ごとに毎週集計した中央値です。海外オークションの落札結果は、相場の集計には使用していません（<Link href="/methodology/" className="text-amber-dark underline hover:text-burgundy">算出方法</Link>）。海外オークションの結果をお調べになる場合は、各オークション会社の公式サイトをご確認ください。</p>

          <p>PeatBid がヤフオク落札中央値の週次集計を始めた 2026-05-25 時点の竹鶴17年は <strong>32,999円</strong>（n=276）、最新の 2026-12-28 は <strong>30,580円</strong>（n=264）で、この間の変化は <strong>-7.3%</strong> です（出典: PeatBid 集計・<Link href="/methodology/" className="text-amber-dark underline hover:text-burgundy">算出方法</Link>）。集計期間が32週分のため、数年単位の値動きについては、このデータからは判断できません。</p>


          <h2 id="takaku-uru">8. 竹鶴17年を高く売るための7つのポイント</h2>

          <ol>
            <li><strong>外箱・冊子・カートンを揃える</strong> — 付属品の有無により、査定額が10〜20%変動する場合があります。シミ・破れがあると、さらに評価が下がります</li>
            <li><strong>未開封の状態を保つ</strong> — 開封済みの場合、査定額は大幅に下がります（20〜40%）。コレクション目的の場合は開栓しないことをおすすめします</li>
            <li><strong>複数の業者で相見積もりを取る</strong> — 同じボトルでも、業者により数万〜数十万円の差が生じる場合があります。一括査定と専門店の個別査定を組み合わせる方法が有効です</li>
            <li><strong>適切な保管環境を保つ</strong> — 直射日光・蛍光灯を避け、室温15〜20℃で縦置きで保管してください。湿度・温度の急激な変化は避けてください</li>
            <li><strong>売却の時期を検討する</strong> — 年末年始・お中元・お歳暮の時期は高値の傾向があります</li>
            <li><strong>ボトリングの年代を業者に伝える</strong> — 古いラベル・ロット番号は、希少価値として評価される場合があります</li>
            <li><strong>状態を写真で記録する</strong> — 事前に複数の角度から撮影しておくと、業者の比較やトラブルの防止に役立ちます</li>
          </ol>

          <h2 id="fake">9. 竹鶴17年の偽物・贋作の見分け方</h2>

          <p>竹鶴17年のような取引価格の高い銘柄には、贋作・偽造ボトルのリスクがあります。真贋の確認には、以下の5点のチェックが有効です。</p>

          <ol>
            <li><strong>ラベルの印刷品質</strong> — 正規品は文字が鮮明で、色ずれがありません。贋作では、にじみ・かすれ・書体の違いが見られます</li>
            <li><strong>キャップ・封蝋・ホログラム</strong> — サントリーの山崎・響等にはホログラムシールが貼付されています。贋作では光の反射が不均一な場合があります</li>
            <li><strong>液色と液面の状態</strong> — 正規品は均一な琥珀色で、透明感があります。贋作では色むら・濁り・沈殿物が見られる場合があります</li>
            <li><strong>瓶の形状と底面の刻印</strong> — 正規品は底面にロット番号・製造所コードがあります。贋作では刻印がない、または不自然な場合があります</li>
            <li><strong>購入経路の信頼性</strong> — 正規流通店・大手買取業者・海外オークションで購入したものは信頼性が高いと考えられます。個人間取引（メルカリ・ヤフオク）で購入したものは注意が必要です</li>
          </ol>

          <p>疑わしい場合は、お酒の買取専門店に<strong>鑑定査定</strong>を依頼することをおすすめします。</p>

          <h3 id="edition-check">竹鶴17年のエディションの確認方法（ラベルと箱）</h3>
          <p>竹鶴17年は、瓶の形とラベルの種類で店舗の掲示価格が分かれています。査定に出す前に、次の点を確認してください。</p>
          <ul><li><strong>角瓶</strong>: 角ばった瓶に黒いラベル、コルク栓の初期のボトルです。掲示は大黒屋 27,000円・LINXAS 25,000円・買取エリート 〜27,000円です。</li><li><strong>丸瓶の旧ラベル</strong>: 「17」の数字が「竹鶴」の文字の真下にあります。</li><li><strong>丸瓶の新ラベル</strong>: 「17」の数字が「竹鶴」の横にあります。</li><li><strong>受賞記念ラベル・ノンチルフィルタード</strong>: 通常品と別の行で掲示されています（ノンチルフィルタードは LINXAS 50,000円・大黒屋 40,000円）。ラベルの表記を確認してください。</li></ul>
          <p>出典: <a href="https://www.stock-lab.com/osake-kaitori/whiskey/taketsuru/taketsuru-age17/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">ストックラボ</a>・<a href="https://linxas.shop/whiskey/nikka-taketsuru/taketsuru17years/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">LINXAS</a>・<a href="https://kaitori.e-daikoku.com/liquor/whisky/taketsuru/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">大黒屋</a>（2027-01-02確認）。判別できない場合は、正面・背面・キャップ・箱の写真を添えて査定を依頼してください。</p>

          <h2 id="partners">10. おすすめ買取業者3社の詳細レビュー</h2>

          <p>PeatBid編集部が、竹鶴17年と同じ価格帯の銘柄に対応している買取業者を選定しました。それぞれ得意とする領域が異なるため、目的に応じてご利用ください。</p>

          {/* Comparison table */}
          <div className="table-wrapper not-prose mb-6">
            <table className="w-full text-xs sm:text-sm">
              <thead>
                <tr>
                  <th>業者</th>
                  <th>得意領域</th>
                  <th>査定スピード（各社公式・2026年10月16日確認）</th>
                  <th>査定額傾向</th>
                  <th>手数料</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>ヒカカク！</strong></td><td>一括査定（最大20社）</td><td>査定結果メールは最短1日</td><td>★★★★★</td><td>無料</td></tr>
                <tr><td><strong>バイセル</strong></td><td>大手の安心感</td><td>出張は最短即日訪問・その場で査定</td><td>★★★★</td><td>無料</td></tr>
                <tr><td><strong>リカスタ</strong></td><td>宅配買取</td><td>査定の連絡は1営業日以内（本数により2営業日以上）</td><td>★★★★</td><td>無料</td></tr>
              </tbody>
            </table>
          </div>

          {/* Decision flowchart */}
          <div className="bg-cream/40 border border-amber/30 rounded-xl p-5 mb-6 not-prose">
            <p className="font-bold text-base mb-3 text-ink">目的別の業者の選び方</p>
            <ul className="space-y-2 text-sm text-ink/85">
              <li>✓ <strong>複数社の査定額を比較したい</strong> → ヒカカク！で一括査定を依頼し、専門店の個別査定と比較</li>
              <li>✓ <strong>早く現金化したい</strong> → バイセルの出張買取（最短即日の訪問）</li>
              <li>✓ <strong>地方にお住まいの方・宅配で売却したい方</strong> → リカスタの宅配買取</li>
              <li>✓ <strong>希少銘柄を専門家に査定してほしい</strong> → お酒の買取専門店の個別査定</li>
              <li>✓ <strong>大手の業者に依頼したい</strong> → バイセル（東証グロース上場）</li>
            </ul>
          </div>

          <div className="not-prose">
          <div className="bg-white border border-warm-border rounded-xl p-5 mb-4">
            <div className="flex items-baseline justify-between mb-2">
              <h3 className="font-display text-xl font-semibold text-ink !border-l-0 !pl-0 !mt-0">1位: ヒカカク！</h3>
              <span className="text-xs text-amber-dark tracking-wider">一括査定</span>
            </div>
            <div dangerouslySetInnerHTML={{ __html: `<p>ヒカカク！は、最大20社の買取業者に一括で見積もりを依頼できる比較サービスです。希少銘柄ほど業者間の査定差が大きくなるため、<strong>相場の把握</strong>を目的とした利用に適しています。</p>` }} />
            <p className="text-sm font-bold mt-3 mb-2 text-ink">主な強み</p>
            <ul className="text-sm text-warm-gray list-disc list-inside"><li>最大20社から一括査定（公式）</li><li>査定は無料で、査定額に納得できない場合は買取を依頼する必要はありません</li><li>ウイスキー・洋酒・ブランデーに対応</li></ul>
            <div dangerouslySetInnerHTML={{ __html: `<p>おすすめの方: <strong>複数社の査定額を比較したい方</strong> / 初めて売却する方</p>` }} className="mt-2 text-sm" />
            <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="amber-cta inline-block mt-3 px-5 py-2 rounded-lg text-sm">ヒカカク！の無料査定を申し込む →</a>
          </div>
          <div className="bg-white border border-warm-border rounded-xl p-5 mb-4">
            <div className="flex items-baseline justify-between mb-2">
              <h3 className="font-display text-xl font-semibold text-ink !border-l-0 !pl-0 !mt-0">2位: バイセル</h3>
              <span className="text-xs text-amber-dark tracking-wider">出張/店頭/宅配</span>
            </div>
            <div dangerouslySetInnerHTML={{ __html: `<p>東証グロース上場のBuySell Technologiesが運営。累計買取点数4,800万点以上（2015〜2025年の合計・公式）の買取大手で、お酒・ウイスキーの買取に対応しています。<strong>大手の業者に出張買取を依頼したい場合</strong>に適しています。</p>` }} />
            <p className="text-sm font-bold mt-3 mb-2 text-ink">主な強み</p>
            <ul className="text-sm text-warm-gray list-disc list-inside"><li>東証グロース上場企業が運営</li><li>出張・店頭・宅配の3つの方式に対応</li><li>テレビCMを放映している大手</li></ul>
            <div dangerouslySetInnerHTML={{ __html: `<p>おすすめの方: <strong>大手の業者に依頼したい方</strong></p>` }} className="mt-2 text-sm" />
            <a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.1195.3067&dna=48268" target="_blank" rel="nofollow noopener sponsored" className="amber-cta inline-block mt-3 px-5 py-2 rounded-lg text-sm">バイセルの無料査定を申し込む →</a><img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.1195.3067&dna=48268" width={1} height={1} alt="" style={{ border: "none" }} />
          </div>
          <div className="bg-white border border-warm-border rounded-xl p-5 mb-4">
            <div className="flex items-baseline justify-between mb-2">
              <h3 className="font-display text-xl font-semibold text-ink !border-l-0 !pl-0 !mt-0">3位: リカスタ</h3>
              <span className="text-xs text-amber-dark tracking-wider">宅配/出張/店頭</span>
            </div>
            <div dangerouslySetInnerHTML={{ __html: `<p>宅配・出張・店頭で買取を受け付けているお酒の買取サービスです。<strong>店舗に行く時間がない方・地方にお住まいの方</strong>に適しています。査定料・キャンセル料は無料です。</p>` }} />
            <p className="text-sm font-bold mt-3 mb-2 text-ink">主な強み</p>
            <ul className="text-sm text-warm-gray list-disc list-inside"><li>全国から宅配買取を受付</li><li>査定料・キャンセル料は無料</li><li>送料・梱包キットは無料</li></ul>
            <div dangerouslySetInnerHTML={{ __html: `<p>おすすめの方: <strong>宅配で売却したい方</strong> / 地方にお住まいの方</p>` }} className="mt-2 text-sm" />
            <a href="https://www.licasta.com/" target="_blank" rel="noopener noreferrer nofollow" className="amber-cta inline-block mt-3 px-5 py-2 rounded-lg text-sm">リカスタの無料査定を申し込む →</a>
          </div>
          </div>

          <h2 id="process">11. 売却プロセス5ステップ</h2>

          <p>竹鶴17年を売却する際の標準的な流れを、5つのステップにまとめました。</p>

          <ol>
            <li><strong>状態確認・付属品の準備</strong> — ボトル本体の状態を確認し、外箱・冊子・カートン等の付属品を揃えます</li>
            <li><strong>相場の確認</strong> — 当サイトなどで現在の相場を確認し、お持ちのボトルの目安価格を把握します</li>
            <li><strong>複数の業者への見積もり依頼</strong> — ヒカカク！の一括査定で3〜5社、お酒の買取専門店に個別で2〜3社、合計5〜8社から見積もりを取得します</li>
            <li><strong>査定額の比較・業者の選定</strong> — 査定額だけでなく、手数料・キャンセル料・送料・支払い方法を含めて判断します</li>
            <li><strong>売却契約・入金の確認</strong> — 売却契約後、店頭買取では即日現金、宅配買取では1〜3営業日での銀行振込が一般的です</li>
          </ol>

          <p>全体の所要期間は<strong>1〜2週間</strong>が目安です。</p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-6 my-8 not-prose">
            <h3 className="font-bold text-base mb-3 text-center">竹鶴17年の無料一括査定のご案内</h3>
            <p className="text-sm text-warm-gray text-center mb-4">複数の業者の査定額を比較できます。査定料・キャンセル料は無料です。</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="amber-cta block text-center text-sm py-3 rounded-lg">ヒカカク！で一括査定</a>
              <a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.1195.3067&dna=48268" target="_blank" rel="nofollow noopener sponsored" className="block bg-peat text-cream text-center text-sm font-bold py-3 rounded-lg hover:bg-peat-light transition-colors">バイセルで売却</a><img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.1195.3067&dna=48268" width={1} height={1} alt="" style={{ border: "none" }} />
              <a href="https://www.licasta.com/" target="_blank" rel="noopener noreferrer nofollow" className="block bg-cream border border-amber text-amber-dark text-center text-sm font-bold py-3 rounded-lg hover:bg-gold-bg transition-colors">リカスタで宅配買取</a>
            </div>
          </div>

          <h2 id="faq">12. 竹鶴17年に関するよくある質問</h2>

          <div className="space-y-3 not-prose">
            {[{ q: '竹鶴17年の市場相場はいくらですか？', a: '竹鶴17年の市場相場は30,580円（Yahoo Auctions 過去180日の落札中央値、サンプル数 n=264、取得日 2026-12-28）。業者の買取査定額は各社の在庫状況・キャンペーン・状態評価により変動するため、最新の査定額は LINXAS / バイセル / 福ちゃん など各業者のページで直接ご確認ください。' }, { q: '竹鶴17年の買取価格は店舗によって異なりますか？', a: '異なります。2027-01-02 に各店の公開ページで確認した掲示価格は、ファイブニーズ 32,000円（竹鶴 17年（参考買取価格）・日付表記なし更新）、LINXAS（リンクサス） 31,000円／27,000円（竹鶴17年・2026-12-29更新）、ストックラボ 30,000円〜31,000円（竹鶴 17年・2026-12-31更新）、大黒屋 30,000円／26,000円（竹鶴 17年 ピュアモルト・2026-12-29更新）、キングラムリカー 30,000円（竹鶴 17年・2026-12-29更新）、買取虎福 28,000円（竹鶴17年・2026-12-15更新）でした。ボトルの仕様や付属品、店舗の在庫状況によっても変わるため、売却前に複数の店舗で査定を受けて比較してください。' }, { q: '竹鶴17年を高く売るコツは？', a: '(1)外箱・冊子・カートン等の付属品を揃える、(2)未開封のまま売る、(3)複数の業者で相見積もりを取る、(4)直射日光を避けて縦置きで保管する、(5)売却の時期を年末年始・お中元の時期に合わせる、の5点が基本です。' }, { q: '開封済みの竹鶴17年でも買取できますか？', a: 'はい、買取の対象となる場合があります。業界一般の目安として、残量9割以上の場合は市場相場の30〜40%程度、半分以下では大幅な減額となる傾向があります（評価基準は業者により異なります）。蓋が確実に閉まっており、ラベル・付属品の状態が良好であれば、査定額が高くなる傾向があります。実際の査定額は各業者のページでご確認ください。' }, { q: '竹鶴17年は箱なしでも買取してもらえますか？', a: 'はい、買取可能です。未開封・箱なし（ラベル良好）の業界一般の目安は市場相場の80〜90%程度（約24,460〜27,520円）で、完品と比べて1〜2割の減額が目安です。冊子やカートンが一部でも残っている場合は、あわせて査定に出すと評価の対象になります。減額幅は業者により異なるため、箱なしの場合は特に複数社での相見積もりをおすすめします。' }, { q: '竹鶴17年に偽物・贋作はありますか？', a: '高額銘柄ほど贋作のリスクが高くなります。**ラベルの印刷品質・キャップとホログラム・液色・瓶の刻印・購入経路の信頼性**の5点で確認します。疑わしい場合は、お酒の買取に関する専門知識を持つ業者に鑑定査定をご依頼ください。' }, { q: '竹鶴17年の保管方法は？', a: '(1)直射日光・蛍光灯を避ける、(2)室温15〜20℃・湿度50〜70%を保つ、(3)縦置きで保管する（横置きはコルクの劣化につながります）、(4)外箱に入れて保管する、(5)振動の少ない場所に置く、の5点が基本です。長期保有の場合は、保険への加入もご検討ください。' }, { q: '竹鶴17年は税金がかかりますか？', a: '年間の売却益が50万円を超え、給与所得者の場合に他の所得と合わせて20万円を超えると、譲渡所得として確定申告が必要です。保有期間5年超の場合、長期譲渡所得として課税対象額が1/2に軽減されます。' }, { q: '竹鶴17年は箱なしだといくら下がりますか？', a: '2027-01-02 に確認した掲示価格では、大黒屋が箱あり 30,000円・箱なし 26,000円、LINXAS が箱あり 31,000円・箱なし 27,000円 で、どちらも差は 4,000円 です。' }, { q: '竹鶴17年の角瓶やノンチルフィルタードの買取価格はいくらですか？', a: '2027-01-02 に確認した掲示価格は、角瓶が 大黒屋 27,000円・LINXAS 25,000円・買取エリート 〜27,000円、ノンチルフィルタードが LINXAS 50,000円・大黒屋 40,000円・買取エリート 〜39,000円 です。' }, { q: '竹鶴17年を売る時期はいつがよいですか？', a: '需要が高まる**年末年始・お中元・お歳暮の時期**は高値の傾向があります。また、終売・休売の報道直後にプレミア価格が上昇する場合もあります。' }, { q: '竹鶴17年と他の銘柄は、どちらを先に売るべきですか？', a: '市場の流動性・価格の安定性・ご自身の保有目的を踏まえてご判断ください。希少度が高い銘柄ほど長期保有でプレミア価格が付く傾向があるため、**急ぎでなければ希少銘柄は保有を続け、流通量の多い銘柄から先に売却する**方法があります。' }].map((faq) => (
              <details key={faq.q} className="bg-white border border-warm-border rounded-xl overflow-hidden">
                <summary className="flex items-center justify-between p-5 font-medium text-sm">
                  <span>{faq.q}</span>
                  <svg className="w-5 h-5 text-warm-gray flex-shrink-0 ml-4 faq-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5 text-sm text-warm-gray leading-relaxed" dangerouslySetInnerHTML={{ __html: faq.a.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>') }} />
              </details>
            ))}
          </div>

          <h2>竹鶴17年に関するその他の解説</h2>
          <p>竹鶴17年に関するテーマ別の解説は、以下のページをご覧ください。</p>
          <ul>
              <li><Link href="/articles/taketsuru-17-takaku-uru/" className="text-amber-dark hover:underline">竹鶴17年の高価売却のポイント</Link></li>
              <li><Link href="/articles/taketsuru-17-nisemono-mikata/" className="text-amber-dark hover:underline">竹鶴17年の偽物の見分け方</Link></li>
              <li><Link href="/articles/taketsuru-17-ranking/" className="text-amber-dark hover:underline">竹鶴17年の買取業者ランキング</Link></li>
              <li><Link href="/articles/taketsuru-17-rekishi/" className="text-amber-dark hover:underline">竹鶴17年の歴史と特徴</Link></li>
              <li><Link href="/articles/taketsuru-17-kihaku/" className="text-amber-dark hover:underline">竹鶴17年の希少性・投資価値</Link></li>
              <li><Link href="/articles/taketsuru-17-auction-suii/" className="text-amber-dark hover:underline">竹鶴17年のオークション推移</Link></li>
              <li><Link href="/articles/taketsuru-17-kaifu-zumi/" className="text-amber-dark hover:underline">竹鶴17年の開封済みボトルの買取</Link></li>
              <li><Link href="/articles/taketsuru-17-hako-nashi/" className="text-amber-dark hover:underline">竹鶴17年の箱なしボトルの買取</Link></li>
              <li><Link href="/articles/taketsuru-17-label-yogore/" className="text-amber-dark hover:underline">竹鶴17年のラベル汚れがある場合の査定</Link></li>
          </ul>

          <h2>関連銘柄の買取相場</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
            <Link href="/articles/yamazaki-25-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">関連銘柄</span><p className="text-sm font-bold mt-1">山崎25年 の買取相場</p><p className="text-xs text-warm-gray mt-1">市場相場 864,100円</p></Link>
            <Link href="/articles/hibiki-30-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">関連銘柄</span><p className="text-sm font-bold mt-1">響30年 の買取相場</p><p className="text-xs text-warm-gray mt-1">市場相場 535,125円</p></Link>
            <Link href="/articles/yoichi-20-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">関連銘柄</span><p className="text-sm font-bold mt-1">余市20年 の買取相場</p><p className="text-xs text-warm-gray mt-1">市場相場 250,000円</p></Link>
            <Link href="/articles/taketsuru-25-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">関連銘柄</span><p className="text-sm font-bold mt-1">竹鶴25年 の買取相場</p><p className="text-xs text-warm-gray mt-1">市場相場 198,000円</p></Link>
            <Link href="/articles/yamazaki-18-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">関連銘柄</span><p className="text-sm font-bold mt-1">山崎18年 の買取相場</p><p className="text-xs text-warm-gray mt-1">市場相場 93,011円</p></Link>
            <Link href="/articles/karuizawa-12-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">関連銘柄</span><p className="text-sm font-bold mt-1">軽井沢12年 の買取相場</p><p className="text-xs text-warm-gray mt-1">市場相場 76,998円</p></Link>
          </div>

          <h2>年代指定なし・注目銘柄の買取相場</h2>
          <p>「年代指定なし（ノンエイジ／NV）」で検索されやすい主要銘柄の実勢買取相場です。ジャパニーズ・スコッチの銘柄を対象に、毎週更新しています。</p>
          <ul>
              <li><Link href="/articles/yamazaki-nv-kaitori/" className="text-amber-dark hover:underline">山崎ノンエイジ（NV・年代指定なし）の買取相場</Link></li>
              <li><Link href="/articles/hakushu-nv-kaitori/" className="text-amber-dark hover:underline">白州ノンエイジ（NV・年代指定なし）の買取相場</Link></li>
              <li><Link href="/articles/glenfarclas-105-kaitori/" className="text-amber-dark hover:underline">グレンファークラス105（カスクストレングス・年代指定なし）の買取相場</Link></li>
              <li><Link href="/articles/glenfarclas-nv-kaitori/" className="text-amber-dark hover:underline">グレンファークラスの年代指定なし（NV）の買取相場</Link></li>
              <li><Link href="/articles/springbank-nv-kaitori/" className="text-amber-dark hover:underline">スプリングバンクの年代指定なし（NV）の買取相場</Link></li>
              <li><Link href="/articles/bowmore-nv-kaitori/" className="text-amber-dark hover:underline">ボウモアの年代指定なし（NV）の買取相場</Link></li>
              <li><Link href="/articles/ardbeg-nv-kaitori/" className="text-amber-dark hover:underline">アードベッグの年代指定なし（NV）の買取相場</Link></li>
              <li><Link href="/articles/talisker-nv-kaitori/" className="text-amber-dark hover:underline">タリスカーの年代指定なし（NV）の買取相場</Link></li>
              <li><Link href="/articles/laphroaig-nv-kaitori/" className="text-amber-dark hover:underline">ラフロイグの年代指定なし（NV）の買取相場</Link></li>
              <li><Link href="/articles/glenfiddich-30-kaitori/" className="text-amber-dark hover:underline">グレンフィディック30年の買取相場</Link></li>
              <li><Link href="/articles/glenfiddich-kaitori/" className="text-amber-dark hover:underline">グレンフィディック（年代別の一覧）の買取相場</Link></li>
              <li><Link href="/articles/glenmorangie-kaitori/" className="text-amber-dark hover:underline">グレンモーレンジ（ラインナップ別の一覧）の買取相場</Link></li>
              <li><Link href="/articles/taketsuru-kaitori/" className="text-amber-dark hover:underline">竹鶴（ピュアモルト・12年〜35年の一覧）の買取相場</Link></li>
          </ul>

          <h2>熟成年数の表記がないボトルをお持ちの方へ</h2>
          <p>ラベルに「12年」「25年」などの表記がないボトルは、買取店では「年代指定なし」「ノンエイジ」「NV（ノンヴィンテージ）」と呼ばれ、年数表記のあるボトルとは別に相場が形成されます。銘柄ごとの相場は、以下のページに掲載しています。</p>
          <ul>
              <li><Link href="/articles/yamazaki-nv-kaitori/" className="text-amber-dark hover:underline">山崎の年代指定なし（ノンエイジ／NV）買取相場</Link></li>
              <li><Link href="/articles/hakushu-nv-kaitori/" className="text-amber-dark hover:underline">白州の年代指定なし（ノンエイジ／NV）買取相場</Link></li>
              <li><Link href="/articles/hibiki-nv-kaitori/" className="text-amber-dark hover:underline">響の年代指定なし（ノンエイジ／NV）買取相場</Link></li>
              <li><Link href="/articles/yoichi-nv-kaitori/" className="text-amber-dark hover:underline">余市の年代指定なし（ノンエイジ／NV）買取相場</Link></li>
              <li><Link href="/articles/miyagikyo-nv-kaitori/" className="text-amber-dark hover:underline">宮城峡の年代指定なし（ノンエイジ／NV）買取相場</Link></li>
              <li><Link href="/articles/bowmore-nv-kaitori/" className="text-amber-dark hover:underline">ボウモアの年代指定なし（ノンエイジ／NV）買取相場</Link></li>
              <li><Link href="/articles/ardbeg-nv-kaitori/" className="text-amber-dark hover:underline">アードベッグの年代指定なし（ノンエイジ／NV）買取相場</Link></li>
              <li><Link href="/articles/laphroaig-nv-kaitori/" className="text-amber-dark hover:underline">ラフロイグの年代指定なし（ノンエイジ／NV）買取相場</Link></li>
              <li><Link href="/articles/talisker-nv-kaitori/" className="text-amber-dark hover:underline">タリスカーの年代指定なし（ノンエイジ／NV）買取相場</Link></li>
              <li><Link href="/articles/glenfarclas-nv-kaitori/" className="text-amber-dark hover:underline">グレンファークラスの年代指定なし（ノンエイジ／NV）買取相場</Link></li>
              <li><Link href="/articles/springbank-nv-kaitori/" className="text-amber-dark hover:underline">スプリングバンクの年代指定なし（ノンエイジ／NV）買取相場</Link></li>
              <li><Link href="/articles/taketsuru-pure-kaitori/" className="text-amber-dark hover:underline">竹鶴の年代指定なし（ノンエイジ／NV）買取相場</Link></li>
          </ul>

          <p className="text-xs text-warm-gray mt-8">※本記事の市場相場は Yahoo Auctions 過去180日落札データの中央値（取得日 2026-12-28）です。業者の買取査定額は各社の在庫状況・キャンペーンにより変動するため、最新の査定額は各業者のページでご確認ください。当サイトはアフィリエイト広告（PR）を含みます。</p>
        </article>
      </div>
    </>
  );
}
