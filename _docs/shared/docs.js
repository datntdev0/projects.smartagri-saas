const BRAND_MARK = '<svg width="22" height="22" viewBox="0 0 64 64" aria-hidden="true"><path fill="#00d992" d="M 24 5 H 56 A 14 14 0 0 1 42 19 H 24 A 3 3 0 0 0 24 25 H 33.83 L 24.83 39 H 24 A 17 17 0 0 1 24 5 Z M 40 59 H 8 A 14 14 0 0 1 22 45 H 40 A 3 3 0 0 0 40 39 H 30.17 L 39.17 25 H 40 A 17 17 0 0 1 40 59 Z"/></svg>';

const ICON_ATTRS = 'width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

const ICONS = {
  search: '<svg ' + ICON_ATTRS + '><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  sun: '<svg ' + ICON_ATTRS + '><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg ' + ICON_ATTRS + '><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  chevron: '<svg ' + ICON_ATTRS + '><path d="m9 6 6 6-6 6"/></svg>',
  epic: '<svg ' + ICON_ATTRS + '><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  story: '<svg ' + ICON_ATTRS + '><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
  task: '<svg ' + ICON_ATTRS + '><rect x="3" y="3" width="18" height="18" rx="3"/><path d="m8 12 3 3 5-5"/></svg>'
};

const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

const CELL_CLASSES = { code: "fit", tag: "fit", badge: "fit", title: "title", mono: "mono" };

const CELL_RENDERERS = {
  code: renderCode,
  tag: renderTag,
  badge: renderBadge,
  icon: renderIcon,
  ref: renderRef,
  title: renderText,
  mono: renderText,
  text: renderText
};

const state = { data: null, sheet: null, query: "", filters: {}, lookups: {}, children: {}, expanded: new Set() };

function escapeChar(char) {
  return HTML_ESCAPES[char];
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, escapeChar);
}

function isEmpty(value) {
  return value === null || value === undefined || value === "" || value === "-";
}

function readData() {
  return JSON.parse(document.getElementById("doc-data").textContent);
}

function findSheet(sheetId) {
  for (const sheet of state.data.sheets) {
    if (sheet.id === sheetId) return sheet;
  }
  return null;
}

function buildRowText(sheet, row) {
  const parts = [];
  for (const column of sheet.columns) {
    parts.push(row[column.key] ?? "");
  }
  return parts.join(" ").toLowerCase();
}

function indexHierarchy(sheet) {
  const children = {};
  let parent = null;
  for (const row of sheet.rows) {
    if (row[sheet.hierarchy.column] === sheet.hierarchy.parentValue) {
      parent = row;
      children[row[sheet.key]] = [];
    } else if (parent) {
      row.parentKey = parent[sheet.key];
      children[row.parentKey].push(row);
    }
  }
  state.children[sheet.id] = children;
}

function indexSheet(sheet) {
  const lookup = {};
  for (const row of sheet.rows) {
    lookup[row[sheet.key]] = row;
    row.searchText = buildRowText(sheet, row);
  }
  state.lookups[sheet.id] = lookup;
  if (sheet.hierarchy) indexHierarchy(sheet);
}

function buildIndexes() {
  for (const sheet of state.data.sheets) {
    indexSheet(sheet);
  }
}

function optionsOf(sheet, column) {
  if (column.options) return column.options;
  const seen = [];
  for (const row of sheet.rows) {
    const value = row[column.key];
    if (!isEmpty(value) && !seen.includes(value)) seen.push(value);
  }
  return seen;
}

function isFiltering() {
  return Boolean(state.query) || Object.keys(state.filters).length > 0;
}

function matchesRow(row, excludedKey) {
  if (state.query && !row.searchText.includes(state.query.toLowerCase())) return false;
  for (const key of Object.keys(state.filters)) {
    if (key !== excludedKey && row[key] !== state.filters[key]) return false;
  }
  return true;
}

function visibleRows(excludedKey) {
  const rows = [];
  for (const row of state.sheet.rows) {
    if (matchesRow(row, excludedKey)) rows.push(row);
  }
  return rows;
}

