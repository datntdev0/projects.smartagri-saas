SA.storeKey = "sa.proto.farmer.v1";
Object.assign(SA.state, { role: "farmer", offline: false, textSize: "md", wifiOnly: true, notify: { zalo: true, sms: true, app: true } });
SA.trail = [];
SA.side = {};
SA.i18n.langs[1].locale = "en-GB";

i18nAdd({
  "nav.home": ["Hôm nay", "Today", "今天"],
  "nav.logs": ["Nhật ký", "Logbook", "日志"],
  "nav.new": ["Ghi việc", "Log work", "记录"],
  "nav.gardens": ["Vườn", "Gardens", "果园"],
  "nav.coop": ["HTX", "Co-op", "合作社"],
  "nav.main": ["Điều hướng chính", "Main navigation", "主导航"],
  "nav.plan": ["Lịch việc", "Work plan", "农事计划"],
  "nav.pests": ["Sâu bệnh", "Pests", "病虫害"],
  "nav.chat": ["Hỏi kỹ thuật", "Ask an expert", "咨询技术员"],
  "nav.me": ["Tài khoản", "Account", "账户"],
  "nav.traps": ["Bẫy", "Traps", "诱捕器"],
  "nav.check": ["Kiểm tra", "Inspect", "检查"],
  "nav.sites": ["Vườn", "Gardens", "果园"],
  "nav.results": ["Kết quả", "Results", "结果"],
  "nav.weather": ["Thời tiết", "Weather", "天气"],
  "nav.sync": ["Đồng bộ", "Sync", "同步"],
  "sh.offline": ["Mất mạng. Bạn vẫn ghi được bình thường.", "No connection. You can keep logging.", "无网络，仍可正常记录。"],
  "sh.queued": ["{n} mục chờ gửi", "{n} waiting to send", "{n} 项待发送"],
  "sh.inbox": ["Thông báo", "Notifications", "通知"],
  "sh.notFound": ["Không tìm thấy nội dung này", "This item was not found", "未找到该内容"],
  "sh.goHome": ["Về trang Hôm nay", "Back to Today", "返回今天"]
});

SA.navSets = {};

SA.navSets.farmer = [
  { id: "home", icon: "home" },
  { id: "logs", icon: "book" },
  { id: "new", icon: "plus", route: "log-new" },
  { id: "gardens", icon: "orchard" },
  { id: "coop", icon: "building" },
  { id: "plan", icon: "calendar", extra: true, first: true },
  { id: "pests", icon: "bug", extra: true },
  { id: "chat", icon: "message", extra: true },
  { id: "me", icon: "user", extra: true }
];

SA.navSets.officer = [
  { id: "home", icon: "route" },
  { id: "traps", icon: "trap" },
  { id: "check", icon: "plus", act: "openFieldMenu" },
  { id: "sites", icon: "orchard" },
  { id: "results", icon: "inspection" },
  { id: "weather", icon: "partly", extra: true, first: true },
  { id: "sync", icon: "refresh", extra: true },
  { id: "me", icon: "user", extra: true }
];

SA.roleRoutes = {
  officer: ["traps", "trap", "trap-check", "trap-new", "sites", "site", "inspect-new", "results", "field-saved"],
  farmer: ["logs", "log", "log-new", "log-fix", "saved", "gardens", "garden", "harvest", "harvest-new", "plan", "pests", "pest", "pest-new", "pest-alert", "pest-guide", "chat", "trainings", "training", "coop", "supplies", "request", "request-new", "requests", "debt", "sales", "sale", "explain", "invite", "tenant"]
};

function roleOfRoute(name) {
  for (const role of Object.keys(SA.roleRoutes)) if (SA.roleRoutes[role].indexOf(name) >= 0) return role;
  return SA.state.role;
}

function followRoute(name) {
  const role = roleOfRoute(name);
  if (role === SA.state.role) return;
  SA.state.role = role;
  saveState();
}

function navItems() {
  return SA.navSets[SA.state.role];
}

function isExtraNav(id) {
  const item = byId(navItems(), id);
  return !!item && !!item.extra;
}

function navCount(id) {
  if (id === "results") return dueFollowUps().length;
  if (id === "traps") return roundTotals().total - roundTotals().done;
  if (id === "logs") return countBy(SA.farm.logs, "status", "rejected");
  if (id === "coop") return countBy(SA.farm.gaps, "status", "open");
  return 0;
}

function navItemHtmlFor(item, active) {
  const count = navCount(item.id);
  const badgeHtml = count ? `<span class="count">${count}</span>` : "";
  const on = item.id === active;
  const parent = item.id === "home" && isExtraNav(active);
  const main = !!(item.route || item.act);
  const cls = `nav-item${on ? " on" : ""}${parent ? " parent" : ""}${main ? " nav-log" : ""}${item.extra ? " nav-extra" : ""}${item.first ? " first" : ""}`;
  const glyph = main ? `<span class="log-btn">${icon(item.icon, 28)}</span>` : icon(item.icon, 24);
  return `<a class="${cls}" href="#${item.route || item.id}"${actAttr(item.act)}${on ? ' aria-current="page"' : ""}>${glyph}<span>${esc(t("nav." + item.id))}</span>${badgeHtml}</a>`;
}

