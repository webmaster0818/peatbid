import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import MarketPriceCard from "@/components/MarketPriceCard";
import priceData from "@/data/price-history/hibiki-30.json";

export const metadata: Metadata = {
  title: '響30年の買取相場【2026年12月最新】535,125円｜9店の価格比較・新型/旧型/有田焼別',
  description: '響30年の買取相場は535,125円が目安（Yahoo Auctions 過去180日落札中央値ベース）。箱なし・開封済み等の状態別の買取価格の目安、買取業者3社の比較、高く売るためのポイント、贋作のリスクについて解説しています。大黒屋・買取大吉など9店の掲示価格・実績、有田焼/九谷焼、空き瓶、税金も掲載。',
};

function FaqSchema() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{ "@type": "Question", "name": '響30年の市場相場はいくらですか？', "acceptedAnswer": { "@type": "Answer", "text": '響30年の市場相場は535,125円（Yahoo Auctions 過去180日の落札中央値、サンプル数 n=176、取得日 2026-12-28）。業者の買取査定額は各社の在庫状況・キャンペーン・状態評価により変動するため、最新の査定額は LINXAS / バイセル / 福ちゃん など各業者のページで直接ご確認ください。' } }, { "@type": "Question", "name": '響30年の買取価格は店舗によって異なりますか？', "acceptedAnswer": { "@type": "Answer", "text": '異なります。2027-01-01 に各店の公開ページで確認した掲示価格は、LINXAS（リンクサス） 540,000円（響30年 新型 ホログラム緑シール付き・2026-11-29更新）、ファイブニーズ 537,000円（響30年 700ml・2026-11-30更新）、ストックラボ 515,000〜516,000円（響30年 ホログラムシールあり・2026-12-31更新）、リカスタ 530,000円（響 30年 現行品・日付表記なし更新）、大黒屋 515,000円（響 30年 ホログラムシール有 響(QRコード)シール付・2026-12-29更新）、買取大吉 670,000円／640,000円（響 30年 0.7l 43％（種類別参考買取価格相場一覧）・2027-01-01更新）でした。ボトルの仕様や付属品、店舗の在庫状況によっても変わるため、売却前に複数の店舗で査定を受けて比較してください。' } }, { "@type": "Question", "name": '響30年を高く売るコツは？', "acceptedAnswer": { "@type": "Answer", "text": '(1)外箱・冊子・カートン等の付属品を揃える、(2)未開封のまま売る、(3)複数の業者で相見積もりを取る、(4)直射日光を避けて縦置きで保管する、(5)売却の時期を年末年始・お中元の時期に合わせる、の5点が基本です。' } }, { "@type": "Question", "name": '開封済みの響30年でも買取できますか？', "acceptedAnswer": { "@type": "Answer", "text": 'はい、買取の対象となる場合があります。業界一般の目安として、残量9割以上の場合は市場相場の30〜40%程度、半分以下では大幅な減額となる傾向があります（評価基準は業者により異なります）。蓋が確実に閉まっており、ラベル・付属品の状態が良好であれば、査定額が高くなる傾向があります。実際の査定額は各業者のページでご確認ください。' } }, { "@type": "Question", "name": '響30年は箱なしでも買取してもらえますか？', "acceptedAnswer": { "@type": "Answer", "text": 'はい、買取可能です。未開封・箱なし（ラベル良好）の業界一般の目安は市場相場の80〜90%程度（約428,100〜481,610円）で、完品と比べて1〜2割の減額が目安です。冊子やカートンが一部でも残っている場合は、あわせて査定に出すと評価の対象になります。減額幅は業者により異なるため、箱なしの場合は特に複数社での相見積もりをおすすめします。' } }, { "@type": "Question", "name": '響30年に偽物・贋作はありますか？', "acceptedAnswer": { "@type": "Answer", "text": '高額銘柄ほど贋作のリスクが高くなります。**ラベルの印刷品質・キャップとホログラム・液色・瓶の刻印・購入経路の信頼性**の5点で確認します。疑わしい場合は、お酒の買取に関する専門知識を持つ業者に鑑定査定をご依頼ください。' } }, { "@type": "Question", "name": '響30年の保管方法は？', "acceptedAnswer": { "@type": "Answer", "text": '(1)直射日光・蛍光灯を避ける、(2)室温15〜20℃・湿度50〜70%を保つ、(3)縦置きで保管する（横置きはコルクの劣化につながります）、(4)外箱に入れて保管する、(5)振動の少ない場所に置く、の5点が基本です。長期保有の場合は、保険への加入もご検討ください。' } }, { "@type": "Question", "name": '響30年は税金がかかりますか？', "acceptedAnswer": { "@type": "Answer", "text": 'かかる場合があります。国税庁（タックスアンサー No.3105）は、家具・衣服など生活に通常必要な動産の売却は課税しないとする一方、「貴金属や宝石、書画、骨とうなどで、1個または1組の価額が30万円を超えるもの」は除くとしています。ウイスキーがこの「書画、骨とうなど」に当たるかは同ページに記載されていませんが、響30年は1本で30万円を超えて取引されるため、非課税と判断せず確認が必要です。課税される場合は総合課税の譲渡所得で、売却額−(取得費＋譲渡費用)から特別控除50万円（その年の譲渡益の合計から）を引き、保有期間が5年を超える場合は2分の1が課税対象です（No.3152）。給与を1か所から受けている会社員の方は給与・退職所得以外の所得の合計が20万円を超えると確定申告が必要です（No.1900）。個別の判断は税務署・税理士にご確認ください。' } }, { "@type": "Question", "name": '響30年の空き瓶や空箱だけでも売れますか？', "acceptedAnswer": { "@type": "Answer", "text": '店舗により異なります。LINXAS は響30年の空き瓶の買取実績を公開しており、2022-03-10〜2025-09-05 の7件で 2,500円〜20,000円でした（観音開きの空き瓶 20,000円、箱付きの空き瓶 12,000円など）。一方、バイセルは開封済みの響は基本的に買取が難しいとしています。空き瓶の実績を公開している店に事前に確認してください。' } }, { "@type": "Question", "name": '響30年の有田焼・九谷焼ボトルはいくらですか？', "acceptedAnswer": { "@type": "Answer", "text": '陶器ボトルは通常のボトルと別の限定品で、バイセルは有田焼ボトルを〜998,700円（2025年11月時点の上限目安）、買取大吉は有田焼90万〜120万円・九谷焼110万円以上（日付表記なし・記事公開2025-12-31）としています。専門店の響30年のページには陶器ボトルの掲示価格がなく、上記は時点の古い値のため、個別に査定を受けてください。' } }, { "@type": "Question", "name": '響30年を売る時期はいつがよいですか？', "acceptedAnswer": { "@type": "Answer", "text": '需要が高まる**年末年始・お中元・お歳暮の時期**は高値の傾向があります。また、終売・休売の報道直後にプレミア価格が上昇する場合もあります。' } }, { "@type": "Question", "name": '響30年と他の銘柄は、どちらを先に売るべきですか？', "acceptedAnswer": { "@type": "Answer", "text": '市場の流動性・価格の安定性・ご自身の保有目的を踏まえてご判断ください。希少度が高い銘柄ほど長期保有でプレミア価格が付く傾向があるため、**急ぎでなければ希少銘柄は保有を続け、流通量の多い銘柄から先に売却する**方法があります。' } }] }) }} />;
}

const tocItems = [
  { id: "summary", label: "1. 響30年の概要" },
  { id: "distillery", label: "2. 蒸溜所の歴史と特徴" },
  { id: "tasting", label: "3. テイスティングノート" },
  { id: "current-price", label: "4. 現在の市場相場（Yahoo中央値）" },
  { id: "store-prices", label: "4-2. 買取店の掲示価格・推移・定価" },
  { id: "toki-bottle", label: "4-3. 有田焼・九谷焼ボトル" },
  { id: "state-price", label: "5. 状態別の業界目安" },
  { id: "price-reasons", label: "6. 価格を左右する要因" },
  { id: "auction", label: "7. オークション落札データ" },
  { id: "takaku-uru", label: "8. 高く売るための7つのポイント" },
  { id: "fake", label: "9. 偽物・贋作の見分け方" },
  { id: "shinkyu", label: "9-2. 新型・旧型の見分け方" },
  { id: "partners", label: "10. おすすめ買取業者3社" },
  { id: "process", label: "11. 売却プロセス5ステップ" },
  { id: "akibin", label: "11-2. 空き瓶・空箱の買取" },
  { id: "zeikin", label: "11-3. 売ったときの税金" },
  { id: "faq", label: "12. よくある質問" },
];

