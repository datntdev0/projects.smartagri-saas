SA.drag = null;
SA.dragSlack = 6;

function scrollerEdge(el) {
  const room = el.scrollWidth - el.clientWidth;
  if (room <= 1) return "none";
  if (el.scrollLeft <= 1) return "start";
  return el.scrollLeft >= room - 1 ? "end" : "middle";
}

function markScroller(el) {
  el.dataset.edge = scrollerEdge(el);
}

function markScrollers() {
  for (const el of document.querySelectorAll(".hscroll")) markScroller(el);
}

function onScrollerScroll(e) {
  if (e.target.nodeType === 1 && e.target.classList.contains("hscroll")) markScroller(e.target);
}

function onScrollerDown(e) {
  const el = e.pointerType === "mouse" && e.button === 0 ? e.target.closest(".hscroll") : null;
  SA.drag = el ? { el: el, x: e.clientX, left: el.scrollLeft, moved: false } : null;
}

function onScrollerMove(e) {
  const d = SA.drag;
  if (!d) return;
  if (!e.buttons) {
    onScrollerUp();
    return;
  }
  const dx = e.clientX - d.x;
  if (!d.moved && Math.abs(dx) < SA.dragSlack) return;
  d.moved = true;
  d.el.classList.add("dragging");
  d.el.scrollLeft = d.left - dx;
}

function releaseScroller() {
  SA.drag = null;
}

function onScrollerUp() {
  if (!SA.drag) return;
  SA.drag.el.classList.remove("dragging");
  setTimeout(releaseScroller, 0);
}

function onScrollerClick(e) {
  if (!SA.drag || !SA.drag.moved) return;
  e.preventDefault();
  e.stopPropagation();
}

function bindScrollers() {
  document.addEventListener("scroll", onScrollerScroll, true);
  document.addEventListener("pointerdown", onScrollerDown);
  document.addEventListener("pointermove", onScrollerMove);
  document.addEventListener("pointerup", onScrollerUp);
  document.addEventListener("pointercancel", onScrollerUp);
  document.addEventListener("click", onScrollerClick, true);
}
