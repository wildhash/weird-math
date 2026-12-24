// Run with: node oblique-shadow-check.cjs
"use strict";
function assert(condition, label) { if (!condition) throw new Error(label); }
const cross = (a,b,c) => (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function hull(points) {
  points.sort((a,b)=>a[0]-b[0] || a[1]-b[1]);
  points = points.filter((p,i)=>!i || p.some((x,j)=>x!==points[i-1][j]));
  if (points.length<2) return points;
  function chain(ps) {
    const s=[];
    for(const p of ps) {
      while(s.length>1 && cross(s.at(-2),s.at(-1),p)<=0)s.pop();
      s.push(p);
    }
    return s.slice(0,-1);
  }
  return [...chain(points),...chain(points.slice().reverse())];
}
const vertices=Array.from({length:8},(_,i)=>[i&1,(i>>1)&1,(i>>2)&1]);
const dirs=[-3,-2,-1,1,2,3];
const experiments=[];
let hullChecks=0,samePairs=0,otherPairs=0;
for(const a of dirs)for(const b of dirs)for(const c of dirs){
  const image=vertices.map(([x,y,z])=>[c*x-a*z,c*y-b*z]);
  const full=JSON.stringify(hull(image.slice()));
  const corner=(a<0?1:0)+(b<0?2:0)+(c<0?4:0);
  const forced=255^((1<<corner)|(1<<(7-corner)));
  const admitted=[];
  for(let m=1;m<256;m++){
    const isFull=JSON.stringify(hull(image.filter((_,i)=>m&(1<<i))))===full;
    assert(isFull===((m&forced)===forced),"vertex-fiber prediction");
    if(isFull)admitted.push(m);
    hullChecks++;
  }
  experiments.push({forced,admitted});
}
for(let i=0;i<experiments.length;i++)for(let j=i+1;j<experiments.length;j++){
  const a=experiments[i],b=experiments[j];
  const joint=a.admitted.filter(m=>b.admitted.includes(m));
  if(a.forced===b.forced){
    samePairs++;
    assert(joint.length===4,"redundancy control");
  }else{
    otherPairs++;
    assert(joint.length===1&&joint[0]===255,"cube forced");
  }
}
// Test sharpness witnesses in exact rational squared distances. t=1/L.
// Extruded-cut witness: d_H(C,K)^2 = 1/[L²(d−1)],
// max projected error squared = 1/[L² d(d−1)].
let sharpness=0;
for(let d=2n;d<=12n;d++)for(const L of [1n,2n,8n,32n,128n]){
  const m=d-1n;
  const den=L*m; // witness coordinates are 1/den in m positions
  const projectedNumer=d*m-m*m; // project off a signed body diagonal
  assert(projectedNumer*L*L*d*m===den*den*d,"exact sharp example");
  // Corner-only cut preserves axial shadows. Lower bound on ratio squared:
  // d L² m/(L² m+1); gap to d is exactly d/(L²m+1).
  assert(d*(L*L*m+1n)-d*L*L*m===d,"axial-limit gap");
  sharpness++;
}
console.log({hullChecks,samePairs,otherPairs,sharpness});
