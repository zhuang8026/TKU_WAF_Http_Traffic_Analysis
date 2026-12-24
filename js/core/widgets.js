// 可重複使用的小元件：環圈圖、表格

// 環圈圖：rows=[[名稱, 數量, 顏色], ...]，中間顯示 main 那一項的比例
function pie(box,rows,main){const[s,w,h]=svg(box,'環圈圖'),tot=rows.reduce((a,r)=>a+r[1],0)||1,lh=rows.length*23+4,R=Math.max(40,Math.min(w/2-6,(h-lh)/2-4)),cx=w/2,cy=R+3,r=R*.64;let a=-Math.PI/2;
 rows.forEach(([n,v,c])=>{if(!v)return;const f=Math.min(v/tot,.99999),b=a+f*2*Math.PI,p=(A,k)=>(cx+Math.cos(A)*k).toFixed(2)+' '+(cy+Math.sin(A)*k).toFixed(2),g=f>.5?1:0;hover(E(s,'path',{d:`M${p(a,R)}A${R} ${R} 0 ${g} 1 ${p(b,R)}L${p(b,r)}A${r} ${r} 0 ${g} 0 ${p(a,r)}Z`,fill:c,stroke:'#fff','stroke-width':2,tabindex:0}),()=>[n,f0(v)+' 筆（'+pc(v/tot)+'%）']);a=b});
 const m=rows.find(x=>x[0]===main);E(s,'text',{x:cx,y:cy+4,'text-anchor':'middle',class:'v',style:'font-size:'+Math.min(28,R*.36)+'px'},pc(m[1]/tot)+'%');E(s,'text',{x:cx,y:cy+22,'text-anchor':'middle'},main);
 const lw=Math.min(w,230),x0=(w-lw)/2;rows.forEach(([n,v,c],i)=>{const y=h-lh+17+i*23;E(s,'rect',{x:x0,y:y-10,width:11,height:11,rx:2,fill:c});E(s,'text',{x:x0+18,y,style:'fill:'+C.ink},n);E(s,'text',{x:x0+lw,y,'text-anchor':'end',class:'v'},f0(v)+' ('+pc(v/tot)+'%)')})}

// 表格：hd=[[欄名, class], ...]；rows 的值可以是文字或 DOM 節點
function tbl(t,hd,rows){const mk=(tag,v,c)=>{const e=document.createElement(tag);if(c)e.className=c;v instanceof Node?e.appendChild(v):e.textContent=v;return e};const h=document.createElement('thead'),r=document.createElement('tr');hd.forEach(([n,c])=>r.appendChild(mk('th',n,c)));h.appendChild(r);const b=document.createElement('tbody');rows.forEach(a=>{const r=document.createElement('tr');a.forEach((v,i)=>r.appendChild(mk('td',v,hd[i][1])));b.appendChild(r)});t.replaceChildren(h,b)}
