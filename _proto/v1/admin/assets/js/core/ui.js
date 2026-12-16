SA.acts = {};
SA.inputs = {};
SA.changes = {};
SA.view = {};
SA.tableState = {};

const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escChar(c) {
  return ESC_MAP[c];
}

function demoMode() {
  return new URLSearchParams(location.search).has("demo");
}

function esc(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, escChar);
}

function regActs(map) {
  Object.assign(SA.acts, map);
}

function regInputs(map) {
  Object.assign(SA.inputs, map);
}

function regChanges(map) {
  Object.assign(SA.changes, map);
}

function viewGet(key, fallback) {
  return SA.view[key] === undefined ? fallback : SA.view[key];
}

function viewSet(key, value) {
  SA.view[key] = value;
}

function actAttr(act, arg) {
  if (!act) return "";
  return ' data-act="' + esc(act) + '"' + (arg !== undefined && arg !== null ? ' data-arg="' + esc(arg) + '"' : "");
}

function btn(label, opts) {
  const o = opts || {};
  const cls = ["btn", "btn-" + (o.variant || "secondary")];
  if (o.size === "sm") cls.push("btn-sm");
  if (o.block) cls.push("btn-block");
  if (o.cls) cls.push(o.cls);
  const ic = o.icon ? icon(o.icon, o.size === "sm" ? 14 : 16) : "";
  const end = o.iconEnd ? icon(o.iconEnd, 14) : "";
  const idAttr = o.id ? ' id="' + o.id + '"' : "";
  const title = o.title ? ' title="' + esc(o.title) + '"' : "";
  const dis = o.disabled ? " disabled" : "";
  const type = o.type ? ' type="' + o.type + '"' : ' type="button"';
  return "<button" + type + idAttr + ' class="' + cls.join(" ") + '"' + actAttr(o.act, o.arg) + title + dis + ">" + ic + (label ? "<span>" + label + "</span>" : "") + end + "</button>";
}

function iconBtn(name, act, arg, title, opts) {
  const o = opts || {};
  const cls = "btn btn-icon" + (o.size === "sm" ? " btn-sm" : "") + (o.dot ? " rel" : "");
  const dot = o.dot ? '<span class="dot-badge"></span>' : "";
  return '<button type="button" class="' + cls + '"' + actAttr(act, arg) + ' title="' + esc(title || "") + '" aria-label="' + esc(title || "") + '">' + icon(name, o.size === "sm" ? 15 : 18) + dot + "</button>";
}

function badge(text, tone, opts) {
  const o = opts || {};
  return '<span class="badge ' + (tone || "") + (o.plain ? " plain" : "") + '">' + (o.icon ? icon(o.icon, 12) : "") + esc(text) + "</span>";
}

SA.statusTone = {
  active: "success", inactive: "", suspended: "danger", trial: "info", onboarding: "warning",
  draft: "info", pending: "warning", waiting: "warning", approved: "success", rejected: "danger", flagged: "danger",
  posted: "success", unposted: "warning", synced: "success", syncing: "info", failed: "danger",
  met: "success", unmet: "danger", expiring: "warning", expired: "danger", valid: "success",
  paid: "success", partial: "warning", unpaid: "", overdue: "danger", open: "info", closed: "success", closing: "warning",
  completed: "success", inProgress: "info", planned: "", cancelled: "", accepted: "success", invited: "info", notInvited: "",
  issued: "success", sent: "info", received: "success", partReceived: "warning", shipped: "success", ready: "info",
  sold: "success", inStock: "info", healthy: "success", degraded: "warning", down: "danger",
  connected: "success", notConnected: "", explained: "success", unexplained: "warning", matched: "success",
  signing: "warning", low: "warning", enabled: "success", disabled: "", delivered: "success", new: "info"
};

function stBadge(status, label) {
  return badge(label || t("st." + status), SA.statusTone[status] || "");
}

function codeChip(code, opts) {
  const o = opts || {};
  const copy = o.copy === false ? "" : '<button type="button" data-act="copy" data-arg="' + esc(code) + '" title="' + esc(t("c.copy")) + '">' + icon("copy", 12) + "</button>";
  return '<span class="code-chip' + (o.lg ? " lg" : "") + (o.wrap ? " wrap" : "") + '">' + esc(code) + copy + "</span>";
}

