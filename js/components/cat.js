// 觸發的規則分類（前 7 名，依攔截狀態堆疊）
defineCard('cat',{title:'觸發的規則分類',legend:true,
render(R,el){const rows=META.cats.map((c,i)=>({c,a:R.cat[i][0],b:R.cat[i][1],t:R.cat[i][0]+R.cat[i][1]})).filter(r=>r.t).sort((p,r)=>r.t-p.t).slice(0,7),[s,w,h]=svg(el.box,'規則分類'),L=112,G=118,rh=Math.min(44,h/Math.max(1,rows.length)),W=w-L-G,mx=Math.max(1,...rows.map(r=>r.t));
 rows.forEach((r,i)=>{const bh=Math.min(20,rh*.6),y=i*rh+(rh-bh)/2,wa=r.a/mx*W,wb=r.b/mx*W,g=E(s,'g',{tabindex:0});E(g,'text',{x:L-8,y:y+bh/2+5,'text-anchor':'end',style:'fill:'+C.ink},r.c);
  if(r.a)E(g,'rect',{x:L,y,width:Math.max(1.5,wa),height:bh,rx:2,fill:C.n});if(r.b)E(g,'rect',{x:L+wa+(r.a?2:0),y,width:Math.max(1.5,wb),height:bh,rx:2,fill:C.b});
  E(g,'text',{x:L+wa+wb+7,y:y+bh/2+5,class:'v'},f0(r.t)+' ('+(r.t<R.n&&r.t/R.n>.995?pc(r.t/R.n):(r.t/R.n*100).toFixed(0))+'%)');E(g,'rect',{x:0,y:i*rh,width:w,height:rh,fill:'transparent'});hover(g,()=>[r.c,f0(r.t)+' 筆（'+pc(r.t/R.n)+'%）','沒被擋下 '+f0(r.a)+' 筆','被擋下 '+f0(r.b)+' 筆'])});
 legend(el.legend,LG())}});
