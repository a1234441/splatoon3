// v16: source-grounded stationary point-center hypotheses, not engine validation.
// Explicitly preserve v9 as history. Distances in game world units.
const parameters={EX:{ground:1.4105,air:1.38975,B:8,G:.12,H:.05,fieldRadius:.25,pre:16,repeat:55},SC:{ground:1.4737,air:1.4563,B:5,G:.16,H:.06,fieldRadius:.1,pre:12,repeat:38}};
function makePhysics({stance="ground",brake=false,legacyEX=false}={}){
 const P=Object.fromEntries(Object.entries(parameters).map(([w,p])=>[w,{...p,v:w==="EX"&&legacyEX?2:p[stance]}]));
 function coefficients(w,n=180){const p=P[w];let A=0,D=0,u=p.v,g=0;const out=[{A,D,t:0}];for(let t=1;t<=n;t++){if(t>p.B){const b=brake&&t===p.B+1,drag=b?.10:p.G,grav=b?.04:p.H;u*=1-drag;g=g*(1-drag)+grav;}A+=u;D+=g;out.push({A,D,t});}return out;}
 function path(w,deg,n=180){const a=deg*Math.PI/180;return coefficients(w,n).map(p=>({x:p.A*Math.cos(a),y:p.A*Math.sin(a)-p.D,t:p.t}));}
 function atTime(ps,t){if(t<0||t>ps.length-1)return null;const a=ps[Math.floor(t)],q=t-a.t;if(q===0)return a;const b=ps[a.t+1];return {x:a.x+q*(b.x-a.x),y:a.y+q*(b.y-a.y),t};}
 function roots(a,b,c){if(Math.abs(a)<1e-12){if(Math.abs(b)<1e-12)return Math.abs(c)<1e-12?[0,1]:[];return [-c/b];}const d=b*b-4*a*c;if(d<0)return [];const q=-.5*(b+(b>=0?1:-1)*Math.sqrt(d));return q===0?[-b/(2*a)]:[q/a,c/q];}
 function solve(w,x,y,walls=[],lo=-30,hi=75,n=180){if(!(x>0)||walls.length)throw Error("positive x; geometry handled separately");const cs=coefficients(w,n),out=[];for(let i=1;i<cs.length;i++){const {A,D}=cs[i-1],u=cs[i].A-A,g=cs[i].D-D,Y=y+D;for(const q0 of roots(g*g-u*u,2*(Y*g-A*u),x*x+Y*Y-A*A)){if(q0< -1e-8||q0>1+1e-8)continue;const q=Math.max(0,Math.min(1,q0)),t=i-1+q,angle=Math.atan2(Y+q*g,x)*180/Math.PI;if(angle<lo-1e-8||angle>hi+1e-8||out.some(s=>Math.abs(s.flightFrames-t)<1e-7))continue;const p=atTime(path(w,angle,n),t),residual=Math.hypot(p.x-x,p.y-y);if(residual>1e-6)continue;out.push({angle,flightFrames:t,inputFrames:P[w].pre+t,residual});}}return out.sort((a,b)=>a.flightFrames-b.flightFrames);}
 function horizontalCeiling(w){const p=P[w];return p.v*(p.B+(brake?.9:1-p.G)/p.G);}
 return {P,coefficients,path,atTime,solve,horizontalCeiling};
}
module.exports={makePhysics,parameters};
