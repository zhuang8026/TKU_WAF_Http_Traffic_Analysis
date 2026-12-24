// 篩選狀態與依狀態算出的彙總結果
// st.from/st.to：日期索引；st.b：-1 全部、1 被擋下、0 沒被擋下；st.v：目前頁面；st.pg：明細頁碼
const st={from:0,to:ND-1,b:-1,v:'home',pg:0};
let R; // 最近一次 calc() 的結果，由 app.js 更新

// 依目前篩選彙總。g（兩組處理時間）與 day 只受期間影響，其餘也受狀態影響
function calc(){const idx=[],gr=[[],[]],perDay=Array.from({length:ND},()=>[]);const day=Array.from({length:ND},()=>[0,0]);
 const cat=META.cats.map(()=>[0,0]),mt=META.methods.map(()=>0),src=new Uint32Array(65536),srcB=new Uint32Array(65536),dIp=Array.from({length:ND},()=>new Set());let sum=0;
 for(let i=0;i<N;i++){const d=DAY[i];if(d<st.from||d>st.to)continue;const b=BK[i];gr[b].push(TX[i]);day[d][b]++;if(st.b>=0&&b!==st.b)continue;idx.push(i);sum+=TX[i];perDay[d].push(TX[i]);src[SRC[i]]++;srcB[SRC[i]]+=b;dIp[d].add(SRC[i]);mt[MT[i]]++;for(let c=0;c<cat.length;c++)if(CAT[i]>>c&1)cat[c][b]++}
 const g=gr.map(a=>Uint32Array.from(a).sort()),s=Uint32Array.from(idx,i=>TX[i]).sort(),n=idx.length;const ips=[];for(let k=0;k<65536;k++)if(src[k])ips.push([k,src[k],srcB[k]]);ips.sort((a,b)=>b[1]-a[1]);
 return{idx,n,g,s,day,cat,mt,ips,mean:sum/n,med:q(s,.5),dMed:perDay.map(a=>a.length?q(Uint32Array.from(a).sort(),.5):null),dIp:dIp.map(x=>x.size)}}

// 目前篩選下的圖例（沒被擋下／被擋下）
const LG=()=>st.b<0?[['沒被擋下',C.n],['被擋下',C.b]]:[[st.b?'被擋下':'沒被擋下',st.b?C.b:C.n]];
