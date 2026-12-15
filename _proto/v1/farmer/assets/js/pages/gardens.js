i18nAdd({
  "gd.title": ["Vườn của tôi", "My gardens", "我的果园"],
  "gd.sum": ["{n} vườn, {a}", "{n} gardens, {a}", "{n} 个果园，{a}"],
  "gd.list": ["Danh sách", "List", "列表"],
  "gd.map": ["Bản đồ", "Map", "地图"],
  "gd.season": ["Vụ này đến đâu rồi", "Season progress", "本季进度"],
  "gd.now": ["Đang ở giai đoạn", "Current stage", "当前阶段"],
  "gd.until": ["đến {d}", "until {d}", "至 {d}"],
  "gd.phi": ["Khi nào hái được", "When you can harvest", "何时可采收"],
  "gd.phiNone": ["Vụ này chưa phun thuốc có thời gian cách ly.", "No product with a pre-harvest interval used this season.", "本季未使用有安全间隔期的农药。"],
  "gd.harvested": ["Đã hái vụ này", "Harvested this season", "本季已采收"],
  "gd.ofEstimate": ["Dự kiến cả vụ {n}", "Season estimate {n}", "本季预计 {n}"],
  "gd.history": ["Các đợt hái", "Harvest rounds", "采收批次"],
  "gd.noHarvest": ["Chưa hái đợt nào", "No harvest yet", "尚未采收"],
  "gd.recent": ["Việc gần đây", "Recent work", "近期农事"],
  "gd.next": ["Việc sắp tới", "Coming up", "即将进行"],
  "gd.info": ["Thông tin vườn", "Garden details", "果园信息"],
  "gd.trees": ["Số cây", "Trees", "株数"],
  "gd.planted": ["Năm trồng", "Planted", "种植年份"],
  "gd.code": ["Mã số vùng trồng", "Growing area code", "种植区代码"],
  "gd.codeUntil": ["Hiệu lực đến", "Valid until", "有效期至"],
  "gd.cert": ["Sổ đất", "Land certificate", "土地证"],
  "gd.gps": ["Toạ độ", "Coordinates", "坐标"],
  "gd.log": ["Ghi việc", "Log work", "记录农事"],
  "gd.harvest": ["Ghi thu hoạch", "Log harvest", "记录采收"],
  "gd.mapHint": ["Chạm vào vườn để xem. Vườn màu vàng còn trong thời gian cách ly.", "Tap a garden to open it. Yellow gardens are inside the pre-harvest interval.", "点击果园查看。黄色果园仍在安全间隔期内。"],
  "gd.aria": ["Bản đồ vệ tinh {n}", "Satellite map of {n}", "{n}卫星地图"],
  "gd.near": ["Phước Hoà, 3 vườn", "Phuoc Hoa, 3 gardens", "Phuoc Hoa，3 个果园"],
  "gd.far": ["Ea Kênh, 1 vườn", "Ea Kenh, 1 garden", "Ea Kenh，1 个果园"]
});

SA.gardenView = "list";

function mapPlotShape(o, plot) {
  const warn = plotStage(plot.id) === "harvest" && !phiOf(plot.id).safe;
  const act = o.act ? `${actAttr(o.act, o.act === "goto" ? "garden--" + plot.id : plot.id)} role="link" tabindex="0" aria-label="${esc(tx(plot.name))}"` : "";
  return `<polygon class="map-plot${warn ? " warn" : ""}${o.sel === plot.id ? " sel" : ""}" points="${polyPoints(plot.poly)}"${act}/>`;
}

function mapPlotText(size, plot) {
  return `<text class="map-txt" x="${plot.cx}" y="${plot.cy + size * 0.35}" font-size="${size}" stroke-width="${size * 0.28}">${esc(tx(plot.name))}</text>`;
}

function plotsBox(plots, zoom) {
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  for (const p of plots) {
    for (const pt of p.poly) {
      x0 = Math.min(x0, pt[0]);
      x1 = Math.max(x1, pt[0]);
      y0 = Math.min(y0, pt[1]);
      y1 = Math.max(y1, pt[1]);
    }
  }
  const w = Math.max(zoom || 0, x1 - x0 + 40);
  const h = Math.max(w * 0.62, y1 - y0 + 30);
  return [(x0 + x1 - w) / 2, (y0 + y1 - h) / 2, w, h];
}

