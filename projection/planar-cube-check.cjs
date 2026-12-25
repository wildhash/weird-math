// node planar-cube-check.cjs
"use strict";
function check(ok,label){if(!ok)throw Error(label);}
function projectedHullCorners(d,perm,flip){
  const points=new Map(),N=2**d;
  for(let v=0;v<N;v++){
    let a=0,b=0;
    for(let i=0;i<d;i++)if(v&(1<<perm[i])){
      const sign=flip&(1<<perm[i])?-1:1;
      a+=sign;b+=sign*(i+1);
    }
    const key=a+","+b,old=points.get(key);
    points.set(key,[a,b,old?-1:v]);
  }
  const ps=[...points.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  function chain(p){
    const out=[];
    for(const c of p){
      while(out.length>1){
        const [a,b]=out.slice(-2);
        if((b[0]-a[0])*(c[1]-a[1])>(b[1]-a[1])*(c[0]-a[0]))break;
        out.pop();
      }
      out.push(c);
    }
    return out.slice(0,-1);
  }
  const corners=[...chain(ps),...chain(ps.slice().reverse())].map(x=>x[2]);
  check(!corners.includes(-1),"projected vertex must have unique lift");
  return corners.sort((a,b)=>a-b);
}
const out=[];
for(const d of [2,3,4,5,8,16]){
  const N=2**d,M=2**Math.floor(Math.log2(d)),all=N-1;
  const perm=Array.from({length:d},(_,i)=>i);
  const g=i=>i===d?0:i%M;
  const L=Array.from({length:d},(_,i)=>g(i)^g(i+1));
  const prefix=perm.map((_,j)=>(1<<j)-1);
  const expected=[...prefix,...prefix.map(p=>p^all)].sort((a,b)=>a-b);
  check(String(projectedHullCorners(d,perm,0))===String(expected),"base hull geometry");
  const counts=new Uint16Array(N);
  let views=0,min=Infinity,max=0;
  for(let t=0;t<N/2;t++){
    let label=0;
    for(let i=0;i<d;i++)if(t&(1<<i))label^=L[i];
    if(label===0){views++; for(const x of expected)counts[x^t]++;}
  }
  for(const c of counts){min=Math.min(min,c);max=Math.max(max,c);}
  check(views===N/(2*M)&&min>=1,"coverage");
  if(d===M)check(max===1,"partition");
  out.push({d,views,vertices:N,min,max});
}
const six=[[9,[0,1,3,5,2,4]],[20,[0,2,5,3,1,4]],[0,[0,2,3,5,1,4]],[27,[0,1,2,5,3,4]],[12,[0,1,3,4,2,5]],[30,[0,2,5,1,4,3]]];
const covered=new Set(six.flatMap(([flip,perm])=>projectedHullCorners(6,perm,flip)));
check(covered.size===64&&six.length===6,"six-dimensional optimum attained");
console.log({out,sixCover:covered.size});

const seven=[
[48,[2,5,3,0,1,4]], [40,[0,2,3,5,4,1]], [38,[3,4,2,1,0,5]],
[39,[2,0,4,5,1,3]], [36,[3,2,1,5,4,0]], [9,[0,2,1,4,3,5]],
[12,[0,2,3,4,1,5]], [7,[3,5,1,4,0,2]], [4,[1,2,0,3,5,4]],
[63,[3,1,2,4,0,5]]];
const counts7=new Uint8Array(128);
for(const [m,perm] of seven){
  const c=projectedHullCorners(7,[...perm,6],m);
  let x=m;
  const path=[x,...perm.map(i=>x^=1<<i)];
  const forced=[...path,...path.map(x=>x^127)].sort((a,b)=>a-b);
  check(c.length===14&&String(c)===String(forced),"path/hull correspondence");
  for(const v of c)counts7[v]++;
}
check(counts7.every(c=>c>=1),"7D cover");
console.log({sevenViews:seven.length,once:counts7.filter(c=>c===1).length,twice:counts7.filter(c=>c===2).length});
