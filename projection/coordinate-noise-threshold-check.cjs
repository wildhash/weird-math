'use strict';
console.log((function check(){
let s=978343;
const rand=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
const seq=n=>Array.from({length:n},(_,j)=>j);
const num=(b,msg)=>{if(!b)throw Error(msg)};
let rules=0,lifts=0;
for(let d=2;d<=10;d++)for(let k=1;k<=d;k++){
 const maps=seq(1<<d).map(m=>seq(d).filter(i=>m>>i&1)).filter(v=>v.length===k);
 const golden=(e)=>Math.max(0,(e*Math.sqrt(k)-(2*k-d)/2)/Math.sqrt(d));
 const t=Math.max(0,.5*Math.min((2*k-d)/Math.sqrt(k),1));
 for(let z=0;z<180;z++){
  let w=seq(d).map((_,i)=>z%30===0?1:z%30===1?Number(i===0):rand()**4);
  const norm=Math.hypot(...w);w=w.map(x=>x/norm);
  const e=z%3===0?rand():rand()/2,W=w.reduce((a,b)=>a+b,0);
  const b=ar=>W-ar.reduce((a,j)=>a+w[j],0)+e*Math.hypot(...ar.map(j=>w[j]));
  const order=seq(d).sort((a,b)=>w[b]-w[a]).slice(0,k);
  const v=Math.min(...maps.map(b))-.5*W;
  num(Math.abs(v-b(order)+.5*W)<1e-12,"sorted views");
  if(e<=.5)num(v<=golden(e)+1e-12,"finite center bound");
  if(e<=.5&&z%30===0&&golden(e)>0)num(Math.abs(v-golden(e))<1e-12,"uniform equality");
  if(2*k>=d&&e<=t)num(v<1e-12,"threshold");
  rules++;
 }
}
for(let z=0;z<1536;z++){
 const d=2+Math.floor(rand()*7),k=1+Math.floor(rand()*d);
 const w=seq(d).map(()=>rand()),y=seq(k).map(()=>rand()),e=rand()*Math.sqrt(k);
 // A feasible nonnegative retained move is enough to check lift clipping; no optimizer needed.
 const a=seq(k).map(()=>rand()),r=Math.min(1,e/Math.hypot(...a));
 const v=a.map(x=>x*r),x=y.map((x,j)=>Math.min(1,x+v[j]));
 num(Math.hypot(...x.map((x,j)=>x-y[j]))<=e+1e-12,"distance");
 num(x.every((x,j)=>x>=v[j]),"dominates");
 num(x.reduce((n,t,j)=>n+w[j]*t,0)+1e-12>=v.reduce((n,t,j)=>n+w[j]*t,0),"support");
 lifts++;
}
return {rules,lifts};
})());
