// 攔截狀況（只跟著期間變，不受狀態篩選影響）
defineCard('donut',{title:'攔截狀況',
render(R,el){pie(el.box,[['被擋下',R.g[1].length,C.b],['沒被擋下',R.g[0].length,C.n]],'被擋下')}});
