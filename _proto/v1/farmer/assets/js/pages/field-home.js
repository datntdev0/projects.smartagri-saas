i18nAdd({
  "fh.left": ["Còn {n} điểm cần đến", "{n} stops left", "剩余 {n} 个地点"],
  "fh.allDone": ["Đã đi hết các điểm hôm nay", "All of today's stops are done", "今日地点已全部完成"],
  "fh.allDoneText": ["Xem trước các điểm ngày mai ở bên dưới.", "Tomorrow's stops are listed below.", "可在下方预览明日地点。"],
  "fh.progress": ["Đã xong {a}/{b} điểm", "{a} of {b} stops done", "已完成 {a}/{b} 个地点"],
  "fh.next": ["Điểm tiếp theo, cách {d}", "Next stop, {d} away", "下一地点，距离 {d}"],
  "fh.go": ["Chỉ đường", "Directions", "导航"],
  "fh.start": ["Bắt đầu", "Start", "开始"],
  "fh.route": ["Các điểm hôm nay", "Today's stops", "今日地点"],
  "fh.round": ["Đợt kiểm tra bẫy", "Trap round", "诱捕器检查批次"],
  "fh.roundName": ["{a}, ngày {d}", "{a}, {d}", "{a}，{d}"],
  "fh.roundCount": ["Đã ghi {a}/{b} bẫy", "{a} of {b} traps recorded", "已记录 {a}/{b} 个"],
  "fh.flies": ["Ruồi đục trái", "Fruit flies", "果蝇"],
  "fh.mealy": ["Rệp sáp", "Mealybugs", "粉蚧"],
  "fh.limit": ["{n} / ngưỡng {m}", "{n} of {m} limit", "{n} / 阈值 {m}"],
  "fh.follow": ["Cần xem lại", "To re-check", "待复查"],
  "fh.upcoming": ["Những ngày tới", "Coming days", "未来几天"],
  "fh.map": ["{n} điểm kiểm tra hôm nay", "{n} inspection stops today", "今日 {n} 个检查地点"],
  "fm.title": ["Bạn muốn ghi gì?", "What do you want to record?", "您要记录什么？"],
  "fm.scan": ["Quét mã trên bẫy", "Scan a trap tag", "扫描诱捕器标签"],
  "fm.scanText": ["Mở đúng bẫy bạn đang đứng cạnh", "Opens the trap you are standing at", "打开您身边的诱捕器"],
  "fm.trapText": ["Đếm ruồi, rệp và thay keo, chất dẫn dụ", "Count insects, renew glue and lure", "计数并更换胶板、诱剂"],
  "fm.placeText": ["Lấy vị trí và đặt tên bẫy", "Capture the location and name the trap", "获取位置并命名诱捕器"],
  "fm.gardenText": ["Kiểm tra định kỳ theo {n} mục", "Periodic inspection with {n} items", "按 {n} 项进行定期检查"],
  "fm.scanned": ["Đã nhận bẫy {n} (mô phỏng)", "Trap {n} recognised (simulated)", "已识别诱捕器 {n}（模拟）"],
  "fm.noTrap": ["Đợt này đã ghi hết các bẫy", "Every trap in this round is recorded", "本批次诱捕器已全部记录"],
  "fm.pick": ["Bạn đang ở vườn nào?", "Which garden are you in?", "您在哪个果园？"],
  "fm.near": ["Xếp theo vườn gần bạn nhất", "Nearest gardens first", "按距离由近到远"]
});

function jobLabel(job, plotId) {
  const n = trapsOfSite(plotId).length;
  return job === "trap" && n > 1 ? `${t("fj.trap")} (${n})` : t("fj." + job);
}

function jobNames(stop) {
  const out = [];
  for (const job of stop.jobs) out.push(jobLabel(job, stop.plot));
  return out.join(" · ");
}

function directionsUrl(id) {
  return `https://www.google.com/maps/dir/?api=1&destination=${siteById(id).geo.join(",")}`;
}

function directionsBtn(id) {
  return `<a class="btn btn-secondary" href="${directionsUrl(id)}" target="_blank" rel="noopener">${icon("directions", 20)}<span>${esc(t("fh.go"))}</span></a>`;
}

function mapPin(o) {
  const inner = o.icon ? `<g transform="translate(${o.x - o.r * 0.6},${o.y - o.r * 0.6})">${icon(o.icon, o.r * 1.2)}</g>` : `<text x="${o.x}" y="${o.y + o.r * 0.38}" font-size="${o.r * 1.1}">${esc(o.text)}</text>`;
  const act = o.go ? `${actAttr("goto", o.go)} role="link" tabindex="0" aria-label="${esc(o.label)}"` : "";
  return `<g class="map-pin ${o.cls || ""}"${act}><circle cx="${o.x}" cy="${o.y}" r="${o.r}" stroke-width="${o.r * 0.18}"/>${inner}</g>`;
}

