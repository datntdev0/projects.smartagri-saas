SA.charts = {};

function chartBox(id, cfg, height) {
  SA.charts[id] = cfg;
  return '<div class="chart" id="' + id + '" style="height:' + (height || 240) + 'px" role="img" aria-label="' + esc(cfg.title || "") + '"></div>';
}

function chartTableBtn(id) {
  return '<button type="button" class="btn btn-ghost btn-sm" data-act="chartTable" data-arg="' + id + '">' + icon("list", 14) + "<span>" + t("c.chartTable") + "</span></button>";
}

function niceMax(v) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * p;
}

function chartMax(cfg) {
  let max = cfg.ref ? cfg.ref.value : 0;
  if (cfg.stacked) {
    for (let i = 0; i < cfg.labels.length; i++) {
      let s = 0;
      for (const ser of cfg.series) s += ser.values[i] || 0;
      max = Math.max(max, s);
    }
  } else {
    for (const ser of cfg.series) for (const v of ser.values) max = Math.max(max, v || 0);
  }
  return niceMax(max * 1.08);
}

function yTickFmt(cfg, v) {
  return cfg.yFmt ? cfg.yFmt(v) : fmtCompact(v);
}

function drawCharts() {
  for (const el of document.querySelectorAll(".chart[id]")) {
    const cfg = SA.charts[el.id];
    if (cfg) drawChart(el, cfg);
  }
  for (const el of document.querySelectorAll(".gantt-months")) fitGanttLabels(el);
}

function fitGanttLabels(header) {
  let lastRight = -Infinity;
  for (const span of header.querySelectorAll("span:not(.gantt-today-label)")) {
    span.style.visibility = "";
    const r = span.getBoundingClientRect();
    if (r.left < lastRight + 8) span.style.visibility = "hidden";
    else lastRight = r.right;
  }
}

function drawChart(el, cfg) {
  const w = el.clientWidth;
  const h = el.clientHeight;
  if (!w || !h) return;
  const m = { l: 48, r: cfg.endLabels ? 56 : 12, t: 12, b: 26 };
  const pw = w - m.l - m.r;
  const ph = h - m.t - m.b;
  const max = chartMax(cfg);
  const geo = { w: w, h: h, m: m, pw: pw, ph: ph, max: max, n: cfg.labels.length };
  let svg = '<svg width="' + w + '" height="' + h + '">';
  svg += gridSvg(cfg, geo);
  svg += cfg.type === "bar" ? barsSvg(cfg, geo) : linesSvg(cfg, geo);
  svg += xLabelsSvg(cfg, geo);
  if (cfg.ref) svg += refSvg(cfg, geo);
  svg += '<line class="cross" id="' + el.id + '-x" x1="0" x2="0" y1="' + m.t + '" y2="' + (m.t + ph) + '" visibility="hidden"/>';
  svg += '<rect class="hit" x="' + m.l + '" y="' + m.t + '" width="' + pw + '" height="' + ph + '"/>';
  svg += "</svg>";
  el.innerHTML = svg + '<div class="chart-tip" hidden></div>';
  el.__geo = geo;
  el.onpointermove = chartPointerMove;
  el.onpointerleave = chartPointerLeave;
}

function yPos(geo, v) {
  return geo.m.t + geo.ph - (v / geo.max) * geo.ph;
}

function xCenter(geo, i, isBar) {
  if (isBar) return geo.m.l + (geo.pw / geo.n) * (i + 0.5);
  if (geo.n === 1) return geo.m.l + geo.pw / 2;
  return geo.m.l + (geo.pw / (geo.n - 1)) * i;
}

function gridSvg(cfg, geo) {
  let s = "";
  for (let k = 0; k <= 4; k++) {
    const v = (geo.max / 4) * k;
    const y = yPos(geo, v);
    s += '<line class="' + (k === 0 ? "axis-line" : "grid-line") + '" x1="' + geo.m.l + '" x2="' + (geo.m.l + geo.pw) + '" y1="' + y + '" y2="' + y + '"/>';
    s += '<text class="tick" x="' + (geo.m.l - 8) + '" y="' + (y + 4) + '" text-anchor="end">' + esc(yTickFmt(cfg, v)) + "</text>";
  }
  return s;
}

