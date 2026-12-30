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

function fast(G){
 const n=G.length,M=Array.from({length:8},(_,i)=>[...G.map(f=>f>>i&1),3]);let k=0;
 const piv=[],free=[];
 for(let j=0;j<n;j++){
  let p=k;while(p<8&&!M[p][j])p++;
  if(p===8){free.push(j);continue;}
  [M[k],M[p]]=[M[p],M[k]];
  for(let i=0;i<8;i++)if(i!==k&&M[i][j]){
   const q=M[k][j],b=M[i][j],R=M[i];let g=0;
   for(let h=0;h<=n;h++){R[h]=checked(q*R[h]-b*M[k][h]);let x=Math.abs(R[h]);while(x){[g,x]=[x,g%x]}}
   if(g>1)for(let h=0;h<=n;h++)R[h]/=g;
  }
  piv.push(j);k++;
 }
 if(M.slice(k).some(r=>r[n]))return false;
 if(free.length<=1)return false;
 if(free.length!==2)return !!witnesses(G);
 const [u,v]=free;
 const R=G.map((_,i)=>i===u?[1,0,0]:i===v?[0,1,0]:(()=>{const r=M[piv.indexOf(i)],s=Math.sign(r[i]);return [-s*r[u],-s*r[v],s*r[n]];})());
 let mask=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  const [a,b,c]=R[i],[e,f,g]=R[j];let d=checked(a*f-b*e);
  if(!d)continue;const s=Math.sign(d),x=checked(s*(b*g-c*f)),y=checked(s*(c*e-a*g));d*=s;
  let z=0,h=0;
  for(;h<n;h++){const [A,B,C]=R[h],v=checked(A*x+B*y+C*d);if(v<0)break;if(!v)z|=1<<h;}
  if(h===n){mask|=z;if(mask===(1<<n)-1)return true;}
 }
 return false;
}

const str=f=>Array.from({length:8},(_,i)=>f>>i&1?String(i+1):"").join("");
function minDeg(E){return Math.min(...Array.from({length:8},(_,i)=>E.filter(f=>f>>i&1).length));}
function choose(L,n,fn,s=0,A=[]){if(!n){fn(A);return;}for(let i=s;i<=L.length-n;i++){A.push(L[i]);choose(L,n-1,fn,i+1,A);A.pop();}}
function assert(ok,msg){if(!ok)throw Error(msg);}
const five=[7,56,200,208,224];
let c5=0,f5=0;
choose(T.filter(f=>!five.includes(f)),4,A=>{
 c5++;
 const E=[...five,...A];if(minDeg(E)<2)return;
 f5++;assert(!fast(E),"Found 9 (five case): "+E.map(str));
});
assert(c5===249900&&f5===160950,"Unexpected five counts");
console.log({c5,f5});
function residue(E,m){
 let A=Array.from({length:8},(_,i)=>[...E,m].map(x=>x>>i&1));
 for(let c=0;c<6;c++){
  let p=c;while(p<8&&!A[p][c])p++;assert(p<8,"rank");
  [A[c],A[p]]=[A[p],A[c]];
  for(let i=c+1;i<8;i++)if(A[i][c]){
   const q=A[c][c],b=A[i][c];A[i]=A[i].map((x,j)=>j<c?0:checked(q*x-b*A[c][j]));
  }
 }
 return [A[6][6],A[7][6]];
}
function reducedPair(x,y){
 if(!x)return "v";
 let a=Math.abs(x),b=Math.abs(y);while(b){[a,b]=[b,a%b]}
 return [Math.abs(x)/a,Math.sign(x)*y/a].join(",");
}
let c6=0,z6=0,d6=0;
for(const E of B.values()){
 const D=new Map(),Z=[];
 for(const f of T)if(!E.includes(f)){
  const [x,y]=residue(E,f);
  if(!x&&!y){Z.push(f);continue;}
  const key=reducedPair(x,y);
  if(!D.has(key))D.set(key,[]);D.get(key).push(f);
 }
 for(const L of D.values()){
  choose([...L,...Z],3,A=>{
   if(!L.includes(A[0]))return;
   c6++;
   const F=[...E,...A];
   if(minDeg(F)<2){d6++;return;}
   assert(!fast(F),"Found 9 (six case): "+F.map(str));
  });
 }
 choose(Z,3,A=>{z6++;const F=[...E,...A];assert(!fast(F),"Found 9 (zero case): "+F.map(str));});
}
assert(B.size===135&&c6===298896&&z6===1272&&d6===1665,"Unexpected six counts");
console.log({c6,z6,d6,representatives:B.size});
const U=511;
const rot=(r,d)=>((r<<d)|(r>>(9-d)))&U;
const masks=k=>Array.from({length:512},(_,i)=>i).filter(x=>pop(x)===k);
const D=[[],[],[],masks(3).filter(r=>!(r&rot(r,1))),masks(4),masks(5),masks(6)];
const cases=[[3,3,3,3,3,4,4,4],[3,3,3,3,3,3,4,5],[3,3,3,3,3,3,3,6]];
const K=Array.from({length:9},(_,j)=>Array.from({length:9},(_,i)=>i).filter(i=>i!==j&&i!==(j+1)%9));
const expected=[[452434,384884],[37551,34497],[128,128]];
for(let t=0;t<cases.length;t++){
 const order=cases[t],rows=[],cols=Array(9).fill(0);
 let leaves=0,distinct=0;
 function search(k,start,reps){
  if(k===8){
   leaves++;
   const G=Array.from({length:9},(_,i)=>rows.reduce((m,r,j)=>m|((r>>i&1)<<j),0));
   if(new Set(G).size!==9)return;
   distinct++;
   assert(!K.every(I=>positive(I.map(i=>G[i]))),"Found 9 (seven case): "+G.map(str));
   return;
  }
  const L=D[order[k]];
  const needed=cols.reduce((m,x,i)=>m|(x===3-(8-k)?1<<i:0),0);
  const banned=cols.reduce((m,x,i)=>m|(x===3?1<<i:0),0);
  for(let j=start;j<L.length;j++){
   const r=L[j];
   if(r&banned||(r&needed)!==needed||(k===7&&r!==(U^banned)))continue;
   if(!k&&Array.from({length:8},(_,i)=>rot(r,i+1)).some(x=>x<r))continue;
   const repeat=rows.includes(r);
   if(repeat&&reps)continue;
   if(rows.some(v=>v!==r&&((v&r)===v||(order[k]===3&&pop(v&r)>=2))))continue;
   rows.push(r);for(let i=0;i<9;i++)cols[i]+=r>>i&1;
   search(k+1,order[k]===order[k+1]?j:0,reps||repeat);
   rows.pop();for(let i=0;i<9;i++)cols[i]-=r>>i&1;
  }
 }
 search(0,0,false);
 assert(expected[t][0]===leaves&&expected[t][1]===distinct,"Unexpected polygon counts");
 console.log({order,leaves,distinct});
}
const control=[...five,14,112,145,161,193];
for(const e of control)assert([five,[14,112,145,161,193]].some(F=>!F.includes(e)&&positive(F)),"Positive control");
console.log({maximumInteger});
