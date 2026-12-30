"use strict";
const views=[[3,4],[2,4],[1,2,3],[0]];
const N=704500633239812212275712325091n;
const M=10n**30n, D=2n**512n, NB=BigInt(N), MB=BigInt(M), DB=D;
const unit=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>i===j?D:0n));
function bitset(p){
 let mask=0;
 for(let a=0;a<4;a++){
  const omit=views[a];
  let T=0n,Q=0n;
  for(let j=0;j<5;j++){const x=BigInt(p[j]);if(omit.includes(j))T+=x;else Q+=x*x;}
  const A=NB*DB-MB*T;
  if(A>=0n && A*A>=NB*NB*Q)mask|=1<<a;
 }
 return mask;
}
const memo=new Map();
function vertex(p){const k=p.join(",");if(!memo.has(k))memo.set(k,{p,b:bitset(p)});return memo.get(k);}
// A coordinate with mass >=15/16 can be handled analytically.
for(let k=0;k<5;k++){
 const seeing=views.filter(o=>!o.includes(k));
 for(let j=0;j<5;j++)if(3*seeing.filter(o=>o.includes(j)).length>2*seeing.length)throw Error('axis average');
}
if(NB*29n<20n*MB)throw Error('axis threshold');
const todo=[[unit.map(vertex),0]];let cells=0,certified=0,depth=0;
while(todo.length){
 const [simplex,d]=todo.pop();
 cells++;depth=Math.max(depth,d);
 if((simplex.reduce((m,p)=>m&p.b,15))!==0 || unit.some((_,k)=>simplex.every(v=>v.p[k]>=15n*D/16n))){certified++;continue;}
 let ii=0,jj=1,best=-1n;
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
  const dist=simplex[i].p.reduce((s,x,k)=>s+(x-simplex[j].p[k])**2n,0n);
  if(dist>best){best=dist;ii=i;jj=j;}
 }
 const sums=simplex[ii].p.map((x,k)=>x+simplex[jj].p[k]);
 if(sums.some(x=>x%2n!==0n)||cells>3000000)throw Error('inconclusive '+cells+' '+depth);
 const mid=sums.map(x=>x/2n);
 const p=vertex(mid),a=[...simplex],b=[...simplex];
 a[ii]=p;b[jj]=p;todo.push([a,d+1],[b,d+1]);
}
const lower=704500633239812212275712325090n;
const cut=[501902749257703204949067720063794083n,0n,166032416914098931683644093312068639n,166032416914098931683644093312068639n,166032416914098931683644093312068639n];
const S=cut.reduce((x,y)=>x+y,0n);
for(const omit of views){
 let t=0n,q=0n;
 for(let j=0;j<5;j++)if(omit.includes(j))t+=cut[j];else q+=cut[j]**2n;
 const A=lower*S-MB*t;
 if(!(A<0n||A*A<lower*lower*q))throw Error("lower witness failed");
}
console.log({N,cells,certified,depth,vertices:memo.size});
