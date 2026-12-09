// v9 projectile center approximation; no game engine. Units internal m/frame. Analytic roots per interpolated frame, no terrain except explicit cross sections.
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
function coefficients(w,n=180){const p=P[w];let A=0,D=0,u=p.v,g=0;const a=[{A,D,t:0}];for(let t=1;t<=n;t++){if(t>p.B){u*=1-p.G;g=g*(1-p.G)+p.H;}A+=u;D+=g;a.push({A,D,t});}return a;}

function path(w,deg,n=180){const rad=deg*Math.PI/180;return coefficients(w,n).map(p=>({x:p.A*Math.cos(rad),y:p.A*Math.sin(rad)-p.D,t:p.t}));}

function atTime(pts,t){if(t<0||t>pts.length-1)return null;let i=Math.floor(t),a=pts[i];if(i===t)return a;let b=pts[i+1],q=t-i;return {x:a.x+q*(b.x-a.x),y:a.y+q*(b.y-a.y),t};}

function atX(pts,x){if(x<0)return null;if(x===0)return pts[0];for(let i=1;i<pts.length;i++){let a=pts[i-1],b=pts[i];if(a.x<=x&&x<=b.x&&b.x>a.x){let q=(x-a.x)/(b.x-a.x);return {x,y:a.y+(b.y-a.y)*q,t:a.t+q};}}return null;}

function clearance(pts,wall,rad){const a=atX(pts,wall.start),b=atX(pts,wall.end);if(!a||!b)return null;return Math.min(a.y,b.y,...pts.filter(p=>p.x>wall.start&&p.x<wall.end).map(p=>p.y))-wall.top-rad;}

function quadratic(a,b,c){
 const scale=Math.max(Math.abs(a),Math.abs(b),Math.abs(c),1);
 if(Math.abs(a)<1e-13*scale){if(Math.abs(b)<1e-13*scale)return Math.abs(c)<1e-13*scale?[0,1]:[];return [-c/b];}
 const d=b*b-4*a*c;if(d<0)return [];const s=Math.sqrt(d),q=-.5*(b+(b>=0?s:-s));if(q===0)return [-b/(2*a)];return [q/a,c/q];
}

function solve(w,x,y,walls=[],lo=-30,hi=75,n=180){
 if(!(x>0))throw Error("positive horizontal target required");
 if(walls.some(b=>!(b.start>=0&&b.end>=b.start&&b.end<=x)))throw Error("wall must be between muzzle and target");
 const cs=coefficients(w,n),out=[];
 for(let t=1;t<cs.length;t++){const {A,D}=cs[t-1],u=cs[t].A-A,g=cs[t].D-D,Y=y+D;
   for(const q0 of quadratic(g*g-u*u,2*(Y*g-A*u),x*x+Y*Y-A*A)){
     if(q0 < -1e-8||q0 > 1+1e-8)continue;
     const q=Math.min(1,Math.max(0,q0)),f=t-1+q,angle=Math.atan2(Y+q*g,x)*180/Math.PI;
     if(angle<lo-1e-8||angle>hi+1e-8||out.some(s=>Math.abs(s.flightFrames-f)<1e-7))continue;
     const pts=path(w,angle,n),pt=atTime(pts,f),residual=Math.hypot(pt.x-x,pt.y-y);
     if(residual>1e-6)continue;
     const margins=walls.map(b=>clearance(pts,b,P[w].fieldRadius));
     out.push({angle,flightFrames:f,inputFrames:P[w].pre+f,residual,clearances:margins,clearanceModel:margins.every(m=>m!==null&&m>0)});
   }
 }
 return out.sort((a,b)=>a.flightFrames-b.flightFrames);
}

function earliest(w,n,f){return P[w].pre+(n-1)*P[w].repeat+f;}

function maxShots(w,deadline,flight,margin=0){let a=deadline-flight-margin-P[w].pre;return a<0?0:1+Math.floor(a/P[w].repeat);}
module.exports={P,coefficients,path,atTime,atX,clearance,solve,earliest,maxShots};
