i18nAdd({
  "lg.title": ["Nhật ký canh tác", "Farming logbook", "农事日志"],
  "lg.search": ["Tìm theo việc, vật tư…", "Search work or inputs…", "搜索农事或农资…"],
  "lg.allGardens": ["Tất cả vườn", "All gardens", "全部果园"],
  "lg.empty": ["Chưa có nhật ký phù hợp", "No matching logs", "没有匹配的日志"],
  "lg.emptyText": ["Đổi bộ lọc, hoặc ghi việc vừa làm.", "Change the filter, or log what you just did.", "更换筛选条件，或记录刚完成的农事。"],
  "lg.work": ["Việc đã làm", "Work done", "农事内容"],
  "lg.when": ["Thời gian", "Time", "时间"],
  "lg.where": ["Vườn", "Garden", "果园"],
  "lg.stage": ["Giai đoạn", "Stage", "阶段"],
  "lg.inputs": ["Vật tư đã dùng", "Inputs used", "使用农资"],
  "lg.dose": ["Liều", "Dose", "剂量"],
  "lg.total": ["Tổng đã dùng", "Total used", "总用量"],
  "lg.pests": ["Sâu bệnh cần trị", "Pests treated", "防治对象"],
  "lg.photos": ["Ảnh đã chụp", "Photos", "照片"],
  "lg.gps": ["Vị trí", "Location", "位置"],
  "lg.gpsOk": ["Trong ranh giới vườn", "Inside the garden boundary", "位于果园边界内"],
  "lg.note": ["Ghi chú", "Note", "备注"],
  "lg.history": ["Quá trình duyệt", "Review history", "审核记录"],
  "lg.h.saved": ["Đã ghi trên điện thoại", "Saved on the phone", "已保存在手机"],
  "lg.h.sent": ["Đã gửi cho hợp tác xã", "Sent to the co-op", "已发送至合作社"],
  "lg.h.approved": ["{n} đã duyệt", "Approved by {n}", "{n} 已通过"],
  "lg.h.rejected": ["{n} gửi lại để sửa", "Sent back by {n}", "{n} 已退回"],
  "lg.h.queued": ["Chờ có mạng để gửi", "Waiting for a connection", "等待网络发送"],
  "lg.fix": ["Sửa nhật ký này", "Fix this log", "修改此日志"],
  "lg.again": ["Ghi lại việc này", "Log this work again", "再次记录此农事"],
  "lg.flag.nonApproved": ["Thuốc ngoài danh mục, cán bộ kỹ thuật sẽ liên hệ.", "This product is not on the approved list. The officer will contact you.", "农药不在许可清单内，技术员将与您联系。"],
  "lg.flag.dose": ["Liều cao hơn nhãn thuốc.", "The dose is above the label rate.", "剂量高于标签用量。"],
  "lg.flagTitle": ["Cần lưu ý", "Please note", "请注意"],
  "lg.pick": ["Chọn một nhật ký để xem", "Select a log to view it", "选择一条日志查看"],
  "lg.detail": ["Chi tiết nhật ký", "Log details", "日志详情"],
  "lg.code": ["Mã nhật ký", "Log code", "日志编号"]
});

SA.logFilter = { status: "all", plot: "", q: "" };

function isWideScreen() {
  return window.matchMedia("(min-width: 1024px) and (min-height: 501px)").matches;
}

function logMatches(log) {
  const f = SA.logFilter;
  const status = isUnsent(log) ? "queued" : log.status;
  if (f.status !== "all" && status !== f.status) return false;
  if (f.plot && log.plot !== f.plot) return false;
  return !f.q || foldText(`${workName(log.type)} ${logSummary(log)} ${plotName(log.plot)} ${log.id}`).indexOf(foldText(f.q)) >= 0;
}

function logRow(log) {
  const sum = logSummary(log);
  return listRow({ act: isWideScreen() && parseHash().name.indexOf("log") === 0 ? "pickLog" : "goto", arg: isWideScreen() && parseHash().name.indexOf("log") === 0 ? log.id : "log--" + log.id, chev: false, cls: "log-row" + (SA.logOpen === log.id && isWideScreen() ? " on" : ""), lead: `<span class="task-ic">${workIcon(log.type, 40)}</span>`, title: esc(workName(log.type)), sub: `${esc(plotName(log.plot))}, ${esc(fmtTime(log.at))}${sum ? "<br>" + esc(sum) : ""}`, end: logBadge(log.status) });
}

