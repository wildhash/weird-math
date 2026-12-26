function has(n,E,skip=-1){
 const adj=Array.from({length:n},()=>0);
 for(let i=0;i<E.length;i++)if(i!==skip){const [a,b]=E[i];adj[a]|=1<<b;adj[b]|=1<<a;}
 const M=Array(n).fill(-1);
 for(let a=0;a<n;a++){
  let seen=0;
  function aug(i){let s=adj[i]&~seen;while(s){const b=s&-s,j=31-Math.clz32(b);s^=b;if(seen&b)continue;seen|=b;if(M[j]<0||aug(M[j])){M[j]=i;return true;}}return false;}
  if(!aug(a))return false;
 }
 return true;
}
const em=(n)=>Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat();
function scan(n,m,early){
 const T=em(n),E=[],deg=Array(n).fill(0);let filtered=0,ok=0,first;
 function rec(s){
  if(E.length===m){
   if(deg.some(x=>x<2))return;
   filtered++;
   if(E.every((_,i)=>has(n,E,i))){ok++;if(!first)first=E.slice();if(early)return true;}
   return;
  }
  if(deg.reduce((a,b)=>a+Math.max(0,2-b),0)>2*(m-E.length))return;
  for(let j=s;j<=T.length-(m-E.length);j++){
   const [a,b]=T[j];deg[a]++;deg[b]++;E.push(T[j]);if(rec(j+1))return true;E.pop();deg[a]--;deg[b]--;
  }
 }
 rec(0);return {n,m,filtered,ok,first};
}

let types=0, parity=0,degrees=0,tests=0,unknown=0, neg=0,maxN=0; 
for(let b=1;b<=4;b++)for(let excess=1;excess<=2;excess++){
 if(b>2*excess)continue;
 const m=b+excess;
 const options=[];
 for(let a=0;a<b;a++)for(let q=a;q<b;q++)for(const l of a===q?[3,4]:[1,2,3]) options.push([a,q,l]);
 const P=[], D=Array(b).fill(0);
 function rec(s){
  if(P.length===m){
   types++;if(D.some(x=>x<3))return;degrees++;
   const v=b+P.reduce((z,[a,q,l])=>z+l-1,0);if(v%2===0)return;parity++;
   let reach=1;for(let i=0;i<b;i++)for(const [a,q] of P)if(reach&((1<<a)|(1<<q)))reach|=(1<<a)|(1<<q);
   if(reach!==(1<<b)-1)return;
   let n=b,E=[];
   for(const [a,q,l] of P){let p=a;for(let i=1;i<l;i++){E.push([p,n]);p=n++;}E.push([p,q]);}
   if(n!==v)throw Error("size");
   tests++;maxN=Math.max(maxN,n);
   if(!has(n,E)){unknown++;return;}
   if(E.some((_,i)=>!has(n,E,i))){neg++;return;}
   throw Error("Found robust odd kernel "+JSON.stringify({P,n,E}));
  }
  if(D.reduce((z,x)=>z+Math.max(0,3-x),0)>2*(m-P.length))return;
  for(let j=s;j<options.length;j++){const trip=options[j],[a,q,l]=trip;P.push(trip);D[a]++;D[q]++;rec(j+Number(l===1));D[a]--;D[q]--;P.pop();}
 }
 rec(0);
}
const W=[[0,1],[0,2],[0,3],[0,4],[1,2],[2,3],[3,4],[4,1]];
for(let n=5;n<=29;n+=2){
 const E=W.filter(([a,b])=>a!==1||b!==2); let p=1;
 for(let j=5;j<n;j++){E.push([p,j]);p=j;}E.push([p,2]);
 if(E.length!==n+3||!E.every((_,i)=>has(n,E,i)))throw Error("control"+n);
}
console.log({types,degrees,parity,tests,initiallyInfeasible:unknown,failedAfterLoss:neg,maxN});


function pop(x){let n=0;for(;x;x&=x-1)n++;return n;}
function preclusion(n,E,cutoff=E.length+1){
 const U=(1<<n)-1,adj=Array(n).fill(0);for(const [a,b] of E){adj[a]|=1<<b;adj[b]|=1<<a;}
 let min=cutoff;
 for(let S=0;S<=U;S++){
  const I0=U^S,k=pop(S)+1;if(k>pop(I0))continue;
  for(let I=I0;I;I=(I-1)&I0){
    if(pop(I)!==k)continue;
    let crossing=0,insideTwice=0;
    for(let a=0;a<n;a++)if(I>>a&1){
      crossing+=pop(adj[a]&(I0^I));insideTwice+=pop(adj[a]&I);
    }
    min=Math.min(min,crossing+insideTwice/2);
    if(min===0)return 0;
  }
 }
 return min; 
}
const witnesses=[
 [5,2,em(5)],
 [7,2,[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,5],[2,4],[2,5],[3,4],[3,6],[4,6],[5,6]]],
 [9,2,[[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,5],[2,4],[2,5],[3,6],[4,7],[5,8],[6,7],[6,8],[7,8]]],
 [11,2,[[0,8],[3,4],[4,8],[0,6],[1,5],[2,9],[8,10],[4,9],[0,10],[1,7],[5,7],[6,7],[0,2],[1,6],[3,9],[2,10],[3,5]]],
 [13,2,[[10,12],[11,12],[0,4],[0,1],[0,6],[0,8],[3,7],[2,9],[3,9],[1,11],[3,5],[4,8],[5,6],[1,2],[10,11],[7,9],[4,10],[5,7],[8,12],[2,6]]],
 [7,3,em(7).filter(([a,b])=>!["1,6","2,6","3,5","4,5"].includes([a,b].join(",")))],
 ...[9,11,13].map(n=>[n,3,em(n).filter(([a,b])=>Math.min(b-a,n-b+a)<=2)])
];
for(const [n,t,E] of witnesses){
 const p=preclusion(n,E);if(p<t+1)throw Error("Bad witness");
 console.log({n,t,m:E.length,p});
}
let candidates=0;
const n=9, P=[[0,1],[0,2],[0,3],[0,4]],D=[0,2,2,2,2,3,3,3,3];
function step(i){
 if(i===n){candidates++;if(preclusion(n,P,3)>=3)throw Error("Unexpected 14-edge schedule");return;}
 function choose(j,k){
  if(!k){step(i+1);return;}
  for(let h=j;h<=n-k;h++)if(D[h]>0){P.push([i,h]);D[h]--;choose(h+1,k-1);D[h]++;P.pop();}
 }
 choose(i+1,D[i]);
}
step(1);if(candidates!==6057)throw Error("Bad count");console.log({candidates});

function smallestLoss(n,E) {
 const U=(1<<n)-1;
 let certificate=null;
 for(let S=0;S<=U;S++) {
  const V=U^S,k=pop(S)+1;
  for(let I=V;I;I=(I-1)&V) {
   if(pop(I)!==k)continue;
   const lost=E.filter(([a,b])=>((V>>a)&1)&&((V>>b)&1)&&(((I>>a)&1)||((I>>b)&1)));
   if(certificate===null||lost.length<certificate.lost.length)certificate={S,I,lost};
  }
 }
 return certificate;
}
for(const [n,t,E] of witnesses) {
 const cut=smallestLoss(n,E);
 const surviving=E.filter(e=>!cut.lost.includes(e));
 if(cut.lost.length!==preclusion(n,E)||has(n,surviving))throw Error("Invalid deletion certificate");
}
console.log({deletionCertificates:witnesses.length});
