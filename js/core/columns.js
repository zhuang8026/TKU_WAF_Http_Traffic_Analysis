// 把 data.js 的 B64 解碼成欄位陣列（欄式存放，每欄 N 筆，依序排列）
const N=META.n;
const[TX,SRC,CAT,URLN,DAY,HD,BK,MT]=(()=>{
 const bin=atob(B64),buf=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);
 let o=0;const take=(T,b)=>{const a=new T(buf.buffer,o,N);o+=b*N;return a};
 return[
  take(Uint32Array,4), // TX   處理時間（微秒）
  take(Uint16Array,2), // SRC  來源 IP 編號
  take(Uint16Array,2), // CAT  規則分類（位元遮罩，對應 META.cats）
  take(Uint16Array,2), // URLN 網址長度
  take(Uint8Array,1),  // DAY  日期索引（對應 META.days）
  take(Uint8Array,1),  // HD   標頭數量
  take(Uint8Array,1),  // BK   是否被擋下（1/0）
  take(Uint8Array,1),  // MT   請求方法（對應 META.methods）
 ]})();
const D=META.days,ND=D.length,have=new Set(META.have);