function navHtml(active) {
  let html = `<nav class="nav" aria-label="${esc(t("nav.main"))}"><a class="nav-brand" href="#home" aria-label="Smartagri">${brandMark(30)}<span>Smartagri</span></a>`;
  for (const item of navItems()) html += navItemHtmlFor(item, active);
  return html + "</nav>";
}

function stripHtml() {
  if (!SA.state.offline) return "";
  const n = queuedCount();
  const extra = n ? ` <span class="nowrap">${esc(t("sh.queued", { n: n }))}</span>` : "";
  return `<a class="strip" href="#sync">${icon("wifiOff", 20)}<span class="grow">${esc(t("sh.offline"))}${extra}</span>${icon("chevronRight", 18)}</a>`;
}

function inboxBtn() {
  const n = countBy(roleInbox(), "unread", true);
  return `<a class="icon-btn" href="#inbox" aria-label="${esc(t("sh.inbox"))}${n ? ", " + esc(t("k.unread", { n: n })) : ""}">${icon("bell", 24)}${n ? `<span class="dot">${n}</span>` : ""}</a>`;
}

function barHtml(o) {
  if (!o.title) return "";
  const back = o.back ? `<button type="button" class="icon-btn" data-act="${o.backAct || "back"}" data-arg="${esc(o.back)}" aria-label="${esc(t(o.close ? "c.close" : "c.back"))}">${icon(o.close ? "x" : "arrowLeft", 26)}</button>` : "";
  return `<header class="bar">${back}<div class="bar-title"><h1>${o.title}</h1>${o.sub ? `<div class="sub">${o.sub}</div>` : ""}</div>${o.actions || ""}</header>`;
}

function page(o) {
  const nav = o.bare ? "" : navHtml(o.nav);
  const dock = o.dock ? `<footer class="dock">${o.dock}</footer>` : "";
  return `<div class="app${o.bare ? " bare" : ""}"><div class="stage${o.dock ? " docked" : ""}${o.lowDock ? " low" : ""}${o.hero ? " has-hero" : ""}">${o.noStrip ? "" : stripHtml()}${barHtml(o)}<main class="view ${o.viewCls || ""}" id="view">${o.hero || ""}<div class="wrap${o.narrow ? " narrow" : ""}">${o.body}</div></main>${dock}</div>${nav}</div>`;
}

function missingPage(back) {
  return page({ title: esc(t("sh.notFound")), back: back, body: emptyState("search", t("sh.notFound"), "", btn(esc(t("sh.goHome")), { variant: "primary", act: "goto", arg: "home" })) });
}

function focusKey() {
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  if (el.id) return "#" + CSS.escape(el.id);
  if (el.dataset && el.dataset.act) return `[data-act="${el.dataset.act}"]${el.dataset.arg ? `[data-arg="${CSS.escape(el.dataset.arg)}"]` : ""}`;
  return null;
}

function restoreFocus(key) {
  const el = key ? document.querySelector("#app " + key) : null;
  if (el) el.focus({ preventScroll: true });
}

function keepSideScroll() {
  for (const el of document.querySelectorAll("[data-keep-x]")) el.scrollLeft = SA.side[el.dataset.keepX] || 0;
}

function readSideScroll() {
  for (const el of document.querySelectorAll("[data-keep-x]")) SA.side[el.dataset.keepX] = el.scrollLeft;
}

function looseInputs() {
  return document.querySelectorAll("#app input[id]:not([data-input]):not([type=checkbox])");
}

function readLooseInputs() {
  const out = {};
  for (const el of looseInputs()) out[el.id] = el.value;
  return out;
}

function keepLooseInputs(values) {
  for (const el of looseInputs()) if (values[el.id] !== undefined) el.value = values[el.id];
}

function renderApp(keepScroll) {
  const r = parseHash();
  followRoute(r.name);
  const def = SA.routes[r.name] || SA.routes.home;
  const view = document.getElementById("view");
  const top = keepScroll && view ? view.scrollTop : 0;
  const key = keepScroll ? focusKey() : null;
  const typed = keepScroll ? readLooseInputs() : {};
  readSideScroll();
  document.getElementById("app").innerHTML = def.render(r.param);
  document.getElementById("view").scrollTop = top;
  keepSideScroll();
  markScrollers();
  keepLooseInputs(typed);
  restoreFocus(key);
  queueMapTiles();
  if (def.after) def.after(r.param);
}

function rerender() {
  renderApp(true);
}

function swap(name, param) {
  SA.leaveOk = true;
  SA.trail.pop();
  location.replace("#" + name + (param ? "--" + param : ""));
}

function actGoto(arg) {
  closeAllLayers();
  const parts = arg.split("--");
  go(parts[0], parts[1]);
}

function actBack(fallback) {
  SA.leaveOk = true;
  if (SA.trail.length > 1) {
    SA.trail.splice(-2, 2);
    history.back();
    return;
  }
  closeAllLayers();
  const parts = fallback.split("--");
  swap(parts[0], parts[1]);
}

regActs({ goto: actGoto, back: actBack });
