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
