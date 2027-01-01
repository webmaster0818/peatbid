import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import MarketPriceCard from "@/components/MarketPriceCard";
import priceData from "@/data/price-history/yamazaki-nv.json";

export const metadata: Metadata = {
  title: '山崎ノンエイジは箱なしでも買取できる?【2026年12月最新】査定額への影響と対策',
  description: '山崎ノンエイジの箱なしの買取価格は、掲示4店（ストックラボ・LINXAS・キングラムリカー・リカスタ）で 8,500〜9,800円、箱ありとの差は0〜100円です（2027年1月1日確認）。最近の一括査定の記録と、外箱を無くした場合の手順も掲載。',
};

function FaqSchema() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{ "@type": "Question", "name": '山崎ノンエイジを売る前に何を準備すればよいですか？', "acceptedAnswer": { "@type": "Answer", "text": '(1)外箱・冊子・カートン等の付属品を揃える、(2)ボトルの状態を確認する、(3)複数の業者で見積もりを取る、(4)本人確認書類を準備する、(5)振込を希望する場合は銀行口座を準備する、の5点が基本です。' } }, { "@type": "Question", "name": '複数の業者の比較は必要ですか？', "acceptedAnswer": { "@type": "Answer", "text": 'はい、おすすめします。同じ山崎ノンエイジでも、業者によって**数万〜数十万円**の査定差が生じる場合があります。一括査定と専門店の個別査定を組み合わせる方法が有効です。' } }, { "@type": "Question", "name": '買取後のキャンセルはできますか？', "acceptedAnswer": { "@type": "Answer", "text": '業者により異なります。査定後の売却前なら無料キャンセルが基本ですが、契約・受領後はキャンセル不可の場合があります。出張買取の場合、特定商取引法によりクーリングオフ（8日間）が適用されます。' } }, { "@type": "Question", "name": '山崎ノンエイジの売却益に税金はかかりますか？', "acceptedAnswer": { "@type": "Answer", "text": 'はい、譲渡所得として課税対象になります。ただし年間50万円の特別控除があり、給与所得者で他の所得と合算して20万円以下であれば、確定申告は不要です。5年超保有の場合は長期譲渡所得として課税対象額が1/2に軽減されます。' } }, { "@type": "Question", "name": '山崎ノンエイジを売る時期はいつがよいですか？', "acceptedAnswer": { "@type": "Answer", "text": '需要が高まる**年末年始・お中元・お歳暮の時期**は高値の傾向があります。' } }] }) }} />;
}

