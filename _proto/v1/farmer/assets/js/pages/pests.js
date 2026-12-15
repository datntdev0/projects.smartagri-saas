i18nAdd({
  "ps.title": ["Sâu bệnh", "Pests and diseases", "病虫害"],
  "ps.alerts": ["Cảnh báo từ HTX", "Co-op alerts", "合作社预警"],
  "ps.mine": ["Tôi đã báo", "My reports", "我的上报"],
  "ps.guide": ["Nhận biết và xử lý", "Identify and treat", "识别与处理"],
  "ps.new": ["Báo sâu bệnh", "Report a pest", "上报病虫害"],
  "ps.todo": ["Việc cần làm", "What to do", "需完成的工作"],
  "ps.chart": ["Số ruồi bẫy được ở vùng Phước Hoà", "Fruit flies trapped in Phuoc Hoa", "Phuoc Hoa 区诱捕果蝇数"],
  "ps.chartSub": ["Mỗi đợt kiểm tra cách nhau 14 ngày. Ngưỡng cảnh báo là 20 con.", "Surveys are 14 days apart. The alert threshold is 20 flies.", "每 14 天监测一次，预警阈值为 20 只。"],
  "ps.under": ["Dưới ngưỡng", "Below threshold", "低于阈值"],
  "ps.over": ["Vượt ngưỡng", "Above threshold", "超过阈值"],
  "ps.flies": ["Ngày {d}: {n} con", "{d}: {n} flies", "{d}：{n} 只"],
  "ps.signs": ["Dấu hiệu", "Signs", "症状"],
  "ps.do": ["Cách xử lý", "What to do", "处理方法"],
  "ps.when": ["Hay gặp khi", "Common during", "多发时期"],
  "ps.inputs": ["Thuốc được phép dùng", "Approved products", "许可农药"],
  "ps.noSpray": ["Không cần phun thuốc. Bẫy và vệ sinh vườn là đủ.", "No spraying needed. Traps and a clean garden are enough.", "无需喷药，诱捕与清园即可。"],
  "ps.drawn": ["Hình vẽ minh hoạ", "Illustration", "示意图"],
  "ps.mango": ["Ảnh minh hoạ trên cây xoài", "Photo shows a mango tree", "图示为芒果树"],
  "ps.photo": ["Chụp chỗ bị bệnh", "Photograph the problem", "拍摄病虫害部位"],
  "ps.photoHint": ["Chụp gần một ảnh, chụp cả cây một ảnh.", "One close-up and one of the whole tree.", "近景一张，整株一张。"],
  "ps.looks": ["Giống bệnh nào nhất?", "What does it look like?", "最像哪一种？"],
  "ps.unsure": ["Không rõ", "Not sure", "不确定"],
  "ps.level": ["Nặng cỡ nào?", "How bad is it?", "严重程度"],
  "ps.l.low": ["Vài cây", "A few trees", "少数几株"],
  "ps.l.medium": ["Nhiều cây", "Many trees", "较多"],
  "ps.l.high": ["Gần cả vườn", "Most trees", "几乎全园"],
  "ps.trees": ["Số cây bị", "Trees affected", "受害株数"],
  "ps.needTrees": ["Nhập số cây bị, ít nhất 1 cây", "Enter at least 1 affected tree", "请输入至少 1 株"],
  "ps.send": ["Gửi cho kỹ thuật", "Send to the officer", "发送给技术员"],
  "ps.sent": ["Đã gửi báo cáo", "Report sent", "上报已发送"],
  "ps.saved": ["Đã lưu báo cáo trên điện thoại", "Report saved on your phone", "上报已保存在手机"],
  "ps.sentText": ["Cán bộ {n} thường trả lời trong 2 giờ.", "{n} usually replies within 2 hours.", "{n} 通常在 2 小时内回复。"],
  "ps.s.sent": ["Đang chờ trả lời", "Waiting for a reply", "等待回复"],
  "ps.s.syncing": ["Đang gửi", "Sending", "发送中"],
  "ps.s.answered": ["Đã trả lời", "Answered", "已回复"],
  "ps.s.queued": ["Chờ gửi", "Waiting to send", "待发送"],
  "ps.reply": ["Trả lời của cán bộ kỹ thuật", "Officer's reply", "技术员回复"],
  "ps.logSpray": ["Ghi phun thuốc", "Log spraying", "记录喷药"]
});

