// View renderers: one function per hash route. Each returns an HTML string
// for #view; main.js wires up the controls after the HTML is injected.
'use strict';

function srcNote(source) {
  return '<p class="src">Source: ' + esc(source) + '</p>';
}

function kpiCard(h, section) {
  return '<a class="kpi" href="#/' + section + '"><span class="kpi-value">' + esc(h.value) + '</span>' +
    '<span class="kpi-label">' + esc(h.label) + '</span>' +
    '<span class="kpi-detail">' + esc(h.detail) + '</span>' +
    '<span class="kpi-src">' + esc(h.source) + '</span></a>';
}

function factTable(facts) {
  let s = '<table class="facts"><tbody>';
  facts.forEach(function (f) {
    s += '<tr><th scope="row">' + esc(f.k) + '</th><td>' + esc(f.v) + '</td><td class="fact-src">' + esc(f.s) + '</td></tr>';
  });
  return s + '</tbody></table>';
}

function sectionHead(title, intro) {
  return '<header class="sec-head"><h1>' + esc(title) + '</h1><p>' + esc(intro) + '</p></header>';
}

function viewHome() {
  const cards = [
    ['population', 'Population', 'How many people live in Japan, how old they are, and where they live.'],
    ['economy', 'Economy', 'The size of the economy, growth, and what it is made of.'],
    ['labour', 'Labour & Employment', 'Jobs, unemployment, pay, and who works where.'],
    ['prices', 'Prices & Inflation', 'Consumer prices, the inflation target, and interest rates.'],
    ['trade', 'Trade', 'What Japan sells and buys, and who it trades with.'],
    ['health', 'Health', 'How long people live, births, deaths, and hospitals.'],
    ['education', 'Education', 'Schooling, degrees, and what Japan spends on learning.'],
  ];
  let s = '<section class="hero"><p class="eyebrow">Japan · National statistics, plainly presented</p>' +
    '<h1>Japan in Numbers</h1>' +
    '<p class="lede">The key facts about Japan — population, economy, work, prices, trade, health and education — ' +
    'each with the institution that published it and the year it refers to. No estimates dressed up as facts, no missing sources.</p>' +
    '<p class="hero-meta">Capital Tokyo · Currency Japanese yen · Latest data November 2026</p></section>';

  s += '<section><h2>At a glance</h2><div class="kpi-grid">' +
    kpiCard(JP.population.headline, 'population') +
    kpiCard(JP.economy.headline, 'economy') +
    kpiCard(JP.labour.headline, 'labour') +
    kpiCard(JP.prices.headline, 'prices') +
    kpiCard(JP.trade.headline, 'trade') +
    kpiCard(JP.health.headline, 'health') +
    '</div></section>';

  s += '<section class="chart-row"><div class="chart-card"><h2>Population is shrinking</h2>' +
    lineChart(JP.population.census.map(function (r) { return { label: String(r.year), value: r.pop }; }), { unit: 'million', color: '#1f3a93', digits: 2 }) +
    srcNote(JP.population.censusSource) + '</div>' +
    '<div class="chart-card"><h2>Nominal GDP, US$ trillion</h2>' +
    barChart(JP.economy.gdpUsd.map(function (r) { return { label: String(r.year), value: r.gdp }; }), { unit: 'US$ tn', color: '#c0392b', digits: 2 }) +
    srcNote(JP.economy.gdpSource) + '</div></section>';

  s += '<section><h2>Find an indicator</h2>' +
    '<p class="hint">Type to filter the full list — for example “unemployment”, “exports” or “life expectancy”.</p>' +
    '<input id="indicator-search" type="search" placeholder="Search 20 key indicators…" aria-label="Search indicators">' +
    '<table class="index-table" id="indicator-table"><thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead><tbody>' +
    JP.index.map(function (r) {
      return '<tr data-name="' + esc(r.name.toLowerCase()) + '"><td><a href="#/' + r.section + '">' + esc(r.name) + '</a></td><td><strong>' + esc(r.value) + '</strong></td><td>' + esc(r.year) + '</td><td>' + esc(r.source) + '</td></tr>';
    }).join('') +
    '</tbody></table><p class="hint" id="indicator-count"></p></section>';

  s += '<section><h2>Browse by topic</h2><div class="topic-grid">' +
    cards.map(function (c) {
      return '<a class="topic" href="#/' + c[0] + '"><span class="topic-title">' + c[1] + '</span><span class="topic-desc">' + c[2] + '</span><span class="topic-go">Open section →</span></a>';
    }).join('') + '</div></section>';
  return s;
}