function countByValue(rows, key, value) {
  let count = 0;
  for (const row of rows) {
    if (row[key] === value) count += 1;
  }
  return count;
}

function isParentRow(row) {
  const hierarchy = state.sheet.hierarchy;
  return Boolean(hierarchy) && row[hierarchy.column] === hierarchy.parentValue;
}

function childRowsOf(row) {
  return state.children[state.sheet.id][row[state.sheet.key]];
}

function toPlainItem(row) {
  return { row: row, role: "plain" };
}

function matchedChildItems(parent, matchedRows) {
  const items = [];
  for (const child of childRowsOf(parent)) {
    if (matchedRows.has(child)) items.push({ row: child, role: "child" });
  }
  return items;
}

function composeParentItems(parent, matchedRows) {
  const children = matchedChildItems(parent, matchedRows);
  if (!matchedRows.has(parent) && !children.length) return [];
  const filtering = isFiltering();
  const expanded = filtering ? children.length > 0 : state.expanded.has(parent[state.sheet.key]);
  const item = { row: parent, role: "parent", total: childRowsOf(parent).length, expanded: expanded };
  return expanded ? [item].concat(children) : [item];
}

function composeHierarchy(matchedRows) {
  const items = [];
  for (const row of state.sheet.rows) {
    if (isParentRow(row)) {
      items.push(...composeParentItems(row, matchedRows));
    } else if (!row.parentKey && matchedRows.has(row)) {
      items.push(toPlainItem(row));
    }
  }
  return items;
}

function composeItems(matching) {
  if (!state.sheet.hierarchy) return matching.map(toPlainItem);
  return composeHierarchy(new Set(matching));
}

function renderDash() {
  return '<span class="mute">—</span>';
}

function renderCode(value) {
  return '<span class="code-chip">' + esc(value) + "</span>";
}

function renderTag(value) {
  return '<span class="tag">' + esc(value) + "</span>";
}

function renderBadge(value, column) {
  const tone = (column.tones && column.tones[value]) || "neutral";
  return '<span class="badge ' + tone + '">' + esc(value) + "</span>";
}

function renderIcon(value, column) {
  const name = column.icons[value];
  return '<span class="type-icon ' + esc(name) + '" role="img" title="' + esc(value) + '" aria-label="' + esc(value) + '">' + ICONS[name] + "</span>";
}

function renderRef(value, column) {
  const target = state.lookups[column.refSheet][value];
  const link = '<a class="code-chip" href="#' + esc(column.refSheet) + "/" + encodeURIComponent(value) + '">' + esc(value) + "</a>";
  const name = target ? '<span class="sub">' + esc(target[column.refLabel]) + "</span>" : "";
  return link + name;
}

function renderText(value) {
  return esc(value);
}

function renderToggle(item) {
  if (!item.total) return '<span class="toggle-spacer"></span>';
  const key = item.row[state.sheet.key];
  const label = (item.expanded ? "Collapse " : "Expand ") + key;
  return '<button type="button" class="toggle" data-toggle="' + esc(key) + '" aria-expanded="' + item.expanded + '" aria-label="' + esc(label) + '"' + (isFiltering() ? " disabled" : "") + ">" + ICONS.chevron + "</button>";
}

function isLeadColumn(column) {
  return column.display === "lead";
}

function tableColumns() {
  const columns = [];
  for (const column of state.sheet.columns) {
    if (!isLeadColumn(column)) columns.push(column);
  }
  return columns;
}

function renderLeadIcon(item) {
  for (const column of state.sheet.columns) {
    if (isLeadColumn(column) && !isEmpty(item.row[column.key])) return renderIcon(item.row[column.key], column);
  }
  return "";
}

function renderLeadControl(item) {
  return item.role === "parent" ? renderToggle(item) : '<span class="toggle-spacer"></span>';
}

function renderChildCount(total) {
  return '<span class="sub">' + total + (total === 1 ? " item" : " items") + "</span>";
}

