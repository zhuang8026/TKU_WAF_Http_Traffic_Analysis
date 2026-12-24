// 卡片元件的註冊與掛載
//
// defineCard(key, {
//   title,              卡片標題
//   wide,               窄螢幕時是否仍占滿一列
//   legend,             標題列右側是否有圖例（el.legend）
//   note,               標題列右側是否有說明文字（el.note）
//   kind,               'chart'（預設，內容放 el.box）或 'table'（內容放 el.table）
//   setup(el, redraw),  選用：掛載後執行一次，可加入額外的 DOM（例如分頁）
//   render(R, el),      依彙總結果 R 畫出內容
// })
// 在 views.js 的版面裡列出 key，卡片就會出現在那一頁。
const CARDS={};
function defineCard(key,spec){CARDS[key]=spec}

function mountCards(grid){
 for(const[k,c]of Object.entries(CARDS)){
  const card=html('div','card'+(c.wide?' wide':'')),hd=html('div','hd'),el={card};card.dataset.k=k;
  hd.append(html('h2','',c.title));
  if(c.legend)hd.append(el.legend=html('div','legend'));
  if(c.note)hd.append(el.note=html('span','note'));
  card.append(hd);
  if(c.kind==='table'){const tw=html('div','tw');tw.append(el.table=html('table'));card.append(tw)}
  else card.append(el.box=html('div','box'));
  c.el=el;c.setup?.(el,()=>c.render(R,el));
  grid.append(card);
 }}
