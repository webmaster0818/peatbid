import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import MarketPriceCard from "@/components/MarketPriceCard";
import priceData from "@/data/price-history/yamazaki-nv.json";

export const metadata: Metadata = {
  title: '【毎週更新】山崎ノンエイジの買取相場｜ヤフオク落札中央値10,175円基準【2026年12月】',
  description: '山崎ノンエイジ（NV・700ml）の買取価格は6店の掲示で8,500〜9,800円、箱なしも8,500〜9,800円（2027年1月1日に7店の掲載ページで確認）。冒頭に店別の買取価格表、毎週更新のヤフオク落札中央値、180ml・100周年ラベルの価格、2019〜2026年の推移と定価改定も掲載。',
};

function FaqSchema() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{ "@type": "Question", "name": '今の山崎ノンエイジの買取相場はいくらですか？', "acceptedAnswer": { "@type": "Answer", "text": '山崎ノンエイジのヤフオク実落札（過去180日・IQR外れ値除去）の中央値は10,175円です（サンプル数 n=260、取得日 2026-12-28・毎週月曜に更新）。業者の買取査定額は各社の在庫状況・キャンペーン・状態評価により変動するため、最新の査定額は LINXAS / バイセル / 福ちゃん など各業者のページで直接ご確認ください。' } }, { "@type": "Question", "name": '山崎ノンエイジの買取価格は店舗によって異なりますか？', "acceptedAnswer": { "@type": "Answer", "text": '異なります。2027-01-01 に各店の公開ページで確認した掲示価格は、LINXAS（リンクサス） 8,800円（山崎NV 700ml・2026-12-24更新）、ファイブニーズ 9,400円（山崎NV 700ml・2026-11-30更新）、ストックラボ 8,800〜9,800円（山崎 NV／NV 箱なし／NV 100周年・2026-12-31更新）、大黒屋 8,500円（山崎 NV シングルモルト 700ml・2026-12-29更新）、リカスタ 8,600円（山崎NV 現行品 700ml・日付表記なし更新）、キングラムリカー 8,500円（山崎（NV）700ml・2026-12-29更新）でした。ボトルの仕様や付属品、店舗の在庫状況によっても変わるため、売却前に複数の店舗で査定を受けて比較してください。' } }, { "@type": "Question", "name": '「山崎 年代指定なし」と山崎ノンエイジは同じものですか？', "acceptedAnswer": { "@type": "Answer", "text": 'はい、同じものです。「山崎 年代指定なし」「山崎 NV」は、熟成年数の表記がないボトル（山崎ノンエイジ）を指す別の表記です。本ページの相場（10,175円）を目安としてご利用いただけます。' } }, { "@type": "Question", "name": '山崎ノンエイジを高く売るコツは？', "acceptedAnswer": { "@type": "Answer", "text": '(1)外箱・冊子・カートン等の付属品を揃える、(2)未開封のまま売る、(3)複数の業者で相見積もりを取る、(4)直射日光を避けて縦置きで保管する、(5)売却の時期を年末年始・お中元の時期に合わせる、の5点が基本です。' } }, { "@type": "Question", "name": '開封済みの山崎ノンエイジでも買取できますか？', "acceptedAnswer": { "@type": "Answer", "text": 'はい、買取の対象となる場合があります。業界一般の目安として、残量9割以上の場合は市場相場の30〜40%程度、半分以下では大幅な減額となる傾向があります（評価基準は業者により異なります）。蓋が確実に閉まっており、ラベル・付属品の状態が良好であれば、査定額が高くなる傾向があります。実際の査定額は各業者のページでご確認ください。' } }, { "@type": "Question", "name": '山崎ノンエイジは箱なしでも買取してもらえますか？', "acceptedAnswer": { "@type": "Answer", "text": 'はい、買取可能です。未開封・箱なし（ラベル良好）の業界一般の目安は市場相場の80〜90%程度（約8,140〜9,160円）で、完品と比べて1〜2割の減額が目安です。冊子やカートンが一部でも残っている場合は、あわせて査定に出すと評価の対象になります。減額幅は業者により異なるため、箱なしの場合は特に複数社での相見積もりをおすすめします。' } }, { "@type": "Question", "name": '山崎ノンエイジに偽物・贋作はありますか？', "acceptedAnswer": { "@type": "Answer", "text": '高額銘柄ほど贋作のリスクが高くなります。**ラベルの印刷品質・キャップとホログラム・液色・瓶の刻印・購入経路の信頼性**の5点で確認します。疑わしい場合は、お酒の買取に関する専門知識を持つ業者に鑑定査定をご依頼ください。' } }, { "@type": "Question", "name": '山崎ノンエイジの保管方法は？', "acceptedAnswer": { "@type": "Answer", "text": '(1)直射日光・蛍光灯を避ける、(2)室温15〜20℃・湿度50〜70%を保つ、(3)縦置きで保管する（横置きはコルクの劣化につながります）、(4)外箱に入れて保管する、(5)振動の少ない場所に置く、の5点が基本です。長期保有の場合は、保険への加入もご検討ください。' } }, { "@type": "Question", "name": '山崎ノンエイジは税金がかかりますか？', "acceptedAnswer": { "@type": "Answer", "text": '年間の売却益が50万円を超え、給与所得者の場合に他の所得と合わせて20万円を超えると、譲渡所得として確定申告が必要です。保有期間5年超の場合、長期譲渡所得として課税対象額が1/2に軽減されます。' } }, { "@type": "Question", "name": '山崎ノンエイジを売る時期はいつがよいですか？', "acceptedAnswer": { "@type": "Answer", "text": '需要が高まる**年末年始・お中元・お歳暮の時期**は高値の傾向があります。また、終売・休売の報道直後にプレミア価格が上昇する場合もあります。' } }, { "@type": "Question", "name": '山崎ノンエイジと他の銘柄は、どちらを先に売るべきですか？', "acceptedAnswer": { "@type": "Answer", "text": '市場の流動性・価格の安定性・ご自身の保有目的を踏まえてご判断ください。希少度が高い銘柄ほど長期保有でプレミア価格が付く傾向があるため、**急ぎでなければ希少銘柄は保有を続け、流通量の多い銘柄から先に売却する**方法があります。' } }] }) }} />;
}

const tocItems = [
  { id: "summary", label: "1. 山崎ノンエイジの概要" },
  { id: "distillery", label: "2. 蒸溜所の歴史と特徴" },
  { id: "tasting", label: "3. テイスティングノート" },
  { id: "current-price", label: "4. 現在の市場相場（Yahoo中央値）" },
  { id: "store-prices", label: "4-2. 買取店の掲示価格（7店）・推移・定価" },
  { id: "state-price", label: "5. 状態別の業界目安" },
  { id: "price-reasons", label: "6. 価格を左右する要因" },
  { id: "auction", label: "7. オークション落札データ" },
  { id: "takaku-uru", label: "8. 高く売るための7つのポイント" },
  { id: "fake", label: "9. 偽物・贋作の見分け方" },
  { id: "partners", label: "10. おすすめ買取業者3社" },
  { id: "process", label: "11. 売却プロセス5ステップ" },
  { id: "faq", label: "12. よくある質問" },
];

