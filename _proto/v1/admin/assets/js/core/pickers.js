i18nAdd({
  "pk.filter": ["Lọc danh sách…", "Filter…", "筛选…"],
  "pk.noMatch": ["Không có lựa chọn phù hợp", "No matching options", "没有匹配的选项"],
  "pk.today": ["Hôm nay", "Today", "今天"],
  "pk.clear": ["Xoá", "Clear", "清除"],
  "pk.prevMonth": ["Tháng trước", "Previous month", "上个月"],
  "pk.nextMonth": ["Tháng sau", "Next month", "下个月"],
  "pk.datePh": ["dd/mm/yyyy", "dd/mm/yyyy", "yyyy/mm/dd"]
});

SA.pickerSeq = 0;
SA.cal = null;

function pickerId(id) {
  if (id) return id;
  SA.pickerSeq += 1;
  return "pk-" + SA.pickerSeq;
}

function normOption(opt) {
  if (opt && typeof opt === "object") return { value: String(opt.value), label: String(opt.label) };
  return { value: String(opt), label: String(opt) };
}

function findOption(opts, value) {
  for (const opt of opts) if (opt.value === String(value)) return opt;
  return null;
}

function pickerAttrs(o) {
  return (o.change ? ' data-change="' + o.change + '"' : "") + (o.arg !== undefined ? ' data-carg="' + esc(o.arg) + '"' : "") + (o.style ? ' style="' + o.style + '"' : "") + (o.disabled ? " disabled" : "");
}

function selectEl(o) {
  const opts = o.options.map(normOption);
  if (o.placeholder) opts.unshift({ value: "", label: o.placeholder });
  const current = findOption(opts, o.value === undefined ? "" : o.value) || opts[0] || { value: "", label: "" };
  const id = pickerId(o.id);
  return '<button type="button" class="select' + (o.sm ? " input-sm" : "") + '" id="' + esc(id) + '" value="' + esc(current.value) + '" data-act="openSelect" data-keep-menu="1" data-opts="' + esc(JSON.stringify(opts)) + '" aria-haspopup="listbox" aria-expanded="false"' + pickerAttrs(o) + '><span class="sel-text">' + esc(current.label) + "</span></button>";
}

function selectItem(opt, i) {
  const on = opt.value === this.value;
  return '<button type="button" class="menu-item' + (on ? " on" : "") + '" role="option" aria-selected="' + on + '" data-act="pickSelect" data-arg="' + esc(this.id) + "|" + i + '" data-s="' + esc(opt.label.toLowerCase()) + '"><span class="grow ellipsis">' + esc(opt.label) + "</span>" + (on ? icon("check", 14) : "") + "</button>";
}

function menuOpenFor(el) {
  return !!document.getElementById("menu") && SA.menuAnchor === el;
}

function actOpenSelect(arg, el) {
  if (menuOpenFor(el)) {
    closeMenu();
    return;
  }
  const opts = JSON.parse(el.dataset.opts);
  const search = opts.length > 8 ? '<div class="sel-search"><input class="input input-sm" type="search" placeholder="' + esc(t("pk.filter")) + '" data-input="filterSelect" aria-label="' + esc(t("pk.filter")) + '"></div>' : "";
  const html = search + '<div class="sel-list" role="listbox">' + opts.map(selectItem, el).join("") + '</div><div class="sel-empty small mute" hidden>' + esc(t("pk.noMatch")) + "</div>";
  const w = el.offsetWidth;
  openMenu(el, html, "left", { minWidth: Math.max(w, 180) + "px", maxWidth: "min(" + Math.max(w, 360) + "px, calc(100vw - 16px))", maxHeight: "min(340px, calc(100vh - 16px))", display: "flex", flexDirection: "column", overflowY: "hidden" });
  el.setAttribute("aria-expanded", "true");
  const menu = document.getElementById("menu");
  const target = menu.querySelector(".sel-search input") || menu.querySelector(".menu-item.on") || menu.querySelector(".menu-item");
  if (target) target.focus({ preventScroll: true });
  const on = menu.querySelector(".menu-item.on");
  if (on) on.scrollIntoView({ block: "nearest" });
}

function inputFilterSelect(value) {
  const menu = document.getElementById("menu");
  if (!menu) return;
  const q = value.toLowerCase().trim();
  let shown = 0;
  for (const item of menu.querySelectorAll(".sel-list .menu-item")) {
    item.hidden = !!q && item.dataset.s.indexOf(q) < 0;
    if (!item.hidden) shown++;
  }
  menu.querySelector(".sel-empty").hidden = shown > 0;
}

function splitPickArg(arg) {
  const cut = arg.lastIndexOf("|");
  return [arg.slice(0, cut), Number(arg.slice(cut + 1))];
}

function firePickerChange(el, value) {
  const fn = el.dataset.change ? SA.changes[el.dataset.change] : null;
  if (fn) fn(value, el);
}

function actPickSelect(arg) {
  const parts = splitPickArg(arg);
  const el = document.getElementById(parts[0]);
  if (!el) return;
  const opt = JSON.parse(el.dataset.opts)[parts[1]];
  el.value = opt.value;
  el.querySelector(".sel-text").textContent = opt.label;
  el.classList.remove("invalid");
  el.focus({ preventScroll: true });
  firePickerChange(el, opt.value);
}

function dateText(iso) {
  return iso ? esc(fmtDate(iso)) : '<span class="mute">' + esc(t("pk.datePh")) + "</span>";
}

function dateEl(o) {
  const id = pickerId(o.id);
  const iso = o.value || "";
  return '<button type="button" class="input date-input' + (o.sm ? " input-sm" : "") + (o.invalid ? " invalid" : "") + '" id="' + esc(id) + '" value="' + esc(iso) + '" data-act="openDate" data-keep-menu="1" aria-haspopup="dialog" aria-expanded="false"' + pickerAttrs(o) + '><span class="date-text">' + dateText(iso) + "</span>" + icon("calendar", 15) + "</button>";
}