SA.pestTone = { sent: "info", answered: "success", queued: "warning" };

function pestImg(guide) {
  return guide.photo ? pic(guide.photo) : cankerArt();
}

function guideCard(g) {
  return `<button type="button" class="guide-card" data-act="goto" data-arg="pest-guide--${g.id}"><span class="guide-img">${pestImg(g)}</span><span class="guide-name">${esc(tx(g.name))}</span><span class="guide-when">${esc(tx(g.when))}</span></button>`;
}

function alertCard(a) {
  const left = a.steps.length - a.doneSteps.length;
  return `<button type="button" class="alert-card" data-act="goto" data-arg="pest-alert--${a.id}">${pic(a.photo)}<span class="ac-body">${badge(left ? t("pl.n", { n: left }) : t("hm.done"), left ? "danger" : "success", { icon: left ? "alert" : "check", plain: true })}<span class="lr-title">${esc(tx(a.title))}</span><span class="lr-sub">${esc(fmtDate(a.date))}</span></span></button>`;
}

function reportRow(r) {
  return listRow({ act: "goto", arg: "pest--" + r.id, chev: false, lead: r.photos.length ? thumb(r.photos[0]) : roundIcon("bug"), title: esc(r.pest ? pestName(r.pest) : t("ps.unsure")), sub: `${esc(plotName(r.plot))}, ${esc(fmtDayMonth(r.at))}`, end: badge(t("ps.s." + r.status), SA.pestTone[r.status], { plain: true }) });
}

function renderPests() {
  const body = `<div class="stack loose"><div class="split even"><div>${section(t("ps.alerts"), SA.farm.alerts.map(alertCard).join(""))}</div><div>${section(t("ps.mine"), listCard(SA.farm.reports.map(reportRow)))}</div></div>${section(t("ps.guide"), `<div class="guide-grid">${SA.farm.guides.map(guideCard).join("")}</div>`)}</div>`;
  return page({ nav: "pests", title: esc(t("ps.title")), back: "home", body: body, dock: btn(esc(t("ps.new")), { variant: "primary", icon: "camera", act: "goto", arg: "pest-new" }) });
}

function flyBar(r, i, all) {
  const on = SA.flyOn === i;
  const last = SA.flyOn === undefined && i === all.length - 1;
  return `<button type="button" class="bar-col${r.flies > 20 ? " over" : ""}${on || last ? " on" : ""}" data-act="flyBar" data-arg="${i}" aria-pressed="${on}" aria-label="${esc(t("ps.flies", { d: fmtDayMonth(r.date), n: r.flies }))}"><span class="bar-val">${on || last ? r.flies : ""}</span><span class="bar-fill" style="height:${r.flies * 4}px"></span></button>`;
}

function flyChart() {
  const rounds = filterBy(SA.db.surveyRounds, "ga", "GA2");
  const end = rounds[rounds.length - 1];
  const pick = SA.flyOn === undefined ? end : rounds[SA.flyOn];
  const keys = [{ label: t("ps.under"), color: "var(--viz-1)" }, { label: t("ps.over"), color: "var(--viz-3)" }];
  return `<div class="card stack tight"><h3>${esc(t("ps.chart"))}</h3><p class="small mute">${esc(t("ps.chartSub"))}</p><div class="fly-chart"><div class="bars">${rounds.map(flyBar).join("")}</div><i class="threshold"><span>20</span></i></div><div class="axis-x"><span>${esc(fmtDayMonth(rounds[0].date))}</span><span>${esc(fmtDayMonth(end.date))}</span></div>${legend(keys)}<p class="small strong" aria-live="polite">${esc(t("ps.flies", { d: fmtDayMonth(pick.date), n: pick.flies }))}</p></div>`;
}

function actFlyBar(i) {
  SA.flyOn = Number(i);
  rerender();
}

function alertSteps(a) {
  let html = "";
  for (let i = 0; i < a.steps.length; i++) {
    const on = a.doneSteps.indexOf(i) >= 0;
    html += `<button type="button" class="check-row${on ? " on" : ""}" role="checkbox" aria-checked="${on}" data-act="alertStep" data-arg="${a.id}|${i}"><span class="cbox">${on ? icon("check", 20) : ""}</span><span>${esc(tx(a.steps[i]))}</span></button>`;
  }
  return html;
}

