"use strict";
// Fixed-size coordinate-shadow design replay. No dependencies.
let maximumInteger=0;
function checked(n) {
 if(!Number.isSafeInteger(n))throw Error("Integer overflow");
 maximumInteger=Math.max(maximumInteger,Math.abs(n));return n;
}

const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
function positive(E) {
 let n=E.length,A=Array.from({length:8},(_,i)=>[...E.map(m=>m>>i&1),3]);
 for(let c=0;c<n;c++){
  let p=A.findIndex((r,i)=>i>=c&&r[c]);if(p<0)return false;
  [A[c],A[p]]=[A[p],A[c]];
  const q=A[c][c];
  for(let i=0;i<8;i++)if(i!==c&&A[i][c]){
   const e=A[i][c];
   A[i]=A[i].map((x,j)=>checked(q*x-e*A[c][j]));
   let g=0;
   for(let x of A[i]){x=Math.abs(x);while(x){[g,x]=[x,g%x]}}
   if(g>1) A[i]=A[i].map(x=>x/g);
  }
 }
 if(A.slice(n).some(r=>r[n]))return false;
 return A.slice(0,n).every((r,i)=>r[i]*r[n]>0)?A.slice(0,n).map((r,i)=>[r[n],r[i]]):false;
}
function witnesses(E){
 let gone=0,full=(1<<E.length)-1,A=[];
 for(let s=1;s<full;s++)if(pop(s)>=5){
  let cols=E.filter((_,i)=>s>>i&1),v=positive(cols);
  if(v){gone|=full^s;A.push([cols,v]);if(gone===full)return A;}
 }
 return false;
}

const T=Array.from({length:256},(_,i)=>i).filter(x=>pop(x)===3);
const P=Array.from({length:64},(_,i)=>i).filter(x=>pop(x)===2);
const Q=Array.from({length:64},(_,i)=>i).filter(x=>pop(x)===3);
const B=new Map();
function accept(rows){
 let E=Array.from({length:6},(_,j)=>rows.reduce((x,r,i)=>x+((r>>j&1)<<i),0)).sort((a,b)=>a-b);
 if(new Set(E).size!==6||E.some(x=>pop(x)!==3))return;
 let sig=E.join(",");if(!B.has(sig)&&positive(E))B.set(sig,E);
}
for(const n of [6,7]){
 let d=Array(6).fill(0),rows=[];
 function rec(start){
  if(rows.length===n){
   if(n===7){
    const q=d.reduce((m,v,i)=>m|((v===2)<<i),0);if(pop(q)===4&&d.every(v=>v>=2))accept([...rows,q]);
   } else {
    for(const q of Q){
     let z=0,ok=true;
     for(let i=0;i<6;i++){
      const delta=3-d[i]-(q>>i&1);
      if(delta<0||delta>1){ok=false;break}
      z|=delta<<i;
     }
     if(ok&&q<=z&&pop(z)===3)accept([...rows,q,z]);
    }
   }
   return;
  }
  for(let k=start;k<P.length;k++){
   const m=P[k];if(d.some((v,i)=>v===3&&(m>>i&1)))continue;
   for(let i=0;i<6;i++)d[i]+=m>>i&1;
   rows.push(m);rec(k);rows.pop();
   for(let i=0;i<6;i++)d[i]-=m>>i&1;
  }
 }
 rec(0);
}
// The singleton case is one isolated triple plus a complemented 5-cycle.
const cyc=[24,48,96,192,136];
const e=[7,...cyc.map(m=>248^m)];
if(!positive(e))throw Error("cycle");
B.set(e.join(","),e);
function span(E,m){
 let A=Array.from({length:8},(_,i)=>[...E,m].map(x=>x>>i&1));
 for(let c=0;c<6;c++){
  let p=A.findIndex((r,i)=>i>=c&&r[c]);if(p<0)throw Error("rank");
  [A[c],A[p]]=[A[p],A[c]];
  for(let i=c+1;i<8;i++)if(A[i][c]){
   const q=A[c][c],b=A[i][c];A[i]=A[i].map((x,j)=>j<c?0:checked(q*x-b*A[c][j]));
  }
 }
 return !A[6][6]&&!A[7][6];
}
let tested=0;
for(const E of B.values()){
 const L=T.filter(m=>!E.includes(m)&&span(E,m));
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
  tested++;
  const F=[...E,L[i],L[j]],w=witnesses(F);
  if(w) throw Error('Found an eight-view family: '+F);
 }
}


const base=[7,56,200,208,224], L=T.filter(x=>!base.includes(x));
const cache=new Map();
function remains(F) {
 for(let s=0;s<128;s++)if(pop(s)>=5){
  const E=F.filter((_,i)=>s>>i&1), key=E.join(",");
  if(!cache.has(key))cache.set(key,!!positive(E));
  if(cache.get(key))return true;
 }
 return false;
}
let variants=0;
for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)for(let k=j+1;k<L.length;k++){
 variants++;
 let F=[...base,L[i],L[j],L[k]];
 if(base.every(m=>remains(F.filter(q=>q!==m))))throw Error('Unexpected extension: '+F);
}
function rescale(control) {
 const W=witnesses(control);
 if(!W)throw Error('Positive control');
 let avoided=0;
 for(const [edges,weights] of W){
  let den=weights.reduce((v,r)=>v*Math.abs(r[1]),1);
  if(!Number.isSafeInteger(den))throw Error('denominator');
  for(let i=0;i<8;i++){
   let n=0;
   for(let j=0;j<edges.length;j++)if(edges[j]>>i&1)n+=weights[j][0]*(den/weights[j][1]);
   if(n!==3*den)throw Error('marginal');
  }
  for(let i=0;i<control.length;i++)if(!edges.includes(control[i]))avoided|=1<<i;
 }
 if(avoided!==(1<<control.length)-1)throw Error('deletion');
}
rescale([...base,14,112,145,161,193]);
if(B.size!==135||tested!==1082||variants!==20825)throw Error('Unexpected counts');
console.log({canonicalFiveExtensions:variants, sixSupportRepresentatives:B.size, sixSupportSpanExtensions:tested, maximumInteger});
