i18nAdd({
  "hv.title": ["Thu hoạch", "Harvest", "采收"],
  "hv.desc": ["Bản ghi thu hoạch từ Farm app được gom thành lô thu hoạch để thu mua và truy xuất ngay trong ngày.", "Harvest records from the Farm app are grouped into harvest batches for same-day purchase and traceability.", "农场应用的采收记录汇总为采收批次，以便当日收购与溯源。"],
  "hv.k.records": ["Bản ghi vụ nghịch", "Off-season records", "反季记录"],
  "hv.k.qty": ["Tổng sản lượng", "Total quantity", "总产量"],
  "hv.k.unbatched": ["Chưa vào lô", "Not in a batch", "未入批次"],
  "hv.k.gradeA": ["Tỷ lệ loại A", "Grade A share", "A 级占比"],
  "hv.col.grade": ["Phân loại A / B / C", "Grade A / B / C", "分级 A / B / C"],
  "hv.col.reject": ["Loại bỏ", "Rejected", "剔除"],
  "hv.col.batch": ["Lô thu hoạch", "Harvest batch", "采收批次"],
  "hv.createBatch": ["Gom thành lô thu hoạch", "Group into a harvest batch", "汇总为采收批次"],
  "hv.batchCreated": ["Đã tạo lô thu hoạch {id}", "Harvest batch {id} created", "已创建采收批次 {id}"],
  "hv.phiBlock": ["Bản ghi trong thời gian cách ly không thể vào lô cho đến khi cán bộ kỹ thuật xử lý.", "A record inside the PHI cannot join a batch until the technical officer handles it.", "安全间隔期内的记录在技术员处理前不能入批。"],
  "hv.phiHold": ["Tạm giữ", "On hold", "暂扣"],
  "hv.batches": ["Lô thu hoạch", "Harvest batches", "采收批次"],
  "hv.records": ["Bản ghi thu hoạch", "Harvest records", "采收记录"],
  "hv.toProduct": ["Tạo lô sản phẩm", "Create product batch", "创建产品批次"],
  "hv.productCreated": ["Đã tạo lô sản phẩm và mã QR", "Product batch and QR code created", "已创建产品批次及二维码"],
  "hv.estimate": ["Ước tính theo hộ", "Estimates by household", "各户预估"],
  "bt.title": ["Lô sản phẩm & mã QR", "Product batches & QR codes", "产品批次与二维码"],
  "bt.desc": ["Mỗi lô có mã QR dẫn tới trang hành trình sản phẩm công khai và được đồng bộ với hệ thống truy xuất quốc gia.", "Each batch has a QR code leading to the public product journey and is synced with the national traceability system.", "每个批次都有二维码，指向公开的产品旅程页面，并与国家溯源系统同步。"],
  "bt.k.batches": ["Lô sản phẩm", "Product batches", "产品批次"],
  "bt.k.synced": ["Đã đồng bộ quốc gia", "Synced nationally", "已同步至国家系统"],
  "bt.k.scans": ["Lượt quét QR", "QR scans", "二维码扫描次数"],
  "bt.k.failed": ["Đồng bộ lỗi", "Sync failures", "同步失败"],
  "bt.col.product": ["Sản phẩm", "Product", "产品"],
  "bt.col.qr": ["QR", "QR", "二维码"],
  "bt.col.sync": ["Truy xuất quốc gia", "National traceability", "国家溯源"],
  "bt.col.sale": ["Bán hàng", "Sale", "销售"],
  "bt.col.scans": ["Lượt quét", "Scans", "扫描"],
  "bt.printed": ["Đã in tem", "Labels printed", "已打印标签"],
  "bt.notPrinted": ["Chưa in", "Not printed", "未打印"],
  "bt.noQr": ["Chưa tạo QR", "No QR yet", "尚无二维码"],
  "bt.print": ["In tem QR", "Print QR labels", "打印二维码标签"],
  "bt.printTitle": ["In tem QR cho lô {id}", "Print QR labels for {id}", "为 {id} 打印二维码标签"],
  "bt.labels": ["Số tem", "Labels", "标签数"],
  "bt.labelSize": ["Khổ tem", "Label size", "标签尺寸"],
  "bt.printed.ok": ["Đã gửi lệnh in (mô phỏng)", "Sent to printer (simulated)", "已发送打印（模拟）"],
  "bt.publicPage": ["Trang truy xuất công khai", "Public trace page", "公开溯源页面"],
  "bt.journey": ["Hành trình sản phẩm", "Product journey", "产品旅程"],
  "bt.ministryRef": ["Mã tham chiếu quốc gia", "National reference", "国家参考编号"],
  "bt.retry": ["Đồng bộ lại", "Retry sync", "重新同步"],
  "bt.retried": ["Đã đưa vào hàng đợi đồng bộ", "Queued for sync", "已加入同步队列"],
  "bt.generateQr": ["Tạo QR", "Generate QR", "生成二维码"],
  "bt.j.area": ["Vùng trồng đạt mã số", "Registered growing area", "已登记种植区"],
  "bt.j.logs": ["{n} hoạt động canh tác đã duyệt", "{n} approved farming activities", "{n} 项已批准的农事活动"],
  "bt.j.harvest": ["Thu hoạch", "Harvested", "采收"],
  "bt.j.purchase": ["HTX thu mua & đóng gói", "Bought & packed by the cooperative", "合作社收购与包装"],
  "bt.j.ship": ["Giao cho Tây Nguyên Fresh", "Shipped to Tay Nguyen Fresh", "发往 Tay Nguyen Fresh"]
});

