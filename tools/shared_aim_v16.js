// Discrete common launch-angle screen; not a player hitbox or engine simulation.
const {makePhysics}=require("./projectile_physics_v16.js");
const {intersectsPrism}=require("./partial_bunker_screen_v14.js");
const variants=["ground","air"].flatMap(stance=>[false,true].map(brake=>makePhysics({stance,brake})));
const offsets=[.75,1.2,1.8];
function sharedAim(w,A,B,marks,{step=.25,maxF=45,tolerances=[.25,.5,1]}={}){
 const dx=B[0]-A[0],dz=B[2]-A[2],distance=Math.hypot(dx,dz);
 if(distance<=0)throw Error("positive horizontal distance required");
 const rad=variants[0].P[w].fieldRadius;
 const boxes=marks.map(m=>{const xs=m.solid.outline.map(p=>p[0]),zs=m.solid.outline.map(p=>p[1]),l=Math.min(...xs)-rad,h=Math.max(...xs)+rad,b=Math.min(...zs)-rad,t=Math.max(...zs)+rad;return {...m,solid:{outline:[[l,b],[h,b],[h,t],[l,t]],bottom:m.solid.bottom-rad,top:m.solid.top+rad}}});
 const cs=variants.map(v=>v.coefficients(w,maxF));
 const toWorld=p=>[A[0]+p.x*dx/distance,A[1]+p.y,A[2]+p.x*dz/distance];
 const passed=tolerances.map(t=>({tolerance:t,angles:[],best:null}));
 let tested=0;
 for(let k=Math.ceil(-30/step);k<=Math.floor(45/step);k++){
  const angle=k*step,r=angle*Math.PI/180,c=Math.cos(r),s=Math.sin(r);
  const traces=cs.map(co=>{const i=co.findIndex(p=>p.A*c>=distance);if(i<1)return null;const a=co[i-1],b=co[i],q=(distance/c-a.A)/(b.A-a.A),y=(a.A+q*(b.A-a.A))*s-(a.D+q*(b.D-a.D));return {f:i-1+q,error:A[1]+y-B[1],pts:[...co.slice(0,i).map(p=>toWorld({x:p.A*c,y:p.A*s-p.D})),toWorld({x:distance,y})]};});
  tested++;
  if(traces.some(t=>!t))continue;
  const maxError=Math.max(...traces.map(t=>Math.abs(t.error)));
  if(maxError>Math.max(...tolerances)+1e-9)continue;
  if(traces.some(t=>boxes.some(m=>t.pts.slice(1).some((p,i)=>intersectsPrism(t.pts[i],p,m)))))continue;
  for(const z of passed){if(maxError<=z.tolerance+1e-9){z.angles.push(angle);if(!z.best||maxError<z.best.maxError)z.best={angle,maxError,flights:traces.map(t=>t.f),verticalErrors:traces.map(t=>t.error)};}}
 }
 return {tested,step,passed:passed.map(z=>({tolerance:z.tolerance,angleCount:z.angles.length,angleSamples:z.angles,best:z.best}))};
}
module.exports={sharedAim};