function mapWell(box, inner, o) {
  const tiles = satelliteLayer([box[0] - box[2], box[1] - box[3], box[2] * 3, box[3] * 3]);
  return `<div class="map-well" style="height:${o.height}px"><svg class="map-svg" viewBox="${box.join(" ")}" preserveAspectRatio="xMidYMid meet" role="${o.act ? "group" : "img"}" aria-label="${esc(t("gd.aria", { n: o.label }))}">${tiles}${inner}</svg><div class="map-credit">© Esri, Maxar</div></div>`;
}

function farmMap(o) {
  const box = plotsBox(o.plots, o.zoom);
  const size = Math.max(5, box[2] * 0.042);
  let shapes = "";
  let labels = "";
  for (const p of o.plots) {
    shapes += mapPlotShape(o, p);
    labels += o.pin ? "" : mapPlotText(size, p);
  }
  const r = box[2] * 0.028;
  const pin = o.pin ? `<circle cx="${o.pin[0]}" cy="${o.pin[1]}" r="${r * 2.2}" fill="#fff" fill-opacity=".35"/><circle cx="${o.pin[0]}" cy="${o.pin[1]}" r="${r}" fill="#00d992" stroke="#fff" stroke-width="${r * 0.45}"/>` : "";
  const names = o.plots.map(plotLabelText).join(", ");
  return mapWell(box, shapes + labels + pin, { height: o.height, act: o.act, label: names });
}

function plotLabelText(plot) {
  return tx(plot.name);
}

function inPhuocHoa(plot) {
  return plot.ga === "GA2";
}

function notPhuocHoa(plot) {
  return plot.ga !== "GA2";
}

function gardenMaps() {
  const h = isWideScreen() ? 420 : 280;
  return `<div class="stack"><p class="small mute">${esc(t("gd.mapHint"))}</p><div class="split even">${section(t("gd.near"), farmMap({ plots: SA.farm.plots.filter(inPhuocHoa), height: h, act: "goto" }))}${section(t("gd.far"), farmMap({ plots: SA.farm.plots.filter(notPhuocHoa), height: h, act: "goto", zoom: 160 }))}</div></div>`;
}

function renderGardens() {
  const views = [{ id: "list", label: t("gd.list"), icon: "grid" }, { id: "map", label: t("gd.map"), icon: "map" }];
  const body = SA.gardenView === "map" ? gardenMaps() : `<div class="garden-grid">${SA.farm.plots.map(gardenCard).join("")}</div>`;
  return page({ nav: "gardens", title: esc(t("gd.title")), sub: esc(t("gd.sum", { n: SA.farm.plots.length, a: fmtArea(sumBy(SA.farm.plots, "area")) })), actions: inboxBtn(), body: `<div class="stack"><div class="seg-wrap">${segGroup(views, SA.gardenView, "gardenView")}</div>${body}</div>` });
}

function actGardenView(id) {
  SA.gardenView = id;
  renderApp(false);
}

function stageStep(stage) {
  const now = SA.today;
  const state = now > stage[2] ? "done" : now >= stage[1] ? "on" : "";
  const sub = state === "on" ? t("gd.until", { d: fmtDayMonth(stage[2]) }) : `${fmtDayMonth(stage[1])} – ${fmtDayMonth(stage[2])}`;
  return `<li class="stage-step ${state}"${state === "on" ? ' aria-current="step"' : ""}><span class="ss-img">${pic(SA.stagePhoto[stage[0]])}${state === "done" ? icon("check", 20) : ""}</span><span class="ss-name">${esc(stageName(stage[0]))}</span><span class="ss-date">${esc(sub)}</span></li>`;
}

function phiCard(plotId) {
  const phi = phiOf(plotId);
  const why = phi.input ? phiReason(phi) : t("gd.phiNone");
  return `<div class="card phi-card">${phiRing(phi, 116)}<div class="grow"><h3 class="phi-head">${esc(phiHeadline(phi))}</h3><p class="small body">${esc(why)}</p></div></div>`;
}

function harvestRow(h) {
  return listRow({ act: "goto", arg: "harvest--" + h.id, title: `${fmtQty(harvestNet(h))} kg`, sub: esc(fmtDate(h.at)), end: h.flagged ? badge(t("hv.flagShort"), "warning", { icon: "alert", plain: true }) : logBadge(h.status) });
}