function viewPopulation() {
  let s = sectionHead('Population', 'Japan’s population peaked in 2010 and has fallen every year since. About 3 in 10 residents are now aged 65 or older.');
  s += '<div class="kpi-grid">' + kpiCard(JP.population.headline, 'population') + '</div>';
  s += '<section class="panel"><h2>Pick a census year</h2>' +
    '<label class="ctl">Census year <select id="census-year">' +
    JP.population.census.map(function (r, i) { return '<option value="' + i + '"' + (i === 3 ? ' selected' : '') + '>' + r.year + '</option>'; }).join('') +
    '</select></label><p class="big-read" id="census-read"></p>' + srcNote(JP.population.censusSource) + '</section>';
  s += '<section class="chart-row"><div class="chart-card"><h2>Total population, millions</h2>' +
    lineChart(JP.population.census.map(function (r) { return { label: String(r.year), value: r.pop }; }), { unit: 'million', color: '#1f3a93', digits: 2 }) +
    srcNote(JP.population.censusSource) + '</div>' +
    '<div class="chart-card"><h2>Who lives in Japan, 2025</h2>' +
    shareBars(JP.population.age.map(function (a) { return { label: a.group + ' — ' + a.value + 'm', value: a.share }; }), { color: '#1f3a93' }) +
    srcNote(JP.population.ageSource) + '</div></section>';
  s += '<section><h2>Key facts</h2>' + factTable(JP.population.facts) + '</section>';
  s += '<section><h2>Largest prefectures</h2><p class="hint">Click a column heading to sort.</p>' +
    '<table class="sortable" id="pref-table"><thead><tr><th data-key="name">Prefecture ↕</th><th data-key="pop">Population (millions) ↕</th><th data-key="share">Share of Japan ↕</th></tr></thead><tbody>' +
    JP.population.prefectures.map(function (p) {
      return '<tr><td>' + esc(p.name) + '</td><td data-v="' + p.pop + '">' + p.pop.toFixed(2) + '</td><td data-v="' + p.share + '">' + p.share.toFixed(1) + '%</td></tr>';
    }).join('') + '</tbody></table>' + srcNote(JP.population.prefectureSource) + '</section>';
  return s;
}

function viewEconomy() {
  let s = sectionHead('Economy', 'The world’s fourth-largest economy by nominal GDP. Output in yen keeps growing; in dollars it looks smaller because the yen has weakened.');
  s += '<div class="kpi-grid">' + kpiCard(JP.economy.headline, 'economy') + '</div>';
  s += '<section class="panel"><h2>Pick a year</h2>' +
    '<label class="ctl">Year <select id="gdp-year">' +
    JP.economy.gdpUsd.map(function (r, i) { return '<option value="' + i + '"' + (i === JP.economy.gdpUsd.length - 1 ? ' selected' : '') + '>' + r.year + '</option>'; }).join('') +
    '</select></label><p class="big-read" id="gdp-read"></p>' + srcNote(JP.economy.gdpSource) + '</section>';
  s += '<section class="chart-row"><div class="chart-card"><h2>Nominal GDP, US$ trillion</h2>' +
    barChart(JP.economy.gdpUsd.map(function (r) { return { label: String(r.year), value: r.gdp }; }), { unit: 'US$ tn', color: '#c0392b', digits: 2 }) +
    srcNote(JP.economy.gdpSource) + '</div>' +
    '<div class="chart-card"><h2>What the economy is made of, 2024</h2>' +
    shareBars([
      { label: 'Services', value: 71.4 },
      { label: 'Industry', value: 26.8 },
      { label: 'Agriculture', value: 1.0 },
    ], { color: '#c0392b' }) + srcNote('World Bank, 2024') + '</div></section>';
  s += '<section><h2>Key facts</h2>' + factTable(JP.economy.facts) + '</section>';
  return s;
}

