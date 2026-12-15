i18nAdd({
  "st.title": ["Vườn phụ trách", "Gardens in my care", "负责的果园"],
  "st.sub": ["{n} vườn, {h} hộ", "{n} gardens, {h} households", "{n} 个果园，{h} 户"],
  "st.search": ["Tìm tên hộ, số điện thoại…", "Search household or phone…", "搜索农户或电话…"],
  "st.s.due": ["Đến hạn", "Due first", "到期"],
  "st.s.near": ["Gần nhất", "Nearest", "最近"],
  "st.none": ["Không tìm thấy vườn", "No gardens found", "未找到果园"],
  "st.jobs": ["Việc hôm nay ở vườn này", "Today's work in this garden", "今日本园工作"],
  "st.jobDone": ["Đã xong", "Done", "已完成"],
  "st.traps": ["Bẫy trong vườn", "Traps in this garden", "园内诱捕器"],
  "st.addTrap": ["Đặt bẫy", "Place trap", "布设"],
  "st.noTraps": ["Vườn này chưa có bẫy", "No traps in this garden", "本园暂无诱捕器"],
  "st.visits": ["Các lần kiểm tra", "Past inspections", "历次检查"],
  "st.logs": ["Nhật ký hộ đã ghi", "Household's recent logs", "农户近期日志"],
  "st.noLogs": ["Chưa có nhật ký nào trong 2 tuần qua", "No logs in the past 2 weeks", "近两周无日志"],
  "st.next": ["Kiểm tra định kỳ", "Next inspection", "定期检查"],
  "st.call": ["Gọi hộ", "Call", "致电"],
  "st.map": ["Bản đồ vườn", "Garden map", "果园地图"],
  "gv.title": ["Cán bộ đã kiểm tra", "Officer inspections", "技术员检查"],
  "gv.traps": ["{n} bẫy đang đặt trong vườn", "{n} traps in this garden", "园内有 {n} 个诱捕器"],
  "gv.trapsText": ["Đừng dời bẫy. Nếu bẫy hỏng, hãy báo cán bộ.", "Please do not move them. Tell the officer if one is damaged.", "请勿移动，如有损坏请告知技术员。"]
});

SA.siteView = { area: "", q: "", sort: "due" };

function bySiteDue(a, b) {
  const x = siteDue(a.id);
  const y = siteDue(b.id);
  return x < y ? -1 : x > y ? 1 : bySiteDistance(a, b);
}

function siteMatches(site) {
  const f = SA.siteView;
  const hh = siteHousehold(site.id);
  return (!f.area || site.ga === f.area) && (!f.q || foldText(`${hh.head} ${hh.phone} ${hh.phone.replace(/\s/g, "")}`).indexOf(foldText(f.q)) >= 0);
}

function siteRow(site) {
  return listRow({ act: "goto", arg: "site--" + site.id, lead: thumb(sitePhoto(site.id)), title: esc(siteHousehold(site.id).head), sub: `${esc(sitePlace(site.id))}<br>${esc(distanceText(siteDistance(site.id)))}`, end: dueBadge(siteDue(site.id)), chev: false });
}

function siteListHtml() {
  const list = SA.field.sites.filter(siteMatches).sort(SA.siteView.sort === "near" ? bySiteDistance : bySiteDue);
  return list.length ? listCard(list.map(siteRow), "flow") : emptyState("search", t("st.none"), esc(t("tp.noneText")));
}

function renderSites() {
  const f = SA.siteView;
  const sorts = [{ id: "due", label: t("st.s.due"), icon: "calendar" }, { id: "near", label: t("st.s.near"), icon: "crosshair" }];
  const households = new Set(SA.field.sites.map(siteOwner)).size;
  const filters = `<div class="field-filters">${searchInput("st-q", f.q, t("st.search"), "siteSearch")}${selectEl({ id: "st-area", value: f.area, placeholder: t("tp.allAreas"), options: SA.field.areas.map(areaOption), change: "siteArea" })}${segGroup(sorts, f.sort, "siteSort")}</div>`;
  return page({ nav: "sites", title: esc(t("st.title")), sub: esc(t("st.sub", { n: SA.field.sites.length, h: households })), actions: inboxBtn(), body: `<div class="stack">${filters}<div id="site-list">${siteListHtml()}</div></div>` });
}

function siteOwner(site) {
  return site.household;
}

function inputSiteSearch(value) {
  SA.siteView.q = value.trim();
  document.getElementById("site-list").innerHTML = siteListHtml();
}

function changeSiteArea(value) {
  SA.siteView.area = value;
  rerender();
}

function actSiteSort(id) {
  SA.siteView.sort = id;
  rerender();
}

