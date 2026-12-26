'use strict';
console.log((function checkGlobal(){
const need=(p,m)=>{if(!p)throw Error(m)};
let seed=974123,cases=0,lifts=0;
const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2**32);
const seq=n=>Array.from({length:n},(_,j)=>j),powers=[1,1.5,2,3,4,Infinity];
const norm=(a,p)=>p===Infinity?Math.max(0,...a):a.reduce((s,x)=>s+Math.abs(x)**p,0)**(1/p);
for(let d=1;d<=15;d++)for(let k=1;k<=d;k++){
 for(const s of powers)for(const p of powers)if(s<=p){
  const q=s===1?Infinity:s===Infinity?1:s/(s-1), r=d-k, g=k**(1/p);
  for(let j=0;j<48;j++){
   const e=[0,g,g*1.2,g*rand()][j%4];
   const a=seq(d).map((_,i)=>j%12===0?1:j%12===1?+(i===0):rand()**(j%7+1)).sort((a,b)=>b-a);
   const z=norm(a,q);const w=a.map(x=>x/z);
   const val=e>=g?w.reduce((a,b)=>a+b,0):e*k**(1/s-1/p)*norm(w.slice(0,k),q)+w.slice(k).reduce((a,b)=>a+b,0);
   const exact=Math.min(d**(1/s),(r+e*k**(1-1/p))/d**(1-1/s));
   need(val<=exact+3e-13,"upper bound");
   if(j%12===0)need(Math.abs(val-exact)<3e-13,"flat equality");
   cases++;
  }
  for(let i=0;i<8;i++){
   const e=g*rand(),y=seq(k).map(()=>rand());
   const yp=y.map(c=>Math.max(c,e/g));
   need(norm(yp.map((x,j)=>x-y[j]),p)<=e+1e-13,"visible lift");
   need(yp.reduce((a,b)=>a+b,0)>=e*k**(1-1/p)-1e-13,"support");
   lifts++;
  }
 }
}
return {cases,lifts};
})());
