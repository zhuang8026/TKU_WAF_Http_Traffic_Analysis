// 主程式：掛載元件、換頁、篩選事件
KPI.mount($('kpis'));
mountCards($('grid'));

function paint() {
  KPI.update(R);
  const lay = VIEWS[st.v][2],
    keys = Object.keys(lay);
  for (const [k, c] of Object.entries(CARDS)) {
    const card = c.el.card;
    card.hidden = !(k in lay);
    if (k in lay) {
      card.style.gridColumn = 'span ' + lay[k];
      card.style.order = keys.indexOf(k);
    }
  }
  $('grid').style.gridAutoRows =
    st.v === 'data'
      ? 'max(480px,calc(100vh - 186px))'
      : st.v === 'feat' || st.v === 'time'
        ? 'max(300px,calc((100vh - 198px)/2))'
        : '';
  for (const k of keys) CARDS[k].render(R, CARDS[k].el);
}
function render() {
  R = calc();
  $('d1').value = D[st.from];
  $('d2').value = D[st.to];
  $('sb').value = st.b;
  $('peak').setAttribute(
    'aria-pressed',
    D[st.from] === '2025-08-14' && D[st.to] === '2025-08-16',
  );
  paint();
}

// ---- 換頁 ----
$('nav').innerHTML = Object.entries(VIEWS)
  .map(([k, v]) => `<a href="#${k}">${icon(v[1])}${v[0]}</a>`)
  .join('');
function route() {
  const k = location.hash.slice(1);
  st.v = VIEWS[k] ? k : 'home';
  $('ttl').textContent = VIEWS[st.v][0];
  [...$('nav').children].forEach((a) =>
    a.getAttribute('href') === '#' + st.v
      ? a.setAttribute('aria-current', 'page')
      : a.removeAttribute('aria-current'),
  );
  hide();
  scrollTo(0, 0);
  if (R) paint();
}
addEventListener('hashchange', route);

// ---- 篩選 ----
for (const k of ['d1', 'd2']) {
  $(k).min = D[0];
  $(k).max = D[ND - 1];
  $(k).onchange = () => {
    let i = D.indexOf($(k).value);
    if (i < 0) return render();
    if (k === 'd1') {
      st.from = i;
      if (st.to < i) st.to = i;
    } else {
      st.to = i;
      if (st.from > i) st.from = i;
    }
    if (![...have].some((d) => d >= st.from && d <= st.to)) {
      st.from = 0;
      st.to = ND - 1;
    }
    st.pg = 0;
    render();
  };
}
$('sb').onchange = () => {
  st.b = +$('sb').value;
  st.pg = 0;
  render();
};
$('peak').onclick = () => {
  const on = $('peak').getAttribute('aria-pressed') === 'true';
  st.from = on ? 0 : D.indexOf('2025-08-14');
  st.to = on ? ND - 1 : D.indexOf('2025-08-16');
  st.pg = 0;
  render();
};
$('rst').onclick = () => {
  st.from = 0;
  st.to = ND - 1;
  st.b = -1;
  st.pg = 0;
  render();
};

route();
render();
let rt;
addEventListener('resize', () => {
  clearTimeout(rt);
  rt = setTimeout(paint, 120);
});
