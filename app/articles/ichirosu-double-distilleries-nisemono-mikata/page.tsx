import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import MarketPriceCard from "@/components/MarketPriceCard";
import priceData from "@/data/price-history/ichirosu-double-distilleries.json";

export const metadata: Metadata = {
  title: 'イチローズモルト ダブルディスティラリーズを売る前に｜本物チェックと今の買取相場【2026年12月】',
  description: 'イチローズモルト ダブルディスティラリーズを売る前の3分チェック（ラベル・封緘・液面）、偽物・贋作を見分ける5つのポイント、現在の買取相場（ヤフオク実落札の中央値・毎週更新）を解説しています。',
};

function FaqSchema() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{ "@type": "Question", "name": '本物のイチローズモルト ダブルディスティラリーズは今いくらで売れますか？', "acceptedAnswer": { "@type": "Answer", "text": '直近のヤフオク実落札（過去180日・IQR外れ値除去）の中央値は7,150円です（サンプル数 n=258件・毎週月曜に更新）。買取査定額は各業者の在庫状況・状態評価により変動するため、買取相場ページで詳細を確認のうえ、複数の業者の相見積もりで実際の金額をご確認ください。' } }, { "@type": "Question", "name": 'イチローズモルト ダブルディスティラリーズを売る前に真贋チェックは必要ですか？', "acceptedAnswer": { "@type": "Answer", "text": 'はい、おすすめします。偽物の場合は買取を断られ、偽物と知りながら売却すると詐欺に問われる可能性もあります。本記事の「売る前の3分チェック」（ラベル・封緘・液面）を確認し、不審な点がある場合は、売却前にお酒の買取専門店の無料鑑定やメーカーの公式窓口で確認してから査定に出してください。' } }, { "@type": "Question", "name": 'イチローズモルト ダブルディスティラリーズを売る前に何を準備すればよいですか？', "acceptedAnswer": { "@type": "Answer", "text": '(1)外箱・冊子・カートン等の付属品を揃える、(2)ボトルの状態を確認する、(3)複数の業者で見積もりを取る、(4)本人確認書類を準備する、(5)振込を希望する場合は銀行口座を準備する、の5点が基本です。' } }, { "@type": "Question", "name": '複数の業者の比較は必要ですか？', "acceptedAnswer": { "@type": "Answer", "text": 'はい、おすすめします。同じイチローズモルト ダブルディスティラリーズでも、業者によって**数万〜数十万円**の査定差が生じる場合があります。一括査定と専門店の個別査定を組み合わせる方法が有効です。' } }, { "@type": "Question", "name": '買取後のキャンセルはできますか？', "acceptedAnswer": { "@type": "Answer", "text": '業者により異なります。査定後の売却前なら無料キャンセルが基本ですが、契約・受領後はキャンセル不可の場合があります。出張買取の場合、特定商取引法によりクーリングオフ（8日間）が適用されます。' } }, { "@type": "Question", "name": 'イチローズモルト ダブルディスティラリーズの売却益に税金はかかりますか？', "acceptedAnswer": { "@type": "Answer", "text": 'はい、譲渡所得として課税対象になります。ただし年間50万円の特別控除があり、給与所得者で他の所得と合算して20万円以下であれば、確定申告は不要です。5年超保有の場合は長期譲渡所得として課税対象額が1/2に軽減されます。' } }, { "@type": "Question", "name": 'イチローズモルト ダブルディスティラリーズを売る時期はいつがよいですか？', "acceptedAnswer": { "@type": "Answer", "text": '需要が高まる**年末年始・お中元・お歳暮の時期**は高値の傾向があります。' } }] }) }} />;
}

