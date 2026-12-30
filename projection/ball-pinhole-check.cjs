"use strict";
// Run: node projection/ball-pinhole-check.cjs
function assert(x,m){if(!x)throw Error(m);}
const clamp=x=>Math.max(-1,Math.min(1,x));
let seed=74719, rays=0,cover=0;
const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
for(let i=0;i<10000;i++){
  const L=1.02+11.98*rand(), phi=Math.asin(1/L)*rand(), alpha=Math.acos(1/L);
  const t=L*Math.cos(phi), half=Math.sqrt(Math.max(0,1-L*L*Math.sin(phi)**2));
  const near=t-half, far=t+half, middle=(L-1/L)/Math.cos(phi);
  assert(near-1e-10<=middle&&middle<=far+1e-10,"ray misses rim disk");
  const radius=middle*Math.sin(phi);
  assert(radius<=Math.sqrt(1-1/L**2)+1e-10,"outside rim disk");
  const a=[L-near*Math.cos(phi),near*Math.sin(phi)], b=[L-far*Math.cos(phi),far*Math.sin(phi)];
  assert(a[0]>=1/L-1e-10&&b[0]<=1/L+1e-10,"endpoint latitude order");
  const beta=(rand()*2-1)*Math.PI, r=rand();
  const d2=x=>x.reduce((z,v,j)=>z+(v-r*(j===0?Math.cos(beta):Math.sin(beta)))**2,0);
  const sharp=1+r*r-2*r*Math.cos(Math.abs(Math.abs(beta)-alpha));
  assert(Math.max(d2(a),d2(b))>=sharp-1e-10,"non-tangent chord beats rim");
  rays++;
}
for(let m=2;m<=32;m+=2)for(let i=0;i<2000;i++){
  const delta=Math.PI/(2*m), alpha=Math.PI/2-delta, t=2*Math.PI*rand(), planar=rand();
  const distance=Math.min(...Array.from({length:m},(_,j)=>
    Math.abs(Math.acos(clamp(planar*Math.cos(t-2*Math.PI*j/m)))-alpha)));
  assert(distance<=delta+1e-12,"coplanar rim coverage");
  cover++;
}
console.log({rays,cover});
