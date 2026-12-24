// node planar-conditioning-check.cjs
"use strict";
const dot=(x,y)=>x.reduce((s,a,i)=>s+a*y[i],0);
const norm=x=>Math.sqrt(dot(x,x));
const scale=(x,a)=>x.map(z=>z*a);
const sub=(x,y)=>x.map((z,i)=>z-y[i]);
const unit=x=>scale(x,1/norm(x));
const assert=(x,m)=>{if(!x)throw Error(m);};
const V=Array.from({length:16},(_,j)=>Array.from({length:4},(_,i)=>(j>>i)&1));
const C=V.flatMap((v,j)=>v.flatMap((b,i)=>b?[]:[[v,V[j|(1<<i)]]]));
const alt=A=>A.map(r=>r.map((x,i)=>i%2===0?-x:x));
const act=(A,v)=>A.map(row=>dot(row,v));
const minus=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function hull(ps){
  ps=[...new Map(ps.map(p=>[p.join(','),p])).values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  const b=pts=>{const q=[];for(const p of pts){while(q.length>1&&minus(q.at(-2),q.at(-1),p)<=1e-14)q.pop();q.push(p);}return q.slice(0,-1);};
  return [...b(ps),...b(ps.slice().reverse())];
}
function dist(p,H){
  if(H.every((a,i)=>minus(a,H[(i+1)%H.length],p)>=-1e-14))return 0;
  return Math.min(...H.map((a,i)=>{const v=sub(H[(i+1)%H.length],a),w=sub(p,a);
    const t=Math.max(0,Math.min(1,dot(v,w)/dot(v,v)));return norm(sub(w,scale(v,t)));
  }));
}
const equal=d=>[0,1].map(j=>Array.from({length:d},(_,i)=>Math.sqrt(2/d)*(j?Math.sin(i*Math.PI/d):Math.cos(i*Math.PI/d))));
const first=unit([1,1,1,1]),order=[1,2,3,4];
const old=[first,unit(sub(order,scale(first,dot(order,first))))];
function least(A){
  let opt={lam:Infinity};
  for(let i=0;i<A[0].length;i++)for(let j=i+1;j<A[0].length;j++){
    const a=dot(A.map(r=>r[i]),A.map(r=>r[i])),b=dot(A.map(r=>r[j]),A.map(r=>r[j])),c=dot(A.map(r=>r[i]),A.map(r=>r[j]));
    const lam=(a+b-Math.hypot(a-b,2*c))/2;
    if(lam<opt.lam)opt={lam,i,j,q:norm([c,lam-a])>1e-12?unit([c,lam-a]):[1,0]};
  }
  return opt;
}
function measure(A,w,D,v,masks){
  const level=x=>dot(w,x.map((z,i)=>Math.abs(z-v[i])))-D;
  const pts=V.filter(x=>level(x)>=0);
  for(const [a,b] of C){
    const x=level(a),y=level(b);
    if(x*y<0)pts.push(sub(a,scale(sub(b,a),x/(y-x))));
  }
  return masks.map(mask=>A.map(row=>row.map((a,i)=>mask&(1<<i)?-a:a))).map(P=>{
    const H=hull(pts.map(x=>act(P,x)));
    return Math.max(...V.map(x=>dist(act(P,x),H)));
  });
}

const A=equal(4),masks=[0,3,5,6],L=Math.sqrt(2+Math.SQRT2);
const g=[0,1,3,7],E=[9,3,6,12];
const cert=mask=>V.map((_,v)=>{
  const z=mask^v, j=g.findIndex(p=>p===z||(p^15)===z);
  return j<0?0:E[j];
});
const rows=masks.map(cert);
let num=0,err=0,random=0;
for(let v=0;v<16;v++){
  const pair=rows.map(row=>row[v]).filter(Boolean);
  assert(pair.length===2&&(pair[0]&pair[1])===0,"disjoint weak pairs");
  for(let i=1;i<=64;i++){
    const D=i/128, errors=measure(A,[.5,.5,.5,.5],D,V[v],masks);
    for(let k=0;k<4;k++)err=Math.max(err,Math.abs(errors[k]-(rows[k][v]?D/L:0)));
    assert(err<1e-11,"finite error equality");
    num++;
  }
}
let seed=541;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
for(let n=0;n<1000;n++){
  const w=unit(V[0].map(()=>.03+rand()));
  const D=(.1+.8*rand())*Math.min(...w);
  assert(D<=L*Math.max(...measure(A,w,D,V[n%16],masks))+1e-11,"random cut bound");
  random++;
}
const drops=[];
for(let i=0;i<masks.length;i++){
  const retained=masks.filter((_,j)=>j!==i), r=retained.map(cert);
  assert(V.every((_,v)=>r.some(row=>row[v])),"exact dropout cover");
  const v=V.findIndex((_,v)=>r.filter(row=>row[v]).length===1);
  const pair=r.map(row=>row[v]).find(Boolean);
  const w=unit(V[0].map((_,j)=>pair&(1<<j)?1:1e-4));
  const D=.5*Math.min(...w),ratio=D/Math.max(...measure(A,w,D,V[v],retained));
  assert(Math.abs(ratio-1/Math.sin(Math.PI/8))<.00001,"dropout limit");
  drops.push(ratio);
}
console.log({num,err,random,drops});
