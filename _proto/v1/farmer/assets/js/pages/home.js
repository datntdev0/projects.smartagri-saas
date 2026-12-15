i18nAdd({
  "hm.hello": ["Chào {n}", "Hello, {n}", "您好，{n}"],
  "hm.weather": ["Xem thời tiết", "Open weather", "查看天气"],
  "hm.wind": ["Gió {n} km/h", "Wind {n} km/h", "风速 {n} km/h"],
  "hm.rain": ["Mưa {n}%", "Rain {n}%", "降雨 {n}%"],
  "hm.sprayGood": ["Phun thuốc tốt nhất: {a}:00 – {b}:00", "Best time to spray: {a}:00 – {b}:00", "最佳喷药时段：{a}:00 – {b}:00"],
  "hm.sprayNone": ["Hôm nay không nên phun thuốc nữa", "No good time left to spray today", "今天不宜再喷药"],
  "hm.urgent": ["Cần làm ngay", "Needs your attention", "需要处理"],
  "hm.fixPhoto": ["Chụp lại ảnh {w}", "Retake the photo: {w}", "重拍照片：{w}"],
  "hm.fixDose": ["Xem lại liều thuốc đã ghi", "Check the dose you logged", "核对已记录的剂量"],
  "hm.gap": ["Giải thích nguồn {p}", "Explain where {p} came from", "说明 {p} 的来源"],
  "hm.gapSub": ["Có trong nhật ký, HTX chưa cấp. Trả lời trước {d}.", "In your log, not issued by the co-op. Reply by {d}.", "日志中有记录但合作社未发放，请于 {d} 前回复。"],
  "hm.gardens": ["Vườn của tôi", "My gardens", "我的果园"],
  "hm.allGardens": ["Tất cả", "See all", "全部"],
  "hm.tasks": ["Việc hôm nay", "Today's work", "今日农事"],
  "hm.allTasks": ["Cả tuần", "Whole week", "本周"],
  "hm.done": ["Đã xong", "Done", "已完成"],
  "hm.log": ["Ghi", "Log", "记录"],
  "hm.repeat": ["Ghi lại việc gần nhất", "Repeat the last log", "重复上次记录"],
  "hm.quick": ["Làm nhanh", "Shortcuts", "快捷操作"],
  "hm.harvest": ["Ghi thu hoạch", "Log a harvest", "记录采收"],
  "hm.pest": ["Báo sâu bệnh", "Report a pest", "上报病虫害"],
  "hm.ask": ["Hỏi kỹ thuật", "Ask an expert", "咨询技术员"],
  "hm.supply": ["Xin vật tư", "Request inputs", "申请农资"]
});

function urgentFix(log) {
  const title = log.reason === "dose" ? t("hm.fixDose") : t("hm.fixPhoto", { w: workName(log.type).toLowerCase() });
  return listRow({ act: "goto", arg: "log-fix--" + log.id, lead: roundIcon(log.reason === "dose" ? "edit" : "camera", "danger"), title: esc(title), sub: `${esc(plotName(log.plot))}, ${esc(fmtDayMonth(log.at))}` });
}

function urgentGap(gap) {
  const name = inputById(gap.input).name;
  return listRow({ act: "goto", arg: "explain--" + gap.id, lead: roundIcon("package", "warning"), title: esc(t("hm.gap", { p: name })), sub: esc(t("hm.gapSub", { d: fmtDayMonth(gap.due) })) });
}

function urgentHtml() {
  const rows = filterBy(SA.farm.logs, "status", "rejected").map(urgentFix).concat(urgentIssues(), filterBy(SA.farm.gaps, "status", "open").map(urgentGap));
  return rows.length ? section(t("hm.urgent"), listCard(rows)) : "";
}

