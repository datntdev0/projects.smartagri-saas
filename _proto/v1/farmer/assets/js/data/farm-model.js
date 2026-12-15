i18nAdd({
  "phi.ringSafe": ["Đã hết thời gian cách ly", "Pre-harvest interval has ended", "安全间隔期已满"],
  "phi.ringDays": ["Còn {n} ngày cách ly", "{n} days left before safe harvest", "距安全采收还有 {n} 天"],
  "phi.safeNow": ["Hái được rồi", "Safe to harvest", "可以采收"],
  "phi.until": ["Hái an toàn từ {d}", "Safe to harvest from {d}", "{d} 起可安全采收"],
  "phi.because": ["Phun {p} ngày {d}, cách ly {n} ngày.", "{p} sprayed on {d}, {n}-day interval.", "{d} 喷施 {p}，间隔期 {n} 天。"],
  "phi.term": ["Thời gian cách ly", "Pre-harvest interval", "安全间隔期"],
  "ls.queued": ["Chờ gửi", "Waiting to send", "待发送"],
  "ls.syncing": ["Đang gửi", "Sending", "发送中"],
  "ls.waiting": ["Chờ duyệt", "In review", "待审核"],
  "ls.approved": ["Đã duyệt", "Approved", "已通过"],
  "ls.rejected": ["Cần sửa", "Needs fixing", "需修改"],
  "basis.tank": ["bình 16 L", "16 L tank", "16 L 桶"],
  "basis.tree": ["cây", "tree", "株"],
  "basis.canopy": ["m tán", "m of canopy", "米树冠"],
  "count.tank": ["Số bình đã phun", "Tanks sprayed", "已喷桶数"],
  "count.tree": ["Số cây đã bón", "Trees fed", "施肥株数"],
  "count.canopy": ["Tổng số mét tán", "Total metres of canopy", "树冠总米数"],
  "ms.trees": ["Số cây đã làm", "Trees done", "完成株数"],
  "ms.hours": ["Số giờ tưới", "Hours watered", "灌溉小时数"],
  "ms.bags": ["Số bao vỏ thuốc", "Bags of empty packs", "空包装袋数"],
  "mu.trees": ["cây", "trees", "株"],
  "mu.hours": ["giờ", "hours", "小时"],
  "mu.bags": ["bao", "bags", "袋"],
  "sy.sent": ["Đã gửi {n} mục", "{n} items sent", "已发送 {n} 项"],
  "sy.sentText": ["Hợp tác xã đã nhận được.", "The co-op has received them.", "合作社已收到。"]
});

SA.logTone = { queued: "warning", syncing: "info", waiting: "info", approved: "success", rejected: "danger" };
SA.logIcon = { queued: "cloudUp", syncing: "refresh", waiting: "clock", approved: "check", rejected: "alert" };

function buildFarmHarvests() {
  const list = [];
  for (const h of filterBy(SA.db.harvests, "household", SA.farm.household)) {
    list.push({ id: h.id, plot: h.plot, at: h.date + "T09:30", a: h.gradeA, b: h.gradeB, c: h.gradeC, reject: h.reject, batch: h.batch, photos: ["fruit-pile", "fruit-on-tree"], flagged: h.phiFlag, status: "approved" });
  }
  return list.reverse();
}

SA.farm.harvests = buildFarmHarvests();

function sortByTimeDesc(a, b) {
  return a.at < b.at ? 1 : a.at > b.at ? -1 : 0;
}

function farmHousehold() {
  return byId(SA.db.households, SA.farm.household);
}

function plotById(id) {
  return byId(SA.farm.plots, id);
}

function plotName(id) {
  return tx(plotById(id).name);
}

function plotExtra(id) {
  return SA.farm.plotExtra[id];
}

function plotSeason(id) {
  return byId(SA.db.seasons, plotExtra(id).season);
}

function plotStage(id) {
  return stageAt(plotSeason(id), SA.today);
}

function stageName(stage) {
  return tx(SA.db.stageDefs[stage]);
}

function workName(type) {
  return tx(SA.db.activityTypes[type]);
}

function pestName(id) {
  const guide = byId(SA.farm.guides, id);
  return tx(guide ? guide.name : SA.db.pestDefs[id]);
}

function inputById(id) {
  return byId(SA.db.inputs, id);
}

function logById(id) {
  return byId(SA.farm.logs, id);
}

function logBadge(status) {
  return badge(t("ls." + status), SA.logTone[status], { icon: SA.logIcon[status], plain: true });
}

function isUnsent(item) {
  return item.status === "queued" || item.status === "syncing";
}

function sendables() {
  return isOfficer() ? SA.field.checks.concat(SA.field.traps, SA.field.inspections) : farmSendables();
}

function farmSendables() {
  const f = SA.farm;
  return f.logs.concat(f.harvests, f.requests, f.reports, f.gaps, f.trainings, SA.field.fixes);
}

function saveStatus(sent) {
  return SA.state.offline ? "queued" : sent;
}

