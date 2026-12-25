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
function measure(views,w,D,v){
  const level=x=>dot(w,x.map((z,i)=>Math.abs(z-v[i])))-D;
  const pts=V.filter(x=>level(x)>=0);
  for(const [a,b] of C){
    const x=level(a),y=level(b);
    if(x*y<0)pts.push(sub(a,scale(sub(b,a),x/(y-x))));
  }
  return views.map(P=>{
    const H=hull(pts.map(x=>act(P,x)));
    return Math.max(...V.map(x=>dist(act(P,x),H)));
  });
}


function view(t,mask){
  return [Math.cos,Math.sin].map(f=>[0,t,Math.PI/2,Math.PI/2+t].map((x,i)=>f(x)*Math.SQRT1_2*(mask&(1<<i)?-1:1)));
}
const a=Math.PI/4+Math.asin((1-Math.SQRT1_2)*Math.SQRT1_2),b=Math.PI/2-a;
const L=1/Math.sin(a/2), w=scale([Math.sin(b/2),Math.sin(Math.PI/8),Math.sin(Math.PI/8),Math.sin(b/2)],L*Math.SQRT1_2);
const views=[view(a,0),view(b,5),view(Math.PI/4,3)];

const L4=Math.sqrt(2+Math.SQRT2),four=[0,3,5,6].map(m=>view(Math.PI/4,m));
const D3=Math.min(...w)/(1-1/L);
let err=0,n4=0,n3=0;
for(let i=1;i<=128;i++){
  const D=.5+.5*i/128;
  for(const v of V){
    const max=Math.max(...measure(four,[.5,.5,.5,.5],D,v));
    err=Math.max(err,Math.abs(max-D/L4));
    assert(Math.abs(max-D/L4)<1e-11,"four linear extension");
    n4++;
  }
  const Dp=Math.min(...w)+(D3-Math.min(...w))*i/128;
  const m=Math.max(...measure(views,w,Dp,V[0]));
  assert(Math.abs(m-Dp/L)<1e-11,"three linear extension");
  err=Math.max(err,Math.abs(m-Dp/L));n3++;
}
// This is a control on the old witness, not a proof of global strictness.
const over=1.01,post=Math.max(...measure(four,[.5,.5,.5,.5],over,V[0]));
assert(post>over/L4,"witness breaks beyond coordinate cap");
console.log({n4,n3,err,through4:1/L4,through3:D3/L,half:L4/2,post});
