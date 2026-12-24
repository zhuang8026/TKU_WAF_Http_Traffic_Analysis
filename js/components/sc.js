// 標頭數量與處理時間（抽樣散布圖，並標出 5 個以下／6 個以上兩組的中位數）
defineCard('sc',{title:'標頭數量與處理時間（散布圖）',
render(R,el){const two=[[],[]];for(const i of R.idx)two[HD[i]>5?1:0].push(TX[i]);two.forEach((a,k)=>two[k]=Uint32Array.from(a).sort());
 const[s,w,h]=svg(el.box,'標頭數量與處理時間散布圖'),L=54,T=22,B=42,W=w-L-8,H=h-T-B,XM=15,x=v=>L+(v+.5)/(XM+1)*W,y=v=>T+H-(Math.max(LO,Math.min(HI,Math.log10(Math.max(1,v))))-LO)/(HI-LO)*H;
 for(const[t,l]of TK){const Y=T+H-(t-LO)/(HI-LO)*H;E(s,'line',{x1:L,x2:w-8,y1:Y,y2:Y,stroke:C.line});E(s,'text',{x:L-7,y:Y+4,'text-anchor':'end'},l)}E(s,'line',{x1:L,x2:w-8,y1:T+H,y2:T+H,stroke:C.ax});for(let v=0;v<=XM;v+=3)E(s,'text',{x:x(v),y:T+H+17,'text-anchor':'middle'},v);E(s,'text',{x:L+W/2,y:h-4,'text-anchor':'middle'},'標頭數量（個）');
 // 固定種子的亂數抽樣，最多 2500 點，畫面每次都一樣
 const M=2500,stp=Math.max(1,R.n/M);let z=7;const rnd=()=>(z=(z*16807)%2147483647)/2147483647,g=E(s,'g',{'fill-opacity':.3});for(let k=0;k<R.n;k+=stp){const i=R.idx[Math.floor(k+rnd()*Math.min(stp,R.n-1-k))];if(HD[i]<=XM)E(g,'circle',{cx:(x(HD[i])+(rnd()-.5)*W/(XM+1)*.75).toFixed(1),cy:y(TX[i]).toFixed(1),r:2.2,fill:BK[i]?C.b:C.n})}
 const hw=W/(XM+1)/2;E(s,'line',{x1:x(5.5),x2:x(5.5),y1:T,y2:T+H,stroke:C.ax,'stroke-dasharray':'4 4'});
 two.forEach((a,k)=>{if(a.length<30)return;const v=q(a,.5),x1=(k?x(6):x(0))-hw+3,x2=(k?x(XM):x(5))+hw-3;E(s,'line',{x1,x2,y1:y(v),y2:y(v),stroke:'#fff','stroke-width':7});E(s,'line',{x1,x2,y1:y(v),y2:y(v),stroke:C.red,'stroke-width':3.5,'stroke-linecap':'round'});E(s,'text',{x:(x1+x2)/2,y:11,'text-anchor':'middle',class:'v',style:'fill:'+C.red},(k?'6 個以上 ':'5 個以下 ')+ms(v));
  hover(E(s,'rect',{x:x1,y:T,width:x2-x1,height:H,fill:'transparent',tabindex:0}),()=>[k?'標頭 6 個以上':'標頭 5 個以下','中位數 '+ms(v)+'（紅線）',f0(a.length)+' 筆'])})}});