function renderPestAlert(id) {
  const a = byId(SA.farm.alerts, id);
  if (!a) return missingPage("pests");
  const body = `<div class="split"><div class="stack"><div class="banner-img">${pic(a.photo)}</div><div><h2>${esc(tx(a.title))}</h2><p class="small mute">${esc(fmtDate(a.date))}</p></div><p>${esc(tx(a.text))}</p>${section(t("ps.todo"), `<div class="card list">${alertSteps(a)}</div>`)}</div><div class="stack">${flyChart()}</div></div>`;
  return page({ nav: "pests", title: esc(t("ps.alerts")), back: "pests", body: body, dock: btn(esc(t("ps.guide")), { icon: "book", act: "goto", arg: "pest-guide--" + a.pest }) });
}

function actAlertStep(arg) {
  const p = arg.split("|");
  toggleIn(byId(SA.farm.alerts, p[0]).doneSteps, Number(p[1]));
  rerender();
}

function guideInput(id) {
  const inp = inputById(id);
  return listRow({ title: esc(inp.name), sub: `${esc(inp.ai)}<br>${esc(t("ln.phi", { n: inp.phi }))}` });
}

function guideCaption(g) {
  if (!g.photo) return t("ps.drawn");
  return g.photo === "anthracnose" ? t("ps.mango") : "";
}

function renderPestGuide(id) {
  const g = byId(SA.farm.guides, id);
  if (!g) return missingPage("pests");
  const cap = guideCaption(g);
  const inputs = g.inputs.length ? listCard(g.inputs.map(guideInput)) : alertBox("success", esc(t("ps.noSpray")), "");
  const body = `<div class="split"><div class="stack"><figure class="banner-img">${pestImg(g)}${cap ? `<figcaption>${esc(cap)}</figcaption>` : ""}</figure><p class="small mute"><i>${esc(g.latin)}</i></p>${section(t("ps.when"), `<p>${esc(tx(g.when))}</p>`)}${section(t("ps.signs"), `<ul class="bullets">${g.signs.map(tipItem).join("")}</ul>`)}</div><div class="stack">${section(t("ps.do"), `<ol class="numbered">${g.todo.map(tipItem).join("")}</ol>`)}${section(t("ps.inputs"), inputs)}</div></div>`;
  return page({ nav: "pests", title: esc(tx(g.name)), back: "pests", body: body, dock: btn(esc(t("hm.ask")), { icon: "message", act: "goto", arg: "chat" }) + btn(esc(t("ps.new")), { variant: "primary", icon: "camera", act: "goto", arg: "pest-new" }) });
}

function renderPest(id) {
  const r = byId(SA.farm.reports, id);
  if (!r) return missingPage("pests");
  const officer = SA.farm.officer.name;
  const answer = r.reply ? section(t("ps.reply"), `<div class="officer-note ok">${avatar(officer)}<div class="grow"><p class="strong">${esc(officer)}</p><p>${esc(tx(r.reply))}</p><p class="tiny mute">${esc(fmtWhen(r.replyAt))}</p></div></div>`) : alertBox("info", esc(t("ps.s." + r.status)), esc(r.status === "queued" ? t("ln.okSavedText") : t("ps.sentText", { n: officer })));
  const info = facts([[t("lg.where"), esc(plotName(r.plot))], [t("ps.level"), esc(t("ps.l." + r.level))], [t("ps.trees"), fmtNum(r.trees)], [t("lg.when"), esc(fmtWhen(r.at))]]);
  const body = `<div class="stack">${answer}<div class="card stack">${info}${tx(r.note) ? `<p>${esc(tx(r.note))}</p>` : ""}</div>${r.photos.length ? section(t("lg.photos"), photoStrip(r.photos)) : ""}</div>`;
  return page({ nav: "pests", title: esc(r.pest ? pestName(r.pest) : t("ps.unsure")), sub: esc(r.id), back: "pests", narrow: true, body: body, dock: btn(esc(t("hm.ask")), { icon: "message", act: "goto", arg: "chat" }) + (r.reply ? btn(esc(t("ps.logSpray")), { variant: "primary", act: "goto", arg: "log-new--" + r.plot }) : "") });
}