function initials(name) {
  const parts = String(name || "?").trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function hashNum(text) {
  let h = 0;
  const s = String(text);
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function avatar(name, size) {
  const tone = "c" + ((hashNum(name) % 4) + 1);
  return '<span class="avatar ' + (size || "") + " " + tone + '" aria-hidden="true">' + esc(initials(name)) + "</span>";
}

function person(name, sub, size) {
  return '<div class="person">' + avatar(name, size || "sm") + '<div><div class="p-name">' + esc(name) + "</div>" + (sub ? '<div class="p-sub">' + sub + "</div>" : "") + "</div></div>";
}

function crumbsHtml(items) {
  return items.map(crumbItem).join(icon("chevronRight", 12));
}

function crumbItem(item, i, all) {
  if (i === all.length - 1 || !item.href) return '<span class="cur">' + esc(item.label) + "</span>";
  return '<a href="#' + item.href + '">' + esc(item.label) + "</a>";
}

function pageHead(o) {
  const back = o.back ? '<a class="btn btn-ghost btn-sm" href="#' + o.back.href + '" style="margin:-4px 0 8px -10px">' + icon("arrowLeft", 14) + "<span>" + esc(o.back.label) + "</span></a>" : "";
  const title = "<h1>" + o.title + "</h1>";
  const desc = o.desc ? '<p class="desc">' + o.desc + "</p>" : "";
  const meta = o.meta ? '<div class="meta">' + o.meta + "</div>" : "";
  const actions = o.actions ? '<div class="actions">' + o.actions + "</div>" : "";
  return '<div class="page-head"><div class="titles">' + back + title + desc + meta + "</div>" + actions + "</div>";
}

function deltaHtml(delta, goodWhenUp, vs) {
  if (delta === undefined || delta === null) return "";
  const dir = delta > 0 ? "up" : delta < 0 ? "down" : "flat";
  const good = goodWhenUp === false ? (dir === "up" ? "down" : dir === "down" ? "up" : "flat") : dir;
  const ic = dir === "up" ? icon("arrowUp", 12) : dir === "down" ? icon("arrowDown", 12) : "";
  const sign = delta > 0 ? "+" : "";
  return '<span class="delta ' + good + '">' + ic + sign + fmtNum(delta, Math.abs(delta) < 10 && delta % 1 ? 1 : 0) + "%" + (vs ? '<span class="vs">' + esc(vs) + "</span>" : "") + "</span>";
}

function sparkline(values) {
  const max = Math.max.apply(null, values);
  const min = Math.min.apply(null, values);
  const span = max - min || 1;
  const step = 100 / (values.length - 1);
  let d = "";
  for (let i = 0; i < values.length; i++) {
    const x = (i * step).toFixed(1);
    const y = (28 - ((values[i] - min) / span) * 24).toFixed(1);
    d += (i ? "L" : "M") + x + " " + y;
  }
  return '<svg class="spark" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path class="area" d="' + d + 'L100 30L0 30Z"/><path d="' + d + '"/></svg>';
}

function kpi(o) {
  const unit = o.unit ? '<span class="unit">' + esc(o.unit) + "</span>" : "";
  const foot = deltaHtml(o.delta, o.goodUp, o.vs) || (o.hint ? '<span class="small mute">' + o.hint + "</span>" : "");
  const spark = o.spark ? sparkline(o.spark) : "";
  const tag = o.act ? "button" : "div";
  const extra = o.act ? actAttr(o.act, o.arg) + ' style="text-align:left"' : "";
  return "<" + tag + ' class="card kpi' + (o.act ? " interactive" : "") + '"' + extra + '><div class="kpi-label">' + (o.icon ? icon(o.icon, 14) : "") + esc(o.label) + '</div><div class="kpi-value">' + o.value + unit + '</div><div class="kpi-foot">' + foot + spark + "</div></" + tag + ">";
}

function kpiRow(items, cols) {
  return '<div class="grid g-' + (cols || items.length) + ' mb-lg">' + items.map(kpi).join("") + "</div>";
}

function card(o) {
  const head = o.title || o.actions ? '<div class="card-head"><h2>' + (o.title || "") + "</h2>" + (o.actions || "") + (o.sub ? '<div class="sub">' + o.sub + "</div>" : "") + "</div>" : "";
  const body = o.body !== undefined ? '<div class="card-body ' + (o.bodyCls || "") + '">' + o.body + "</div>" : "";
  const raw = o.raw || "";
  const foot = o.foot ? '<div class="card-foot">' + o.foot + "</div>" : "";
  return '<section class="card ' + (o.cls || "") + '"' + (o.id ? ' id="' + o.id + '"' : "") + ">" + head + body + raw + foot + "</section>";
}

function cellValue(col, row) {
  if (col.render) return col.render(row);
  const v = row[col.key];
  return v == null ? "" : esc(v);
}

function searchText(cols, row) {
  const parts = [];
  for (const col of cols) {
    if (col.search === false) continue;
    const v = col.searchValue ? col.searchValue(row) : row[col.key];
    if (v != null) parts.push(String(v));
  }
  return parts.join(" ").toLowerCase().replace(/<[^>]*>/g, " ");
}

function tableRow(o, row) {
  const cls = [];
  if (o.rowAct) cls.push("clickable");
  if (o.rowCls) cls.push(o.rowCls(row));
  if (o.selectedKey && row[o.key || "id"] === o.selectedKey) cls.push("selected");
  const act = o.rowAct ? actAttr(o.rowAct, o.rowArg ? o.rowArg(row) : row[o.key || "id"]) : "";
  const filter = o.filterKey ? ' data-f="' + esc(typeof o.filterKey === "function" ? o.filterKey(row) : row[o.filterKey]) + '"' : "";
  const check = o.selectable ? '<td class="w-check"><label class="check" data-act="rowCheck" data-arg="' + esc(o.id) + '"><input type="checkbox" aria-label="select"></label></td>' : "";
  let tds = "";
  for (const col of o.cols) tds += '<td class="' + (col.cls || "") + '">' + cellValue(col, row) + "</td>";
  return '<tr class="' + cls.join(" ") + '"' + act + filter + ' data-key="' + esc(row[o.key || "id"]) + '" data-s="' + esc(searchText(o.cols, row)) + '">' + check + tds + "</tr>";
}

function table(o) {
  const head = (o.selectable ? '<th class="w-check"><label class="check" data-act="rowCheckAll" data-arg="' + esc(o.id) + '"><input type="checkbox" aria-label="select all"></label></th>' : "") + o.cols.map(tableHead).join("");
  let body = "";
  for (const row of o.rows) body += tableRow(o, row);
  if (!o.rows.length) body = '<tr><td colspan="' + (o.cols.length + (o.selectable ? 1 : 0)) + '" class="table-empty">' + (o.empty || t("c.noData")) + "</td></tr>";
  const foot = o.foot ? "<tfoot>" + o.foot + "</tfoot>" : "";
  const count = o.footer === false ? "" : '<div class="table-foot"><span data-count="' + esc(o.id || "") + '">' + t("c.rows", { n: fmtNum(o.rows.length) }) + "</span>" + (o.footerEnd || "") + "</div>";
  return '<div class="table-wrap"><table class="table ' + (o.dense ? "dense " : "") + (o.cls || "") + '" id="' + esc(o.id || "") + '"><thead><tr>' + head + "</tr></thead><tbody>" + body + "</tbody>" + foot + "</table></div>" + count;
}

SA.colNumRe = /^[\-−+]?\d{1,3}([.,\s]\d{3})*([.,]\d+)?\s?(₫|đ|kg|ha|%|L|mL|g|tấn|t|cây|hộ|lít)?(\s?\/\s?\S+)?$/;
SA.colDateRe = /^(\d{1,2}[\/.]\d{1,2}([\/.]\d{2,4})?|\d{4}-\d{2}-\d{2}|\d{1,2}:\d{2})(\s|$|→)/;
SA.colShortMax = 18;

function fitTables(root) {
  const scope = root || document;
  for (const tbl of scope.querySelectorAll("table.table")) fitTable(tbl);
}

function fitTable(tbl) {
  const head = tbl.tHead && tbl.tHead.rows.length ? tbl.tHead.rows[tbl.tHead.rows.length - 1] : null;
  if (!head || !tbl.tBodies.length) return;
  const rows = [];
  for (const r of tbl.tBodies[0].rows) if (r.cells.length === head.cells.length) rows.push(r);
  if (!rows.length) return;
  let mainIdx = -1;
  const kinds = [];
  for (let i = 0; i < head.cells.length; i++) {
    const th = head.cells[i];
    const preset = /\bcol-(fit|main|text)\b/.exec(th.className);
    const kind = preset ? preset[1] : th.style.width || th.classList.contains("w-check") ? "fixed" : columnKind(rows.slice(0, 30), i);
    kinds.push(kind);
    if (kind === "main" && mainIdx < 0) mainIdx = i;
  }
  if (mainIdx < 0) mainIdx = kinds.indexOf("text");
  if (mainIdx < 0) mainIdx = widestFitColumn(rows, kinds);
  for (let i = 0; i < kinds.length; i++) {
    let kind = kinds[i] === "main" && i !== mainIdx ? "text" : kinds[i];
    if (i === mainIdx) kind = "main";
    if (kind === "fixed") continue;
    applyColumnKind(head.cells[i], rows, i, kind);
  }
  tbl.classList.toggle("sticky-first", mainIdx === 0);
  markActionColumn(head, rows);
}

function markActionColumn(head, rows) {
  const last = head.cells.length - 1;
  if (last < 1 || head.cells[last].textContent.trim()) return;
  for (const r of rows) if (r.cells[last].textContent.trim() && !r.cells[last].querySelector("button, a")) return;
  head.cells[last].classList.add("col-act");
  for (const r of rows) r.cells[last].classList.add("col-act");
}

function widestFitColumn(rows, kinds) {
  let best = -1, bestLen = 0;
  for (let i = 0; i < kinds.length; i++) {
    if (kinds[i] !== "fit") continue;
    let len = 0;
    for (const r of rows) len += r.cells[i].textContent.trim().length;
    if (len > bestLen) { bestLen = len; best = i; }
  }
  return best;
}

function applyColumnKind(th, rows, i, kind) {
  const numeric = kind === "num";
  const cls = numeric ? "col-fit" : kind === "main" && maxTextLength(rows, i) <= 24 ? "col-main-s" : "col-" + kind;
  th.classList.add(cls);
  if (numeric) th.classList.add("r");
  for (const r of rows) {
    r.cells[i].classList.add(cls);
    if (numeric) r.cells[i].classList.add("r");
  }
}

function maxTextLength(rows, i) {
  let max = 0;
  for (const r of rows) max = Math.max(max, r.cells[i].textContent.trim().length);
  return max;
}

function columnKind(rows, i) {
  let total = 0, fit = 0, num = 0, main = 0, field = 0;
  for (const r of rows) {
    const k = cellKind(r.cells[i]);
    if (k === "empty") continue;
    total++;
    if (k === "num") { num++; fit++; }
    else if (k === "fit") fit++;
    else if (k === "main") main++;
    else if (k === "input") field++;
  }
  if (!total) return "fit";
  if (field / total >= 0.5) return "input";
  if (main / total >= 0.5) return "main";
  if (num / total >= 0.8) return "num";
  if (fit / total >= 0.8) return "fit";
  return "text";
}

function cellKind(td) {
  if (td.querySelector("input:not([type=checkbox]):not([type=radio]), select")) return "input";
  const tx = td.textContent.replace(/\s+/g, " ").trim();
  if (!tx) return td.querySelector("button, a, input, .switch, svg") ? "fit" : "empty";
  if (td.querySelector(".person, .cell-main, .avatar")) return "main";
  if (/^\d{1,4}$/.test(tx) || SA.colDateRe.test(tx)) return "fit";
  if (td.classList.contains("r") || SA.colNumRe.test(tx)) return "num";
  if (tx.length <= SA.colShortMax) return "fit";
  if (td.querySelector(".badge, .tag, .code-chip") && td.children.length === 1 && tx.length <= 32) return "fit";
  if (tx.indexOf(" ") < 0 && tx.length <= 28) return "fit";
  return "text";
}

function tableHead(col) {
  return '<th class="' + (col.cls || "") + '"' + (col.width ? ' style="width:' + col.width + '"' : "") + ">" + esc(col.label) + "</th>";
}

function chipItem(tableId, active, chip) {
  const on = chip.value === active ? " on" : "";
  const n = chip.count !== undefined ? '<span class="n">' + fmtNum(chip.count) + "</span>" : "";
  return '<button type="button" class="chip' + on + '" data-act="filterChip" data-arg="' + esc(tableId) + "|" + esc(chip.value) + '">' + esc(chip.label) + n + "</button>";
}

function toolbar(o) {
  const st = SA.tableState[o.tableId] || {};
  const search = o.search === false ? "" : '<div class="input-group search">' + icon("search", 15) + '<input class="input" type="search" placeholder="' + esc(o.placeholder || t("c.searchPh")) + '" data-input="tableSearch" data-arg="' + esc(o.tableId) + '" value="' + esc(st.q || "") + '" aria-label="' + esc(t("c.search")) + '"></div>';
  let chips = "";
  if (o.chips) {
    const active = st.f || "all";
    chips = '<div class="chips">';
    for (const chip of o.chips) chips += chipItem(o.tableId, active, chip);
    chips += "</div>";
  }
  return '<div class="toolbar">' + search + chips + (o.extra || "") + '<div class="end">' + (o.end || "") + "</div></div>";
}

function applyTableFilter(tableId) {
  const tableEl = document.getElementById(tableId);
  if (!tableEl) return;
  const st = SA.tableState[tableId] || {};
  const q = (st.q || "").toLowerCase().trim();
  const f = st.f || "all";
  let shown = 0;
  const rows = tableEl.tBodies ? tableEl.tBodies[0].rows : tableEl.querySelectorAll("[data-s]");
  for (const tr of rows) {
    if (!tr.dataset.s && tr.dataset.s !== "") continue;
    const okQ = !q || tr.dataset.s.indexOf(q) >= 0;
    const okF = f === "all" || (tr.dataset.f || "").split(" ").indexOf(f) >= 0;
    tr.hidden = !(okQ && okF);
    if (!tr.hidden) shown++;
  }
  const countEl = document.querySelector('[data-count="' + tableId + '"]');
  if (countEl) countEl.textContent = t("c.rows", { n: fmtNum(shown) });
}

function tabItem(act, active, item) {
  const count = item.count !== undefined && item.count !== null ? '<span class="count' + (item.hot ? " hot" : "") + '">' + fmtNum(item.count) + "</span>" : "";
  return '<button type="button" class="tab' + (item.id === active ? " on" : "") + '"' + actAttr(act, item.id) + ' role="tab" aria-selected="' + (item.id === active) + '">' + (item.icon ? icon(item.icon, 15) : "") + esc(item.label) + count + "</button>";
}

function tabs(items, active, act, cls) {
  let html = '<div class="tabs ' + (cls || "") + '" role="tablist">';
  for (const item of items) html += tabItem(act, active, item);
  return html + "</div>";
}

function progress(pct, tone, lg) {
  const p = Math.max(0, Math.min(100, pct));
  return '<div class="progress ' + (tone || "") + (lg ? " lg" : "") + '" role="progressbar" aria-valuenow="' + Math.round(p) + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + p + '%"></span></div>';
}

function meter(label, valueText, pct, tone) {
  return '<div class="meter"><div class="m-top"><span>' + label + '</span><span class="v">' + valueText + "</span></div>" + progress(pct, tone) + "</div>";
}

function kv(pairs, cls) {
  let html = '<dl class="kv ' + (cls || "") + '">';
  for (const p of pairs) html += "<dt>" + esc(p[0]) + "</dt><dd>" + (p[1] === "" || p[1] == null ? "—" : p[1]) + "</dd>";
  return html + "</dl>";
}

function timelineItem(item) {
  return '<div class="tl-item"><span class="tl-dot ' + (item.tone || "") + '"></span><div><div class="tl-title">' + item.title + '</div><div class="tl-meta">' + (item.meta || "") + "</div></div></div>";
}

function timeline(items) {
  return '<div class="timeline">' + items.map(timelineItem).join("") + "</div>";
}

function emptyState(ic, title, text, action) {
  return '<div class="empty"><div class="e-icon">' + icon(ic, 24) + "</div><h3>" + esc(title) + "</h3>" + (text ? "<p>" + text + "</p>" : "") + (action || "") + "</div>";
}

function alertBox(tone, title, text, action) {
  const ic = { warning: "alert", danger: "alert", success: "checkCircle" }[tone] || "info";
  return '<div class="alert ' + (tone || "") + '">' + icon(ic, 18) + '<div class="alert-body"><div class="alert-title">' + title + "</div>" + (text ? '<div class="alert-text">' + text + "</div>" : "") + "</div>" + (action || "") + "</div>";
}

function field(label, control, o) {
  const opt = o || {};
  const req = opt.req ? '<span class="req">*</span>' : "";
  const hint = opt.hint ? '<span class="hint">' + opt.hint + "</span>" : "";
  const err = opt.error ? '<span class="error">' + icon("alert", 12) + opt.error + "</span>" : "";
  const target = opt.for ? { control: control, id: opt.for } : labelTarget(control);
  return '<div class="field ' + (opt.cls || "") + '"><label' + (target.id ? ' for="' + target.id + '"' : "") + ">" + esc(label) + req + "</label>" + target.control + hint + err + "</div>";
}

function labelTarget(control) {
  const m = control.match(/<(?:input|select|textarea|button)\b[^>]*?\sid="([^"]*)"/);
  if (!m) return { control: control, id: "" };
  if (m[1]) return { control: control, id: m[1] };
  SA.fieldSeq = (SA.fieldSeq || 0) + 1;
  const id = "fld-" + SA.fieldSeq;
  return { control: control.replace(m[0], m[0].slice(0, -4) + 'id="' + id + '"'), id: id };
}

function inputEl(o) {
  const opt = o || {};
  if (opt.type === "date") return dateEl(opt);
  const cls = "input" + (opt.mono ? " mono" : "") + (opt.invalid ? " invalid" : "") + (opt.sm ? " input-sm" : "");
  const extra = (opt.input ? ' data-input="' + opt.input + '"' : "") + (opt.arg !== undefined ? ' data-arg="' + esc(opt.arg) + '"' : "") + (opt.readonly ? " readonly" : "") + (opt.disabled ? " disabled" : "") + (opt.step ? ' step="' + opt.step + '"' : "") + (opt.min !== undefined ? ' min="' + opt.min + '"' : "") + (opt.style ? ' style="' + opt.style + '"' : "");
  const el = '<input class="' + cls + '" id="' + esc(opt.id || "") + '" type="' + (opt.type || "text") + '" value="' + esc(opt.value == null ? "" : opt.value) + '" placeholder="' + esc(opt.placeholder || "") + '"' + extra + ">";
  if (opt.suffix) return '<div class="input-group has-suffix" style="--sfx:' + (String(opt.suffix).length + 1) + 'ch">' + el + '<span class="suffix">' + esc(opt.suffix) + "</span></div>";
  return el;
}

function textareaEl(o) {
  return '<textarea class="textarea" id="' + esc(o.id || "") + '" placeholder="' + esc(o.placeholder || "") + '" rows="' + (o.rows || 3) + '">' + esc(o.value || "") + "</textarea>";
}

function checkEl(label, checked, o) {
  const opt = o || {};
  const extra = (opt.act ? actAttr(opt.act, opt.arg) : "") + (opt.id ? ' id="' + opt.id + '"' : "") + (opt.disabled ? " disabled" : "") + (opt.name ? ' name="' + opt.name + '"' : "");
  return '<label class="check"><input type="' + (opt.radio ? "radio" : "checkbox") + '"' + (checked ? " checked" : "") + extra + ">" + (label ? "<span>" + label + "</span>" : "") + "</label>";
}

function switchEl(label, checked, o) {
  const opt = o || {};
  return '<label class="switch"><input type="checkbox"' + (checked ? " checked" : "") + actAttr(opt.act, opt.arg) + (opt.id ? ' id="' + opt.id + '"' : "") + ">" + (label ? "<span>" + label + "</span>" : "") + "</label>";
}

function segItem(act, active, item) {
  return '<button type="button" class="' + (item.id === active ? "on" : "") + '"' + actAttr(act, item.id) + ">" + (item.icon ? icon(item.icon, 14) : "") + esc(item.label) + "</button>";
}

function segmented(items, active, act) {
  let html = '<div class="segmented" role="group">';
  for (const item of items) html += segItem(act, active, item);
  return html + "</div>";
}

function stackbar(parts) {
  const total = parts.reduce(sumValue, 0) || 1;
  let html = '<div class="stackbar">';
  for (const p of parts) if (p.value > 0) html += '<span style="width:' + (p.value / total) * 100 + "%;background:" + p.color + '" title="' + esc(p.label + ": " + fmtNum(p.value)) + '"></span>';
  return html + "</div>";
}

function sumValue(acc, p) {
  return acc + (p.value || 0);
}

function legendItem(item) {
  return "<span><i class=\"" + (item.kind || "") + "\" style=\"background:" + (item.color || "transparent") + '"></i>' + esc(item.label) + (item.value !== undefined ? ' <b class="num">' + item.value + "</b>" : "") + "</span>";
}

function legend(items) {
  return '<div class="legend">' + items.map(legendItem).join("") + "</div>";
}

function hstepItem(current, label, i) {
  const state = i < current ? "done" : i === current ? "on" : "";
  return (i ? '<span class="hstep-sep"></span>' : "") + '<span class="hstep ' + state + '"><span class="step-n">' + (i < current ? icon("check", 12) : i + 1) + "</span>" + esc(label) + "</span>";
}

function hsteps(labels, current) {
  let html = '<div class="hsteps">';
  for (let i = 0; i < labels.length; i++) html += hstepItem(current, labels[i], i);
  return html + "</div>";
}

const PHOTO_SCENES = [
  ["#2f6b3a", "#8fbf6a", "#d9e8b8"],
  ["#3c5a2a", "#a3b86c", "#f0e6c0"],
  ["#1f4f45", "#6fa58a", "#cfe3d2"],
  ["#5a4a2a", "#b59a5a", "#efe2c2"],
  ["#2b4f6b", "#7fa8c4", "#dfeaf2"]
];

function photo(seed, caption, kind) {
  const n = hashNum(seed);
  const pal = PHOTO_SCENES[n % PHOTO_SCENES.length];
  const k = kind || ["tree", "fruit", "trap", "field"][n % 4];
  let art = "";
  if (k === "fruit") {
    art = '<ellipse cx="160" cy="150" rx="70" ry="60" fill="' + pal[1] + '"/>' + spikes(160, 150, 70, 60, pal[0]) + '<path d="M160 90 q8 -24 22 -30" stroke="' + pal[0] + '" stroke-width="6" fill="none"/>';
  } else if (k === "trap") {
    art = '<rect x="120" y="70" width="80" height="120" rx="6" fill="#f5d33b"/><rect x="156" y="40" width="8" height="40" fill="' + pal[0] + '"/>' + dots(n, 130, 85, 60, 90) ;
  } else if (k === "lure") {
    art = '<path d="M160 20 V70" stroke="' + pal[0] + '" stroke-width="4"/><path d="M110 92 L160 66 L210 92Z" fill="#e9a21a"/><rect x="122" y="92" width="76" height="26" fill="#f5b93b"/><path d="M122 118 H198 L208 190 Q160 222 112 190Z" fill="#d9d63b" opacity=".85"/>' + dots(n, 125, 140, 66, 50);
  } else if (k === "store") {
    art = '<rect x="30" y="40" width="260" height="170" fill="#9a5136"/><rect x="50" y="90" width="150" height="6" fill="#5c3a26"/><rect x="50" y="140" width="150" height="6" fill="#5c3a26"/>' + bottles(60, 64) + bottles(60, 114) + '<rect x="214" y="160" width="62" height="18" rx="4" fill="#e8e4da"/><rect x="214" y="180" width="62" height="18" rx="4" fill="#d8d3c6"/><path d="M232 78 L250 48 L268 78Z" fill="#f5d33b" stroke="#222" stroke-width="3"/>';
  } else if (k === "field") {
    art = '<path d="M0 170 Q80 140 160 160 T320 150 V240 H0Z" fill="' + pal[1] + '"/><path d="M0 200 Q100 180 200 196 T320 190 V240 H0Z" fill="' + pal[0] + '"/>' + treeRow(n, pal[0]);
  } else {
    art = '<rect x="150" y="130" width="20" height="90" fill="#6b4a2b"/><circle cx="160" cy="105" r="62" fill="' + pal[0] + '"/><circle cx="120" cy="130" r="40" fill="' + pal[1] + '" opacity=".8"/><circle cx="200" cy="125" r="44" fill="' + pal[1] + '" opacity=".7"/>';
  }
  const cap = caption ? '<div class="ph-cap">' + icon("camera", 11) + "<span class=\"ellipsis\">" + esc(caption) + "</span></div>" : "";
  return '<div class="photo"><svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice"><rect width="320" height="240" fill="' + pal[2] + '"/>' + art + "</svg>" + cap + "</div>";
}

function bottles(x, y) {
  let s = "";
  for (let i = 0; i < 6; i++) s += '<rect x="' + (x + i * 22) + '" y="' + y + '" width="13" height="26" rx="3" fill="' + (i % 2 ? "#3d8f5a" : "#c43d3d") + '"/>';
  return s;
}

function spikes(cx, cy, rx, ry, color) {
  let s = "";
  for (let a = 0; a < 360; a += 30) {
    const r = (a * Math.PI) / 180;
    s += '<circle cx="' + (cx + Math.cos(r) * rx * 0.6).toFixed(0) + '" cy="' + (cy + Math.sin(r) * ry * 0.6).toFixed(0) + '" r="5" fill="' + color + '" opacity=".5"/>';
  }
  return s;
}

function dots(seed, x, y, w, h) {
  let s = "";
  for (let i = 0; i < 9; i++) s += '<circle cx="' + (x + ((seed >> i) % w)) + '" cy="' + (y + ((seed >> (i + 3)) % h)) + '" r="3" fill="#333"/>';
  return s;
}

function treeRow(seed, color) {
  let s = "";
  for (let i = 0; i < 6; i++) s += '<circle cx="' + (30 + i * 52) + '" cy="' + (140 + ((seed >> i) % 14)) + '" r="22" fill="' + color + '" opacity=".85"/>';
  return s;
}

function qrSvg(seed, size) {
  const n = 25;
  let h = hashNum(seed) || 7;
  let cells = "";
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (qrFinder(x, y, n)) continue;
      h = (h * 1103515245 + 12345) >>> 0;
      if ((h >> 16) % 2) cells += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
    }
  }
  const finders = qrFinderSvg(0, 0) + qrFinderSvg(n - 7, 0) + qrFinderSvg(0, n - 7);
  return '<svg viewBox="-1 -1 ' + (n + 2) + " " + (n + 2) + '" width="' + (size || 120) + '" height="' + (size || 120) + '" shape-rendering="crispEdges"><rect x="-1" y="-1" width="' + (n + 2) + '" height="' + (n + 2) + '" fill="#fff"/><g fill="#111">' + cells + finders + "</g></svg>";
}