function jobRow(job) {
  const plotId = String(this);
  const done = SA.jobDone[job](plotId);
  return listRow({ act: done ? "" : "goto", arg: done ? null : jobLink(job, plotId), cls: done ? "done" : "", lead: tileIcon(SA.jobIcon[job], 48), title: esc(jobLabel(job, plotId)), sub: done ? esc(t("st.jobDone")) : "", end: done ? doneBadge() : "" });
}

function visitRow(inspection) {
  const bad = openIssues(inspection).length;
  return listRow({ act: "goto", arg: "inspection--" + inspection.id, title: esc(fmtDate(inspection.at)), sub: esc(verdictText(inspection)), end: bad ? badge(t("rs.open", { n: bad }), "warning", { icon: "alert", plain: true }) : badge(t("rs.ok"), "success", { icon: "check", plain: true }) });
}

function siteLogRow(log) {
  const status = SA.logTone[log.status] ? log.status : "waiting";
  return listRow({ lead: workIcon(log.type, 44), title: esc(workName(log.type)), sub: esc(`${fmtDayMonth(log.at)}${log.inputs.length ? " · " + log.inputs.map(lineName).join(", ") : ""}`), end: logBadge(status) });
}

function renderSite(id) {
  const site = siteById(id);
  if (!site) return missingPage("sites");
  const hh = siteHousehold(id);
  const stop = stopOf(id);
  const traps = trapsOfSite(id);
  const logs = siteLogs(id).slice(0, 4);
  const hero = `<div class="g-hero site-hero">${pic(sitePhoto(id))}<div class="g-hero-text"><p>${esc(tx(site.name))} · ${esc(fmtArea(site.area))} · ${fmtNum(site.trees)} ${esc(t("u.trees"))}</p><p class="g-stage">${esc(stageName(siteStage(id)))}</p></div></div>`;
  const contact = `<div class="btn-row">${btn(esc(t("st.call")), { icon: "phone", act: "callHousehold", arg: hh.id })}${directionsBtn(id)}</div>`;
  const jobs = stop ? section(t("st.jobs"), listCard(stop.jobs.map(jobRow, id))) : "";
  const due = `<div class="card due-card">${tileIcon("calendar", 44)}<div class="grow"><p class="small mute">${esc(t("st.next"))}</p><p class="strong">${esc(fmtDate(siteDue(id)))}</p></div>${dueBadge(siteDue(id))}</div>`;
  const trapList = section(t("st.traps"), traps.length ? listCard(traps.map(trapRow)) : `<div class="card mute">${esc(t("st.noTraps"))}</div>`, linkBtn(t("st.addTrap"), "goto", "trap-new--" + id));
  const visits = section(t("st.visits"), listCard(inspectionsOfSite(id).slice(0, 3).map(visitRow)));
  const logList = section(t("st.logs"), logs.length ? listCard(logs.map(siteLogRow)) : `<div class="card mute">${esc(t("st.noLogs"))}</div>`);
  const map = section(t("st.map"), `<div class="card stack">${traps.length ? trapMap(traps, 200, 110) : farmMap({ plots: [site], height: 200, zoom: 110 })}${facts([[t("c.variety"), esc(tx(site.variety))], [t("gd.planted"), site.planted], [t("gd.code"), codeChip(siteArea(id).code, { copy: false })], [t("gd.gps"), `<span class="mono">${esc(plotCoords(site))}</span>`]])}</div>`);
  const body = `<div class="stack loose"><div class="split"><div class="stack loose">${hero}${contact}${jobs}${due}${visits}</div><div class="stack loose">${trapList}${logList}${map}</div></div></div>`;
  return page({ nav: "sites", title: esc(hh.head), sub: esc(`${hh.village} · ${distanceText(siteDistance(id))}`), back: "sites", body: body, dock: btn(esc(t("fj.garden")), { variant: "primary", icon: "inspection", act: "goto", arg: "inspect-new--" + id }) });
}

function actCallHousehold(id) {
  const hh = byId(SA.db.households, id);
  callSheet({ name: hh.head, phone: hh.phone });
}

function gardenVisits(plotId) {
  const traps = trapsOfSite(plotId);
  const note = traps.length ? `<div class="card due-card">${tileIcon("trap", 44)}<div class="grow"><p class="strong">${esc(t("gv.traps", { n: traps.length }))}</p><p class="small mute">${esc(t("gv.trapsText"))}</p></div></div>` : "";
  return section(t("gv.title"), `<div class="stack tight">${listCard(inspectionsOfSite(plotId).slice(0, 2).map(visitRow))}${note}</div>`);
}

route("sites", { render: renderSites });
route("site", { render: renderSite });
regActs({ siteSort: actSiteSort, callHousehold: actCallHousehold });
regInputs({ siteSearch: inputSiteSearch });
regChanges({ siteArea: changeSiteArea });
