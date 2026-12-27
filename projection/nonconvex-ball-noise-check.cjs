"use strict";
// Run: node projection/nonconvex-ball-noise-check.cjs
function assert(ok,message){if(!ok)throw Error(message);}
const tolerances=[0,.01,.1,.25,.4,.49,.5,.66,.9,1,1.1,1.3,1.5,1.7,1.9,1.999,2,2.1];
const phi=e=>Math.acos(1-Math.min(e,2));
const q2=(r,theta,e)=>1+r*r-2*r*Math.cos(Math.min(Math.PI,theta+phi(e)));
let fibres=0,zonePoints=0,err=0;
for(const e of tolerances)for(let j=0;j<=10;j++)for(let k=0;k<=16;k++){
  const r=j/10,t=k*Math.PI/32;
  const a=r*Math.cos(t),b=r*Math.sin(t);
  let min=Infinity;
  for(let y=-128;y<=128;y++){
    const low=Math.max(-1,y/128-e),high=Math.min(1,y/128+e);
    const loss=z=>1+r*r-2*a*z+2*b*Math.sqrt(Math.max(0,1-z*z));
    // Independent one-dimensional search for the maximum on this retained interval.
    let left=low,right=high;
    for(let i=0;i<45;i++){
      const u=(2*left+right)/3,v=(left+2*right)/3;
      if(loss(u)<loss(v))left=u;else right=v;
    }
    min=Math.min(min,Math.max(loss(low),loss(high),loss((left+right)/2)));
  }
  err=Math.max(err,Math.abs(min-q2(r,t,e)));
  assert(Math.abs(min-q2(r,t,e))<1e-8,"computed fibre radius");
  fibres++;
}
for(let m=1;m<=140;m++){
  for(let j=0;j<=160;j++){
    const t=j*Math.PI/160;
    let best=Infinity;
    for(let i=0;i<m;i++)best=Math.min(best,Math.asin(Math.abs(Math.sin(t-i*Math.PI/m))));
    assert(best<=Math.PI/(2*m)+1e-12,"zone cover");
    zonePoints++;
  }
  const midpoint=Math.PI/(2*m);
  const worst=Math.min(...Array.from({length:m},(_,i)=>Math.asin(Math.abs(Math.sin(midpoint-i*Math.PI/m)))));
  assert(Math.abs(worst-midpoint)<1e-12,"sharp midpoint");
  for(const e of tolerances)
    assert(Math.max(1,q2(1,midpoint,e))>=Math.max(1,q2(1,0,e))-1e-12,"all-view domination");
}
const counts=[0,.1,.25,.4,.49,.499].map(e=>Math.ceil(Math.PI/(2*(Math.PI/3-phi(e)))));
assert(String(counts)==="2,3,5,14,136,1360","sample count");
console.log({fibres,zonePoints,err,counts});
