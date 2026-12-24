// 請求明細（每頁 50 筆，附分頁）
defineCard('raw',{title:'請求明細',wide:true,note:true,kind:'table',
setup(el,redraw){const pg=html('div','pg'),btn=t=>{const b=html('button','btn',t);b.type='button';return b};
 el.pv=btn('上一頁');el.pn=html('span');el.nx=btn('下一頁');pg.append(el.pv,el.pn,el.nx);el.card.append(pg);
 el.pv.onclick=()=>{st.pg--;redraw()};el.nx.onclick=()=>{st.pg++;redraw()}},
render(R,el){const P=50,pages=Math.max(1,Math.ceil(R.n/P));st.pg=Math.min(st.pg,pages-1);el.note.textContent='共 '+f0(R.n)+' 筆';el.pn.textContent='第 '+f0(st.pg+1)+' / '+f0(pages)+' 頁';el.pv.disabled=!st.pg;el.nx.disabled=st.pg>=pages-1;
 tbl(el.table,[['日期','l'],['來源','l'],['方法','l'],['規則分類','l'],['標頭數量',''],['網址長度',''],['處理時間',''],['狀態','l']],R.idx.slice(st.pg*P,st.pg*P+P).map(i=>{const g=document.createElement('span');g.className='tag t'+BK[i];g.textContent=BK[i]?'被擋下':'沒被擋下';const c=META.cats.filter((_,k)=>CAT[i]>>k&1);return[md(D[DAY[i]]),ipName(SRC[i]),META.methods[MT[i]],c.slice(0,2).join('、')+(c.length>2?' 等 '+c.length+' 類':'')||'其他分類',HD[i],URLN[i],ms(TX[i]),g]}))}});
