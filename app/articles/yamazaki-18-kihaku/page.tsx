import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import MarketPriceCard from "@/components/MarketPriceCard";
import priceData from "@/data/price-history/yamazaki-18.json";

export const metadata: Metadata = {
  title: '山崎18年の希少性と買取・投資価値【2026年12月最新】保有と売却の判断基準',
  description: '山崎18年の希少性と投資対象としての評価を解説しています。価格推移、需給動向、長期保有と売却の判断基準、税制について、コレクターの方向けにまとめています。',
};

function FaqSchema() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{ "@type": "Question", "name": '山崎18年を売る前に何を準備すればよいですか？', "acceptedAnswer": { "@type": "Answer", "text": '(1)外箱・冊子・カートン等の付属品を揃える、(2)ボトルの状態を確認する、(3)複数の業者で見積もりを取る、(4)本人確認書類を準備する、(5)振込を希望する場合は銀行口座を準備する、の5点が基本です。' } }, { "@type": "Question", "name": '複数の業者の比較は必要ですか？', "acceptedAnswer": { "@type": "Answer", "text": 'はい、おすすめします。同じ山崎18年でも、業者によって**数万〜数十万円**の査定差が生じる場合があります。一括査定と専門店の個別査定を組み合わせる方法が有効です。' } }, { "@type": "Question", "name": '買取後のキャンセルはできますか？', "acceptedAnswer": { "@type": "Answer", "text": '業者により異なります。査定後の売却前なら無料キャンセルが基本ですが、契約・受領後はキャンセル不可の場合があります。出張買取の場合、特定商取引法によりクーリングオフ（8日間）が適用されます。' } }, { "@type": "Question", "name": '山崎18年の売却益に税金はかかりますか？', "acceptedAnswer": { "@type": "Answer", "text": 'はい、譲渡所得として課税対象になります。ただし年間50万円の特別控除があり、給与所得者で他の所得と合算して20万円以下であれば、確定申告は不要です。5年超保有の場合は長期譲渡所得として課税対象額が1/2に軽減されます。' } }, { "@type": "Question", "name": '山崎18年を売る時期はいつがよいですか？', "acceptedAnswer": { "@type": "Answer", "text": '需要が高まる**年末年始・お中元・お歳暮の時期**は高値の傾向があります。' } }] }) }} />;
}

