// v15 partial geometry: v9 trajectories; v14 prism intersection. No in-game validity guarantee.
function makeModel(projectile,prism){
 const round=x=>Math.round(x*1000)/1000;
 function expandedBox(m,r){
  const xs=m.solid.outline.map(p=>p[0]),zs=m.solid.outline.map(p=>p[1]);const l=Math.min(...xs)-r,h=Math.max(...xs)+r,b=Math.min(...zs)-r,t=Math.max(...zs)+r;
  return {...m,solid:{outline:[[l,b],[h,b],[h,t],[l,t]],bottom:m.solid.bottom-r,top:m.solid.top+r}};
 }
 function solvePair(w,p,q,marks,offset=1.2,targetOffset=offset){
  const A=[p[0],p[1]+offset,p[2]],B=[q[0],q[1]+targetOffset,q[2]],dx=B[0]-A[0],dz=B[2]-A[2],d=Math.hypot(dx,dz);
  if(d<1e-7)return {status:"VERTICAL_NOT_MODELED"};
  const direct=marks.filter(m=>prism.intersectsPrism(A,B,m)).map(m=>m.index);
  const rad=projectile.P[w].fieldRadius,boxes=marks.map(m=>expandedBox(m,rad));
  const roots=projectile.solve(w,d,B[1]-A[1]).map(s=>{
   const path=projectile.path(w,s.angle,Math.ceil(s.flightFrames));
   const world=p=>[A[0]+p.x*dx/d,A[1]+p.y,A[2]+p.x*dz/d];
   let pts=path.filter(p=>p.t<s.flightFrames).map(world);pts.push(world(projectile.atTime(path,s.flightFrames)));
   const hits=(ms)=>ms.filter(m=>pts.slice(1).some((p,i)=>prism.intersectsPrism(pts[i],p,m))).map(m=>m.index);
   const centerHits=hits(marks),boxHits=hits(boxes);
   return {angle:round(s.angle),flight:round(s.flightFrames),inputToImpact:round(s.inputFrames),centerHits,expandedBoxHits:boxHits,clearOfListedExpandedBoxes:boxHits.length===0,within45F45deg:s.flightFrames<=45&&Math.abs(s.angle)<=45,within60F60deg:s.flightFrames<=60&&Math.abs(s.angle)<=60,peakAboveMuzzle:round(Math.max(...pts.map(p=>p[1]-A[1]))),pointError:s.residual};
  });
  const clear=roots.filter(s=>s.clearOfListedExpandedBoxes);
  return {distance:round(d),deltaY:round(B[1]-A[1]),offset,targetOffset,direct,roots,fastestClear:clear[0]??null,status:!roots.length?"NO_CENTER_ROOT_IN_MODEL":!clear.length?"NO_ROOT_CLEAR_OF_EXPANDED_BOXES":direct.length?"STRAIGHT_BLOCKED_CURVE_BOX_CLEAR":"CURVE_BOX_CLEAR_STRAIGHT_NOT_BLOCKED"};
 }
 return {solvePair,expandedBox};
}
module.exports=makeModel(require('./projectile_model_v9.js'),require('./partial_bunker_screen_v14.js'));

module.exports.makeModel=makeModel;
