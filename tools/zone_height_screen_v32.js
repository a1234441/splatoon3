// Independent projection and distance calculation. No map data embedded.
function analyzeZone(row,raw){
const pr=raw.projection,rad=x=>x*Math.PI/180,tilt=rad(pr.tilt),yaw=rad(pr.yaw),co=Math.cos(yaw),si=Math.sin(yaw),c=Math.cos(tilt),s=Math.sin(tilt);
const round=x=>Math.round(x*1000)/1000;
function project([x,y,z]){return [pr.origin[0]+pr.scale*(x*co+z*si),pr.origin[1]+pr.scale*((-x*si+z*co)*c-y*s)]}
function inv([u,v],h){const X=(u-pr.origin[0])/pr.scale,Z=((v-pr.origin[1])/pr.scale+h*s)/c;return [X*co-Z*si,X*si+Z*co]}
function seg(p,a,b){const x=b[0]-a[0],y=b[1]-a[1],q=x*x+y*y,t=q?Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/q)):0;return Math.hypot(p[0]-a[0]-t*x,p[1]-a[1]-t*y)}
function polyDist(p,poly){let inside=false,dist=Infinity;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[j],b=poly[i];dist=Math.min(dist,seg(p,a,b));if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])inside=!inside}return inside?0:dist}
const pairs=[];for(const a of row.landmarks)for(let i=0;i<raw.zones.length;i++){const poly=raw.zones[i].area,xy=project(a.xyz),minX=Math.min(...poly.map(p=>p[0])),maxX=Math.max(...poly.map(p=>p[0])),projectionLower=polyDist(xy,poly)/pr.scale,unconditionalHorizontalLower=Math.max(minX-xy[0],xy[0]-maxX,0)/pr.scale;const scenarios=[-6,-3,0,3,6].map(dy=>{const h=a.xyz[1]+dy,ground=poly.map(p=>inv(p,h));const dist=polyDist([a.xyz[0],a.xyz[2]],ground);return {dy,minHorizontal:round(dist),min3D:round(Math.hypot(dist,dy)),nominalRangeScreen:{EX:dist<=23.5,SC:dist<=16.5}}});pairs.push({from:a.id,to:`zone${i}`,sourceKind:a.kind,projected3DLower:round(projectionLower),unconditionalHorizontalLower:round(unconditionalHorizontalLower),scenarios,allHeightSamplesBeyondNominal:{EX:scenarios.every(x=>!x.nominalRangeScreen.EX),SC:scenarios.every(x=>!x.nominalRangeScreen.SC)},status:"FLAT_HEIGHT_HYPOTHESES_ONLY"})}return {layout:row.layout,stage:row.stage,sourceBlob:row.sourceBlob,pairs}}
module.exports={analyzeZone};
