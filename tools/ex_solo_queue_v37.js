// EX-only v37. node tools/ex_solo_queue_v37.js
function damage(){
 const stats={n:0,standalone:0,onlyIfAllyHits:0,neither:0,oneSaves:0,canAvoidShotWithAlly:0,plannedWouldMislead:0},rows=[];
 function kill(events,hp){let d=0;for(const e of events.sort((a,b)=>a[0]-b[0])){d+=e[1];if(d>=hp)return e[0]}return null}
 const tests=[kill([[40,35],[50,65]],100)===50,kill([[40,35]],100)===null,kill([[40,90],[20,10]],100)===40,kill([[20,100]],100)===20];
 if(!tests.every(Boolean))throw Error("damage tests");
 for(const hp of [35,55,76,90,100])for(const hit of [35,55,90])for(const flight of [15,30,45])for(const ally of [10,35,55,70])for(const at of [20,60,100])for(const deadline of [60,90,120]){
  const candidates=[];
  for(let n=0;n<=3;n++){
   const own=Array.from({length:n},(_,i)=>[16+i*55+flight,hit]);const alone=kill(own.slice(),hp),joint=kill([...own,[at,ally]],hp);
   candidates.push({n,alone,joint,aloneFits:alone!==null&&alone<deadline,jointFits:joint!==null&&joint<deadline});
  }
  const a=candidates.find(x=>x.aloneFits),b=candidates.find(x=>x.jointFits);
  if(a&&(!b||b.n>a.n))throw Error("monotonic");
  const status=a?"STANDALONE":b?"ONLY_IF_ALLY_HITS":"NEITHER";
  stats.n++;if(a)stats.standalone++;else if(b)stats.onlyIfAllyHits++;else stats.neither++;
  if(a&&b&&b.n<a.n)stats.canAvoidShotWithAlly++;
  if(b&&b.n===1&&(!a||a.n>1))stats.oneSaves++;
  if(!a&&b)stats.plannedWouldMislead++;
  rows.push({hp,hit,flight,allyDamage:ally,allyImpact:at,deadline,standaloneShots:a?.n??null,jointShots:b?.n??null,status});
 }
 return {stats,tests:tests.length,rows};
}
function roleTests(){
 // Candidate times are inputs, not game measurements. If an action requires unconfirmed ally execution,
 // it is not in the independent branch. No universal numeric utility score.
 const cases=[
 ["Z","味方3人が敵を追う、エリア未確保","自分が直接塗る","敵追撃","未確保で得点役不在"],
 ["Z","味方が塗っているが敵後衛が妨害","後衛の足元・射線へ曲射","同じ床を塗る","味方の塗りを止める制約"],
 ["Z","味方塗り役に短射程が接近","接近入口を攻撃・退路塗り","遠方後衛へ連射","先に来る近接妨害"],
 ["Z","味方が全滅、即敗北期限に直接塗りが間に合う","期限内の直接中立化候補","復帰待ち","待つと敗北、実際の停止条件確認"],
 ["Z","味方が全滅、直接停止は間に合わない","次の防衛・復帰地点へ退避","無効な突入","通常逆転余地がある場合のみ"],
 ["Z","人数有利だが敵が側面から塗れる","必要床確保後に侵入口監視","全員で深追い","有利時間を保持に変換"],
 ["Y","味方3人が前に出てヤグラ無人","乗車候補","同じ敵を追う","安全な乗車、目的役不在"],
 ["Y","味方乗車中、敵が次関門を守る","関門防衛役の足元・遮蔽出口","無意味な同乗","通常区間の進行に必要な妨害解除"],
 ["Y","関門中、近接脅威処理済み、同乗で突破が早い","安全な同乗候補","無条件に前へ出る","関門短縮と別射線を比較"],
 ["Y","味方乗員が倒れそう、敵弾が既発射","次の停止・再乗車を準備","敵本体を撃てば既発射弾が消えると仮定","救援の期限と弾の存続"],
 ["Y","人数不利、敵乗員に期限内曲射が届く","乗員の直接阻止候補","護衛を全員処理","得点期限を優先"],
 ["Y","味方の長射程が乗員を処理済み、側面が空く","側面入口・次乗員へ作用","倒れた敵へ追撃","既発射弾・撃破確認"],
 ["H","味方全員が護衛、ホコ未取得","安全な取得・進行候補","護衛へさらに合流","持ち手不在"],
 ["H","味方がホコを持つ、前方の足場不足","進路の床・敵接近先へ攻撃","持ち手と同じ位置に重なる","前方への有効作用"],
 ["H","持ち手が進めず敵長射程が妨害","別角度曲射・雨で進路を作る","後方で無意味な塗り","味方利用時間と射線"],
 ["H","味方持ち手がデス、敵が拾える","ホコ再取得妨害・バリア位置","旧進路へ援護継続","状態変化で役割終了"],
 ["H","敵持ち手が逆転目前、護衛処理は間に合わない","持ち手へ直接作用","護衛を先に倒す","最早得点を止める"],
 ["H","人数有利、持ち手がまだ遠い","必要な進路と再合流支点を確保","敵陣深くまで孤立して追う","利用窓まで生存"],
 ["C","味方がゴール前にいるがガチアサリ不在","資源回収・受渡し候補","ゴール前だけ牽制","得点資源不足"],
 ["C","味方保持者が接近、ゴール防衛役がいる","防衛役・投げ位置の床へ曲射","遠い敵を追う","投入窓を作る"],
 ["C","味方全員が保持者付近、側面敵が接近","側面入口へ作用","全員と同じ照準","別敵の妨害を止める"],
 ["C","開門中、追加アサリを安全に投げられる","直接投入候補","得点と無関係な敵を追う","開門期限内の直接利益"],
 ["C","敵保持者がゴール目前、別敵を撃っても間に合わない","保持者・投げ位置の直接阻止候補","別敵を先に追う","投げ済みなら別処理"],
 ["C","味方が全滅、開門防衛と復帰が必要","投入口・次防衛線から短い作用","ゴール前へ単独突入","即敗北期限と復帰を比較"]
 ];
 return cases.map(([rule,observation,preferred,alternative,reason],i)=>({id:`EX37-${String(i+1).padStart(2,"0")}`,rule,observation,preferred,alternative,reason,evidence:"DESIGN_CASE_NOT_MATCH_TESTED"}));
}
console.log(JSON.stringify({damage:damage(),cases:roleTests()},null,2));
