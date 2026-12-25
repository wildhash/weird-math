'use strict';
(function check(){
const want=(b)=>{if(!b)throw Error("fixture mismatch")};
const fixtures={
5:[[14,3,2,0,1],[13,2,1,0,3],[8,2,3,0,1]],
7:[[21,5,1,0,3,4,2],[13,2,3,4,5,0,1],[30,1,4,2,5,3,0],[24,0,1,5,4,3,2],[16,2,4,1,0,3,5],[11,3,0,5,2,1,4],[22,0,3,1,5,2,4],[5,5,3,0,4,2,1],[14,2,4,3,0,5,1]]
};
const ids=n=>Array.from({length:n},(_,i)=>i);
const cross=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
function uniqueHullCorners(cols){
 const d=cols.length, by=new Map();
 for(const mask of ids(1<<d)){
  let x=0,y=0;
  for(const i of ids(d)) if(mask>>i&1){x+=cols[i][0];y+=cols[i][1];}
  const key=[x,y].join(",");
  if(by.has(key))by.get(key).mask=-1;else by.set(key,{x,y,mask});
 }
 const points=[...by.values()].sort((a,b)=>a.x-b.x||a.y-b.y);
 function chain(points){
  const h=[];
  for(const q of points){
   while(h.length>=2&&cross(h[h.length-2],h[h.length-1],q)<=0)h.pop();
   h.push(q);
  }
  return h.slice(0,-1);
 }
 return [...chain(points),...chain([...points].reverse())].map(v=>v.mask).filter(mask=>mask>=0);
}
for(const [dimensionKey,paths] of Object.entries(fixtures)){
 const d=+dimensionKey, coverage=ids(1<<d).map(()=>0);
 const coord=i=>ids(d).map(j=>[i===j?1:0,i+1===j?1:0]);
 for(let i=0;i<d-1;i+=2)want(uniqueHullCorners(coord(i)).length===0);
 for(const [mask,...order] of paths){
  const cols=ids(d).map(j=>{const sign=(mask>>j&1)?-1:1;return [sign,sign*([ ...order,d-1 ].indexOf(j)+1)]});
  const corners=uniqueHullCorners(cols);
  want(corners.length===2*d);
  for(const v of corners)coverage[v]++;
 }
 const anchor=uniqueHullCorners(ids(d).map(j=>j===d-1?[1,0]:[0,1]));
 want(anchor.length===4&&anchor.some(x=>coverage[x]===0));
 for(const v of anchor)coverage[v]++;
 want(coverage.every(x=>x>=1)&&coverage.filter(x=>x===2).length===2&&Math.max(...coverage)===2);
 console.log(d+"D:",coverage.length+" corners, 2 double hits");
}
for(const d of [4,8,16]){
 const multiplicity=ids(1<<d).map(()=>0), prefixes=ids(d).map(j=>(1<<j)-1);
 for(const mask of ids(1<<(d-1))){
  let label=0;
  for(const i of ids(d))if(mask>>i&1)label^=i^((i+1)%d);
  if(label!==0)continue;
  for(const prefix of prefixes){multiplicity[mask^prefix]++;multiplicity[mask^prefix^((1<<d)-1)]++;}
 }
 want(multiplicity.every(x=>x===1));
 const edges=new Set(), counts=ids(d).map(()=>0);
 for(let t=1;t<d;t++)for(const u of ids(d))if(u<(u^t)){
  edges.add(u+","+(u^t));counts[u]++;counts[u^t]++;
 }
 want(edges.size===d*(d-1)/2&&counts.every(x=>x===d-1));
 console.log(d+"D:",multiplicity.length+" singly covered; "+edges.size+" distinct axis pairs");
}
})();