function renderCellContent(column, item, isLead) {
  const value = item.row[column.key];
  const render = CELL_RENDERERS[column.kind] || renderText;
  let content = isEmpty(value) ? renderDash() : render(value, column);
  if (column.kind === "title" && item.role === "parent") content += renderChildCount(item.total);
  if (isLead && state.sheet.hierarchy) content = '<span class="lead">' + renderLeadControl(item) + renderLeadIcon(item) + content + "</span>";
  return content;
}

function renderCell(column, item, isLead) {
  const cellClass = CELL_CLASSES[column.kind] || "";
  return '<td class="' + cellClass + '">' + renderCellContent(column, item, isLead) + "</td>";
}

function rowClasses(item) {
  const classes = [item.role];
  if (state.query && item.row[state.sheet.key] === state.query) classes.push("target");
  return classes.join(" ");
}

function renderRow(item) {
  const cells = [];
  const columns = tableColumns();
  for (let index = 0; index < columns.length; index += 1) {
    cells.push(renderCell(columns[index], item, index === 0));
  }
  return '<tr class="' + rowClasses(item) + '">' + cells.join("") + "</tr>";
}

function renderHeadCell(column) {
  const minWidth = column.width ? ' style="min-width:' + Math.min(column.width, 44) + 'ch"' : "";
  return "<th" + minWidth + ">" + esc(column.label) + "</th>";
}

function renderTable(items) {
  if (!items.length) return '<div class="empty">No matching items.</div>';
  const head = tableColumns().map(renderHeadCell).join("");
  const body = items.map(renderRow).join("");
  return '<div class="table-wrap"><table class="table"><thead><tr>' + head + "</tr></thead><tbody>" + body + "</tbody></table></div>";
}

function renderChip(column, value, label, count) {
  const active = (state.filters[column.key] || "") === value;
  return '<button type="button" class="chip' + (active ? " on" : "") + '" data-chip="' + esc(column.key) + '" data-value="' + esc(value) + '" aria-pressed="' + active + '">' + esc(label) + ' <span class="n">' + count + "</span></button>";
}

function renderChipGroup(column) {
  const rows = visibleRows(column.key);
  const chips = [renderChip(column, "", "All", rows.length)];
  for (const option of optionsOf(state.sheet, column)) {
    chips.push(renderChip(column, option, option, countByValue(rows, column.key, option)));
  }
  return '<div class="chips" role="group" aria-label="' + esc(column.label) + '"><span class="chip-label">' + esc(column.label) + "</span>" + chips.join("") + "</div>";
}

function renderChips() {
  const groups = [];
  for (const column of state.sheet.columns) {
    if (column.filter === "chips") groups.push(renderChipGroup(column));
  }
  return groups.join("");
}

function renderSelectOption(option) {
  return '<option value="' + esc(option) + '">' + esc(option) + "</option>";
}

function renderSelect(column) {
  const options = optionsOf(state.sheet, column).map(renderSelectOption).join("");
  return '<select class="select" data-filter="' + esc(column.key) + '" aria-label="' + esc(column.label) + '"><option value="">' + esc(column.label) + ": All</option>" + options + "</select>";
}

function renderSelects() {
  const selects = [];
  for (const column of state.sheet.columns) {
    if (column.filter === "select") selects.push(renderSelect(column));
  }
  return selects.join("");
}

function renderExpandControls() {
  if (!state.sheet.hierarchy) return "";
  return '<div class="toolbar-end"><button type="button" class="btn btn-secondary btn-sm" data-action="expand-all">Expand all</button><button type="button" class="btn btn-secondary btn-sm" data-action="collapse-all">Collapse all</button></div>';
}

function renderTab(sheet) {
  const active = sheet === state.sheet;
  return '<a class="tab' + (active ? " on" : "") + '" href="#' + esc(sheet.id) + '"' + (active ? ' aria-current="page"' : "") + ">" + esc(sheet.name) + "</a>";
}

function renderTabs() {
  document.getElementById("tabs").innerHTML = state.data.sheets.map(renderTab).join("");
}

