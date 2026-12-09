// v38 EX-only models. No in-game measurement. node tools/ex_remaining_v38.js
const fs=require("node:fs"),path=require("node:path");
function rainInterval(x,z,ux,uz,theta,R=10,T=480,speed=35/480){
 // Relative position from cloud's start; units are world units and frames.
 const vx=ux-speed*Math.cos(theta),vz=uz-speed*Math.sin(theta),a=vx*vx+vz*vz,b=2*(x*vx+z*vz),c=x*x+z*z-R*R;
 if(a<1e-12)return c<=0?[0,T]:null;
 const d=b*b-4*a*c;if(d<0)return null;
 const lo=Math.max(0,(-b-Math.sqrt(d))/(2*a)),hi=Math.min(T,(-b+Math.sqrt(d))/(2*a));return hi>lo?[lo,hi]:null;
}
function rain(){
 const stats={n:0,sameDirection:0,oppositeDirection:0,any25:0,any113:0,any163:0,any250:0,all25:0},rows=[];
 for(const x of [0,5,10,15,20])for(const z of [0,5,10])for(const v of [0,.09,.18,.24])for(const angle of [0,Math.PI/4,Math.PI/2,Math.PI,3*Math.PI/2]){
  const a=rainInterval(x,z,v*Math.cos(angle),v*Math.sin(angle),0),b=rainInterval(x,z,v*Math.cos(angle),v*Math.sin(angle),Math.PI);
  const duration=t=>t?t[1]-t[0]:0;const dirs=Array.from({length:8},(_,i)=>duration(rainInterval(x,z,v*Math.cos(angle),v*Math.sin(angle),i*Math.PI/4)));
  const best=Math.max(...dirs),worst=Math.min(...dirs);stats.n++;if(duration(a)>duration(b)+1e-8)stats.sameDirection++;if(duration(b)>duration(a)+1e-8)stats.oppositeDirection++;
  for(const n of [25,113,163,250])if(best+1e-8>=n)stats["any"+n]++;if(worst+1e-8>=25)stats.all25++;
  rows.push({x,z,v,angle,directions:dirs,best,worst});
 }
 const tests=[rainInterval(0,0,35/480,0,0)[1]===480,rainInterval(0,20,0,0,0)===null,Math.abs(rainInterval(0,0,0,0,0)[1]-480*10/35)<1e-7,rainInterval(-20,0,0,0,0)===null];
 if(!tests.every(Boolean))throw Error("rain tests");return {stats,rows,tests:tests.length};
}
function aim(){
 // Target moves in one of eight directions during time from observation to impact. Aim points equally spaced on a 1-unit grid.
 const stats={n:0,currentAll:0,leadAll:0,bestAll:0,leadImproves:0,leadWorse:0,bestImproves:0,currentNone:0},rows=[];
 const R=2.85;for(const v of [.12,.18,.24])for(const time of [20,35,50,70])for(const spread of [0,45,90,180]){
  const headings=spread===0?[0]:spread===180?Array.from({length:8},(_,i)=>i*45):[-spread,0,spread];
  const points=headings.map(a=>[v*time*Math.cos(a*Math.PI/180),v*time*Math.sin(a*Math.PI/180)]);
  const count=(x,z)=>points.filter(p=>Math.hypot(p[0]-x,p[1]-z)<=R+1e-9).length;
  const current=count(0,0),lead=count(v*time,0);let best={x:0,z:0,n:current};
  for(let x=-Math.ceil(v*time);x<=Math.ceil(v*time);x++)for(let z=-Math.ceil(v*time);z<=Math.ceil(v*time);z++){let n=count(x,z);if(n>best.n)best={x,z,n}}
  if(lead>best.n)best={x:v*time,z:0,n:lead};
  stats.n++;if(current===points.length)stats.currentAll++;if(lead===points.length)stats.leadAll++;if(best.n===points.length)stats.bestAll++;if(lead>current)stats.leadImproves++;if(lead<current)stats.leadWorse++;if(best.n>current)stats.bestImproves++;if(current===0)stats.currentNone++;
  rows.push({v,time,spread,headings,points,current,lead,best});
 }
 return {stats,rows};
}
function maps(data){
 const a=data["knowledge/maps/anchored-cards-v10.json"].cards.filter(c=>c.weapon==="EX"),l=data["knowledge/maps/all-layout-position-v5.json"].layouts,t=data["research/field-triage-v19.json"].groups,o=data["knowledge/maps/objective-tactics-v13.json"].cards.filter(c=>c.weapon==="EX"),p=data["research/position-choice-v33.json"].rows.filter(c=>c.weapon==="EX");
 const lands=["zones","tower","rainmaker","clam"].flatMap(k=>data[`research/landmark-analysis-v31-${k}.json`].rows.map(row=>({...row,file:`research/landmark-analysis-v31-${k}.json`})));
 const stats={layouts:0,byMode:{},arcPairs:0,all4:0,withAll4:0,zoneScreenPairs:0,attack:0,routes:0,objectives:0,sensorCenters:0,rainDirections:0};
 const rows=a.map(c=>{
  const q=l.find(x=>x.id===c.layout),g=t.find(x=>x.layout===c.layout),v=lands.find(x=>x.layout===c.layout),obj=o.find(x=>x.layout===c.layout);
  if(!q||!g||!v||!obj)throw Error(c.id);
  const arc=v.pairs.filter(x=>x.arc?.EX),good=arc.filter(x=>x.arc.EX.pass===4).sort((a,b)=>a.arc.EX.impactInputF[1]-b.arc.EX.impactInputF[1]);
  const top=good.slice(0,5).map(x=>({from:x.from,to:x.to,horizontal:x.horizontal,deltaY:x.deltaY,impactInputF:x.arc.EX.impactInputF}));
  const zone=(v.screenPairs||[]).sort((a,b)=>a.rectDistanceWorldLowerBound-b.rectDistanceWorldLowerBound).slice(0,4).map(x=>({from:x.from,to:x.to,projected3DLowerBound:x.rectDistanceWorldLowerBound}));
  // Sensor center is a marker, not a verified throw point. All marker types kept with kind.
  const points=v.landmarks.filter(x=>Array.isArray(x.xyz)&&x.xyz.length===3&&!x.id.startsWith("spawn"));
  const distance=(a,b)=>Math.hypot(...a.xyz.map((x,i)=>x-b.xyz[i]));
  const sc=points.map(e=>({center:e.id,kind:e.kind,covers:points.filter(x=>distance(x,e)<=6+1e-8).map(x=>x.id)})).sort((a,b)=>b.covers.length-a.covers.length||a.center.localeCompare(b.center));
  // Cloud starts at marker and moves toward another marker; compare stationary horizontal reference exposure, no actual throw guarantee.
  const cloud=[];for(const e of points)for(const target of points){if(e===target)continue;const dx=target.xyz[0]-e.xyz[0],dz=target.xyz[2]-e.xyz[2];if(Math.hypot(dx,dz)<1e-8)continue;const angle=Math.atan2(dz,dx),hits=points.map(x=>{const interval=rainInterval(x.xyz[0]-e.xyz[0],x.xyz[2]-e.xyz[2],0,0,angle);return {id:x.id,frames:interval?Math.round((interval[1]-interval[0])*10)/10:0}}).filter(x=>x.frames>=25);cloud.push({start:e.id,toward:target.id,hits});}
  cloud.sort((a,b)=>b.hits.length-a.hits.length||a.start.localeCompare(b.start)||a.toward.localeCompare(b.toward));
  stats.layouts++;stats.byMode[c.mode]=(stats.byMode[c.mode]||0)+1;stats.arcPairs+=arc.length;stats.all4+=good.length;if(good.length)stats.withAll4++;stats.zoneScreenPairs+=(v.screenPairs||[]).length;stats.attack+=g.attack.length;stats.routes+=g.routes.length;stats.objectives+=g.objectives.length;stats.sensorCenters+=sc.length;stats.rainDirections+=cloud.length;
  return {id:c.id,layout:c.layout,stage:c.stage,mode:c.mode,diagram:c.diagram,anchorSource:c.anchorSource,anchor:c.anchor,imageSpace:{url:q.sourceUrl,positions:q.positions,identity:q.positionBasis},objectiveContext:obj.objectiveContext,objectiveDecision:obj.decision,worldReference:{file:v.file,sourceBlob:v.sourceBlob,coordinateIdentity:"NOT_REGISTERED_TO_P_L_R",arcPairs:arc.length,all4:good.length,top,zoneScreen:zone,nearestBasketResources:v.nearestBasketResources??null,checkpointChordRanking:v.checkpointChordRanking??null,pathDetour:v.pathDetour??null,sensorCenters:sc.slice(0,3),rainDirections:cloud.slice(0,3),arcRetreatCandidates:p.filter(x=>x.layout===c.layout).map(x=>({id:x.id,positions:x.positions.map(y=>({id:y.id,xyz:y.xyz,pass:y.arc.pass,moveF:y.moveF}))}))},verify:{attack:g.attack,routes:g.routes,objectives:g.objectives,status:"BLOCKED_ACTUAL_GEOMETRY_OR_GAMEPLAY"},decisions:{opening:`${c.anchor.primaryAndAlternate}を候補として、敵の${c.anchor.long}と味方到着を確認。立位・射線が未確認なら別の足場を選ぶ。`,long:`${c.anchor.long}の敵に対して${c.anchor.action}を候補とし、実際の敵射線が切れるか確認。両方から見える場合は位置変更。`,short:`${c.anchor.approach}を監視。近接敵の最早到達が次弾・離脱より先なら連射中止。`,retreat:c.anchor.retreat,objective:obj.decision,rain:"目的・敵の退路・味方の到達を確認し、worldReference候補は投擲到達・高さ・実効範囲を検証してから採用。",sensor:"入口・遮蔽裏の敵位置が行動を変える場合に使用。候補中心の投擲可否と敵の位置を確認。"}};
 });
 if(rows.length!==100||new Set(rows.map(x=>x.layout)).size!==100||stats.attack!==400||stats.routes!==600||stats.objectives!==200)throw Error("map cardinality");
 return {stats,rows};
}
const paths=["knowledge/maps/anchored-cards-v10.json","knowledge/maps/all-layout-position-v5.json","research/field-triage-v19.json","research/operational-integration-v30.json","research/landmark-analysis-v31-zones.json","research/landmark-analysis-v31-tower.json","research/landmark-analysis-v31-rainmaker.json","research/landmark-analysis-v31-clam.json","research/field-validation-queue-v10.json","research/position-choice-v33.json","knowledge/maps/objective-tactics-v13.json"];const data=Object.fromEntries(paths.map(p=>[p,JSON.parse(fs.readFileSync(path.join(__dirname,"..",p),"utf8"))]));console.log(JSON.stringify({rain:rain(),aim:aim(),maps:maps(data)},null,2));