export default function IchirosuDoubleDistilleriesNisemonoMikataPage() {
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
            <li><Link href="/articles/ichirosu-double-distilleries-kaitori/" className="hover:text-amber-dark transition-colors">イチローズモルト ダブルディスティラリーズ</Link></li>
            <li className="breadcrumb-sep" />
            <li><span className="text-foreground">売る前チェック</span></li>
          </ol>
        </nav>

        <div className="article-hero mb-8">
          <Image src="/images/heroes/ichirosu-double-distilleries.png" alt='イチローズモルト ダブルディスティラリーズを売る前に — 本物チェックと今の買取相場' width={1200} height={440} className="w-full h-[220px] object-cover rounded-xl" priority />
          <div className="article-hero-overlay rounded-xl" />
        </div>

        <article className="prose">
          <h1 className="font-display text-3xl md:text-4xl font-semibold mb-2 !border-none !pb-0 !mt-0">イチローズモルト ダブルディスティラリーズを売る前に — 本物チェックと今の買取相場</h1>
          <p className="text-warm-gray text-sm mb-6">最終更新: 2026-12-07 / 編集: <Link href="/editorial/" className="text-amber-dark underline hover:text-burgundy">PeatBid編集部</Link>（<Link href="/methodology/" className="text-amber-dark underline hover:text-burgundy">編集ポリシー</Link>）</p>

          <MarketPriceCard data={priceData as Parameters<typeof MarketPriceCard>[0]["data"]} />

          {/* Brand mini profile */}
          <div className="bg-cream/30 border border-warm-border rounded-xl p-4 mb-6 not-prose">
            <p className="text-xs text-amber-dark font-bold tracking-wider mb-2">対象銘柄</p>
            <p className="font-display text-xl font-semibold text-ink">イチローズモルト ダブルディスティラリーズ</p>
            <p className="text-xs text-warm-gray mt-1">ジャパニーズウイスキー / ベンチャーウイスキー / ノンエイジ / 希少度 ハイ / 市場相場 7,150円</p>
            <p className="text-xs text-warm-gray mt-2">→ <Link href="/articles/ichirosu-double-distilleries-kaitori/" className="text-amber-dark underline">イチローズモルト ダブルディスティラリーズの買取相場ガイド</Link></p>
          </div>

          {/* Table of Contents */}
          <div className="bg-cream/40 border border-amber/30 rounded-xl p-5 mb-8 not-prose">
            <p className="font-bold text-base mb-3 text-ink">📑 目次</p>
            <ol className="space-y-1.5 text-sm text-amber-dark">
              <li><a href="#section-0" className="hover:underline">1. イチローズモルト ダブルディスティラリーズの市場ポジションとデータ分析</a></li>
              <li><a href="#section-1" className="hover:underline">2. 売る前の3分チェック（ラベル・封緘・液面）</a></li>
              <li><a href="#section-2" className="hover:underline">3. 贋作市場の実情</a></li>
              <li><a href="#section-3" className="hover:underline">4. チェック1: ラベルの印刷品質</a></li>
              <li><a href="#section-4" className="hover:underline">5. チェック2: キャップ・封蝋・ホログラム</a></li>
              <li><a href="#section-5" className="hover:underline">6. チェック3: 液色と液面の状態</a></li>
              <li><a href="#section-6" className="hover:underline">7. チェック4: 瓶の形状・刻印</a></li>
              <li><a href="#section-7" className="hover:underline">8. チェック5: 購入経路の信頼性</a></li>
              <li><a href="#section-8" className="hover:underline">9. 不審なボトルを見つけた場合の対処法</a></li>
            </ol>
          </div>

          <p>イチローズモルト ダブルディスティラリーズを売る前に、3分でできる真贋の確認をおすすめします。偽物の場合は買取を断られ、偽物と知りながら売却すると詐欺に問われる可能性もあります。本記事では、査定前に確認すべきポイント（ラベル・封緘・液面など5点）と、本物と確認できた後の売却手順（今の実勢相場→無料一括査定）を解説します。</p>

          <div className="bg-cream/40 border-l-4 border-amber rounded-r-xl p-4 my-6 not-prose">
            <p className="text-xs text-amber-dark font-bold tracking-wider mb-1">この銘柄の市場データ</p>
            <p className="text-sm text-ink leading-relaxed">直近180日のYahoo!オークションではイチローズモルト ダブルディスティラリーズの落札が約258件確認でき、落札額の中央値は7,150円でした。取引が活発で、換金しやすい銘柄で、本記事の査定目安はこの実勢中央値を基準に算出しています。</p>
          </div>


          <h2 id="section-0">1. イチローズモルト ダブルディスティラリーズの市場ポジションとデータ分析</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p><strong>イチローズモルト ダブルディスティラリーズ</strong>はジャパニーズウイスキー（ベンチャーウイスキー）のノンエイジ（NV）、度数46%、希少度は希少に分類される銘柄です。</p><p>直近180日の実勢中央値は<strong>7,150円</strong>（流通サンプル258件、当サイトの集計）。価格帯としては<strong>実用帯</strong>にあたり、取引が多く、状態が良ければ売却しやすい価格帯です。</p><p>流通量は<strong>潤沢</strong>の水準です。流通量が多く相場が安定しているため、付属品・状態の差が査定額に直接影響します。</p><p>ジャパニーズウイスキーは世界的な評価の高まりにより需要が強く、特に終売・長期熟成の銘柄は中長期で価格が上昇しやすい傾向があります。一方で、短期的には為替やオークションの結果により変動するため、売却の時期の判断が重要です。</p><p>※ 数値は当サイトがYahoo!オークションの過去180日落札データ（IQRで外れ値除去）から集計した参考値で、買取額を保証するものではありません。</p>` }} />

          <h2 id="section-1">2. 売る前の3分チェック（ラベル・封緘・液面）</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p>イチローズモルト ダブルディスティラリーズを査定に出す前に、次の3点を確認しておくと売却が円滑に進みます（各項目の確認方法は、後述のチェック1〜5で解説します）。</p><ol><li><strong>ラベル</strong> — 文字のにじみ・かすれ・色ズレ・フォントの違和感がないか。メーカーの公式画像と細部まで見比べます</li><li><strong>キャップ・封緘</strong> — キャップの締まり具合、封緘の隙間や不自然さ、（採用銘柄では）ホログラムの立体感に違和感がないか</li><li><strong>液色・液面</strong> — 色ムラ・濁り・沈殿物がなく、液面が自然な目減りを超えて極端に下がっていないか

あわせて、購入時のレシート・保証書・購入経路の記録があれば、査定時に提示できるようご準備ください。購入経路の正当性を示せると、査定が円滑に進みます。不審な点がある場合は、売却前にお酒の買取専門店による無料鑑定や、メーカー・正規輸入元の公式窓口での確認をおすすめします。なお、本記事は一般的な確認の手引きであり、真贋を判定するものではありません。最終的な判断は専門家にご確認ください。</li></ol>` }} />

          <h2 id="section-2">3. 贋作市場の実情</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p>ジャパニーズウイスキーブーム以降、海外の二次流通市場では<strong>贋作ボトルの流通が確認</strong>されています。特に山崎・響・白州・軽井沢・羽生など希少銘柄では、精巧に作られた贋作が個人間取引で流通する例があります。</p><p>中国・東南アジアの一部地域では、本物の空き瓶に別の液体を詰めて販売する手口も報告されています。高額帯の銘柄では、5つのチェックを確実に行うことが必要です。</p>` }} />

          <h2 id="section-3">4. チェック1: ラベルの印刷品質</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p>正規品はラベルの文字が<strong>鮮明で均一</strong>です。書体・字間・色合いがメーカー公式のものと一致します。一方、贋作には以下の特徴が見られます。</p><ol><li>文字のにじみ・かすれ</li><li>書体の違い（似ているが異なる字形）</li><li>色ずれ・色むら</li><li>ラベルの紙質や光沢の違い</li><li>印刷位置の微妙なずれ

10倍ルーペでラベル全体を確認し、メーカー公式画像と細部まで比較してください。</li></ol>` }} />

          <h2 id="section-4">5. チェック2: キャップ・封蝋・ホログラム</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p>サントリー山崎・響、白州、マッカランなどは<strong>ホログラムシール</strong>が貼付されています。正規品のホログラムは光の角度で色が変化し、立体感のある印刷が施されています。

