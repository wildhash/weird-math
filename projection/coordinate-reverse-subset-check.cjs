const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n;};const all=Array.from({length:256},(_,i)=>i),T=all.filter(x=>pop(x)===3), V=all.filter(x=>pop(x)===5), E=V.map(x=>{let a=0,b=0;for(let i=0;i<56;i++)if((x&T[i])===T[i]){if(i<32)a|=1<<i;else b|=1<<(i-32)}return [a,b]});let visits=0,win=null;const P=[0];
function rec(start,a,b,k){if(a===-1&&b===16777215){win=P.map(i=>V[i]);return true;}if(!k||56-pop(a)-pop(b)>10*k)return false;for(let i=start;i<=56-k;i++){P.push(i);visits++;if(rec(i+1,a|E[i][0],b|E[i][1],k-1))return true;P.pop();}return false;}
rec(1,...E[0],6);
if(win!==null||visits!==1870576)throw Error("seven-view exclusion");
const count7=visits;
visits=0;
if(!rec(1,...E[0],7)||win.length!==8||!T.every(t=>win.some(s=>(s&t)===t)))throw Error("eight-view control");
const full=(3+.6*Math.sqrt(5))/8, lower=(1+.6*Math.sqrt(2))/3;
if(full>.6||lower<=.6)throw Error("tolerance comparison");
console.log({sevenViewSearchNodes:count7,eightViewSearchNodes:visits,retainedMasks:win,lower});


// Exact certificates for the nine vertices created by clipping the block simplex.
const isBelow = (D,L,Q,n,d) => {
  const c=n*D-d*L;
  return c>0 && c*c>n*n*Q;
};
let crossings=0;
for (let h=2;h<=4;h++) for (let j=2;j<=4;j++) {
  const A=j-1, B=h-1, D=h*A+j*B, L=(h-1)*A, Q=A*A+j*B*B;
  if ((j-1)*B!==L || !isBelow(D,L,Q,3,5)) throw Error("crossing certificate");
  if ((h===4 && j===2) ? !(D===10 && L===3 && Q===19 && (531*D-1000*L)**2<531**2*Q)
                        : !isBelow(D,L,Q,531,1000))
    throw Error("maximum threshold certificate");
  crossings++;
}

// Finite control against direct evaluation of all eight supplied views.
// These samples are not used by the proof.
const blocks=V.filter(v=>(v&15)===15||(v&240)===240);
if(blocks.length!==8||!T.every(t=>blocks.some(v=>(v&t)===t))) throw Error("block design");
const epsilons=[3/(10-Math.sqrt(19)), 8/15, .6, .63, 1];
const w=Array(8).fill(0);
let checks=0;
function grid(i,n){
  if(i<7){for(let x=0;x<=n;x++){w[i]=x;grid(i+1,n-x);}return;}
  w[7]=n;
  for(const e of epsilons){
    let allowance=Infinity;
    for(const view of blocks){
      let omitted=0, squared=0;
      for(let a=0;a<8;a++) if(view&(1<<a)) squared+=w[a]*w[a]; else omitted+=w[a];
      allowance=Math.min(allowance,omitted+e*Math.sqrt(squared));
    }
    if(allowance>10*e+1e-10) throw Error("block design grid");
    checks++;
  }
}
grid(0,10);
if(checks!==97240) throw Error("incomplete grid");
console.log({crossings, gridChecks:checks, certifiedMinimumTolerance:epsilons[0]});
