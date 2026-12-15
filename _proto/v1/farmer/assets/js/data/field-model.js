i18nAdd({
  "fj.trap": ["Kiểm tra bẫy", "Check traps", "检查诱捕器"],
  "fj.garden": ["Kiểm tra vườn", "Inspect garden", "果园检查"],
  "fj.place": ["Đặt thêm bẫy", "Place a trap", "增设诱捕器"],
  "fj.recheck": ["Xem lại việc khắc phục", "Re-check the fix", "复查整改"],
  "tt.sticky": ["Bẫy dính", "Sticky trap", "粘虫板"],
  "tt.lure": ["Bẫy dẫn dụ", "Lure trap", "诱捕器"],
  "ts.good": ["Còn tốt", "Good", "完好"],
  "ts.damaged": ["Hư hỏng", "Damaged", "损坏"],
  "ts.missing": ["Mất bẫy", "Missing", "丢失"],
  "ls.sent": ["Đã gửi", "Sent", "已发送"],
  "is.open": ["Chưa khắc phục", "Not fixed yet", "未整改"],
  "is.reported": ["Hộ báo đã xong", "Reported as fixed", "农户已报告整改"],
  "is.closed": ["Đã khắc phục", "Fixed", "已整改"],
  "il.light": ["Nhẹ", "Minor", "轻微"],
  "il.heavy": ["Nặng", "Major", "严重"],
  "pr.head": ["Chủ hộ", "Household head", "户主"],
  "pr.family": ["Người nhà", "Family member", "家属"],
  "pr.none": ["Không gặp ai", "Nobody there", "无人在场"],
  "du.today": ["Hôm nay", "Today", "今天"],
  "du.late": ["Quá hạn {n} ngày", "{n} days overdue", "逾期 {n} 天"],
  "du.on": ["Hạn {d}", "Due {d}", "{d} 到期"]
});

Object.assign(SA.logTone, { sent: "success" });
Object.assign(SA.logIcon, { sent: "check" });
SA.issueIcon = { open: "alert", reported: "clock", closed: "check" };
SA.issueTone = { open: "danger", reported: "info", closed: "success" };

function isOfficer() {
  return SA.state.role === "officer";
}

function inFieldAreas(item) {
  return SA.field.areas.indexOf(item.ga) >= 0;
}

SA.field.sites = SA.db.plots.filter(inFieldAreas).concat(filterBy(SA.farm.plots, "id", "TD-061"));

function siteById(id) {
  return byId(SA.field.sites, id);
}

function siteHousehold(id) {
  return byId(SA.db.households, siteById(id).household);
}

function siteArea(id) {
  return byId(SA.db.gas, siteById(id).ga);
}

function areaShort(gaId) {
  return { GA1: "Ea Kênh", GA2: "Phước Hoà" }[gaId];
}

function sitePlace(id) {
  const site = siteById(id);
  return `${tx(site.name)}, ${areaShort(site.ga)}`;
}

function sitePhoto(id) {
  const own = SA.farm.plotExtra[id];
  return own ? own.photo : SA.field.sitePhotos[hashNum(id) % SA.field.sitePhotos.length];
}

function siteStage(id) {
  return stageAt(byId(SA.db.seasons, siteById(id).ga === "GA1" ? "S1" : "S2"), SA.today);
}

function siteLogs(id) {
  const logs = SA.farm.plotExtra[id] ? logsOfPlot(id) : filterBy(SA.db.logs, "plot", id);
  return logs.slice().sort(sortByTimeDesc);
}

function distanceTo(x, y) {
  return Math.hypot(x - SA.field.me.x, y - SA.field.me.y) * SA.field.metresPerUnit;
}

function distanceText(metres) {
  return metres >= 1000 ? `${fmtNum(metres / 1000, 1)} km` : `${fmtNum(Math.max(5, Math.round(metres / 10) * 10))} m`;
}

function siteDistance(id) {
  const site = siteById(id);
  return distanceTo(site.cx, site.cy);
}

function standAt(x, y) {
  SA.field.me = { x: x + 1, y: y + 2 };
}

function firstPlotOf(householdId) {
  return filterBy(SA.db.plots, "household", householdId)[0].id;
}

function fieldTrap(trap) {
  return Object.assign({ plot: firstPlotOf(trap.household), height: 1.5, photo: "trap" }, trap);
}

SA.field.traps = SA.db.traps.filter(inFieldAreas).map(fieldTrap);

function trapById(id) {
  return byId(SA.field.traps, id);
}

function trapsOfSite(id) {
  return filterBy(SA.field.traps, "plot", id);
}

function trapIcon(trap) {
  return trap.type === "lure" ? "trap" : "stickyTrap";
}

function checkOfTrap(trapId) {
  for (const c of SA.field.checks) if (c.trap === trapId && c.at.slice(0, 10) === SA.field.round.date) return c;
  return null;
}

function inRound(trap) {
  return trap.ga === SA.field.round.ga && trap.placed !== SA.today;
}

function isTrapWaiting(trap) {
  return inRound(trap) && !checkOfTrap(trap.id);
}

function isTrapChecked(trap) {
  return !!checkOfTrap(trap.id);
}

function needsRepair(trap) {
  const c = checkOfTrap(trap.id);
  return !!c && (c.state === "missing" || (c.state === "damaged" && !c.renewed));
}

function pastChecks(trap) {
  const spread = trap.ga === "GA1" ? 3 : 5;
  const out = [];
  const rounds = filterBy(SA.db.surveyRounds, "ga", trap.ga).slice().reverse();
  for (const round of rounds) {
    if (round.id === SA.field.round.id || round.date < trap.placed) continue;
    out.push({ id: "", at: round.date + "T08:30", flies: hashNum(trap.id + round.id) % spread, mealybug: hashNum(round.id + trap.id) % 7 ? 0 : 1, state: "good" });
  }
  return out;
}