function qrFinder(x, y, n) {
  return (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
}

function qrFinderSvg(x, y) {
  return '<rect x="' + x + '" y="' + y + '" width="7" height="7"/><rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="5" height="5" fill="#fff"/><rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="3" height="3"/>';
}

function overlayRoot() {
  return document.getElementById("overlay-root");
}

function openDrawer(html, size) {
  closeLayer("drawer");
  const wrap = document.createElement("div");
  wrap.dataset.layer = "drawer";
  wrap.innerHTML = '<div class="overlay" data-act="closeOverlay" data-arg="drawer"></div><aside class="drawer ' + (size || "") + '" role="dialog" aria-modal="true" tabindex="-1">' + html + "</aside>";
  overlayRoot().appendChild(wrap);
  fitTables(wrap);
  queueMapTiles();
  focusFirst(wrap);
}

function openModal(html, size) {
  closeLayer("modal");
  const wrap = document.createElement("div");
  wrap.dataset.layer = "modal";
  wrap.innerHTML = '<div class="overlay" data-act="closeOverlay" data-arg="modal" style="z-index:84"></div><div class="modal ' + (size || "") + '" role="dialog" aria-modal="true" tabindex="-1" style="z-index:85">' + html + "</div>";
  overlayRoot().appendChild(wrap);
  fitTables(wrap);
  queueMapTiles();
  focusFirst(wrap);
}

function focusFirst(root) {
  const el = root.querySelector("input:not([type=checkbox]):not([type=radio]), select, textarea, .btn-primary") || root.querySelector("[role=dialog]");
  if (el) el.focus({ preventScroll: true });
}

function closeLayer(name) {
  const el = overlayRoot().querySelector('[data-layer="' + name + '"]');
  if (el) el.remove();
}

function closeTopLayer() {
  const root = overlayRoot();
  const layers = root.querySelectorAll("[data-layer]");
  if (layers.length) layers[layers.length - 1].remove();
}

function closeAllLayers() {
  overlayRoot().innerHTML = "";
}

function drawerShell(title, sub, body, foot, headExtra) {
  return '<div class="drawer-head"><div class="titles"><h2>' + title + "</h2>" + (sub ? '<div class="sub">' + sub + "</div>" : "") + "</div>" + (headExtra || "") + iconBtn("x", "closeOverlay", "drawer", t("c.close")) + '</div><div class="drawer-body">' + body + "</div>" + (foot ? '<div class="drawer-foot">' + foot + "</div>" : "");
}

function modalShell(title, sub, body, foot) {
  return '<div class="modal-head"><div class="titles"><h2>' + title + "</h2>" + (sub ? '<div class="sub">' + sub + "</div>" : "") + "</div>" + iconBtn("x", "closeOverlay", "modal", t("c.close")) + '</div><div class="modal-body">' + body + "</div>" + (foot ? '<div class="modal-foot">' + foot + "</div>" : "");
}

function toast(title, text, tone) {
  const box = document.getElementById("toasts");
  const el = document.createElement("div");
  const ic = { warning: "alert", danger: "xCircle", info: "info" }[tone] || "checkCircle";
  el.className = "toast " + (tone || "");
  el.setAttribute("role", "status");
  el.innerHTML = icon(ic, 18) + '<div><div class="t-title">' + esc(title) + "</div>" + (text ? '<div class="t-text">' + esc(text) + "</div>" : "") + "</div>";
  box.appendChild(el);
  setTimeout(removeNode, 4200, el);
}

function removeNode(el) {
  if (el && el.parentNode) el.parentNode.removeChild(el);
}

function openMenu(anchor, html, align, style) {
  closeMenu();
  const r = anchor.getBoundingClientRect();
  const el = document.createElement("div");
  el.className = "menu";
  el.id = "menu";
  el.innerHTML = html;
  if (style) Object.assign(el.style, style);
  document.body.appendChild(el);
  SA.menuAnchor = anchor;
  const w = el.offsetWidth;
  let left = align === "right" ? r.right - w : r.left;
  left = Math.max(8, Math.min(left, window.innerWidth - w - 8));
  let top = r.bottom + 6;
  if (top + el.offsetHeight > window.innerHeight - 8) top = Math.max(8, r.top - el.offsetHeight - 6);
  el.style.left = left + "px";
  el.style.top = top + "px";
}

function closeMenu() {
  const el = document.getElementById("menu");
  if (el) el.remove();
  if (SA.menuAnchor && SA.menuAnchor.getAttribute("aria-expanded") === "true") SA.menuAnchor.setAttribute("aria-expanded", "false");
  SA.menuAnchor = null;
}

function menuItem(label, act, arg, o) {
  const opt = o || {};
  return '<button type="button" class="menu-item' + (opt.on ? " on" : "") + (opt.danger ? " danger" : "") + '"' + actAttr(act, arg) + ">" + (opt.lead || "") + (opt.icon ? icon(opt.icon, 16) : "") + "<span>" + esc(label) + "</span>" + (opt.end ? '<span class="mi-end">' + opt.end + "</span>" : "") + (opt.on ? '<span class="mi-end">' + icon("check", 14) + "</span>" : "") + "</button>";
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).catch(noop);
  toast(t("c.copied"), text);
}

