// 共用工具：顏色、圖示、數字格式、SVG、提示框、統計
// 顏色：三個主色來自 css/style.css 的 --red / --blue / --gray，其餘用相同比例混出（對應 CSS 的 color-mix）
const mix=(a,b,p)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const x=h(a),y=h(b);return'#'+x.map((v,i)=>Math.round(v*p+y[i]*(1-p)).toString(16).padStart(2,'0')).join('')};
const C=(()=>{const css=getComputedStyle(document.documentElement),v=k=>css.getPropertyValue(k).trim(),red=v('--red'),blue=v('--blue'),gray=v('--gray');
 return{
  red,                       // 強調：中位數、高峰等標註
  b:blue,                    // 被擋下
  n:gray,                    // 沒被擋下
  all:gray,                  // 全部（不分狀態時）
  ink:mix(gray,'#000000',.45),
  ax:mix(gray,'#ffffff',.5), // 座標軸
  line:mix(gray,'#ffffff',.16), // 格線
  track:mix(gray,'#ffffff',.14), // 長條底色
  ramp:[1,.62,.38,.2].map(p=>mix(gray,'#ffffff',p)), // 灰階由深到淺，用在不分好壞的類別
 }})();

// ---- 圖示 ----
const I={home:'<path d="M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z"/>',time:'<path d="M3 17l5-6 4 4 8-10"/><path d="M3 21h18"/>',feat:'<path d="M4 6h16M4 12h11M4 18h7"/>',perf:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',corr:'<circle cx="7" cy="16" r="1.800"/><circle cx="11" cy="11" r="1.800"/><circle cx="16" cy="13" r="1.800"/><circle cx="18" cy="6" r="1.800"/><path d="M3 3v18h18"/>',data:'<path d="M4 5h16v14H4zM4 10h16M4 14.500h16M10 5v14"/>',ip:'<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c5 5 5 12 0 17c-5-5-5-12 0-17"/>',shield:'<path d="M12 3 5 5.500v5.500c0 4.500 3 7.500 7 9 4-1.500 7-4.500 7-9V5.500zM9 9l6 6M15 9l-6 6"/>'};
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[k]+'</svg>';

// ---- 格式 ----
const $=id=>document.getElementById(id),md=s=>{const[,m,d]=s.split('-');return +m+'/'+ +d},f0=v=>Math.round(v).toLocaleString('en-US');
const ms=v=>{const t=v/1000;return t>=1000?(t/1000).toFixed(t>=1e4?0:1)+' 秒':t>=100?t.toFixed(0)+' 毫秒':t.toFixed(1)+' 毫秒'};
const pc=v=>{const p=(v*100).toFixed(1);return p==='100.0'&&v<1?(Math.floor(v*1e4)/100).toFixed(2):p};
const tnum=v=>v>=1e4?(v/1e4)+' 萬':f0(v);
const ipName=k=>'IP-'+String(k+1).padStart(4,'0');

// ---- DOM / SVG ----
function html(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
const NS='http://www.w3.org/2000/svg';
function E(p,t,a,txt){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;p.appendChild(e);return e}
// 清空容器並建立填滿它的 SVG，回傳 [svg, 寬, 高]
function svg(box,label){box.replaceChildren();const w=Math.max(40,box.clientWidth),h=Math.max(40,box.clientHeight);return[E(box,'svg',{class:'ch',role:'img','aria-label':label}),w,h]}
function legend(el,a){el.replaceChildren(...a.map(([t,c])=>{const e=document.createElement('span');e.textContent=t;e.style.setProperty('--c',c);return e}))}
function nice(m,n=4.5){const p=10**Math.floor(Math.log10(m||1));for(const k of[1,2,2.5,5,10])if(m/(k*p)<=n)return k*p;return 10*p}

// 處理時間的對數軸（log10 微秒）
const LO=2.5,HI=8,TK=[[3,'1 毫秒'],[4,'10'],[5,'100'],[6,'1 秒'],[7,'10 秒']],lx=(v,L,W)=>L+(Math.max(LO,Math.min(HI,Math.log10(Math.max(1,v))))-LO)/(HI-LO)*W;

// ---- 提示框 ----
const tip=$('tip');
function show(ev,lines){tip.replaceChildren(...lines.map(l=>{const d=document.createElement('div');d.textContent=l;return d}));tip.style.opacity=1;let x=ev.clientX,y=ev.clientY;if(x==null){const r=ev.target.getBoundingClientRect();x=r.left+r.width/2;y=r.top}
 const r=tip.getBoundingClientRect();tip.style.left=Math.max(8,Math.min(innerWidth-r.width-8,x+14))+'px';tip.style.top=Math.max(8,y-r.height-12)+'px'}
const hide=()=>tip.style.opacity=0;
function hover(el,fn){el.addEventListener('pointermove',e=>show(e,fn()));el.addEventListener('pointerleave',hide);el.addEventListener('focus',e=>show(e,fn()));el.addEventListener('blur',hide)}

// ---- 統計 ----
// 已排序陣列的分位數（線性內插）
const q=(a,p)=>{if(!a.length)return NaN;const k=(a.length-1)*p,i=Math.floor(k);return a[i]+(k-i)*((a[i+1]??a[i])-a[i])};
function ranks(v){const n=v.length,o=new Uint32Array(n);for(let i=0;i<n;i++)o[i]=i;o.sort((a,b)=>v[a]-v[b]);const r=new Float64Array(n);let i=0;while(i<n){let j=i;while(j+1<n&&v[o[j+1]]===v[o[i]])j++;const m=(i+j)/2;for(let k=i;k<=j;k++)r[o[k]]=m;i=j+1}return r}
// 欄位 F 與處理時間的 Spearman 等級相關
function spearman(idx,F){const a=ranks(Float64Array.from(idx,i=>F[i])),b=ranks(Float64Array.from(idx,i=>TX[i])),n=idx.length,m=(n-1)/2;let x=0,y=0,z=0;for(let i=0;i<n;i++){const p=a[i]-m,r=b[i]-m;x+=p*r;y+=p*p;z+=r*r}return y&&z?x/Math.sqrt(y*z):0}
