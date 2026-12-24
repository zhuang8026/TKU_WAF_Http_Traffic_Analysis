// 和處理時間的 Spearman 相關係數
defineCard('rho',{title:'和處理時間的相關係數',
render(R,el){const[s,w,h]=svg(el.box,'相關係數長條圖'),rows=[['標頭數量',spearman(R.idx,HD)],['網址長度',spearman(R.idx,URLN)]],W=w-16;
 rows.forEach(([n,v],i)=>{const y=34+i*110;E(s,'text',{x:8,y,style:'font-size:15px;fill:'+C.ink},n);E(s,'text',{x:w-8,y,'text-anchor':'end',class:'v',style:'font-size:22px'},v.toFixed(2));E(s,'rect',{x:8,y:y+12,width:W,height:16,rx:3,fill:C.track});E(s,'rect',{x:8,y:y+12,width:Math.max(2,Math.abs(v)*W),height:16,rx:3,fill:C.red});E(s,'text',{x:8,y:y+48},Math.abs(v)<.3?'幾乎無關':Math.abs(v)<.7?'中等相關':'高度相關')});E(s,'text',{x:8,y:h-24},'0 是沒關係，1 是一起變大');E(s,'text',{x:8,y:h-5},'有相關不代表有因果')}});