export default function YamazakiNvHakoNashiPage() {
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
            <li><Link href="/articles/yamazaki-nv-kaitori/" className="hover:text-amber-dark transition-colors">山崎ノンエイジ</Link></li>
            <li className="breadcrumb-sep" />
            <li><span className="text-foreground">箱なしボトルの買取</span></li>
          </ol>
        </nav>

        <div className="article-hero mb-8">
          <Image src="/images/heroes/yamazaki-nv.png" alt='山崎ノンエイジが箱なしでも買取できる？' width={1200} height={440} className="w-full h-[220px] object-cover rounded-xl" priority />
          <div className="article-hero-overlay rounded-xl" />
        </div>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">山崎ノンエイジが箱なしでも買取できる？</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: 2027-01-01 / 編集: <Link href="/editorial/" className="text-amber-dark underline hover:text-burgundy">PeatBid編集部</Link>（<Link href="/methodology/" className="text-amber-dark underline hover:text-burgundy">編集ポリシー</Link>）</p>

          <div className="bg-gold-bg border-2 border-amber rounded-xl p-4 mb-6 not-prose">
            <p className="text-sm font-bold text-ink mb-2">山崎ノンエイジの箱なしの買取価格（先に結論・2027年1月1日確認）</p>
            <div className="text-sm text-ink leading-relaxed"><p className="mb-2"><strong>箱なしの価格を掲示している4店は 8,500〜9,800円 です。3店は箱ありと同じ金額、リカスタだけ 100円 の差です。</strong>掲示は700ml・未開封を前提にした参考額で、実際の買取額は査定で決まります。</p><div className="overflow-x-auto"><table className="w-full text-sm mb-2"><thead><tr className="border-b-2 border-amber/40 text-left text-warm-gray text-xs"><th className="py-2 pr-3">店舗</th><th className="py-2 pr-3 text-right">箱なし</th><th className="py-2 pr-3 text-right">箱あり</th><th className="py-2">条件・店舗側の更新日</th></tr></thead><tbody><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal"><a href="https://www.stock-lab.com/osake-kaitori/whiskey/yamazaki/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline">ストックラボ</a></th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">8,800〜9,800円</td><td className="py-2 pr-3 text-right whitespace-nowrap">8,800〜9,800円</td><td className="py-2 text-xs text-warm-gray">最終更新 2026-12-31</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal"><a href="https://linxas.shop/whiskey/yamazaki/yamazakinv/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline">LINXAS（リンクサス）</a></th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">8,800円</td><td className="py-2 pr-3 text-right whitespace-nowrap">8,800円</td><td className="py-2 text-xs text-warm-gray">価格更新日 2026-12-24</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal"><a href="https://kingram-liquor.jp/lineup/435/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline">キングラムリカー</a></th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">8,500円</td><td className="py-2 pr-3 text-right whitespace-nowrap">8,500円</td><td className="py-2 text-xs text-warm-gray">箱の有無問わず・背面ラベルのQRコード印字が無いものは -1,000円／更新日 2026-12-29（11月20日の更新時は 9,300円）</td></tr><tr className="border-b border-warm-border/60"><th scope="row" className="py-2 pr-3 text-left font-normal"><a href="https://www.licasta.com/item/whisky/yamazaki-nv/" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline">リカスタ</a></th><td className="py-2 pr-3 text-right font-bold whitespace-nowrap">8,500円</td><td className="py-2 pr-3 text-right whitespace-nowrap">8,600円</td><td className="py-2 text-xs text-warm-gray">現行品（100周年ラベルは箱なし 8,600円・箱付き 8,800円）／日付表記なし</td></tr></tbody></table></div><p className="mb-2">大黒屋（8,500円・12/29 更新）とファイブニーズ（9,400円・11/30 更新）は箱の有無を分けて掲示していません。11月の確認時（4店 9,000〜10,000円）より、ストックラボ・LINXAS・キングラムリカー・リカスタ・大黒屋は下がっています。<strong>最近の一括査定の公開記録</strong>では、「山崎ノンエイジ」（美品・東京都）に 2026-11-02〜03 の4社が 10,000円／9,600円／9,500円／9,000円、「サントリー山崎ノンエイジ」（新品・箱付き・愛知県）に 2026-10-25 に 10,500円 を付けています（<a href="https://uridoki.net/pix/items/97f57510-bedb-4f11-825c-55ecefce5836" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline">ウリドキ 11/02</a>・<a href="https://uridoki.net/pix/items/5149dbc7-ccf5-4f74-b645-21393a4d2324" target="_blank" rel="noopener noreferrer nofollow" className="text-amber-dark underline">10/25</a>。2026-11-22 確認。査定額は見積もりで買取の成立額ではありません。箱なしと明記した公開記録は見つかりませんでした）。全店の比較と月別の推移は <Link href="/articles/yamazaki-nv-kaitori/" className="text-amber-dark underline font-bold">山崎ノンエイジの買取相場 →</Link></p><p className="text-xs text-warm-gray mt-2 mb-4" data-pr="uridoki"><span className="inline-block border border-warm-border rounded px-1 mr-1">PR</span>複数の買取店の査定額を比べたい方は、一括査定サービスの<img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.5221.12400&dna=145873" width={1} height={1} alt="" style={{ border: "none" }} /><a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.5221.12400&dna=145873" rel="nofollow noopener sponsored" target="_blank" className="text-amber-dark underline">ウリドキ</a>から依頼できます（査定額は店・ボトルの状態により異なります）。</p><p className="text-xs text-warm-gray -mt-2 mb-4">ウリドキの仕組み・注意点と、当サイトが記事で引いた査定記録の一覧は <Link href="/articles/uridoki-sake-kaitori-kuchikomi/" className="text-amber-dark underline">ウリドキのお酒買取の口コミ・評判</Link> にまとめています。</p><p>このページの以降は、<strong>外箱を無くした・最初から箱が無い場合の手順</strong>です。下の「箱なしによる査定額の影響」は、ヤフオク落札中央値に業界一般の割合を掛けた目安で、店舗の掲示価格ではありません（上の4店の掲示は箱ありと同額か、100円の差です）。</p></div>
          </div>

          <MarketPriceCard data={priceData as Parameters<typeof MarketPriceCard>[0]["data"]} />

          {/* Brand mini profile */}
          <div className="bg-cream/30 border border-warm-border rounded-xl p-4 mb-6 not-prose">
            <p className="text-xs text-amber-dark font-bold tracking-wider mb-2">対象銘柄</p>
            <p className="font-display text-xl font-semibold text-ink">山崎ノンエイジ</p>
            <p className="text-xs text-warm-gray mt-1">ジャパニーズウイスキー / 山崎蒸溜所 / ノンエイジ / 希少度 コモン / 市場相場 10,175円</p>
            <p className="text-xs text-warm-gray mt-2">→ <Link href="/articles/yamazaki-nv-kaitori/" className="text-amber-dark underline">山崎ノンエイジの買取相場ガイド</Link></p>
          </div>

          {/* Table of Contents */}
          <div className="bg-cream/40 border border-amber/30 rounded-xl p-5 mb-8 not-prose">
            <p className="font-bold text-base mb-3 text-ink">📑 目次</p>
            <ol className="space-y-1.5 text-sm text-amber-dark">
              <li><a href="#section-0" className="hover:underline">1. 山崎ノンエイジの市場ポジションとデータ分析</a></li>
              <li><a href="#section-1" className="hover:underline">2. 箱なしによる査定額の影響</a></li>
              <li><a href="#section-2" className="hover:underline">3. 外箱が査定に影響する理由</a></li>
              <li><a href="#section-3" className="hover:underline">4. 箱を失った場合の対応策</a></li>
              <li><a href="#section-4" className="hover:underline">5. 箱なしでも高く売る7つのコツ</a></li>
              <li><a href="#section-5" className="hover:underline">6. 箱なしボトルの査定に対応している買取業者</a></li>
              <li><a href="#section-6" className="hover:underline">7. 代用品の箱を使うことについて</a></li>
              <li><a href="#section-7" className="hover:underline">8. 箱を新規購入できるか</a></li>
            </ol>
          </div>

          <p>外箱を処分した場合や、箱なしで購入した場合でも、山崎ノンエイジは買取の対象となります。ただし、付属品の有無により査定額は大きく変動します。本記事では、箱なしの場合の査定額への影響と売却方法を解説します。</p>

          <div className="bg-cream/40 border-l-4 border-amber rounded-r-xl p-4 my-6 not-prose">
            <p className="text-xs text-amber-dark font-bold tracking-wider mb-1">この銘柄の市場データ</p>
            <p className="text-sm text-ink leading-relaxed">直近180日のYahoo!オークションでは山崎ノンエイジの落札が約260件確認でき、落札額の中央値は10,175円でした。取引が活発で、換金しやすい銘柄で、本記事の査定目安はこの実勢中央値を基準に算出しています。</p>
          </div>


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
              <p className="text-[10px] text-warm-gray mt-1">ラベル<br/>汚れ</p>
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

          <h2 id="section-0">1. 山崎ノンエイジの市場ポジションとデータ分析</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p><strong>山崎ノンエイジ</strong>はジャパニーズウイスキー（山崎蒸溜所）のノンエイジ（NV）、度数43%、希少度は標準的な流通量に分類される銘柄です。</p><p>直近180日の実勢中央値は<strong>10,175円</strong>（流通サンプル260件、当サイトの集計）。価格帯としては<strong>実用帯</strong>にあたり、取引が多く、状態が良ければ売却しやすい価格帯です。</p><p>流通量は<strong>潤沢</strong>の水準です。流通量が多く相場が安定しているため、付属品・状態の差が査定額に直接影響します。</p><p>ジャパニーズウイスキーは世界的な評価の高まりにより需要が強く、特に終売・長期熟成の銘柄は中長期で価格が上昇しやすい傾向があります。一方で、短期的には為替やオークションの結果により変動するため、売却の時期の判断が重要です。</p><p>※ 数値は当サイトがYahoo!オークションの過去180日落札データ（IQRで外れ値除去）から集計した参考値で、買取額を保証するものではありません。</p>` }} />

          <h2 id="section-1">2. 箱なしによる査定額の影響</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p>山崎ノンエイジの場合、実勢中央値<strong>10,175円</strong>を基準（付属品フル揃い=100%）として、付属品の有無で査定額は次のように変動します。</p><ol><li><strong>箱・冊子・カートン揃い</strong>: 10,175円（100%）</li><li><strong>箱あり・冊子なし</strong>: 約8,650〜9,670円（85〜95%）</li><li><strong>箱なし・冊子あり</strong>: 約8,650〜9,360円（85〜92%）</li><li><strong>箱なし・ラベル良好</strong>: 約8,140〜9,160円（80〜90%）</li><li><strong>箱・冊子なし</strong>: 約7,630〜8,650円（75〜85%）

付属品の有無だけで、最大で<strong>約2,540円（相場の約25%）の差</strong>が生じる場合があります。</li></ol>` }} />

          <h2 id="section-2">3. 外箱が査定に影響する理由</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p>外箱は包装であると同時に、<strong>コレクター品として揃っていること</strong>を示す要素です。</p><ol><li><strong>二次流通市場での評価</strong> — 海外のコレクターは特に付属品が揃っていることを重視します</li><li><strong>真贋判定の手がかり</strong> — 箱と本体が一致していることが確認材料になります</li><li><strong>保管時の保護</strong> — 直射日光・摩擦・埃からボトルを守ります</li><li><strong>付属品の収納</strong> — 冊子・カートンをまとめて保管できます</li><li><strong>贈答品としての価値</strong> — 箱なしは贈答品としての再販が難しくなります