function hvGradeCell(h) {
  const parts = [{ label: "A", value: h.gradeA, color: "var(--viz-1)" }, { label: "B", value: h.gradeB, color: "var(--viz-2)" }, { label: "C", value: h.gradeC, color: "var(--viz-3)" }];
  return '<div style="min-width:120px">' + stackbar(parts) + '<div class="small mute num" style="margin-top:3px">' + fmtNum(h.gradeA) + " / " + fmtNum(h.gradeB) + " / " + fmtNum(h.gradeC) + "</div></div>";
}

function hvHouseholdCell(h) {
  return person(hhName(h.household), '<span class="mono">' + esc(h.id) + "</span>");
}

function hvBatchCell(h) {
  if (h.phiFlag) return badge(t("hv.phiHold"), "danger", { icon: "alert", plain: true });
  return h.batch ? '<span class="mono small">' + esc(h.batch) + "</span>" : badge(t("st.pending"), "warning", { plain: true });
}

function hvDateCell(h) {
  return dateCell(h.date);
}

function hvQtyCell(h) {
  return kgCell(h.qty);
}

function hvRejectCell(h) {
  return '<span class="num small">' + fmtNum(h.reject) + " kg</span>";
}

function hvFilter(h) {
  return h.phiFlag ? "hold pending" : h.batch ? "batched" : "pending";
}

function hbRow(hb) {
  const pb = hb.product ? byId(SA.db.productBatches, hb.product) : null;
  return "<tr><td class=\"mono small strong\">" + esc(hb.id) + "</td><td>" + dateCell(hb.date) + '</td><td class="r num">' + hb.records.length + '</td><td class="r">' + kgCell(hb.qty) + "</td><td>" + (pb ? '<a class="mono small" href="#t-batches">' + esc(pb.id) + "</a>" : btn(t("hv.toProduct"), { size: "sm", icon: "qr", act: "hbToProduct", arg: hb.id })) + "</td></tr>";
}