export default function YamazakiNvKaitoriPage() {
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
            <li><span className="text-foreground">山崎ノンエイジ</span></li>
          </ol>
        </nav>

        <div className="article-hero mb-8">
          <Image src="/images/heroes/yamazaki-nv.png" alt="山崎ノンエイジの買取相場" width={1200} height={440} className="w-full h-[220px] object-cover rounded-xl" priority />
          <div className="article-hero-overlay rounded-xl" />
        </div>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">山崎ノンエイジ（NV）の買取相場・買取価格【2026年12月】箱あり・箱無しの差と7店の掲示価格</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: 2027-01-01 / 編集: <Link href="/editorial/" className="text-amber-dark underline hover:text-burgundy">PeatBid編集部</Link>（<Link href="/methodology/" className="text-amber-dark underline hover:text-burgundy">編集ポリシー</Link>）</p>

          <section aria-labelledby="quick-price" className="bg-white border-2 border-amber/40 rounded-xl p-5 mb-8 not-prose">
            <h2 id="quick-price" className="text-lg font-bold text-ink mb-2">山崎NV（ノンエイジ）の店舗別の買取価格（2027年1月1日確認）</h2>
            <p className="text-sm text-ink mb-3"><strong>山崎ノンエイジ（NV・700ml）の買取価格は、6店の掲示で 8,500〜9,800円、箱なしも 8,500〜9,800円</strong> です（2027年1月1日に7店すべての掲載ページを確認。11月15日の確認時の 9,000〜10,000円から6店とも下がりました）。箱なしの価格を掲示している4店（ストックラボ・LINXAS・キングラムリカー・リカスタ）のうち3店は箱ありと同じ金額で、リカスタは箱なしが 100円 低い 8,500円 です。バイセルの掲示（〜6,800円）だけは2025年11月時点の値です。下の表は買取店が自社サイトに掲示している価格で、店ごとの出典リンクは <a href="#store-prices" className="text-amber-dark underline hover:text-burgundy">4-2. 買取店の掲示価格</a> にあります。<strong>価格推移</strong>は、LINXAS の買取価格グラフで 2024年3月 14,000円 → 2024年10月 9,500円 → 2026年10月 9,600円、ファイブニーズの月次の参考買取価格で 2025年 7,500〜8,000円 → 2026年10月 9,600円 → 11月 9,400円 です。定価（サントリーの希望小売価格・税別）は 4,500円 → 7,000円（2024年4月出荷分）→ 7,500円（2026年4月出荷分）と改定され、2026年11月5日には2027年4月出荷分からの改定も発表されています（山崎の新価格は未確認）。詳しくは <a href="#longterm" className="text-amber-dark underline hover:text-burgundy">長期の価格推移</a>・<a href="#teika" className="text-amber-dark underline hover:text-burgundy">定価の推移</a> へ。ほかのノンエイジは <Link href="/articles/hakushu-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy">白州NV</Link>・<Link href="/articles/yoichi-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy">余市NV</Link>・<Link href="/articles/miyagikyo-nv-kaitori/" className="text-amber-dark underline hover:text-burgundy">宮城峡NV</Link> へ。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b-2 border-amber/40 text-left text-warm-gray text-xs"><th className="py-2 pr-3">店舗</th><th className="py-2 pr-3 text-right">買取価格（700ml・掲示）</th><th className="py-2">条件・店舗側の更新日</th></tr></thead>
                <tbody><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">ストックラボ</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">8,800〜9,800円</td><td className="py-2 text-xs text-warm-gray">NV・NV 箱なし・NV 100周年とも同レンジ／最終更新 2026-12-31</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">LINXAS（リンクサス）</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">8,800円</td><td className="py-2 text-xs text-warm-gray">箱あり・箱なし同額／価格更新日 2026-12-24</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">キングラムリカー</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">8,500円</td><td className="py-2 text-xs text-warm-gray">箱の有無問わず・背面ラベルのQRコード印字が無いものは -1,000円／更新日 2026-12-29</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">ファイブニーズ</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">9,400円</td><td className="py-2 text-xs text-warm-gray">参考買取価格・箱の区分なし／2026-11-30更新</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">リカスタ</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">8,600円</td><td className="py-2 text-xs text-warm-gray">現行品・箱付き。箱なし 8,500円（100周年ラベルは箱付き 8,800円・箱なし 8,600円）／日付表記なし</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">大黒屋</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">8,500円</td><td className="py-2 text-xs text-warm-gray">箱の区分なし・100周年記念ラベルも 8,500円・海外向けラベル 6,500円／更新日 2026-12-29</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">バイセル</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">〜6,800円</td><td className="py-2 text-xs text-warm-gray">未使用・付属品完備を想定した参考価格／2025年11月時点（ページの注記）</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">180ml（参考）</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">1,000〜2,200円</td><td className="py-2 text-xs text-warm-gray">大黒屋 1,000円・リカスタ 2,000円・LINXAS 2,000円・キングラムリカー 2,200円</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">ほかのNV（参考・ストックラボ）</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">3,500〜9,800円</td><td className="py-2 text-xs text-warm-gray">白州NV 8,800〜9,800円・余市NV 4,000〜5,000円・宮城峡NV 3,500〜4,500円／最終更新 2026-12-31</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">参考: ヤフオク落札中央値（個人間の取引）</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">10,175円</td><td className="py-2 text-xs text-warm-gray">PeatBid 集計・取得日 2026-12-28・毎週更新（店舗の買取額ではありません）</td></tr></tbody>
              </table>
            </div>
            <p className="text-[12px] text-warm-gray leading-relaxed mt-3">PeatBid編集部が 2027-01-01 に各店の掲載ページで確認した値です（店舗側の更新日は各ページの記載）。掲示価格は未開封・状態良好を前提にした参考額で、実際の買取額は査定で決まります。</p>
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

          <h2 id="summary">1. 山崎ノンエイジの概要</h2>

          <p>山崎ノンエイジはジャパニーズウイスキーの代表的な銘柄の一つで、山崎蒸溜所が手がけるノンエイジ（NV）のボトルです。サントリー山崎のノンエイジ。日本ウイスキーの代表的な定番品。</p>

          <p>なお、山崎ノンエイジはラベルに熟成年数の表記がないボトルで、オークションや買取店では「<strong>山崎 年代指定なし</strong>」「<strong>山崎 NV（ノンヴィンテージ）</strong>」とも表記されます。いずれも本ページの相場を目安としてご利用いただけます。</p>

          <div className="bg-cream/40 border border-amber/40 rounded-xl p-4 my-5 not-prose">
            <p className="text-sm text-ink">🔀 「12年」など熟成年数の表記がある山崎をお探しの方はこちら → <Link href="/articles/yamazaki-12-kaitori/" className="text-amber-dark underline font-bold">山崎12年の買取相場ガイド</Link></p>
          </div>


          <p>本記事の市場相場は <strong>Yahoo Auctions 過去180日の落札データを集計した中央値</strong>（IQR外れ値除去後）に基づきます。山崎ノンエイジは希少度<strong>コモン</strong>クラスに分類しています。現行品として安定して流通している銘柄帯です。銘柄によってはプレミア価格が付く場合があり、コレクターの入門品として安定した需要があります。</p>

          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><td><strong>カテゴリ</strong></td><td>ジャパニーズウイスキー</td></tr>
                <tr><td><strong>蒸溜所/メーカー</strong></td><td>山崎蒸溜所</td></tr>
                <tr><td><strong>熟成年数</strong></td><td>ノンエイジ（NV）</td></tr>
                <tr><td><strong>アルコール度数</strong></td><td>43%</td></tr>
                <tr><td><strong>容量</strong></td><td>700ml</td></tr>
                <tr><td><strong>希少度</strong></td><td>コモン</td></tr>
                <tr><td><strong>市場相場（Yahoo中央値）</strong></td><td><strong>10,175円</strong></td></tr>
              </tbody>
            </table>
          </div>

          <h2 id="distillery">2. 山崎蒸溜所の歴史と特徴</h2>

          <div className="relative w-full h-[200px] md:h-[260px] rounded-xl overflow-hidden mb-5 not-prose">
            <Image src="/images/distillery-japanese.png" alt="山崎蒸溜所の蒸溜所イメージ" fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" />
          </div>

          <p>1923年（大正12年）にサントリーが京都・山崎に開設した、日本最初の本格モルトウイスキー蒸溜所です。三方を山に囲まれた湿潤な気候のもと、千利休が茶の湯に使ったとされる湧水「離宮の水」を仕込み水に用いています。山崎は日本のウイスキー文化発祥の地とされ、国際的にも高く評価されています。</p>

          <p>山崎蒸溜所のジャパニーズウイスキーは、二次流通市場で継続的に取引されています。蒸溜所の歴史と製法は、山崎ノンエイジのような銘柄の市場価値に影響しています。</p>

          <p>同じ蒸溜所の他の銘柄や同年代の銘柄と比べることで、山崎ノンエイジの市場における位置付けを確認できます。他のグレード・他の蒸溜所の銘柄は、ページ下部の関連銘柄のリンクからご覧いただけます。</p>

          <h2 id="tasting">3. テイスティングノート</h2>

          <p>山崎ノンエイジの味わいは、熟成期間中に樽から溶け出した成分と、山崎蒸溜所の蒸溜技術によって形成されています。</p>

          <p>リンゴ・洋ナシなどのフレッシュな果実の香りが軽やかに広がり、バニラ・蜂蜜の柔らかな甘みがあります。フィニッシュは短めから中程度で、飲みやすい味わいです。</p>

          <p>飲用ではなくコレクション・投資目的で保有する場合は、開栓せずに保管することが価値を保つための基本です。開栓すると、香味の揮発と空気との接触による酸化が進み、二次流通市場での評価が大きく下がります。</p>

          <h2 id="current-price">4. 現在の市場相場（Yahoo中央値）</h2>

          <p>山崎ノンエイジの市場相場は、本記事冒頭の <strong>市場相場カード</strong> に記載の通り <strong>10,175円</strong> です。これは Yahoo Auctions の過去180日の落札データから IQR 外れ値を除去した上で算出した中央値（n=260件）であり、特定の業者の買取価格ではなく、二次流通市場の実勢値を反映しています。</p>

          <div className="bg-white border border-warm-border rounded-xl p-5 my-6 not-prose">
            <p className="text-sm font-bold text-ink mb-3">山崎ノンエイジの買取相場 直近12週の推移（ヤフオク落札中央値・毎週更新）</p>
            <svg viewBox="0 0 640 210" role="img" aria-label="山崎ノンエイジのヤフオク落札中央値の週次推移グラフ" className="w-full h-auto">
              <line x1="66" y1="38.9" x2="622" y2="38.9" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="60" y="42.4" fontSize="10" fill="#807565" textAnchor="end">10,175</text>
              <line x1="66" y1="97.0" x2="622" y2="97.0" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="60" y="100.5" fontSize="10" fill="#807565" textAnchor="end">10,120</text>
              <line x1="66" y1="155.1" x2="622" y2="155.1" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="60" y="158.6" fontSize="10" fill="#807565" textAnchor="end">10,065</text>
              <polyline points="66.0,153.0 116.5,101.2 167.1,38.9 217.6,38.9 268.2,38.9 318.7,95.9 369.3,38.9 419.8,155.1 470.4,38.9 520.9,38.9 571.5,38.9 622.0,38.9" fill="none" stroke="#C9923D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="66.0" cy="153.0" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-10-12: 10,067円（サンプル n=274件）</title></circle>
              <circle cx="116.5" cy="101.2" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-10-19: 10,116円（サンプル n=274件）</title></circle>
              <circle cx="167.1" cy="38.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-10-26: 10,175円（サンプル n=274件）</title></circle>
              <circle cx="217.6" cy="38.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-02: 10,175円（サンプル n=272件）</title></circle>
              <circle cx="268.2" cy="38.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-09: 10,175円（サンプル n=270件）</title></circle>
              <circle cx="318.7" cy="95.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-16: 10,121円（サンプル n=268件）</title></circle>
              <circle cx="369.3" cy="38.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-23: 10,175円（サンプル n=272件）</title></circle>
              <circle cx="419.8" cy="155.1" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-30: 10,065円（サンプル n=274件）</title></circle>
              <circle cx="470.4" cy="38.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-12-07: 10,175円（サンプル n=268件）</title></circle>
              <circle cx="520.9" cy="38.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-12-14: 10,175円（サンプル n=268件）</title></circle>
              <circle cx="571.5" cy="38.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-12-21: 10,175円（サンプル n=260件）</title></circle>
              <circle cx="622.0" cy="38.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-12-28: 10,175円（サンプル n=260件）</title></circle>
              <text x="618.0" y="28.9" fontSize="11" fontWeight="bold" fill="#8A5A18" textAnchor="end">10,175円</text>
              <text x="66.0" y="198" fontSize="10" fill="#807565" textAnchor="middle">10/12</text>
              <text x="318.7" y="198" fontSize="10" fill="#807565" textAnchor="middle">11/16</text>
              <text x="622.0" y="198" fontSize="10" fill="#807565" textAnchor="middle">12/28</text>
            </svg>
            <p className="text-[11px] text-warm-gray leading-relaxed mt-2">期間 2026-10-12〜2026-12-28（週次12点・各点のサンプル数 n=260〜274件）。出典: ヤフオク実落札データの週次中央値（過去180日・IQR外れ値除去）・毎週月曜に更新。買取額を保証するものではありません。</p>
          </div>

          <p>業者の<strong>買取査定額</strong>は、この市場相場をベースに各社が在庫状況・キャンペーン・状態評価・利益率を加味して算出するため、市場相場よりも低めに出るのが一般的です（業界一般の目安として市場相場の60〜80%程度のレンジ）。同じボトルでも業者により査定額が<strong>10〜20%</strong>異なることもあるため、<strong>3社以上、できれば4社以上で相見積もり</strong>を取ることをおすすめします。</p>

          <p>当サイトでは、以下の3業者のページへのリンクを参考として掲載しています（各社の最新の査定額・キャンペーンは、各社のページでご確認ください）。</p>

          <ul>
            <li><a href="https://linxas.shop/whiskey/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">LINXAS</a> — 銘柄別の買取参考価格を公開している専門店です</li>
            <li><a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.1195.3067&dna=48268" target="_blank" rel="nofollow noopener sponsored" className="text-amber-dark underline hover:text-burgundy">バイセル</a><img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.1195.3067&dna=48268" width={1} height={1} alt="" style={{ border: "none" }} /> — 東証グロース上場企業が運営し、出張・店頭・宅配の3つの方式に対応しています</li>
            <li><a href="https://px.a8.net/svt/ejp?a8mat=4BGV64+87B8JM+35HU+1NO9YQ" target="_blank" rel="nofollow noopener sponsored" className="text-amber-dark underline hover:text-burgundy">福ちゃん</a><img src="https://www14.a8.net/0.gif?a8mat=4BGV64+87B8JM+35HU+1NO9YQ" width={1} height={1} alt="" style={{ border: "none" }} /> — 株式会社REGATEが運営する買取専門店で、お酒の査定にも対応しています</li>
          </ul>

          <h3 id="store-prices">山崎ノンエイジの買取店の掲示価格（店舗別比較・2027年1月1日確認）</h3>

          <p>各店が自社サイトに公開している山崎ノンエイジの参考買取価格を、PeatBid編集部が 2027-01-01 に各ページで確認した値です。「店舗側の更新日」は、各ページに記載されている価格の更新日です。</p>

          <div className="overflow-x-auto my-5 not-prose">
            <table className="w-full text-sm">
              <thead><tr className="border-b-2 border-amber/40 text-left text-warm-gray text-xs"><th className="py-2 pr-3">店舗</th><th className="py-2 pr-3">ボトル・条件</th><th className="py-2 pr-3 text-right">掲示価格</th><th className="py-2 pr-3">店舗側の更新日</th><th className="py-2">出典</th></tr></thead>
              <tbody><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">LINXAS（リンクサス）</td><td className="py-2 pr-3">山崎NV 700ml<br /><span className="text-warm-gray text-xs">箱あり・箱なし同額</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">8,800円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-24</td><td className="py-2"><a href="https://linxas.shop/whiskey/yamazaki/yamazakinv/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">ファイブニーズ</td><td className="py-2 pr-3">山崎NV 700ml<br /><span className="text-warm-gray text-xs">参考買取価格</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">9,400円</td><td className="py-2 pr-3 whitespace-nowrap">2026-11-30</td><td className="py-2"><a href="https://www.sakekaitori.com/whisky/japanese_whiskey/yamazaki_brand/yamazakinv/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">ストックラボ</td><td className="py-2 pr-3">山崎 NV／NV 箱なし／NV 100周年<br /><span className="text-warm-gray text-xs">3種とも同レンジ</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">8,800〜9,800円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-31</td><td className="py-2"><a href="https://www.stock-lab.com/osake-kaitori/whiskey/yamazaki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">LINXAS（リンクサス）</td><td className="py-2 pr-3">山崎NV 180ml<br /><span className="text-warm-gray text-xs">箱あり</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">2,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-10-04</td><td className="py-2"><a href="https://linxas.shop/whiskey/yamazaki/yamazakinv/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">山崎 NV シングルモルト 700ml<br /><span className="text-warm-gray text-xs">箱区分なし（1行）</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">8,500円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/yamazaki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">山崎 NV 100周年記念ラベル 700ml<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">8,500円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/yamazaki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">山崎 NV 海外向けラベル 700ml<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">6,500円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/yamazaki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">山崎 NV 180ml ベビーボトル<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">1,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/yamazaki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">リカスタ</td><td className="py-2 pr-3">山崎NV 現行品 700ml<br /><span className="text-warm-gray text-xs">箱付き（箱なしは 8,500円）</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">8,600円</td><td className="py-2 pr-3 whitespace-nowrap">日付表記なし</td><td className="py-2"><a href="https://www.licasta.com/item/whisky/yamazaki-nv/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">リカスタ</td><td className="py-2 pr-3">山崎NV 100周年ラベル 700ml<br /><span className="text-warm-gray text-xs">箱付き（箱なしは 8,600円）</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">8,800円</td><td className="py-2 pr-3 whitespace-nowrap">日付表記なし</td><td className="py-2"><a href="https://www.licasta.com/item/whisky/yamazaki-nv/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">リカスタ</td><td className="py-2 pr-3">山崎NV 180ml<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">2,000円</td><td className="py-2 pr-3 whitespace-nowrap">日付表記なし</td><td className="py-2"><a href="https://www.licasta.com/item/whisky/yamazaki-nv/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">キングラムリカー</td><td className="py-2 pr-3">山崎（NV）700ml<br /><span className="text-warm-gray text-xs">箱の有無問わず／背面ラベルQRコード印字無は-1,000円</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">8,500円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://kingram-liquor.jp/lineup/435/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">キングラムリカー</td><td className="py-2 pr-3">山崎 180ml<br /><span className="text-warm-gray text-xs">1取引10本まで</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">2,200円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-29</td><td className="py-2"><a href="https://kingram-liquor.jp/lineup/9470/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">バイセル</td><td className="py-2 pr-3">山崎 シングルモルト 700ml<br /><span className="text-warm-gray text-xs">未使用・付属品完備想定</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">〜6,800円</td><td className="py-2 pr-3 whitespace-nowrap">2025-11（ページ注記）</td><td className="py-2"><a href="https://buysell-kaitori.com/liquor/whisky/yamazaki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr></tbody>
            </table>
          </div>
          <p>標準的な700mlボトルの掲示価格は <strong>8,500〜9,800円</strong> で、PeatBid が集計しているヤフオク落札中央値 <strong>10,175円</strong>（取得日 2026-12-28）の <strong>84〜96%</strong> にあたります。中央値は個人間の落札額、掲示価格は店舗が買い取る際の参考額であり、両者を比較することで店舗に売却した場合のおおよその金額を把握できます。</p>
          <p>山崎NV（700ml）の掲示価格は、6店で 8,500〜9,800円 です（大黒屋・キングラムリカー 8,500円・リカスタ 8,600円・LINXAS 8,800円・ファイブニーズ 9,400円・ストックラボ 8,800〜9,800円）。11月15日の確認時（9,000〜10,000円）から6店とも下がりました。バイセルの掲示（〜6,800円）は2025年11月時点の値です。100周年記念ラベルは大黒屋 8,500円・リカスタ 8,800円 で、通常ラベルとの差は 0〜200円 です。大黒屋は<strong>海外向けラベル</strong>を 6,500円 と、国内品より 2,000円 低く掲示しています。キングラムリカーは「箱の有無問わず」8,500円 としたうえで、<strong>背面ラベルにQRコードの印字が無いボトルは -1,000円</strong> と記載しています（2026-12-29更新）。180ml は 1,000〜2,200円 です（大黒屋 1,000円・リカスタ／LINXAS 2,000円・キングラムリカー 2,200円）。</p>

          <h3 id="store-trend">山崎ノンエイジの買取価格の推移（店舗の掲示価格・約2年分）</h3>

          <div className="bg-white border border-warm-border rounded-xl p-5 my-6 not-prose">
            <p className="text-sm font-bold text-ink mb-3">山崎NV 700ml 参考買取価格の月次推移（ファイブニーズ掲示・2024年7月〜2026年11月）</p>
            <svg viewBox="0 0 640 205" role="img" aria-label="山崎ノンエイジの買取店掲示価格の月次推移グラフ" className="w-full h-auto">
              <line x1="70" y1="30.0" x2="622" y2="30.0" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="64" y="33.5" fontSize="10" fill="#807565" textAnchor="end">13,000</text>
              <line x1="70" y1="95.0" x2="622" y2="95.0" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="64" y="98.5" fontSize="10" fill="#807565" textAnchor="end">10,250</text>
              <line x1="70" y1="160.0" x2="622" y2="160.0" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="64" y="163.5" fontSize="10" fill="#807565" textAnchor="end">7,500</text>
              <polyline points="70.0,30.0 89.7,77.3 109.4,124.5 129.1,124.5 148.9,148.2 168.6,124.5 188.3,148.2 208.0,148.2 227.7,148.2 247.4,148.2 267.1,148.2 286.9,148.2 306.6,148.2 326.3,160.0 346.0,148.2 365.7,160.0 385.4,148.2 405.1,148.2 424.9,160.0 444.6,136.4 464.3,148.2 484.0,148.2 503.7,148.2 523.4,136.4 543.1,119.8 562.9,112.7 582.6,112.7 602.3,110.4 622.0,115.1" fill="none" stroke="#C9923D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="70.0" cy="30.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年7月: 13,000円</title></circle>
              <circle cx="89.7" cy="77.3" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年8月: 11,000円</title></circle>
              <circle cx="109.4" cy="124.5" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年9月: 9,000円</title></circle>
              <circle cx="129.1" cy="124.5" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年10月: 9,000円</title></circle>
              <circle cx="148.9" cy="148.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年11月: 8,000円</title></circle>
              <circle cx="168.6" cy="124.5" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年12月: 9,000円</title></circle>
              <circle cx="188.3" cy="148.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年1月: 8,000円</title></circle>
              <circle cx="208.0" cy="148.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年2月: 8,000円</title></circle>
              <circle cx="227.7" cy="148.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年3月: 8,000円</title></circle>
              <circle cx="247.4" cy="148.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年4月: 8,000円</title></circle>
              <circle cx="267.1" cy="148.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年5月: 8,000円</title></circle>
              <circle cx="286.9" cy="148.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年6月: 8,000円</title></circle>
              <circle cx="306.6" cy="148.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年7月: 8,000円</title></circle>
              <circle cx="326.3" cy="160.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年8月: 7,500円</title></circle>
              <circle cx="346.0" cy="148.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年9月: 8,000円</title></circle>
              <circle cx="365.7" cy="160.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年10月: 7,500円</title></circle>
              <circle cx="385.4" cy="148.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年11月: 8,000円</title></circle>
              <circle cx="405.1" cy="148.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年12月: 8,000円</title></circle>
              <circle cx="424.9" cy="160.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年1月: 7,500円</title></circle>
              <circle cx="444.6" cy="136.4" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年2月: 8,500円</title></circle>
              <circle cx="464.3" cy="148.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年3月: 8,000円</title></circle>
              <circle cx="484.0" cy="148.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年4月: 8,000円</title></circle>
              <circle cx="503.7" cy="148.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年5月: 8,000円</title></circle>
              <circle cx="523.4" cy="136.4" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年6月: 8,500円</title></circle>
              <circle cx="543.1" cy="119.8" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年7月: 9,200円</title></circle>
              <circle cx="562.9" cy="112.7" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年8月: 9,500円</title></circle>
              <circle cx="582.6" cy="112.7" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年9月: 9,500円</title></circle>
              <circle cx="602.3" cy="110.4" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年10月: 9,600円</title></circle>
              <circle cx="622.0" cy="115.1" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年11月: 9,400円</title></circle>
              <text x="70.0" y="192" fontSize="10" fill="#807565" textAnchor="middle">2024年7月</text>
              <text x="346.0" y="192" fontSize="10" fill="#807565" textAnchor="middle">2025年9月</text>
              <text x="622.0" y="192" fontSize="10" fill="#807565" textAnchor="middle">2026年11月</text>
              
            </svg>
            <p className="text-[12px] text-ink leading-relaxed mt-2">2024年7月 13,000円 → 2026年11月 9,400円（期間中の最高 13,000円・最低 7,500円）。</p>
            <details className="mt-2 text-[12px] text-warm-gray">
              <summary className="cursor-pointer">月別の数値を表で見る（29か月）</summary>
              <table className="mt-2"><tbody><tr><td className="py-1 pr-4">2024年7月</td><td className="py-1 text-right">13,000円</td></tr><tr><td className="py-1 pr-4">2024年8月</td><td className="py-1 text-right">11,000円</td></tr><tr><td className="py-1 pr-4">2024年9月</td><td className="py-1 text-right">9,000円</td></tr><tr><td className="py-1 pr-4">2024年10月</td><td className="py-1 text-right">9,000円</td></tr><tr><td className="py-1 pr-4">2024年11月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2024年12月</td><td className="py-1 text-right">9,000円</td></tr><tr><td className="py-1 pr-4">2025年1月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2025年2月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2025年3月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2025年4月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2025年5月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2025年6月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2025年7月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2025年8月</td><td className="py-1 text-right">7,500円</td></tr><tr><td className="py-1 pr-4">2025年9月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2025年10月</td><td className="py-1 text-right">7,500円</td></tr><tr><td className="py-1 pr-4">2025年11月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2025年12月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2026年1月</td><td className="py-1 text-right">7,500円</td></tr><tr><td className="py-1 pr-4">2026年2月</td><td className="py-1 text-right">8,500円</td></tr><tr><td className="py-1 pr-4">2026年3月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2026年4月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2026年5月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2026年6月</td><td className="py-1 text-right">8,500円</td></tr><tr><td className="py-1 pr-4">2026年7月</td><td className="py-1 text-right">9,200円</td></tr><tr><td className="py-1 pr-4">2026年8月</td><td className="py-1 text-right">9,500円</td></tr><tr><td className="py-1 pr-4">2026年9月</td><td className="py-1 text-right">9,500円</td></tr><tr><td className="py-1 pr-4">2026年10月</td><td className="py-1 text-right">9,600円</td></tr><tr><td className="py-1 pr-4">2026年11月</td><td className="py-1 text-right">9,400円</td></tr></tbody></table>
            </details>
            <p className="text-[11px] text-warm-gray leading-relaxed mt-2">出典: <a href="https://www.sakekaitori.com/whisky/japanese_whiskey/yamazaki_brand/yamazakinv/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">ファイブニーズ「山崎NV 700ml 参考買取価格」の価格推移グラフ</a>（同ページ掲載のグラフの値を転記）。店舗の参考価格であり、実際の買取額を保証するものではありません。</p>
          </div>

          <h3 id="longterm">長期の価格推移（2019〜2026年・LINXAS の買取価格グラフから）</h3>
          <p>同店のグラフでは、2019年1月の 4,500円 から上昇し、2024年3月に 14,000円 と最も高くなった後、2024年10月に 9,500円 まで下がりました。2025年は 9,100〜9,500円、2026年は 9,300〜10,500円 で推移し、2026年10月は 9,600円 です。</p>
          <div className="overflow-x-auto my-4 not-prose">
            <table className="text-sm"><thead><tr className="border-b-2 border-amber/40 text-left text-warm-gray text-xs"><th className="py-1 pr-4">時期</th><th className="py-1 text-right">買取価格（LINXAS（リンクサス）掲載）</th></tr></thead><tbody><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2019年1月</td><td className="py-1 text-right">4,500円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2020年1月</td><td className="py-1 text-right">5,250円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2021年6月</td><td className="py-1 text-right">6,375円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2022年5月</td><td className="py-1 text-right">10,000円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2022年11月</td><td className="py-1 text-right">10,400円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2023年1月</td><td className="py-1 text-right">8,700円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2023年12月</td><td className="py-1 text-right">12,000円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2024年3月</td><td className="py-1 text-right">14,000円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2024年10月</td><td className="py-1 text-right">9,500円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2025年8月</td><td className="py-1 text-right">9,100円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2026年6月</td><td className="py-1 text-right">10,500円</td></tr><tr className="border-b border-warm-border/60"><td className="py-1 pr-4">2026年10月</td><td className="py-1 text-right">9,600円</td></tr></tbody></table>
          </div>
          <p className="text-[11px] text-warm-gray">出典: <a href="https://linxas.shop/whiskey/yamazaki/yamazakinv/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">LINXAS（リンクサス）「山崎NV」の買取価格推移グラフ</a>（全31点から要点を抜粋（2026-10-24確認）。同ページのグラフには時系列の並びが前後する点（「2022/11 7,500円」）が1つあり、除外しています。店舗の参考価格であり、実際の買取額を保証するものではありません）</p>
          
          <p>同じ時期に、サントリーの希望小売価格（税別）は 2024年4月出荷分から 7,000円、2026年4月出荷分から 7,500円 に改定されています（下記の定価の表）。</p>

          <p className="text-sm font-bold mt-6">LINXAS（リンクサス）が公開している買取実績（抜粋）</p>
          <ul className="text-sm"><li>2025年1月30日　山崎NV 700ml　<strong>9,700円</strong></li><li>2022年12月14日　山崎NV　<strong>10,200円</strong></li><li>2022年11月20日　山崎NV 箱無し　<strong>9,800円</strong></li></ul>
          <p className="text-[11px] text-warm-gray">出典: <a href="https://linxas.shop/whiskey/yamazaki/yamazakinv/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">LINXAS（リンクサス）の掲載ページ</a>（掲載されている実績のうち日付の新しいもの・価格差が分かるものを抜粋）</p>

          <h3 id="teika">山崎ノンエイジの定価（メーカー希望小売価格）の推移</h3>
          <div className="overflow-x-auto my-5 not-prose">
            <table className="w-full text-sm">
              <thead><tr className="border-b-2 border-amber/40 text-left text-warm-gray text-xs"><th className="py-2 pr-3">期間</th><th className="py-2 pr-3 text-right">希望小売価格（税別）</th><th className="py-2 pr-3">内容</th><th className="py-2">出典</th></tr></thead>
              <tbody><tr className="border-b border-warm-border/60"><td className="py-2 pr-3 whitespace-nowrap">〜2024年3月</td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">4,500円</td><td className="py-2 pr-3">シングルモルト 山崎 700ml（2024年4月1日出荷分の改定前の価格・発表 2023-11-21）</td><td className="py-2"><a href="https://www.suntory.co.jp/news/article/14499.html" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">サントリー発表</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3 whitespace-nowrap">2024年4月〜2026年3月</td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">7,000円</td><td className="py-2 pr-3">同上（2024年4月1日出荷分から改定・4,500円→7,000円）</td><td className="py-2"><a href="https://www.suntory.co.jp/news/article/14499.html" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">サントリー発表</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3 whitespace-nowrap">2026年4月〜</td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">7,500円</td><td className="py-2 pr-3">同上（2026年4月1日出荷分から改定・発表 2025-11-04 No.14932）</td><td className="py-2"><a href="https://www.suntory.co.jp/news/article/14932.html" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">サントリー発表</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3 whitespace-nowrap">2027年4月〜（予定）</td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">未確認</td><td className="py-2 pr-3">2026-11-05 発表：2027年4月1日出荷分から「山崎」を含むウイスキー等の価格を改定（品目別の新価格は公式資料を開けず未確認）</td><td className="py-2"><a href="https://www.suntory.co.jp/news/article/2026/15167.html" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">サントリー発表</a></td></tr></tbody>
            </table>
          </div>
          <p>現在の希望小売価格 7,500円（税別）は税込 8,250円です。ヤフオク落札中央値 10,175円 はその <strong>1.23倍</strong>。二次流通では、定価を上回る水準で取引されています。</p>

          <h2 id="state-price">5. 状態別の業界目安（パーセンテージ）</h2>

          <p>山崎ノンエイジの査定額は、ボトルの状態と付属品の有無により大きく変動します。以下は <strong>業界一般の目安（％）</strong> で、市場相場（Yahoo中央値）を基準とした概算レンジです。<strong>実際の査定額は業者により異なります</strong>ので、最終的な金額は各業者のページでご確認ください。</p>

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
                <tr><td>未開封・付属品完備</td><td>箱・冊子・カートン揃い</td><td>市場相場の95〜100%程度</td><td><strong>約9,670〜10,180円</strong></td></tr>
                <tr><td>未開封・箱なし</td><td>ラベル良好</td><td>市場相場の80〜90%程度</td><td><strong>約8,140〜9,160円</strong></td></tr>
                <tr><td>未開封・冊子なし</td><td>外箱あり</td><td>市場相場の85〜95%程度</td><td><strong>約8,650〜9,670円</strong></td></tr>
                <tr><td>未開封・ラベル軽度汚れ</td><td>付属あり</td><td>市場相場の75〜88%程度</td><td><strong>約7,630〜8,950円</strong></td></tr>
                <tr><td>未開封・ラベル損傷</td><td>付属あり</td><td>市場相場の60〜75%程度</td><td><strong>約6,100〜7,630円</strong></td></tr>
                <tr><td>未開封・液面減少</td><td>やや進行</td><td>市場相場の55〜70%程度</td><td><strong>約5,600〜7,120円</strong></td></tr>
                <tr><td>開封済み・9割以上残</td><td>付属あり</td><td>市場相場の30〜40%程度</td><td><strong>約3,050〜4,070円</strong></td></tr>
                <tr><td>開封済み・半分以下残</td><td>付属あり</td><td>市場相場の15〜25%程度</td><td><strong>約1,530〜2,540円</strong></td></tr>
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

          <h3 id="hako-nashi-souba">山崎ノンエイジを箱なし・付属品なしで売る場合の買取相場</h3>

          <p>箱や付属品がない場合の目安です。未開封・箱なし（ラベル良好）の場合、業界一般の目安は<strong>市場相場の80〜90%程度（約8,140〜9,160円）</strong>です。外箱・冊子の揃った完品と比べて1〜2割の減額が目安のため、<strong>箱がない場合でも売却は可能です</strong>。</p>

          <ul>
            <li>減額幅は業者の評価基準によって異なります。箱なしの場合は特に<strong>複数業者での相見積もり</strong>が有効です</li>
            <li>冊子・カートンなど<strong>一部の付属品が残っている場合は、あわせて査定に出してください</strong>（一部でも評価の対象になります）</li>
            <li>詳しくは<Link href="/articles/yamazaki-nv-hako-nashi/" className="text-amber-dark hover:underline">山崎ノンエイジを箱なしで売る場合の解説</Link>をご覧ください</li>
          </ul>

          <h2 id="price-reasons">6. 山崎ノンエイジの価格を左右する要因</h2>

          <p>山崎ノンエイジの二次流通価格を左右する主な要因は、次の4つです。</p>

          <ol>
            <li><strong>需給バランスと供給制限</strong> — ノンエイジ（NV）の銘柄は供給量が限られており、需要が拡大すると価格が上昇しやすい傾向があります</li>
            <li><strong>為替レートの影響</strong> — 円安の局面では海外の購入者の購買力が高まり、国内相場も連動して上昇する傾向があります</li>
            <li><strong>山崎蒸溜所の国際的評価</strong> — World Whiskies Awards、ISC等の品評会での評価は、国際的な需要に影響します</li>
            <li><strong>季節要因・贈答需要</strong> — 年末年始・お中元・お歳暮の時期に需要が高まり、相場が上昇する傾向があります</li>
          </ol>

          <p>売却の時期は、上記の要因と市場の動向を確認したうえでご判断ください。将来の価格は保証されるものではありません。</p>

          <h2 id="auction">7. オークション落札データ</h2>

          <div className="relative w-full h-[200px] md:h-[260px] rounded-xl overflow-hidden mb-5 not-prose">
            <Image src="/images/auction-scene.png" alt="ウイスキーのオークションのイメージ" fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-peat/30 to-transparent" />
          </div>

          <p>PeatBid の相場は、ヤフオクの落札結果を銘柄ごとに毎週集計した中央値です。海外オークションの落札結果は、相場の集計には使用していません（<Link href="/methodology/" className="text-amber-dark underline hover:text-burgundy">算出方法</Link>）。海外オークションの結果をお調べになる場合は、各オークション会社の公式サイトをご確認ください。</p>

          <p>PeatBid がヤフオク落札中央値の週次集計を始めた 2026-05-25 時点の山崎ノンエイジは <strong>10,161円</strong>（n=244）、最新の 2026-12-28 は <strong>10,175円</strong>（n=260）で、この間の変化は <strong>+0.1%</strong> です（出典: PeatBid 集計・<Link href="/methodology/" className="text-amber-dark underline hover:text-burgundy">算出方法</Link>）。集計期間が32週分のため、数年単位の値動きについては、このデータからは判断できません。</p>


          <h2 id="takaku-uru">8. 山崎ノンエイジを高く売るための7つのポイント</h2>

          <ol>
            <li><strong>外箱・冊子・カートンを揃える</strong> — 付属品の有無により、査定額が10〜20%変動する場合があります。シミ・破れがあると、さらに評価が下がります</li>
            <li><strong>未開封の状態を保つ</strong> — 開封済みの場合、査定額は大幅に下がります（20〜40%）。コレクション目的の場合は開栓しないことをおすすめします</li>
            <li><strong>複数の業者で相見積もりを取る</strong> — 同じボトルでも、業者により数万〜数十万円の差が生じる場合があります。一括査定と専門店の個別査定を組み合わせる方法が有効です</li>
            <li><strong>適切な保管環境を保つ</strong> — 直射日光・蛍光灯を避け、室温15〜20℃で縦置きで保管してください。湿度・温度の急激な変化は避けてください</li>
            <li><strong>売却の時期を検討する</strong> — 年末年始・お中元・お歳暮の時期は高値の傾向があります</li>
            <li><strong>ボトリングの年代を業者に伝える</strong> — 古いラベル・ロット番号は、希少価値として評価される場合があります</li>
            <li><strong>状態を写真で記録する</strong> — 事前に複数の角度から撮影しておくと、業者の比較やトラブルの防止に役立ちます</li>
          </ol>

          <h2 id="fake">9. 山崎ノンエイジの偽物・贋作の見分け方</h2>

          <p>山崎ノンエイジのような取引価格の高い銘柄には、贋作・偽造ボトルのリスクがあります。真贋の確認には、以下の5点のチェックが有効です。</p>

          <ol>
            <li><strong>ラベルの印刷品質</strong> — 正規品は文字が鮮明で、色ずれがありません。贋作では、にじみ・かすれ・書体の違いが見られます</li>
            <li><strong>キャップ・封蝋・ホログラム</strong> — サントリーの山崎・響等にはホログラムシールが貼付されています。贋作では光の反射が不均一な場合があります</li>
            <li><strong>液色と液面の状態</strong> — 正規品は均一な琥珀色で、透明感があります。贋作では色むら・濁り・沈殿物が見られる場合があります</li>
            <li><strong>瓶の形状と底面の刻印</strong> — 正規品は底面にロット番号・製造所コードがあります。贋作では刻印がない、または不自然な場合があります</li>
            <li><strong>購入経路の信頼性</strong> — 正規流通店・大手買取業者・海外オークションで購入したものは信頼性が高いと考えられます。個人間取引（メルカリ・ヤフオク）で購入したものは注意が必要です</li>
          </ol>

          <div className="bg-burgundy/5 border border-burgundy/30 rounded-xl p-4 my-5 not-prose">
            <p className="text-sm text-ink">売却前の真贋確認については、次のページをご覧ください → <Link href="/articles/yamazaki-nv-nisemono-mikata/" className="kaitori-to-shingan text-amber-dark underline font-bold">山崎ノンエイジを売る前に｜本物チェックと今の買取相場（3分チェック）</Link></p>
          </div>

          <p>疑わしい場合は、お酒の買取専門店に<strong>鑑定査定</strong>を依頼することをおすすめします。</p>

          <h2 id="partners">10. おすすめ買取業者3社の詳細レビュー</h2>

          <p>PeatBid編集部が、山崎ノンエイジと同じ価格帯の銘柄に対応している買取業者を選定しました。それぞれ得意とする領域が異なるため、目的に応じてご利用ください。</p>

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

          <p>山崎ノンエイジを売却する際の標準的な流れを、5つのステップにまとめました。</p>

          <ol>
            <li><strong>状態確認・付属品の準備</strong> — ボトル本体の状態を確認し、外箱・冊子・カートン等の付属品を揃えます</li>
            <li><strong>相場の確認</strong> — 当サイトなどで現在の相場を確認し、お持ちのボトルの目安価格を把握します</li>
            <li><strong>複数の業者への見積もり依頼</strong> — ヒカカク！の一括査定で3〜5社、お酒の買取専門店に個別で2〜3社、合計5〜8社から見積もりを取得します</li>
            <li><strong>査定額の比較・業者の選定</strong> — 査定額だけでなく、手数料・キャンセル料・送料・支払い方法を含めて判断します</li>
            <li><strong>売却契約・入金の確認</strong> — 売却契約後、店頭買取では即日現金、宅配買取では1〜3営業日での銀行振込が一般的です</li>
          </ol>

          <p>全体の所要期間は<strong>1〜2週間</strong>が目安です。</p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-6 my-8 not-prose">
            <h3 className="font-bold text-base mb-3 text-center">山崎ノンエイジの無料一括査定のご案内</h3>
            <p className="text-sm text-warm-gray text-center mb-4">複数の業者の査定額を比較できます。査定料・キャンセル料は無料です。</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="amber-cta block text-center text-sm py-3 rounded-lg">ヒカカク！で一括査定</a>
              <a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.1195.3067&dna=48268" target="_blank" rel="nofollow noopener sponsored" className="block bg-peat text-cream text-center text-sm font-bold py-3 rounded-lg hover:bg-peat-light transition-colors">バイセルで売却</a><img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.1195.3067&dna=48268" width={1} height={1} alt="" style={{ border: "none" }} />
              <a href="https://www.licasta.com/" target="_blank" rel="noopener noreferrer nofollow" className="block bg-cream border border-amber text-amber-dark text-center text-sm font-bold py-3 rounded-lg hover:bg-gold-bg transition-colors">リカスタで宅配買取</a>
            </div>
          </div>

          <h2 id="faq">12. 山崎ノンエイジに関するよくある質問</h2>

          <div className="space-y-3 not-prose">
            {[{ q: '今の山崎ノンエイジの買取相場はいくらですか？', a: '山崎ノンエイジのヤフオク実落札（過去180日・IQR外れ値除去）の中央値は10,175円です（サンプル数 n=260、取得日 2026-12-28・毎週月曜に更新）。業者の買取査定額は各社の在庫状況・キャンペーン・状態評価により変動するため、最新の査定額は LINXAS / バイセル / 福ちゃん など各業者のページで直接ご確認ください。' }, { q: '山崎ノンエイジの買取価格は店舗によって異なりますか？', a: '異なります。2027-01-01 に各店の公開ページで確認した掲示価格は、LINXAS（リンクサス） 8,800円（山崎NV 700ml・2026-12-24更新）、ファイブニーズ 9,400円（山崎NV 700ml・2026-11-30更新）、ストックラボ 8,800〜9,800円（山崎 NV／NV 箱なし／NV 100周年・2026-12-31更新）、大黒屋 8,500円（山崎 NV シングルモルト 700ml・2026-12-29更新）、リカスタ 8,600円（山崎NV 現行品 700ml・日付表記なし更新）、キングラムリカー 8,500円（山崎（NV）700ml・2026-12-29更新）でした。ボトルの仕様や付属品、店舗の在庫状況によっても変わるため、売却前に複数の店舗で査定を受けて比較してください。' }, { q: '「山崎 年代指定なし」と山崎ノンエイジは同じものですか？', a: 'はい、同じものです。「山崎 年代指定なし」「山崎 NV」は、熟成年数の表記がないボトル（山崎ノンエイジ）を指す別の表記です。本ページの相場（10,175円）を目安としてご利用いただけます。' }, { q: '山崎ノンエイジを高く売るコツは？', a: '(1)外箱・冊子・カートン等の付属品を揃える、(2)未開封のまま売る、(3)複数の業者で相見積もりを取る、(4)直射日光を避けて縦置きで保管する、(5)売却の時期を年末年始・お中元の時期に合わせる、の5点が基本です。' }, { q: '開封済みの山崎ノンエイジでも買取できますか？', a: 'はい、買取の対象となる場合があります。業界一般の目安として、残量9割以上の場合は市場相場の30〜40%程度、半分以下では大幅な減額となる傾向があります（評価基準は業者により異なります）。蓋が確実に閉まっており、ラベル・付属品の状態が良好であれば、査定額が高くなる傾向があります。実際の査定額は各業者のページでご確認ください。' }, { q: '山崎ノンエイジは箱なしでも買取してもらえますか？', a: 'はい、買取可能です。未開封・箱なし（ラベル良好）の業界一般の目安は市場相場の80〜90%程度（約8,140〜9,160円）で、完品と比べて1〜2割の減額が目安です。冊子やカートンが一部でも残っている場合は、あわせて査定に出すと評価の対象になります。減額幅は業者により異なるため、箱なしの場合は特に複数社での相見積もりをおすすめします。' }, { q: '山崎ノンエイジに偽物・贋作はありますか？', a: '高額銘柄ほど贋作のリスクが高くなります。**ラベルの印刷品質・キャップとホログラム・液色・瓶の刻印・購入経路の信頼性**の5点で確認します。疑わしい場合は、お酒の買取に関する専門知識を持つ業者に鑑定査定をご依頼ください。' }, { q: '山崎ノンエイジの保管方法は？', a: '(1)直射日光・蛍光灯を避ける、(2)室温15〜20℃・湿度50〜70%を保つ、(3)縦置きで保管する（横置きはコルクの劣化につながります）、(4)外箱に入れて保管する、(5)振動の少ない場所に置く、の5点が基本です。長期保有の場合は、保険への加入もご検討ください。' }, { q: '山崎ノンエイジは税金がかかりますか？', a: '年間の売却益が50万円を超え、給与所得者の場合に他の所得と合わせて20万円を超えると、譲渡所得として確定申告が必要です。保有期間5年超の場合、長期譲渡所得として課税対象額が1/2に軽減されます。' }, { q: '山崎ノンエイジを売る時期はいつがよいですか？', a: '需要が高まる**年末年始・お中元・お歳暮の時期**は高値の傾向があります。また、終売・休売の報道直後にプレミア価格が上昇する場合もあります。' }, { q: '山崎ノンエイジと他の銘柄は、どちらを先に売るべきですか？', a: '市場の流動性・価格の安定性・ご自身の保有目的を踏まえてご判断ください。希少度が高い銘柄ほど長期保有でプレミア価格が付く傾向があるため、**急ぎでなければ希少銘柄は保有を続け、流通量の多い銘柄から先に売却する**方法があります。' }].map((faq) => (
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

          <h2>山崎ノンエイジに関するその他の解説</h2>
          <p>山崎ノンエイジに関するテーマ別の解説は、以下のページをご覧ください。</p>
          <ul>
              <li><Link href="/articles/yamazaki-nisemono-mikata/" className="text-amber-dark hover:underline font-bold">山崎（全種）の偽物の見分け方</Link></li>
              <li><Link href="/articles/yamazaki-nv-takaku-uru/" className="text-amber-dark hover:underline">山崎ノンエイジの高価売却のポイント</Link></li>
              <li><Link href="/articles/yamazaki-nv-nisemono-mikata/" className="text-amber-dark hover:underline">山崎ノンエイジの売る前チェック（真贋と相場）</Link></li>
              <li><Link href="/articles/yamazaki-nv-ranking/" className="text-amber-dark hover:underline">山崎ノンエイジの買取業者ランキング</Link></li>
              <li><Link href="/articles/yamazaki-nv-rekishi/" className="text-amber-dark hover:underline">山崎ノンエイジの歴史と特徴</Link></li>
              <li><Link href="/articles/yamazaki-nv-kihaku/" className="text-amber-dark hover:underline">山崎ノンエイジの希少性・投資価値</Link></li>
              <li><Link href="/articles/yamazaki-nv-auction-suii/" className="text-amber-dark hover:underline">山崎ノンエイジのオークション推移</Link></li>
              <li><Link href="/articles/yamazaki-nv-kaifu-zumi/" className="text-amber-dark hover:underline">山崎ノンエイジの開封済みボトルの買取</Link></li>
              <li><Link href="/articles/yamazaki-nv-hako-nashi/" className="text-amber-dark hover:underline">山崎ノンエイジの箱なしボトルの買取</Link></li>
              <li><Link href="/articles/yamazaki-nv-label-yogore/" className="text-amber-dark hover:underline">山崎ノンエイジのラベル汚れがある場合の査定</Link></li>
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
