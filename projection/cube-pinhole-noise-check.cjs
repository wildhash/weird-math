"use strict";
// Run: node projection/cube-pinhole-noise-check.cjs
function assert(b,m){if(!b)throw Error(m);}
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function hull(points){
 const p=[...points].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const chain=list=>{
  const q=[];
  for(const x of list){while(q.length>1&&cross(q.at(-2),q.at(-1),x)<=0)q.pop();q.push(x);}
  return q.slice(0,-1);
 };
 return [...chain(p),...chain(p.reverse())];
}
function dist(v,h){
 if(h.every((p,i)=>cross(p,h[(i+1)%h.length],v)>=-1e-14))return 0;
 return Math.min(...h.map((a,i)=>{
  const b=h[(i+1)%h.length],x=b[0]-a[0],y=b[1]-a[1];
  const t=Math.min(1,Math.max(0,((v[0]-a[0])*x+(v[1]-a[1])*y)/(x*x+y*y)));
  return Math.hypot(v[0]-a[0]-t*x,v[1]-a[1]-t*y);
 }));
}
const v=[0,1,1],all=Array.from({length:8},(_,i)=>[i&1,(i>>1)&1,(i>>2)&1]);
const kept=all.filter(x=>String(x)!==String(v));
let tests=0,residual=0,Amax=0;
for(let i=1;i<=100;i++)for(let j=0;j<=100;j++){
 const h=i/100,delta=j===0?0:10**(-6*(100-j)/99);
 const clipped=[...kept,[h,1,1],[0,1-h,1],[0,1,1-h]];
 const expect=h*delta/(2*Math.hypot(4-h,delta));
 for(const [Y,Z,expected] of [[-1,-1,0],[1+delta,-1,expect]]){
  const proj=([x,y,z])=>[Y+(y-Y)/(2-x),Z+(z-Z)/(2-x)];
  const p=hull(clipped.map(proj));
  const error=Math.max(...all.map(proj).map(q=>dist(q,p)));
  assert(Math.abs(error-expected)<1e-12,"pinhole gap mismatch");
  residual=Math.max(residual,Math.abs(error-expected));
  if(Y===-1)Amax=Math.max(Amax,error);
 }
 tests++;
}
console.log({tests,residual,Amax});
