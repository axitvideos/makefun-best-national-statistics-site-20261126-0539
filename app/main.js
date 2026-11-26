// Router and controls: hash routing, the indicator search, sortable tables,
// the year selectors and the CPI chart toggle. No network, no libraries.
'use strict';

function currentRoute() {
  const h = window.location.hash || '#/';
  return h.replace(/^#\/?/, '').split('/')[0] || '';
}

function render() {
  const route = currentRoute();
  const fn = VIEWS[route] || viewHome;
  document.getElementById('view').innerHTML = fn();
  document.querySelectorAll('.nav a').forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('data-route') === route);
  });
  document.querySelectorAll('.nav a').forEach(function (a) {
    if (route === '' && a.getAttribute('data-route') === '') a.classList.add('active');
  });
  bindView(route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function bindView(route) {
  // Home: indicator search filter.
  const search = document.getElementById('indicator-search');
  if (search) {
    const count = document.getElementById('indicator-count');
    const apply = function () {
      const q = search.value.trim().toLowerCase();
      let shown = 0;
      document.querySelectorAll('#indicator-table tbody tr').forEach(function (tr) {
        const hit = !q || tr.getAttribute('data-name').indexOf(q) !== -1 ||
          tr.textContent.toLowerCase().indexOf(q) !== -1;
        tr.style.display = hit ? '' : 'none';
        if (hit) shown++;
      });
      count.textContent = shown + ' of ' + JP.index.length + ' indicators shown.';
    };
    search.addEventListener('input', apply);
    apply();
  }

  // Sortable tables: click a heading to sort that column, toggling direction.
  document.querySelectorAll('table.sortable').forEach(function (table) {
    table.querySelectorAll('th[data-key]').forEach(function (th) {
      th.addEventListener('click', function () {
        const tbody = table.querySelector('tbody');
        const rows = Array.prototype.slice.call(tbody.querySelectorAll('tr'));
        const idx = Array.prototype.indexOf.call(th.parentNode.children, th);
        const dir = th.getAttribute('data-dir') === 'asc' ? -1 : 1;
        table.querySelectorAll('th').forEach(function (h) { h.removeAttribute('data-dir'); });
        th.setAttribute('data-dir', dir === 1 ? 'asc' : 'desc');
        rows.sort(function (a, b) {
          const av = a.children[idx].getAttribute('data-v') || a.children[idx].textContent.trim();
          const bv = b.children[idx].getAttribute('data-v') || b.children[idx].textContent.trim();
          const an = parseFloat(av), bn = parseFloat(bv);
          if (!isNaN(an) && !isNaN(bn)) return (an - bn) * dir;
          return av.localeCompare(bv) * dir;
        });
        rows.forEach(function (r) { tbody.appendChild(r); });
      });
    });
  });

  // Population: census year selector.
  const censusSel = document.getElementById('census-year');
  if (censusSel) {
    const read = document.getElementById('census-read');
    const update = function () {
      const r = JP.population.census[Number(censusSel.value)];
      read.innerHTML = '<strong>' + r.year + ': ' + r.pop.toFixed(2) + ' million people</strong>' +
        (r.note ? ' — ' + esc(r.note) : '');
    };
    censusSel.addEventListener('change', update);
    update();
  }

  // Economy: GDP year selector.
  const gdpSel = document.getElementById('gdp-year');
  if (gdpSel) {
    const read = document.getElementById('gdp-read');
    const update = function () {
      const r = JP.economy.gdpUsd[Number(gdpSel.value)];
      read.innerHTML = '<strong>' + r.year + ': US$' + r.gdp.toFixed(2) + ' trillion</strong> nominal GDP (IMF, current US dollars).';
    };
    gdpSel.addEventListener('change', update);
    update();
  }

  // Prices: CPI metric toggle.
  const cpiBox = document.getElementById('cpi-chart');
  if (cpiBox) {
    const btnChange = document.getElementById('cpi-toggle-change');
    const btnIndex = document.getElementById('cpi-toggle-index');
    const draw = function (mode) {
      btnChange.classList.toggle('active', mode === 'change');
      btnIndex.classList.toggle('active', mode === 'index');
      if (mode === 'change') {
        cpiBox.innerHTML = lineChart(JP.prices.cpi.map(function (r) { return { label: String(r.year), value: r.change }; }), { unit: '%', color: '#c0392b', digits: 1, ymin: -1 });
      } else {
        cpiBox.innerHTML = lineChart(JP.prices.cpi.map(function (r) { return { label: String(r.year), value: r.index }; }), { unit: '', color: '#1f3a93', digits: 1, ymin: 98 });
      }
    };
    btnChange.addEventListener('click', function () { draw('change'); });
    btnIndex.addEventListener('click', function () { draw('index'); });
    draw('change');
  }
}

window.addEventListener('hashchange', render);
render();