贋作の特徴は以下のとおりです。</p><ol><li>ホログラムの粗さ</li><li>光の反射が均一（本物は不均一）</li><li>印刷が平面的（立体感に欠ける）</li><li>シールの貼り方が不正確

キャップの締まり具合・封蝋の状態も確認してください。正規品は精密に封蝋されているのに対し、贋作は封蝋に隙間や不自然な点がある場合が多く見られます。</li></ol>` }} />

          <h2 id="section-5">6. チェック3: 液色と液面の状態</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p>本物のイチローズモルト ダブルディスティラリーズは<strong>均一な琥珀色</strong>で透明感があります。贋作の特徴は以下のとおりです。</p><ol><li>色むら・濁り</li><li>沈殿物の存在</li><li>不自然に濃い/薄い色</li><li>気泡が永久に残る</li><li>振った時の液体の動きが不自然（粘度が異なる）

また、液面の高さも重要な確認項目です。正規品のイチローズモルト ダブルディスティラリーズは通常、肩口（首の付け根）の少し下まで液体があります。極端に液面が下がっている場合は、長期保管による「目減り」か、贋作の可能性があります。</li></ol>` }} />

          <h2 id="section-6">7. チェック4: 瓶の形状・刻印</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p>正規品のボトルには<strong>底面に刻印</strong>（ロット番号、製造所コード等）があります。贋作の場合、この刻印に以下の特徴が見られます。</p><ol><li>存在しない</li><li>印字パターンが異なる</li><li>不自然な深さ</li><li>ロット番号がメーカーの規則に合わない

