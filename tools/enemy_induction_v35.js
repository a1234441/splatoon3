// v35 conditional route timing and direct damage, node tools/enemy_induction_v35.js
const fs=require("node:fs"),path=require("node:path");
function analyze(data){
 const stats={teams:0,multi:0,scenarios:0,oneCanDelay:0,oneDelay30:0,oneDelay60:0,oneNoDelay:0,twoCanDelay:0,twoDelay30:0,twoDelay60:0,twoAdds30:0,fastestOnlySuboptimal:0,byWeapon:{EX:{n:0,one30:0,two30:0,twoAdds30:0},SC:{n:0,one30:0,two30:0,twoAdds30:0}}};
 const rows=[],examples={};
 function evaluate(routes,blocks){return Math.min(...routes.map((p,i)=>{let t=p.arrival;for(const [a,b] of (blocks[i]||[]).sort((a,b)=>a[0]-b[0]))if(t>=a&&t<b)t=b;return t+p.tail}))}
 const tests=[
 [evaluate([{arrival:20,tail:20}],{0:[[30,90]]}),40],
 [evaluate([{arrival:40,tail:20}],{0:[[30,90]]}),110],
 [evaluate([{arrival:90,tail:20}],{0:[[30,90]]}),110],
 [evaluate([{arrival:40,tail:20},{arrival:50,tail:20}],{0:[[30,90]]}),70],
 [evaluate([{arrival:40,tail:20}],{0:[[30,60],[55,90]]}),110],
 [evaluate([{arrival:40,tail:20}],{0:[[30,60],[65,90]]}),80]
 ];if(tests.some(([a,b])=>a!==b))throw Error("tests");
 for(const team of data.rainmaker.rows){
  stats.teams++;
  if(team.alternatives.length<2)continue;
  stats.multi++;
  const local={layout:team.layout,team:team.team,stage:team.stage,routes:team.alternatives.length,scenarios:0,one30:0,two30:0,twoAdds30:0};
  for(const speed of [.16,.20,.24])for(const impact of [30,60,90])for(const duration of [30,60,120])for(const weapon of ["EX","SC"]){
   const routes=team.alternatives.map(p=>({id:p.index,arrival:p.startToCPHorizontal/speed,tail:p.cpToGoalHorizontal/speed}));
   const baseline=evaluate(routes,{});const shortest=routes.map(p=>p.arrival+p.tail).indexOf(baseline);
   const interval=[impact,impact+duration];const repeat=weapon==="EX"?55:38;
   const one=routes.map((_,i)=>evaluate(routes,{[i]:[interval]}));
   const two=[];for(let i=0;i<routes.length;i++)for(let k=0;k<routes.length;k++){
    const blocks={[i]:[interval]};(blocks[k]??=[]).push([impact+repeat,impact+repeat+duration]);two.push({i,k,finish:evaluate(routes,blocks)});
   }
   const best1=Math.max(...one)-baseline,best2=Math.max(...two.map(x=>x.finish))-baseline;
   if(best1<-1e-7||best2<-1e-7||best2+1e-7<best1)throw Error("monotonic");
   const eps=1e-7,adds=best2-best1>=30-eps;
   stats.scenarios++;local.scenarios++;const w=stats.byWeapon[weapon];w.n++;
   if(best1>eps)stats.oneCanDelay++;else stats.oneNoDelay++;
   if(best1>=30-eps){stats.oneDelay30++;local.one30++;w.one30++}
   if(best1>=60-eps)stats.oneDelay60++;
   if(best2>eps)stats.twoCanDelay++;
   if(best2>=30-eps){stats.twoDelay30++;local.two30++;w.two30++}
   if(best2>=60-eps)stats.twoDelay60++;
   if(adds){stats.twoAdds30++;local.twoAdds30++;w.twoAdds30++;}
   const ex={layout:team.layout,team:team.team,weapon,speed,impact,duration,routes,baseline,one,best1,best2,bestTwo:two.filter(x=>Math.abs(x.finish-(baseline+best2))<eps)};
   if(Math.max(...one)>one[shortest]+eps){stats.fastestOnlySuboptimal++;examples.nonFastest??=ex;}
   if(best1<eps&&best2>=30-eps)examples.twoOnly??=ex;
   if(best1>=30-eps)examples.one??=ex;
  }
  rows.push(local);
 }
 return {stats,rows,examples,tests:tests.length};
}
function damage(){
 const data={EX:{hits:[35,55,90],pre:16,repeat:55,cost:11.7},SC:{hits:[38,52,76],pre:12,repeat:38,cost:8.6}};
 const rows=[];for(const [weapon,d] of Object.entries(data))for(const hp of [10,35,38,45,52,55,76,90,100])for(const hit of d.hits)for(const flight of [15,30,45])for(const deadline of [30,60,90,120,180]){
  const shots=Math.ceil(hp/hit),impact=d.pre+(shots-1)*d.repeat+flight,ink=shots*d.cost;
  rows.push({weapon,hp,hit,flight,deadline,shots,impact,ink:Math.round(ink*10)/10,fits:impact<deadline});
 }
 return {total:rows.length,conditionalFits:rows.filter(x=>x.fits).length,rows};
}
const source=JSON.parse(fs.readFileSync(path.join(__dirname,"../research/objective-timing-v32.json"),"utf8"));
console.log(JSON.stringify({route:analyze(source),damage:damage()},null,2));
