"use strict";
// Run: node projection/cube-pinhole-check.cjs
function assert(ok,m){if(!ok)throw Error(m);}
const bits=(v,d)=>Array.from({length:d},(_,i)=>(v>>i)&1);
function singleton(p,v){
  let plus=false,minus=false;
  p.forEach((x,i)=>{
    const b=(1-2*v[i])*(x-v[i]);
    plus||=b>0; minus||=b<0;
  });
  return plus&&minus;
}
function clip(p,v){
  let lo=0,hi=Infinity;
  p.forEach((x,i)=>{
    const u=v[i]-x;
    if(!u){assert(0<=x&&x<=1,"constant coordinate out of box");return;}
    const a=-x/u,b=(1-x)/u;
    lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b));
  });
  assert(lo<=1&&hi>=1,"ray through vertex missed cube");
  return lo===hi;
}
let checks=0,profiles=0,budgets=0;
for(let d=2;d<=6;d++){
  const v=Array.from({length:1<<d},(_,i)=>bits(i,d));
  function sweep(p){
    if(p.length<d){for(const x of [-1,0,.5,1,2])sweep([...p,x]);return;}
    if(!p.some(x=>x<0||x>1))return;
    let misses=0;
    for(const q of v){const b=singleton(p,q);assert(b===clip(p,q),"sign/clip disagreement");misses+=!b;checks++;}
    const I=p.filter(x=>0<x&&x<1).length,Z=p.filter(x=>x===0||x===1).length;
    assert(misses===2**(I+Z)+Number(I===0),"per-camera miss formula");
    profiles++;
  }
  sweep([]);
}
for(let d=2;d<=10;d++)for(let t=0;t<128;t++){
  const M=1<<(d-1), N=Math.ceil((t+1)*M/(M-1));
  assert(N-Math.ceil(N/M)>=t+1&&(N-1)-Math.ceil((N-1)/M)<=t,"budget minimality");
  const misses=Array(M).fill(0);
  for(let j=0;j<N;j++)misses[j%M]++;
  assert(N-Math.max(...misses)===N-Math.ceil(N/M),"balanced camera family");
  budgets++;
}
const v=Array.from({length:8},(_,i)=>bits(i,3));
const p=[[2,-1,-1],[2,-1,2],[2,2,-1]];
for(let i=0;i<3;i++)assert(v.every(q=>p.some((x,j)=>i!==j&&singleton(x,q))),"3D dropout demo");
assert(v.every(q=>singleton([2,.25,.5],q)===(q[0]===1)),"front-face control");
console.log({checks,profiles,budgets});