また、瓶の重量・厚みも正規品と微妙に違うことがあります。同じ銘柄を複数本所有している場合は、重さを比較してみてください。</li></ol>` }} />

          <h2 id="section-7">8. チェック5: 購入経路の信頼性</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p><strong>信頼性の高い購入経路</strong></p><ol><li>正規流通店・百貨店リカーショップ</li><li>国内大手買取業者の販売部門</li><li>海外の大手オークション会社</li><li>信頼できる個人コレクターの直接取引

<strong>リスクが高い購入経路</strong></li><li>個人間取引（メルカリ、ヤフオク）の無名出品者</li><li>海外（特に中華圏）の無名通販店</li><li>SNS・LINEでの個人取引</li><li>相場より極端に安い出品

相場より20%以上安いイチローズモルト ダブルディスティラリーズには注意が必要です。「他では入手できない」と購入を急がせる業者・個人も、贋作販売によく見られる例です。</li></ol>` }} />

          <h2 id="section-8">9. 不審なボトルを見つけた場合の対処法</h2>
          <div dangerouslySetInnerHTML={{ __html: `<p>自身が保有するイチローズモルト ダブルディスティラリーズが不審に見える場合、または購入を検討中のボトルに不審な点がある場合は、以下の手順で対処してください。</p><ol><li><strong>写真記録</strong> — ボトル全体・ラベル各角度・キャップ・底面の刻印を高解像度で撮影</li><li><strong>専門業者で鑑定査定</strong> — お酒買取の専門店で無料鑑定を依頼</li><li><strong>メーカーへの問い合わせ</strong> — サントリー・ニッカ等の公式お客様窓口にロット番号を伝えて真贋確認</li><li><strong>購入経路を遡る</strong> — 不正流通の可能性が高い場合は購入元に返品交渉</li><li><strong>警察への相談</strong> — 詐欺の可能性がある場合は最寄りの警察署で相談

贋作と判明した場合、買取業者は買取を拒否します。また、贋作と知りながら売却することは詐欺罪に該当する可能性があるため、誠実な対応が必要です。</li></ol>` }} />

          <div className="bg-burgundy/5 border-2 border-burgundy/30 rounded-xl p-6 my-8 not-prose">
            <p className="text-xs text-burgundy font-bold tracking-wider mb-2">真贋の確認後の手順</p>
            <h3 className="font-display text-xl font-semibold text-ink mb-3 !mt-0 !border-none">イチローズモルト ダブルディスティラリーズの現在の実勢相場</h3>
            <p className="text-sm text-warm-gray leading-relaxed mb-4">真贋を確認した後の目安として、イチローズモルト ダブルディスティラリーズの現在の実勢中央値は<strong className="text-ink">¥7,150</strong>（ヤフオク実落札 n=258件・毎週月曜更新・IQR外れ値除去後）です。買取額を保証するものではありませんが、売却を判断する際の基準としてご利用いただけます。売却の際は、次の3つのステップをご確認ください。</p>
            <ol className="space-y-2 text-sm text-ink mb-4 list-none pl-0">
              <li><span className="font-bold text-burgundy">STEP 1</span>　相場の詳細を見る → <Link href="/articles/ichirosu-double-distilleries-kaitori/" className="shingan-to-kaitori text-amber-dark underline">イチローズモルト ダブルディスティラリーズの買取相場ガイド</Link></li>
              <li><span className="font-bold text-burgundy">STEP 2</span>　高く売るためのポイント → <Link href="/articles/ichirosu-double-distilleries-takaku-uru/" className="shingan-to-kaitori text-amber-dark underline">査定額を上げる7つのポイント</Link></li>
              <li><span className="font-bold text-burgundy">STEP 3</span>　複数の業者を比較して申し込む（下記の無料一括査定）</li>
            </ol>
            <p className="text-xs text-warm-gray">※相場は変動します。複数の業者の査定額を比較することをおすすめします。査定料・キャンセル料は無料です。</p>
          </div>

          <div className="bg-gold-bg border-2 border-amber/30 rounded-xl p-6 my-8 not-prose">
            <h3 className="font-bold text-base mb-3 text-center">イチローズモルト ダブルディスティラリーズの無料一括査定のご案内</h3>
            <p className="text-sm text-warm-gray text-center mb-4">複数の業者の査定額を比較できます。査定料・キャンセル料は無料です。</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a href="https://hikakaku.com" target="_blank" rel="noopener noreferrer nofollow" className="amber-cta block text-center text-sm py-3 rounded-lg">ヒカカク！で一括査定</a>
              <a href="https://www.rentracks.jp/adx/r.html?idx=0.72174.393500.1195.3067&dna=48268" target="_blank" rel="nofollow noopener sponsored" className="block bg-peat text-cream text-center text-sm font-bold py-3 rounded-lg hover:bg-peat-light transition-colors">バイセルで売却</a><img src="https://www.rentracks.jp/adx/p.gifx?idx=0.72174.393500.1195.3067&dna=48268" width={1} height={1} alt="" style={{ border: "none" }} />
              <a href="https://www.licasta.com/" target="_blank" rel="noopener noreferrer nofollow" className="block bg-cream border border-amber text-amber-dark text-center text-sm font-bold py-3 rounded-lg hover:bg-gold-bg transition-colors">リカスタで宅配買取</a>
            </div>
          </div>

          <h2>イチローズモルト ダブルディスティラリーズに関するよくある質問</h2>

          <div className="space-y-3 not-prose">
            {[{ q: '本物のイチローズモルト ダブルディスティラリーズは今いくらで売れますか？', a: '直近のヤフオク実落札（過去180日・IQR外れ値除去）の中央値は7,150円です（サンプル数 n=258件・毎週月曜に更新）。買取査定額は各業者の在庫状況・状態評価により変動するため、買取相場ページで詳細を確認のうえ、複数の業者の相見積もりで実際の金額をご確認ください。' }, { q: 'イチローズモルト ダブルディスティラリーズを売る前に真贋チェックは必要ですか？', a: 'はい、おすすめします。偽物の場合は買取を断られ、偽物と知りながら売却すると詐欺に問われる可能性もあります。本記事の「売る前の3分チェック」（ラベル・封緘・液面）を確認し、不審な点がある場合は、売却前にお酒の買取専門店の無料鑑定やメーカーの公式窓口で確認してから査定に出してください。' }, { q: 'イチローズモルト ダブルディスティラリーズを売る前に何を準備すればよいですか？', a: '(1)外箱・冊子・カートン等の付属品を揃える、(2)ボトルの状態を確認する、(3)複数の業者で見積もりを取る、(4)本人確認書類を準備する、(5)振込を希望する場合は銀行口座を準備する、の5点が基本です。' }, { q: '複数の業者の比較は必要ですか？', a: 'はい、おすすめします。同じイチローズモルト ダブルディスティラリーズでも、業者によって**数万〜数十万円**の査定差が生じる場合があります。一括査定と専門店の個別査定を組み合わせる方法が有効です。' }, { q: '買取後のキャンセルはできますか？', a: '業者により異なります。査定後の売却前なら無料キャンセルが基本ですが、契約・受領後はキャンセル不可の場合があります。出張買取の場合、特定商取引法によりクーリングオフ（8日間）が適用されます。' }, { q: 'イチローズモルト ダブルディスティラリーズの売却益に税金はかかりますか？', a: 'はい、譲渡所得として課税対象になります。ただし年間50万円の特別控除があり、給与所得者で他の所得と合算して20万円以下であれば、確定申告は不要です。5年超保有の場合は長期譲渡所得として課税対象額が1/2に軽減されます。' }, { q: 'イチローズモルト ダブルディスティラリーズを売る時期はいつがよいですか？', a: '需要が高まる**年末年始・お中元・お歳暮の時期**は高値の傾向があります。' }].map((faq) => (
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
            <Link href="/articles/ichirosu-double-distilleries-takaku-uru/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">高価売却のポイント</span><p className="text-sm font-bold mt-1">イチローズモルト ダブルディスティラリーズの高価売却のポイント</p></Link>
            <Link href="/articles/ichirosu-double-distilleries-ranking/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">買取業者ランキング</span><p className="text-sm font-bold mt-1">イチローズモルト ダブルディスティラリーズの買取業者ランキング</p></Link>
            <Link href="/articles/ichirosu-double-distilleries-rekishi/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">歴史と特徴</span><p className="text-sm font-bold mt-1">イチローズモルト ダブルディスティラリーズの歴史と特徴</p></Link>
            <Link href="/articles/ichirosu-double-distilleries-kihaku/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">希少性・投資価値</span><p className="text-sm font-bold mt-1">イチローズモルト ダブルディスティラリーズの希少性・投資価値</p></Link>
            <Link href="/articles/ichirosu-double-distilleries-auction-suii/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">オークション推移</span><p className="text-sm font-bold mt-1">イチローズモルト ダブルディスティラリーズのオークション推移</p></Link>
            <Link href="/articles/ichirosu-double-distilleries-kaifu-zumi/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">開封済みボトルの買取</span><p className="text-sm font-bold mt-1">イチローズモルト ダブルディスティラリーズの開封済みボトルの買取</p></Link>
            <Link href="/articles/ichirosu-double-distilleries-hako-nashi/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">箱なしボトルの買取</span><p className="text-sm font-bold mt-1">イチローズモルト ダブルディスティラリーズの箱なしボトルの買取</p></Link>
            <Link href="/articles/ichirosu-double-distilleries-label-yogore/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">ラベル汚れがある場合の査定</span><p className="text-sm font-bold mt-1">イチローズモルト ダブルディスティラリーズのラベル汚れがある場合の査定</p></Link>
            <Link href="/articles/ichirosu-double-distilleries-kaitori/" className="block bg-white border border-warm-border rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-amber-dark font-bold">銘柄ガイド</span><p className="text-sm font-bold mt-1">イチローズモルト ダブルディスティラリーズの買取相場ガイド</p></Link>
            <Link href="/articles/ichirosu-nisemono-mikata/" className="block bg-white border border-burgundy/30 rounded-xl p-4 hover:shadow-md transition-shadow"><span className="text-xs text-burgundy font-bold">真贋の確認</span><p className="text-sm font-bold mt-1">イチローズモルト（全種）の偽物の見分け方</p></Link>
          </div>

          <p className="text-xs text-warm-gray mt-8">※本記事の市場相場は Yahoo Auctions 過去180日落札データの中央値（取得日 2026-12-07）です。業者の買取査定額は各社の在庫状況・キャンペーンにより変動するため、最新の査定額は各業者のページでご確認ください。PRリンクを含みます。</p>
        </article>
      </div>
    </>
  );
}
