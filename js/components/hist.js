// 處理時間分布（對數軸直方圖，標出中位數與平均數）
defineCard('hist',{title:'處理時間分布（直方圖）',
render(R,el){const[s,w,h]=svg(el.box,'處理時間直方圖'),L=44,T=38,B=26,W=w-L-8,H=h-T-B,K=44,bins=new Array(K).fill(0);for(const v of R.s)bins[Math.max(0,Math.min(K-1,Math.floor((Math.log10(Math.max(1,v))-LO)/(HI-LO)*K)))]++;
 const mx=Math.max(1,...bins),stp=nice(mx),top=Math.ceil(mx/stp)*stp,y=v=>T+H-v/top*H;for(let v=0;v<=top;v+=stp){E(s,'line',{x1:L,x2:w-8,y1:y(v),y2:y(v),stroke:v?C.line:C.ax});E(s,'text',{x:L-7,y:y(v)+4,'text-anchor':'end'},tnum(v))}
 for(const[t,l]of TK)E(s,'text',{x:L+(t-LO)/(HI-LO)*W,y:h-6,'text-anchor':'middle'},l);const bw=W/K,col=st.b<0?C.all:st.b?C.b:C.n;
 bins.forEach((v,i)=>{const x=L+i*bw;if(v)E(s,'rect',{x:x+.7,y:y(v),width:Math.max(1,bw-1.4),height:Math.max(1,T+H-y(v)),rx:1.5,fill:col});const a=10**(LO+i*(HI-LO)/K),b=10**(LO+(i+1)*(HI-LO)/K);hover(E(s,'rect',{x,y:T,width:bw,height:H,fill:'transparent'}),()=>[ms(a)+' ～ '+ms(b),f0(v)+' 筆'])});
 const xm=lx(R.med,L,W),xa=lx(R.mean,L,W);E(s,'line',{x1:xm,x2:xm,y1:T-4,y2:T+H,stroke:C.red,'stroke-width':2.2});E(s,'line',{x1:xa,x2:xa,y1:T-4,y2:T+H,stroke:C.ink,'stroke-width':1.8,'stroke-dasharray':'5 4'});
 const tx=Math.min(xm,w-190);E(s,'text',{x:tx,y:12,class:'v',style:'fill:'+C.red},'中位數 '+ms(R.med)+'（實線）');E(s,'text',{x:tx,y:29,class:'v'},'平均數 '+ms(R.mean)+'（虛線）')}});
