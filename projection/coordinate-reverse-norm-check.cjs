"use strict";
const tol=1e-9;
function pool(z,r) {
 const b=[];
 for(const v of [...z,...Array(r).fill(1)]) {
  b.push([v,1]);
  while(b.length>1&&b.at(-2)[0]/b.at(-2)[1]<b.at(-1)[0]/b.at(-1)[1]) {
   const [x,n]=b.pop(),[y,m]=b.pop();b.push([x+y,n+m]);
  }
 }
 return b.flatMap(([x,n])=>Array(n).fill(x/n));
}
function reduce(z,r,p) {
 const U=pool(z,r),t=U.at(-1);
 const n=U.findIndex(x=>x<=t+1e-12);
 const high=z.slice(0,n).map(x=>x**p), low=z.slice(n);
 for(;;) {
  const free=high.map((x,i)=>x>t**p+1e-12&&x<1-1e-12?i:-1).filter(i=>i>=0);
  if(free.length<2)break;
  let i=free[0],j=free.at(-1);
  const m=Math.min(1-high[i],high[j]-t**p);
  high[i]+=m;high[j]-=m;
 }
 low.push(...high.filter(x=>x<=t**p+1e-12).map(x=>x**(1/p)));
 const h=high.filter(x=>x>t**p+1e-12).map(x=>x**(1/p)).sort((a,b)=>b-a);
 const y=low.length?low.reduce((a,b)=>a+b,0)/low.length:0;
 return [...h,...Array(low.length).fill(y)];
}
function candidate(d,k,p,B,a,x) {
 const L=k-a-1;
 const y=L?Math.min(x,(Math.max(0,B-a-x**p)/L)**(1/p)):0;
 return [...Array(a).fill(1),x,...Array(L).fill(y)];
}
const power=(u,p)=>u.reduce((a,b)=>a+b**p,0);
let seed=20261226;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;}
let cases=0,sup=0;
for(let d=2;d<=14;d++)for(let k=1;k<d;k++)for(const p of [1.25,2,3,5]){
 const r=d-k;
 for(let rep=0;rep<60;rep++){
  const z=Array.from({length:k},()=>rnd()).sort((a,b)=>b-a);
  if(rep%7===0)z[0]=1;
  if(rep%11===0)z[k-1]=0;
  const B=power(z,p),u=pool(z,r),v=reduce(z,r,p);
  if(power(v,p)>B+tol)throw Error("budget");
  let a=v.findIndex(x=>x<1-1e-10);
  if(a>=0){
   const w=candidate(d,k,p,B,a,v[a]);
   for(const s of [p+.1,p+1,2*p,10+p]){
    if(power(pool(v,r),s)+tol<power(u,s))throw Error("domination");
    if(power(pool(w,r),s)+3e-4<power(pool(v,r),s))throw Error("scalar envelope");
    cases++;
   }
  }
  const eps=B**(1/p);
  const bound=Math.max(Math.min(eps,1),(r+Math.min(k,eps*k**(1-1/p)))/d);
  if(Math.max(...u)>bound+tol)throw Error("sup upper");
  const zp=[Math.min(eps,1),...Array(k-1).fill(0)], zd=Array(k).fill(Math.min(1,eps/k**(1/p)));
  if(Math.abs(Math.max(...pool(zp,r),...pool(zd,r))-bound)>tol)throw Error("sup witness");
  sup++;
 }
}
console.log({reverseNormDomination:cases,InfinityNormWitnesses:sup});
