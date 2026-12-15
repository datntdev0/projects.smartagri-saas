function forgetForms(name) {
  if (name !== "log-new" && name !== "log-fix") SA.draft = null;
  if (name !== "log-fix") SA.fix = null;
  if (name !== "harvest-new") SA.harvest = null;
  if (name !== "pest-new") SA.report = null;
  if (name !== "request-new") SA.request = null;
  if (name !== "explain") SA.explain = null;
  if (name !== "trap-check") SA.check = null;
  if (name !== "trap-new") SA.place = null;
  if (name !== "inspect-new") SA.audit = null;
}

SA.guardedForms = ["log-new", "harvest-new", "inspect-new", "trap-check", "trap-new"];

function hasUnsavedForm() {
  return hasFieldForm() || !!(SA.draft && SA.draft.type) || !!(SA.harvest && SA.harvest.step);
}

function guardForm() {
  const name = parseHash().name;
  if (SA.leaveOk || !hasUnsavedForm() || SA.guardedForms.indexOf(name) >= 0) return false;
  history.pushState(null, "", SA.trail[SA.trail.length - 1]);
  closeAllLayers();
  confirmLeave("");
  return true;
}

function onHashChange() {
  closeMenu();
  if (guardForm()) return;
  SA.leaveOk = false;
  closeAllLayers();
  forgetForms(parseHash().name);
  SA.trail.push(location.hash);
  renderApp(false);
}

function onAnyScroll(e) {
  const menu = document.getElementById("menu");
  if (menu && e.target.nodeType === 1 && !menu.contains(e.target)) closeMenu();
}

function isPhoneKeyboard() {
  return document.activeElement && document.activeElement.matches("input, textarea") && !isWideScreen();
}

function onResize() {
  if (document.querySelector("#menu .sel-search input:focus")) return;
  closeMenu();
  markScrollers();
  if (!isPhoneKeyboard()) rerender();
}

function onEscape() {
  if (document.getElementById("menu")) {
    const anchor = SA.menuAnchor;
    closeMenu();
    if (anchor) anchor.focus();
    return;
  }
  const camera = overlayRoot().querySelector(".camera");
  if (camera) actCloseCamera();
  else dismissTop();
}

function onKeyDown(e) {
  if (e.key === "Escape") {
    onEscape();
    return;
  }
  if (e.key === "Tab") trapFocus(e);
  if (e.key === "Enter" && e.target.id === "chat-in") actChatSend();
  if (e.key === "Enter" && e.target.id === "si-pass") actSignIn();
  if ((e.key === "Enter" || e.key === " ") && e.target.matches("svg [data-act]")) {
    e.preventDefault();
    SA.acts[e.target.dataset.act](e.target.dataset.arg, e.target);
    return;
  }
  if (handleMenuKey(e)) return;
  handlePickerOpenKey(e);
}

function boot() {
  loadState();
  applyPrefs();
  applyTextSize();
  bindScrollers();
  document.addEventListener("click", onDocClick);
  document.addEventListener("input", onDocInput);
  document.addEventListener("change", onDocChange);
  document.addEventListener("keydown", onKeyDown);
  document.addEventListener("scroll", onAnyScroll, true);
  window.addEventListener("hashchange", onHashChange);
  window.addEventListener("resize", onResize);
  if (!location.hash) history.replaceState(null, "", "#welcome");
  SA.trail.push(location.hash);
  renderApp(false);
}

boot();
