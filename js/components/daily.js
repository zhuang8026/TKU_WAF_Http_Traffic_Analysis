// 每日數字表
defineCard('daily',{title:'每日數字',wide:true,kind:'table',
render(R,el){const a=[];for(let d=st.from;d<=st.to;d++)a.push(have.has(d)?[md(D[d]),f0(R.day[d][0]+R.day[d][1]),f0(R.day[d][1]),pc(R.day[d][1]/(R.day[d][0]+R.day[d][1]))+'%',f0(R.dIp[d]),R.dMed[d]==null?'－':ms(R.dMed[d])]:[md(D[d]),'沒有資料','','','','']);
 tbl(el.table,[['日期','l'],['全部請求',''],['被擋下',''],['被擋下比例',''],['來源 IP',''],['處理時間中位數','']],a)}});
