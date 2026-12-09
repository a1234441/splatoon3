// v9 approximate projectile center trajectory; no game engine.
// Units: internal m, frame. Stationary shooter, no ground except explicitly supplied cross section. Root search is not exhaustive.
const P={
  "EX": {
    "v": 2,
    "B": 8,
    "G": 0.12,
    "H": 0.05,
    "fieldRadius": 0.25,
    "playerRadius": 0.435,
    "pre": 16,
    "repeat": 55,
    "postParam": 22,
    "walk": 0.045,
    "ink": 0.117,
    "baseDistance": 20.7,
    "blastRadius": 2.87
  },
  "SC": {
    "v": 1.4737,
    "B": 5,
    "G": 0.16,
    "H": 0.06,
    "fieldRadius": 0.1,
    "playerRadius": 0.285,
    "pre": 12,
    "repeat": 38,
    "postParam": 10,
    "walk": 0.07,
    "ink": 0.086,
    "baseDistance": 14.5,
    "swirlPlayerRadius": 0.59
  }
};
function path(w,deg,n=180){
 const p=P[w],a=deg*Math.PI/180;
 let x=0,y=0,vx=p.v*Math.cos(a),vy=p.v*Math.sin(a);
 const pts=[{x,y,t:0}];
 for(let t=1;t<=n;t++){if(t>p.B){vx*=1-p.G;vy=vy*(1-p.G)-p.H;}x+=vx;y+=vy;pts.push({x,y,t});}
 return pts;
}

function atX(pts,x){
 if(x<0)return null;if(x===0)return pts[0];
 for(let i=1;i<pts.length;i++){let a=pts[i-1],b=pts[i];if(a.x<=x&&x<=b.x&&b.x>a.x){let q=(x-a.x)/(b.x-a.x);return {x,y:a.y+(b.y-a.y)*q,t:a.t+q};}}
 return null;
}

function clearance(pts,wall,rad){
 const a=atX(pts,wall.start),b=atX(pts,wall.end);if(!a||!b)return null;
 const ys=[a.y,b.y,...pts.filter(p=>p.x>wall.start&&p.x<wall.end).map(p=>p.y)];
 return Math.min(...ys)-wall.top-rad;
}

function solve(w,x,y,walls=[],lo=-30,hi=75){
 let result=[],prev=null;
 const f=a=>{const v=atX(path(w,a),x);return v?{a,f:v.y-y,t:v.t}:null;};
 for(let deg=lo;deg<=hi+1e-8;deg+=.25){
 let cur=f(deg);if(cur&&Math.abs(cur.f)<1e-8)result.push(cur);
 if(prev&&cur&&prev.f*cur.f<0){
 let l=prev,r=cur;
 for(let i=0;i<45;i++){let m=f((l.a+r.a)/2);if(!m)break;if(l.f*m.f<=0)r=m;else l=m;}
 const root=f((l.a+r.a)/2);if(root&&Math.abs(root.f)<1e-5)result.push(root);
 }
 prev=cur;
 }
 return result.filter((a,i)=>i===0||Math.abs(a.a-result[i-1].a)>1e-4).map(a=>{
 const pts=path(w,a.a);
 const margins=walls.map(b=>clearance(pts,b,P[w].fieldRadius));
 return {angle:a.a,flightFrames:a.t,inputFrames:P[w].pre+a.t,residual:a.f,clearances:margins,clearanceModel:margins.every(m=>m!==null&&m>0)};
 });
}

function earliest(w,n,f){return P[w].pre+(n-1)*P[w].repeat+f;}

function maxShots(w,deadline,flight,margin=0){let a=deadline-flight-margin-P[w].pre;return a<0?0:1+Math.floor(a/P[w].repeat);}
module.exports={P,path,atX,clearance,solve,earliest,maxShots};
