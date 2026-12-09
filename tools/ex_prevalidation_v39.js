// v39: node tools/ex_prevalidation_v39.js. Conditional models only.
const fs=require("node:fs"),path=require("node:path");
function interval(p,c,angle,R=10,T=480,speed=35/480){
 const dx=p[0]-c[0],dz=p[2]-c[2],along=dx*Math.cos(angle)+dz*Math.sin(angle),perp=dx*Math.sin(angle)-dz*Math.cos(angle);if(Math.abs(perp)>R)return null;const q=Math.sqrt(Math.max(0,R*R-perp*perp)),a=Math.max(0,(along-q)/speed),b=Math.min(T,(along+q)/speed);return b>a?[a,b]:null;
}
function overlap(a,b){return a?Math.max(0,Math.min(a[1],b[1])-Math.max(a[0],b[0])):0}
function rainPair(p,q,phase){
 // Both marker points are targets, not throw origins or players. Assumed timing from cloud formation.
 const w=phase==="breakout"?[[60,150],[120,240]]:[[120,240],[60,150]];
 const theta=Math.atan2(q.xyz[2]-p.xyz[2],q.xyz[0]-p.xyz[0]),options=[];
 for(const base of [p,q])for(const k of [0,5,10])for(let i=0;i<16;i++){
  const a=theta+i*Math.PI/8,c=[base.xyz[0]-k*Math.cos(a),null,base.xyz[2]-k*Math.sin(a)],ints=[interval(p.xyz,c,a),interval(q.xyz,c,a)],coverage=ints.map((x,i)=>overlap(x,w[i])),fractions=coverage.map((x,i)=>x/(w[i][1]-w[i][0]));
  options.push({cloudStartXZ:[c[0],c[2]],headingDegrees:(a*180/Math.PI+360)%360,intervals:ints,coverage,minimumFraction:Math.min(...fractions),total:coverage.reduce((s,x)=>s+x,0)});
 }
 options.sort((a,b)=>b.minimumFraction-a.minimumFraction||b.total-a.total);const best=options[0];return {phase,targetIds:[p.id,q.id],targetKinds:[p.kind,q.kind],targetXYZ:[p.xyz,q.xyz],assumedWindowsF:w,candidateCount:options.length,best,fullBoth:best.minimumFraction>=1-1e-8,status:"HORIZONTAL_MARKER_TIMING_ONLY"};
}
function layoutPlans(d){
 const maps=d["knowledge/maps/ex-stage-index-v38.json"].rows,land=["zones","tower","rainmaker","clam"].flatMap(k=>d[`research/landmark-analysis-v31-${k}.json`].rows),dynamic=d["knowledge/maps/all-layout-position-v5.json"].dynamicImageStates;
 const stats={layouts:0,phaseCards:0,enemyScenarios:0,referencePairs:0,rainTimingComparisons:0,fullBreakout:0,fullHold:0,withReferencePairs:0,missingReferencePairs:[],dynamicStates:dynamic.length,byMode:{}};
 const rows=maps.map(m=>{
 const l=land.find(x=>x.layout===m.layout),a=m.anchor,mode=m.layout.slice(-1),points=l.landmarks,dist=(p,q)=>Math.hypot(p.xyz[0]-q.xyz[0],p.xyz[2]-q.xyz[2]);let pairs=[];
 if(mode==="Z"){
   // Bunker top marker, never claim walkability/guard position. Use 2 distinct top reference points on each half if possible.
   const sp=points.filter(x=>x.id.startsWith("spawn")),tops=points.filter(x=>x.kind==="BUNKER_TOP_NOT_STANDABLE");
   if(sp.length===2){const center=[(sp[0].xyz[0]+sp[1].xyz[0])/2,0,(sp[0].xyz[2]+sp[1].xyz[2])/2];for(let side=0;side<2;side++){const half=tops.filter(x=>dist(x,sp[side])<=dist(x,sp[1-side])).sort((a,b)=>dist(a,{xyz:center})-dist(b,{xyz:center}));if(half.length>=2)pairs.push({side,kind:"SAME_HALF_BUNKER_TOP_REFERENCES_NOT_GUARDS",p:half[0],q:half[1]});}}
 }else if(mode==="Y"){for(let side=0;side<2;side++){const path=points.filter(x=>x.id.startsWith(`t${side}:`));for(let i=0;i<path.length-1;i++)pairs.push({side,kind:"CONSECUTIVE_TOWER_REFERENCES_NOT_GUARD_LOCATIONS",p:path[i],q:path[i+1]});}}
 else if(mode==="H"){for(let side=0;side<2;side++){const start=points.find(x=>x.id==="start"),goal=points.find(x=>x.id===`t${side}:goal`);for(const cp of points.filter(x=>x.id.startsWith(`t${side}:CP`))){if(start)pairs.push({side,kind:"START_TO_CHECKPOINT_CHORD_NOT_ROUTE",p:start,q:cp});if(goal)pairs.push({side,kind:"CHECKPOINT_TO_GOAL_CHORD_NOT_ROUTE",p:cp,q:goal});}}}
 else if(mode==="C"){for(let side=0;side<2;side++){const basket=points.find(x=>x.id===`basket${side}`);if(!basket)continue;const near=points.filter(x=>x.id.startsWith("resource")).sort((a,b)=>dist(a,basket)-dist(b,basket)).slice(0,3);for(const p of near)pairs.push({side,kind:"RESOURCE_TO_BASKET_CHORD_NOT_ROUTE",p,q:basket});}}
 pairs=pairs.filter(x=>dist(x.p,x.q)>1e-6);if(pairs.length)stats.withReferencePairs++;else stats.missingReferencePairs.push(m.layout);
 const timing=pairs.map(x=>{let b=rainPair(x.p,x.q,"breakout"),s=rainPair(x.p,x.q,"hold");stats.referencePairs++;stats.rainTimingComparisons+=b.candidateCount+s.candidateCount;if(b.fullBoth)stats.fullBreakout++;if(s.fullBoth)stats.fullHold++;return {referenceSide:x.side,kind:x.kind,breakout:b,hold:s}});
 const goal={Z:{breakout:"エリアの確保を阻む射線・塗りを外し、必要床に届く地点へ進む",hold:"敵の塗り再開・遠隔塗り位置への到達を遅らせる",attack:"エリアを塗れる次の位置を確保",emergency:"期限内の中立化・停止を優先"},Y:{breakout:"ヤグラの次の停止原因となる高台・射線を外し、乗車・護衛位置を取る",hold:"敵が次の関門を守る位置や乗員に干渉できる入口を遅らせる",attack:"乗員を守る次関門の作用点へ進む",emergency:"乗員への期限内直接作用"},H:{breakout:"持ち手の進路を止める高台・関門手前の敵を退かせ、進路を作る",hold:"敵復帰後のホコへの接近・再取得・持ち手阻止の経路を妨害",attack:"持ち手と次の関門の間の制約を外す",emergency:"持ち手・得点経路への期限内直接阻止"},C:{breakout:"中央・投入経路を守る強ポジションを退かせ、保持者が進める地点へ",hold:"敵の復帰から中央資源・自軍得点側の投入口への防衛到達を遅らせる",attack:"保持者と投げ位置の間の制約を外す",emergency:"敵保持者・投げ位置への期限内直接作用"}}[mode];
 const phases={
 initial:{position:a.primaryAndAlternate,target:a.action,watch:a.approach,stop:"初弾結果、敵長射程・味方到達が変わったら再選択"},
 breakout:{position:`${a.primaryAndAlternate}のうち現時点で射線が切れる候補`,rainTarget:`${a.long}のうち実際に前進を妨げる強ポジション。雨を通せる側から対象に向け、退避先も確認。`,main:`${a.action} 前進に必要な床と雨が外した射線以外の妨害者を優先。`,advance:goal.breakout,watch:a.approach,stop:"雨が届く前の突入、別敵カバー、雨終了までに位置を取れない場合。得点期限が先なら直接作用。"},
 hold:{position:`${a.primaryAndAlternate}から必要な地点に作用できる候補。最大前進ではなく次の防衛線も確保。`,rainTarget:`${a.approach}と${a.long}のうち敵が実際に復帰・再侵入に使う側。最早到達に合わせる。`,main:`${a.action} 雨が覆わない入口・遠隔作用点を担当。`,advance:goal.hold,watch:a.approach,stop:"味方デス・別入口・遠隔SP・退路切断。敵が来ないうちの空撃ちを避ける。"},
 attack:{position:a.primaryAndAlternate,target:a.action,objective:goal.attack,watch:a.approach,stop:"得点担当・敵復帰・次の守備地点で更新"},
 even:{position:a.primaryAndAlternate,target:a.action,watch:a.approach,stop:"単なる塗り交換で得点に結びつかないなら位置・対象を変更"},
 disadvantage:{position:a.retreat,target:"退路と敵の侵入を短時間で妨害。味方復帰までの時間を稼ぐ。",watch:a.approach,stop:"即敗北の直接阻止が可能ならそちらを比較。"},
 emergency:{position:"期限内に実際に作用できる候補のみ",target:goal.emergency,watch:"必要着弾までの時間、既発射弾、味方が間に合うか",stop:"期限後の着弾や無効な突入を成功手に数えない"}
 };
 const scenarios=[
 {enemy:"長射程候補L1のみ",select:`${a.primaryAndAlternate}のうちL1からの実効射線が切れ、${a.action}が可能な地点`,change:"射線が通るなら別候補へ。"},
 {enemy:"長射程候補L2のみ",select:`${a.primaryAndAlternate}のうちL2からの実効射線が切れる地点`,change:"L1への安全性をL2に転用しない。"},
 {enemy:"L1/L2両方",select:`${a.primaryAndAlternate}を両敵に対して評価。成立しなければ${a.retreat}。`,change:"雨で一方の守備を外しても別敵の射線を確認。"},
 {enemy:"長射程なし",select:`${a.primaryAndAlternate}から必要な作用が届く範囲まで前進候補`,change:`${a.approach}に短射程が来るなら停止。`},
 {enemy:"短射程未確認",select:`${a.approach}の最早接近を評価。必要ならセンサーまたは入口へのメイン。`,change:`余裕が足りなければ${a.retreat}。`},
 {enemy:"味方の交戦・位置変化",select:`${a.action}のうち味方の進行を止める敵・床・入口を選択`,change:"味方が退く・倒れる・得点担当が変われば中断。"}
 ];
 stats.layouts++;stats.phaseCards+=Object.keys(phases).length;stats.enemyScenarios+=scenarios.length;stats.byMode[m.mode]=(stats.byMode[m.mode]||0)+1;
 return {layout:m.layout,stage:m.stage,mode:m.mode,diagram:m.diagram,anchorSource:m.anchorSource,anchor:a,imageSpace:m.imageSpace,objectiveContext:m.objectiveContext,phases,scenarios,worldTiming:timing,worldSource:m.worldReference.file,worldSourceBlob:m.worldReference.sourceBlob,variants:dynamic.filter(x=>x.id===m.layout),verify:m.verify,warning:a.warning,status:"PREVALIDATION_DESIGN_NOT_PHYSICAL"};
 });
 if(rows.length!==100||new Set(rows.map(x=>x.layout)).size!==100||stats.phaseCards!==700||stats.enemyScenarios!==600)throw Error("layout coverage");
 return {stats,rows};
}
function aimCircle(points){
 const candidates=points.map(p=>p.slice());
 for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++){const a=points[i],b=points[j];candidates.push([(a[0]+b[0])/2,(a[1]+b[1])/2]);for(let k=j+1;k<points.length;k++){const c=points[k],D=2*(a[0]*(b[1]-c[1])+b[0]*(c[1]-a[1])+c[0]*(a[1]-b[1]));if(Math.abs(D)<1e-10)continue;const A=a[0]**2+a[1]**2,B=b[0]**2+b[1]**2,C=c[0]**2+c[1]**2;candidates.push([(A*(b[1]-c[1])+B*(c[1]-a[1])+C*(a[1]-b[1]))/D,(A*(c[0]-b[0])+B*(a[0]-c[0])+C*(b[0]-a[0]))/D]);}}
 return candidates.map(c=>({center:c,radius:Math.max(...points.map(p=>Math.hypot(p[0]-c[0],p[1]-c[1])))})).sort((a,b)=>a.radius-b.radius)[0];
}
function aimStudy(){
 const rows=[],stats={n:0,allInBlast:0,leadAll:0,currentAll:0,stopChangesFeasibility:0};
 for(const speed of [.12,.18,.24])for(const F of [20,35,50,70])for(const angle of [0,30,60,90,180]){
  const headings=angle===180?Array.from({length:8},(_,i)=>i*45):[-angle,0,angle],move=headings.map(a=>[speed*F*Math.cos(a*Math.PI/180),speed*F*Math.sin(a*Math.PI/180)]);const points=[[0,0],...move],best=aimCircle(points),moveOnly=aimCircle(move),R=2.85;const fits=p=>points.every(x=>Math.hypot(x[0]-p[0],x[1]-p[1])<=R+1e-8);
  stats.n++;if(best.radius<=R+1e-8)stats.allInBlast++;if(fits([speed*F,0]))stats.leadAll++;if(fits([0,0]))stats.currentAll++;if(moveOnly.radius<=R+1e-8&&best.radius>R+1e-8)stats.stopChangesFeasibility++;
  rows.push({speed,F,angle,points,best,moveOnly,allInBlast:best.radius<=R+1e-8});
 }
 return {stats,rows};
}
const paths=["knowledge/maps/ex-stage-index-v38.json","research/landmark-analysis-v31-zones.json","research/landmark-analysis-v31-tower.json","research/landmark-analysis-v31-rainmaker.json","research/landmark-analysis-v31-clam.json","research/ex-completion-v38.json","knowledge/maps/all-layout-position-v5.json"];const data=Object.fromEntries(paths.map(p=>[p,JSON.parse(fs.readFileSync(path.join(__dirname,"..",p),"utf8"))]));console.log(JSON.stringify({layouts:layoutPlans(data),aim:aimStudy()},null,2));