これらの理由から、外箱を保管していたかどうかで、ボトル本体の状態以上に査定額が変わる場合があります。</li></ol>` }} />

          <h2 id="section-3">4. 箱を失った場合の対応策</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p><strong>外箱がない場合の4つの対応</strong></p><ol><li><strong>クローゼット・倉庫・収納を確認する</strong> — 保管場所から見つかる場合があります</li><li><strong>メーカーに問い合わせる</strong> — まれに空箱の販売・配布がある銘柄もあります</li><li><strong>オークション・フリマで空箱を購入する</strong> — コレクターが空箱を出品している場合があります</li><li><strong>箱なしで売却する</strong> — 状態が良ければ、十分な査定額となる場合があります

売却の前に、保管場所をご確認ください。</li></ol>` }} />

          <h2 id="section-4">5. 箱なしでも高く売る7つのコツ</h2>
          <div dangerouslySetInnerHTML={{ __html: `<ol><li><strong>ボトル本体・ラベル・キャップを良好な状態で保管する</strong></li><li><strong>冊子・ホログラム・購入レシート等の付属品があれば添付する</strong></li><li><strong>複数の業者で見積もりを取る</strong> — 箱なしの評価額は業者により異なります</li><li><strong>写真を撮影する</strong> — 査定前にボトルの状態を記録します</li><li><strong>保管環境を整える</strong> — ラベル・キャップの状態を保ちます</li><li><strong>状態を正確に申告する</strong> — 事実と異なる申告はトラブルの原因になります</li><li><strong>早めに売却する</strong> — 時間の経過とともにラベルが劣化するリスクが高まります</li></ol>` }} />

          <h2 id="section-5">6. 箱なしボトルの査定に対応している買取業者</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p>当サイトで掲載している3社は、いずれも箱なしのボトルの査定に対応しています。</p><ol><li><strong>ヒカカク！</strong> — 一括査定で、箱なしに対応する業者を比較できます</li><li><strong>バイセル</strong> — 大手の業者で、箱なしでも査定を受けられます</li><li><strong>リカスタ</strong> — 宅配買取で、箱なしにも対応しています