function meDot(r) {
  const me = SA.field.me;
  return `<circle cx="${me.x}" cy="${me.y}" r="${r * 1.5}" fill="#2f7fe6" fill-opacity=".3"/><circle cx="${me.x}" cy="${me.y}" r="${r * 0.6}" fill="#2f7fe6" stroke="#fff" stroke-width="${r * 0.2}"/>`;
}

function plainPlot(plot) {
  return `<polygon class="map-plot still" points="${polyPoints(plot.poly)}"/>`;
}

function stopPin(stop, i) {
  const site = siteById(stop.plot);
  const left = isStopLeft(stop);
  const next = stopsLeft()[0] === stop;
  return mapPin({ x: site.cx, y: site.cy, r: this, text: i + 1, icon: left ? "" : "check", cls: next ? "next" : left ? "" : "done", go: "site--" + stop.plot, label: `${i + 1}. ${siteHousehold(stop.plot).head}` });
}

function stopPoint(stop) {
  const site = siteById(stop.plot);
  return `${site.cx},${site.cy}`;
}

function stopSite(stop) {
  return siteById(stop.plot);
}

function routeMapHeight() {
  return Math.min(isWideScreen() ? 300 : 210, Math.round(window.innerHeight * 0.4));
}

function routeMap(height) {
  const route = SA.field.route;
  const sites = route.map(stopSite);
  const box = plotsBox(sites, 0);
  const r = box[2] * 0.034;
  const inner = `${sites.map(plainPlot).join("")}<polyline class="map-line" points="${route.map(stopPoint).join(" ")}"/>${route.map(stopPin, r).join("")}${meDot(r)}`;
  return mapWell(box, inner, { height: height, act: true, label: t("fh.map", { n: route.length }) });
}

function nextStopCard(stop) {
  const hh = siteHousehold(stop.plot);
  const left = jobsLeft(stop);
  return `<div class="next-stop"><p class="ns-when">${icon("pin", 18)}<span>${esc(t("fh.next", { d: distanceText(siteDistance(stop.plot)) }))}</span></p><div><h2>${esc(hh.head)}</h2><p>${esc(sitePlace(stop.plot))}</p></div><div class="ns-jobs">${left.map(nextJobRow, stop).join("")}</div><div class="btn-row">${directionsBtn(stop.plot)}${btn(esc(t("fh.start")), { variant: "primary", icon: "arrowRight", act: "arrive", arg: stop.plot })}</div></div>`;
}

SA.jobIcon = { trap: "trap", garden: "inspection", place: "trap", recheck: "wrench" };

function nextJobRow(job) {
  return `<span>${icon(SA.jobIcon[job], 20)}${esc(jobLabel(job, this.plot))}</span>`;
}

function allDoneCard() {
  return `<div class="next-stop done"><span class="saved-ic">${icon("check", 30)}</span><div><h2>${esc(t("fh.allDone"))}</h2><p>${esc(t("fh.allDoneText"))}</p></div></div>`;
}

function stopRow(stop, i) {
  const left = isStopLeft(stop);
  const lead = `<span class="stop-n${left ? "" : " done"}">${left ? i + 1 : icon("check", 18)}</span>`;
  return listRow({ act: "goto", arg: "site--" + stop.plot, cls: left ? "" : "done", lead: lead, title: esc(siteHousehold(stop.plot).head), sub: `${esc(sitePlace(stop.plot))}<br>${esc(jobNames(stop))}`, end: left ? `<span class="small mute num">${esc(distanceText(siteDistance(stop.plot)))}</span>` : "", chev: left });
}

function roundCard(link) {
  const tag = link ? "button" : "div";
  const r = roundTotals();
  const over = r.flies >= SA.field.flyLimit;
  const pct = (r.done / r.total) * 100;
  return `<${tag} class="card round-card"${link ? actAttr("goto", "traps") : ""}>${tileIcon("trap", 48)}<span class="rc-main"><span class="lr-title">${esc(t("fh.roundName", { a: areaShort(SA.field.round.ga), d: fmtDayMonth(SA.field.round.date) }))}</span><span class="lr-sub">${esc(t("fh.roundCount", { a: r.done, b: r.total }))}</span></span>${link ? icon("chevronRight", 20, "lr-chev") : ""}<span class="rc-full">${progress(pct)}</span><span class="rc-full rc-counts"><span>${icon("fruitFly", 20)}${esc(t("fh.flies"))} <b class="num${over ? " over" : ""}">${esc(t("fh.limit", { n: r.flies, m: SA.field.flyLimit }))}</b></span><span>${icon("mealybug", 20)}${esc(t("fh.mealy"))} <b class="num">${r.mealybug}</b></span></span></${tag}>`;
}

