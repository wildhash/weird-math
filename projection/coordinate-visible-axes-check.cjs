"use strict";
const pop=m=>m===0?0:1+pop(m&(m-1));
let checks=0,witnesses=0;
for(let d=2;d<=7;d++)for(let m=1;m<=d;m++)for(let r=1;r<=m;r++){
 const masks=Array.from({length:1<<m},(_,i)=>i).filter(i=>pop(i)===r);
 for(const p of [1,1.5,2,4,Infinity])for(const eps of [0,.12,.3,.5,.85,1]){
  const q=p===1?Infinity:p===Infinity?1:p/(p-1);
  const gap=r===m?1:Math.max(eps,(r+eps*(m-r)**(1-1/p))/m);
  function support(w){
   return Math.min(...masks.map(e=>{
    let hid=0,R=[];
    for(let i=0;i<d;i++)if(e>>i&1)hid+=w[i];else R.push(w[i]);
    const n=q===Infinity?Math.max(0,...R):R.reduce((a,x)=>a+x**q,0)**(1/q);
    return hid+eps*n;
   }));
  }
  const W=[];
  function rec(left){
   if(W.length===d-1){
    const a=support([...W,left/6]);checks++;
    if(a>gap+1e-11)throw Error("bound");
    return;
   }
   for(let v=0;v<=left;v++){W.push(v/6);rec(left-v);W.pop();}
  }
  rec(6);
  const axis=Array.from({length:d},(_,i)=>i===0?1:0);
  const uniform=Array.from({length:d},(_,i)=>i<m?1/m:0);
  if(Math.abs(Math.max(support(axis),support(uniform))-gap)>1e-11)throw Error("sharpness");
  witnesses++;
 }
}
const gap=(m,e)=>m===1?1:Math.max(e,(1+e*Math.sqrt(m-1))/m);
const budgets=[.1,.3,.5].map(e=>Array.from({length:8},(_,i)=>i+1).find(m=>gap(m,e)<=gap(8,e)+1e-12));
if(budgets.join()!=="8,6,4"||Math.abs(gap(5,.3)-.32)>1e-12)throw Error("8D budgets");
console.log({checks,witnesses,budgets});