function monthTitle(year, month) {
  return new Intl.DateTimeFormat(currentLocale(), { month: "long", year: "numeric" }).format(new Date(year, month, 1));
}

function weekdayLabel(i) {
  return new Intl.DateTimeFormat(currentLocale(), { weekday: "narrow" }).format(new Date(2024, 0, 1 + i));
}

function calDay(d, month, selected) {
  const iso = isoDay(d);
  const cls = ["cal-day"];
  if (d.getMonth() !== month) cls.push("out");
  if (iso === SA.today) cls.push("today");
  if (iso === selected) cls.push("on");
  return '<button type="button" class="' + cls.join(" ") + '" data-act="calPick" data-arg="' + iso + '" aria-label="' + esc(fmtDate(iso)) + '"' + (iso === selected ? ' aria-current="date"' : "") + ">" + d.getDate() + "</button>";
}

function calHtml() {
  const c = SA.cal;
  const first = new Date(c.year, c.month, 1);
  const offset = (first.getDay() + 6) % 7;
  let days = "";
  for (let i = 0; i < 7; i++) days += '<span class="cal-wd">' + esc(weekdayLabel(i)) + "</span>";
  for (let i = 0; i < 42; i++) days += calDay(new Date(c.year, c.month, 1 - offset + i), c.month, c.value);
  const head = '<div class="cal-head"><button type="button" class="btn btn-icon btn-sm" data-act="calMove" data-arg="-1" data-keep-menu="1" aria-label="' + esc(t("pk.prevMonth")) + '">' + icon("chevronLeft", 15) + '</button><span class="cal-title">' + esc(monthTitle(c.year, c.month)) + '</span><button type="button" class="btn btn-icon btn-sm" data-act="calMove" data-arg="1" data-keep-menu="1" aria-label="' + esc(t("pk.nextMonth")) + '">' + icon("chevronRight", 15) + "</button></div>";
  const foot = '<div class="cal-foot"><button type="button" class="btn btn-ghost btn-sm" data-act="calPick" data-arg="">' + esc(t("pk.clear")) + '</button><button type="button" class="btn btn-ghost btn-sm" data-act="calPick" data-arg="' + SA.today + '">' + esc(t("pk.today")) + "</button></div>";
  return '<div class="cal" role="dialog">' + head + '<div class="cal-grid">' + days + "</div>" + foot + "</div>";
}

function actOpenDate(arg, el) {
  if (menuOpenFor(el)) {
    closeMenu();
    return;
  }
  const base = parseDay(el.value || SA.today);
  SA.cal = { id: el.id, value: el.value, year: base.getFullYear(), month: base.getMonth() };
  openMenu(el, calHtml(), "left", { minWidth: "0", width: "296px" });
  el.setAttribute("aria-expanded", "true");
  const menu = document.getElementById("menu");
  const target = menu.querySelector(".cal-day.on") || menu.querySelector(".cal-day.today") || menu.querySelector(".cal-day");
  if (target) target.focus({ preventScroll: true });
}

function actCalMove(delta) {
  const c = SA.cal;
  const d = new Date(c.year, c.month + Number(delta), 1);
  c.year = d.getFullYear();
  c.month = d.getMonth();
  const menu = document.getElementById("menu");
  if (menu) menu.innerHTML = calHtml();
}

function actCalPick(iso) {
  const el = SA.cal ? document.getElementById(SA.cal.id) : null;
  if (!el) return;
  el.value = iso;
  el.querySelector(".date-text").innerHTML = dateText(iso);
  el.classList.remove("invalid");
  el.focus({ preventScroll: true });
  firePickerChange(el, iso);
}

function menuFocusables(menu) {
  return Array.prototype.filter.call(menu.querySelectorAll(".menu-item, .cal-day, .cal-head .btn, .cal-foot .btn, .sel-search input"), isShown);
}

function isShown(el) {
  return !el.hidden && el.offsetParent !== null;
}

function moveMenuFocus(menu, key) {
  const items = menuFocusables(menu);
  if (!items.length) return;
  const i = items.indexOf(document.activeElement);
  const calStep = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[key];
  const onDay = document.activeElement && document.activeElement.classList.contains("cal-day");
  const step = onDay ? calStep : key === "ArrowUp" ? -1 : key === "ArrowDown" ? 1 : 0;
  if (!step) return;
  const next = i < 0 ? items[0] : items[Math.max(0, Math.min(items.length - 1, i + step))];
  next.focus({ preventScroll: false });
}

function handleMenuKey(e) {
  const menu = document.getElementById("menu");
  if (!menu) return false;
  if (["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].indexOf(e.key) < 0) return false;
  const inSearch = document.activeElement && document.activeElement.matches(".sel-search input");
  if (inSearch && (e.key === "ArrowLeft" || e.key === "ArrowRight")) return false;
  e.preventDefault();
  moveMenuFocus(menu, e.key);
  return true;
}

function handlePickerOpenKey(e) {
  const el = document.activeElement;
  if (!el || (e.key !== "ArrowDown" && e.key !== "F4") || document.getElementById("menu")) return false;
  const act = el.dataset ? el.dataset.act : "";
  if (act !== "openSelect" && act !== "openDate") return false;
  e.preventDefault();
  SA.acts[act](null, el);
  return true;
}

regActs({ openSelect: actOpenSelect, pickSelect: actPickSelect, openDate: actOpenDate, calMove: actCalMove, calPick: actCalPick });
regInputs({ filterSelect: inputFilterSelect });
