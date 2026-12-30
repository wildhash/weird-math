"use strict";
const d=8,V=255, pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const P=Array.from({length:256},(_,i)=>i).filter(x=>pop(x)===2);
const four=[7,11,28,224], seven=[98,133,21,28,224,11,152];
const A=[four,...seven.map((_,i)=>seven.filter((_,j)=>j!==i))];
for(const [E,min] of [[four,1],[seven,2]]){
 if(new Set(E).size!==E.length || E.some(e=>pop(e)!==3))throw Error("bad frame");
 if(Math.min(...P.map(p=>E.filter(e=>!(e&p)).length))!==min)throw Error("coverage");
}
let count=0;
const sets=A.map(F=>F.map(e=>Array.from({length:d},(_,i)=>i).filter(i=>!(e>>i&1))));
function check(w){
 for(const p of [1,1.5,2,4]){
   const q=p===1?Infinity:p/(p-1);
   const threshold=(d-5)/(d-5+2-2**(1-1/p));
   for(const e of [threshold,(1+threshold)/2,.9999])for(const F of sets){
    const f=Math.min(...F.map(S=>{
      const v=S.map(i=>w[i]), n=q===Infinity?Math.max(...v):v.reduce((a,b)=>a+b**q,0)**(1/q);
      return 1-v.reduce((a,b)=>a+b,0)+e*n;
    }));
    if(f>e+1e-12)throw Error("bound");
    count++;
   }
 }
}
function walk(A,left){
 if(A.length===d-1){check([...A,left].map(k=>k/8));return;}
 for(let a=0;a<=left;a++)walk([...A,a],left-a);
}
walk([],8);
console.log({minima:[four.length,seven.length], count});

const H=31, outside=V^H;
const worst=P.filter(e=>(e&H)===e).map(e=>e|outside);
if(P.some(e=>!worst.some(S=>(S&e)===e)))throw Error("sharp family coverage");
let sharpControls=0;
for(const p of [1,1.5,2,4])for(const epsilon of [0,.5,.8,.9,.9999]){
 const h=pop(H), beta=2**(1-1/p), exact=(h-2+epsilon*beta)/h;
 const q=p===1?Infinity:p/(p-1);
 const min=Math.min(...worst.map(S=>{
  const m=pop(S&H), n=q===Infinity?1/h:m**(1/q)/h;
  return 1-m/h+epsilon*n;
 }));
 if(Math.abs(min-exact)>1e-12)throw Error("sharp family normal");
 sharpControls++;
}
console.log({sharpControls});
