"use strict";
const pairs=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
const count={};let checks=0;
for(let mask=1;mask<64;mask++){
 const F=pairs.filter((_,i)=>mask>>i&1);
 const cover=new Set(F.flat()).size;
 const comp=F.some(a=>F.some(b=>!a.some(i=>b.includes(i))));
 const type=mask===63?"all":cover<4?"uncovered":comp?"properComplement":"star";
 count[type]=(count[type]??0)+1;
 for(const p of [1,1.25,2,4,Infinity])for(const epsilon of [0,.125,.5,.8,.95,1]){
  const q=p===1?Infinity:p===Infinity?1:p/(p-1);
  const expected=type==="all"?Math.max(epsilon,.5+epsilon*2**(1-1/p)/4):type==="uncovered"?1:type==="properComplement"?(1+epsilon)/2:(2+epsilon)/3;
  let best=-1;
  for(let a=0;a<=24;a++)for(let b=0;a+b<=24;b++)for(let c=0;a+b+c<=24;c++){
   const w=[a,b,c,24-a-b-c].map(x=>x/24);
   const D=Math.min(...F.map(([i,j])=>1-w[i]-w[j]+epsilon*(q===Infinity?Math.max(w[i],w[j]):(w[i]**q+w[j]**q)**(1/q))));
   if(D>expected+1e-11)throw Error("upper "+[mask,p,epsilon,D,expected]);
   best=Math.max(best,D);checks++;
  }
  if(Math.abs(best-expected)>1e-11)throw Error("no witness "+[mask,p,epsilon,best,expected]);
 }
}
console.log({count,checks});