function looksLike(g) {
  const on = SA.report.pest === g.id;
  return `<button type="button" class="guide-card${on ? " on" : ""}" aria-pressed="${on}" data-act="reportPest" data-arg="${g.id}"><span class="guide-img">${pestImg(g)}</span><span class="guide-name">${esc(tx(g.name))}</span></button>`;
}

function startReport() {
  SA.report = { plot: "TD-017", pest: "", level: "low", photos: [] };
  SA.form = { trees: 5, note: "" };
}

function renderPestNew() {
  if (!SA.report) startReport();
  const r = SA.report;
  const levels = [{ id: "low", label: t("ps.l.low") }, { id: "medium", label: t("ps.l.medium") }, { id: "high", label: t("ps.l.high") }];
  const left = `<div class="card stack">${field(t("lg.where"), selectEl({ id: "r-plot", value: r.plot, options: SA.farm.plots.map(plotOption), change: "reportPlot" }))}<div class="sec"><h2>${esc(t("ps.photo"))}</h2><p class="small mute">${esc(t("ps.photoHint"))}</p>${photoStrip(r.photos, { remove: "dropReportPhoto", add: photoAdder("reportCamera") })}</div></div>${section(t("ps.looks"), `<div class="guide-grid">${SA.farm.guides.map(looksLike).join("")}</div><div>${chipBtn(t("ps.unsure"), !r.pest, "reportPest", "")}</div>`)}`;
  const right = `<div class="card stack"><div class="sec"><h3>${esc(t("ps.level"))}</h3>${segGroup(levels, r.level, "reportLevel")}</div><div class="field"><label for="st-trees">${esc(t("ps.trees"))}</label>${stepper("trees", { step: 1, unit: t("u.trees"), label: t("ps.trees"), max: plotById(r.plot).trees })}</div>${voiceNote()}</div>`;
  return page({ bare: true, title: esc(t("ps.new")), back: "pests", close: true, body: `<div class="split"><div class="stack">${left}</div><div>${right}</div></div>`, dock: bound("reportSend", "dock-bind") });
}

function bindReportSend() {
  if (!SA.report) return "";
  const empty = !parseAmount(SA.form.trees);
  return (empty ? `<p class="small mute center">${esc(t("ps.needTrees"))}</p>` : "") + btn(esc(t("ps.send")), { variant: "primary", icon: "send", act: "sendReport", disabled: empty, block: true });
}

function changeReportPlot(value) {
  SA.report.plot = value;
  SA.form.trees = Math.min(parseAmount(SA.form.trees), plotById(value).trees);
  rerender();
}

function actReportPest(id) {
  SA.report.pest = id || "";
  rerender();
}

function actReportLevel(id) {
  SA.report.level = id;
  rerender();
}

function actReportCamera() {
  openCameraFor(SA.report.photos, ["leaves", "tree-tall", "fruit-on-tree"]);
}

function actDropReportPhoto(i) {
  SA.report.photos.splice(Number(i), 1);
  rerender();
}

function actSendReport() {
  const r = SA.report;
  const id = "BC-2612-" + nextSeq();
  SA.farm.reports.unshift({ id: id, pest: r.pest, plot: r.plot, at: nowIso(), level: r.level, trees: Math.round(parseAmount(SA.form.trees)), photos: r.photos, status: saveStatus("sent"), sentStatus: "sent", note: SA.form.note, reply: null });
  SA.report = null;
  if (SA.state.offline) toast(t("ps.saved"), t("ln.okSavedText"));
  else toast(t("ps.sent"), t("ps.sentText", { n: SA.farm.officer.name }));
  swap("pest", id);
}

regBinds({ reportSend: bindReportSend });
route("pests", { render: renderPests });
route("pest-alert", { render: renderPestAlert });
route("pest-guide", { render: renderPestGuide });
route("pest", { render: renderPest });
route("pest-new", { render: renderPestNew });
regActs({ flyBar: actFlyBar, alertStep: actAlertStep, reportPest: actReportPest, reportLevel: actReportLevel, reportCamera: actReportCamera, dropReportPhoto: actDropReportPhoto, sendReport: actSendReport });
regChanges({ reportPlot: changeReportPlot });