export default function Yamazaki18KihakuPage() {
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
            <li><Link href="/articles/yamazaki-18-kaitori/" className="hover:text-amber-dark transition-colors">山崎18年</Link></li>
            <li className="breadcrumb-sep" />
            <li><span className="text-foreground">希少性・投資価値</span></li>
          </ol>
        </nav>

        <div className="article-hero mb-8">
          <Image src="/images/heroes/yamazaki-18.png" alt='山崎18年の希少性と投資価値' width={1200} height={440} className="w-full h-[220px] object-cover rounded-xl" priority />
          <div className="article-hero-overlay rounded-xl" />
        </div>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">山崎18年の希少性と投資価値</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: 2027-01-01 / 編集: <Link href="/editorial/" className="text-amber-dark underline hover:text-burgundy">PeatBid編集部</Link>（<Link href="/methodology/" className="text-amber-dark underline hover:text-burgundy">編集ポリシー</Link>）</p>

          <div className="bg-gold-bg border-2 border-amber rounded-xl p-4 mb-6 not-prose">
            <p className="text-sm font-bold text-ink mb-2">山崎18年の価格推移（先に結論・2027-01-01 確認）</p>
            <div className="text-sm text-ink leading-relaxed"><ul className="list-disc pl-5 space-y-1"><li><strong>買取価格は2024年春がピークで、その後下がり、2026年は戻りつつあります。</strong>ストックラボの買取実績（ホログラムシール有り・箱有・月別中央値）は、2023年11月 91,000円 → <strong>2024年4月 121,500円（最高）</strong> → <strong>2025年10月 81,500円（最低）</strong> → 2026年7月 93,000円 → 2026年10月 89,000円です（<a href="https://www.stock-lab.com/osake-kaitori/whiskey/yamazaki/age18-2/" target="_blank" rel="noopener" className="text-amber-dark underline">ストックラボ 山崎18年の買取価格</a>・2026-11-19 の確認時に掲載されていた月別グラフの値。2027-01-01 の確認ではグラフの掲載は見当たりませんでした）。</li><li>同店の現在の掲示価格（2026年12月31日更新）は、ホログラムシール有り・箱有 88,000〜89,000円／シールなし・箱有 80,000〜81,000円／シール有り・箱なし 78,000〜79,000円／シールなし・箱なし 68,000〜69,000円です。</li><li>ヤフオク落札中央値（PeatBid 集計・過去180日）は、2026-05-25 の93,240円から 2026-12-28 の93,011円で、ほぼ横ばいです。</li><li><strong>店による査定の差:</strong> 一括査定サービス「ウリドキ」が公開している2026年の山崎18年の査定では、同じボトルに対する各社の査定が 2026-05-22（新品・箱あり・2社）92,000円／92,000円、2026-07-19（美品・3社）92,500円／90,000円／60,000円、2026-04-26（新品未開封・3社）83,000円／80,000円／63,000円、2026-07-17（美品・箱付き・2社）181,500円／70,000円 と分かれていました。最高額の多くはストックラボの掲示（88,000〜89,000円）に近い一方、6〜7万円台の査定も付いています（出典: <a href="https://uridoki.net/pix/items/41cc79a9-e329-4f94-bb84-a26e302e2869" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline">ウリドキ 05/22</a>・<a href="https://uridoki.net/pix/items/f183954a-56ef-4b31-a241-63144ad4a36e" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline">07/19</a>・<a href="https://uridoki.net/pix/items/b6368f54-c9ac-4dba-88de-f37fe4eedcf8" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline">04/26</a>・<a href="https://uridoki.net/pix/items/01835879-fb0d-4d3e-94f8-70968c648949" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline">07/17</a>。2026-11-19 確認。査定額は写真・説明にもとづく見積もりで、買取の成立額ではありません）。売るときは2〜3社以上の査定を比べてください。</li><li><strong>10年後の価格の予想:</strong> メーカーや公的機関が出している将来価格の予測はありません。上の実績のとおり、2024年4月から2025年10月の1年半で約12万円から約8万円まで下がった銘柄で、値上がりは保証されません。下の「3. 価格推移の歴史」はジャパニーズウイスキー全体の一般的な流れです。</li><li>今の買取相場を店舗別に比べる場合は <Link href="/articles/yamazaki-18-kaitori/" className="text-amber-dark underline font-bold">山崎18年の買取相場 →</Link></li></ul><p className="text-xs text-warm-gray mt-2 mb-4" data-pr="uridoki"><span className="inline-block border border-warm-border rounded px-1 mr-1">PR</span>複数の買取店の査定額を比べたい方は、一括査定サービスの<img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.5221.12400&dna=145873" width={1} height={1} alt="" style={{ border: "none" }} /><a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.5221.12400&dna=145873" rel="nofollow noopener sponsored" target="_blank" className="text-amber-dark underline">ウリドキ</a>から依頼できます（査定額は店・ボトルの状態により異なります）。</p><p className="text-xs text-warm-gray -mt-2 mb-4">ウリドキの仕組み・注意点と、当サイトが記事で引いた査定記録の一覧は <Link href="/articles/uridoki-sake-kaitori-kuchikomi/" className="text-amber-dark underline">ウリドキのお酒買取の口コミ・評判</Link> にまとめています。</p></div>
          </div>

          <MarketPriceCard data={priceData as Parameters<typeof MarketPriceCard>[0]["data"]} />

          {/* Brand mini profile */}
          <div className="bg-cream/30 border border-warm-border rounded-xl p-4 mb-6 not-prose">
            <p className="text-xs text-amber-dark font-bold tracking-wider mb-2">対象銘柄</p>
            <p className="font-display text-xl font-semibold text-ink">山崎18年</p>
            <p className="text-xs text-warm-gray mt-1">ジャパニーズウイスキー / 山崎蒸溜所 / 18年熟成 / 希少度 ハイ / 市場相場 93,011円</p>
            <p className="text-xs text-warm-gray mt-2">→ <Link href="/articles/yamazaki-18-kaitori/" className="text-amber-dark underline">山崎18年の買取相場ガイド</Link></p>
          </div>

          {/* Table of Contents */}
          <div className="bg-cream/40 border border-amber/30 rounded-xl p-5 mb-8 not-prose">
            <p className="font-bold text-base mb-3 text-ink">📑 目次</p>
            <ol className="space-y-1.5 text-sm text-amber-dark">
              <li><a href="#section-0" className="hover:underline">1. 山崎18年の市場ポジションとデータ分析</a></li>
              <li><a href="#section-1" className="hover:underline">2. 希少性のランク評価</a></li>
              <li><a href="#section-2" className="hover:underline">3. 価格推移の歴史</a></li>
              <li><a href="#section-3" className="hover:underline">4. 投資資産としての位置付け</a></li>
              <li><a href="#section-4" className="hover:underline">5. 長期保有のメリット</a></li>
              <li><a href="#section-5" className="hover:underline">6. 長期保有のデメリット</a></li>
              <li><a href="#section-6" className="hover:underline">7. 売却を判断する5つの基準</a></li>
              <li><a href="#section-7" className="hover:underline">8. 税制の確認</a></li>
            </ol>
          </div>

          <p>山崎18年は希少度高希少クラスのボトルです。直近の実勢中央値は約93,011円で、投資対象として保有を続けるか、売却するかの判断について、データと市場動向をもとに解説します。</p>

          <div className="bg-cream/40 border-l-4 border-amber rounded-r-xl p-4 my-6 not-prose">
            <p className="text-xs text-amber-dark font-bold tracking-wider mb-1">この銘柄の市場データ</p>
            <p className="text-sm text-ink leading-relaxed">直近180日のYahoo!オークションでは山崎18年の落札が約258件確認でき、落札額の中央値は93,011円でした。取引が活発で、換金しやすい銘柄で、本記事の査定目安はこの実勢中央値を基準に算出しています。</p>
          </div>


          <div className="relative w-full h-[200px] md:h-[260px] rounded-xl overflow-hidden my-6 not-prose">
            <Image src="/images/collector-vault.png" alt="コレクター向けの保管庫" fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-peat/30 to-transparent" />
          </div>

          <h2 id="section-0">1. 山崎18年の市場ポジションとデータ分析</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p><strong>山崎18年</strong>はジャパニーズウイスキー（山崎蒸溜所）の18年熟成、度数43%、希少度は希少に分類される銘柄です。</p><p>直近180日の実勢中央値は<strong>93,011円</strong>（流通サンプル258件、当サイトの集計）。価格帯としては<strong>高額帯</strong>にあたり、業者間の査定差が金額として大きく表れるため、相見積もりの効果が高い価格帯です。</p><p>流通量は<strong>潤沢</strong>の水準です。流通量が多く相場が安定しているため、付属品・状態の差が査定額に直接影響します。</p><p>ジャパニーズウイスキーは世界的な評価の高まりにより需要が強く、特に終売・長期熟成の銘柄は中長期で価格が上昇しやすい傾向があります。一方で、短期的には為替やオークションの結果により変動するため、売却の時期の判断が重要です。</p><p>※ 数値は当サイトがYahoo!オークションの過去180日落札データ（IQRで外れ値除去）から集計した参考値で、買取額を保証するものではありません。</p>` }} />

          <h2 id="section-1">2. 希少性のランク評価</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p>山崎18年は希少度カテゴリで「<strong>高希少</strong>」に分類されます。希少度は、以下の4つの要素で決まります。</p><ol><li>生産終了・休売の有無</li><li>市場流通量</li><li>コレクター需要</li><li>国際的評価

一般に、希少度が高いほど二次流通市場で価格が上昇しやすい傾向があります。</li></ol>` }} />

          <h2 id="section-2">3. 価格推移の歴史</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p>山崎18年は過去5〜10年にわたって、二次流通市場で価格が上昇基調にあります。特に2018年以降の世界的ジャパニーズウイスキーブーム以降は、長期熟成・終売銘柄を中心に<strong>3〜10倍</strong>の値上がりを記録した銘柄も少なくありません。</p><p>2020年: コロナ禍で一時的に需要減少も、すぐに回復<br/>2021〜2022年: アジア富裕層の参入加速、価格急騰<br/>2023〜2024年: 上昇ペースは緩和、安定推移<br/>2025〜2026年: 円安効果と海外需要継続で高値維持</p><p>将来の価格は保証されるものではありません。</p>` }} />

          <h2 id="section-3">4. 投資資産としての位置付け</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p>ウイスキーは<strong>「液体資産（Liquid Asset）」</strong>と呼ばれることがあります。</p><p><strong>Knight Frank Luxury Investment Index</strong>（高級資産投資指数）でも、ウイスキーは過去10年で値上がり率の高い投資対象の一つとされ、クラシックカー・ワイン・アートと並ぶ実物資産として扱われています。</p><p>保管環境が整っていれば、<strong>換金しやすい実物資産</strong>として扱われる場合があります。</p>` }} />

          <h2 id="section-4">5. 長期保有のメリット</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p><strong>メリット</strong>:</p><ol><li>希少性の高まりによる価格上昇の可能性</li><li>税制優遇（5年超の長期譲渡所得は1/2軽減）</li><li>趣味と投資の両立</li><li>インフレヘッジ機能</li><li>物理資産としての安心感</li><li>相続・贈与対象としての価値</li><li>国際市場での換金性</li></ol>` }} />

          <h2 id="section-5">6. 長期保有のデメリット</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p><strong>デメリット</strong>:</p><ol><li>保管コスト（湿度・温度管理）</li><li>盗難・破損リスク</li><li>市場の流動性低下リスク</li><li>トレンド変化リスク（次世代のウイスキー嗜好が変わる可能性）</li><li>保険加入コスト</li><li>維持の手間</li><li>機会費用（他の投資先と比較した収益率）

これらのデメリットを踏まえ、購入価格を下回る可能性も考慮してください。</li></ol>` }} />

          <h2 id="section-6">7. 売却を判断する5つの基準</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p><strong>売却の時期を判断するためのチェックリスト</strong></p><ol><li>納得できる価格に達した</li><li>次の投資先・現金化のニーズがある</li><li>当該銘柄の需給バランスが転換点を迎えた</li><li>保管コストが値上がり期待を上回ると判断</li><li>ライフイベント（相続・住宅購入・教育費等）への対応

