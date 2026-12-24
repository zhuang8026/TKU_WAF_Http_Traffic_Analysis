// 每日可疑請求數（折線面積圖）
defineCard('day',{title:'每日可疑請求數',wide:true,legend:true,
render(R,el){const[s,w,h]=svg(el.box,'每日可疑請求數'),L=46,B=26,T=20,W=w-L-14,H=h-T-B,days=[];for(let d=st.from;d<=st.to;d++)days.push(d);const m=days.length,val=(d,b)=>b<0?R.day[d][0]+R.day[d][1]:R.day[d][b];
 const mx=Math.max(1,...days.map(d=>val(d,st.b))),stp=nice(mx),top=Math.ceil(mx*1.02/stp)*stp,x=i=>L+(m>1?i*W/(m-1):W/2),y=v=>T+H-v/top*H;
 for(let v=0;v<=top;v+=stp){E(s,'line',{x1:L,x2:w-14,y1:y(v),y2:y(v),stroke:v?C.line:C.ax});E(s,'text',{x:L-7,y:y(v)+4,'text-anchor':'end'},tnum(v))}
 const ev=Math.ceil(m/Math.max(2,Math.floor(W/58)));days.forEach((d,i)=>i%ev===0&&E(s,'text',{x:x(i),y:h-6,'text-anchor':'middle'},md(D[d])));
 // 缺資料的日子把線斷開
 const ser=(b,c)=>{let segs=[],cur=null;days.forEach((d,i)=>{if(!have.has(d)){cur=null;return}if(!cur){cur=[];segs.push(cur)}cur.push([x(i),y(val(d,b))])});segs.forEach(a=>{const p=a.map(v=>v[0].toFixed(1)+' '+v[1].toFixed(1)).join('L');E(s,'path',{d:`M${p}L${a.at(-1)[0]} ${T+H}L${a[0][0]} ${T+H}Z`,fill:c,'fill-opacity':.13});E(s,'path',{d:'M'+p,fill:'none',stroke:c,'stroke-width':2.2,'stroke-linejoin':'round'});if(m<10)a.forEach(v=>E(s,'circle',{cx:v[0],cy:v[1],r:4,fill:c}))})};
 if(st.b<0){ser(-1,C.all);ser(1,C.b)}else ser(st.b,st.b?C.b:C.n);
 const pk=days.reduce((p,d)=>val(d,st.b)>val(p,st.b)?d:p),px=x(pk-st.from),anc=px>w-120?'end':px<L+60?'start':'middle';E(s,'text',{x:px,y:y(val(pk,st.b))-9,'text-anchor':anc,class:'v',style:'fill:'+C.red},md(D[pk])+'：'+f0(val(pk,st.b)));
 const cr=E(s,'line',{y1:T,y2:T+H,stroke:C.ink,opacity:0}),hit=E(s,'rect',{x:L-8,y:0,width:W+16,height:h,fill:'transparent'});
 hit.addEventListener('pointermove',e=>{const r=s.getBoundingClientRect(),i=Math.max(0,Math.min(m-1,Math.round((e.clientX-r.left-L)/(W/Math.max(1,m-1))))),d=days[i];cr.setAttribute('x1',x(i));cr.setAttribute('x2',x(i));cr.setAttribute('opacity',.45);show(e,have.has(d)?[md(D[d]),...(st.b<0?['全部 '+f0(val(d,-1))+' 筆','被擋下 '+f0(val(d,1))+' 筆']:[f0(val(d,st.b))+' 筆'])]:[md(D[d]),'沒有這天的資料'])});hit.addEventListener('pointerleave',()=>{hide();cr.setAttribute('opacity',0)});
 legend(el.legend,st.b<0?[['全部',C.all],['被擋下',C.b]]:LG())}});
