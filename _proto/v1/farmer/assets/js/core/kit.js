SA.form = {};
SA.binds = {};
SA.sheetSeq = 0;

i18nAdd({
  "k.less": ["Bớt", "Less", "减少"],
  "k.more": ["Thêm", "More", "增加"],
  "k.unread": ["{n} tin mới", "{n} new", "{n} 条新消息"],
  "k.photoN": ["Ảnh {n}", "Photo {n}", "照片 {n}"],
  "k.change": ["Đổi", "Change", "更换"]
});

function fmtDayMonth(iso) {
  const d = parseDay(iso);
  return SA.i18n.lang === "vi" ? `${pad(d.getDate())}/${pad(d.getMonth() + 1)}` : new Intl.DateTimeFormat(currentLocale(), { day: "numeric", month: "short" }).format(d);
}

function fmtWhen(iso) {
  return `${fmtTime(iso)}, ${fmtDate(iso)}`;
}

function foldText(text) {
  return String(text).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").trim();
}

function segGroup(items, active, act) {
  let html = '<div class="segmented" role="group">';
  for (const item of items) html += `<button type="button" class="${item.id === active ? "on" : ""}" aria-pressed="${item.id === active}"${actAttr(act, item.id)}>${item.icon ? icon(item.icon, 18) : ""}<span>${esc(item.label)}</span></button>`;
  return html + "</div>";
}

function dayField(o) {
  return dateEl(o).replace('data-act="openDate"', `data-act="openDate" data-min="${o.min || ""}" data-max="${o.max || ""}"`);
}

function limitCalendar() {
  const menu = document.getElementById("menu");
  const el = SA.cal ? document.getElementById(SA.cal.id) : null;
  if (!menu || !el) return;
  for (const day of menu.querySelectorAll(".cal-day")) {
    const iso = day.dataset.arg;
    day.disabled = (!!el.dataset.min && iso < el.dataset.min) || (!!el.dataset.max && iso > el.dataset.max);
  }
  const clear = menu.querySelector('.cal-foot [data-arg=""]');
  if (clear) clear.remove();
}

function actOpenDayField(arg, el) {
  actOpenDate(arg, el);
  limitCalendar();
}

function actMoveCalendar(delta) {
  actCalMove(delta);
  limitCalendar();
}

function actOpenSelectTouch(arg, el) {
  actOpenSelect(arg, el);
  const menu = document.getElementById("menu");
  if (!menu || !window.matchMedia("(pointer: coarse)").matches) return;
  const on = menu.querySelector(".menu-item.on") || menu.querySelector(".menu-item");
  if (on) on.focus({ preventScroll: true });
}

function regBinds(map) {
  Object.assign(SA.binds, map);
}

function bound(name, cls) {
  return `<div class="${cls || ""}" data-bind="${name}">${SA.binds[name]()}</div>`;
}

function refreshBinds() {
  for (const el of document.querySelectorAll("[data-bind]")) el.innerHTML = SA.binds[el.dataset.bind]();
}

function section(title, body, action) {
  const head = title ? `<div class="sec-head"><h2>${esc(title)}</h2>${action || ""}</div>` : "";
  return `<section class="sec">${head}${body}</section>`;
}

function linkBtn(label, act, arg) {
  return `<button type="button" class="link-btn"${actAttr(act, arg)}>${esc(label)}${icon("chevronRight", 18)}</button>`;
}

function listRow(o) {
  const tag = o.act ? "button" : "div";
  const type = o.act ? ' type="button"' : "";
  const end = o.end ? `<span class="lr-end">${o.end}</span>` : "";
  const chev = o.act && o.chev !== false ? icon("chevronRight", 20, "lr-chev") : "";
  return `<${tag}${type} class="list-row ${o.cls || ""}"${actAttr(o.act, o.arg)}>${o.lead || ""}<span class="lr-main"><span class="lr-title">${o.title}</span>${o.sub ? `<span class="lr-sub">${o.sub}</span>` : ""}</span>${end}${chev}</${tag}>`;
}

function appendRows(title, rows, action) {
  return rows.length ? section(title, listCard(rows), action) : "";
}

function listCard(rows, cls) {
  return `<div class="card list ${cls || ""}">${rows.join("")}</div>`;
}

function thumb(name, cls) {
  return `<span class="thumb ${cls || ""}">${pic(name)}</span>`;
}

function roundIcon(name, tone) {
  return `<span class="round-ic ${tone || ""}">${icon(name, 22)}</span>`;
}

function chipBtn(label, on, act, arg, count) {
  const n = count ? `<span class="chip-n">${fmtNum(count)}</span>` : "";
  return `<button type="button" class="chip${on ? " on" : ""}" aria-pressed="${!!on}"${actAttr(act, arg)}>${esc(label)}${n}</button>`;
}

function chipRow(items, active, act, cls) {
  let html = `<div class="chip-row ${cls || "hscroll"}">`;
  for (const item of items) html += chipBtn(item.label, item.id === active, act, item.id, item.count);
  return html + "</div>";
}

function facts(pairs) {
  let html = '<dl class="facts">';
  for (const p of pairs) html += `<div><dt>${esc(p[0])}</dt><dd>${p[1]}</dd></div>`;
  return html + "</dl>";
}

function inputSize(text) {
  return `width:${Math.max(3, String(text).length) + 1.2}ch`;
}