function gardenCard(plot) {
  const phi = phiOf(plot.id);
  const stage = plotStage(plot.id);
  const ring = stage === "harvest" ? phiRing(phi, 78) : "";
  const line = stage === "harvest" ? phiHeadline(phi) : `${tx(plot.variety)} · ${fmtNum(plot.trees)} ${t("u.trees")}`;
  return `<button type="button" class="garden-card" data-act="goto" data-arg="garden--${plot.id}">${pic(plotExtra(plot.id).photo)}<span class="gc-body"><span class="gc-text"><span class="gc-name">${esc(tx(plot.name))}</span><span class="gc-stage">${esc(stageName(stage))}</span><span class="gc-line">${esc(line)}</span></span>${ring}</span></button>`;
}

function homeTask(task) {
  const done = task.status === "done";
  const end = done ? doneBadge() : `<button type="button" class="btn btn-soft btn-sm" data-act="logTask" data-arg="${task.id}">${esc(t("hm.log"))}</button>`;
  return `<div class="task-row${done ? " done" : ""}"><button type="button" class="task-main" data-act="openTask" data-arg="${task.id}"><span class="task-ic">${workIcon(task.type, 40)}</span><span class="lr-main"><span class="lr-title">${esc(tx(task.title))}</span><span class="lr-sub">${esc(plotName(task.plot))} · ${esc(tx(task.at))}</span></span></button>${end}</div>`;
}

function quickTile(label, glyph, go) {
  return `<button type="button" class="quick" data-act="goto" data-arg="${go}">${tileIcon(glyph, 44)}<span>${esc(label)}</span></button>`;
}

function heroHtml() {
  const w = SA.farm.weather.now;
  const win = nextSprayWindow();
  const spray = win ? t("hm.sprayGood", { a: win[0], b: win[1] }) : t("hm.sprayNone");
  const day = new Intl.DateTimeFormat(currentLocale(), { weekday: "long", day: "numeric", month: "long" }).format(parseDay(SA.today));
  return `<div class="hero">${pic("tree-wide", "hero-img")}<div class="hero-top"><div class="grow"><h1>${esc(t("hm.hello", { n: SA.farm.shortName }))}</h1><p>${esc(day)}</p></div>${inboxBtn()}<a class="icon-btn" href="#me" aria-label="${esc(t("nav.me"))}">${avatar("Y Bhin Niê")}</a></div>
  <button type="button" class="hero-weather" data-act="goto" data-arg="weather" aria-label="${esc(t("hm.weather"))}"><span class="hw-now">${skyIcon(w.sky, 46)}<span class="hw-temp">${w.temp}°</span><span class="hw-side"><span>${esc(t("hm.wind", { n: w.wind }))}</span><span>${esc(t("hm.rain", { n: w.rain }))}</span></span></span><span class="hw-tip">${icon("droplet", 18)}<span>${esc(spray)}</span>${icon("chevronRight", 18)}</span></button></div>`;
}

function renderHome() {
  return isOfficer() ? renderFieldHome() : renderFarmHome();
}

function renderFarmHome() {
  const tasks = filterBy(SA.farm.tasks, "date", SA.today);
  const gardens = section(t("hm.gardens"), `<div class="garden-row hscroll" data-keep-x="gardens">${SA.farm.plots.map(gardenCard).join("")}</div>`, linkBtn(t("hm.allGardens"), "goto", "gardens"));
  const today = section(t("hm.tasks"), `<div class="card list">${tasks.map(homeTask).join("")}</div>`, linkBtn(t("hm.allTasks"), "goto", "plan"));
  const quick = section(t("hm.quick"), `<div class="quick-grid">${quickTile(t("hm.harvest"), "basket", "harvest-new")}${quickTile(t("hm.pest"), "bug", "pest-new")}${quickTile(t("hm.ask"), "message", "chat")}${quickTile(t("hm.supply"), "package", "request-new")}</div><button type="button" class="btn btn-secondary btn-block" data-act="repeatLog">${icon("repeat", 20)}<span>${esc(t("hm.repeat"))}</span></button>`);
  const urgent = urgentHtml();
  return page({ nav: "home", hero: heroHtml(), viewCls: "home", body: `<div class="stack loose">${gardens}<div class="split"><div class="stack loose">${urgent}${today}</div><div class="stack loose">${quick}</div></div></div>` });
}

route("home", { render: renderHome });