function queuedCount() {
  return sendables().filter(isUnsent).length;
}

function logsOfPlot(plotId) {
  return filterBy(SA.farm.logs, "plot", plotId);
}

function harvestsOfPlot(plotId) {
  return filterBy(SA.farm.harvests, "plot", plotId);
}

function harvestNet(h) {
  return h.a + h.b + h.c;
}

function phiCandidate(log, line) {
  const inp = inputById(line.input);
  if (!inp || !inp.phi) return null;
  const day = log.at.slice(0, 10);
  return { input: inp, sprayed: day, total: inp.phi, safeFrom: addDays(day, inp.phi), log: log.id };
}

function phiOf(plotId) {
  let best = null;
  for (const log of logsOfPlot(plotId)) {
    for (const line of log.inputs) {
      const c = phiCandidate(log, line);
      if (c && (!best || c.safeFrom > best.safeFrom)) best = c;
    }
  }
  if (!best) return { safe: true, left: 0, total: 7, passed: 7, input: null };
  const left = Math.max(0, daysBetween(SA.today, best.safeFrom));
  return Object.assign(best, { left: left, safe: left === 0, passed: Math.max(0, best.total - left) });
}

function phiReason(phi) {
  return phi.input ? t("phi.because", { p: phi.input.name, d: fmtDayMonth(phi.sprayed), n: phi.total }) : "";
}

function phiHeadline(phi) {
  return phi.safe ? t("phi.safeNow") : t("phi.until", { d: fmtDayMonth(phi.safeFrom) });
}

function guideOf(inputId) {
  const g = SA.farm.doseGuide[inputId];
  return { min: g[0], max: g[1], unit: g[2], basis: g[3], step: g[4] };
}

function fmtQty(value) {
  return fmtNum(value, value % 1 ? 1 : 0);
}

function scaledQty(value, unit) {
  const bigger = { mL: "L", g: "kg" }[unit];
  if (!value) return `0 ${bigger || unit}`;
  return bigger && value >= 1000 ? `${fmtQty(round1(value / 1000))} ${bigger}` : `${fmtQty(value)} ${unit}`;
}

function doseText(line) {
  const g = guideOf(line.input);
  return `${fmtQty(line.dose)} ${g.unit} / ${t("basis." + g.basis)}`;
}

function lineTotal(line) {
  return round2(line.dose * line.count);
}

function totalText(line) {
  return scaledQty(lineTotal(line), guideOf(line.input).unit);
}

function doseTooHigh(line) {
  return line.dose > guideOf(line.input).max;
}

function loggedQty(inputId) {
  let sum = 0;
  for (const log of SA.farm.logs) if (log.status !== "rejected") for (const line of log.inputs) if (line.input === inputId) sum += lineTotal(line);
  return sum;
}

function stockOf(inputId) {
  for (const s of SA.farm.stock) if (s.input === inputId) return s;
  return null;
}

function stockLeft(inputId) {
  const s = stockOf(inputId);
  return s ? Math.max(0, s.got - loggedQty(inputId)) : null;
}

function debtBalance() {
  return sumBy(SA.farm.ledger, "amount");
}

function measureText(log) {
  const m = SA.farm.works[log.type].measure;
  return m && log.measure ? `${fmtQty(log.measure)} ${t("mu." + m)}` : "";
}

function lineName(line) {
  return inputById(line.input).name;
}

function logSummary(log) {
  return log.inputs.length ? log.inputs.map(lineName).join(", ") : measureText(log);
}

function nextSeq() {
  SA.farm.seq = (SA.farm.seq || 400) + 1;
  return SA.farm.seq;
}

function nowIso() {
  return SA.today + "T" + SA.nowTime;
}

function sprayVerdict(hour) {
  const windy = hour[3] >= 10;
  const wet = hour[4] >= 30;
  const hot = hour[1] >= 30;
  if (wet || hour[3] >= 15) return "bad";
  return windy || hot ? "fair" : "good";
}

function nextSprayWindow() {
  const now = Number(SA.nowTime.slice(0, 2));
  let from = null;
  let to = null;
  for (const h of SA.farm.weather.hours) {
    if (h[0] <= now || h[0] >= 18) continue;
    const good = sprayVerdict(h) === "good";
    if (good && from === null) from = h[0];
    if (good) to = h[0];
    else if (from !== null) break;
  }
  return from === null ? null : [from, to + 1];
}

function sendQueued() {
  for (const item of sendables()) if (item.status === "queued") item.status = "syncing";
  rerender();
  setTimeout(finishSync, 1600);
}

function finishSync() {
  let n = 0;
  for (const item of sendables()) {
    if (item.status !== "syncing") continue;
    item.status = SA.state.offline ? "queued" : item.sentStatus || "waiting";
    n++;
  }
  if (SA.state.offline) {
    rerender();
    return;
  }
  for (const m of SA.farm.chat) m.queued = false;
  SA.farm.lastSync = nowIso();
  rerender();
  if (n) toast(t("sy.sent", { n: n }), t("sy.sentText"));
}
