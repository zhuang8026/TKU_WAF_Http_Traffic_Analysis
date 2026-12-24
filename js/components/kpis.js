// 頂部四個重點數字，每個附每日趨勢的小折線圖
const KPI={
 items:[['可疑請求','home'],['來源 IP','ip'],['被擋下的比例','shield'],['處理時間中位數','perf']],
 mount(sec){
  sec.innerHTML=this.items.map(k=>`<div class="kpi"><div class="ic">${icon(k[1])}</div><div><span>${k[0]}</span><b></b></div><div class="spark"></div></div>`).join('');
  this.val=[...sec.querySelectorAll('.kpi b')];this.sp=[...sec.querySelectorAll('.spark')]},
 spark(box,vals,c){const[s,w,h]=svg(box,'每日趨勢');const p=vals.map((v,i)=>[i,v]).filter(a=>a[1]!=null);if(p.length<2)return;const mx=Math.max(...p.map(a=>a[1])),n=vals.length-1;const P=p.map(([i,v])=>(i/n*w).toFixed(1)+' '+(h-3-(mx?v/mx:0)*(h-8)).toFixed(1));
  E(s,'path',{d:'M'+P.join('L')+`L${p.at(-1)[0]/n*w} ${h}L${p[0][0]/n*w} ${h}Z`,fill:c,'fill-opacity':.12});E(s,'path',{d:'M'+P.join('L'),fill:'none',stroke:c,'stroke-width':1.8,'stroke-linejoin':'round'})},
 update(R){const set=(i,v,u)=>{const e=this.val[i];e.textContent=v;if(u){const m=document.createElement('small');m.textContent=u;e.appendChild(m)}};
  const tot=R.g[0].length+R.g[1].length,ds=[];for(let d=st.from;d<=st.to;d++)ds.push(d);const per=f=>ds.map(d=>have.has(d)?f(d):null);
  set(0,f0(R.n),'筆');set(1,f0(R.ips.length),'個');set(2,tot?pc(R.g[1].length/tot):'0','%');const p=ms(R.med).split(' ');set(3,p[0],p[1]);
  const sp=this.sp;
  this.spark(sp[0],per(d=>st.b<0?R.day[d][0]+R.day[d][1]:R.day[d][st.b]),C.all);this.spark(sp[1],per(d=>R.dIp[d]),C.all);this.spark(sp[2],per(d=>R.day[d][1]/(R.day[d][0]+R.day[d][1])),C.b);this.spark(sp[3],per(d=>R.dMed[d]),C.red)}
};