function renderHarvest() {
  const list = SA.db.harvests.slice().reverse();
  const total = sumBy(list, "qty");
  const unbatched = list.filter(isUnbatched);
  const gradeA = sumBy(list, "gradeA");
  const head = pageHead({ title: esc(t("hv.title")), desc: esc(t("hv.desc")), meta: codeChip("66-PUC-SR0012-00047") + "<span>" + esc(tx(seasonById("S2").name)) + "</span>", actions: btn(t("hv.estimate"), { icon: "edit", act: "nav", arg: "t-season--S2" }) + btn(t("hv.createBatch"), { variant: "primary", icon: "layers", act: "hvCreateBatch" }) });
  const k = kpiRow([
    { label: t("hv.k.records"), value: fmtNum(list.length), icon: "basket" },
    { label: t("hv.k.qty"), value: fmtNum(total / 1000, 1), unit: t("u.ton"), icon: "package", hint: t("db.vsEstimate", { p: fmtPct((total / seasonById("S2").estimate) * 100) }) },
    { label: t("hv.k.unbatched"), value: fmtNum(unbatched.length), icon: "layers", hint: unbatched.some(isPhi) ? "1 " + t("hv.phiHold").toLowerCase() : "" },
    { label: t("hv.k.gradeA"), value: fmtPct((gradeA / total) * 100), icon: "sparkles" }
  ], 4);
  const cols = [
    { label: t("c.household"), render: hvHouseholdCell, searchValue: hvSearch },
    { label: t("c.date"), render: hvDateCell, search: false },
    { label: t("c.quantity"), render: hvQtyCell, cls: "r", search: false },
    { label: t("hv.col.grade"), render: hvGradeCell, cls: "hide-lg", search: false },
    { label: t("hv.col.reject"), render: hvRejectCell, cls: "r", search: false },
    { label: t("hv.col.batch"), render: hvBatchCell, searchValue: hvBatchSearch }
  ];
  const chips = [{ value: "all", label: t("c.all"), count: list.length }, { value: "pending", label: t("st.pending"), count: unbatched.length }, { value: "hold", label: t("hv.phiHold"), count: list.filter(isPhi).length }, { value: "batched", label: t("hv.batches"), count: list.length - unbatched.length }];
  const recs = card({ title: esc(t("hv.records")), raw: toolbar({ tableId: "tbl-hv", chips: chips }) + table({ id: "tbl-hv", cols: cols, rows: list, filterKey: hvFilter, selectable: true, rowCls: hvRowCls }) });
  const batches = card({ title: esc(t("hv.batches")), raw: '<div class="table-wrap"><table class="table dense"><thead><tr><th>' + esc(t("c.code")) + "</th><th>" + esc(t("c.date")) + '</th><th class="r">#</th><th class="r">' + esc(t("c.quantity")) + "</th><th>" + esc(t("bt.col.product")) + "</th></tr></thead><tbody>" + SA.db.harvestBatches.slice().reverse().map(hbRow).join("") + "</tbody></table></div>" });
  const phi = list.some(isPhi) ? '<div class="mb-lg">' + alertBox("danger", esc(t("db.t.phi")), esc(t("hv.phiBlock")), btn(t("nav.logs"), { size: "sm", act: "nav", arg: "t-logs" })) + "</div>" : "";
  return '<div class="page">' + head + phi + k + recs + '<div class="mt-lg">' + batches + "</div></div>";
}

function hvRowCls(h) {
  return h.phiFlag ? "crit" : "";
}

function hvSearch(h) {
  return hhName(h.household) + " " + h.id;
}

function hvBatchSearch(h) {
  return h.batch || "";
}

function isUnbatched(h) {
  return !h.batch;
}

function isPhi(h) {
  return h.phiFlag;
}

function actHvCreateBatch() {
  const ready = SA.db.harvests.filter(isReadyForBatch);
  if (!ready.length) {
    toast(t("hv.phiBlock"), "", "warning");
    return;
  }
  const id = "HB-2612-" + pad(SA.db.harvestBatches.length + 1, 2);
  const hb = { id: id, ga: "GA2", season: "S2", date: SA.today, records: [], qty: 0, product: null };
  for (const h of ready) {
    h.batch = id;
    hb.records.push(h.id);
    hb.qty += h.qty;
  }
  SA.db.harvestBatches.push(hb);
  toast(t("hv.batchCreated", { id: id }), fmtKg(hb.qty));
  rerender();
}

function isReadyForBatch(h) {
  return !h.batch && !h.phiFlag;
}

function actHbToProduct(id) {
  const hb = byId(SA.db.harvestBatches, id);
  const pid = "LSP-66PH-" + hb.date.replace(/-/g, "").slice(2) + "-" + pad(SA.db.productBatches.length + 1, 2);
  SA.db.productBatches.push({ id: pid, harvestBatch: hb.id, ga: hb.ga, season: hb.season, date: hb.date, product: { vi: "Sầu riêng Monthong tươi", en: "Fresh Monthong durian", zh: "新鲜金枕榴莲" }, qty: hb.qty, qr: true, printed: false, sync: "pending", ministryRef: null, sold: "inStock", scans: 0 });
  hb.product = pid;
  toast(t("hv.productCreated"), pid);
  rerender();
}

function btCodeCell(pb) {
  return '<div class="cell-main mono" style="font-size:12.5px">' + esc(pb.id) + '</div><div class="cell-sub">' + esc(tx(pb.product)) + "</div>";
}

function btQrCell(pb) {
  if (!pb.qr) return btn(t("bt.generateQr"), { size: "sm", icon: "qr", act: "btGenQr", arg: pb.id });
  return pb.printed ? badge(t("bt.printed"), "success", { plain: true }) : badge(t("bt.notPrinted"), "warning", { plain: true });
}

function btSyncCell(pb) {
  return stBadge(pb.sync) + (pb.sync === "failed" ? " " + iconBtn("refresh", "btRetry", pb.id, t("bt.retry"), { size: "sm" }) : "");
}

function btSaleCell(pb) {
  return stBadge(pb.sold);
}

