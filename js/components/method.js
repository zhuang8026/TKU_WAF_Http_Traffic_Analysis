// 請求方法
defineCard('method',{title:'請求方法',
render(R,el){pie(el.box,META.methods.map((m,i)=>[m,R.mt[i],C.ramp[i]]),'GET')}});