function followRow(inspection) {
  const issue = openIssues(inspection)[0];
  return listRow({ act: "goto", arg: "inspection--" + inspection.id, lead: tileIcon("wrench", 44, issue.state === "reported" ? "info" : "warning"), title: esc(checkTrouble(issue.key)), sub: `${esc(siteHousehold(inspection.plot).head)}, ${esc(tx(siteById(inspection.plot).name))}<br>${esc(t("is." + issue.state))}`, end: dueBadge(issue.due) });
}

function upcomingRow(stop) {
  return listRow({ act: "goto", arg: "site--" + stop.plot, lead: `<span class="date-ic"><b>${parseDay(stop.date).getDate()}</b>${esc(weekdayShort(stop.date))}</span>`, title: esc(siteHousehold(stop.plot).head), sub: `${esc(sitePlace(stop.plot))}<br>${esc(jobNames(stop))}` });
}

function fieldHomeBar() {
  const day = new Intl.DateTimeFormat(currentLocale(), { weekday: "long", day: "numeric", month: "long" }).format(parseDay(SA.today));
  return { title: esc(t("hm.hello", { n: SA.field.shortName })), sub: `<span class="cap">${esc(day)}</span>`, actions: `${inboxBtn()}<a class="icon-btn" href="#me" aria-label="${esc(t("nav.me"))}">${avatar(SA.field.officer.name)}</a>` };
}

function renderFieldHome() {
  const left = stopsLeft();
  const total = SA.field.route.length;
  const head = `<div class="route-card">${routeMap(routeMapHeight())}<div class="route-sum"><p class="strong">${esc(left.length ? t("fh.left", { n: left.length }) : t("fh.allDone"))}</p><p class="small mute num">${esc(t("fh.progress", { a: total - left.length, b: total }))}</p></div>${left.length ? nextStopCard(left[0]) : allDoneCard()}</div>`;
  const stops = section(t("fh.route"), listCard(SA.field.route.map(stopRow)));
  const round = section(t("fh.round"), roundCard(true));
  const follow = appendRows(t("fh.follow"), dueFollowUps().map(followRow), linkBtn(t("nav.results"), "goto", "results"));
  const next = section(t("fh.upcoming"), listCard(SA.field.upcoming.map(upcomingRow)));
  return page(Object.assign(fieldHomeBar(), { nav: "home", body: `<div class="split"><div class="stack loose">${head}${stops}</div><div class="stack loose">${dayWeather(SA.today)}${round}${follow}${next}</div></div>` }));
}

function actArrive(id) {
  const site = siteById(id);
  standAt(site.cx, site.cy);
  go("site", id);
}

function menuRow(o) {
  return listRow({ act: o.act, arg: o.arg, lead: tileIcon(o.icon, 48), title: esc(o.title), sub: esc(o.text) });
}

function actOpenFieldMenu() {
  openSheet({
    title: t("fm.title"),
    body: [
      menuRow({ act: "scanTrap", icon: "qr", title: t("fm.scan"), text: t("fm.scanText") }),
      menuRow({ act: "goto", arg: "traps", icon: "trap", title: t("fj.trap"), text: t("fm.trapText") }),
      menuRow({ act: "pickSite", arg: "trap-new", icon: "pin", title: t("fj.place"), text: t("fm.placeText") }),
      menuRow({ act: "pickSite", arg: "inspect-new", icon: "inspection", title: t("fj.garden"), text: t("fm.gardenText", { n: checklistItems().length }) })
    ].join("")
  });
}

function actScanTrap() {
  const trap = nextTrap();
  closeAllLayers();
  if (!trap) {
    toast(t("fm.noTrap"));
    return;
  }
  standAt(trap.x, trap.y);
  go("trap-check", trap.id);
  toast(t("fm.scanned", { n: trap.id }), "", "info");
}

function bySiteDistance(a, b) {
  return siteDistance(a.id) - siteDistance(b.id);
}

function pickSiteRow(site) {
  return listRow({ act: "goto", arg: `${this}--${site.id}`, title: esc(siteHousehold(site.id).head), sub: esc(sitePlace(site.id)), end: `<span class="small mute num">${esc(distanceText(siteDistance(site.id)))}</span>` });
}

function actPickSite(target) {
  const near = SA.field.sites.slice().sort(bySiteDistance).slice(0, 8);
  replaceSheet({ title: t("fm.pick"), sub: esc(t("fm.near")), body: near.map(pickSiteRow, target).join("") });
}

regActs({ arrive: actArrive, openFieldMenu: actOpenFieldMenu, scanTrap: actScanTrap, pickSite: actPickSite });
