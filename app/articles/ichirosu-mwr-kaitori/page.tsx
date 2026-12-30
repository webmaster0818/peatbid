import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import MarketPriceCard from "@/components/MarketPriceCard";
import priceData from "@/data/price-history/ichirosu-mwr.json";

export const metadata: Metadata = {
  title: 'イチローズモルト MWRの買取価格・相場【2026年12月最新】5,000〜6,500円｜6店比較・WWR/DD/秩父の価格も',
  description: 'イチローズモルト ミズナラウッドリザーブ（MWR）の買取価格を6店の掲示価格で比較（2026年12月24日確認）。5,000〜6,500円。ワインウッドリザーブ（WWR）・ホワイトラベルの買取相場、買取実績と月別推移、ヤフオク落札中央値（毎週更新）も掲載。',
};

function FaqSchema() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{ "@type": "Question", "name": 'イチローズモルト MWRの市場相場はいくらですか？', "acceptedAnswer": { "@type": "Answer", "text": 'イチローズモルト MWRの市場相場は6,598円（Yahoo Auctions 過去180日の落札中央値、サンプル数 n=270、取得日 2026-12-28）。業者の買取査定額は各社の在庫状況・キャンペーン・状態評価により変動するため、最新の査定額は LINXAS / バイセル / 福ちゃん など各業者のページで直接ご確認ください。' } }, { "@type": "Question", "name": 'イチローズモルト MWRの買取価格は店舗によって異なりますか？', "acceptedAnswer": { "@type": "Answer", "text": "異なります。2026-12-24 に各店の公開ページで確認した掲示価格は、大黒屋 5,000円（イチローズモルト ミズナラウッドリザーブ 700ml・2026-12-23更新）、ストックラボ 5,000円〜6,000円（イチローズモルト ミズナラウッドリザーブ・2026-12-24更新）、LINXAS（リンクサス） 5,000円（イチローズモルトミズナラウッド・2026-12-17更新）、リカスタ 5,000円（イチローズモルト ミズナラ ウッド リザーブ MWR 箱付き・日付表記なし更新）、買取大吉 6,000円（一覧・個別ページとも同額）（Ichiro's Malt イチローズモルト ミズナラウッドリザーブ ウィスキー 700ml 46％・日付表記なし更新）、キングラムリカー 6,500円（イチローズモルト ミズナラウッドリザーブ 箱有・2026-12-22更新）でした。ボトルの仕様や付属品、店舗の在庫状況によっても変わるため、売却前に複数の店舗で査定を受けて比較してください。" } }, { "@type": "Question", "name": 'イチローズモルト MWRを高く売るコツは？', "acceptedAnswer": { "@type": "Answer", "text": '(1)外箱・冊子・カートン等の付属品を揃える、(2)未開封のまま売る、(3)複数の業者で相見積もりを取る、(4)直射日光を避けて縦置きで保管する、(5)売却の時期を年末年始・お中元の時期に合わせる、の5点が基本です。' } }, { "@type": "Question", "name": '開封済みのイチローズモルト MWRでも買取できますか？', "acceptedAnswer": { "@type": "Answer", "text": 'はい、買取の対象となる場合があります。業界一般の目安として、残量9割以上の場合は市場相場の30〜40%程度、半分以下では大幅な減額となる傾向があります（評価基準は業者により異なります）。蓋が確実に閉まっており、ラベル・付属品の状態が良好であれば、査定額が高くなる傾向があります。実際の査定額は各業者のページでご確認ください。' } }, { "@type": "Question", "name": 'イチローズモルト MWRは箱なしでも買取してもらえますか？', "acceptedAnswer": { "@type": "Answer", "text": 'はい、買取可能です。未開封・箱なし（ラベル良好）の業界一般の目安は市場相場の80〜90%程度（約5,280〜5,940円）で、完品と比べて1〜2割の減額が目安です。冊子やカートンが一部でも残っている場合は、あわせて査定に出すと評価の対象になります。減額幅は業者により異なるため、箱なしの場合は特に複数社での相見積もりをおすすめします。' } }, { "@type": "Question", "name": 'イチローズモルト MWRに偽物・贋作はありますか？', "acceptedAnswer": { "@type": "Answer", "text": '高額銘柄ほど贋作のリスクが高くなります。**ラベルの印刷品質・キャップとホログラム・液色・瓶の刻印・購入経路の信頼性**の5点で確認します。疑わしい場合は、お酒の買取に関する専門知識を持つ業者に鑑定査定をご依頼ください。' } }, { "@type": "Question", "name": 'イチローズモルト MWRの保管方法は？', "acceptedAnswer": { "@type": "Answer", "text": '(1)直射日光・蛍光灯を避ける、(2)室温15〜20℃・湿度50〜70%を保つ、(3)縦置きで保管する（横置きはコルクの劣化につながります）、(4)外箱に入れて保管する、(5)振動の少ない場所に置く、の5点が基本です。長期保有の場合は、保険への加入もご検討ください。' } }, { "@type": "Question", "name": 'イチローズモルト MWRは税金がかかりますか？', "acceptedAnswer": { "@type": "Answer", "text": '年間の売却益が50万円を超え、給与所得者の場合に他の所得と合わせて20万円を超えると、譲渡所得として確定申告が必要です。保有期間5年超の場合、長期譲渡所得として課税対象額が1/2に軽減されます。' } }, { "@type": "Question", "name": 'イチローズモルト MWRを売る時期はいつがよいですか？', "acceptedAnswer": { "@type": "Answer", "text": '需要が高まる**年末年始・お中元・お歳暮の時期**は高値の傾向があります。また、終売・休売の報道直後にプレミア価格が上昇する場合もあります。' } }, { "@type": "Question", "name": 'イチローズモルト MWRと他の銘柄は、どちらを先に売るべきですか？', "acceptedAnswer": { "@type": "Answer", "text": '市場の流動性・価格の安定性・ご自身の保有目的を踏まえてご判断ください。希少度が高い銘柄ほど長期保有でプレミア価格が付く傾向があるため、**急ぎでなければ希少銘柄は保有を続け、流通量の多い銘柄から先に売却する**方法があります。' } }] }) }} />;
}

const tocItems = [
  { id: "summary", label: "1. イチローズモルト MWRの概要" },
  { id: "distillery", label: "2. 蒸溜所の歴史と特徴" },
  { id: "tasting", label: "3. テイスティングノート" },
  { id: "current-price", label: "4. 現在の市場相場（Yahoo中央値）" },
  { id: "store-prices", label: "4-2. 買取店の掲示価格・推移・定価" },
  { id: "state-price", label: "5. 状態別の業界目安" },
  { id: "price-reasons", label: "6. 価格を左右する要因" },
  { id: "auction", label: "7. オークション落札データ" },
  { id: "takaku-uru", label: "8. 高く売るための7つのポイント" },
  { id: "fake", label: "9. 偽物・贋作の見分け方" },
  { id: "partners", label: "10. おすすめ買取業者3社" },
  { id: "process", label: "11. 売却プロセス5ステップ" },
  { id: "faq", label: "12. よくある質問" },
];