function renderToolbar() {
  const search = '<label class="search">' + ICONS.search + '<input id="search" class="input" type="search" placeholder="Search ' + esc(state.sheet.name) + '" value="' + esc(state.query) + '" autocomplete="off"></label>';
  document.getElementById("toolbar").innerHTML = search + renderSelects() + renderExpandControls();
}

function renderFoot(matching, items) {
  const hierarchy = state.sheet.hierarchy;
  let text = "Showing " + matching.length + " of " + state.sheet.rows.length + " items";
  if (hierarchy) text += " · " + countByValue(items.map(toRowOf), hierarchy.column, hierarchy.parentValue) + " " + hierarchy.parentValue.toLowerCase() + "s";
  return '<div class="table-foot"><span>' + text + "</span></div>";
}

function toRowOf(item) {
  return item.row;
}

function renderResults() {
  const matching = visibleRows();
  const items = composeItems(matching);
  const previous = document.querySelector(".table-wrap");
  const scrollTop = previous ? previous.scrollTop : 0;
  document.getElementById("chips").innerHTML = renderChips();
  document.getElementById("results").innerHTML = renderTable(items) + renderFoot(matching, items);
  const next = document.querySelector(".table-wrap");
  if (next) next.scrollTop = scrollTop;
}

function renderSheet() {
  renderTabs();
  renderToolbar();
  document.getElementById("results").innerHTML = "";
  renderResults();
}

function renderThemeToggle() {
  const dark = effectiveTheme() === "dark";
  const button = document.getElementById("theme-toggle");
  button.innerHTML = dark ? ICONS.sun : ICONS.moon;
  button.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
}

function renderHead() {
  document.getElementById("brand-mark").innerHTML = BRAND_MARK;
  document.getElementById("doc-title").textContent = state.data.title;
  document.getElementById("doc-description").textContent = state.data.description;
  renderThemeToggle();
}

function parseHash() {
  const raw = decodeURIComponent(window.location.hash.slice(1));
  const separator = raw.indexOf("/");
  if (separator < 0) return { sheetId: raw, query: "" };
  return { sheetId: raw.slice(0, separator), query: raw.slice(separator + 1) };
}

function applyRoute() {
  const route = parseHash();
  state.sheet = findSheet(route.sheetId) || state.data.sheets[0];
  state.query = route.query;
  state.filters = {};
  state.expanded = new Set();
  renderSheet();
}

function toggleFilter(key, value) {
  if (!value || state.filters[key] === value) {
    delete state.filters[key];
  } else {
    state.filters[key] = value;
  }
}

function toggleExpanded(key) {
  if (state.expanded.has(key)) {
    state.expanded.delete(key);
  } else {
    state.expanded.add(key);
  }
}

function runAction(action) {
  state.expanded = action === "expand-all" ? new Set(Object.keys(state.children[state.sheet.id])) : new Set();
}

function onClick(event) {
  const chip = event.target.closest("[data-chip]");
  if (chip) {
    toggleFilter(chip.dataset.chip, chip.dataset.value);
    renderResults();
    return;
  }
  const toggle = event.target.closest("[data-toggle]");
  if (toggle) {
    toggleExpanded(toggle.dataset.toggle);
    renderResults();
    return;
  }
  const action = event.target.closest("[data-action]");
  if (action) {
    runAction(action.dataset.action);
    renderResults();
    return;
  }
  if (event.target.closest("#theme-toggle")) {
    toggleTheme();
    renderThemeToggle();
  }
}

function onInput(event) {
  if (event.target.id !== "search") return;
  state.query = event.target.value.trim();
  renderResults();
}

function onChange(event) {
  const select = event.target.closest("select[data-filter]");
  if (!select) return;
  toggleFilter(select.dataset.filter, select.value);
  renderResults();
}

function init() {
  state.data = readData();
  buildIndexes();
  renderHead();
  document.addEventListener("click", onClick);
  document.addEventListener("input", onInput);
  document.addEventListener("change", onChange);
  window.addEventListener("hashchange", applyRoute);
  applyRoute();
}

init();
