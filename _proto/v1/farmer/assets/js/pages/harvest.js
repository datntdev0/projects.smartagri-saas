i18nAdd({
  "hv.title": ["Ghi thu hoạch", "Log a harvest", "记录采收"],
  "hv.which": ["Bạn hái ở vườn nào?", "Which garden did you harvest?", "在哪个果园采收？"],
  "hv.okTitle": ["Vườn này hái được", "This garden is safe to harvest", "该果园可以采收"],
  "hv.noTitle": ["Chưa nên hái", "Too early to harvest", "暂不宜采收"],
  "hv.noText": ["Thuốc còn trong trái. Đợi đến ngày {d} để trái an toàn và HTX mua được.", "Residue is still in the fruit. Wait until {d} so it is safe and the co-op can buy it.", "果实中仍有残留。请等到 {d}，确保安全且合作社可收购。"],
  "hv.wait": ["Để hôm khác", "Wait", "改日采收"],
  "hv.remind": ["Sẽ nhắc bạn vào ngày {d}", "We will remind you on {d}", "将于 {d} 提醒您"],
  "hv.anyway": ["Tôi đã hái rồi, vẫn ghi", "I already harvested, log it", "已采收，仍要记录"],
  "hv.reason": ["Vì sao hái sớm?", "Why did you harvest early?", "为何提前采收？"],
  "hv.r.fall": ["Trái chín rụng", "Ripe fruit was dropping", "熟果掉落"],
  "hv.r.storm": ["Tránh mưa bão", "Storm coming", "躲避风雨"],
  "hv.r.trader": ["Thương lái hẹn trước", "Trader was booked", "已与商贩约定"],
  "hv.r.unknown": ["Không biết còn cách ly", "Did not know about the interval", "不知仍在间隔期"],
  "hv.qty": ["Bạn hái được bao nhiêu?", "How much did you harvest?", "采收了多少？"],
  "hv.a": ["Loại A", "Grade A", "A 级"],
  "hv.b": ["Loại B", "Grade B", "B 级"],
  "hv.c": ["Loại C", "Grade C", "C 级"],
  "hv.reject": ["Trái bỏ", "Rejected", "废弃果"],
  "hv.aHint": ["1,8–5 kg, đủ hộc, không sâu", "1.8–5 kg, full lobes, no pests", "1.8–5 kg，果房饱满，无虫"],
  "hv.bHint": ["Lệch hộc nhẹ, vỏ đẹp", "Slightly uneven lobes, good skin", "果房略偏，外皮良好"],
  "hv.cHint": ["Trái nhỏ hoặc méo", "Small or misshapen", "小果或畸形果"],
  "hv.rejectHint": ["Sâu, thối, nứt", "Pest damage, rot or cracks", "虫害、腐烂、开裂"],
  "hv.total": ["Tổng trái bán được", "Total saleable", "可售总量"],
  "hv.estimate": ["Ước tính {n} theo giá HTX hôm nay", "About {n} at today's co-op price", "按合作社今日价约 {n}"],
  "hv.save": ["Lưu thu hoạch", "Save harvest", "保存采收"],
  "hv.flagged": ["Đã báo cán bộ kỹ thuật", "The technical officer was notified", "已通知技术员"],
  "hv.flaggedText": ["Lô này hái trong thời gian cách ly. Để riêng, chưa bán cho đến khi cán bộ kiểm tra.", "This lot was picked inside the interval. Keep it apart and do not sell until the officer checks it.", "该批在间隔期内采收，请单独存放，技术员检查前不要出售。"],
  "hv.flagWait": ["Sẽ báo cán bộ kỹ thuật khi có mạng", "The officer will be told once you are connected", "联网后将通知技术员"],
  "hv.needQty": ["Nhập số ký của ít nhất một loại", "Enter the weight of at least one grade", "请至少输入一个等级的重量"],
  "hv.flagShort": ["Trong cách ly", "Inside interval", "间隔期内"],
  "hv.detail": ["Đợt thu hoạch", "Harvest round", "采收批次"],
  "hv.batch": ["Lô thu hoạch", "Harvest batch", "采收批"],
  "hv.noBatch": ["HTX chưa gom lô", "Not batched yet", "尚未归批"],
  "hv.grades": ["Phân loại", "Grades", "等级"],
  "hv.sale": ["Xem phiếu thu mua", "View purchase receipt", "查看收购单"]
});

SA.gradePrice = { a: 86000, b: 72000, c: 50000 };
SA.gradeColor = { a: "var(--viz-1)", b: "var(--viz-2)", c: "var(--viz-3)" };

function startHarvest(plotId) {
  const plot = plotById(plotId);
  SA.harvest = { step: 0, plot: plot && plotStage(plot.id) === "harvest" ? plotId : "TD-016", forced: false, reason: "", photos: [] };
  SA.form = { a: 0, b: 0, c: 0, reject: 0, note: "", date: SA.today };
}

function canHarvest(plot) {
  return plotStage(plot.id) === "harvest";
}

