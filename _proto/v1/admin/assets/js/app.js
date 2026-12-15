function onHashChange() {
  closeAllLayers();
  renderApp(false);
  const app = document.querySelector(".app");
  if (app) app.classList.remove("nav-open");
}

function onResize() {
  closeMenu();
  if (SA.resizeQueued) return;
  SA.resizeQueued = true;
  requestAnimationFrame(flushResize);
}

function flushResize() {
  SA.resizeQueued = false;
  drawCharts();
}

function onAnyScroll(e) {
  const menu = document.getElementById("menu");
  if (menu && !(e.target.nodeType === 1 && menu.contains(e.target))) closeMenu();
}

function boot() {
  loadState();
  applyPrefs();
  document.addEventListener("click", onDocClick);
  document.addEventListener("input", onDocInput);
  document.addEventListener("change", onDocChange);
  document.addEventListener("keydown", onKeyDown);
  window.addEventListener("hashchange", onHashChange);
  window.addEventListener("resize", closeMenu);
  document.addEventListener("scroll", onAnyScroll, true);
  const ro = new ResizeObserver(onResize);
  ro.observe(document.body);
  if (!location.hash) location.replace("#t-dashboard");
  renderApp(false);
}

boot();