function noop() {}

function valueOf(id) {
  const el = document.getElementById(id);
  return el ? el.value : "";
}

function demoToast(title, text) {
  toast(title || t("c.demoDone"), text || "");
}

function actDemo() {
  demoToast();
}

function onDocClick(e) {
  const menu = document.getElementById("menu");
  const actEl = e.target.closest("[data-act]");
  if (menu && !menu.contains(e.target) && !(actEl && actEl.dataset.keepMenu)) closeMenu();
  if (!actEl) return;
  const fn = SA.acts[actEl.dataset.act];
  if (!fn) return;
  if (actEl.tagName === "A" || actEl.tagName === "BUTTON" || actEl.tagName === "TR" || actEl.classList.contains("list-item")) e.preventDefault();
  if (menu && menu.contains(actEl) && !actEl.dataset.keepMenu) closeMenu();
  fn(actEl.dataset.arg, actEl, e);
}

function onDocInput(e) {
  const el = e.target.closest("[data-input]");
  if (!el) return;
  const fn = SA.inputs[el.dataset.input];
  if (fn) fn(el.value, el, e);
}

function onDocChange(e) {
  const el = e.target.closest("[data-change]");
  if (!el) return;
  const fn = SA.changes[el.dataset.change];
  if (fn) fn(el.value, el, e);
}