function btScansCell(pb) {
  return '<span class="num">' + fmtNum(pb.scans) + "</span>";
}

function btQtyCell(pb) {
  return kgCell(pb.qty);
}

function btDateCell(pb) {
  return dateCell(pb.date);
}

function renderBatches() {
  const list = SA.db.productBatches.slice().reverse();
  const head = pageHead({ title: esc(t("bt.title")), desc: esc(t("bt.desc")), actions: btn(t("bt.print"), { icon: "printer", act: "btPrint", arg: list[0].id }) });
  const k = kpiRow([
    { label: t("bt.k.batches"), value: fmtNum(list.length), icon: "qr" },
    { label: t("bt.k.synced"), value: fmtNum(countBy(list, "sync", "synced")) + '<span class="unit">/ ' + list.length + "</span>", icon: "shieldCheck" },
    { label: t("bt.k.scans"), value: fmtNum(sumBy(list, "scans")), icon: "eye", delta: 24, vs: t("c.vs.lastWeek") },
    { label: t("bt.k.failed"), value: fmtNum(countBy(list, "sync", "failed")), icon: "alert", hint: "401 invalid_client" }
  ], 4);
  const cols = [
    { label: t("c.code"), render: btCodeCell, searchValue: btSearch },
    { label: t("c.date"), render: btDateCell, search: false },
    { label: t("c.quantity"), render: btQtyCell, cls: "r", search: false },
    { label: t("bt.col.qr"), render: btQrCell, search: false },
    { label: t("bt.col.sync"), render: btSyncCell, search: false },
    { label: t("bt.col.sale"), render: btSaleCell, search: false },
    { label: t("bt.col.scans"), render: btScansCell, cls: "r", search: false }
  ];
  const chips = [{ value: "all", label: t("c.all"), count: list.length }, { value: "failed", label: t("st.failed"), count: countBy(list, "sync", "failed") }, { value: "pending", label: t("st.pending"), count: countBy(list, "sync", "pending") }, { value: "synced", label: t("st.synced"), count: countBy(list, "sync", "synced") }];
  return '<div class="page">' + head + k + card({ raw: toolbar({ tableId: "tbl-bt", chips: chips }) + table({ id: "tbl-bt", cols: cols, rows: list, rowAct: "btOpen", filterKey: "sync", rowCls: btRowCls }) }) + "</div>";
}

function btRowCls(pb) {
  return pb.sync === "failed" ? "crit" : "";
}

function btSearch(pb) {
  return pb.id + " " + pb.harvestBatch + " " + (pb.ministryRef || "");
}

function journeyStep(ic, title, sub) {
  return '<div style="display:flex;gap:8px;padding:8px 0;border-bottom:1px solid #eee"><div style="width:22px;height:22px;border-radius:50%;background:#e3f9f0;color:#047a53;display:grid;place-items:center;flex:none">' + icon(ic, 12) + '</div><div><div style="font-weight:600">' + esc(title) + '</div><div style="color:#666;font-size:11px">' + esc(sub) + "</div></div></div>";
}

function tracePhone(pb) {
  const approved = SA.db.logs.filter(isApprovedS2).length;
  return '<div class="phone"><div class="phone-screen"><div style="background:#0a0a0a;color:#fff;padding:14px"><div style="display:flex;gap:6px;align-items:center;font-size:11px;opacity:.8">' + brandMark(14) + ' Smartagri Trace</div><div style="font-size:15px;font-weight:700;margin-top:8px">' + esc(tx(pb.product)) + '</div><div style="font-size:11px;opacity:.8;margin-top:2px">HTX Nông nghiệp Thuận Phát</div></div>' + photo(pb.id, "", "fruit").replace('class="photo"', 'class="photo" style="border-radius:0;border:0"') + '<div style="padding:4px 12px;overflow:hidden">' + journeyStep("pin", t("bt.j.area"), "66-PUC-SR0012-00047 · Đắk Lắk") + journeyStep("clipboard", t("bt.j.logs", { n: approved }), tx(seasonById("S2").name)) + journeyStep("basket", t("bt.j.harvest"), fmtDate(pb.date)) + journeyStep("package", t("bt.j.purchase"), fmtDate(pb.date)) + (pb.sold === "sold" ? journeyStep("truck", t("bt.j.ship"), fmtDate(addDays(pb.date, 1))) : "") + "</div></div></div>";
}

function isApprovedS2(l) {
  return l.season === "S2" && l.status === "approved";
}

