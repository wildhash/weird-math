'use strict';
console.log((function replay(){
const M=[0,4,3,2],I=[0,1,2,3],L=2+Math.sqrt(3);
const data=e=>{const c=1+2*e,t=e*(2*c+Math.sqrt(3*c*c+e*e))/(c*c-e*e),r=Math.sqrt(t*t+3);return [t,[e*t/r,2*e+3*e/r,-e,-e]];};
const excess=([a,Q,x])=>Q-a-x;
let lo=1/6,hi=1/4;
for(let i=0;i<52;i++){const m=(lo+hi)/2;if(excess(data(m)[1])<=1)lo=m;else hi=m;}
const P=(x,i)=>[x[i],I.reduce((s,j)=>s+(j===i?0:(1-2*(M[i]>>j&1))*x[j]),0)/Math.sqrt(3)];
const V=Array.from({length:16},(_,k)=>I.map(i=>k>>i&1));
const max=(x)=>Math.max(0,x);
function check(e){
 const [t,q]=data(e),y=[t,1,t,t],den=1+3*t*t,p=y.map(a=>t*a/den),l=p[1]/q[1];
 const ws=[p[0]-l*q[0],p[2]+l*e,p[3]+l*e];
 const residual=Math.abs(l+ws.reduce((x,y)=>x+y,0)-1);
 if(residual>1e-13||ws.some(a=>a<-1e-14)||V.slice(1).concat([q]).some(v=>v.reduce((a,b,i)=>a+y[i]*b,0)<t-1e-13))throw Error("foot/support");
 const distances=I.map(i=>{
  const A=V.map(v=>P(v,i)),[x,y]=P(q,i);
  if(i>0&&!A.slice(1).some(([a,b])=>a===0&&b===0))throw Error("lift");
  const yl=Math.min(...A.map(p=>p[1])),yh=Math.max(...A.map(p=>p[1]));
  return Math.hypot(max(-x)+max(x-1),max(yl-y)+max(y-yh));
 });
 const d=t/Math.sqrt(den),old=L*e/(1+2*e);
 if(!(d>old/Math.sqrt(1+3*old*old)))throw Error("improvement");
 return [Math.max(...distances),d,old/Math.sqrt(1+3*old*old)];
}
for(let j=1;j<=1024;j++){
 const e=lo*j/1024;
 if(Math.abs(check(e)[0]-e)>1e-13)throw Error("positive");
}
for(let j=1;j<=128;j++){
 const e=lo+(1/4-lo)*j/128;
 if(!(check(e)[0]>e))throw Error("negative");
}
return {endpoint:lo,atOneSixth:check(1/6),atEndpoint:check(lo)};
})());