export default function Hibiki30KaitoriPage() {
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
            <li><span className="text-foreground">響30年</span></li>
          </ol>
        </nav>

        <div className="article-hero mb-8">
          <Image src="/images/heroes/hibiki-30.png" alt="響30年の買取相場" width={1200} height={440} className="w-full h-[220px] object-cover rounded-xl" priority />
          <div className="article-hero-overlay rounded-xl" />
        </div>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">響30年の買取相場と業者比較ガイド【2026年12月】</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: 2027-01-01 / 編集: <Link href="/editorial/" className="text-amber-dark underline hover:text-burgundy">PeatBid編集部</Link>（<Link href="/methodology/" className="text-amber-dark underline hover:text-burgundy">編集ポリシー</Link>）</p>

          <section aria-labelledby="quick-price" className="bg-white border-2 border-amber/40 rounded-xl p-5 mb-8 not-prose">
            <h2 id="quick-price" className="text-lg font-bold text-ink mb-2">響30年の店舗別の買取価格（2027年1月1日確認）</h2>
            <p className="text-sm text-ink mb-3"><strong>響30年（700ml・未開封）の買取価格は、2027年1月1日に確認した5店の掲示で、新型（ホログラムシール付き・箱あり／完品）515,000〜540,000円</strong> です（買取大吉の 0.7l 未使用品は 670,000円）。<strong>ホログラムシールなしは 450,000〜501,000円、付属品の欠けやダメージがあると 450,000〜451,000円</strong>（ストックラボ）と、シールと付属品で価格が分かれます。旧型・観音開き・花鳥風月は別の価格です。11月の確認から、LINXAS・ファイブニーズは上がり、大黒屋・ストックラボは下がりました。各店の掲示に税込・税抜の表記はありません。店ごとの出典リンクは <a href="#store-prices" className="text-amber-dark underline hover:text-burgundy">4-2. 買取店の掲示価格</a>、新型・旧型の見分け方は <a href="#shinkyu" className="text-amber-dark underline hover:text-burgundy">9-2. 新型・旧型の見分け方</a> にあります。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b-2 border-amber/40 text-left text-warm-gray text-xs"><th className="py-2 pr-3">店舗</th><th className="py-2 pr-3 text-right">買取価格（700ml・新型・掲示）</th><th className="py-2">箱・付属品・シールの条件／店舗側の更新日</th></tr></thead>
                <tbody><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">LINXAS（リンクサス）</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">540,000円</td><td className="py-2 text-xs text-warm-gray">新型 ホログラム緑シール付き・箱あり（ホログラム無し 470,000円・旧型 400,000円・観音開き 550,000円・花鳥風月 660,000円）／価格更新日 2026-11-29（観音開きは 2026-12-22、他の行は 2026-09-30）</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">大黒屋</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">515,000円</td><td className="py-2 text-xs text-warm-gray">ホログラムシール有・QRコードシール付・完品（QRコードシール無 495,000円・ホログラムシール無 455,000円・観音開き 金箱 502,000円・欠品有/ダメージ有は問い合わせ）／更新日 2026-12-29</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">リカスタ</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">530,000円</td><td className="py-2 text-xs text-warm-gray">現行品 完備品（QRシールなし 490,000円・ホログラムシールなし 450,000円・金屏風箱 650,000円・ボトルのみは ASK）／日付表記なし</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">ファイブニーズ</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">537,000円</td><td className="py-2 text-xs text-warm-gray">700ml の参考買取価格（箱・シールの区別なし）／2026-11-30更新（10月は 530,000円）</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">ストックラボ</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">515,000〜516,000円</td><td className="py-2 text-xs text-warm-gray">ホログラムシールあり 完品（なし 500,000〜501,000円・付属品欠如 or ダメージあり 450,000〜451,000円）／最終更新 2026-12-31</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">買取大吉</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">670,000円</td><td className="py-2 text-xs text-warm-gray">0.7l 未使用品（中古品 640,000円）。0.75l は 2026年12月 680,000円／2027-01-01 更新</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">バイセル（参考）</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">〜391,000円</td><td className="py-2 text-xs text-warm-gray">現行品の上限の目安（旧ボトル・観音開き 〜467,500円）／2025年11月時点＝他店より古い値</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">一括査定の公開記録（参考）</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">525,000〜570,000円</td><td className="py-2 text-xs text-warm-gray">ウリドキで公開されている響30年の査定1件（2026-03-21 依頼・新品・愛知県）。4社の査定 570,000／533,000／532,000／525,000円</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">参考: ヤフオク落札中央値（個人間の取引）</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">535,125円</td><td className="py-2 text-xs text-warm-gray">PeatBid 集計・取得日 2026-12-28・毎週更新（店舗の買取額ではありません）</td></tr></tbody>
              </table>
            </div><p className="text-xs text-warm-gray mt-2 mb-4" data-pr="uridoki"><span className="inline-block border border-warm-border rounded px-1 mr-1">PR</span>複数の買取店の査定額を比べたい方は、一括査定サービスの<img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.5221.12400&dna=145873" width={1} height={1} alt="" style={{ border: "none" }} /><a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.5221.12400&dna=145873" rel="nofollow noopener sponsored" target="_blank" className="text-amber-dark underline">ウリドキ</a>から依頼できます（査定額は店・ボトルの状態により異なります）。</p><p className="text-xs text-warm-gray -mt-2 mb-4">ウリドキの仕組み・注意点と、当サイトが記事で引いた査定記録の一覧は <Link href="/articles/uridoki-sake-kaitori-kuchikomi/" className="text-amber-dark underline">ウリドキのお酒買取の口コミ・評判</Link> にまとめています。</p>
            <p className="text-[12px] text-warm-gray leading-relaxed mt-3">PeatBid編集部が 2027-01-01 に各店の掲載ページで確認した値です（店舗側の更新日は各ページの記載）。JOYLAB は掲示価格が買取実績（2026年9月11日・名古屋店 525,000円）のため、表に入れず 4-2 に掲載しています。掲示価格は未開封・状態良好を前提にした参考額で、実際の買取額は査定で決まります。</p>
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

          <h2 id="summary">1. 響30年の概要</h2>

          <p>響30年はジャパニーズウイスキーの代表的な銘柄の一つで、サントリーが手がける30年熟成のボトルです。響30年。ジャパニーズウイスキーの最高峰の一本。</p>

          

          <div className="bg-cream/40 border border-amber/40 rounded-xl p-4 my-5 not-prose">
            <p className="text-sm text-ink">🔀 年代表記のない「響」（Japanese Harmony等のNV）をお探しの方はこちら → <Link href="/articles/hibiki-nv-kaitori/" className="text-amber-dark underline font-bold">響ノンエイジの買取相場ガイド</Link></p>
          </div>


          <p>本記事の市場相場は <strong>Yahoo Auctions 過去180日の落札データを集計した中央値</strong>（IQR外れ値除去後）に基づきます。響30年は希少度<strong>ウルトラ</strong>クラスに分類しています。極めて希少な長期熟成銘柄です。流通量が限られており、主な購入層は富裕層やコレクターです。</p>

          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><td><strong>カテゴリ</strong></td><td>ジャパニーズウイスキー</td></tr>
                <tr><td><strong>蒸溜所/メーカー</strong></td><td>サントリー</td></tr>
                <tr><td><strong>熟成年数</strong></td><td>30年熟成</td></tr>
                <tr><td><strong>アルコール度数</strong></td><td>43%</td></tr>
                <tr><td><strong>容量</strong></td><td>700ml</td></tr>
                <tr><td><strong>希少度</strong></td><td>ウルトラ</td></tr>
                <tr><td><strong>市場相場（Yahoo中央値）</strong></td><td><strong>535,125円</strong></td></tr>
              </tbody>
            </table>
          </div>

          <h2 id="distillery">2. サントリーの歴史と特徴</h2>

          <div className="relative w-full h-[200px] md:h-[260px] rounded-xl overflow-hidden mb-5 not-prose">
            <Image src="/images/distillery-japanese.png" alt="サントリーの蒸溜所イメージ" fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" />
          </div>

          <p>1899年創業のサントリーホールディングスは、日本最大のウイスキーメーカーです。山崎・白州・知多の3つの蒸溜所を運営し、響をはじめとするブレンデッドウイスキーで国際的な評価を得ています。</p>

          <p>サントリーのジャパニーズウイスキーは、二次流通市場で継続的に取引されています。蒸溜所の歴史と製法は、響30年のような銘柄の市場価値に影響しています。</p>

          <p>同じ蒸溜所の他の銘柄や同年代の銘柄と比べることで、響30年の市場における位置付けを確認できます。他のグレード・他の蒸溜所の銘柄は、ページ下部の関連銘柄のリンクからご覧いただけます。</p>

          <h2 id="tasting">3. テイスティングノート</h2>

          <p>響30年の味わいは、熟成期間中に樽から溶け出した成分と、サントリーの蒸溜技術によって形成されています。</p>

          <p>シェリー樽由来のドライフルーツケーキ、ダークチョコレート、煙草の葉、ミズナラ樽由来のオリエンタルな香りがあります。複雑な味わいで、長いフィニッシュが続きます。</p>

          <p>飲用ではなくコレクション・投資目的で保有する場合は、開栓せずに保管することが価値を保つための基本です。開栓すると、香味の揮発と空気との接触による酸化が進み、二次流通市場での評価が大きく下がります。</p>

          <h2 id="current-price">4. 現在の市場相場（Yahoo中央値）</h2>

          <p>響30年の市場相場は、本記事冒頭の <strong>市場相場カード</strong> に記載の通り <strong>535,125円</strong> です。これは Yahoo Auctions の過去180日の落札データから IQR 外れ値を除去した上で算出した中央値（n=176件）であり、特定の業者の買取価格ではなく、二次流通市場の実勢値を反映しています。</p>

          <div className="bg-white border border-warm-border rounded-xl p-5 my-6 not-prose">
            <p className="text-sm font-bold text-ink mb-3">響30年の買取相場 直近12週の推移（ヤフオク落札中央値・毎週更新）</p>
            <svg viewBox="0 0 640 210" role="img" aria-label="響30年のヤフオク落札中央値の週次推移グラフ" className="w-full h-auto">
              <line x1="66" y1="38.9" x2="622" y2="38.9" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="60" y="42.4" fontSize="10" fill="#807565" textAnchor="end">536,525</text>
              <line x1="66" y1="97.0" x2="622" y2="97.0" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="60" y="100.5" fontSize="10" fill="#807565" textAnchor="end">533,312</text>
              <line x1="66" y1="155.1" x2="622" y2="155.1" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="60" y="158.6" fontSize="10" fill="#807565" textAnchor="end">530,099</text>
              <polyline points="66.0,64.2 116.5,93.6 167.1,84.6 217.6,38.9 268.2,155.1 318.7,38.9 369.3,84.6 419.8,64.2 470.4,64.2 520.9,38.9 571.5,64.2 622.0,64.2" fill="none" stroke="#C9923D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="66.0" cy="64.2" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-10-12: 535,125円（サンプル n=124件）</title></circle>
              <circle cx="116.5" cy="93.6" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-10-19: 533,500円（サンプル n=132件）</title></circle>
              <circle cx="167.1" cy="84.6" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-10-26: 534,000円（サンプル n=130件）</title></circle>
              <circle cx="217.6" cy="38.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-02: 536,525円（サンプル n=128件）</title></circle>
              <circle cx="268.2" cy="155.1" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-09: 530,099円（サンプル n=152件）</title></circle>
              <circle cx="318.7" cy="38.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-16: 536,525円（サンプル n=140件）</title></circle>
              <circle cx="369.3" cy="84.6" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-23: 534,000円（サンプル n=142件）</title></circle>
              <circle cx="419.8" cy="64.2" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-30: 535,125円（サンプル n=148件）</title></circle>
              <circle cx="470.4" cy="64.2" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-12-07: 535,125円（サンプル n=160件）</title></circle>
              <circle cx="520.9" cy="38.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-12-14: 536,525円（サンプル n=160件）</title></circle>
              <circle cx="571.5" cy="64.2" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-12-21: 535,125円（サンプル n=172件）</title></circle>
              <circle cx="622.0" cy="64.2" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-12-28: 535,125円（サンプル n=176件）</title></circle>
              <text x="618.0" y="54.2" fontSize="11" fontWeight="bold" fill="#8A5A18" textAnchor="end">535,125円</text>
              <text x="66.0" y="198" fontSize="10" fill="#807565" textAnchor="middle">10/12</text>
              <text x="318.7" y="198" fontSize="10" fill="#807565" textAnchor="middle">11/16</text>
              <text x="622.0" y="198" fontSize="10" fill="#807565" textAnchor="middle">12/28</text>
            </svg>
            <p className="text-[11px] text-warm-gray leading-relaxed mt-2">期間 2026-10-12〜2026-12-28（週次12点・各点のサンプル数 n=124〜176件）。出典: ヤフオク実落札データの週次中央値（過去180日・IQR外れ値除去）・毎週月曜に更新。買取額を保証するものではありません。</p>
          </div>

          <p>業者の<strong>買取査定額</strong>は、この市場相場をベースに各社が在庫状況・キャンペーン・状態評価・利益率を加味して算出するため、市場相場よりも低めに出るのが一般的です（業界一般の目安として市場相場の60〜80%程度のレンジ）。同じボトルでも業者により査定額が<strong>10〜20%</strong>異なることもあるため、<strong>3社以上、できれば4社以上で相見積もり</strong>を取ることをおすすめします。</p>

          <p>当サイトでは、以下の3業者のページへのリンクを参考として掲載しています（各社の最新の査定額・キャンペーンは、各社のページでご確認ください）。</p>

          <ul>
            <li><a href="https://linxas.shop/whiskey/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">LINXAS</a> — 銘柄別の買取参考価格を公開している専門店です</li>
            <li><a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.1195.3067&dna=48268" target="_blank" rel="nofollow noopener sponsored" className="text-amber-dark underline hover:text-burgundy">バイセル</a><img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.1195.3067&dna=48268" width={1} height={1} alt="" style={{ border: "none" }} /> — 東証グロース上場企業が運営し、出張・店頭・宅配の3つの方式に対応しています</li>
            <li><a href="https://px.a8.net/svt/ejp?a8mat=4BGV64+87B8JM+35HU+1NO9YQ" target="_blank" rel="nofollow noopener sponsored" className="text-amber-dark underline hover:text-burgundy">福ちゃん</a><img src="https://www14.a8.net/0.gif?a8mat=4BGV64+87B8JM+35HU+1NO9YQ" width={1} height={1} alt="" style={{ border: "none" }} /> — 株式会社REGATEが運営する買取専門店で、お酒の査定にも対応しています</li>
          </ul>

          <h3 id="store-prices">響30年の買取店の掲示価格（店舗別比較・2027年1月1日確認）</h3>

          <p>各店が自社サイトに公開している響30年の参考買取価格を、PeatBid編集部が 2027-01-01 に各ページで確認した値です。「店舗側の更新日」は、各ページに記載されている価格の更新日です。</p>

          <div className="overflow-x-auto my-5 not-prose">
            <table className="w-full text-sm">
              <thead><tr className="border-b-2 border-amber/40 text-left text-warm-gray text-xs"><th className="py-2 pr-3">店舗</th><th className="py-2 pr-3">ボトル・条件</th><th className="py-2 pr-3 text-right">掲示価格</th><th className="py-2 pr-3">店舗側の更新日</th><th className="py-2">出典</th></tr></thead>
              <tbody><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">LINXAS（リンクサス）</td><td className="py-2 pr-3">響30年 新型 ホログラム緑シール付き<br /><span className="text-warm-gray text-xs">箱あり</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">540,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-11-29</td><td className="py-2"><a href="https://linxas.shop/whiskey/hibiki/hibiki30years/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">LINXAS（リンクサス）</td><td className="py-2 pr-3">響30年 新型 ホログラム無し<br /><span className="text-warm-gray text-xs">箱あり</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">470,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-09-30</td><td className="py-2"><a href="https://linxas.shop/whiskey/hibiki/hibiki30years/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">LINXAS（リンクサス）</td><td className="py-2 pr-3">響30年 旧型<br /><span className="text-warm-gray text-xs">箱あり</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">400,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-09-30</td><td className="py-2"><a href="https://linxas.shop/whiskey/hibiki/hibiki30years/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">LINXAS（リンクサス）</td><td className="py-2 pr-3">響30年 観音開き<br /><span className="text-warm-gray text-xs">箱あり</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">550,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-22</td><td className="py-2"><a href="https://linxas.shop/whiskey/hibiki/hibiki30years/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">LINXAS（リンクサス）</td><td className="py-2 pr-3">響30年 花鳥風月<br /><span className="text-warm-gray text-xs">箱あり</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">660,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-09-30</td><td className="py-2"><a href="https://linxas.shop/whiskey/hibiki/hibiki30years/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">ファイブニーズ</td><td className="py-2 pr-3">響30年 700ml<br /><span className="text-warm-gray text-xs">参考買取価格</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">537,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-11-30</td><td className="py-2"><a href="https://www.sakekaitori.com/whisky/japanese_whiskey/hibiki_brand/hibiki30/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">ストックラボ</td><td className="py-2 pr-3">響30年 ホログラムシールあり<br /><span className="text-warm-gray text-xs">完品</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">515,000〜516,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-31</td><td className="py-2"><a href="https://www.stock-lab.com/osake-kaitori/whiskey/hibiki/hibiki-age30/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">ストックラボ</td><td className="py-2 pr-3">響30年 ホログラムシールなし<br /><span className="text-warm-gray text-xs">完品</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">500,000〜501,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-31</td><td className="py-2"><a href="https://www.stock-lab.com/osake-kaitori/whiskey/hibiki/hibiki-age30/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">ストックラボ</td><td className="py-2 pr-3">響30年<br /><span className="text-warm-gray text-xs">付属品欠如 or ダメージあり</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">450,000〜451,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-31</td><td className="py-2"><a href="https://www.stock-lab.com/osake-kaitori/whiskey/hibiki/hibiki-age30/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">JOYLAB（ジョイラボ）</td><td className="py-2 pr-3">響30年<br /><span className="text-warm-gray text-xs">ページ上部の買取価格＝2026/09/11 名古屋店の買取実績（2027-01-01 確認）</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">525,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-09-11</td><td className="py-2"><a href="https://joylab.jp/japanwhiskey/suntory/hibiki/aged-30/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">Life Vacation</td><td className="py-2 pr-3">響30年（種類の区別なし）<br /><span className="text-warm-gray text-xs">買取価格推移表の最新値・参考価格</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">530,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026年6月</td><td className="py-2"><a href="https://www.lv-liquor.com/whiskey/hibiki30nennkaitori.html" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">リカスタ</td><td className="py-2 pr-3">響 30年 現行品<br /><span className="text-warm-gray text-xs">完備品</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">530,000円</td><td className="py-2 pr-3 whitespace-nowrap">日付表記なし</td><td className="py-2"><a href="https://www.licasta.com/item/whisky/hibiki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">リカスタ</td><td className="py-2 pr-3">響 30年 現行品 ※QRシールなし<br /><span className="text-warm-gray text-xs">完備品</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">490,000円</td><td className="py-2 pr-3 whitespace-nowrap">日付表記なし</td><td className="py-2"><a href="https://www.licasta.com/item/whisky/hibiki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">リカスタ</td><td className="py-2 pr-3">響 30年 現行品 ※ホログラムシールなし<br /><span className="text-warm-gray text-xs">完備品</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">450,000円</td><td className="py-2 pr-3 whitespace-nowrap">日付表記なし</td><td className="py-2"><a href="https://www.licasta.com/item/whisky/hibiki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">リカスタ</td><td className="py-2 pr-3">響 30年 金屏風箱<br /><span className="text-warm-gray text-xs">完備品</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">650,000円</td><td className="py-2 pr-3 whitespace-nowrap">日付表記なし</td><td className="py-2"><a href="https://www.licasta.com/item/whisky/hibiki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">響 30年 ホログラムシール有 響(QRコード)シール付<br /><span className="text-warm-gray text-xs">完品</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">515,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/hibiki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">響 30年 ホログラムシール有 響（QRコード）シール無<br /><span className="text-warm-gray text-xs">完品</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">495,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/hibiki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">響 30年 ホログラムシール無<br /><span className="text-warm-gray text-xs">完品</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">455,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/hibiki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">響 30年 観音開き 金箱<br /><span className="text-warm-gray text-xs">完品</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">502,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/hibiki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">響 30年 九谷焼花瓶 青華鳳凰宝相華／有田焼 命水陽刻文紫紺釉砧形瓶／意匠ボトル『花鳥風月』<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">お問い合わせ</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/hibiki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">買取大吉</td><td className="py-2 pr-3">響 30年 0.7l 43％（種類別参考買取価格相場一覧）<br /><span className="text-warm-gray text-xs">未使用品／中古品</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">670,000円／640,000円</td><td className="py-2 pr-3 whitespace-nowrap">2027-01-01</td><td className="py-2"><a href="https://www.kaitori-daikichi.jp/list/sake/whisky/hibiki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">買取大吉</td><td className="py-2 pr-3">響 30年 0.75l 43％（参考買取価格相場・2020年10月との比較）<br /><span className="text-warm-gray text-xs">2020年10月→2026年12月</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">650,000円→680,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026年12月</td><td className="py-2"><a href="https://www.kaitori-daikichi.jp/list/sake/whisky/hibiki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">バイセル</td><td className="py-2 pr-3">響30年 現行商品<br /><span className="text-warm-gray text-xs">上限の目安・未開封の未使用品を想定</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">〜391,000円</td><td className="py-2 pr-3 whitespace-nowrap">2025年11月時点</td><td className="py-2"><a href="https://buysell-kaitori.com/column/liquor-hibiki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">バイセル</td><td className="py-2 pr-3">響30年 旧ボトル（通称：観音開き）<br /><span className="text-warm-gray text-xs">上限の目安・未開封の未使用品を想定</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">〜467,500円</td><td className="py-2 pr-3 whitespace-nowrap">2025年11月時点</td><td className="py-2"><a href="https://buysell-kaitori.com/column/liquor-hibiki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr></tbody>
            </table>
          </div>
          <p>標準的な700mlボトルの掲示価格は <strong>515,000〜670,000円</strong> で、PeatBid が集計しているヤフオク落札中央値 <strong>535,125円</strong>（取得日 2026-12-28）の <strong>96〜125%</strong> にあたります。中央値は個人間の落札額、掲示価格は店舗が買い取る際の参考額であり、両者を比較することで店舗に売却した場合のおおよその金額を把握できます。</p>
          <p>同じ店でも、ボトルの仕様（新型のホログラムシールの有無・旧型・観音開きの金箱・免税店向けの花鳥風月）と付属品で掲示価格が異なります。LINXAS の掲示では、新型ホログラム付き 540,000円（2026-11-29更新・前回11月24日の確認時は 535,000円）と ホログラム無し 470,000円 で 70,000円、旧型 400,000円 とは 140,000円 の差があります。同店の観音開きは 600,000円 から 550,000円 に下がりました（2026-12-22更新）。大黒屋（2026-12-29更新）は、ホログラムシール有・QRコードシール付 515,000円・QRコードシール無 495,000円・ホログラムシール無 455,000円で、いずれも11月20日の更新時から 15,000円 下がっています（観音開き 金箱は 502,000円のまま）。ストックラボ（2026-12-31更新）は、ホログラムシールあり 完品 515,000〜516,000円・なし 500,000〜501,000円・付属品欠如 or ダメージあり 450,000〜451,000円で、付属品の欠けやダメージがあると完品より 65,000円前後低い掲示です。リカスタは、現行品の完備品 530,000円・QRシールなし 490,000円・ホログラムシールなし 450,000円・金屏風箱 650,000円で、ボトルのみは「ASK」です。買取大吉の掲示（0.7l 未使用品 670,000円・中古品 640,000円、0.75l は 2026年12月 680,000円）は、今回確認した店舗の中で最も高い水準です。ただし同じページには「サントリー　響30年」530,000円という別の参考価格もあるため、依頼する前に金額を店に確認してください。各店の買取価格の掲示に「税込」「税抜」の表記はありません。バイセルの値は2025年11月時点の上限目安で、他店とは時点が異なります。</p>
          <p className="text-sm bg-cream/40 border border-amber/30 rounded-lg p-4 not-prose">「旧型」「旧ボトル」が指すものは店舗によって異なります。LINXAS は「旧型」（400,000円）と「観音開き」（550,000円）を別の行で掲示しており、LINXAS の旧型は観音開きとは別の扱いです。一方、バイセルは「旧ボトル（通称：観音開き）」、買取大吉は「旧ボトル（金箱・観音開き）」と、旧ボトル＝金色の観音開きの箱として価格を出しています。さらにファイブニーズは新モデルの外箱も「茶色の観音開き箱」と説明しています。査定を依頼する際は、「旧型」という言葉ではなく、箱の色と形・キャップの刻印・ホログラムシールの有無を伝えると、店舗ごとの呼び方の違いによる行き違いを防げます。</p>

          <h3 id="store-trend">響30年の買取価格の推移（店舗の掲示価格・約2年分）</h3>

          <div className="bg-white border border-warm-border rounded-xl p-5 my-6 not-prose">
            <p className="text-sm font-bold text-ink mb-3">響30年 700ml 参考買取価格の月次推移（ファイブニーズ掲示・2024年7月〜2026年11月）</p>
            <svg viewBox="0 0 640 205" role="img" aria-label="響30年の買取店掲示価格の月次推移グラフ" className="w-full h-auto">
              <line x1="70" y1="30.0" x2="622" y2="30.0" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="64" y="33.5" fontSize="10" fill="#807565" textAnchor="end">620,000</text>
              <line x1="70" y1="95.0" x2="622" y2="95.0" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="64" y="98.5" fontSize="10" fill="#807565" textAnchor="end">555,000</text>
              <line x1="70" y1="160.0" x2="622" y2="160.0" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="64" y="163.5" fontSize="10" fill="#807565" textAnchor="end">490,000</text>
              <polyline points="70.0,30.0 89.7,30.0 109.4,50.0 129.1,60.0 148.9,60.0 168.6,70.0 188.3,80.0 208.0,90.0 227.7,130.0 247.4,150.0 267.1,160.0 286.9,110.0 306.6,120.0 326.3,130.0 346.0,140.0 365.7,150.0 385.4,130.0 405.1,130.0 424.9,125.0 444.6,125.0 464.3,120.0 484.0,120.0 503.7,120.0 523.4,120.0 543.1,125.0 562.9,125.0 582.6,123.0 602.3,120.0 622.0,113.0" fill="none" stroke="#C9923D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="70.0" cy="30.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年7月: 620,000円</title></circle>
              <circle cx="89.7" cy="30.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年8月: 620,000円</title></circle>
              <circle cx="109.4" cy="50.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年9月: 600,000円</title></circle>
              <circle cx="129.1" cy="60.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年10月: 590,000円</title></circle>
              <circle cx="148.9" cy="60.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年11月: 590,000円</title></circle>
              <circle cx="168.6" cy="70.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年12月: 580,000円</title></circle>
              <circle cx="188.3" cy="80.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年1月: 570,000円</title></circle>
              <circle cx="208.0" cy="90.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年2月: 560,000円</title></circle>
              <circle cx="227.7" cy="130.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年3月: 520,000円</title></circle>
              <circle cx="247.4" cy="150.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年4月: 500,000円</title></circle>
              <circle cx="267.1" cy="160.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年5月: 490,000円</title></circle>
              <circle cx="286.9" cy="110.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年6月: 540,000円</title></circle>
              <circle cx="306.6" cy="120.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年7月: 530,000円</title></circle>
              <circle cx="326.3" cy="130.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年8月: 520,000円</title></circle>
              <circle cx="346.0" cy="140.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年9月: 510,000円</title></circle>
              <circle cx="365.7" cy="150.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年10月: 500,000円</title></circle>
              <circle cx="385.4" cy="130.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年11月: 520,000円</title></circle>
              <circle cx="405.1" cy="130.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年12月: 520,000円</title></circle>
              <circle cx="424.9" cy="125.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年1月: 525,000円</title></circle>
              <circle cx="444.6" cy="125.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年2月: 525,000円</title></circle>
              <circle cx="464.3" cy="120.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年3月: 530,000円</title></circle>
              <circle cx="484.0" cy="120.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年4月: 530,000円</title></circle>
              <circle cx="503.7" cy="120.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年5月: 530,000円</title></circle>
              <circle cx="523.4" cy="120.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年6月: 530,000円</title></circle>
              <circle cx="543.1" cy="125.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年7月: 525,000円</title></circle>
              <circle cx="562.9" cy="125.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年8月: 525,000円</title></circle>
              <circle cx="582.6" cy="123.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年9月: 527,000円</title></circle>
              <circle cx="602.3" cy="120.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年10月: 530,000円</title></circle>
              <circle cx="622.0" cy="113.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年11月: 537,000円</title></circle>
              <text x="70.0" y="192" fontSize="10" fill="#807565" textAnchor="middle">2024年7月</text>
              <text x="346.0" y="192" fontSize="10" fill="#807565" textAnchor="middle">2025年9月</text>
              <text x="622.0" y="192" fontSize="10" fill="#807565" textAnchor="middle">2026年11月</text>
              
            </svg>
            <p className="text-[12px] text-ink leading-relaxed mt-2">2024年7月 620,000円 → 2026年11月 537,000円（期間中の最高 620,000円・最低 490,000円）。</p>
            <details className="mt-2 text-[12px] text-warm-gray">
              <summary className="cursor-pointer">月別の数値を表で見る（29か月）</summary>
              <table className="mt-2"><tbody><tr><td className="py-1 pr-4">2024年7月</td><td className="py-1 text-right">620,000円</td></tr><tr><td className="py-1 pr-4">2024年8月</td><td className="py-1 text-right">620,000円</td></tr><tr><td className="py-1 pr-4">2024年9月</td><td className="py-1 text-right">600,000円</td></tr><tr><td className="py-1 pr-4">2024年10月</td><td className="py-1 text-right">590,000円</td></tr><tr><td className="py-1 pr-4">2024年11月</td><td className="py-1 text-right">590,000円</td></tr><tr><td className="py-1 pr-4">2024年12月</td><td className="py-1 text-right">580,000円</td></tr><tr><td className="py-1 pr-4">2025年1月</td><td className="py-1 text-right">570,000円</td></tr><tr><td className="py-1 pr-4">2025年2月</td><td className="py-1 text-right">560,000円</td></tr><tr><td className="py-1 pr-4">2025年3月</td><td className="py-1 text-right">520,000円</td></tr><tr><td className="py-1 pr-4">2025年4月</td><td className="py-1 text-right">500,000円</td></tr><tr><td className="py-1 pr-4">2025年5月</td><td className="py-1 text-right">490,000円</td></tr><tr><td className="py-1 pr-4">2025年6月</td><td className="py-1 text-right">540,000円</td></tr><tr><td className="py-1 pr-4">2025年7月</td><td className="py-1 text-right">530,000円</td></tr><tr><td className="py-1 pr-4">2025年8月</td><td className="py-1 text-right">520,000円</td></tr><tr><td className="py-1 pr-4">2025年9月</td><td className="py-1 text-right">510,000円</td></tr><tr><td className="py-1 pr-4">2025年10月</td><td className="py-1 text-right">500,000円</td></tr><tr><td className="py-1 pr-4">2025年11月</td><td className="py-1 text-right">520,000円</td></tr><tr><td className="py-1 pr-4">2025年12月</td><td className="py-1 text-right">520,000円</td></tr><tr><td className="py-1 pr-4">2026年1月</td><td className="py-1 text-right">525,000円</td></tr><tr><td className="py-1 pr-4">2026年2月</td><td className="py-1 text-right">525,000円</td></tr><tr><td className="py-1 pr-4">2026年3月</td><td className="py-1 text-right">530,000円</td></tr><tr><td className="py-1 pr-4">2026年4月</td><td className="py-1 text-right">530,000円</td></tr><tr><td className="py-1 pr-4">2026年5月</td><td className="py-1 text-right">530,000円</td></tr><tr><td className="py-1 pr-4">2026年6月</td><td className="py-1 text-right">530,000円</td></tr><tr><td className="py-1 pr-4">2026年7月</td><td className="py-1 text-right">525,000円</td></tr><tr><td className="py-1 pr-4">2026年8月</td><td className="py-1 text-right">525,000円</td></tr><tr><td className="py-1 pr-4">2026年9月</td><td className="py-1 text-right">527,000円</td></tr><tr><td className="py-1 pr-4">2026年10月</td><td className="py-1 text-right">530,000円</td></tr><tr><td className="py-1 pr-4">2026年11月</td><td className="py-1 text-right">537,000円</td></tr></tbody></table>
            </details>
            <p className="text-[11px] text-warm-gray leading-relaxed mt-2">出典: <a href="https://www.sakekaitori.com/whisky/japanese_whiskey/hibiki_brand/hibiki30/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">ファイブニーズ「響30年 700ml 参考買取価格」の価格推移グラフ</a>（同ページ掲載のグラフの値を転記）。店舗の参考価格であり、実際の買取額を保証するものではありません。</p>
          </div>

          <details className="my-4 text-sm">
            <summary className="cursor-pointer text-amber-dark">もう1店の推移: ストックラボの響30年（ホログラムシールあり 完品）の月別買取相場（同店の買取実績の月中央値・実績のない月は除外）（22か月分）</summary>
            <table className="mt-2 text-[13px]"><tbody><tr><td className="py-1 pr-4">2023年10月</td><td className="py-1 text-right">580,000円</td></tr><tr><td className="py-1 pr-4">2023年11月</td><td className="py-1 text-right">580,000円</td></tr><tr><td className="py-1 pr-4">2023年12月</td><td className="py-1 text-right">613,000円</td></tr><tr><td className="py-1 pr-4">2024年1月</td><td className="py-1 text-right">625,000円</td></tr><tr><td className="py-1 pr-4">2024年2月</td><td className="py-1 text-right">635,000円</td></tr><tr><td className="py-1 pr-4">2024年3月</td><td className="py-1 text-right">680,000円</td></tr><tr><td className="py-1 pr-4">2024年4月</td><td className="py-1 text-right">675,000円</td></tr><tr><td className="py-1 pr-4">2024年5月</td><td className="py-1 text-right">650,000円</td></tr><tr><td className="py-1 pr-4">2024年9月</td><td className="py-1 text-right">535,000円</td></tr><tr><td className="py-1 pr-4">2024年11月</td><td className="py-1 text-right">535,000円</td></tr><tr><td className="py-1 pr-4">2025年1月</td><td className="py-1 text-right">520,000円</td></tr><tr><td className="py-1 pr-4">2025年3月</td><td className="py-1 text-right">480,000円</td></tr><tr><td className="py-1 pr-4">2025年4月</td><td className="py-1 text-right">697,500円</td></tr><tr><td className="py-1 pr-4">2025年6月</td><td className="py-1 text-right">477,000円</td></tr><tr><td className="py-1 pr-4">2025年9月</td><td className="py-1 text-right">490,000円</td></tr><tr><td className="py-1 pr-4">2025年10月</td><td className="py-1 text-right">485,000円</td></tr><tr><td className="py-1 pr-4">2025年11月</td><td className="py-1 text-right">470,000円</td></tr><tr><td className="py-1 pr-4">2025年12月</td><td className="py-1 text-right">495,000円</td></tr><tr><td className="py-1 pr-4">2026年2月</td><td className="py-1 text-right">490,000円</td></tr><tr><td className="py-1 pr-4">2026年3月</td><td className="py-1 text-right">500,000円</td></tr><tr><td className="py-1 pr-4">2026年6月</td><td className="py-1 text-right">520,000円</td></tr><tr><td className="py-1 pr-4">2026年10月</td><td className="py-1 text-right">525,000円</td></tr></tbody></table>
            <p className="text-[11px] text-warm-gray mt-2">出典: <a href="https://www.stock-lab.com/osake-kaitori/whiskey/hibiki/hibiki-age30/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">ストックラボの掲載ページ</a>（2026-11-24 の確認時に掲載されていた値。2027-01-01 の確認では月別の値の掲載は見当たりませんでした）</p>
          </details>

          <h3 id="longterm">長期の価格推移（2016〜2026年・店舗の買取価格表から）</h3>
          <p>同店の表では、2016年12月の170,000円から2022年6月の790,000円まで上昇し、その後は下落して2025年7月に490,000円、2026年6月は530,000円です。</p>
          <div className="overflow-x-auto my-4 not-prose">
            <table className="text-sm"><thead><tr className="border-b-2 border-amber/40 text-left text-warm-gray text-xs"><th className="py-1 pr-4">時期</th><th className="py-1 text-right">買取価格（Life Vacation掲載）</th></tr></thead><tbody><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2016年12月</td><td className="py-1 text-right">170,000円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2018年12月</td><td className="py-1 text-right">350,000円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2020年12月</td><td className="py-1 text-right">380,000円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2021年12月</td><td className="py-1 text-right">600,000円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2022年6月</td><td className="py-1 text-right">790,000円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2022年12月</td><td className="py-1 text-right">690,000円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2024年6月</td><td className="py-1 text-right">550,000〜640,000円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2025年7月</td><td className="py-1 text-right">490,000円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2026年6月</td><td className="py-1 text-right">530,000円</td></tr></tbody></table>
          </div>
          <p className="text-[11px] text-warm-gray">出典: <a href="https://www.lv-liquor.com/whiskey/hibiki30nennkaitori.html" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">Life Vacation「響30年の買取」の価格推移表</a>（全17点から要点を抜粋。同店は参考価格で、金額を保証するものではないとしています）</p>
          <p>PeatBid が集計しているデータはヤフオク落札中央値の週次集計で、範囲は 2026-05-25〜2026-12-28（32点）です。それより前の値動きはこのデータからは判断できないため、上記の店舗の表（出典付き）を参考として掲載しています。</p>
          <p>あわせて、LINXAS の実績にも2022年5〜7月の「完備」810,000〜840,000円・「観音開き 完備」1,050,000円が掲載されています（上記の買取実績）。同じ時期にサントリーの希望小売価格は2022年4月出荷分から125,000円→160,000円（税別）に改定されています（下記の定価の表）。</p>

          <h3 id="store-records">響30年の買取実績（各店の公開分・日付付き）</h3>
          <p>各店が自社サイトに掲載している響30年の買取実績です。実績は、その日にその店舗で買い取った金額であり、ボトルの状態や付属品の有無の記載方法は店舗により異なります（2026年11月24日確認）。</p>

          <p className="text-sm font-bold mt-6">JOYLAB（ジョイラボ）</p>
          <ul className="text-sm"><li>2026年9月11日　名古屋店　<strong>525,000円</strong></li><li>2026年9月8日　渋谷店　<strong>520,000円</strong></li><li>2026年7月31日　浅草店　<strong>507,000円</strong></li><li>2025年12月17日　梅田店　<strong>448,000円</strong></li><li>2025年11月11日　札幌店　<strong>520,000円</strong></li><li>2025年10月3日　新宿店　<strong>495,000円</strong></li><li>2024年10月27日　心斎橋店　<strong>511,000円</strong></li><li>2024年8月26日　福岡天神店　<strong>605,000円</strong></li><li>2024年7月27日　仙台店　<strong>605,000円</strong></li></ul>
          <p className="text-[11px] text-warm-gray">出典: <a href="https://joylab.jp/japanwhiskey/suntory/hibiki/aged-30/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">JOYLAB（ジョイラボ）の掲載ページ</a>（店舗名付きの実績9件（同ページ掲載分すべて。箱などの状態は記載なし））</p>

          <p className="text-sm font-bold mt-6">LINXAS（リンクサス）</p>
          <ul className="text-sm"><li>2025年2月3日　ホログラム付き 完備　<strong>540,000円</strong></li><li>2022年7月20日　観音開き 完備　<strong>1,050,000円</strong></li><li>2022年6月17日　完備　<strong>810,000円</strong></li><li>2022年6月12日　花鳥風月 完備　<strong>870,000円</strong></li><li>2022年6月1日　花鳥風月（箱・冊子付き）　<strong>910,000円</strong></li><li>2022年5月30日　完備　<strong>840,000円</strong></li><li>2022年2月10日　観音開き　<strong>900,000円</strong></li></ul>
          <p className="text-[11px] text-warm-gray">出典: <a href="https://linxas.shop/whiskey/hibiki/hibiki30years/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">LINXAS（リンクサス）の掲載ページ</a>（中身入りの実績7件（空き瓶の実績は下記の「空き瓶・空箱」に分けて掲載））</p>

          <p className="text-sm font-bold mt-6">ファイブニーズ</p>
          <ul className="text-sm"><li>2025年8月31日　700ml　<strong>440,000円</strong></li><li>2025年6月19日　700ml　<strong>470,500円</strong></li><li>2025年1月20日　700ml　<strong>500,000円</strong></li><li>2024年8月20日　観音開き 700ml 箱付き　<strong>680,000円</strong></li><li>2024年8月5日　700ml 箱付き　<strong>600,000円</strong></li><li>2023年12月25日　700ml　<strong>615,000円</strong></li></ul>
          <p className="text-[11px] text-warm-gray">出典: <a href="https://www.sakekaitori.com/whisky/japanese_whiskey/hibiki_brand/hibiki30/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">ファイブニーズの掲載ページ</a>（実績6件（店舗名の記載なし））</p>

          <p className="text-sm font-bold mt-6">ストックラボ</p>
          <ul className="text-sm"><li>2025年10月23日　茨城日立／神戸六甲道／東大阪布施／谷町九丁目（各1件）　<strong>各475,000円</strong></li></ul>
          <p className="text-[11px] text-warm-gray">出典: <a href="https://www.stock-lab.com/osake-kaitori/whiskey/hibiki/hibiki-age30/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">ストックラボの掲載ページ</a>（「新着買取実績」4件（店舗の地域名はページの表記））</p>

          <h3 id="toki-bottle">有田焼・九谷焼ボトルの響30年の買取価格</h3>
          <p>有田焼・九谷焼のボトルは、通常のクリスタルボトルとは別の限定品です。まねきやは有田焼を「免税店でのみ取り扱われていた限定品」（木箱入り・黒を基調としたボトル）、九谷焼を「青華鳳凰宝相華」のデザインとして紹介し、バイセルは「免税店向けなどに限定生産された」陶器ボトルとしています。</p>
          <div className="overflow-x-auto my-5 not-prose">
            <table className="w-full text-sm">
              <thead><tr className="border-b-2 border-amber/40 text-left text-warm-gray text-xs"><th className="py-2 pr-3">店舗</th><th className="py-2 pr-3">ボトル</th><th className="py-2 pr-3 text-right">掲載の価格</th><th className="py-2 pr-3">時点・注記</th><th className="py-2">出典</th></tr></thead>
              <tbody><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">バイセル</td><td className="py-2 pr-3">有田焼ボトル</td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">〜998,700円</td><td className="py-2 pr-3 text-xs">2025年11月時点（上限の目安・未開封想定）</td><td className="py-2"><a href="https://buysell-kaitori.com/column/liquor-hibiki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">買取大吉</td><td className="py-2 pr-3">有田焼</td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">90万〜120万円</td><td className="py-2 pr-3 text-xs">日付表記なし（記事公開 2025-12-31）。オークション等の買取市場全体で取引された金額と注記</td><td className="py-2"><a href="https://daikichi-kaitori.jp/column/hibiki30nenkaitori/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">買取大吉</td><td className="py-2 pr-3">九谷焼</td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">110万円以上</td><td className="py-2 pr-3 text-xs">同上</td><td className="py-2"><a href="https://daikichi-kaitori.jp/column/hibiki30nenkaitori/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">まねきや</td><td className="py-2 pr-3">有田焼</td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">900,000〜1,200,000円</td><td className="py-2 pr-3 text-xs">基準日の記載なし（記事公開 2024-12-19）</td><td className="py-2"><a href="https://manekiya.com/alcohol/column/60887" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">まねきや</td><td className="py-2 pr-3">九谷焼（限定ボトル）</td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">1,100,000円以上</td><td className="py-2 pr-3 text-xs">同上</td><td className="py-2"><a href="https://manekiya.com/alcohol/column/60887" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr></tbody>
            </table>
          </div>
          <p>PeatBid が確認した範囲では、LINXAS・ファイブニーズ・ストックラボ・JOYLAB の響30年のページに陶器ボトルの掲示価格はありませんでした（2026-10-15確認）。上記の値はいずれも1年近く前、または基準日のない記事の値で、出品数も少ない品です。ヤフオク中央値（本ページの集計）も通常の700mlボトルが対象で、陶器ボトルは含めていません。売却する場合は、陶器ボトルの取扱実績がある店舗で個別に査定を受けてください。</p>

          <h3 id="teika">響30年の定価（メーカー希望小売価格）の推移</h3>
          <div className="overflow-x-auto my-5 not-prose">
            <table className="w-full text-sm">
              <thead><tr className="border-b-2 border-amber/40 text-left text-warm-gray text-xs"><th className="py-2 pr-3">期間</th><th className="py-2 pr-3 text-right">希望小売価格（税別）</th><th className="py-2 pr-3">内容</th><th className="py-2">出典</th></tr></thead>
              <tbody><tr className="border-b border-warm-border/60"><td className="py-2 pr-3 whitespace-nowrap">〜2022年3月</td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">125,000円</td><td className="py-2 pr-3">響30年 700ml</td><td className="py-2"><a href="https://www.suntory.co.jp/news/article/14030.html" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">サントリー発表</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3 whitespace-nowrap">2022年4月〜2024年3月</td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">160,000円</td><td className="py-2 pr-3">2022年4月1日出荷分から改定</td><td className="py-2"><a href="https://www.suntory.co.jp/news/article/14030.html" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">サントリー発表</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3 whitespace-nowrap">2024年4月〜2026年3月</td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">360,000円</td><td className="py-2 pr-3">2024年4月1日出荷分から改定</td><td className="py-2"><a href="https://www.suntory.co.jp/news/article/14499.html" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">サントリー発表</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3 whitespace-nowrap">2026年4月〜</td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">415,000円</td><td className="py-2 pr-3">2026年4月1日出荷分から改定（発表 2025-11-04 No.14932）</td><td className="py-2"><a href="https://www.suntory.co.jp/news/article/14932.html" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">サントリー発表</a></td></tr></tbody>
            </table>
          </div>
          <p>現在の希望小売価格 415,000円（税別）は税込 456,500円です。ヤフオク落札中央値 535,125円 はその <strong>1.17倍</strong>。二次流通では、定価を上回る水準で取引されています。</p>

          <h2 id="state-price">5. 状態別の業界目安（パーセンテージ）</h2>

          <p>響30年の査定額は、ボトルの状態と付属品の有無により大きく変動します。以下は <strong>業界一般の目安（％）</strong> で、市場相場（Yahoo中央値）を基準とした概算レンジです。<strong>実際の査定額は業者により異なります</strong>ので、最終的な金額は各業者のページでご確認ください。</p>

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
                <tr><td>未開封・付属品完備</td><td>箱・冊子・カートン揃い</td><td>市場相場の95〜100%程度</td><td><strong>約508,370〜535,120円</strong></td></tr>
                <tr><td>未開封・箱なし</td><td>ラベル良好</td><td>市場相場の80〜90%程度</td><td><strong>約428,100〜481,610円</strong></td></tr>
                <tr><td>未開封・冊子なし</td><td>外箱あり</td><td>市場相場の85〜95%程度</td><td><strong>約454,860〜508,370円</strong></td></tr>
                <tr><td>未開封・ラベル軽度汚れ</td><td>付属あり</td><td>市場相場の75〜88%程度</td><td><strong>約401,340〜470,910円</strong></td></tr>
                <tr><td>未開封・ラベル損傷</td><td>付属あり</td><td>市場相場の60〜75%程度</td><td><strong>約321,080〜401,340円</strong></td></tr>
                <tr><td>未開封・液面減少</td><td>やや進行</td><td>市場相場の55〜70%程度</td><td><strong>約294,320〜374,590円</strong></td></tr>
                <tr><td>開封済み・9割以上残</td><td>付属あり</td><td>市場相場の30〜40%程度</td><td><strong>約160,540〜214,050円</strong></td></tr>
                <tr><td>開封済み・半分以下残</td><td>付属あり</td><td>市場相場の15〜25%程度</td><td><strong>約80,270〜133,780円</strong></td></tr>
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

          <h3 id="hako-nashi-souba">響30年を箱なし・付属品なしで売る場合の買取相場</h3>

          <p>箱や付属品がない場合の目安です。未開封・箱なし（ラベル良好）の場合、業界一般の目安は<strong>市場相場の80〜90%程度（約428,100〜481,610円）</strong>です。外箱・冊子の揃った完品と比べて1〜2割の減額が目安のため、<strong>箱がない場合でも売却は可能です</strong>。</p>

          <ul>
            <li>減額幅は業者の評価基準によって異なります。箱なしの場合は特に<strong>複数業者での相見積もり</strong>が有効です</li>
            <li>冊子・カートンなど<strong>一部の付属品が残っている場合は、あわせて査定に出してください</strong>（一部でも評価の対象になります）</li>
            <li>詳しくは<Link href="/articles/hibiki-30-hako-nashi/" className="text-amber-dark hover:underline">響30年を箱なしで売る場合の解説</Link>をご覧ください</li>
          </ul>

          <h2 id="price-reasons">6. 響30年の価格を左右する要因</h2>

          <p>響30年の二次流通価格を左右する主な要因は、次の4つです。</p>

          <ol>
            <li><strong>需給バランスと供給制限</strong> — 30年熟成の銘柄は供給量が限られており、需要が拡大すると価格が上昇しやすい傾向があります</li>
            <li><strong>為替レートの影響</strong> — 円安の局面では海外の購入者の購買力が高まり、国内相場も連動して上昇する傾向があります</li>
            <li><strong>サントリーの国際的評価</strong> — World Whiskies Awards、ISC等の品評会での評価は、国際的な需要に影響します</li>
            <li><strong>季節要因・贈答需要</strong> — 年末年始・お中元・お歳暮の時期に需要が高まり、相場が上昇する傾向があります</li>
          </ol>

          <p>売却の時期は、上記の要因と市場の動向を確認したうえでご判断ください。将来の価格は保証されるものではありません。</p>

          <h2 id="auction">7. オークション落札データ</h2>

          <div className="relative w-full h-[200px] md:h-[260px] rounded-xl overflow-hidden mb-5 not-prose">
            <Image src="/images/auction-scene.png" alt="ウイスキーのオークションのイメージ" fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-peat/30 to-transparent" />
          </div>

          <p>PeatBid の相場は、ヤフオクの落札結果を銘柄ごとに毎週集計した中央値です。海外オークションの落札結果は、相場の集計には使用していません（<Link href="/methodology/" className="text-amber-dark underline hover:text-burgundy">算出方法</Link>）。海外オークションの結果をお調べになる場合は、各オークション会社の公式サイトをご確認ください。</p>

          <p>PeatBid がヤフオク落札中央値の週次集計を始めた 2026-05-25 時点の響30年は <strong>549,503円</strong>（n=72）、最新の 2026-12-28 は <strong>535,125円</strong>（n=176）で、この間の変化は <strong>-2.6%</strong> です（出典: PeatBid 集計・<Link href="/methodology/" className="text-amber-dark underline hover:text-burgundy">算出方法</Link>）。集計期間が32週分のため、数年単位の値動きについては、このデータからは判断できません。</p>


          <h2 id="takaku-uru">8. 響30年を高く売るための7つのポイント</h2>

          <ol>
            <li><strong>外箱・冊子・カートンを揃える</strong> — 付属品の有無により、査定額が10〜20%変動する場合があります。シミ・破れがあると、さらに評価が下がります</li>
            <li><strong>未開封の状態を保つ</strong> — 開封済みの場合、査定額は大幅に下がります（20〜40%）。コレクション目的の場合は開栓しないことをおすすめします</li>
            <li><strong>複数の業者で相見積もりを取る</strong> — 同じボトルでも、業者により数万〜数十万円の差が生じる場合があります。一括査定と専門店の個別査定を組み合わせる方法が有効です</li>
            <li><strong>適切な保管環境を保つ</strong> — 直射日光・蛍光灯を避け、室温15〜20℃で縦置きで保管してください。湿度・温度の急激な変化は避けてください</li>
            <li><strong>売却の時期を検討する</strong> — 年末年始・お中元・お歳暮の時期は高値の傾向があります</li>
            <li><strong>ボトリングの年代を業者に伝える</strong> — 古いラベル・ロット番号は、希少価値として評価される場合があります</li>
            <li><strong>状態を写真で記録する</strong> — 事前に複数の角度から撮影しておくと、業者の比較やトラブルの防止に役立ちます</li>
          </ol>

          <h2 id="fake">9. 響30年の偽物・贋作の見分け方</h2>

          <p>響30年のような取引価格の高い銘柄には、贋作・偽造ボトルのリスクがあります。真贋の確認には、以下の5点のチェックが有効です。</p>

          <ol>
            <li><strong>ラベルの印刷品質</strong> — 正規品は文字が鮮明で、色ずれがありません。贋作では、にじみ・かすれ・書体の違いが見られます</li>
            <li><strong>キャップ・封蝋・ホログラム</strong> — サントリーの山崎・響等にはホログラムシールが貼付されています。贋作では光の反射が不均一な場合があります</li>
            <li><strong>液色と液面の状態</strong> — 正規品は均一な琥珀色で、透明感があります。贋作では色むら・濁り・沈殿物が見られる場合があります</li>
            <li><strong>瓶の形状と底面の刻印</strong> — 正規品は底面にロット番号・製造所コードがあります。贋作では刻印がない、または不自然な場合があります</li>
            <li><strong>購入経路の信頼性</strong> — 正規流通店・大手買取業者・海外オークションで購入したものは信頼性が高いと考えられます。個人間取引（メルカリ・ヤフオク）で購入したものは注意が必要です</li>
          </ol>

          <p>疑わしい場合は、お酒の買取専門店に<strong>鑑定査定</strong>を依頼することをおすすめします。</p>

          <h3 id="shinkyu">響30年の新型（現行）と旧型（金色の観音開き箱）の見分け方</h3>
          <div className="overflow-x-auto my-5 not-prose">
            <table className="w-full text-sm">
              <thead><tr className="border-b-2 border-amber/40 text-left text-warm-gray text-xs"><th className="py-2 pr-3">見る場所</th><th className="py-2 pr-3">現行ボトル（新型）</th><th className="py-2">旧ボトル（〜2007年頃・金色の観音開き箱）</th></tr></thead>
              <tbody><tr className="border-b border-warm-border/60"><th className="py-2 pr-3 text-left align-top whitespace-nowrap">外箱</th><td className="py-2 pr-3 align-top">革張りの化粧箱（LINXAS・バイセル）。ファイブニーズは「茶色の観音開き箱」、買取大吉は「白箱・茶色のケース」と説明</td><td className="py-2 align-top">金色の観音開きの化粧箱（LINXAS・バイセル・買取大吉・ファイブニーズ）。2007年頃までの流通とされる</td></tr><tr className="border-b border-warm-border/60"><th className="py-2 pr-3 text-left align-top whitespace-nowrap">キャップ天面</th><td className="py-2 pr-3 align-top">「響」のロゴ（ファイブニーズは「SUNTORY WHISKEY HIBIKI 響」の表記と説明）</td><td className="py-2 align-top">サントリーの花のマーク（通称「響マーク」）</td></tr><tr className="border-b border-warm-border/60"><th className="py-2 pr-3 text-left align-top whitespace-nowrap">キャップフィルム・ラベル</th><td className="py-2 pr-3 align-top">「HIBIKI」の表記がある（LINXAS はラベルに、買取大吉・ファイブニーズはキャップフィルムに「HIBIKI」）</td><td className="py-2 align-top">「HIBIKI」の表記がない（ファイブニーズはキャップフィルムが「SUNTORY」表記と説明）</td></tr><tr className="border-b border-warm-border/60"><th className="py-2 pr-3 text-left align-top whitespace-nowrap">ホログラムシール</th><td className="py-2 pr-3 align-top">時期によって有り・無しがある（下記）</td><td className="py-2 align-top">無し</td></tr></tbody>
            </table>
          </div>
          <p className="text-sm font-bold">ホログラムシールの有無について</p>
          <p>サントリーは公式ページ「ブランドを守る取り組みについてのご案内」で、響30年を含む響の一部製品に2種類のホログラムシールを貼付して出荷していると案内しています。①ボトル裏面のキャップシールに貼るホログラムシール（2022年2月以降を目途に出荷開始）と、②ボトル裏面のラベル上部に貼るホログラムシール（2024年3月以降製造分を目途に出荷開始予定）です。</p><p>同じページで、出荷時期の異なる商品が市場に混在しているため「ホログラムシールのない商品・1種類のみ貼付商品・2種類貼付商品」があること、個別の商品の貼付時期は案内していないこと、この取り組みは「真贋判定を目的としたものではありません」と明記しています。</p><p>このため、現行ボトルでもシールのない正規品があります。シールがないことだけで偽物とは判断できません。LINXAS・ストックラボ・大黒屋が「ホログラム有り／無し」で別の価格を掲示しているのはこの違いです。</p><p>大黒屋は「ホログラムシール有 響(QRコード)シール付」を別の行で掲示しています。サントリー公式のQRコードシールの案内は「サントリーウイスキー響 サントリーウイスキー100周年記念」について、ボトル裏面に二層式のQRコードシールを貼り、読み取り回数を確認できるとするもので、響30年の通常品にQRコードシールがあるかは公式ページに記載がありません。</p>
          <p className="text-[11px] text-warm-gray">出典: <a href="https://linxas.shop/whiskey/hibiki/hibiki30years/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">LINXAS</a>・<a href="https://www.sakekaitori.com/whisky/japanese_whiskey/hibiki_brand/hibiki30/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">ファイブニーズ</a>・<a href="https://buysell-kaitori.com/column/liquor-hibiki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">バイセル</a>・<a href="https://daikichi-kaitori.jp/column/hibiki30nenkaitori/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">買取大吉</a>の各ページ（2026-10-15確認）、<a href="https://www.suntory.co.jp/whisky/qrcodesticker/manual-hibiki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">サントリー「ブランドを守る取り組みについてのご案内」（2026-10-20確認）</a>・<a href="https://www.suntory.co.jp/whisky/qrcodesticker/manual-hibiki/100th/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">サントリー「QRコードシールのご案内」（響 100周年記念）</a>・<a href="https://www.j-cast.com/trend/2022/06/17439568.html" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">J-CAST ニュース（2022-06-17）</a>・<a href="https://gourmet.watch.impress.co.jp/docs/news/1572716.html" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">グルメ Watch（2024-02-29）</a></p>
          <p>上記の特徴は、各店の説明文とサントリーの発表をもとにまとめたものです（画像は転載していません）。花鳥風月はラベルのないクリスタルボトルに彫刻を施した免税店向けの限定品（LINXAS・まねきや）で、上記の新型・旧型とは別に査定されます。</p>

          <h2 id="partners">10. おすすめ買取業者3社の詳細レビュー</h2>

          <p>PeatBid編集部が、響30年と同じ価格帯の銘柄に対応している買取業者を選定しました。それぞれ得意とする領域が異なるため、目的に応じてご利用ください。</p>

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

          <p>響30年を売却する際の標準的な流れを、5つのステップにまとめました。</p>

          <ol>
            <li><strong>状態確認・付属品の準備</strong> — ボトル本体の状態を確認し、外箱・冊子・カートン等の付属品を揃えます</li>
            <li><strong>相場の確認</strong> — 当サイトなどで現在の相場を確認し、お持ちのボトルの目安価格を把握します</li>
            <li><strong>複数の業者への見積もり依頼</strong> — ヒカカク！の一括査定で3〜5社、お酒の買取専門店に個別で2〜3社、合計5〜8社から見積もりを取得します</li>
            <li><strong>査定額の比較・業者の選定</strong> — 査定額だけでなく、手数料・キャンセル料・送料・支払い方法を含めて判断します</li>
            <li><strong>売却契約・入金の確認</strong> — 売却契約後、店頭買取では即日現金、宅配買取では1〜3営業日での銀行振込が一般的です</li>
          </ol>

          <p>全体の所要期間は<strong>1〜2週間</strong>が目安です。</p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-6 my-8 not-prose">
            <h3 className="font-bold text-base mb-3 text-center">響30年の無料一括査定のご案内</h3>
            <p className="text-sm text-warm-gray text-center mb-4">複数の業者の査定額を比較できます。査定料・キャンセル料は無料です。</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="amber-cta block text-center text-sm py-3 rounded-lg">ヒカカク！で一括査定</a>
              <a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.1195.3067&dna=48268" target="_blank" rel="nofollow noopener sponsored" className="block bg-peat text-cream text-center text-sm font-bold py-3 rounded-lg hover:bg-peat-light transition-colors">バイセルで売却</a><img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.1195.3067&dna=48268" width={1} height={1} alt="" style={{ border: "none" }} />
              <a href="https://www.licasta.com/" target="_blank" rel="noopener noreferrer nofollow" className="block bg-cream border border-amber text-amber-dark text-center text-sm font-bold py-3 rounded-lg hover:bg-gold-bg transition-colors">リカスタで宅配買取</a>
            </div>
          </div>

          <h3 id="akibin">響30年の空き瓶・空箱の買取</h3>
          <p>空き瓶の買取に対応している店舗があります。LINXAS（リンクサス）は響30年の空き瓶の買取実績を公開しており、次の7件が掲載されています。</p>
          <ul className="text-sm"><li>2025年9月5日　空き瓶　<strong>2,500円</strong></li><li>2024年7月7日　空き瓶　<strong>2,500円</strong></li><li>2024年3月22日　箱なし 空き瓶　<strong>2,500円</strong></li><li>2023年10月5日　箱付き（空き瓶）　<strong>12,000円</strong></li><li>2023年10月3日　【空き瓶】観音開き　<strong>8,000円</strong></li><li>2022年9月22日　観音 空瓶　<strong>20,000円</strong></li><li>2022年3月10日　空き瓶 完備　<strong>8,000円</strong></li></ul>
          <p className="text-[11px] text-warm-gray">出典: <a href="https://linxas.shop/whiskey/hibiki/hibiki30years/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">LINXAS（リンクサス）の掲載ページ</a>（空き瓶の実績をすべて転記・2026年11月24日確認）</p>
          <p>買取大吉は、中身が空でも「数千～数万円と高値で取引されています」とし、理由にボトルがカガミクリスタル製であること、ボトルだけを集めるコレクターがいること、箱や冊子を後から揃えたい需要を挙げています（記事公開 2025-12-31）。（出典: <a href="https://daikichi-kaitori.jp/column/hibiki30nenkaitori/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">買取大吉</a>）</p>
          <p>一方で、バイセルの同じ記事は開封済みの響を「基本的に買取が難しい」としており、空き瓶・空箱を買い取るかどうかは店舗によって異なります。空き瓶を売却する場合は、LINXAS のように空き瓶の実績を公開している店に、箱・冊子の有無と瓶の状態（キャップ・ラベル）を伝えて事前に確認してください。</p>

          <h3 id="zeikin">響30年を売ったときの税金</h3>
          <p>国税庁のタックスアンサー <a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3105.htm" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">No.3105 譲渡所得の対象となる資産と課税方法</a> は、「家具、じゅう器、通勤用の自動車、衣服などの生活に通常必要な動産の譲渡による所得」を課税しない所得としたうえで、「ただし、貴金属や宝石、書画、骨とうなどで、1個または1組の価額が30万円を超えるものの譲渡による所得は除きます」としています（令和8年4月1日現在法令等）。</p>
          <p>ウイスキーがこの「書画、骨とうなど」に当たるかは、同ページには記載されていません。ただし、響30年は1本で30万円を超える価格で取引されている（本ページの店舗掲示価格・ヤフオク中央値）ため、生活用動産として非課税になると判断せず、課税される前提で計算しておくことをおすすめします。</p>
          <p>課税される場合は総合課税の譲渡所得で、計算は次のとおりです（<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/joto/3152.htm" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">No.3152 譲渡所得の計算のしかた（総合課税）</a>）。</p>
          <ul>
            <li>譲渡所得の金額 ＝ 譲渡価額 −（取得費 ＋ 譲渡費用）− 50万円（特別控除。その年の譲渡益の合計から差し引く）</li>
            <li>保有期間が5年以内の場合は短期（全額が課税対象）、5年を超える場合は長期（2分の1が課税対象）</li>
          </ul>
          <p>給与を1か所から受けている会社員の方は、給与所得・退職所得以外の所得の合計が20万円を超えると確定申告が必要です（<a href="https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">No.1900 給与所得者で確定申告が必要な人</a>）。</p>
          <p>計算例（仮定の数字）: 定価125,000円（税別・2022年3月まで）の響30年を税込137,500円で買って5年を超えて持ち、530,000円で1本売った（譲渡費用0円）場合、譲渡益は392,500円で、特別控除50万円の範囲に収まるため譲渡所得は0円です。同じ年にほかの高額品も売却した場合は、合計で判定します。購入時のレシートなど、取得費が分かる資料は保管しておいてください。</p>
          <p>相続したボトルや、繰り返し売買している場合などは、扱いが異なることがあります。詳しくは <Link href="/articles/whisky-kaitori-zeikin/" className="text-amber-dark underline hover:text-burgundy">ウイスキー買取の税金</Link> の記事で解説しています。個別の判断については、税務署・税理士にご確認ください。</p>

          <h2 id="faq">12. 響30年に関するよくある質問</h2>

          <div className="space-y-3 not-prose">
            {[{ q: '響30年の市場相場はいくらですか？', a: '響30年の市場相場は535,125円（Yahoo Auctions 過去180日の落札中央値、サンプル数 n=176、取得日 2026-12-28）。業者の買取査定額は各社の在庫状況・キャンペーン・状態評価により変動するため、最新の査定額は LINXAS / バイセル / 福ちゃん など各業者のページで直接ご確認ください。' }, { q: '響30年の買取価格は店舗によって異なりますか？', a: '異なります。2027-01-01 に各店の公開ページで確認した掲示価格は、LINXAS（リンクサス） 540,000円（響30年 新型 ホログラム緑シール付き・2026-11-29更新）、ファイブニーズ 537,000円（響30年 700ml・2026-11-30更新）、ストックラボ 515,000〜516,000円（響30年 ホログラムシールあり・2026-12-31更新）、リカスタ 530,000円（響 30年 現行品・日付表記なし更新）、大黒屋 515,000円（響 30年 ホログラムシール有 響(QRコード)シール付・2026-12-29更新）、買取大吉 670,000円／640,000円（響 30年 0.7l 43％（種類別参考買取価格相場一覧）・2027-01-01更新）でした。ボトルの仕様や付属品、店舗の在庫状況によっても変わるため、売却前に複数の店舗で査定を受けて比較してください。' }, { q: '響30年を高く売るコツは？', a: '(1)外箱・冊子・カートン等の付属品を揃える、(2)未開封のまま売る、(3)複数の業者で相見積もりを取る、(4)直射日光を避けて縦置きで保管する、(5)売却の時期を年末年始・お中元の時期に合わせる、の5点が基本です。' }, { q: '開封済みの響30年でも買取できますか？', a: 'はい、買取の対象となる場合があります。業界一般の目安として、残量9割以上の場合は市場相場の30〜40%程度、半分以下では大幅な減額となる傾向があります（評価基準は業者により異なります）。蓋が確実に閉まっており、ラベル・付属品の状態が良好であれば、査定額が高くなる傾向があります。実際の査定額は各業者のページでご確認ください。' }, { q: '響30年は箱なしでも買取してもらえますか？', a: 'はい、買取可能です。未開封・箱なし（ラベル良好）の業界一般の目安は市場相場の80〜90%程度（約428,100〜481,610円）で、完品と比べて1〜2割の減額が目安です。冊子やカートンが一部でも残っている場合は、あわせて査定に出すと評価の対象になります。減額幅は業者により異なるため、箱なしの場合は特に複数社での相見積もりをおすすめします。' }, { q: '響30年に偽物・贋作はありますか？', a: '高額銘柄ほど贋作のリスクが高くなります。**ラベルの印刷品質・キャップとホログラム・液色・瓶の刻印・購入経路の信頼性**の5点で確認します。疑わしい場合は、お酒の買取に関する専門知識を持つ業者に鑑定査定をご依頼ください。' }, { q: '響30年の保管方法は？', a: '(1)直射日光・蛍光灯を避ける、(2)室温15〜20℃・湿度50〜70%を保つ、(3)縦置きで保管する（横置きはコルクの劣化につながります）、(4)外箱に入れて保管する、(5)振動の少ない場所に置く、の5点が基本です。長期保有の場合は、保険への加入もご検討ください。' }, { q: '響30年は税金がかかりますか？', a: 'かかる場合があります。国税庁（タックスアンサー No.3105）は、家具・衣服など生活に通常必要な動産の売却は課税しないとする一方、「貴金属や宝石、書画、骨とうなどで、1個または1組の価額が30万円を超えるもの」は除くとしています。ウイスキーがこの「書画、骨とうなど」に当たるかは同ページに記載されていませんが、響30年は1本で30万円を超えて取引されるため、非課税と判断せず確認が必要です。課税される場合は総合課税の譲渡所得で、売却額−(取得費＋譲渡費用)から特別控除50万円（その年の譲渡益の合計から）を引き、保有期間が5年を超える場合は2分の1が課税対象です（No.3152）。給与を1か所から受けている会社員の方は給与・退職所得以外の所得の合計が20万円を超えると確定申告が必要です（No.1900）。個別の判断は税務署・税理士にご確認ください。' }, { q: '響30年の空き瓶や空箱だけでも売れますか？', a: '店舗により異なります。LINXAS は響30年の空き瓶の買取実績を公開しており、2022-03-10〜2025-09-05 の7件で 2,500円〜20,000円でした（観音開きの空き瓶 20,000円、箱付きの空き瓶 12,000円など）。一方、バイセルは開封済みの響は基本的に買取が難しいとしています。空き瓶の実績を公開している店に事前に確認してください。' }, { q: '響30年の有田焼・九谷焼ボトルはいくらですか？', a: '陶器ボトルは通常のボトルと別の限定品で、バイセルは有田焼ボトルを〜998,700円（2025年11月時点の上限目安）、買取大吉は有田焼90万〜120万円・九谷焼110万円以上（日付表記なし・記事公開2025-12-31）としています。専門店の響30年のページには陶器ボトルの掲示価格がなく、上記は時点の古い値のため、個別に査定を受けてください。' }, { q: '響30年を売る時期はいつがよいですか？', a: '需要が高まる**年末年始・お中元・お歳暮の時期**は高値の傾向があります。また、終売・休売の報道直後にプレミア価格が上昇する場合もあります。' }, { q: '響30年と他の銘柄は、どちらを先に売るべきですか？', a: '市場の流動性・価格の安定性・ご自身の保有目的を踏まえてご判断ください。希少度が高い銘柄ほど長期保有でプレミア価格が付く傾向があるため、**急ぎでなければ希少銘柄は保有を続け、流通量の多い銘柄から先に売却する**方法があります。' }].map((faq) => (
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

          <h2>響30年に関するその他の解説</h2>
          <p>響30年に関するテーマ別の解説は、以下のページをご覧ください。</p>
          <ul>
              <li><Link href="/articles/hibiki-nisemono-mikata/" className="text-amber-dark hover:underline font-bold">響（全種）の偽物の見分け方</Link></li>
              <li><Link href="/articles/hibiki-30-takaku-uru/" className="text-amber-dark hover:underline">響30年の高価売却のポイント</Link></li>
              <li><Link href="/articles/hibiki-30-nisemono-mikata/" className="text-amber-dark hover:underline">響30年の偽物の見分け方</Link></li>
              <li><Link href="/articles/hibiki-30-ranking/" className="text-amber-dark hover:underline">響30年の買取業者ランキング</Link></li>
              <li><Link href="/articles/hibiki-30-rekishi/" className="text-amber-dark hover:underline">響30年の歴史と特徴</Link></li>
              <li><Link href="/articles/hibiki-30-kihaku/" className="text-amber-dark hover:underline">響30年の希少性・投資価値</Link></li>
              <li><Link href="/articles/hibiki-30-auction-suii/" className="text-amber-dark hover:underline">響30年のオークション推移</Link></li>
              <li><Link href="/articles/hibiki-30-kaifu-zumi/" className="text-amber-dark hover:underline">響30年の開封済みボトルの買取</Link></li>
              <li><Link href="/articles/hibiki-30-hako-nashi/" className="text-amber-dark hover:underline">響30年の箱なしボトルの買取</Link></li>
              <li><Link href="/articles/hibiki-30-label-yogore/" className="text-amber-dark hover:underline">響30年のラベル汚れがある場合の査定</Link></li>
          </ul>

          <h2>関連銘柄の買取相場</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
            <Link href="/articles/yamazaki-25-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">関連銘柄</span><p className="text-sm font-bold mt-1">山崎25年 の買取相場</p><p className="text-xs text-warm-gray mt-1">市場相場 864,100円</p></Link>
            <Link href="/articles/yoichi-20-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">関連銘柄</span><p className="text-sm font-bold mt-1">余市20年 の買取相場</p><p className="text-xs text-warm-gray mt-1">市場相場 250,000円</p></Link>
            <Link href="/articles/taketsuru-25-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">関連銘柄</span><p className="text-sm font-bold mt-1">竹鶴25年 の買取相場</p><p className="text-xs text-warm-gray mt-1">市場相場 198,000円</p></Link>
            <Link href="/articles/yamazaki-18-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">関連銘柄</span><p className="text-sm font-bold mt-1">山崎18年 の買取相場</p><p className="text-xs text-warm-gray mt-1">市場相場 93,011円</p></Link>
            <Link href="/articles/karuizawa-12-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">関連銘柄</span><p className="text-sm font-bold mt-1">軽井沢12年 の買取相場</p><p className="text-xs text-warm-gray mt-1">市場相場 76,998円</p></Link>
            <Link href="/articles/yoichi-15-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">関連銘柄</span><p className="text-sm font-bold mt-1">余市15年 の買取相場</p><p className="text-xs text-warm-gray mt-1">市場相場 76,750円</p></Link>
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
