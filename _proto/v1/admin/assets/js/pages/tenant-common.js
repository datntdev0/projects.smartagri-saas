i18nAdd({
  "tc.today": ["Hôm nay", "Today", "今天"],
  "tc.market.domestic": ["Nội địa", "Domestic", "国内"],
  "tc.market.cn": ["Xuất khẩu Trung Quốc", "Export to China", "出口中国"],
  "tc.kind.fertilizer": ["Phân bón", "Fertilizer", "肥料"],
  "tc.kind.pesticide": ["Thuốc BVTV", "Pesticide", "农药"],
  "tc.kind.regulator": ["Điều hoà sinh trưởng", "Growth regulator", "生长调节剂"],
  "tc.kind.monitoring": ["Vật tư giám sát", "Monitoring supplies", "监测用品"],
  "tc.notApproved": ["Ngoài danh mục", "Not approved", "清单外"],
  "tc.approvedList": ["Trong danh mục", "Approved", "清单内"],
  "tc.banned": ["Cấm sử dụng", "Banned", "禁用"],
  "tc.phi": ["Cách ly {n} ngày", "PHI {n} days", "间隔期 {n} 天"],
  "tc.offline": ["Ghi offline", "Captured offline", "离线记录"]
});

function hhById(id) {
  return byId(SA.db.households, id);
}

function hhName(id) {
  const hh = hhById(id);
  return hh ? hh.head : "—";
}

function gaById(id) {
  return byId(SA.db.gas, id);
}

function gaCode(id) {
  const ga = gaById(id);
  return ga ? ga.code : "—";
}

function gaCodeCell(id) {
  const ga = gaById(id);
  if (!ga) return '<span class="mute">—</span>';
  return '<span class="mono small">' + esc(ga.code) + "</span>";
}

function seasonById(id) {
  return byId(SA.db.seasons, id);
}

function inputById(id) {
  return byId(SA.db.inputs, id);
}

function inputName(id) {
  const inp = inputById(id);
  return inp ? inp.name : id;
}

function activityLabel(type) {
  return tx(SA.db.activityTypes[type]);
}

function activityIcon(type) {
  return SA.db.activityTypes[type].icon;
}

function stageLabel(key) {
  return tx(SA.db.stageDefs[key]);
}

function cropLabel(crop) {
  return t("crop." + crop);
}

function flagBadge(flag) {
  const def = SA.db.flagDefs[flag];
  return badge(tx(def), def.tone, { icon: "alert", plain: true });
}

function flagBadges(flags) {
  return flags.map(flagBadge).join(" ");
}

function currentStageOf(season) {
  if (season.status !== "active") return null;
  for (const st of season.stages) if (SA.today >= st[1] && SA.today <= st[2]) return st;
  return null;
}

function staffName(id) {
  const u = byId(SA.db.staff, id);
  return u ? u.name : id;
}

function ganttMonths(from, to) {
  const out = [];
  const d = parseDay(from);
  d.setDate(1);
  const end = parseDay(to);
  while (d <= end) {
    out.push(isoDay(d));
    d.setMonth(d.getMonth() + 1);
  }
  return out;
}

function ganttPct(iso, from, span) {
  return Math.max(0, Math.min(100, (daysBetween(from, iso) / span) * 100));
}

function ganttRow(season, from, span, showSeason) {
  let bars = "";
  for (const st of season.stages) {
    const left = ganttPct(st[1], from, span);
    const right = ganttPct(st[2], from, span);
    const state = st[2] < SA.today ? "done" : st[1] <= SA.today && SA.today <= st[2] && season.status === "active" ? "active" : "";
    bars += '<div class="gantt-bar ' + state + '" style="left:' + left + "%;width:calc(" + (right - left) + '% - 2px)" title="' + esc(stageLabel(st[0]) + " · " + fmtDate(st[1]) + " – " + fmtDate(st[2])) + '">' + esc(stageLabel(st[0])) + "</div>";
  }
  const label = showSeason
    ? '<div><div class="strong ellipsis" style="max-width:170px">' + esc(tx(season.name)) + '</div><div class="small mute mono">' + esc(gaCode(season.ga)) + "</div></div>"
    : "";
  return '<div class="gantt-label">' + label + '</div><div class="gantt-track">' + bars + "</div>";
}

function seasonGantt(seasons, opts) {
  const o = opts || {};
  let from = o.from;
  let to = o.to;
  if (!from) {
    from = seasons[0].start;
    to = seasons[0].harvestTo;
    for (const s of seasons) {
      if (s.start < from) from = s.start;
      if (s.harvestTo > to) to = s.harvestTo;
    }
  }
  const months = ganttMonths(from, to);
  const span = daysBetween(from, to) || 1;
  let monthLabels = "";
  let grid = "";
  for (const m of months) {
    const left = ganttPct(m, from, span);
    monthLabels += '<span style="left:' + left + '%">' + esc(fmtMonth(m)) + "</span>";
    grid += '<div class="gantt-grid" style="left:' + left + '%"></div>';
  }
  if (SA.today >= from && SA.today <= to) {
    const todayPct = ganttPct(SA.today, from, span);
    monthLabels += '<span class="gantt-today-label" style="left:' + todayPct + '%">' + esc(t("tc.today")) + "</span>";
    grid += '<div class="gantt-today" style="left:' + todayPct + '%"></div>';
  }
  let rows = "";
  for (let i = 0; i < seasons.length; i++) rows += ganttRow(seasons[i], from, span, o.showSeason !== false);
  return '<div class="table-wrap"><div class="gantt" style="min-width:640px' + (o.showSeason === false ? ";grid-template-columns:0 minmax(0,1fr)" : "") + '"><div></div><div class="gantt-months">' + monthLabels + '</div>' + rows.replace(/<div class="gantt-track">/g, '<div class="gantt-track">' + grid) + "</div></div>";
}

function moneyCell(v) {
  return '<span class="num">' + esc(fmtMoney(v)) + "</span>";
}

function kgCell(v) {
  return '<span class="num">' + esc(fmtNum(v)) + " kg</span>";
}

function dateCell(iso) {
  return '<span class="nowrap">' + esc(fmtDate(iso)) + "</span>";
}

function partnerName(id) {
  const p = byId(SA.db.partners, id) || byId(SA.db.suppliers, id);
  return p ? p.name : id;
}