function actBtOpen(id) {
  const pb = byId(SA.db.productBatches, id);
  const url = "trace.smartagri.vn/p/" + pb.id;
  const left = '<div class="stack"><div class="row" style="gap:16px;align-items:flex-start"><div class="qr" style="width:150px">' + qrSvg(pb.id, 128) + '</div><div class="stack-sm grow">' + kv([[t("c.code"), codeChip(pb.id)], [t("hv.col.batch"), '<span class="mono small">' + esc(pb.harvestBatch) + "</span>"], [t("c.growingArea"), codeChip(gaCode(pb.ga))], [t("c.quantity"), kgCell(pb.qty)], [t("bt.ministryRef"), pb.ministryRef ? '<span class="mono small">' + esc(pb.ministryRef) + "</span>" : "—"], [t("bt.col.sync"), btSyncCell(pb)]]) + '</div></div><div class="code-chip" style="justify-content:space-between;width:100%">' + esc(url) + '<button type="button" data-act="copy" data-arg="https://' + esc(url) + '" aria-label="' + esc(t("c.copy")) + '" title="' + esc(t("c.copy")) + '">' + icon("copy", 12) + "</button></div>" + (pb.sync === "failed" ? alertBox("danger", "401 invalid_client", esc(t("bt.retried")), btn(t("bt.retry"), { size: "sm", act: "btRetry", arg: pb.id })) : "") + "</div>";
  const body = '<div class="grid g-aside" style="gap:24px">' + left + '<div><div class="field-label mb-md">' + esc(t("bt.publicPage")) + "</div>" + tracePhone(pb) + "</div></div>";
  openDrawer(drawerShell(esc(tx(pb.product)), '<span class="mono">' + esc(pb.id) + "</span>", body, btn(t("bt.print"), { icon: "printer", act: "btPrint", arg: pb.id }) + '<a class="btn btn-primary" href="#t-batches">' + icon("external", 16) + "<span>" + esc(t("bt.publicPage")) + "</span></a>"), "lg");
}

function actBtRetry(id) {
  const pb = byId(SA.db.productBatches, id);
  pb.sync = "syncing";
  toast(t("bt.retried"), id, "info");
  closeAllLayers();
  rerender();
}

function actBtGenQr(id) {
  const pb = byId(SA.db.productBatches, id);
  pb.qr = true;
  toast(t("hv.productCreated"), id);
  rerender();
}

function labelPreview(pb) {
  let cells = "";
  for (let i = 0; i < 6; i++) cells += '<div style="border:1px dashed #bbb;padding:8px;display:flex;gap:8px;align-items:center;background:#fff;color:#111"><div style="width:64px">' + qrSvg(pb.id, 64) + '</div><div style="font-size:10px;line-height:1.35"><b>' + esc(tx(pb.product)) + '</b><br>HTX Thuận Phát<br><span style="font-family:var(--sa-font-mono)">' + esc(pb.id) + "</span><br>66-PUC-SR0012-00047</div></div>";
  return '<div style="background:var(--sa-surface-sunken);padding:16px;border-radius:8px"><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;max-width:460px;margin:0 auto">' + cells + "</div></div>";
}

function actBtPrint(id) {
  const pb = byId(SA.db.productBatches, id);
  const body = '<div class="form-grid mb-lg">' + field(t("bt.labels"), inputEl({ id: "pr-n", type: "number", value: Math.ceil(pb.qty / 12) })) + field(t("bt.labelSize"), selectEl({ id: "pr-size", options: ["50 × 30 mm", "70 × 40 mm", "A4 — 12 tem"], value: "70 × 40 mm" })) + "</div>" + labelPreview(pb);
  openModal(modalShell(esc(t("bt.printTitle", { id: pb.id })), "", body, btn(t("c.cancel"), { act: "closeOverlay", arg: "modal" }) + btn(t("c.print"), { variant: "primary", icon: "printer", act: "btPrintDone", arg: id })), "lg");
}

function actBtPrintDone(id) {
  const pb = byId(SA.db.productBatches, id);
  pb.printed = true;
  closeLayer("modal");
  toast(t("bt.printed.ok"), id);
  rerender();
}

regActs({ hvCreateBatch: actHvCreateBatch, hbToProduct: actHbToProduct, btOpen: actBtOpen, btRetry: actBtRetry, btGenQr: actBtGenQr, btPrint: actBtPrint, btPrintDone: actBtPrintDone });

route("t-harvest", { scope: "tenant", roles: ["admin", "officer", "accountant"], perm: "farm.harvest.read", render: renderHarvest });
route("t-batches", { scope: "tenant", roles: ["admin", "officer"], perm: "trace.batches.read", render: renderBatches });