1つの条件だけでなく、複数の条件が重なった時点での売却をおすすめします。</li></ol>` }} />

          <h2 id="section-7">8. 税制の確認</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p>ウイスキーの売却益は<strong>譲渡所得</strong>として課税対象になります。主なポイントは以下のとおりです。</p><ol><li><strong>年間50万円の特別控除</strong> — この範囲内であれば課税されません</li><li><strong>5年超保有で長期譲渡所得</strong> — 特別控除後の課税対象額が1/2に軽減</li><li><strong>生活用動産の非課税</strong> — 1点30万円以下は非課税

例えば取得費が売却額の30%程度のボトルなら譲渡所得は売却額の約70%。さらに年間50万円の特別控除を差し引き、5年超保有なら長期譲渡で課税対象額が1/2に軽減されるため、単発売却なら課税が発生しないケースも多くあります。

長期間保有している方は、購入時期・取得価格の記録を残しておくことをおすすめします。</li></ol>` }} />

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-6 my-8 not-prose">
            <h3 className="font-bold text-base mb-3 text-center">山崎18年の無料一括査定のご案内</h3>
            <p className="text-sm text-warm-gray text-center mb-4">複数の業者の査定額を比較できます。査定料・キャンセル料は無料です。</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="amber-cta block text-center text-sm py-3 rounded-lg">ヒカカク！で一括査定</a>
              <a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.1195.3067&dna=48268" target="_blank" rel="nofollow noopener sponsored" className="block bg-peat text-cream text-center text-sm font-bold py-3 rounded-lg hover:bg-peat-light transition-colors">バイセルで売却</a><img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.1195.3067&dna=48268" width={1} height={1} alt="" style={{ border: "none" }} />
              <a href="https://www.licasta.com/" target="_blank" rel="noopener noreferrer nofollow" className="block bg-cream border border-amber text-amber-dark text-center text-sm font-bold py-3 rounded-lg hover:bg-gold-bg transition-colors">リカスタで宅配買取</a>
            </div>
          </div>

          <h2>山崎18年に関するよくある質問</h2>

          <div className="space-y-3 not-prose">
            {[{ q: '山崎18年を売る前に何を準備すればよいですか？', a: '(1)外箱・冊子・カートン等の付属品を揃える、(2)ボトルの状態を確認する、(3)複数の業者で見積もりを取る、(4)本人確認書類を準備する、(5)振込を希望する場合は銀行口座を準備する、の5点が基本です。' }, { q: '複数の業者の比較は必要ですか？', a: 'はい、おすすめします。同じ山崎18年でも、業者によって**数万〜数十万円**の査定差が生じる場合があります。一括査定と専門店の個別査定を組み合わせる方法が有効です。' }, { q: '買取後のキャンセルはできますか？', a: '業者により異なります。査定後の売却前なら無料キャンセルが基本ですが、契約・受領後はキャンセル不可の場合があります。出張買取の場合、特定商取引法によりクーリングオフ（8日間）が適用されます。' }, { q: '山崎18年の売却益に税金はかかりますか？', a: 'はい、譲渡所得として課税対象になります。ただし年間50万円の特別控除があり、給与所得者で他の所得と合算して20万円以下であれば、確定申告は不要です。5年超保有の場合は長期譲渡所得として課税対象額が1/2に軽減されます。' }, { q: '山崎18年を売る時期はいつがよいですか？', a: '需要が高まる**年末年始・お中元・お歳暮の時期**は高値の傾向があります。' }].map((faq) => (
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

          <h2>関連記事</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
            <Link href="/articles/yamazaki-18-takaku-uru/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">高価売却のポイント</span><p className="text-sm font-bold mt-1">山崎18年の高価売却のポイント</p></Link>
            <Link href="/articles/yamazaki-18-nisemono-mikata/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">偽物の見分け方</span><p className="text-sm font-bold mt-1">山崎18年の偽物の見分け方</p></Link>
            <Link href="/articles/yamazaki-18-ranking/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">買取業者ランキング</span><p className="text-sm font-bold mt-1">山崎18年の買取業者ランキング</p></Link>
            <Link href="/articles/yamazaki-18-rekishi/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">歴史と特徴</span><p className="text-sm font-bold mt-1">山崎18年の歴史と特徴</p></Link>
            <Link href="/articles/yamazaki-18-auction-suii/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">オークション推移</span><p className="text-sm font-bold mt-1">山崎18年のオークション推移</p></Link>
            <Link href="/articles/yamazaki-18-kaifu-zumi/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">開封済みボトルの買取</span><p className="text-sm font-bold mt-1">山崎18年の開封済みボトルの買取</p></Link>
            <Link href="/articles/yamazaki-18-hako-nashi/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">箱なしボトルの買取</span><p className="text-sm font-bold mt-1">山崎18年の箱なしボトルの買取</p></Link>
            <Link href="/articles/yamazaki-18-label-yogore/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">ラベル汚れがある場合の査定</span><p className="text-sm font-bold mt-1">山崎18年のラベル汚れがある場合の査定</p></Link>
            <Link href="/articles/yamazaki-18-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">銘柄ガイド</span><p className="text-sm font-bold mt-1">山崎18年の買取相場ガイド</p></Link>
            <Link href="/articles/yamazaki-nisemono-mikata/" className="block bg-white border border-burgundy/30 rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-burgundy font-bold">真贋の確認</span><p className="text-sm font-bold mt-1">山崎（全種）の偽物の見分け方</p></Link>
          </div>

          <p className="text-xs text-warm-gray mt-8">※本記事の市場相場は Yahoo Auctions 過去180日落札データの中央値（取得日 2026-12-28）です。業者の買取査定額は各社の在庫状況・キャンペーンにより変動するため、最新の査定額は各業者のページでご確認ください。PRリンクを含みます。</p>
        </article>
      </div>
    </>
  );
}
