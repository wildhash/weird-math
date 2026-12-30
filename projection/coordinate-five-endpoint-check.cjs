"use strict";
// Exact certificate at epsilon = 1/(3-sqrt(2)); see coordinate-five-endpoint.md.
function run(cap=2600000){
 const masks=[31,47,211,236,241], groups=[1,2,12,16,32,192];
 const A=masks.map(mask=>groups.map(g=>{
  if((mask&g)!==0 && (mask&g)!==g)throw Error("split group");
  return Number((mask&g)===g);
 }));
 const n=6,D=2**48,d=BigInt(D);
 const expo=[[0,2,0,3],[0,2,3],[2,0,3],[2,0,3],[2,0,3],[2,2,1]];
 for(let i=0;i<n;i++){let inc=A.filter(a=>a[i]);if(expo[i].reduce((s,x)=>s+x,0)!==5||inc.length!==expo[i].length||A[0].some((_,j)=>inc.reduce((s,v,k)=>s+v[j]*expo[i][k],0)<2))throw Error("axis exposure");}

 const critical=[
 [[0,2,5],[5,3,5,8,3]],
 [[1,2,5],[4,4,8,8,0]],
 [[1,3,4],[4,8,4,0,8]],
 [[1,4,5],[0,8,8,4,4]],
 [[2,3,4],[8,4,0,4,8]],
 [[2,3,5],[8,0,4,8,4]]
 ];
 for(const [H,m] of critical){
  if(m.reduce((a,b)=>a+b)!==24)throw Error("critical total");
  for(let i=0;i<A.length;i++)
   if(m[i]&&H.filter(j=>A[i][j]).length!==2)throw Error("nonactive row");
  for(let j=0;j<n;j++){
   const omit=A.reduce((a,v,i)=>a+(1-v[j])*m[i],0);
   if(H.includes(j)?omit!==8:omit>12)throw Error("critical exposure");
  }
 }
 let memo=new Map(),stack=[[A[0].map((_,i)=>A[0].map((_,j)=>i===j?D:0)),0]],visits=0,leaves=0,depth=0,axisLeaves=0,tripleLeaves=0;
 function sgn(a,b){
 if(b===0n)return a===0n?0:a>0n?1:-1;
 if(a===0n || (a>0n)===(b>0n))return b>0n?1:-1;
 const delta=a*a-2n*b*b;
 return delta===0n?0:((delta>0n)===(a>0n)?1:-1);
 }
 if(sgn(-7n,5n)<=0||sgn(3n,-2n)<=0)throw Error("endpoint must lie between 5/8 and 2/3");
 function M(w){let key=w.join();if(memo.has(key))return memo.get(key);let v=0;
 for(let s=0;s<A.length;s++){
 let t=0,q=0n;for(let j=0;j<n;j++)if(!A[s][j])t+=w[j];else q+=BigInt(w[j])**2n;
 const T=BigInt(t);
  const a=d-3n*T;
  if(sgn(a,T)>=0&&sgn(a*a+2n*T*T-q,2n*a*T)>=0)v|=1<<s;
 }
 for(let i=0;i<n;i++)if(w[i]>=15*D/16)v|=1<<(i+5);
 for(let i=0;i<critical.length;i++)
  if(critical[i][0].every(j=>3*w[j]>=1021*(D/1024)))v|=1<<(11+i);
 memo.set(key,v);return v}
 while(stack.length){
  let [vs,h]=stack.pop();visits++;depth=Math.max(h,depth);if(visits>cap)return {visits,depth,cap};
  let mask=vs.reduce((b,w)=>b&M(w),131071);
  if(mask){leaves++;if(!(mask&31)){if(mask&2016)axisLeaves++;else tripleLeaves++;}continue}
  let edge=[0,1],dist=-1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let z=vs[i].reduce((s,x,k)=>s+(x-vs[j][k])**2,0);if(z>dist){dist=z;edge=[i,j]}
  }
  let [i,j]=edge,w=vs[i].map((x,k)=>(x+vs[j][k])/2);
  if(w.some(x=>!Number.isInteger(x)))return {visits,depth,bad:w.map(x=>x/D)};
  const u=vs.slice(),v=vs.slice();u[i]=w;v[j]=w;stack.push([v,h+1],[u,h+1]);
 }
 return {visits,leaves,axisLeaves,tripleLeaves,depth,vertices:memo.size}
}

const result=run();
console.log(result);
if(result.cap||result.bad||result.visits!==2*result.leaves-1||
   result.visits!==705891||result.axisLeaves!==18||result.tripleLeaves!==1483)
 throw Error("incomplete or changed subdivision replay");
