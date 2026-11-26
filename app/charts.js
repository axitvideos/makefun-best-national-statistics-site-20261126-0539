// Hand-drawn inline SVG charts. No chart library, no network: every chart
// is built from the numbers in data.js as plain SVG strings.
'use strict';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function fmt(n, digits) {
  return Number(n).toLocaleString('en-US', { minimumFractionDigits: digits || 0, maximumFractionDigits: digits || 0 });
}

// Vertical bar chart. rows: [{label, value}], opts: {unit, color, digits, height}
function barChart(rows, opts) {
  opts = opts || {};
  const W = 640, H = opts.height || 260, padL = 52, padB = 30, padT = 14;
  const max = Math.max.apply(null, rows.map(function (r) { return r.value; })) * 1.08;
  const min = Math.min(0, Math.min.apply(null, rows.map(function (r) { return r.value; })));
  const iw = W - padL - 12, ih = H - padT - padB;
  const bw = iw / rows.length;
  const y = function (v) { return padT + ih - ((v - min) / (max - min)) * ih; };
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="chart" role="img" aria-label="Bar chart">';
  // gridlines + y labels (3 ticks)
  for (let t = 0; t <= 2; t++) {
    const v = min + ((max - min) * t) / 2;
    const yy = y(v);
    s += '<line x1="' + padL + '" y1="' + yy.toFixed(1) + '" x2="' + (W - 12) + '" y2="' + yy.toFixed(1) + '" class="grid"/>';
    s += '<text x="' + (padL - 6) + '" y="' + (yy + 4).toFixed(1) + '" class="axis" text-anchor="end">' + fmt(v, opts.digits || 0) + '</text>';
  }
  rows.forEach(function (r, i) {
    const x = padL + i * bw + bw * 0.18;
    const w = bw * 0.64;
    const top = y(r.value), base = y(Math.max(min, 0));
    const h = Math.max(1, base - top);
    s += '<rect x="' + x.toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="3" fill="' + (opts.color || '#1f3a93') + '"><title>' + esc(r.label) + ': ' + fmt(r.value, opts.digits || 0) + (opts.unit ? ' ' + opts.unit : '') + '</title></rect>';
    s += '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (top - 5).toFixed(1) + '" class="val" text-anchor="middle">' + fmt(r.value, opts.digits || 0) + '</text>';
    s += '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (H - 10) + '" class="axis" text-anchor="middle">' + esc(r.label) + '</text>';
  });
  s += '</svg>';
  return s;
}

// Line chart with dots. rows: [{label, value}], opts: {unit, color, digits, ymin}
function lineChart(rows, opts) {
  opts = opts || {};
  const W = 640, H = opts.height || 260, padL = 52, padB = 30, padT = 16, padR = 16;
  let max = Math.max.apply(null, rows.map(function (r) { return r.value; }));
  let min = Math.min.apply(null, rows.map(function (r) { return r.value; }));
  if (opts.ymin !== undefined) min = opts.ymin;
  if (max === min) max = min + 1;
  max = max + (max - min) * 0.12;
  min = min - (max - min) * 0.08;
  const iw = W - padL - padR, ih = H - padT - padB;
  const x = function (i) { return padL + (rows.length === 1 ? iw / 2 : (i / (rows.length - 1)) * iw); };
  const y = function (v) { return padT + ih - ((v - min) / (max - min)) * ih; };
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="chart" role="img" aria-label="Line chart">';
  for (let t = 0; t <= 2; t++) {
    const v = min + ((max - min) * t) / 2;
    const yy = y(v);
    s += '<line x1="' + padL + '" y1="' + yy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yy.toFixed(1) + '" class="grid"/>';
    s += '<text x="' + (padL - 6) + '" y="' + (yy + 4).toFixed(1) + '" class="axis" text-anchor="end">' + fmt(v, opts.digits || 0) + '</text>';
  }
  const pts = rows.map(function (r, i) { return x(i).toFixed(1) + ',' + y(r.value).toFixed(1); }).join(' ');
  s += '<polyline points="' + pts + '" fill="none" stroke="' + (opts.color || '#c0392b') + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
  rows.forEach(function (r, i) {
    s += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(r.value).toFixed(1) + '" r="5" fill="' + (opts.color || '#c0392b') + '" stroke="#fff" stroke-width="2"><title>' + esc(r.label) + ': ' + fmt(r.value, opts.digits === undefined ? 1 : opts.digits) + (opts.unit ? ' ' + opts.unit : '') + '</title></circle>';
    s += '<text x="' + x(i).toFixed(1) + '" y="' + (y(r.value) - 11).toFixed(1) + '" class="val" text-anchor="middle">' + fmt(r.value, opts.digits === undefined ? 1 : opts.digits) + '</text>';
    s += '<text x="' + x(i).toFixed(1) + '" y="' + (H - 10) + '" class="axis" text-anchor="middle">' + esc(r.label) + '</text>';
  });
  s += '</svg>';
  return s;
}

