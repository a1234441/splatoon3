// Conditional branch checker: hypothetical inputs only, not a game engine or learned win-rate model.
function evaluate(a,critical=false){
 const val=x=>Array.isArray(x)&&x.length===2&&x.every(v=>Number.isFinite(v)&&v>=0)&&x[0]<=x[1];
 const before=(x,y,inclusive=false)=>!val(x)||!val(y)?null:(inclusive?x[1]<=y[0]:x[1]<y[0])?true:(inclusive?x[0]>y[1]:x[0]>=y[1])?false:null;
 const all=x=>x.every(v=>v===true)?true:x.some(v=>v===false)?false:null;
 const or=(a,b)=>a===true||b===true?true:a===false&&b===false?false:null;
 if(!["EX","SC"].includes(a.weapon)||!Number.isInteger(a.shots)||a.shots<0)throw Error("invalid weapon/shots");
 const cost=(a.weapon==="EX"?11.7:8.6)*a.shots+(a.sensor?45:0);
 const ink=Number.isFinite(a.ink)&&Number.isFinite(a.reserve)&&a.ink>=0&&a.ink<=100&&a.reserve>=0?a.ink+1e-8>=cost+a.reserve:null;
 const branchNames=["focus","ignore","other"];
 const branches=branchNames.map(id=>{
  const b=a.responses?.[id];if(!b)return {id,stop:null,productive:null,survive:null};
  const effect=a.feasible===true&&ink===true?b.effectCertain===true?true:b.effectCertain===false?false:null:a.feasible===false||ink===false?false:null;
  const direct=effect===false||b.direct===false?false:effect===true&&b.direct===true?true:null;
  const ally=b.allyCanAct===false||b.allyGain===false?false:effect===true&&b.allyCanAct===true&&b.allyGain===true?true:null;
  const timing=before(b.effectTime,b.deadline,true);
  const stop=b.stopsLoss===false||effect===false||timing===false?false:b.stopsLoss===true&&effect===true&&timing===true?true:null;
  // A killed threat may already have fired. Do not infer exit safety from damage or kill.
  let survive=null;
  if(Array.isArray(b.threats)&&b.coverage===true&&val(b.exitTime))survive=all(b.threats.map(t=>before(b.exitTime,t.time)));
  else if(Array.isArray(b.threats)&&b.threats.some(t=>before(b.exitTime,t.time)===false))survive=false;
  return {id,stop,productive:or(direct,ally),survive};
 });
 const robustStop=all(branches.map(b=>b.stop)),robustProductive=all(branches.map(b=>b.productive)),robustSurvival=all(branches.map(b=>b.survive));
 const anyGain=branches.some(b=>b.productive===true);
 let status;
 if(a.feasible===false||ink===false)status="INFEASIBLE";
 else if(critical&&robustStop===true)status=robustSurvival===true?"STOP_AND_SURVIVE":"EMERGENCY_STOP_CANDIDATE";
 else if(critical)status="STOP_UNCONFIRMED";
 else if(robustSurvival===true&&robustProductive===true)status="ROBUST_PRODUCTIVE_IN_MODEL";
 else if(robustSurvival===true&&anyGain)status="CONDITIONAL_GAIN";
 else if(robustSurvival===true&&branches.every(b=>b.productive===false))status="NO_MODELED_GAIN";
 else if(robustSurvival===false)status="EXPOSED_OR_TRADE";
 else status="UNKNOWN";
 return {status,cost,ink,robustStop,robustProductive,robustSurvival,branches};
}

function shotWindow(w,k,f){const p=w==="EX"?[16,55]:[12,38];return [p[0]+(k-1)*p[1]+f[0],p[0]+(k-1)*p[1]+f[1]];}
module.exports={evaluate,shotWindow};