function roundTraps() {
  return SA.field.traps.filter(inRound);
}

function roundChecks() {
  return roundTraps().filter(isTrapChecked).map(checkForTrap);
}

function checkForTrap(trap) {
  return checkOfTrap(trap.id);
}

function roundTotals() {
  const checks = roundChecks();
  return { done: checks.length, total: roundTraps().length, flies: sumBy(checks, "flies"), mealybug: sumBy(checks, "mealybug") };
}

function trapDistance(trap) {
  return distanceTo(trap.x, trap.y);
}

function byTrapDistance(a, b) {
  return trapDistance(a) - trapDistance(b);
}

function nextTrap() {
  return SA.field.traps.filter(isTrapWaiting).sort(byTrapDistance)[0] || null;
}

function checklistItems() {
  const out = [];
  for (const group of SA.field.checklist) for (const item of group.items) out.push(item);
  return out;
}

function checkItemName(key) {
  return tx(byId(checklistItems(), key).name);
}

function checkTrouble(key) {
  return tx(byId(checklistItems(), key).trouble);
}

function passedAnswers(issues) {
  const out = {};
  for (const item of checklistItems()) out[item.id] = "ok";
  for (const issue of issues) out[issue.key] = "bad";
  return out;
}

function seededInspection(seed) {
  return Object.assign({ by: SA.field.officer.name, answers: passedAnswers(seed.issues), note: "", status: "sent" }, seed);
}

function daysSinceCheck(site, i) {
  return SA.field.lastCheckDays[site.id] || 9 + ((i * 7) % 24);
}

function pastInspection(site, i) {
  return seededInspection({ id: "KT-2611-" + pad(40 + i, 3), plot: site.id, at: addDays(SA.today, -daysSinceCheck(site, i)) + "T" + pad(8 + (i % 8)) + ":30", present: i % 4 ? "head" : "family", issues: [] });
}

SA.field.inspections = SA.field.inspectionSeed.map(seededInspection).concat(SA.field.sites.map(pastInspection)).sort(sortByTimeDesc);

function inspectionById(id) {
  return byId(SA.field.inspections, id);
}

function inspectionsOfSite(id) {
  return filterBy(SA.field.inspections, "plot", id);
}

function isIssueOpen(issue) {
  return issue.state !== "closed";
}

function openIssues(inspection) {
  return inspection.issues.filter(isIssueOpen);
}

function hasOpenIssues(inspection) {
  return openIssues(inspection).length > 0;
}

function siteOpenInspections(id) {
  return inspectionsOfSite(id).filter(hasOpenIssues);
}

function isIssueDue(issue) {
  return issue.state === "reported" || (issue.state === "open" && issue.due <= SA.today);
}

function needsFollowUp(inspection) {
  return inspection.issues.some(isIssueDue);
}

function dueFollowUps() {
  return SA.field.inspections.filter(needsFollowUp);
}

function siteDue(id) {
  const last = inspectionsOfSite(id)[0];
  return addDays(last.at.slice(0, 10), SA.field.cycleDays);
}

function dueText(iso) {
  const left = daysBetween(SA.today, iso);
  if (left === 0) return t("du.today");
  return left < 0 ? t("du.late", { n: -left }) : t("du.on", { d: fmtDayMonth(iso) });
}

function dueTone(iso) {
  const left = daysBetween(SA.today, iso);
  if (left < 0) return "danger";
  return left <= 3 ? "warning" : "";
}

function dueBadge(iso) {
  return badge(dueText(iso), dueTone(iso), { plain: true });
}

function wasToday(record) {
  return record.at.slice(0, 10) === SA.today;
}

function wasPlacedToday(trap) {
  return trap.placed === SA.today;
}

SA.jobDone = { trap: trapJobDone, garden: gardenJobDone, place: placeJobDone, recheck: recheckJobDone };

function trapJobDone(plotId) {
  return !trapsOfSite(plotId).some(isTrapWaiting);
}

function gardenJobDone(plotId) {
  return inspectionsOfSite(plotId).some(wasToday);
}

function placeJobDone(plotId) {
  return trapsOfSite(plotId).some(wasPlacedToday);
}

function recheckJobDone(plotId) {
  return !siteOpenInspections(plotId).length;
}

function stopOf(plotId) {
  for (const stop of SA.field.route) if (stop.plot === plotId) return stop;
  return null;
}

function jobsLeft(stop) {
  const out = [];
  for (const job of stop.jobs) if (!SA.jobDone[job](stop.plot)) out.push(job);
  return out;
}

function isStopLeft(stop) {
  return jobsLeft(stop).length > 0;
}

function stopsLeft() {
  return SA.field.route.filter(isStopLeft);
}

function jobLink(job, plotId) {
  if (job === "garden") return "inspect-new--" + plotId;
  if (job === "place") return "trap-new--" + plotId;
  if (job === "recheck") return "inspection--" + siteOpenInspections(plotId)[0].id;
  return "trap-check--" + trapsOfSite(plotId).filter(isTrapWaiting).sort(byTrapDistance)[0].id;
}

function fieldSeq(prefix) {
  return `${prefix}-2612-${nextSeq()}`;
}

function roleInbox() {
  return isOfficer() ? SA.field.inbox : SA.farm.inbox;
}

function tellHousehold(plotId, notice) {
  if (siteById(plotId).household !== SA.farm.household) return;
  SA.farm.inbox.unshift(Object.assign({ id: "TB" + nextSeq(), at: nowIso(), unread: true }, notice));
}
