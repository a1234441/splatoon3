// v36: node tools/partial_observation_v36.js
const fs=require("node:fs"),path=require("node:path");
function analyze(pos,land){
 const eps=1e-6,params={EX:{pre:16,repeat:55,post:32,swim:.174},SC:{pre:12,repeat:38,post:20,swim:.192}};
 const counts=()=>({n:0,exitNow:0,one:0,two:0,three:0,stationaryOne:0,stationaryTwo:0,stationaryOnlyOne:0,stationaryOnlyTwo:0});
 const stats={total:counts(),byUnknown:Object.fromEntries([1,2,3].map(n=>[n,counts()])),byAge:Object.fromEntries([0,30,60,120].map(n=>[n,counts()])),byWeapon:{EX:counts(),SC:counts()}};
 const rows=[],examples={};
 function dist(a,b){return Math.hypot(a[0]-b[0],a[2]-b[2])}
 // Min of distance(e,p(s)) / enemySpeed - s / selfSpeed, minus age and R/enemySpeed.
 function budget(p,q,e,u,v,R,age){
  const d=dist(p,q);if(d===0)return (dist(p,e)-R)/v-age;
  const dx=(q[0]-p[0])/d,dz=(q[2]-p[2])/d,ex=e[0]-p[0],ez=e[2]-p[2];
  const proj=ex*dx+ez*dz,perp=Math.abs(ex*dz-ez*dx),ratio=v/u;
  const s=ratio>=1?d:Math.max(0,Math.min(d,proj+ratio*perp/Math.sqrt(1-ratio*ratio)));
  return (Math.hypot(s-proj,perp)-R)/v-age-s/u;
 }
 const close=(a,b)=>Math.abs(a-b)<1e-7;
 const p=[0,0,0],q=[10,0,0];
 const tests=[close(budget(p,q,[20,0,0],1,1,0,0),0),close(budget(p,q,[-10,0,0],1,.5,0,0),20),close(budget(p,q,[5,0,0],1,.5,0,0),-5),close(budget(p,p,[10,0,0],1,.5,2,3),13),close(budget(p,q,[5,0,4],1,.5,0,0),Math.sqrt(16/(1-.25))/.5-(5+.5*4/Math.sqrt(.75)))];
 if(!tests.every(Boolean))throw Error("analytic tests");
 for(const c of pos.rows){
  const w=params[c.weapon],origin=c.positions[0].xyz,retreat=c.positions.slice(1),ids=c.id.split(":")[1].split("->"),layout=land.rows.find(l=>l.layout===c.layout);
  const es=layout.landmarks.filter(x=>x.id.startsWith("resource")&&!ids.includes(x.id));
  const local={id:c.id,candidates:es.length,...counts()};
  const sets=[];for(let i=0;i<es.length;i++){sets.push([i]);for(let j=i+1;j<es.length;j++){sets.push([i,j]);for(let k=j+1;k<es.length;k++)sets.push([i,j,k]);}}
  for(const speed of [.18,.24])for(const R of [5,10])for(const age of [0,30,60,120]){
   const table=es.map(e=>({stationary:(dist(origin,e.xyz)-R)/speed-age,paths:retreat.map(q=>budget(origin,q.xyz,e.xyz,w.swim,speed,R,age))}));
   for(const set of sets){
    const stationary=Math.min(...set.map(i=>table[i].stationary));
    const paths=retreat.map((q,k)=>Math.min(...set.map(i=>table[i].paths[k])));
    const best=Math.max(...paths);if(best>stationary+eps)throw Error("path bound");
    const t=[0,w.pre+w.post,w.pre+w.repeat+w.post,w.pre+2*w.repeat+w.post];
    const fits=t.map(x=>x+eps<best),s1=t[1]+eps<stationary,s2=t[2]+eps<stationary;
    const record=(o)=>{o.n++;if(fits[0])o.exitNow++;if(fits[1])o.one++;if(fits[2])o.two++;if(fits[3])o.three++;if(s1)o.stationaryOne++;if(s2)o.stationaryTwo++;if(s1&&!fits[1])o.stationaryOnlyOne++;if(s2&&!fits[2])o.stationaryOnlyTwo++};
    for(const o of [stats.total,stats.byUnknown[set.length],stats.byAge[age],stats.byWeapon[c.weapon],local])record(o);
    if(s2&&!fits[2]&&fits[1]&&!examples.pathChangesDecision)examples.pathChangesDecision={card:c.id,weapon:c.weapon,enemies:set.map(i=>es[i].id),age,speed,R,stationary,paths,best,departure:t};
   }
  }
  rows.push(local);
 }
 return {stats,rows,examples,tests:tests.length};
}
function sensor(){
 const rows=[];for(const [weapon,cost] of [["EX",11.7],["SC",8.6]])for(const ink of [40,55,70,85,100])for(const shots of [1,2,3,4])for(const reserve of [5,10,15])for(const infoF of [15,30,60])for(const deadline of [30,60,90]){
 const direct=ink+1e-8>=shots*cost+reserve,withSensor=ink+1e-8>=45+shots*cost+reserve,time=infoF<deadline;
 rows.push({weapon,ink,shots,reserve,infoF,deadline,direct,withSensor,time,status:!direct?"DIRECT_BUDGET_INSUFFICIENT":!withSensor?"SENSOR_DISPLACES_REQUIRED_SHOTS":!time?"INFO_TOO_LATE":"SENSOR_BUDGET_AND_INFO_TIME_FIT"});
 }
 return {total:rows.length,counts:rows.reduce((o,x)=>(o[x.status]=(o[x.status]||0)+1,o),{}),rows};
}
const load=n=>JSON.parse(fs.readFileSync(path.join(__dirname,"../research",n),"utf8"));
console.log(JSON.stringify({geometry:analyze(load("position-choice-v33.json"),load("landmark-analysis-v31-clam.json")),sensor:sensor()},null,2));