function viewLabour() {
  let s = sectionHead('Labour & Employment', 'Almost two-thirds of people aged 15 and over are in the labour force, and unemployment has sat near 2.6% for three years.');
  s += '<div class="kpi-grid">' + kpiCard(JP.labour.headline, 'labour') + '</div>';
  s += '<section class="chart-row"><div class="chart-card"><h2>Unemployment rate, %</h2>' +
    lineChart(JP.labour.unemploymentTrend.map(function (r) { return { label: String(r.year), value: r.rate }; }), { unit: '%', color: '#1f3a93', digits: 1, ymin: 2 }) +
    srcNote(JP.labour.unemploymentSource) + '</div>' +
    '<div class="chart-card"><h2>Where people work, 2023</h2>' +
    shareBars(JP.labour.sectors.map(function (x) { return { label: x.sector, value: x.share }; }), { color: '#1f3a93' }) +
    srcNote(JP.labour.sectorSource) + '</div></section>';
  s += '<section><h2>Key facts</h2>' + factTable(JP.labour.facts) + '</section>';
  return s;
}

function viewPrices() {
  let s = sectionHead('Prices & Inflation', 'After decades of flat prices, inflation returned in 2022 and has stayed above the Bank of Japan’s 2% target since.');
  s += '<div class="kpi-grid">' + kpiCard(JP.prices.headline, 'prices') + '</div>';
  s += '<section class="panel"><h2>Consumer prices, 2020–2024</h2>' +
    '<div class="toggle" role="group" aria-label="Chart metric">' +
    '<button id="cpi-toggle-change" class="toggle-btn active" type="button">Annual change (%)</button>' +
    '<button id="cpi-toggle-index" class="toggle-btn" type="button">Index level (2020 = 100)</button></div>' +
    '<div id="cpi-chart"></div>' + srcNote(JP.prices.cpiSource) + '</section>';
  s += '<section><h2>Key facts</h2>' + factTable(JP.prices.facts) + '</section>';
  return s;
}

function viewTrade() {
  let s = sectionHead('Trade', 'Japan exported a record ¥107.1 trillion of goods in 2024 — and still ran a merchandise deficit, because imports cost even more.');
  s += '<div class="kpi-grid">' + kpiCard(JP.trade.headline, 'trade') + '</div>';
  s += '<section class="chart-card"><h2>Merchandise exports vs imports, ¥ trillion</h2>' +
    groupedBarChart(JP.trade.yearly.map(function (r) { return { label: String(r.year), a: r.exports, b: r.imports }; }), { aLabel: 'Exports', bLabel: 'Imports' }) +
    srcNote(JP.trade.yearlySource) + '</section>';
  s += '<section><h2>Key facts</h2>' + factTable(JP.trade.facts) + '</section>';
  s += '<section><h2>What Japan exports</h2><p class="hint">Click a column heading to sort.</p>' +
    '<table class="sortable" id="commodity-table"><thead><tr><th data-key="item">Commodity ↕</th><th data-key="share">Share of goods exports ↕</th></tr></thead><tbody>' +
    JP.trade.commodities.map(function (c) {
      return '<tr><td>' + esc(c.item) + '</td><td data-v="' + c.share + '">' + c.share.toFixed(1) + '%</td></tr>';
    }).join('') + '</tbody></table>' + srcNote(JP.trade.commoditySource) + '</section>';
  return s;
}