査定額は業者により異なるため、3社以上で見積もりを取ることをおすすめします。</li></ol>` }} />

          <h2 id="section-6">7. 代用品の箱を使うことについて</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p><strong>代用品の外箱（汎用の箱や別銘柄の箱）は使用しないでください</strong>。

理由は以下のとおりです。</p><ol><li>査定時に正規の付属品ではないと判定されます</li><li>業者からの信頼を損ないます</li><li>査定額がかえって下がる可能性があります</li><li>場合によっては詐欺と見なされます

正規の外箱が見つからない場合は、箱なしであることを申告したうえで売却してください。</li></ol>` }} />

          <h2 id="section-7">8. 箱を新規購入できるか</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p>一部のコレクター・買取業者は、空き箱を単体で販売することがあります。<strong>主な入手経路</strong></p><ol><li><strong>メルカリ・ヤフオク</strong> — 「山崎ノンエイジ 箱」で検索します</li><li><strong>海外オークション</strong> — Whisky Auctioneerなどにまれに出品されます</li><li><strong>コレクターのSNS</strong> — X（旧Twitter）・Instagramで交換相手を探します</li><li><strong>ウイスキー専門店</strong> — 店舗に在庫がある場合があります

空き箱の価格は数千円〜数万円程度です。査定額の上昇幅と比較して、購入するかどうかをご判断ください。</li></ol>` }} />

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-6 my-8 not-prose">
            <h3 className="font-bold text-base mb-3 text-center">山崎ノンエイジの無料一括査定のご案内</h3>
            <p className="text-sm text-warm-gray text-center mb-4">複数の業者の査定額を比較できます。査定料・キャンセル料は無料です。</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="amber-cta block text-center text-sm py-3 rounded-lg">ヒカカク！で一括査定</a>
              <a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.1195.3067&dna=48268" target="_blank" rel="nofollow noopener sponsored" className="block bg-peat text-cream text-center text-sm font-bold py-3 rounded-lg hover:bg-peat-light transition-colors">バイセルで売却</a><img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.1195.3067&dna=48268" width={1} height={1} alt="" style={{ border: "none" }} />
              <a href="https://www.licasta.com/" target="_blank" rel="noopener noreferrer nofollow" className="block bg-cream border border-amber text-amber-dark text-center text-sm font-bold py-3 rounded-lg hover:bg-gold-bg transition-colors">リカスタで宅配買取</a>
            </div>
          </div>

          <h2>山崎ノンエイジに関するよくある質問</h2>

          <div className="space-y-3 not-prose">
            {[{ q: '山崎ノンエイジを売る前に何を準備すればよいですか？', a: '(1)外箱・冊子・カートン等の付属品を揃える、(2)ボトルの状態を確認する、(3)複数の業者で見積もりを取る、(4)本人確認書類を準備する、(5)振込を希望する場合は銀行口座を準備する、の5点が基本です。' }, { q: '複数の業者の比較は必要ですか？', a: 'はい、おすすめします。同じ山崎ノンエイジでも、業者によって**数万〜数十万円**の査定差が生じる場合があります。一括査定と専門店の個別査定を組み合わせる方法が有効です。' }, { q: '買取後のキャンセルはできますか？', a: '業者により異なります。査定後の売却前なら無料キャンセルが基本ですが、契約・受領後はキャンセル不可の場合があります。出張買取の場合、特定商取引法によりクーリングオフ（8日間）が適用されます。' }, { q: '山崎ノンエイジの売却益に税金はかかりますか？', a: 'はい、譲渡所得として課税対象になります。ただし年間50万円の特別控除があり、給与所得者で他の所得と合算して20万円以下であれば、確定申告は不要です。5年超保有の場合は長期譲渡所得として課税対象額が1/2に軽減されます。' }, { q: '山崎ノンエイジを売る時期はいつがよいですか？', a: '需要が高まる**年末年始・お中元・お歳暮の時期**は高値の傾向があります。' }].map((faq) => (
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
            <Link href="/articles/yamazaki-nv-takaku-uru/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">高価売却のポイント</span><p className="text-sm font-bold mt-1">山崎ノンエイジの高価売却のポイント</p></Link>
            <Link href="/articles/yamazaki-nv-nisemono-mikata/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">売る前チェック（真贋と相場）</span><p className="text-sm font-bold mt-1">山崎ノンエイジの売る前チェック（真贋と相場）</p></Link>
            <Link href="/articles/yamazaki-nv-ranking/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">買取業者ランキング</span><p className="text-sm font-bold mt-1">山崎ノンエイジの買取業者ランキング</p></Link>
            <Link href="/articles/yamazaki-nv-rekishi/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">歴史と特徴</span><p className="text-sm font-bold mt-1">山崎ノンエイジの歴史と特徴</p></Link>
            <Link href="/articles/yamazaki-nv-kihaku/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">希少性・投資価値</span><p className="text-sm font-bold mt-1">山崎ノンエイジの希少性・投資価値</p></Link>
            <Link href="/articles/yamazaki-nv-auction-suii/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">オークション推移</span><p className="text-sm font-bold mt-1">山崎ノンエイジのオークション推移</p></Link>
            <Link href="/articles/yamazaki-nv-kaifu-zumi/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">開封済みボトルの買取</span><p className="text-sm font-bold mt-1">山崎ノンエイジの開封済みボトルの買取</p></Link>
            <Link href="/articles/yamazaki-nv-label-yogore/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">ラベル汚れがある場合の査定</span><p className="text-sm font-bold mt-1">山崎ノンエイジのラベル汚れがある場合の査定</p></Link>
            <Link href="/articles/yamazaki-nv-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">銘柄ガイド</span><p className="text-sm font-bold mt-1">山崎ノンエイジの買取相場ガイド</p></Link>
            <Link href="/articles/yamazaki-nisemono-mikata/" className="block bg-white border border-burgundy/30 rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-burgundy font-bold">真贋の確認</span><p className="text-sm font-bold mt-1">山崎（全種）の偽物の見分け方</p></Link>
          </div>

          <p className="text-xs text-warm-gray mt-8">※本記事の市場相場は Yahoo Auctions 過去180日落札データの中央値（取得日 2026-12-28）です。業者の買取査定額は各社の在庫状況・キャンペーンにより変動するため、最新の査定額は各業者のページでご確認ください。PRリンクを含みます。</p>
        </article>
      </div>
    </>
  );
}