export default function IchirosuMwrKaitoriPage() {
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
            <li><span className="text-foreground">イチローズモルト MWR</span></li>
          </ol>
        </nav>

        <div className="article-hero mb-8">
          <Image src="/images/heroes/ichirosu-mwr.png" alt="イチローズモルト MWRの買取相場" width={1200} height={440} className="w-full h-[220px] object-cover rounded-xl" priority />
          <div className="article-hero-overlay rounded-xl" />
        </div>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">イチローズモルト MWRの買取相場と業者比較ガイド【2026年12月】</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: 2026-12-30 / 編集: <Link href="/editorial/" className="text-amber-dark underline hover:text-burgundy">PeatBid編集部</Link>（<Link href="/methodology/" className="text-amber-dark underline hover:text-burgundy">編集ポリシー</Link>）</p>

          <section aria-labelledby="quick-price" className="bg-white border-2 border-amber/40 rounded-xl p-5 mb-8 not-prose">
            <h2 id="quick-price" className="text-lg font-bold text-ink mb-2">イチローズモルト MWRの買取価格（2026年12月24日確認）</h2>
            <p className="text-sm text-ink mb-3">買取店が自社サイトに掲示しているイチローズモルト ミズナラウッドリザーブ（MWR・700ml・未開封）の買取価格をまとめました。店舗別の内訳と出典は <a href="#store-prices" className="text-amber-dark underline hover:text-burgundy">4-2. 買取店の掲示価格</a> にあります。 同じリーフシリーズのワインウッドリザーブ（WWR）は <Link href="/articles/ichirosu-wwr-kaitori/" className="text-amber-dark underline hover:text-burgundy">イチローズモルト ワインウッドリザーブ（WWR）の買取価格</Link> をご覧ください。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b-2 border-amber/40 text-left text-warm-gray text-xs"><th className="py-2 pr-3">ボトル・状態</th><th className="py-2 pr-3 text-right">買取価格（店舗の掲示）</th><th className="py-2">店舗・確認日</th></tr></thead>
                <tbody><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">ミズナラウッドリザーブ（MWR・700ml）</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">5,000〜6,500円</td><td className="py-2 text-xs text-warm-gray">大黒屋 5,000円・LINXAS 5,000円・リカスタ 5,000円・ストックラボ 5,000〜6,000円・買取大吉 6,000円・キングラムリカー 6,500円（箱有・箱無は −2,000円）</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">直近の買取実績・月別中央値</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">4,800〜6,600円</td><td className="py-2 text-xs text-warm-gray">ファイブニーズ 2026-09-02 6,600円／ストックラボ 月別中央値 2026年10月 5,000円・11月 4,800円（12/24 確認時の掲載値）</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">一括査定の公開記録（ウリドキ・MWR 700ml 箱あり）</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">6,000〜7,500円</td><td className="py-2 text-xs text-warm-gray"><a href="https://uridoki.net/pix/items/8bffee24-4e7b-4553-8a22-72416bd47c78" target="_blank" rel="noopener noreferrer" className="text-amber-dark underline hover:text-burgundy">2026-08-20 依頼（東京都・新品）2社 7,500円／6,000円</a>・<a href="https://uridoki.net/pix/items/c11670a9-a3ca-4789-b3ba-b2a517c5d2bb" target="_blank" rel="noopener noreferrer" className="text-amber-dark underline hover:text-burgundy">2026-07-29 依頼（大阪府・新品）1社 7,500円</a></td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal"><Link href="/articles/ichirosu-wwr-kaitori/" className="text-amber-dark underline hover:text-burgundy">【参考】ワインウッドリザーブ（WWR）</Link></th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">4,000〜6,000円</td><td className="py-2 text-xs text-warm-gray">大黒屋 4,000円・LINXAS 4,000円・リカスタ 4,500円・キングラムリカー 5,000円（箱有）・ストックラボ 5,000〜6,000円・買取大吉 6,000円</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">【参考】ホワイトラベル</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">1,000〜3,000円</td><td className="py-2 text-xs text-warm-gray">大黒屋 1,000円・LINXAS 2,000〜2,500円・リカスタ 2,000〜2,500円・ストックラボ 2,000〜3,000円</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal"><Link href="/articles/ichirosu-double-distilleries-kaitori/" className="text-amber-dark underline hover:text-burgundy">【参考】ダブルディスティラリーズ（DD）</Link></th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">5,000〜9,000円</td><td className="py-2 text-xs text-warm-gray">大黒屋 5,000円・ストックラボ 5,500〜6,500円・キングラムリカー 6,000円・LINXAS 新 5,000円／旧 9,000円</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">【参考】ワールドブレンデッド／クラシカル／20th</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">3,500〜15,000円</td><td className="py-2 text-xs text-warm-gray">ワールドブレンデッド 5,000〜7,000円・クラシカル 3,500〜4,500円・20th 10,000〜15,000円（大黒屋・ストックラボ）</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">【参考】秩父 ザ・ファースト／ザ ファースト テン／羽生15年</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">35,000〜86,000円</td><td className="py-2 text-xs text-warm-gray">大黒屋 35,000円／57,000円／86,000円（12/23更新）</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal">参考: ヤフオク落札中央値（個人間の取引）</th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">6,598円</td><td className="py-2 text-xs text-warm-gray">PeatBid 集計・取得日 2026-12-28・毎週更新（店舗の買取額ではありません）</td></tr></tbody>
              </table>
            </div><p className="text-xs text-warm-gray mt-2 mb-4" data-pr="uridoki"><span className="inline-block border border-warm-border rounded px-1 mr-1">PR</span>複数の買取店の査定額を比べたい方は、一括査定サービスの<img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.5221.12400&dna=145873" width={1} height={1} alt="" style={{ border: "none" }} /><a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.5221.12400&dna=145873" rel="nofollow noopener sponsored" target="_blank" className="text-amber-dark underline">ウリドキ</a>から依頼できます（査定額は店・ボトルの状態により異なります）。</p><p className="text-xs text-warm-gray -mt-2 mb-4">ウリドキの仕組み・注意点と、当サイトが記事で引いた査定記録の一覧は <Link href="/articles/uridoki-sake-kaitori-kuchikomi/" className="text-amber-dark underline">ウリドキのお酒買取の口コミ・評判</Link> にまとめています。</p>
            <p className="text-[12px] text-warm-gray leading-relaxed mt-3">店舗側の価格の更新日: 大黒屋 2026-12-23・ストックラボ 2026-12-24・キングラムリカー 2026-12-22・LINXAS 2026-12-17・リカスタ／買取大吉 記載なし。一括査定の記録はウリドキの公開ページ（2026-12-24 確認）。掲示価格は未開封・状態良好を前提にした参考額で、実際の買取額は査定で決まります。メーカー（ベンチャーウイスキー）の希望小売価格は公式の掲載を確認できなかったため載せていません。</p>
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

          <h2 id="summary">1. イチローズモルト MWRの概要</h2>

          <p>イチローズモルト MWRはジャパニーズウイスキーの代表的な銘柄の一つで、ベンチャーウイスキーが手がけるノンエイジ（NV）のボトルです。イチローズモルト Mizunara Wood Reserve。</p>

          


          <p>本記事の市場相場は <strong>Yahoo Auctions 過去180日の落札データを集計した中央値</strong>（IQR外れ値除去後）に基づきます。イチローズモルト MWRは希少度<strong>ハイ</strong>クラスに分類しています。希少性と国際的な評価により、二次流通市場で高値が定着している銘柄帯です。コレクターや投資目的の需要に支えられています。</p>

          <div className="table-wrapper">
            <table>
              <tbody>
                <tr><td><strong>カテゴリ</strong></td><td>ジャパニーズウイスキー</td></tr>
                <tr><td><strong>蒸溜所/メーカー</strong></td><td>ベンチャーウイスキー</td></tr>
                <tr><td><strong>熟成年数</strong></td><td>ノンエイジ（NV）</td></tr>
                <tr><td><strong>アルコール度数</strong></td><td>46%</td></tr>
                <tr><td><strong>容量</strong></td><td>700ml</td></tr>
                <tr><td><strong>希少度</strong></td><td>ハイ</td></tr>
                <tr><td><strong>市場相場（Yahoo中央値）</strong></td><td><strong>6,598円</strong></td></tr>
              </tbody>
            </table>
          </div>

          <h2 id="distillery">2. ベンチャーウイスキーの歴史と特徴</h2>

          <div className="relative w-full h-[200px] md:h-[260px] rounded-xl overflow-hidden mb-5 not-prose">
            <Image src="/images/distillery-japanese.png" alt="ベンチャーウイスキーの蒸溜所イメージ" fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" />
          </div>

          <p>2007年に肥土伊知郎氏が埼玉県秩父に設立した独立系蒸溜所です。閉鎖した羽生蒸溜所の原酒を活用しながら、秩父蒸溜所で独自のクラフトウイスキーを生産しています。「イチローズモルト」ブランドは、国内外のコレクターから高い評価を得ています。</p>

          <p>ベンチャーウイスキーのジャパニーズウイスキーは、二次流通市場で継続的に取引されています。蒸溜所の歴史と製法は、イチローズモルト MWRのような銘柄の市場価値に影響しています。</p>

          <p>同じ蒸溜所の他の銘柄や同年代の銘柄と比べることで、イチローズモルト MWRの市場における位置付けを確認できます。他のグレード・他の蒸溜所の銘柄は、ページ下部の関連銘柄のリンクからご覧いただけます。</p>

          <h2 id="tasting">3. テイスティングノート</h2>

          <p>イチローズモルト MWRの味わいは、熟成期間中に樽から溶け出した成分と、ベンチャーウイスキーの蒸溜技術によって形成されています。</p>

          <p>リンゴ・洋ナシなどのフレッシュな果実の香りが軽やかに広がり、バニラ・蜂蜜の柔らかな甘みがあります。フィニッシュは短めから中程度で、飲みやすい味わいです。</p>

          <p>飲用ではなくコレクション・投資目的で保有する場合は、開栓せずに保管することが価値を保つための基本です。開栓すると、香味の揮発と空気との接触による酸化が進み、二次流通市場での評価が大きく下がります。</p>

          <h2 id="current-price">4. 現在の市場相場（Yahoo中央値）</h2>

          <p>イチローズモルト MWRの市場相場は、本記事冒頭の <strong>市場相場カード</strong> に記載の通り <strong>6,598円</strong> です。これは Yahoo Auctions の過去180日の落札データから IQR 外れ値を除去した上で算出した中央値（n=270件）であり、特定の業者の買取価格ではなく、二次流通市場の実勢値を反映しています。</p>

          <div className="bg-white border border-warm-border rounded-xl p-5 my-6 not-prose">
            <p className="text-sm font-bold text-ink mb-3">イチローズモルト MWRの買取相場 直近12週の推移（ヤフオク落札中央値・毎週更新）</p>
            <svg viewBox="0 0 640 210" role="img" aria-label="イチローズモルト MWRのヤフオク落札中央値の週次推移グラフ" className="w-full h-auto">
              <line x1="66" y1="38.9" x2="622" y2="38.9" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="60" y="42.4" fontSize="10" fill="#807565" textAnchor="end">7,810</text>
              <line x1="66" y1="97.0" x2="622" y2="97.0" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="60" y="100.5" fontSize="10" fill="#807565" textAnchor="end">7,204</text>
              <line x1="66" y1="155.1" x2="622" y2="155.1" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="60" y="158.6" fontSize="10" fill="#807565" textAnchor="end">6,598</text>
              <polyline points="66.0,38.9 116.5,38.9 167.1,49.5 217.6,68.6 268.2,75.8 318.7,102.2 369.3,102.4 419.8,128.1 470.4,128.5 520.9,154.9 571.5,154.9 622.0,155.1" fill="none" stroke="#C9923D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="66.0" cy="38.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-10-12: 7,810円（サンプル n=278件）</title></circle>
              <circle cx="116.5" cy="38.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-10-19: 7,810円（サンプル n=278件）</title></circle>
              <circle cx="167.1" cy="49.5" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-10-26: 7,700円（サンプル n=278件）</title></circle>
              <circle cx="217.6" cy="68.6" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-02: 7,500円（サンプル n=278件）</title></circle>
              <circle cx="268.2" cy="75.8" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-09: 7,425円（サンプル n=278件）</title></circle>
              <circle cx="318.7" cy="102.2" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-16: 7,150円（サンプル n=276件）</title></circle>
              <circle cx="369.3" cy="102.4" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-23: 7,148円（サンプル n=276件）</title></circle>
              <circle cx="419.8" cy="128.1" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-11-30: 6,880円（サンプル n=282件）</title></circle>
              <circle cx="470.4" cy="128.5" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-12-07: 6,875円（サンプル n=280件）</title></circle>
              <circle cx="520.9" cy="154.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-12-14: 6,600円（サンプル n=268件）</title></circle>
              <circle cx="571.5" cy="154.9" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-12-21: 6,600円（サンプル n=268件）</title></circle>
              <circle cx="622.0" cy="155.1" r="3.5" fill="#C9923D" stroke="#fff" strokeWidth="1.5"><title>2026-12-28: 6,598円（サンプル n=270件）</title></circle>
              <text x="618.0" y="145.1" fontSize="11" fontWeight="bold" fill="#8A5A18" textAnchor="end">6,598円</text>
              <text x="66.0" y="198" fontSize="10" fill="#807565" textAnchor="middle">10/12</text>
              <text x="318.7" y="198" fontSize="10" fill="#807565" textAnchor="middle">11/16</text>
              <text x="622.0" y="198" fontSize="10" fill="#807565" textAnchor="middle">12/28</text>
            </svg>
            <p className="text-[11px] text-warm-gray leading-relaxed mt-2">期間 2026-10-12〜2026-12-28（週次12点・各点のサンプル数 n=268〜282件）。出典: ヤフオク実落札データの週次中央値（過去180日・IQR外れ値除去）・毎週月曜に更新。買取額を保証するものではありません。</p>
          </div>

          <p>業者の<strong>買取査定額</strong>は、この市場相場をベースに各社が在庫状況・キャンペーン・状態評価・利益率を加味して算出するため、市場相場よりも低めに出るのが一般的です（業界一般の目安として市場相場の60〜80%程度のレンジ）。同じボトルでも業者により査定額が<strong>10〜20%</strong>異なることもあるため、<strong>3社以上、できれば4社以上で相見積もり</strong>を取ることをおすすめします。</p>

          <p>当サイトでは、以下の3業者のページへのリンクを参考として掲載しています（各社の最新の査定額・キャンペーンは、各社のページでご確認ください）。</p>

          <ul>
            <li><a href="https://linxas.shop/whiskey/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">LINXAS</a> — 銘柄別の買取参考価格を公開している専門店です</li>
            <li><a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.1195.3067&dna=48268" target="_blank" rel="nofollow noopener sponsored" className="text-amber-dark underline hover:text-burgundy">バイセル</a><img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.1195.3067&dna=48268" width={1} height={1} alt="" style={{ border: "none" }} /> — 東証グロース上場企業が運営し、出張・店頭・宅配の3つの方式に対応しています</li>
            <li><a href="https://px.a8.net/svt/ejp?a8mat=4BGV64+87B8JM+35HU+1NO9YQ" target="_blank" rel="nofollow noopener sponsored" className="text-amber-dark underline hover:text-burgundy">福ちゃん</a><img src="https://www14.a8.net/0.gif?a8mat=4BGV64+87B8JM+35HU+1NO9YQ" width={1} height={1} alt="" style={{ border: "none" }} /> — 株式会社REGATEが運営する買取専門店で、お酒の査定にも対応しています</li>
          </ul>

          <h3 id="store-prices">イチローズモルト MWRの買取店の掲示価格（店舗別比較・2026年12月24日確認）</h3>

          <p>各店が自社サイトに公開しているイチローズモルト ミズナラウッドリザーブ（MWR・リーフシリーズの金茶ラベル・700ml）の参考買取価格を、PeatBid編集部が 2026-12-24 に各ページで確認した値です。「店舗側の更新日」は、各ページに記載されている価格の更新日です。同じ店が掲示しているワインウッドリザーブ（WWR）とホワイトラベルは【参考】として載せています。</p>

          <div className="overflow-x-auto my-5 not-prose">
            <table className="w-full text-sm">
              <thead><tr className="border-b-2 border-amber/40 text-left text-warm-gray text-xs"><th className="py-2 pr-3">店舗</th><th className="py-2 pr-3">ボトル・条件</th><th className="py-2 pr-3 text-right">掲示価格</th><th className="py-2 pr-3">店舗側の更新日</th><th className="py-2">出典</th></tr></thead>
              <tbody><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">イチローズモルト ミズナラウッドリザーブ 700ml<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">5,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-23</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/ichiros-malt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">ストックラボ</td><td className="py-2 pr-3">イチローズモルト ミズナラウッドリザーブ<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">5,000円〜6,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-24</td><td className="py-2"><a href="https://www.stock-lab.com/osake-kaitori/whiskey/ichirosmalt/ichirosmalt-mizunarawoodreserve/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">LINXAS（リンクサス）</td><td className="py-2 pr-3">イチローズモルトミズナラウッド<br /><span className="text-warm-gray text-xs">完備</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">5,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-17</td><td className="py-2"><a href="https://linxas.shop/whiskey/ichi-rose-malt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">リカスタ</td><td className="py-2 pr-3">イチローズモルト ミズナラ ウッド リザーブ MWR 箱付き<br /><span className="text-warm-gray text-xs">箱付き</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">5,000円</td><td className="py-2 pr-3 whitespace-nowrap">日付表記なし</td><td className="py-2"><a href="https://www.licasta.com/item/whisky/ichirosmalt-wine" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">買取大吉</td><td className="py-2 pr-3">Ichiro's Malt イチローズモルト ミズナラウッドリザーブ ウィスキー 700ml 46％<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">6,000円（一覧・個別ページとも同額）</td><td className="py-2 pr-3 whitespace-nowrap">日付表記なし</td><td className="py-2"><a href="https://www.kaitori-daikichi.jp/list/sake/whisky/ichiros-malt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">キングラムリカー</td><td className="py-2 pr-3">イチローズモルト ミズナラウッドリザーブ 箱有<br /><span className="text-warm-gray text-xs">箱無は −2,000円</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">6,500円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-22</td><td className="py-2"><a href="https://kingram-liquor.jp/price-list/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">【参考】イチローズモルト ワインウッドリザーブ 700ml<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">4,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-23</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/ichiros-malt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">ストックラボ</td><td className="py-2 pr-3">【参考】イチローズモルト ワインウッドリザーブ<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">5,000円〜6,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-24</td><td className="py-2"><a href="https://www.stock-lab.com/osake-kaitori/whiskey/ichirosmalt/ichirosmalt-woodreserve/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">LINXAS（リンクサス）</td><td className="py-2 pr-3">【参考】イチローズモルトワインウッド<br /><span className="text-warm-gray text-xs">完備</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">4,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-17</td><td className="py-2"><a href="https://linxas.shop/whiskey/ichi-rose-malt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">リカスタ</td><td className="py-2 pr-3">【参考】イチローズモルト ワイン ウッド リザーブ WWR 箱付き<br /><span className="text-warm-gray text-xs">箱付き</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">4,500円</td><td className="py-2 pr-3 whitespace-nowrap">日付表記なし</td><td className="py-2"><a href="https://www.licasta.com/item/whisky/ichirosmalt-wine" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">買取大吉</td><td className="py-2 pr-3">【参考】Ichiro's Malt イチローズモルト ワインウッドリザーブ ウィスキー 700ml 46％<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">6,000円</td><td className="py-2 pr-3 whitespace-nowrap">日付表記なし</td><td className="py-2"><a href="https://www.kaitori-daikichi.jp/list/sake/whisky/ichiros-malt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">【参考】イチローズモルト＆グレーン ホワイトラベル<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">1,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-23</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/ichiros-malt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">ストックラボ</td><td className="py-2 pr-3">【参考】イチローズモルト ホワイトラベル<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">2,000円〜3,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-24</td><td className="py-2"><a href="https://www.stock-lab.com/osake-kaitori/whiskey/ichirosmalt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">LINXAS（リンクサス）</td><td className="py-2 pr-3">【参考】イチローズモルトホワイトラベル<br /><span className="text-warm-gray text-xs">箱付／箱無</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">2,500円／2,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-17</td><td className="py-2"><a href="https://linxas.shop/whiskey/ichi-rose-malt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">リカスタ</td><td className="py-2 pr-3">【参考】イチローズモルト モルト＆グレーン ホワイトラベル 箱付き／箱なし<br /><span className="text-warm-gray text-xs">箱付き／—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">2,500円／2,000円</td><td className="py-2 pr-3 whitespace-nowrap">日付表記なし</td><td className="py-2"><a href="https://www.licasta.com/item/whisky/ichiros-malt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">キングラムリカー</td><td className="py-2 pr-3">【参考】イチローズモルト ワインウッドリザーブ 箱有<br /><span className="text-warm-gray text-xs">箱無は −2,000円</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">5,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-22</td><td className="py-2"><a href="https://kingram-liquor.jp/price-list/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">【参考・ほかの銘柄】イチローズモルト ダブルディスティラリーズ 700ml<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">5,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-23</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/ichiros-malt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">【参考・ほかの銘柄】モルト＆グレーン ワールドブレンデッド リミテッドエディション<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">5,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-23</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/ichiros-malt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">ストックラボ</td><td className="py-2 pr-3">【参考・ほかの銘柄】イチローズモルト リミテッドエディション ワールド ブレンデッド ウイスキー<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">6,000円〜7,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-24</td><td className="py-2"><a href="https://www.stock-lab.com/osake-kaitori/whiskey/ichirosmalt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">ストックラボ</td><td className="py-2 pr-3">【参考・ほかの銘柄】イチローズ モルト クラシカル エディション<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">3,500円〜4,500円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-24</td><td className="py-2"><a href="https://www.stock-lab.com/osake-kaitori/whiskey/ichirosmalt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">【参考・ほかの銘柄】モルト＆グレーン 20th アニバーサリー<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">10,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-23</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/ichiros-malt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">ストックラボ</td><td className="py-2 pr-3">【参考・ほかの銘柄】イチローズモルト 20th アニバーサリーエディション<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">14,000円〜15,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-24</td><td className="py-2"><a href="https://www.stock-lab.com/osake-kaitori/whiskey/ichirosmalt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">【参考・ほかの銘柄】秩父 ザ・ファースト 2008-2011<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">35,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-23</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/ichiros-malt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">【参考・ほかの銘柄】秩父 10年 ザ ファースト テン 2020<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">57,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-23</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/ichiros-malt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr><tr className="border-b border-warm-border/60"><td className="py-2 pr-3">大黒屋</td><td className="py-2 pr-3">【参考・ほかの銘柄】羽生 15年 ファイナルヴィンテージ<br /><span className="text-warm-gray text-xs">—</span></td><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">86,000円</td><td className="py-2 pr-3 whitespace-nowrap">2026-12-23</td><td className="py-2"><a href="https://kaitori.e-daikoku.com/liquor/whisky/ichiros-malt/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">掲載ページ</a></td></tr></tbody>
            </table>
          </div>
          <p>標準的な700mlボトルの掲示価格は <strong>5,000〜6,500円</strong> で、PeatBid が集計しているヤフオク落札中央値 <strong>6,598円</strong>（取得日 2026-12-28）の <strong>76〜99%</strong> にあたります。中央値は個人間の落札額、掲示価格は店舗が買い取る際の参考額であり、両者を比較することで店舗に売却した場合のおおよその金額を把握できます。</p>
          <p>ミズナラウッドリザーブの掲示価格は、6店で 5,000〜6,500円 です（最も低いのは大黒屋・LINXAS・リカスタの 5,000円、最も高いのはキングラムリカーの箱有 6,500円）。箱の有無で価格を分けているのはキングラムリカー（箱有 6,500円・箱無は 2,000円減）だけで、LINXAS は「完備」、リカスタは「箱付き」の行だけを掲示しています。リカスタはミズナラウッドリザーブのページに価格表が無く、ワインウッドリザーブのページに MWR の行（5,000円）があります。<strong>LINXAS は 2026-12-17 更新の価格表で、MWR を 6,500円→5,000円、WWR を 5,000円→4,000円 に下げています（11月26日の確認値との比較）。</strong>買取大吉は一覧と個別ページの値が同じ 6,000円 で、食い違いはありませんでした。<br />同じリーフシリーズのワインウッドリザーブ（WWR）は 4,000〜6,000円（大黒屋・LINXAS 4,000円・リカスタ 4,500円・キングラムリカー 5,000円（箱有）・ストックラボ 5,000〜6,000円・買取大吉 6,000円）で、大黒屋・リカスタ・LINXAS・キングラムリカーは MWR より 500〜1,500円 低く掲示しています。WWR の店舗別の内訳・月別推移は <Link href="/articles/ichirosu-wwr-kaitori/" className="text-amber-dark underline hover:text-burgundy">イチローズモルト ワインウッドリザーブ（WWR）の買取価格</Link> にまとめています。ホワイトラベルは 1,000〜3,000円 です。<br />ダブルディスティラリーズ（DD）は <Link href="/articles/ichirosu-double-distilleries-kaitori/" className="text-amber-dark underline hover:text-burgundy">イチローズモルト ダブルディスティラリーズの買取価格</Link> をご覧ください。<br />「イチローズモルト」は銘柄によって価格が大きく異なります。2026-12-24 に確認した掲示価格は、ワールドブレンデッド リミテッドエディション 5,000〜7,000円（大黒屋・ストックラボ）、クラシカルエディション 3,500〜4,500円（ストックラボ）、20th アニバーサリー 10,000〜15,000円（大黒屋・ストックラボ）、秩父 ザ・ファースト 35,000円・ザ ファースト テン 57,000円・羽生 15年 ファイナルヴィンテージ 86,000円（大黒屋）です。カードシリーズは大黒屋が「買取不可」、ストックラボが 300,000〜851,000円 と掲示しています。ダブルディスティラリーズは <Link href="/articles/ichirosu-double-distilleries-kaitori/" className="text-amber-dark underline hover:text-burgundy">イチローズモルト ダブルディスティラリーズの買取価格</Link> をご覧ください。</p>

          <h3 id="store-trend">イチローズモルト MWRの買取価格の推移（ストックラボの買取実績・月別中央値）</h3>

          <div className="bg-white border border-warm-border rounded-xl p-5 my-6 not-prose">
            <p className="text-sm font-bold text-ink mb-3">イチローズモルト ミズナラウッドリザーブの買取実績の月次推移（ストックラボが2026-12-24 時点で掲載・2023年12月〜2026年11月）</p>
            <p className="text-[12px] text-warm-gray mb-2">買取実績の無い月（2024年3・6・7月、2025年1月）は点がありません。ストックラボが掲載していた期間（2023年12月〜2026年11月）内の最高は 8,500円（2023年12月・2024年5月・2024年10月）、最低は 4,800円（2026年11月）です。2026年3〜7月は 5,500〜5,800円、9月は 6,300円、10月は 5,000円、掲載の最後の月である11月は 4,800円 です。</p>
            <svg viewBox="0 0 640 205" role="img" aria-label="イチローズモルト MWRの買取店掲示価格の月次推移グラフ" className="w-full h-auto">
              <line x1="70" y1="30.0" x2="622" y2="30.0" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="64" y="33.5" fontSize="10" fill="#807565" textAnchor="end">8,500</text>
              <line x1="70" y1="95.0" x2="622" y2="95.0" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="64" y="98.5" fontSize="10" fill="#807565" textAnchor="end">6,650</text>
              <line x1="70" y1="160.0" x2="622" y2="160.0" stroke="#E5DCC4" strokeDasharray="3 3" strokeWidth="1" /><text x="64" y="163.5" fontSize="10" fill="#807565" textAnchor="end">4,800</text>
              <polyline points="70.0,30.0 85.8,47.6 101.5,40.5 133.1,82.7 148.9,30.0 196.2,65.1 211.9,47.6 227.7,30.0 243.5,65.1 259.3,82.7 290.8,100.3 306.6,47.6 322.3,117.8 338.1,82.7 353.9,82.7 369.7,153.0 385.4,72.2 401.2,65.1 417.0,82.7 432.7,135.4 448.5,82.7 464.3,65.1 480.1,107.3 495.8,135.4 511.6,135.4 527.4,135.4 543.1,124.9 558.9,135.4 574.7,117.8 590.5,107.3 606.2,153.0 622.0,160.0" fill="none" stroke="#C9923D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="70.0" cy="30.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2023年12月: 8,500円</title></circle>
              <circle cx="85.8" cy="47.6" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年1月: 8,000円</title></circle>
              <circle cx="101.5" cy="40.5" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年2月: 8,200円</title></circle>
              <circle cx="133.1" cy="82.7" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年4月: 7,000円</title></circle>
              <circle cx="148.9" cy="30.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年5月: 8,500円</title></circle>
              <circle cx="196.2" cy="65.1" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年8月: 7,500円</title></circle>
              <circle cx="211.9" cy="47.6" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年9月: 8,000円</title></circle>
              <circle cx="227.7" cy="30.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年10月: 8,500円</title></circle>
              <circle cx="243.5" cy="65.1" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年11月: 7,500円</title></circle>
              <circle cx="259.3" cy="82.7" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2024年12月: 7,000円</title></circle>
              <circle cx="290.8" cy="100.3" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年2月: 6,500円</title></circle>
              <circle cx="306.6" cy="47.6" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年3月: 8,000円</title></circle>
              <circle cx="322.3" cy="117.8" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年4月: 6,000円</title></circle>
              <circle cx="338.1" cy="82.7" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年5月: 7,000円</title></circle>
              <circle cx="353.9" cy="82.7" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年6月: 7,000円</title></circle>
              <circle cx="369.7" cy="153.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年7月: 5,000円</title></circle>
              <circle cx="385.4" cy="72.2" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年8月: 7,300円</title></circle>
              <circle cx="401.2" cy="65.1" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年9月: 7,500円</title></circle>
              <circle cx="417.0" cy="82.7" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年10月: 7,000円</title></circle>
              <circle cx="432.7" cy="135.4" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年11月: 5,500円</title></circle>
              <circle cx="448.5" cy="82.7" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2025年12月: 7,000円</title></circle>
              <circle cx="464.3" cy="65.1" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年1月: 7,500円</title></circle>
              <circle cx="480.1" cy="107.3" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年2月: 6,300円</title></circle>
              <circle cx="495.8" cy="135.4" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年3月: 5,500円</title></circle>
              <circle cx="511.6" cy="135.4" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年4月: 5,500円</title></circle>
              <circle cx="527.4" cy="135.4" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年5月: 5,500円</title></circle>
              <circle cx="543.1" cy="124.9" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年6月: 5,800円</title></circle>
              <circle cx="558.9" cy="135.4" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年7月: 5,500円</title></circle>
              <circle cx="574.7" cy="117.8" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年8月: 6,000円</title></circle>
              <circle cx="590.5" cy="107.3" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年9月: 6,300円</title></circle>
              <circle cx="606.2" cy="153.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年10月: 5,000円</title></circle>
              <circle cx="622.0" cy="160.0" r="3" fill="#8A5A18" stroke="#fff" strokeWidth="1"><title>2026年11月: 4,800円</title></circle>
              <text x="70.0" y="192" fontSize="10" fill="#807565" textAnchor="middle">2023年12月</text>
              <text x="385.4" y="192" fontSize="10" fill="#807565" textAnchor="middle">2025年8月</text>
              <text x="622.0" y="192" fontSize="10" fill="#807565" textAnchor="middle">2026年11月</text>
              
            </svg>
            <p className="text-[12px] text-ink leading-relaxed mt-2">2023年12月 8,500円 → 2026年11月 4,800円（期間中の最高 8,500円・最低 4,800円）。</p>
            <details className="mt-2 text-[12px] text-warm-gray">
              <summary className="cursor-pointer">月別の数値を表で見る（32か月）</summary>
              <table className="mt-2"><tbody><tr><td className="py-1 pr-4">2023年12月</td><td className="py-1 text-right">8,500円</td></tr><tr><td className="py-1 pr-4">2024年1月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2024年2月</td><td className="py-1 text-right">8,200円</td></tr><tr><td className="py-1 pr-4">2024年4月</td><td className="py-1 text-right">7,000円</td></tr><tr><td className="py-1 pr-4">2024年5月</td><td className="py-1 text-right">8,500円</td></tr><tr><td className="py-1 pr-4">2024年8月</td><td className="py-1 text-right">7,500円</td></tr><tr><td className="py-1 pr-4">2024年9月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2024年10月</td><td className="py-1 text-right">8,500円</td></tr><tr><td className="py-1 pr-4">2024年11月</td><td className="py-1 text-right">7,500円</td></tr><tr><td className="py-1 pr-4">2024年12月</td><td className="py-1 text-right">7,000円</td></tr><tr><td className="py-1 pr-4">2025年2月</td><td className="py-1 text-right">6,500円</td></tr><tr><td className="py-1 pr-4">2025年3月</td><td className="py-1 text-right">8,000円</td></tr><tr><td className="py-1 pr-4">2025年4月</td><td className="py-1 text-right">6,000円</td></tr><tr><td className="py-1 pr-4">2025年5月</td><td className="py-1 text-right">7,000円</td></tr><tr><td className="py-1 pr-4">2025年6月</td><td className="py-1 text-right">7,000円</td></tr><tr><td className="py-1 pr-4">2025年7月</td><td className="py-1 text-right">5,000円</td></tr><tr><td className="py-1 pr-4">2025年8月</td><td className="py-1 text-right">7,300円</td></tr><tr><td className="py-1 pr-4">2025年9月</td><td className="py-1 text-right">7,500円</td></tr><tr><td className="py-1 pr-4">2025年10月</td><td className="py-1 text-right">7,000円</td></tr><tr><td className="py-1 pr-4">2025年11月</td><td className="py-1 text-right">5,500円</td></tr><tr><td className="py-1 pr-4">2025年12月</td><td className="py-1 text-right">7,000円</td></tr><tr><td className="py-1 pr-4">2026年1月</td><td className="py-1 text-right">7,500円</td></tr><tr><td className="py-1 pr-4">2026年2月</td><td className="py-1 text-right">6,300円</td></tr><tr><td className="py-1 pr-4">2026年3月</td><td className="py-1 text-right">5,500円</td></tr><tr><td className="py-1 pr-4">2026年4月</td><td className="py-1 text-right">5,500円</td></tr><tr><td className="py-1 pr-4">2026年5月</td><td className="py-1 text-right">5,500円</td></tr><tr><td className="py-1 pr-4">2026年6月</td><td className="py-1 text-right">5,800円</td></tr><tr><td className="py-1 pr-4">2026年7月</td><td className="py-1 text-right">5,500円</td></tr><tr><td className="py-1 pr-4">2026年8月</td><td className="py-1 text-right">6,000円</td></tr><tr><td className="py-1 pr-4">2026年9月</td><td className="py-1 text-right">6,300円</td></tr><tr><td className="py-1 pr-4">2026年10月</td><td className="py-1 text-right">5,000円</td></tr><tr><td className="py-1 pr-4">2026年11月</td><td className="py-1 text-right">4,800円</td></tr></tbody></table>
            </details>
            <p className="text-[11px] text-warm-gray leading-relaxed mt-2">出典: <a href="https://www.stock-lab.com/osake-kaitori/whiskey/ichirosmalt/ichirosmalt-mizunarawoodreserve/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">ストックラボ「イチローズモルト ミズナラウッドリザーブ」の買取ページ</a>（2026-12-24 の確認時に掲載されていた価格推移グラフの値を転記）。ストックラボの買取実績にもとづく月ごとの中央値（税込換算・グラフの更新日 2026/12/04）であり、実際の買取額を保証するものではありません。2026-12-30 に同じページを確認したところ、月別のグラフの掲載は見当たりませんでした。このため、2026年12月以降の値は追加していません。</p>
          </div>

          <h3 id="store-records">イチローズモルト MWRの買取実績（各店の公開分・日付付き）</h3>
          <p>各店が自社サイトに掲載しているイチローズモルト MWRの買取実績です。実績は、その日にその店舗で買い取った金額であり、ボトルの状態や付属品の有無の記載方法は店舗により異なります（2026年12月24日確認）。</p>

          <p className="text-sm font-bold mt-6">ファイブニーズ</p>
          <ul className="text-sm"><li>2026年9月2日　イチローズ・モルト ミズナラ・ウッド・リザーブ MWR リーフシリーズ 700ml　<strong>6,600円</strong></li><li>2024年9月13日　イチローズ・モルト ミズナラ・ウッド・リザーブ MWR リーフシリーズ 700ml　<strong>8,500円</strong></li><li>2024年7月3日　イチローズ・モルト ミズナラ・ウッド・リザーブ MWR リーフシリーズ 700ml　<strong>8,000円</strong></li><li>2023年12月18日　イチローズ・モルト ミズナラ・ウッド・リザーブ MWR リーフシリーズ 200ml　<strong>2,000円</strong></li><li>2023年12月11日　イチローズ・モルト ミズナラ・ウッド・リザーブ MWR リーフシリーズ 700ml　<strong>8,000円</strong></li></ul>
          <p className="text-[11px] text-warm-gray">出典: <a href="https://www.sakekaitori.com/whisky/japanese_whiskey/ichirosmalt_brand/mizunara/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">ファイブニーズの掲載ページ</a>（ミズナラウッドリザーブの買取実績（参考買取価格の掲示は無し））</p>

          <p className="text-sm font-bold mt-6">ファイブニーズ（ワインウッドリザーブ）</p>
          <ul className="text-sm"><li>2025年7月15日　イチローズ モルト ワイン ウッド リザーブ WWR リーフシリーズ 700ml　<strong>7,000円</strong></li><li>2025年2月9日　イチローズ・モルト ワイン・ウッド・リザーブ WWR リーフシリーズ 700ml　<strong>7,000円</strong></li><li>2024年1月15日　イチローズ・モルト ワイン・ウッド・リザーブ WWR リーフシリーズ 700ml　<strong>7,500円</strong></li></ul>
          <p className="text-[11px] text-warm-gray">出典: <a href="https://www.sakekaitori.com/whisky/japanese_whiskey/ichirosmalt_brand/winewood_reserve/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline hover:text-burgundy">ファイブニーズ（ワインウッドリザーブ）の掲載ページ</a>（【参考】ワインウッドリザーブの買取実績）</p>

          <h2 id="state-price">5. 状態別の業界目安（パーセンテージ）</h2>

          <p>イチローズモルト MWRの査定額は、ボトルの状態と付属品の有無により大きく変動します。以下は <strong>業界一般の目安（％）</strong> で、市場相場（Yahoo中央値）を基準とした概算レンジです。<strong>実際の査定額は業者により異なります</strong>ので、最終的な金額は各業者のページでご確認ください。</p>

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
                <tr><td>未開封・付属品完備</td><td>箱・冊子・カートン揃い</td><td>市場相場の95〜100%程度</td><td><strong>約6,270〜6,600円</strong></td></tr>
                <tr><td>未開封・箱なし</td><td>ラベル良好</td><td>市場相場の80〜90%程度</td><td><strong>約5,280〜5,940円</strong></td></tr>
                <tr><td>未開封・冊子なし</td><td>外箱あり</td><td>市場相場の85〜95%程度</td><td><strong>約5,610〜6,270円</strong></td></tr>
                <tr><td>未開封・ラベル軽度汚れ</td><td>付属あり</td><td>市場相場の75〜88%程度</td><td><strong>約4,950〜5,810円</strong></td></tr>
                <tr><td>未開封・ラベル損傷</td><td>付属あり</td><td>市場相場の60〜75%程度</td><td><strong>約3,960〜4,950円</strong></td></tr>
                <tr><td>未開封・液面減少</td><td>やや進行</td><td>市場相場の55〜70%程度</td><td><strong>約3,630〜4,620円</strong></td></tr>
                <tr><td>開封済み・9割以上残</td><td>付属あり</td><td>市場相場の30〜40%程度</td><td><strong>約1,980〜2,640円</strong></td></tr>
                <tr><td>開封済み・半分以下残</td><td>付属あり</td><td>市場相場の15〜25%程度</td><td><strong>約990〜1,650円</strong></td></tr>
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

          <h3 id="hako-nashi-souba">イチローズモルト MWRを箱なし・付属品なしで売る場合の買取相場</h3>

          <p>箱や付属品がない場合の目安です。未開封・箱なし（ラベル良好）の場合、業界一般の目安は<strong>市場相場の80〜90%程度（約5,280〜5,940円）</strong>です。外箱・冊子の揃った完品と比べて1〜2割の減額が目安のため、<strong>箱がない場合でも売却は可能です</strong>。</p>

          <ul>
            <li>減額幅は業者の評価基準によって異なります。箱なしの場合は特に<strong>複数業者での相見積もり</strong>が有効です</li>
            <li>冊子・カートンなど<strong>一部の付属品が残っている場合は、あわせて査定に出してください</strong>（一部でも評価の対象になります）</li>
            <li>詳しくは<Link href="/articles/ichirosu-mwr-hako-nashi/" className="text-amber-dark hover:underline">イチローズモルト MWRを箱なしで売る場合の解説</Link>をご覧ください</li>
          </ul>

          <h2 id="price-reasons">6. イチローズモルト MWRの価格を左右する要因</h2>

          <p>イチローズモルト MWRの二次流通価格を左右する主な要因は、次の4つです。</p>

          <ol>
            <li><strong>需給バランスと供給制限</strong> — ノンエイジ（NV）の銘柄は供給量が限られており、需要が拡大すると価格が上昇しやすい傾向があります</li>
            <li><strong>為替レートの影響</strong> — 円安の局面では海外の購入者の購買力が高まり、国内相場も連動して上昇する傾向があります</li>
            <li><strong>ベンチャーウイスキーの国際的評価</strong> — World Whiskies Awards、ISC等の品評会での評価は、国際的な需要に影響します</li>
            <li><strong>季節要因・贈答需要</strong> — 年末年始・お中元・お歳暮の時期に需要が高まり、相場が上昇する傾向があります</li>
          </ol>

          <p>売却の時期は、上記の要因と市場の動向を確認したうえでご判断ください。将来の価格は保証されるものではありません。</p>

          <h2 id="auction">7. オークション落札データ</h2>

          <div className="relative w-full h-[200px] md:h-[260px] rounded-xl overflow-hidden mb-5 not-prose">
            <Image src="/images/auction-scene.png" alt="ウイスキーのオークションのイメージ" fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-peat/30 to-transparent" />
          </div>

          <p>PeatBid の相場は、ヤフオクの落札結果を銘柄ごとに毎週集計した中央値です。海外オークションの落札結果は、相場の集計には使用していません（<Link href="/methodology/" className="text-amber-dark underline hover:text-burgundy">算出方法</Link>）。海外オークションの結果をお調べになる場合は、各オークション会社の公式サイトをご確認ください。</p>

          <p>PeatBid がヤフオク落札中央値の週次集計を始めた 2026-05-25 時点のイチローズモルト MWRは <strong>8,500円</strong>（n=256）、最新の 2026-12-28 は <strong>6,598円</strong>（n=270）で、この間の変化は <strong>-22.4%</strong> です（出典: PeatBid 集計・<Link href="/methodology/" className="text-amber-dark underline hover:text-burgundy">算出方法</Link>）。集計期間が32週分のため、数年単位の値動きについては、このデータからは判断できません。</p>


          <h2 id="takaku-uru">8. イチローズモルト MWRを高く売るための7つのポイント</h2>

          <ol>
            <li><strong>外箱・冊子・カートンを揃える</strong> — 付属品の有無により、査定額が10〜20%変動する場合があります。シミ・破れがあると、さらに評価が下がります</li>
            <li><strong>未開封の状態を保つ</strong> — 開封済みの場合、査定額は大幅に下がります（20〜40%）。コレクション目的の場合は開栓しないことをおすすめします</li>
            <li><strong>複数の業者で相見積もりを取る</strong> — 同じボトルでも、業者により数万〜数十万円の差が生じる場合があります。一括査定と専門店の個別査定を組み合わせる方法が有効です</li>
            <li><strong>適切な保管環境を保つ</strong> — 直射日光・蛍光灯を避け、室温15〜20℃で縦置きで保管してください。湿度・温度の急激な変化は避けてください</li>
            <li><strong>売却の時期を検討する</strong> — 年末年始・お中元・お歳暮の時期は高値の傾向があります</li>
            <li><strong>ボトリングの年代を業者に伝える</strong> — 古いラベル・ロット番号は、希少価値として評価される場合があります</li>
            <li><strong>状態を写真で記録する</strong> — 事前に複数の角度から撮影しておくと、業者の比較やトラブルの防止に役立ちます</li>
          </ol>

          <h2 id="fake">9. イチローズモルト MWRの偽物・贋作の見分け方</h2>

          <p>イチローズモルト MWRのような取引価格の高い銘柄には、贋作・偽造ボトルのリスクがあります。真贋の確認には、以下の5点のチェックが有効です。</p>

          <ol>
            <li><strong>ラベルの印刷品質</strong> — 正規品は文字が鮮明で、色ずれがありません。贋作では、にじみ・かすれ・書体の違いが見られます</li>
            <li><strong>キャップ・封蝋・ホログラム</strong> — サントリーの山崎・響等にはホログラムシールが貼付されています。贋作では光の反射が不均一な場合があります</li>
            <li><strong>液色と液面の状態</strong> — 正規品は均一な琥珀色で、透明感があります。贋作では色むら・濁り・沈殿物が見られる場合があります</li>
            <li><strong>瓶の形状と底面の刻印</strong> — 正規品は底面にロット番号・製造所コードがあります。贋作では刻印がない、または不自然な場合があります</li>
            <li><strong>購入経路の信頼性</strong> — 正規流通店・大手買取業者・海外オークションで購入したものは信頼性が高いと考えられます。個人間取引（メルカリ・ヤフオク）で購入したものは注意が必要です</li>
          </ol>

          <p>疑わしい場合は、お酒の買取専門店に<strong>鑑定査定</strong>を依頼することをおすすめします。</p>

          <h2 id="partners">10. おすすめ買取業者3社の詳細レビュー</h2>

          <p>PeatBid編集部が、イチローズモルト MWRと同じ価格帯の銘柄に対応している買取業者を選定しました。それぞれ得意とする領域が異なるため、目的に応じてご利用ください。</p>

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

          <p>イチローズモルト MWRを売却する際の標準的な流れを、5つのステップにまとめました。</p>

          <ol>
            <li><strong>状態確認・付属品の準備</strong> — ボトル本体の状態を確認し、外箱・冊子・カートン等の付属品を揃えます</li>
            <li><strong>相場の確認</strong> — 当サイトなどで現在の相場を確認し、お持ちのボトルの目安価格を把握します</li>
            <li><strong>複数の業者への見積もり依頼</strong> — ヒカカク！の一括査定で3〜5社、お酒の買取専門店に個別で2〜3社、合計5〜8社から見積もりを取得します</li>
            <li><strong>査定額の比較・業者の選定</strong> — 査定額だけでなく、手数料・キャンセル料・送料・支払い方法を含めて判断します</li>
            <li><strong>売却契約・入金の確認</strong> — 売却契約後、店頭買取では即日現金、宅配買取では1〜3営業日での銀行振込が一般的です</li>
          </ol>

          <p>全体の所要期間は<strong>1〜2週間</strong>が目安です。</p>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-6 my-8 not-prose">
            <h3 className="font-bold text-base mb-3 text-center">イチローズモルト MWRの無料一括査定のご案内</h3>
            <p className="text-sm text-warm-gray text-center mb-4">複数の業者の査定額を比較できます。査定料・キャンセル料は無料です。</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="amber-cta block text-center text-sm py-3 rounded-lg">ヒカカク！で一括査定</a>
              <a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.1195.3067&dna=48268" target="_blank" rel="nofollow noopener sponsored" className="block bg-peat text-cream text-center text-sm font-bold py-3 rounded-lg hover:bg-peat-light transition-colors">バイセルで売却</a><img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.1195.3067&dna=48268" width={1} height={1} alt="" style={{ border: "none" }} />
              <a href="https://www.licasta.com/" target="_blank" rel="noopener noreferrer nofollow" className="block bg-cream border border-amber text-amber-dark text-center text-sm font-bold py-3 rounded-lg hover:bg-gold-bg transition-colors">リカスタで宅配買取</a>
            </div>
          </div>

          <h2 id="faq">12. イチローズモルト MWRに関するよくある質問</h2>

          <div className="space-y-3 not-prose">
            {[{ q: 'イチローズモルト MWRの市場相場はいくらですか？', a: 'イチローズモルト MWRの市場相場は6,598円（Yahoo Auctions 過去180日の落札中央値、サンプル数 n=270、取得日 2026-12-28）。業者の買取査定額は各社の在庫状況・キャンペーン・状態評価により変動するため、最新の査定額は LINXAS / バイセル / 福ちゃん など各業者のページで直接ご確認ください。' }, { q: 'イチローズモルト MWRの買取価格は店舗によって異なりますか？', a: "異なります。2026-12-24 に各店の公開ページで確認した掲示価格は、大黒屋 5,000円（イチローズモルト ミズナラウッドリザーブ 700ml・2026-12-23更新）、ストックラボ 5,000円〜6,000円（イチローズモルト ミズナラウッドリザーブ・2026-12-24更新）、LINXAS（リンクサス） 5,000円（イチローズモルトミズナラウッド・2026-12-17更新）、リカスタ 5,000円（イチローズモルト ミズナラ ウッド リザーブ MWR 箱付き・日付表記なし更新）、買取大吉 6,000円（一覧・個別ページとも同額）（Ichiro's Malt イチローズモルト ミズナラウッドリザーブ ウィスキー 700ml 46％・日付表記なし更新）、キングラムリカー 6,500円（イチローズモルト ミズナラウッドリザーブ 箱有・2026-12-22更新）でした。ボトルの仕様や付属品、店舗の在庫状況によっても変わるため、売却前に複数の店舗で査定を受けて比較してください。" }, { q: 'イチローズモルト MWRを高く売るコツは？', a: '(1)外箱・冊子・カートン等の付属品を揃える、(2)未開封のまま売る、(3)複数の業者で相見積もりを取る、(4)直射日光を避けて縦置きで保管する、(5)売却の時期を年末年始・お中元の時期に合わせる、の5点が基本です。' }, { q: '開封済みのイチローズモルト MWRでも買取できますか？', a: 'はい、買取の対象となる場合があります。業界一般の目安として、残量9割以上の場合は市場相場の30〜40%程度、半分以下では大幅な減額となる傾向があります（評価基準は業者により異なります）。蓋が確実に閉まっており、ラベル・付属品の状態が良好であれば、査定額が高くなる傾向があります。実際の査定額は各業者のページでご確認ください。' }, { q: 'イチローズモルト MWRは箱なしでも買取してもらえますか？', a: 'はい、買取可能です。未開封・箱なし（ラベル良好）の業界一般の目安は市場相場の80〜90%程度（約5,280〜5,940円）で、完品と比べて1〜2割の減額が目安です。冊子やカートンが一部でも残っている場合は、あわせて査定に出すと評価の対象になります。減額幅は業者により異なるため、箱なしの場合は特に複数社での相見積もりをおすすめします。' }, { q: 'イチローズモルト MWRに偽物・贋作はありますか？', a: '高額銘柄ほど贋作のリスクが高くなります。**ラベルの印刷品質・キャップとホログラム・液色・瓶の刻印・購入経路の信頼性**の5点で確認します。疑わしい場合は、お酒の買取に関する専門知識を持つ業者に鑑定査定をご依頼ください。' }, { q: 'イチローズモルト MWRの保管方法は？', a: '(1)直射日光・蛍光灯を避ける、(2)室温15〜20℃・湿度50〜70%を保つ、(3)縦置きで保管する（横置きはコルクの劣化につながります）、(4)外箱に入れて保管する、(5)振動の少ない場所に置く、の5点が基本です。長期保有の場合は、保険への加入もご検討ください。' }, { q: 'イチローズモルト MWRは税金がかかりますか？', a: '年間の売却益が50万円を超え、給与所得者の場合に他の所得と合わせて20万円を超えると、譲渡所得として確定申告が必要です。保有期間5年超の場合、長期譲渡所得として課税対象額が1/2に軽減されます。' }, { q: 'イチローズモルト MWRを売る時期はいつがよいですか？', a: '需要が高まる**年末年始・お中元・お歳暮の時期**は高値の傾向があります。また、終売・休売の報道直後にプレミア価格が上昇する場合もあります。' }, { q: 'イチローズモルト MWRと他の銘柄は、どちらを先に売るべきですか？', a: '市場の流動性・価格の安定性・ご自身の保有目的を踏まえてご判断ください。希少度が高い銘柄ほど長期保有でプレミア価格が付く傾向があるため、**急ぎでなければ希少銘柄は保有を続け、流通量の多い銘柄から先に売却する**方法があります。' }].map((faq) => (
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

          <h2>イチローズモルト MWRに関するその他の解説</h2>
          <p>イチローズモルト MWRに関するテーマ別の解説は、以下のページをご覧ください。</p>
          <ul>
              <li><Link href="/articles/ichirosu-nisemono-mikata/" className="text-amber-dark hover:underline font-bold">イチローズモルト（全種）の偽物の見分け方</Link></li>
              <li><Link href="/articles/ichirosu-mwr-takaku-uru/" className="text-amber-dark hover:underline">イチローズモルト MWRの高価売却のポイント</Link></li>
              <li><Link href="/articles/ichirosu-mwr-nisemono-mikata/" className="text-amber-dark hover:underline">イチローズモルト MWRの偽物の見分け方</Link></li>
              <li><Link href="/articles/ichirosu-mwr-ranking/" className="text-amber-dark hover:underline">イチローズモルト MWRの買取業者ランキング</Link></li>
              <li><Link href="/articles/ichirosu-mwr-rekishi/" className="text-amber-dark hover:underline">イチローズモルト MWRの歴史と特徴</Link></li>
              <li><Link href="/articles/ichirosu-mwr-kihaku/" className="text-amber-dark hover:underline">イチローズモルト MWRの希少性・投資価値</Link></li>
              <li><Link href="/articles/ichirosu-mwr-auction-suii/" className="text-amber-dark hover:underline">イチローズモルト MWRのオークション推移</Link></li>
              <li><Link href="/articles/ichirosu-mwr-kaifu-zumi/" className="text-amber-dark hover:underline">イチローズモルト MWRの開封済みボトルの買取</Link></li>
              <li><Link href="/articles/ichirosu-mwr-hako-nashi/" className="text-amber-dark hover:underline">イチローズモルト MWRの箱なしボトルの買取</Link></li>
              <li><Link href="/articles/ichirosu-mwr-label-yogore/" className="text-amber-dark hover:underline">イチローズモルト MWRのラベル汚れがある場合の査定</Link></li>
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