function viewHealth() {
  let s = sectionHead('Health', 'People in Japan live longer than almost anywhere else — 84 years at birth — while births fall to new lows every year.');
  s += '<div class="kpi-grid">' + kpiCard(JP.health.headline, 'health') + '</div>';
  s += '<section class="chart-card"><h2>Births vs deaths each year</h2>' +
    groupedBarChart(JP.health.vital.map(function (r) { return { label: String(r.year), a: r.births, b: r.deaths }; }), { aLabel: 'Births', bLabel: 'Deaths', colorA: '#1f3a93', colorB: '#c0392b' }) +
    srcNote(JP.health.vitalSource) + '</section>';
  s += '<section><h2>Key facts</h2>' + factTable(JP.health.facts) + '</section>';
  return s;
}

function viewEducation() {
  let s = sectionHead('Education', 'Two-thirds of young Japanese adults hold a tertiary qualification — one of the highest rates in the OECD — while public spending on education stays below the OECD average.');
  s += '<div class="kpi-grid">' + kpiCard(JP.education.headline, 'education') + '</div>';
  s += '<section class="chart-card"><h2>Tertiary attainment, ages 25–34, %</h2>' +
    barChart(JP.education.attainment.map(function (r) { return { label: String(r.year), value: r.rate }; }), { unit: '%', color: '#1f3a93', digits: 0 }) +
    srcNote(JP.education.attainmentSource) + '</section>';
  s += '<section><h2>Key facts</h2>' + factTable(JP.education.facts) + '</section>';
  return s;
}

function viewSources() {
  const list = [
    ['Statistics Bureau of Japan', 'Population, labour force, consumer prices — Population Census, Population Estimates, Labour Force Survey, Consumer Price Index.'],
    ['Cabinet Office', 'National Accounts — nominal GDP and the fiscal year.'],
    ['Ministry of Finance', 'Trade Statistics of Japan and balance of payments — exports, imports, current account.'],
    ['Ministry of Health, Labour and Welfare', 'Vital Statistics (births and deaths) and the Monthly Labour Survey (pay).'],
    ['Bank of Japan', 'Inflation target and the policy rate.'],
    ['Ministry of Education, Culture, Sports, Science and Technology', 'Compulsory schooling.'],
    ['OECD', 'Education at a Glance 2025 and PISA 2018.'],
    ['IMF', 'World Economic Outlook — GDP in US dollars, growth and government debt.'],
    ['World Bank', 'World Development Indicators — life expectancy, mortality, health spending, sector shares.'],
    ['United Nations', 'Median age and population density context.'],
  ];
  let s = sectionHead('Sources & method', 'Every figure on this site names the institution that published it and the year it refers to. Nothing here is modelled, estimated by us, or copied from another statistics site.');
  s += '<section><h2>Publishing institutions</h2><table class="facts"><tbody>' +
    list.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') +
    '</tbody></table></section>';
  s += '<section><h2>Method notes</h2><ul class="notes">' +
    '<li>Population figures are the Statistics Bureau’s census counts and its 1 October / 15 September estimates.</li>' +
    '<li>GDP in yen comes from the Cabinet Office; GDP in US dollars from the IMF, so the two move differently when the yen moves.</li>' +
    '<li>Trade values are on a customs basis; the current account is on a balance-of-payments basis, so the two need not add up.</li>' +
    '<li>Education and health figures use the latest year each publisher has released, which is why some are 2022 or 2023 while most are 2024.</li>' +
    '<li>Figures were checked in November 2026. If a publisher revises a number, the revised value replaces it here.</li>' +
    '</ul></section>';
  return s;
}

const VIEWS = {
  '': viewHome,
  'population': viewPopulation,
  'economy': viewEconomy,
  'labour': viewLabour,
  'prices': viewPrices,
  'trade': viewTrade,
  'health': viewHealth,
  'education': viewEducation,
  'sources': viewSources,
};