function dayLabel(iso) {
  const diff = daysBetween(iso, SA.today);
  if (diff === 0) return t("c.today");
  return new Intl.DateTimeFormat(currentLocale(), { weekday: "long", day: "2-digit", month: "2-digit" }).format(parseDay(iso));
}

function logGroups() {
  const logs = SA.farm.logs.filter(logMatches).sort(sortByTimeDesc);
  if (!logs.length) return emptyState("book", t("lg.empty"), esc(t("lg.emptyText")), btn(esc(t("nav.new")), { variant: "primary", act: "goto", arg: "log-new" }));
  const byDay = {};
  for (const log of logs) {
    const day = log.at.slice(0, 10);
    (byDay[day] = byDay[day] || []).push(logRow(log));
  }
  let html = "";
  for (const day of Object.keys(byDay)) html += `<section class="sec"><h3 class="day-head">${esc(dayLabel(day))}</h3>${listCard(byDay[day])}</section>`;
  return html;
}

function logsInGarden() {
  return SA.logFilter.plot ? logsOfPlot(SA.logFilter.plot) : SA.farm.logs;
}

function statusCount(status) {
  return status === "queued" ? logsInGarden().filter(isUnsent).length : countBy(logsInGarden(), "status", status);
}

function statusChip(id) {
  return { id: id, label: t("ls." + id), count: statusCount(id) };
}

function plotOption(plot) {
  return { value: plot.id, label: tx(plot.name) };
}

function openLogId() {
  if (SA.logOpen && logById(SA.logOpen) && logMatches(logById(SA.logOpen))) return SA.logOpen;
  const first = SA.farm.logs.filter(logMatches).sort(sortByTimeDesc)[0];
  return first ? first.id : null;
}

function renderLogs() {
  if (isWideScreen()) SA.logOpen = openLogId();
  const f = SA.logFilter;
  const chips = [{ id: "all", label: t("c.all"), count: logsInGarden().length }].concat(["rejected", "queued", "waiting", "approved"].map(statusChip));
  const filters = `<div class="stack tight"><div class="log-filters"><div class="input-wrap">${icon("search", 20)}<input class="input" id="log-q" type="text" inputmode="search" value="${esc(f.q)}" placeholder="${esc(t("lg.search"))}" aria-label="${esc(t("c.search"))}" data-input="logSearch"></div>${selectEl({ id: "log-plot", value: f.plot, placeholder: t("lg.allGardens"), options: SA.farm.plots.map(plotOption), change: "logPlot" })}</div>${chipRow(chips, f.status, "logStatus")}</div>`;
  const list = `<div class="pane-list">${filters}<div class="stack" id="log-list">${logGroups()}</div></div>`;
  const open = SA.logOpen ? logDetailHtml(logById(SA.logOpen), true) : emptyState("book", t("lg.pick"), "", "");
  return page({ nav: "logs", title: esc(t("lg.title")), actions: inboxBtn(), body: `<div class="master">${list}<div class="pane-detail">${open}</div></div>` });
}

function refreshLogList() {
  const el = document.getElementById("log-list");
  if (el) el.innerHTML = logGroups();
}

function inputLogSearch(value) {
  SA.logFilter.q = value.trim();
  if (isWideScreen()) rerender();
  else refreshLogList();
}

function changeLogPlot(value) {
  SA.logFilter.plot = value;
  rerender();
}

function actLogStatus(status) {
  SA.logFilter.status = status;
  rerender();
}

function actPickLog(id) {
  SA.logOpen = id;
  rerender();
}

function inputLineHtml(line) {
  const inp = inputById(line.input);
  const phi = inp.phi ? `<div><dt>${esc(t("phi.term"))}</dt><dd>${inp.phi} ${esc(t("u.days"))}</dd></div>` : "";
  return `<div class="input-line"><h3>${esc(inp.name)}</h3><p class="small mute">${esc(inp.ai)}</p><dl class="facts"><div><dt>${esc(t("lg.dose"))}</dt><dd>${esc(doseText(line))}</dd></div><div><dt>${esc(t("lg.total"))}</dt><dd>${esc(totalText(line))}</dd></div>${phi}</dl></div>`;
}

