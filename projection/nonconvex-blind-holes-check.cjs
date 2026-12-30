"use strict";
// Run: node projection/nonconvex-blind-holes-check.cjs
let seed=704391;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;}
function assert(ok,message){if(!ok)throw Error(message);}
const norm=x=>Math.hypot(...x);
let chordChecks=0, shadowChecks=0;
for(let d=2;d<=8;d++)for(let n=0;n<1000;n++){
  const q=Array.from({length:d},()=>rand());
  const facets=q.flatMap((x,i)=>[[x,i,0],[1-x,i,1]]).sort((a,b)=>a[0]-b[0]);
  const [f,g]=facets;
  const interior=([_,i,z])=>q.map((x,j)=>j===i?z:(1-1e-5)*x+5e-6);
  const a=interior(f),b=interior(g);
  function inCube(x){return x.every(t=>0<=t&&t<=1);}
  const onLine=t=>a.map((x,i)=>x+t*(b[i]-x));
  assert(inCube(a)&&inCube(b)&&!inCube(onLine(-.001))&&!inCube(onLine(1.001)),"two-facet chord");
  assert(norm(a.map((x,i)=>x-q[i]))<=g[0]+1e-5*Math.sqrt(d)&&
         norm(b.map((x,i)=>x-q[i]))<=g[0]+1e-5*Math.sqrt(d),"nearly sharp chord");
  chordChecks++;
  const k=1+Math.floor(rand()*d),e=2*Math.sqrt(k)*rand();
  const y=Array.from({length:k},()=>rand()), gap=norm(y.map(x=>1-x));
  const A=Math.min(1,e/gap);
  const z=y.map(x=>x+A*(1-x));
  const R=Math.sqrt(d-k+Math.min(e*e,k));
  assert(norm(z.map((x,i)=>x-y[i]))<=e+1e-10,"projection budget");
  assert(Math.sqrt(d-k+norm(z)**2)>=R-1e-10,"blind ball exterior");
  shadowChecks++;
}
console.log({chordChecks,shadowChecks});
