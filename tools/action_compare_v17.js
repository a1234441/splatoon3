// Conditional action comparison on matched scenario IDs. No probabilities or learned win rates.
// Each outcome is evaluated at the same explicit horizon. No kill/hate double counting.
const METRICS=["ownBestCountGain","enemyBestCountPrevention","selfAvailableF","allyAvailableF","inkRemaining"];
const RANK={LOSS:0,ONGOING:1,WIN:2};
function interval(x){return Array.isArray(x)&&x.length===2&&x.every(Number.isFinite)&&x[0]<=x[1];}
function validateAction(a,scenarios,horizon){
 if(!a||typeof a.id!=="string"||!a.id||a.horizon!==horizon||!a.byScenario)throw Error("invalid action or horizon mismatch");
 if(Object.keys(a.byScenario).length!==scenarios.length||scenarios.some(s=>!Object.hasOwn(a.byScenario,s)))throw Error("scenario mismatch");
 for(const s of scenarios){const x=a.byScenario[s];if(!x||!["YES","NO","UNKNOWN"].includes(x.feasible)||!Array.isArray(x.terminal)||!x.terminal.length||x.terminal.some(y=>!Object.hasOwn(RANK,y)))throw Error("invalid outcome");
  for(const k of METRICS){const q=x.metrics?.[k];if(q!=null&&(!interval(q)||q[0]<0||q[1]>(k.endsWith("AvailableF")?(k==="allyAvailableF"?3*horizon:horizon):100)))throw Error("invalid metric "+k);}
 }
}
function outcomeCompare(a,b){
 if(a.feasible!=="YES"||b.feasible!=="YES")return {noWorse:false,strict:false,reason:"feasibility not confirmed"};
 let all=true,strict=true;
 for(const x of a.terminal)for(const y of b.terminal){
  if(RANK[x]>RANK[y])continue;
  if(RANK[x]<RANK[y]){all=false;strict=false;continue;}
  if(x!=="ONGOING"){strict=false;continue;}
  const known=METRICS.every(k=>interval(a.metrics?.[k])&&interval(b.metrics?.[k]));
  if(!known||!METRICS.every(k=>a.metrics[k][0]>=b.metrics[k][1])){all=false;strict=false;continue;}
  if(!METRICS.some(k=>a.metrics[k][0]>b.metrics[k][1]))strict=false;
 }
 return {noWorse:all,strict:all&&strict,reason:all?"componentwise interval comparison":"unresolved or tradeoff"};
}
function compareActions(actions,scenarios,horizon){
 if(!Number.isFinite(horizon)||horizon<=0||!Array.isArray(scenarios)||!scenarios.length||new Set(scenarios).size!==scenarios.length||new Set(actions.map(a=>a.id)).size!==actions.length)throw Error("invalid scenario/horizon");
 actions.forEach(a=>validateAction(a,scenarios,horizon));
 const comparisons=[];
 for(const a of actions)for(const b of actions){if(a===b)continue;const per=scenarios.map(s=>({scenario:s,...outcomeCompare(a.byScenario[s],b.byScenario[s])}));comparisons.push({a:a.id,b:b.id,per,dominates:per.every(x=>x.noWorse)&&per.some(x=>x.strict)});}
 const rejected=actions.filter(a=>scenarios.every(s=>a.byScenario[s].feasible==="NO")).map(a=>a.id);
 const dominated=actions.filter(a=>comparisons.some(c=>c.b===a.id&&c.dominates)).map(a=>a.id);
 return {rejected,dominated,remaining:actions.filter(a=>!rejected.includes(a.id)&&!dominated.includes(a.id)).map(a=>a.id),comparisons};
}
// Ally opportunity is assessed as a necessary timing test, not an assumed objective gain.
function allyWindow({release,expiry,allyReady,allyDuration}){
 if(![release,expiry,allyReady,allyDuration].every(interval))return "UNKNOWN";
 const latestStart=Math.max(release[1],allyReady[1]),earliestStart=Math.max(release[0],allyReady[0]);
 if(latestStart+allyDuration[1]<=expiry[0])return "TIMING_FITS";
 if(earliestStart+allyDuration[0]>expiry[1])return "TIMING_MISSES";
 return "UNKNOWN";
}
// Effect timing: input/release must precede incapacity; later impact only if persistence verified.
function effectWindow({release,impact,incapacity,deadline,persistsAfterRelease}){
 if(![release,impact,incapacity,deadline].every(interval))return "UNKNOWN";
 if(release[0]>impact[1])return "INCONSISTENT";
 if(release[0]>=incapacity[1]||impact[0]>deadline[1])return "MISSES";
 if(release[1]<=impact[0]&&release[1]<incapacity[0]&&impact[1]<=deadline[0]&&(impact[1]<incapacity[0]||persistsAfterRelease===true))return "TIMING_FITS";
 return "UNKNOWN";
}
module.exports={compareActions,allyWindow,effectWindow,METRICS};