function labelSlot(labels) {
  let longest = 0;
  for (const l of labels) longest = Math.max(longest, String(l).length);
  return longest * 7 + 18;
}

function xLabelsSvg(cfg, geo) {
  let s = "";
  const every = Math.max(1, Math.ceil(geo.n / Math.max(1, Math.floor(geo.pw / labelSlot(cfg.labels)))));
  for (let i = 0; i < geo.n; i++) {
    const isLast = i === geo.n - 1;
    if (!isLast && (i % every !== 0 || geo.n - 1 - i < every)) continue;
    const x = xCenter(geo, i, cfg.type === "bar");
    const anchor = cfg.type === "bar" ? "middle" : i === 0 ? "start" : i === geo.n - 1 ? "end" : "middle";
    s += '<text class="tick" x="' + x + '" y="' + (geo.h - 8) + '" text-anchor="' + anchor + '">' + esc(cfg.labels[i]) + "</text>";
  }
  return s;
}

function refSvg(cfg, geo) {
  const y = yPos(geo, cfg.ref.value);
  return '<line class="ref" x1="' + geo.m.l + '" x2="' + (geo.m.l + geo.pw) + '" y1="' + y + '" y2="' + y + '"/><text class="ref-label" x="' + (geo.m.l + geo.pw) + '" y="' + (y - 6) + '" text-anchor="end">' + esc(cfg.ref.label + " · " + yTickFmt(cfg, cfg.ref.value)) + "</text>";
}

function linePath(geo, values) {
  let d = "";
  let started = false;
  for (let i = 0; i < values.length; i++) {
    if (values[i] == null) continue;
    d += (started ? "L" : "M") + xCenter(geo, i, false).toFixed(1) + " " + yPos(geo, values[i]).toFixed(1);
    started = true;
  }
  return d;
}

function lastIndex(values) {
  for (let i = values.length - 1; i >= 0; i--) if (values[i] != null) return i;
  return -1;
}

function linesSvg(cfg, geo) {
  let s = "";
  for (let si = 0; si < cfg.series.length; si++) {
    const ser = cfg.series[si];
    const d = linePath(geo, ser.values);
    const li = lastIndex(ser.values);
    if (ser.area && li > 0) s += '<path class="s-area" fill="' + ser.color + '" d="' + d + "L" + xCenter(geo, li, false) + " " + yPos(geo, 0) + "L" + xCenter(geo, 0, false) + " " + yPos(geo, 0) + 'Z"/>';
    s += '<path class="s-line" stroke="' + ser.color + '" d="' + d + '"' + (ser.dashed ? ' stroke-dasharray="5 4"' : "") + "/>";
    if (li >= 0) {
      const x = xCenter(geo, li, false);
      const y = yPos(geo, ser.values[li]);
      s += '<circle class="s-dot" cx="' + x + '" cy="' + y + '" r="4" fill="' + ser.color + '"/>';
      if (cfg.endLabels && si === 0) s += '<text class="end-label" x="' + (x + 8) + '" y="' + (y + 4) + '">' + esc(yTickFmt(cfg, ser.values[li])) + "</text>";
    }
  }
  return s;
}

function roundedTopBar(x, y, bw, bh) {
  const r = Math.min(4, bw / 2, bh);
  if (bh <= 0) return "";
  return "M" + x + " " + (y + bh) + "V" + (y + r) + "Q" + x + " " + y + " " + (x + r) + " " + y + "H" + (x + bw - r) + "Q" + (x + bw) + " " + y + " " + (x + bw) + " " + (y + r) + "V" + (y + bh) + "Z";
}