// Grouped bar chart (two series). rows: [{label, a, b}], opts: {aLabel, bLabel, colorA, colorB, digits}
function groupedBarChart(rows, opts) {
  opts = opts || {};
  const W = 640, H = 280, padL = 56, padB = 30, padT = 14;
  const max = Math.max.apply(null, rows.flatMap(function (r) { return [r.a, r.b]; })) * 1.08;
  const iw = W - padL - 12, ih = H - padT - padB;
  const bw = iw / rows.length;
  const y = function (v) { return padT + ih - (v / max) * ih; };
  let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="chart" role="img" aria-label="Grouped bar chart">';
  for (let t = 0; t <= 2; t++) {
    const v = (max * t) / 2;
    s += '<line x1="' + padL + '" y1="' + y(v).toFixed(1) + '" x2="' + (W - 12) + '" y2="' + y(v).toFixed(1) + '" class="grid"/>';
    s += '<text x="' + (padL - 6) + '" y="' + (y(v) + 4).toFixed(1) + '" class="axis" text-anchor="end">' + fmt(v, 0) + '</text>';
  }
  rows.forEach(function (r, i) {
    const x0 = padL + i * bw + bw * 0.14, w = bw * 0.32;
    s += '<rect x="' + x0.toFixed(1) + '" y="' + y(r.a).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + (y(0) - y(r.a)).toFixed(1) + '" rx="3" fill="' + (opts.colorA || '#1f3a93') + '"><title>' + esc(r.label) + ' ' + esc(opts.aLabel || 'A') + ': ' + fmt(r.a, 0) + '</title></rect>';
    s += '<rect x="' + (x0 + w + 3).toFixed(1) + '" y="' + y(r.b).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + (y(0) - y(r.b)).toFixed(1) + '" rx="3" fill="' + (opts.colorB || '#c0392b') + '"><title>' + esc(r.label) + ' ' + esc(opts.bLabel || 'B') + ': ' + fmt(r.b, 0) + '</title></rect>';
    s += '<text x="' + (x0 + w).toFixed(1) + '" y="' + (H - 10) + '" class="axis" text-anchor="middle">' + esc(r.label) + '</text>';
  });
  s += '<g class="legend"><rect x="' + padL + '" y="0" width="12" height="12" fill="' + (opts.colorA || '#1f3a93') + '"/><text x="' + (padL + 17) + '" y="11" class="axis">' + esc(opts.aLabel || 'A') + '</text>';
  s += '<rect x="' + (padL + 150) + '" y="0" width="12" height="12" fill="' + (opts.colorB || '#c0392b') + '"/><text x="' + (padL + 167) + '" y="11" class="axis">' + esc(opts.bLabel || 'B') + '</text></g>';
  s += '</svg>';
  return s;
}

// Horizontal share bars. rows: [{label, value}] where value is a percent.
function shareBars(rows, opts) {
  opts = opts || {};
  let s = '<div class="sharebars">';
  rows.forEach(function (r) {
    s += '<div class="sharebar"><span class="sharebar-label">' + esc(r.label) + '</span>' +
      '<span class="sharebar-track"><span class="sharebar-fill" style="width:' + r.value + '%;background:' + (opts.color || '#1f3a93') + '"></span></span>' +
      '<span class="sharebar-val">' + fmt(r.value, 1) + '%</span></div>';
  });
  return s + '</div>';
}
