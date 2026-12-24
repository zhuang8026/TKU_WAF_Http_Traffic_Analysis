// 送出最多請求的 IP（前 10 名）
defineCard('ip',{title:'送出最多請求的 IP',note:true,kind:'table',
render(R,el){const mx=R.ips[0]?.[1]||1,k=Math.max(1,Math.ceil(R.ips.length*.01));let c=0;for(let i=0;i<k&&i<R.ips.length;i++)c+=R.ips[i][1];el.note.textContent='前 1%（'+k+' 個）占 '+pc(c/R.n)+'%';
 tbl(el.table,[['排名','l'],['來源','l'],['請求數',''],['占比',''],['','l'],['被擋下','']],R.ips.slice(0,10).map((r,i)=>{const b=document.createElement('i');b.className='bar';b.style.width=r[1]/mx*130+'px';return[i+1,ipName(r[0]),f0(r[1]),pc(r[1]/R.n)+'%',b,f0(r[2])]}))}});