function harvestGarden(plot) {
  const phi = phiOf(plot.id);
  const on = SA.harvest.plot === plot.id;
  return `<button type="button" class="hg${on ? " on" : ""}" role="radio" aria-checked="${on}" data-act="harvestPlot" data-arg="${plot.id}">${thumb(plotExtra(plot.id).photo)}<span class="lr-main"><span class="lr-title">${esc(tx(plot.name))}</span><span class="lr-sub">${esc(phiHeadline(phi))}</span></span>${phiRing(phi, 58)}</button>`;
}

function harvestCheck() {
  const h = SA.harvest;
  const phi = phiOf(h.plot);
  const pick = section(t("hv.which"), `<div class="stack tight" role="radiogroup" aria-label="${esc(t("hv.which"))}">${SA.farm.plots.filter(canHarvest).map(harvestGarden).join("")}</div>`);
  if (phi.safe) return `<div class="split"><div>${pick}</div><div class="verdict ok">${phiRing(phi, 128)}<h2>${esc(t("hv.okTitle"))}</h2><p>${esc(phiReason(phi) || t("gd.phiNone"))}</p></div></div>`;
  const reasons = [{ id: "fall", label: t("hv.r.fall") }, { id: "storm", label: t("hv.r.storm") }, { id: "trader", label: t("hv.r.trader") }, { id: "unknown", label: t("hv.r.unknown") }];
  const why = h.forced ? `<div class="card stack tight"><h3>${esc(t("hv.reason"))}</h3>${chipRow(reasons, h.reason, "harvestReason", "wrapped")}</div>` : "";
  return `<div class="split"><div>${pick}</div><div class="stack"><div class="verdict no">${phiRing(phi, 128)}<h2>${esc(t("hv.noTitle"))}</h2><p>${esc(t("hv.noText", { d: fmtDate(phi.safeFrom) }))}</p><p class="small">${esc(phiReason(phi))}</p></div>${why}</div></div>`;
}

function gradeField(key) {
  return `<div class="grade"><div><label class="strong" for="st-${key}">${esc(t("hv." + key))}</label><p class="small mute">${esc(t("hv." + key + "Hint"))}</p></div>${stepper(key, { step: key === "reject" ? 5 : 50, unit: "kg", label: t("hv." + key), max: 99999 })}</div>`;
}

function harvestFlag(h) {
  return alertBox("warning", esc(t(isUnsent(h) ? "hv.flagWait" : "hv.flagged")), esc(t("hv.flaggedText")));
}

function harvestTotals() {
  return { a: parseAmount(SA.form.a), b: parseAmount(SA.form.b), c: parseAmount(SA.form.c), reject: parseAmount(SA.form.reject) };
}

function harvestValue(h) {
  return h.a * SA.gradePrice.a + h.b * SA.gradePrice.b + h.c * SA.gradePrice.c;
}

function gradeBar(h) {
  const parts = [];
  for (const k of ["a", "b", "c"]) parts.push({ label: t("hv." + k), value: h[k], color: SA.gradeColor[k] });
  return stackbar(parts) + legend(parts.map(gradeLegend));
}

function gradeLegend(p) {
  return { label: p.label, color: p.color, value: fmtQty(p.value) + " kg" };
}

function bindHarvestTotal() {
  const h = harvestTotals();
  const net = harvestNet(h);
  return `<p class="small mute">${esc(t("hv.total"))}</p><p class="big-num num">${fmtQty(net)} kg</p>${net ? gradeBar(h) + `<p class="small body">${esc(t("hv.estimate", { n: fmtMoney(harvestValue(h)) }))}</p>` : ""}`;
}

function bindHarvestNext() {
  const empty = !harvestNet(harvestTotals());
  return (empty ? `<p class="small mute center">${esc(t("hv.needQty"))}</p>` : "") + btn(esc(t("c.next")), { variant: "primary", act: "harvestStep", arg: "2", disabled: empty, block: true });
}

function harvestQty() {
  return `<div class="split"><div class="card stack loose">${["a", "b", "c", "reject"].map(gradeField).join("")}</div>${bound("harvestTotal", "card stack tight sticky-sum")}</div>`;
}

function harvestProof() {
  const h = harvestTotals();
  return `<div class="split"><div class="stack">${section(t("ln.proof"), photoStrip(SA.harvest.photos, { remove: "dropHarvestPhoto", add: photoAdder("harvestCamera") }))}${gpsBlock(SA.harvest.plot)}</div><div class="stack"><div class="card stack"><div class="row"><span class="task-ic">${workIcon("harvest", 40)}</span><div class="grow"><p class="strong">${esc(plotName(SA.harvest.plot))}</p><p class="big-num num">${fmtQty(harvestNet(h))} kg</p></div></div>${gradeBar(h)}</div><div class="card stack">${field(t("ln.when"), dayField({ id: "h-date", value: SA.form.date, change: "harvestDate", max: SA.today }))}${voiceNote()}</div></div></div>`;
}

