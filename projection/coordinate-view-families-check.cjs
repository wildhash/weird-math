'use strict';
console.log((function run(){
const require=(x)=>{if(!x)throw Error("missing certificate")};
const edges=[3,5,9,6,10,12],I=[0,1,2,3];
const int=(x,j)=>(x>>j)&1;
const counts={};
let lossChecks=0;
for(let F=1;F<64;F++){
 const selected=edges.filter((_,j)=>int(F,j));
 const pair=selected.find(a=>selected.includes(a^15));
 const proof=pair?[pair,pair^15]:selected;
 const p=I.map(j=>Math.max(6,12/proof.length*proof.reduce((a,b)=>a+1-int(b,j),0)));
 const w=p.map(a=>a-6);
 require(selected.every(m=>I.reduce((a,j)=>a+w[j]*(12*(1-int(m,j))-p[j]),0)>=0));
 const ds=w.reduce((a,b)=>a+b*b,0);
 counts[ds]=(counts[ds]??0)+1;
 const pairs=selected.filter(e=>e<(e^15)&&selected.includes(e^15)).length;
 for(let r=1;r<=3;r++){
  let survives=true;
  for(let L=0;L<64;L++){
   if((L&F)!==L||edges.reduce((a,_,j)=>a+int(L,j),0)>=r)continue;
   const remain=edges.filter((_,j)=>int(F^L,j));
   survives&&=remain.some(e=>remain.includes(e^15));
   lossChecks++;
  }
  require(survives===(pairs>=r));
 }
}
require(JSON.stringify(counts)===JSON.stringify({0:37,12:4,36:16,72:6}));
return {squaredGapNumeratorsOver144:counts,lossChecks};
})());