function actCloseOverlay(arg) {
  if (arg) closeLayer(arg);
  else closeTopLayer();
}

function actFilterChip(arg) {
  const parts = arg.split("|");
  const st = SA.tableState[parts[0]] || (SA.tableState[parts[0]] = {});
  st.f = parts[1];
  const btns = document.querySelectorAll('[data-act="filterChip"]');
  for (const b of btns) if (b.dataset.arg.split("|")[0] === parts[0]) b.classList.toggle("on", b.dataset.arg === arg);
  applyTableFilter(parts[0]);
}

function inputTableSearch(value, el) {
  const id = el.dataset.arg;
  const st = SA.tableState[id] || (SA.tableState[id] = {});
  st.q = value;
  applyTableFilter(id);
}

function actRowCheck(arg, el, e) {
  e.stopPropagation();
  updateSelectionCount(arg);
}

function actRowCheckAll(arg, el) {
  const tableEl = document.getElementById(arg);
  const on = el.querySelector("input").checked;
  for (const box of tableEl.querySelectorAll("tbody input[type=checkbox]")) if (!box.closest("tr").hidden) box.checked = on;
  updateSelectionCount(arg);
}

function updateSelectionCount(tableId) {
  const tableEl = document.getElementById(tableId);
  if (!tableEl) return;
  const n = tableEl.querySelectorAll("tbody input[type=checkbox]:checked").length;
  const bar = document.querySelector('[data-selbar="' + tableId + '"]');
  if (bar) {
    bar.classList.toggle("hidden", n === 0);
    const label = bar.querySelector("[data-selcount]");
    if (label) label.textContent = t("c.selected", { n: n });
  }
}

function selectedRows(tableId) {
  const tableEl = document.getElementById(tableId);
  if (!tableEl) return [];
  const out = [];
  for (const box of tableEl.querySelectorAll("tbody input[type=checkbox]:checked")) out.push(box.closest("tr").dataset.key);
  return out;
}

regActs({
  closeOverlay: actCloseOverlay,
  filterChip: actFilterChip,
  rowCheck: actRowCheck,
  rowCheckAll: actRowCheckAll,
  copy: copyText,
  demo: actDemo,
  noop: noop
});

regInputs({ tableSearch: inputTableSearch });