function logFlags(log) {
  let text = "";
  for (const line of log.inputs) {
    if (!inputById(line.input).approved) text += esc(t("lg.flag.nonApproved")) + " ";
    else if (doseTooHigh(line)) text += esc(t("lg.flag.dose")) + " ";
  }
  return text ? alertBox("warning", esc(t("lg.flagTitle")), text) : "";
}

function logHistory(log) {
  const officer = SA.farm.officer.name;
  const items = [{ title: esc(t("lg.h.saved")), meta: esc(fmtWhen(log.at)), tone: "info" }];
  if (isUnsent(log)) items.push({ title: esc(t("lg.h.queued")), tone: "warning" });
  else items.push({ title: esc(t("lg.h.sent")), meta: esc(fmtWhen(log.sentAt || log.at)), tone: "info" });
  if (log.status === "approved") items.push({ title: esc(t("lg.h.approved", { n: officer })), meta: esc(fmtWhen(log.reviewedAt)), tone: "success" });
  if (log.status === "rejected") items.push({ title: esc(t("lg.h.rejected", { n: officer })), meta: esc(fmtWhen(log.reviewedAt)), tone: "danger" });
  return items;
}

function logDetailHtml(log, embedded) {
  const head = `<div class="detail-head"><span class="task-ic big">${workIcon(log.type, 52)}</span><div class="grow"><h2>${esc(workName(log.type))}</h2><p class="small mute">${esc(plotName(log.plot))}, ${esc(fmtWhen(log.at))}</p></div>${logBadge(log.status)}</div>`;
  const reject = log.status === "rejected" ? `<div class="officer-note">${avatar(SA.farm.officer.name)}<div class="grow"><p class="strong">${esc(SA.farm.officer.name)}</p><p>${esc(tx(log.message))}</p>${embedded ? btn(esc(t("lg.fix")), { variant: "primary", act: "goto", arg: "log-fix--" + log.id, block: true }) : ""}</div></div>` : "";
  const inputs = log.inputs.length ? section(t("lg.inputs"), `<div class="card stack">${log.inputs.map(inputLineHtml).join("")}</div>`) : "";
  const measure = SA.farm.works[log.type].measure;
  const pairs = [[t("lg.stage"), esc(stageName(stageAt(plotSeason(log.plot), log.at.slice(0, 10))))], [t("lg.gps"), esc(t("lg.gpsOk"))]];
  if (measure && log.measure) pairs.unshift([t("ms." + measure), esc(measureText(log))]);
  if (log.pests && log.pests.length) pairs.push([t("lg.pests"), esc(log.pests.map(pestName).join(", "))]);
  if (log.note) pairs.push([t("lg.note"), esc(tx(log.note))]);
  pairs.push([t("lg.code"), codeChip(log.id, { copy: false })]);
  const photos = log.photos.length ? section(t("lg.photos"), photoStrip(log.photos)) : "";
  return `<div class="stack">${head}${reject}${logFlags(log)}<div class="card">${facts(pairs)}</div>${inputs}${photos}${section(t("lg.history"), `<div class="card">${timeline(logHistory(log))}</div>`)}</div>`;
}

function renderLog(id) {
  const log = logById(id);
  if (!log) return missingPage("logs");
  const dock = log.status === "rejected" ? btn(esc(t("lg.fix")), { variant: "primary", act: "goto", arg: "log-fix--" + id }) : btn(esc(t("lg.again")), { icon: "repeat", act: "repeatLog", arg: id });
  return page({ nav: "logs", title: esc(t("lg.detail")), back: "logs", narrow: true, body: logDetailHtml(log), dock: dock });
}

route("logs", { render: renderLogs });
route("log", { render: renderLog });
regActs({ logStatus: actLogStatus, pickLog: actPickLog });
regInputs({ logSearch: inputLogSearch });
regChanges({ logPlot: changeLogPlot });
