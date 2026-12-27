"use strict";
// Run: node projection/convex-ball-noise-check.cjs
function assert(ok,m){if(!ok)throw Error(m);}
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
const clip=x=>Math.max(-1,Math.min(1,x));
function support(w,v,c){
  if(dot(w,v)<=c)return 1;
  const radius=Math.sqrt(Math.max(0,1-c*c)), u=[-v[1],v[0]];
  const upper=[c*v[0]+radius*u[0],c*v[1]+radius*u[1]];
  const lower=[c*v[0]-radius*u[0],c*v[1]-radius*u[1]];
  return Math.max(dot(w,upper),dot(w,lower));
}
let cuts=0,shadowSupports=0,allDirections=0;
for(let m=1;m<=10;m++){
  const lines=Array.from({length:m},(_,i)=>[Math.cos(i*Math.PI/m),Math.sin(i*Math.PI/m)]);
  for(const e of [0,.01,.1,.25,.4,.49,.5,.66,.9,1,1.1,1.5,1.9,2,2.2])
    for(let i=0;i<181;i++){
      const t=i*Math.PI/180, v=[Math.cos(t),Math.sin(t)];
      const theta=Math.min(...lines.map(w=>Math.acos(clip(Math.abs(dot(v,w))))));
      const c=Math.cos(Math.min(Math.PI,Math.acos(1-Math.min(e,2))+theta));
      assert(Math.abs(support(v,v,c)-c)<2e-10,"cap pole support");
      for(const w of lines)for(const sign of [-1,1]){
        assert(support(w.map(x=>sign*x),v,c)>=1-e-2e-6,"cap violates a shadow");
        shadowSupports++;
      }
      cuts++;
    }
}
for(let r=0;r<=1.00001;r+=1/32)for(let e=0;e<=2.00001;e+=1/64){
  const c=1-e;
  const nearest=Math.min(r,c); // axis point is feasible and closest to the pole ray
  assert(Math.abs(Math.abs(r-nearest)-Math.max(0,r-1+e))<1e-10,"all-direction pole distance");
  allDirections++;
}
console.log({cuts,shadowSupports,allDirections});
