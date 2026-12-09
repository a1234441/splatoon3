// Partial line/prism intersection model for the explicitly listed bunker solids.
// NOT an in-game collision or safety oracle. No source geometry embedded.
const EPS=1e-8;
const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
function onSegment(p,a,b){
  const u=sub(b,a),v=sub(p,a);
  if(dot(u,u)<EPS*EPS)return Math.hypot(...v)<=EPS;
  return Math.abs(cross(u,v))<=EPS*Math.max(1,Math.hypot(...u))&&dot(v,u)>=-EPS&&dot(sub(p,b),u)<=EPS;
}
function inPolygon(p,poly){
  let inside=false;
  for(let i=0;i<poly.length;i++){
    const a=poly[i],b=poly[(i+1)%poly.length];
    if(onSegment(p,a,b))return true;
    if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])inside=!inside;
  }
  return inside;
}
function segmentsIntersect(a,b,c,d){
  const u=sub(b,a),v=sub(d,c);
  const f=cross(u,sub(c,a)),g=cross(u,sub(d,a)),h=cross(v,sub(a,c)),i=cross(v,sub(b,c));
  return ((f>EPS&&g<-EPS||f<-EPS&&g>EPS)&&(h>EPS&&i<-EPS||h<-EPS&&i>EPS))||
    onSegment(c,a,b)||onSegment(d,a,b)||onSegment(a,c,d)||onSegment(b,c,d);
}
function intersectsPrism(a,b,mark){
  const s=mark.solid;
  if(!s||!Array.isArray(s.outline)||s.outline.length<3||s.bottom>s.top)throw Error("invalid prism");
  const local=p=>{const x=p[0]-mark.at[0],z=p[2]-mark.at[2],c=Math.cos(mark.yaw),t=Math.sin(mark.yaw);return [c*x-t*z,p[1]-mark.at[1],t*x+c*z];};
  const A=local(a),B=local(b),dy=B[1]-A[1];
  let lo=0,hi=1;
  if(Math.abs(dy)<EPS){if(A[1]<s.bottom-EPS||A[1]>s.top+EPS)return false;}
  else {const t0=(s.bottom-A[1])/dy,t1=(s.top-A[1])/dy;lo=Math.max(0,Math.min(t0,t1));hi=Math.min(1,Math.max(t0,t1));if(lo>hi+EPS)return false;}
  const at=t=>[A[0]+(B[0]-A[0])*t,A[2]+(B[2]-A[2])*t];
  const p=at(lo),q=at(hi),poly=s.outline;
  if(inPolygon(p,poly)||inPolygon(q,poly))return true;
  return poly.some((r,i)=>segmentsIntersect(p,q,r,poly[(i+1)%poly.length]));
}
function screenClamPairs(j,maxGap=40,offsets=[0.75,1.2,1.8]){
  const ps=j.clams.spawns,marks=j.marks.map((m,i)=>({m,i})).filter(x=>x.m.kind==="bunker"&&x.m.solid);
  const pairs=[];
  for(let a=0;a<ps.length;a++)for(let b=a+1;b<ps.length;b++){
    const p=ps[a],q=ps[b],horizontal=Math.hypot(p[0]-q[0],p[2]-q[2]);
    if(horizontal>maxGap)continue;
    const results=offsets.map(y=>{const A=[p[0],p[1]+y,p[2]],B=[q[0],q[1]+y,q[2]];
      return marks.filter(x=>intersectsPrism(A,B,x.m)).map(x=>x.i);});
    pairs.push({a,b,horizontal:Math.round(horizontal*1000)/1000,deltaY:q[1]-p[1],bunkersByOffset:results});
  }
  return {pairs,markCount:marks.length,offsets,maxGap};
}
module.exports={intersectsPrism,screenClamPairs};
