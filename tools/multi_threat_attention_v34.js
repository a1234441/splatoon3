// v34 conditional models; node tools/multi_threat_attention_v34.js
const fs=require("node:fs");const path=require("node:path");
function evaluate(j){
 const eps=.01,deadlines=[30,60,90];
 const empty=()=>Object.fromEntries(deadlines.map(d=>[d,{improvesWorst:0,bothOutside:0,pathOutside:0}]));
 const stats={pairs:0,positionComparisons:0,excludedScenarios:0,all4Alternatives:0,baselineBothOutside:0,anyAll4ImprovesWorst:0,anyAll4ImprovesBoth:0,anyAll4Outside:0,anyAll4OutsideFromInside:0,anySingleImprovementButWorstWorse:0,endpointOutsideButPathIntersects:0,deadline:empty()};
 const rows=[],examples={};
 function chord(a,b,d,R){if(d===0)return a-R;const t=Math.max(0,Math.min(1,(a*a+d*d-b*b)/(2*d*d)));return Math.sqrt(Math.max(0,(1-t)*a*a+t*b*b-t*(1-t)*d*d))-R}
 for(const c of j.rows){
  const ids=c.id.split(":")[1].split("->"),ss=c.scenarios.filter(s=>!ids.includes(s.enemyReference)),local={id:c.id,pairs:0,improvesWorst:0,improvesBoth:0,outside:0,tradeoff:0,pathConflict:0,deadline:empty()};
  stats.excludedScenarios+=c.scenarios.length-ss.length;stats.all4Alternatives+=c.positions.slice(1).filter(p=>p.arc.pass===4).length;
  for(let i=0;i<ss.length;i++)for(let k=i+1;k<ss.length;k++){
   const a=ss[i],b=ss[k];if(a.enemyReference===b.enemyReference)continue;
   stats.pairs++;local.pairs++;stats.positionComparisons+=c.positions.length;
   const old=[a.values[0].enemyGap,b.values[0].enemyGap],oldMin=Math.min(...old);
   if(oldMin>eps)stats.baselineBothOutside++;
   const candidates=c.positions.slice(1).filter(p=>p.arc.pass===4).map(p=>{
    const ia=c.positions.indexOf(p),gaps=[a.values[ia].enemyGap,b.values[ia].enemyGap],d=Math.hypot(p.xyz[0]-c.positions[0].xyz[0],p.xyz[2]-c.positions[0].xyz[2]);
    const path=Math.min(...[a,b].map((s,h)=>chord(old[h]+s.assumedNominalHorizontalRange,gaps[h]+s.assumedNominalHorizontalRange,d,s.assumedNominalHorizontalRange)));
    return {id:p.id,gaps,min:Math.min(...gaps),path,moveF:p.moveF,improveWorst:Math.min(...gaps)>oldMin+eps,improveBoth:gaps.every((x,h)=>x>old[h]+eps),tradeoff:gaps.some((x,h)=>x>old[h]+eps)&&Math.min(...gaps)<oldMin-eps};
   });
   const any=fn=>candidates.some(fn),ex={card:c.id,enemies:[a,b].map(s=>[s.enemyReference,s.assumedNominalHorizontalRange]),old,candidates};
   if(any(p=>p.improveWorst)){stats.anyAll4ImprovesWorst++;local.improvesWorst++}
   if(any(p=>p.improveBoth)){stats.anyAll4ImprovesBoth++;local.improvesBoth++}
   if(any(p=>p.min>eps)){stats.anyAll4Outside++;local.outside++;if(oldMin<=eps)stats.anyAll4OutsideFromInside++}
   if(any(p=>p.tradeoff)){stats.anySingleImprovementButWorstWorse++;local.tradeoff++;examples.tradeoff??=ex}
   if(oldMin>eps&&any(p=>p.min>eps&&p.path< -eps)){stats.endpointOutsideButPathIntersects++;local.pathConflict++;examples.pathConflict??=ex}
   for(const d of deadlines)for(const [key,fn] of [["improvesWorst",p=>p.improveWorst],["bothOutside",p=>p.min>eps],["pathOutside",p=>p.min>eps&&p.path>eps]])if(any(p=>p.moveF<=d&&fn(p))){stats.deadline[d][key]++;local.deadline[d][key]++}
   if(oldMin<=eps&&any(p=>p.min>eps))examples.outside??=ex;
  }
  rows.push(local);
 }
 if(Math.abs(chord(5,5,10,2)+2)>1e-9||Math.abs(chord(5,5,6,2)-2)>1e-9||chord(5,7,0,2)!==3)throw Error("chord tests");
 return {stats,rows,examples};
}
function attention(){
 // All times are illustrative frames, not estimates. A guard window requires an actual loss of guard access, not orientation alone.
 const rows=[];let feasible=0;
 for(const enemyResponse of ["IGNORE","TRACK_ONLY","GUARD_LOST","RETREAT_GUARD_LOST"])
 for(const otherGuard of [false,true])
 for(const allyReady of [0,30,60])
 for(const actionF of [15,30,60])
 for(const windowF of [30,60,90])
 for(const selfEscapeF of [15,45,75])
 for(const threatF of [30,60,90]){
  const guardLost=enemyResponse.endsWith("GUARD_LOST");
  const canConvert=guardLost&&!otherGuard&&allyReady+actionF<windowF&&selfEscapeF<threatF;
  const decision=selfEscapeF>=threatF?"ABORT_EXPOSURE":!guardLost?"DIRECT_EFFECT_OR_REPOSITION":otherGuard?"OTHER_GUARD_REMAINS":allyReady+actionF>=windowF?"ALLY_WINDOW_MISSED":"CONVERSION_CANDIDATE";
  if(canConvert)feasible++;rows.push({enemyResponse,otherGuard,allyReady,actionF,windowF,selfEscapeF,threatF,canConvert,decision});
 }
 const counts={};for(const row of rows)counts[row.decision]=(counts[row.decision]||0)+1;
 if(rows.some(x=>x.canConvert!==(x.decision==="CONVERSION_CANDIDATE")))throw Error("decision mismatch");
 return {scope:"Synthetic equal-weight grid. Counts are not empirical rates. A guard lost flag means target protection is actually unavailable for the assumed interval; tracking only does not imply it. Self escape strict deadline; ally effect strict window. Other guard flag means unmitigated interference.",total:rows.length,feasible,counts,rows};
}
const data=JSON.parse(fs.readFileSync(path.join(__dirname,"../research/position-choice-v33.json"),"utf8"));
console.log(JSON.stringify({source:"position-choice-v33.json",...evaluate(data),attention:attention()},null,2));
module.exports={evaluate,attention};