function harvestDock() {
  const h = SA.harvest;
  const phi = phiOf(h.plot);
  if (h.step === 1) return btn(esc(t("c.back")), { act: "harvestStep", arg: "0", cls: "shrink" }) + bound("harvestNext", "dock-bind");
  if (h.step === 2) return btn(esc(t("c.back")), { act: "harvestStep", arg: "1", cls: "shrink" }) + btn(esc(t("hv.save")), { variant: "primary", icon: "check", act: "saveHarvest" });
  if (phi.safe) return btn(esc(t("c.next")), { variant: "primary", act: "harvestStep", arg: "1" });
  if (h.forced) return btn(esc(t("hv.wait")), { act: "harvestWait", cls: "shrink" }) + btn(esc(t("c.next")), { variant: "primary", act: "harvestStep", arg: "1", disabled: !h.reason });
  return btn(esc(t("hv.anyway")), { act: "harvestForce" }) + btn(esc(t("hv.wait")), { variant: "primary", act: "harvestWait" });
}

SA.harvestViews = [harvestCheck, harvestQty, harvestProof];

function renderHarvestNew(plotId) {
  if (!SA.harvest) startHarvest(plotId);
  const at = SA.harvest.step;
  return page({ bare: true, title: esc(at === 1 ? t("hv.qty") : t("hv.title")), sub: `${esc(t("ln.step", { a: at + 1, b: 3 }))}, ${esc(plotName(SA.harvest.plot))}`, back: "home", backAct: "leaveForm", close: true, actions: stepDots(at, 3), body: SA.harvestViews[at](), dock: harvestDock() });
}

function actHarvestPlot(id) {
  Object.assign(SA.harvest, { plot: id, forced: false, reason: "" });
  rerender();
}

function actHarvestReason(id) {
  SA.harvest.reason = id;
  rerender();
}

function actHarvestForce() {
  SA.harvest.forced = true;
  rerender();
  const view = document.getElementById("view");
  view.scrollTop = view.scrollHeight;
}

function actHarvestWait() {
  toast(t("hv.remind", { d: fmtDayMonth(phiOf(SA.harvest.plot).safeFrom) }));
  actBack("home");
}

function actHarvestStep(step) {
  SA.harvest.step = Number(step);
  renderApp(false);
}

function actHarvestCamera() {
  openCameraFor(SA.harvest.photos, SA.farm.works.harvest.photo);
}

function actDropHarvestPhoto(i) {
  SA.harvest.photos.splice(Number(i), 1);
  rerender();
}

function changeHarvestDate(value) {
  SA.form.date = value || SA.today;
}

function actSaveHarvest() {
  const h = SA.harvest;
  const id = "TH-2612-" + nextSeq();
  SA.farm.harvests.unshift(Object.assign(harvestTotals(), { id: id, plot: h.plot, at: `${SA.form.date}T${SA.nowTime}`, batch: null, photos: h.photos, flagged: !phiOf(h.plot).safe, reason: h.reason, note: SA.form.note, status: saveStatus("waiting") }));
  for (const task of SA.farm.tasks) if (task.plot === h.plot && task.type === "harvest" && task.date === SA.today) task.status = "done";
  SA.harvest = null;
  swap("saved", id);
}

function saleOfHarvest(id) {
  for (const s of SA.farm.sales) if (s.harvest === id) return s;
  return null;
}

function renderHarvest(id) {
  const h = byId(SA.farm.harvests, id);
  if (!h) return missingPage("gardens");
  const sale = saleOfHarvest(id);
  const flag = h.flagged ? harvestFlag(h) : "";
  const pairs = [[t("lg.when"), esc(fmtDate(h.at))], [t("hv.reject"), fmtQty(h.reject) + " kg"], [t("hv.batch"), h.batch ? codeChip(h.batch, { copy: false }) : esc(t("hv.noBatch"))]];
  if (h.reason) pairs.push([t("hv.reason"), esc(t("hv.r." + h.reason))]);
  if (h.note) pairs.push([t("lg.note"), esc(h.note)]);
  const body = `<div class="stack"><div class="card stack"><div class="row top wraps"><div class="grow basis"><p class="small mute">${esc(t("hv.total"))}</p><p class="big-num num">${fmtQty(harvestNet(h))} kg</p></div>${logBadge(h.status)}</div>${gradeBar(h)}</div>${flag}<div class="card">${facts(pairs)}</div>${h.photos.length ? section(t("lg.photos"), photoStrip(h.photos)) : ""}</div>`;
  return page({ nav: "gardens", title: esc(t("hv.detail")), sub: esc(plotName(h.plot)), back: "garden--" + h.plot, narrow: true, body: body, dock: sale ? btn(esc(t("hv.sale")), { variant: "primary", icon: "receipt", act: "goto", arg: "sale--" + sale.id }) : "" });
}

regBinds({ harvestTotal: bindHarvestTotal, harvestNext: bindHarvestNext });
route("harvest-new", { render: renderHarvestNew });
route("harvest", { render: renderHarvest });
regActs({ harvestPlot: actHarvestPlot, harvestReason: actHarvestReason, harvestForce: actHarvestForce, harvestWait: actHarvestWait, harvestStep: actHarvestStep, harvestCamera: actHarvestCamera, dropHarvestPhoto: actDropHarvestPhoto, saveHarvest: actSaveHarvest });
regChanges({ harvestDate: changeHarvestDate });
