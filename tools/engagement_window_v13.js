// Conditional calculator. No real-game safety claim.
function evaluateWindow(x){
 const valid=v=>Array.isArray(v)&&v.length===2&&v.every(a=>Number.isFinite(a)&&a>=0)&&v[0]<=v[1];
 const W={EX:{pre:16,repeat:55,cost:11.7},SC:{pre:12,repeat:38,cost:8.6}}[x.weapon];
 if(!W||!Number.isInteger(x.shots)||x.shots<1||!valid(x.flight)||!valid(x.targetHp)||!valid(x.damagePerHit)||!valid(x.ink)||!valid(x.reserve))throw Error("invalid input");
 const endLaunch=W.pre+(x.shots-1)*W.repeat;
 const hit=[endLaunch+x.flight[0],endLaunch+x.flight[1]];
 const inkNeed=[x.shots*W.cost+x.reserve[0],x.shots*W.cost+x.reserve[1]];
 const ink=x.ink[0]+1e-8>=inkNeed[1]?"ENOUGH":x.ink[1]+1e-8<inkNeed[0]?"INSUFFICIENT":"UNKNOWN";
 const damage=x.shots*x.damagePerHit[0]>=x.targetHp[1]?"SUFFICIENT_IF_ALL_HIT":x.shots*x.damagePerHit[1]<x.targetHp[0]?"INSUFFICIENT":"UNKNOWN";
 let threat=null;
 // Distance to the set of threatening positions, not distance to the enemy body.
 // Stationary self, ordinary bounded-speed enemy locomotion only. Already threatening -> 0.
 if(x.ordinaryOnly===true&&valid(x.enemyToThreatSet)&&Number.isFinite(x.enemySpeedMax)&&x.enemySpeedMax>0)threat=x.enemyToThreatSet[0]/x.enemySpeedMax;
 const finish=threat===null?"UNKNOWN":hit[1]<threat?"BEFORE_EARLIEST_MODELED_THREAT":"NOT_CERTIFIED";
 let exit=null;
 if(valid(x.exitDelayAfterLastLaunch)&&valid(x.exitTravelTime))exit=[endLaunch+x.exitDelayAfterLastLaunch[0]+x.exitTravelTime[0],endLaunch+x.exitDelayAfterLastLaunch[1]+x.exitTravelTime[1]];
 // During departure the threat set changes, so require independent route-wide deadline.
 const escape=exit&&valid(x.routeThreatDeadline)&&x.routeCoverageComplete===true?(exit[1]<x.routeThreatDeadline[0]?"BEFORE_ALL_MODELED_ROUTE_THREATS":"NOT_CERTIFIED"):"UNKNOWN";
 // Never label safe, even if static checks pass.
 return {endLaunch,hit,inkNeed,ink,damage,earliestThreatLowerBound:threat,finish,exit,escape,
  status:ink==="INSUFFICIENT"||damage==="INSUFFICIENT"?"REJECT_THIS_SEQUENCE":ink==="ENOUGH"&&damage==="SUFFICIENT_IF_ALL_HIT"&&finish==="BEFORE_EARLIEST_MODELED_THREAT"&&escape==="BEFORE_ALL_MODELED_ROUTE_THREATS"&&x.hitFeasibilityCertified===true?"CONDITIONALLY_FEASIBLE":"UNKNOWN_OR_CHANGE_SEQUENCE"};
}
module.exports={evaluateWindow};