function stepper(key, o) {
  const value = amountText(SA.form[key]);
  const max = o.max || 99999;
  return `<div class="stepper${o.big ? " big" : ""}"><button type="button" data-act="stepBy" data-arg="${esc(key)}|${-o.step}|${max}" aria-label="${esc(`${o.label || ""}: ${t("k.less")}`)}">${icon("minus", 22)}</button><span class="step-val"><input inputmode="decimal" autocomplete="off" id="st-${esc(key)}" style="${inputSize(value)}" value="${esc(value)}" data-input="stepSet" data-change="stepTidy" data-max="${max}" data-arg="${esc(key)}" aria-label="${esc(o.label || "")}">${o.unit ? `<span>${esc(o.unit)}</span>` : ""}</span><button type="button" data-act="stepBy" data-arg="${esc(key)}|${o.step}|${max}" aria-label="${esc(`${o.label || ""}: ${t("k.more")}`)}">${icon("plus", 22)}</button></div>`;
}

function amountText(value) {
  const text = String(value);
  return SA.i18n.lang === "vi" ? text.replace(".", ",") : text;
}

function parseAmount(text) {
  const v = parseFloat(String(text).replace(",", "."));
  return isFinite(v) ? v : 0;
}

function clampAmount(value, max) {
  return round2(Math.min(Number(max), Math.max(0, value)));
}

function showAmount(el, key) {
  el.value = amountText(SA.form[key]);
  el.style.cssText = inputSize(el.value);
}

function actStepBy(arg) {
  const p = arg.split("|");
  SA.form[p[0]] = clampAmount(parseAmount(SA.form[p[0]]) + Number(p[1]), p[2]);
  showAmount(document.getElementById("st-" + p[0]), p[0]);
  refreshBinds();
}

function inputStepSet(value, el) {
  SA.form[el.dataset.arg] = clampAmount(parseAmount(value), el.dataset.max);
  el.style.cssText = inputSize(value);
  refreshBinds();
}

function changeStepTidy(value, el) {
  showAmount(el, el.dataset.arg);
}

function inputFormSet(value, el) {
  SA.form[el.dataset.arg] = value;
  refreshBinds();
}

function noteField(key, placeholder) {
  return `<textarea class="textarea" id="fm-${key}" rows="3" placeholder="${esc(placeholder)}" data-input="formSet" data-arg="${key}">${esc(SA.form[key] || "")}</textarea>`;
}

function topLayer() {
  const layers = overlayRoot().querySelectorAll(".layer");
  return layers[layers.length - 1] || null;
}

function dismissTop() {
  const layer = topLayer();
  if (!layer) return;
  const key = layer.returnKey;
  layer.remove();
  restoreFocus(key);
}

function openSheet(o) {
  SA.sheetSeq += 1;
  const name = "sheet-" + SA.sheetSeq;
  const wrap = document.createElement("div");
  wrap.dataset.layer = name;
  wrap.className = "layer";
  const foot = o.foot ? `<div class="sheet-foot">${o.foot}</div>` : "";
  const sub = o.sub ? `<p class="small mute">${o.sub}</p>` : "";
  wrap.innerHTML = `<div class="scrim" data-act="closeOverlay" data-arg="${name}"></div><div class="sheet ${o.cls || ""}" role="dialog" aria-modal="true" aria-label="${esc(o.title)}" tabindex="-1"><div class="sheet-head"><div class="grow"><h2>${esc(o.title)}</h2>${sub}</div><button type="button" class="icon-btn" data-act="closeOverlay" data-arg="${name}" aria-label="${esc(t("c.close"))}">${icon("x", 24)}</button></div><div class="sheet-body">${o.body}</div>${foot}</div>`;
  wrap.returnKey = focusKey();
  overlayRoot().appendChild(wrap);
  markScrollers();
  queueMapTiles();
  wrap.querySelector(".sheet").focus({ preventScroll: true });
}

function replaceSheet(o) {
  dismissTop();
  openSheet(o);
}

SA.maxPhotos = 6;

function photoStrip(photos, o) {
  const opt = o || {};
  let html = '<div class="photo-strip">';
  for (let i = 0; i < photos.length; i++) {
    const del = opt.remove ? `<button type="button" class="ph-del" data-act="${opt.remove}" data-arg="${opt.key ? opt.key + "|" : ""}${i}" aria-label="${esc(t("c.delete"))}">${icon("x", 16)}</button>` : "";
    html += `<div class="ph${opt.bad ? " bad" : ""}"><button type="button" class="ph-open" data-act="viewPhoto" data-arg="${photos[i]}" aria-label="${esc(t("k.photoN", { n: i + 1 }))}">${pic(photos[i])}</button>${del}</div>`;
  }
  return html + (opt.add && photos.length < SA.maxPhotos ? opt.add : "") + "</div>";
}

function actViewPhoto(name) {
  openSheet({ title: tx(SA.photoAlt[name]), cls: "photo-view", body: pic(name) });
}

function toggleIn(list, value) {
  const i = list.indexOf(value);
  if (i >= 0) list.splice(i, 1);
  else list.push(value);
}

function isEnabled(el) {
  return isShown(el) && !el.disabled;
}

function trapFocus(e) {
  const top = document.getElementById("menu") || topLayer();
  if (!top) return;
  const items = Array.prototype.filter.call(top.querySelectorAll("button, input, textarea, a[href]"), isEnabled);
  if (!items.length) return;
  const at = items.indexOf(document.activeElement);
  const next = e.shiftKey ? (at <= 0 ? items.length - 1 : at - 1) : at === items.length - 1 ? 0 : at + 1;
  e.preventDefault();
  items[next].focus();
}

regActs({ stepBy: actStepBy, viewPhoto: actViewPhoto, closeOverlay: dismissTop, openDate: actOpenDayField, calMove: actMoveCalendar, openSelect: actOpenSelectTouch });
regChanges({ stepTidy: changeStepTidy });
regInputs({ stepSet: inputStepSet, formSet: inputFormSet });