function barsSvg(cfg, geo) {
  let s = "";
  const band = geo.pw / geo.n;
  const groups = cfg.stacked ? 1 : cfg.series.length;
  const bw = Math.min(24, (band * 0.72 - (groups - 1) * 2) / groups);
  for (let i = 0; i < geo.n; i++) {
    const cx = xCenter(geo, i, true);
    const start = cx - (bw * groups + (groups - 1) * 2) / 2;
    let acc = 0;
    for (let j = 0; j < cfg.series.length; j++) {
      const ser = cfg.series[j];
      const v = ser.values[i] || 0;
      const x = cfg.stacked ? start : start + j * (bw + 2);
      const yTop = yPos(geo, acc + v);
      const yBase = yPos(geo, acc);
      const hgt = yBase - yTop - (cfg.stacked && acc > 0 ? 2 : 0);
      const isTop = !cfg.stacked || j === cfg.series.length - 1;
      if (hgt > 0) s += isTop ? '<path fill="' + ser.color + '" d="' + roundedTopBar(x, yTop, bw, hgt) + '"/>' : '<rect fill="' + ser.color + '" x="' + x + '" y="' + yTop + '" width="' + bw + '" height="' + hgt + '"/>';
      if (cfg.stacked) acc += v;
    }
  }
  return s;
}

function chartPointerMove(e) {
  const el = e.currentTarget;
  const geo = el.__geo;
  const cfg = SA.charts[el.id];
  if (!geo || !cfg) return;
  const rect = el.getBoundingClientRect();
  const px = e.clientX - rect.left;
  const isBar = cfg.type === "bar";
  let idx;
  if (isBar) idx = Math.floor((px - geo.m.l) / (geo.pw / geo.n));
  else idx = Math.round(((px - geo.m.l) / geo.pw) * (geo.n - 1));
  idx = Math.max(0, Math.min(geo.n - 1, idx));
  const cross = document.getElementById(el.id + "-x");
  const x = xCenter(geo, idx, isBar);
  cross.setAttribute("x1", x);
  cross.setAttribute("x2", x);
  cross.setAttribute("visibility", "visible");
  const tip = el.querySelector(".chart-tip");
  tip.innerHTML = tipHtml(cfg, idx);
  tip.hidden = false;
  const tw = tip.offsetWidth;
  let left = x + 12;
  if (left + tw > geo.w) left = x - tw - 12;
  tip.style.left = Math.max(0, left) + "px";
  tip.style.top = geo.m.t + "px";
}

function tipHtml(cfg, idx) {
  let rows = "";
  for (const ser of cfg.series) {
    const v = ser.values[idx];
    if (v == null) continue;
    rows += '<div class="tt-row"><i style="background:' + ser.color + '"></i>' + esc(ser.name) + "<b>" + esc(cfg.tipFmt ? cfg.tipFmt(v) : yTickFmt(cfg, v)) + "</b></div>";
  }
  if (cfg.ref) rows += '<div class="tt-row"><i style="border-top:2px dashed var(--sa-mute);height:0;border-radius:0"></i>' + esc(cfg.ref.label) + "<b>" + esc(yTickFmt(cfg, cfg.ref.value)) + "</b></div>";
  return '<div class="tt-title">' + esc(cfg.tipLabels ? cfg.tipLabels[idx] : cfg.labels[idx]) + "</div>" + rows;
}

function chartPointerLeave(e) {
  const el = e.currentTarget;
  const cross = document.getElementById(el.id + "-x");
  if (cross) cross.setAttribute("visibility", "hidden");
  const tip = el.querySelector(".chart-tip");
  if (tip) tip.hidden = true;
}

function chartTableRow(cfg, i) {
  let tds = "<td>" + esc(cfg.tipLabels ? cfg.tipLabels[i] : cfg.labels[i]) + "</td>";
  for (const ser of cfg.series) tds += '<td class="r">' + esc(ser.values[i] == null ? "—" : cfg.tipFmt ? cfg.tipFmt(ser.values[i]) : fmtNum(ser.values[i])) + "</td>";
  return "<tr>" + tds + "</tr>";
}

function actChartTable(id) {
  const cfg = SA.charts[id];
  if (!cfg) return;
  let head = "<th></th>";
  for (const ser of cfg.series) head += '<th class="r">' + esc(ser.name) + "</th>";
  let body = "";
  for (let i = 0; i < cfg.labels.length; i++) body += chartTableRow(cfg, i);
  openModal(modalShell(esc(cfg.title || t("c.chartTable")), "", '<div class="card"><div class="table-wrap"><table class="table dense"><thead><tr>' + head + "</tr></thead><tbody>" + body + "</tbody></table></div></div>", btn(t("c.close"), { act: "closeOverlay", arg: "modal" })), "lg");
}

regActs({ chartTable: actChartTable });
