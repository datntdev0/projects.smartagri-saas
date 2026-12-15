SA.state = {
  theme: "light",
  lang: "vi",
  scope: "tenant",
  role: "admin",
  collapsed: false,
  demoBanner: true
};

SA.routes = {};
SA.storeKey = "sa.proto.admin.v1";

function loadState() {
  try {
    const raw = localStorage.getItem(SA.storeKey);
    if (raw) Object.assign(SA.state, JSON.parse(raw));
  } catch (err) {
    noop();
  }
  if (SA.state.theme !== "dark") SA.state.theme = "light";
  SA.i18n.lang = SA.state.lang;
}

function saveState() {
  try {
    localStorage.setItem(SA.storeKey, JSON.stringify(SA.state));
  } catch (err) {
    noop();
  }
}

function applyPrefs() {
  const root = document.documentElement;
  root.setAttribute("data-theme", SA.state.theme);
  root.lang = SA.state.lang === "zh" ? "zh-CN" : SA.state.lang;
  SA.i18n.lang = SA.state.lang;
}

function setState(patch, keepScroll) {
  Object.assign(SA.state, patch);
  saveState();
  applyPrefs();
  renderApp(keepScroll !== false);
}

function route(name, def) {
  SA.routes[name] = def;
}

function parseHash() {
  const raw = decodeURIComponent((location.hash || "").replace(/^#/, ""));
  const parts = raw.split("--");
  return { name: parts[0] || "", param: parts[1] || null };
}

function go(name, param) {
  const target = "#" + name + (param ? "--" + param : "");
  if (location.hash === target) renderApp(false);
  else location.hash = target;
}

function currentUser() {
  if (SA.state.scope === "host") return { name: "Đoàn Gia Huy", email: "huy.dg@smartagri.vn", role: t("role.platform") };
  const map = { admin: "U01", officer: "U02", accountant: "U04" };
  const u = byId(SA.db.staff, map[SA.state.role]);
  return { name: u.name, email: u.email, role: t("role." + SA.state.role) };
}

function canSee(def) {
  if (!def.roles || SA.state.scope === "host") return true;
  return def.roles.indexOf(SA.state.role) >= 0;
}
