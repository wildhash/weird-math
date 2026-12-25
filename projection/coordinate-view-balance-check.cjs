'use strict';
console.log((function check(){
const I=[0,1,2,3],edges=[3,5,9,6,10,12],es=[0,.1,.4,.6,.9,1.2,1.4];
const sum=a=>a.reduce((n,x)=>n+x,0),yes=(x,m)=>{if(!x)throw Error(m);};
const retained=(m,j)=>!!(m>>j&1);
let seed=1753,good=0,bad=0;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
for(let F=1;F<64;F++){
 const E=edges.filter((_,j)=>retained(F,j)),balanced=E.some(m=>E.includes(m^15));
 const covered=E.reduce((m,b)=>m|b,0);
 const v=balanced?null:(covered!==15?I.map(i=>retained(covered,i)?-I.filter(j=>!retained(covered,j)).length:4-I.filter(j=>!retained(covered,j)).length):I.map(j=>E.every(m=>retained(m,j))?-3:1));
 if(v)yes(sum(v)===0&&E.every(m=>sum(v.filter((_,i)=>retained(m,i)))<0),"separator");
 const b=(w,m,e)=>sum(w.filter((_,i)=>!retained(m,i)))+e*Math.hypot(...w.filter((_,i)=>retained(m,i)));
 for(const e of es){
  const floor=1+e/Math.sqrt(2);
  if(v){
   let t=.05,w,score,feasible;
   for(let n=0;n<36;n++){
    w=v.map(x=>.5+t*x);const den=Math.hypot(...w);w=w.map(x=>x/den);
    feasible=w.every(x=>x>=0)&&E.every(m=>{const a=w.filter((_,i)=>retained(m,i));return e*Math.max(...a)<=Math.hypot(...a)+1e-15});
    score=Math.min(...E.map(m=>b(w,m,e)));
    if(feasible&&score>floor+1e-12)break;
    t/=2;
   }
   yes(feasible&&score>floor+1e-12,"strict unclipped witness");
   bad++;
  }else for(let j=0;j<100;j++){
   let w=I.map(()=>rnd()**(j%7+1));const den=Math.hypot(...w);w=w.map(x=>x/den);
   yes(Math.min(...E.map(m=>b(w,m,e)))<=floor+1e-12,"matched bound");
   good++;
  }
 }
}
const groups=[[1,2,3],[4,5,6],[4,7,8],[5,7,8],[6,7,8]],weights=[3,2,1,1,1];
for(let i=1;i<=8;i++)yes(sum(groups.map((g,j)=>g.includes(i)?weights[j]:0))===3,"five-view balance");
return {balancedControls:good,improvingControls:bad,designCoordinatesChecked:8};
})());