function harvestSummary(plotId) {
  const list = harvestsOfPlot(plotId);
  const total = sumBy(list, harvestNet);
  const est = plotExtra(plotId).estimate;
  const head = `<div class="card stack tight"><p class="small mute">${esc(t("gd.harvested"))}</p><p class="big-num num">${fmtNum(total)} kg</p>${progress((total / est) * 100)}<p class="small mute">${esc(t("gd.ofEstimate", { n: fmtNum(est) + " kg" }))}</p></div>`;
  return list.length ? head + listCard(list.map(harvestRow)) : `<div class="card"><p class="strong">${esc(t("gd.noHarvest"))}</p><p class="small mute">${esc(t("gd.ofEstimate", { n: fmtNum(est) + " kg" }))}</p></div>`;
}

function upcomingTask(task) {
  return listRow({ act: "openTask", arg: task.id, lead: `<span class="task-ic">${workIcon(task.type, 40)}</span>`, title: esc(tx(task.title)), sub: `${esc(fmtDayMonth(task.date))} · ${esc(tx(task.at))}` });
}

function isUpcoming(task) {
  return task.plot === String(this) && task.status === "todo";
}

function renderGarden(id) {
  const plot = plotById(id);
  if (!plot) return missingPage("gardens");
  const season = plotSeason(id);
  const stage = plotStage(id);
  const ga = byId(SA.db.gas, plot.ga);
  const hero = `<div class="g-hero">${pic(plotExtra(id).photo)}<div class="g-hero-text"><p>${esc(t("gd.now"))}</p><p class="g-stage">${esc(stageName(stage))}</p></div></div>`;
  const timelineHtml = section(t("gd.season"), `<ol class="stage-row hscroll" data-keep-x="stages">${season.stages.map(stageStep).join("")}</ol>`);
  const harvestTime = stage === "harvest";
  const phi = harvestTime || phiOf(id).input ? section(t("gd.phi"), phiCard(id)) : "";
  const harvest = harvestTime ? section(t("gd.history"), `<div class="stack tight">${harvestSummary(id)}</div>`) : "";
  const tasks = SA.farm.tasks.filter(isUpcoming, id);
  const next = tasks.length ? section(t("gd.next"), listCard(tasks.map(upcomingTask))) : "";
  const recent = section(t("gd.recent"), listCard(logsOfPlot(id).slice(0, 3).map(recentLog)));
  const visits = gardenVisits(id);
  const info = section(t("gd.info"), `<div class="card stack">${farmMap({ plots: [plot], height: 180, zoom: 130 })}${facts([[t("c.variety"), esc(tx(plot.variety))], [t("c.area"), esc(fmtArea(plot.area))], [t("gd.trees"), fmtNum(plot.trees)], [t("gd.planted"), plot.planted], [t("gd.code"), codeChip(ga.code, { copy: false })], [t("gd.codeUntil"), esc(fmtDate(ga.to))], [t("gd.cert"), esc(plot.landCert)], [t("gd.gps"), `<span class="mono">${esc(plotCoords(plot))}</span>`]])}</div>`);
  const dock = btn(esc(t("gd.log")), { icon: "plus", variant: harvestTime ? "secondary" : "primary", act: "goto", arg: "log-new--" + id }) + (harvestTime ? btn(esc(t("gd.harvest")), { icon: "basket", variant: "primary", act: "goto", arg: "harvest-new--" + id }) : "");
  return page({ nav: "gardens", title: esc(tx(plot.name)), sub: esc(`${tx(plotExtra(id).place)} · ${fmtArea(plot.area)}`), back: "gardens", body: `<div class="stack loose">${hero}${timelineHtml}<div class="split"><div class="stack loose">${phi}${harvest}${next}</div><div class="stack loose">${visits}${recent}${info}</div></div></div>`, dock: dock });
}

function recentLog(log) {
  return listRow({ act: "goto", arg: "log--" + log.id, chev: false, lead: `<span class="task-ic">${workIcon(log.type, 40)}</span>`, title: esc(workName(log.type)), sub: esc(fmtDayMonth(log.at)) + (logSummary(log) ? " · " + esc(logSummary(log)) : ""), end: logBadge(log.status) });
}

function centerStage() {
  const row = document.querySelector(".stage-row");
  const on = row ? row.querySelector(".on") : null;
  if (on) row.scrollLeft = on.offsetLeft - row.offsetLeft - (row.clientWidth - on.clientWidth) / 2;
}

route("gardens", { render: renderGardens });
route("garden", { render: renderGarden, after: centerStage });
regActs({ gardenView: actGardenView });
