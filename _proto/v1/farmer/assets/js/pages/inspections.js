i18nAdd({
  "rs.title": ["Kết quả kiểm tra", "Inspection results", "检查结果"],
  "rs.ok": ["Đạt", "Passed", "合格"],
  "rs.open": ["{n} việc phải sửa", "{n} to fix", "{n} 项待整改"],
  "rs.f.follow": ["Cần xem lại", "To re-check", "待复查"],
  "rs.f.open": ["Đang khắc phục", "Being fixed", "整改中"],
  "rs.f.ok": ["Đạt", "Passed", "合格"],
  "rs.none": ["Không có biên bản nào ở mục này", "No inspections in this view", "此视图没有检查记录"],
  "rs.noneText": ["Bấm Kiểm tra để ghi một lần kiểm tra mới.", "Press Inspect to record a new one.", "点击检查以新建记录。"],
  "audit.title": ["Kiểm tra vườn", "Inspect garden", "果园检查"],
  "audit.ok": ["Đạt", "Pass", "合格"],
  "audit.bad": ["Chưa đạt", "Fail", "不合格"],
  "audit.na": ["Không có", "N/A", "不适用"],
  "audit.count": ["Đã xem {a}/{b} mục", "{a} of {b} items checked", "已检查 {a}/{b} 项"],
  "audit.needPhoto": ["Mục chưa đạt cần có ảnh: {n}", "Failed items need a photo: {n}", "不合格项需附照片：{n}"],
  "audit.level": ["Mức độ", "Severity", "严重程度"],
  "audit.due": ["Hạn khắc phục", "Fix by", "整改期限"],
  "audit.days": ["{n} ngày", "{n} days", "{n} 天"],
  "audit.what": ["Cần hộ làm gì?", "What should the household do?", "农户需要做什么？"],
  "audit.whatPh": ["Ví dụ: gom trái rụng ở hai hàng cuối", "E.g. collect fallen fruit in the last two rows", "例如：清理末两行落果"],
  "audit.lastLog": ["Nhật ký gần nhất: {w}, {d}", "Latest log: {w}, {d}", "最近日志：{w}，{d}"],
  "audit.noLog": ["Hộ chưa ghi nhật ký nào trong 2 tuần qua", "The household has not logged anything in 2 weeks", "农户近两周没有日志"],
  "audit.trapsHere": ["Vườn có {n} bẫy", "{n} traps in this garden", "园内有 {n} 个诱捕器"],
  "audit.far": ["Bạn còn cách vườn {d}. Vào vườn rồi hãy kiểm tra.", "You are still {d} from the garden. Go there before you start.", "距果园还有 {d}，请到达后再检查。"],
  "audit.review": ["Xem lại", "Review", "核对"],
  "audit.pass": ["Vườn đạt yêu cầu", "The garden passes", "果园合格"],
  "audit.passText": ["Lần kiểm tra sau: {d}.", "Next inspection: {d}.", "下次检查：{d}。"],
  "audit.fail": ["Còn {n} việc phải khắc phục", "{n} things to fix", "有 {n} 项需整改"],
  "audit.failText": ["Hộ sẽ nhận được danh sách việc và hạn làm xong.", "The household will receive the list with deadlines.", "农户将收到整改清单与期限。"],
  "audit.present": ["Ai có mặt khi kiểm tra?", "Who was present?", "检查时谁在场？"],
  "audit.save": ["Lưu biên bản", "Save inspection", "保存检查记录"],
  "audit.notice": ["Cán bộ đã kiểm tra vườn", "Your garden was inspected", "您的果园已检查"],
  "in.title": ["Biên bản kiểm tra", "Inspection record", "检查记录"],
  "in.by": ["Người kiểm tra", "Inspector", "检查人"],
  "in.at": ["Thời gian", "Time", "时间"],
  "in.present": ["Người có mặt", "Present", "在场人员"],
  "in.code": ["Mã biên bản", "Record code", "记录编号"],
  "in.issues": ["Việc phải khắc phục", "Things to fix", "整改事项"],
  "in.items": ["Các mục đã kiểm tra", "Checked items", "检查项目"],
  "in.before": ["Khi kiểm tra", "At inspection", "检查时"],
  "in.after": ["Sau khi khắc phục", "After the fix", "整改后"],
  "in.confirm": ["Xác nhận đã khắc phục", "Confirm the fix", "确认已整改"],
  "in.extend": ["Chưa xong, hẹn lại 7 ngày", "Not done, give 7 more days", "未完成，延期 7 天"],
  "in.report": ["Chụp ảnh báo đã làm xong", "Photograph and report it done", "拍照报告已完成"],
  "in.reported": ["Đã báo cho cán bộ", "The officer has been told", "已通知技术员"],
  "in.closed": ["Đã xác nhận khắc phục", "Fix confirmed", "已确认整改"],
  "in.extended": ["Đã hẹn lại ngày {d}", "New deadline {d}", "新期限 {d}"],
  "in.needPhoto": ["Cần ít nhất 1 ảnh", "At least 1 photo is needed", "至少需要 1 张照片"],
  "in.fixTitle": ["Hộ {n} báo đã khắc phục", "{n} reports a fix", "{n} 户报告已整改"]
});

SA.resultView = "follow";
SA.answerIcon = { ok: "check", bad: "x", na: "minus" };
SA.answerTone = { ok: "success", bad: "danger", na: "" };
SA.resultTests = { follow: needsFollowUp, open: hasOpenIssues, ok: isPassed, all: Boolean };

function isPassed(inspection) {
  return !inspection.issues.length;
}

function verdictText(inspection) {
  const n = openIssues(inspection).length;
  if (n) return t("audit.fail", { n: n });
  return t(isPassed(inspection) ? "audit.pass" : "is.closed");
}

function resultRow(inspection) {
  const issue = inspection.issues.filter(isIssueOpen)[0];
  const n = openIssues(inspection).length;
  const lead = tileIcon(issue ? "wrench" : "inspection", 48, issue ? (issue.state === "reported" ? "info" : "warning") : "");
  const end = issue ? dueBadge(issue.due) : badge(t("rs.ok"), "success", { icon: "check", plain: true });
  const what = issue ? `<br>${esc(checkTrouble(issue.key))}${n > 1 ? ` +${n - 1}` : ""}, ${esc(t("is." + issue.state).toLowerCase())}` : "";
  return listRow({ act: "goto", arg: "inspection--" + inspection.id, lead: lead, title: esc(siteHousehold(inspection.plot).head), sub: `${esc(sitePlace(inspection.plot))} · ${esc(fmtDayMonth(inspection.at))}${what}`, end: end, chev: false });
}

function resultChip(id) {
  return { id: id, label: t(id === "all" ? "c.all" : "rs.f." + id), count: SA.field.inspections.filter(SA.resultTests[id]).length };
}

function renderResults() {
  const list = SA.field.inspections.filter(SA.resultTests[SA.resultView]);
  const rows = list.length ? listCard(list.map(resultRow), "flow") : emptyState("inspection", t("rs.none"), esc(t("rs.noneText")));
  return page({ nav: "results", title: esc(t("rs.title")), actions: inboxBtn(), body: `<div class="stack">${chipRow(["follow", "open", "ok", "all"].map(resultChip), SA.resultView, "resultView")}${rows}</div>` });
}

function actResultView(id) {
  SA.resultView = id;
  rerender();
}

function startAudit(plotId) {
  SA.audit = { plot: plotId, step: 0, answers: {}, issues: {}, present: "head" };
  SA.form = { note: "" };
}

function auditContext(key) {
  if (key === "traps") return t("audit.trapsHere", { n: trapsOfSite(SA.audit.plot).length });
  if (key !== "logs") return "";
  const log = siteLogs(SA.audit.plot)[0];
  return log ? t("audit.lastLog", { w: workName(log.type).toLowerCase(), d: fmtDayMonth(log.at) }) : t("audit.noLog");
}

function answerBtn(value) {
  const on = SA.audit.answers[this] === value;
  return `<button type="button" class="ans ${value}${on ? " on" : ""}" aria-pressed="${on}" data-act="answer" data-arg="${this}|${value}">${icon(SA.answerIcon[value], 18)}<span>${esc(t("audit." + value))}</span></button>`;
}

function dueOption(days) {
  return { id: `${this}|${days}`, label: t("audit.days", { n: days }) };
}

function levelOption(id) {
  return { id: `${this}|${id}`, label: t("il." + id) };
}

function issueForm(key) {
  const issue = SA.audit.issues[key];
  const noteKey = "n-" + key;
  return `<div class="issue-form"><div class="form-2"><div class="set-field"><p class="small strong">${esc(t("audit.level"))}</p>${segGroup(["light", "heavy"].map(levelOption, key), `${key}|${issue.level}`, "issueLevel")}</div><div class="set-field"><p class="small strong">${esc(t("audit.due"))}</p>${segGroup([3, 7, 14].map(dueOption, key), `${key}|${issue.days}`, "issueDays")}</div></div>${photoStrip(issue.photos, { remove: "dropIssuePhoto", key: key, add: photoAdder("issueCamera", key) })}<div class="field"><label for="fm-${noteKey}">${esc(t("audit.what"))}</label>${noteField(noteKey, t("audit.whatPh"))}</div></div>`;
}

function auditItem(item) {
  const bad = SA.audit.answers[item.id] === "bad";
  const context = auditContext(item.id);
  return `<div class="audit-item${bad ? " bad" : ""}"><p class="strong">${esc(tx(item.name))}</p>${context ? `<p class="small mute">${esc(context)}</p>` : ""}<div class="answers" role="group" aria-label="${esc(tx(item.name))}">${["ok", "bad", "na"].map(answerBtn, item.id).join("")}</div>${bad ? issueForm(item.id) : ""}</div>`;
}

function auditGroup(group) {
  return `<section class="sec"><div class="audit-head">${tileIcon(group.icon, 40)}<h2>${esc(tx(group.name))}</h2></div><div class="card flush">${group.items.map(auditItem).join("")}</div></section>`;
}

function answeredCount() {
  return Object.keys(SA.audit.answers).length;
}

function badKeys() {
  return Object.keys(SA.audit.answers).filter(isBadAnswer);
}

function isBadAnswer(key) {
  return SA.audit.answers[key] === "bad";
}

function lacksPhoto(key) {
  return !SA.audit.issues[key].photos.length;
}

function auditDock() {
  const total = checklistItems().length;
  const bare = badKeys().filter(lacksPhoto).length;
  const ready = answeredCount() === total && !bare;
  const hint = answeredCount() === total && bare ? t("audit.needPhoto", { n: bare }) : t("audit.count", { a: answeredCount(), b: total });
  return `<div class="dock-bind"><p class="small mute center num">${esc(hint)}</p>${btn(esc(t("audit.review")), { variant: "primary", act: "auditStep", arg: "1", disabled: !ready, block: true })}</div>`;
}

function presentOption(id) {
  return { id: id, label: t("pr." + id) };
}

function draftIssueRow(key) {
  const issue = SA.audit.issues[key];
  return listRow({ lead: thumb(issue.photos[0]), title: esc(checkTrouble(key)), sub: esc(SA.form["n-" + key] || ""), end: dueBadge(addDays(SA.today, issue.days)) });
}

function verdictBlock(n) {
  const text = n ? t("audit.failText") : t("audit.passText", { d: fmtDate(addDays(SA.today, SA.field.cycleDays)) });
  return `<div class="verdict ${n ? "no" : "ok"}">${icon(n ? "wrench" : "checkCircle", 40)}<h2>${esc(n ? t("audit.fail", { n: n }) : t("audit.pass"))}</h2><p>${esc(text)}</p></div>`;
}

function auditReview() {
  const bad = badKeys();
  return `<div class="stack">${verdictBlock(bad.length)}${appendRows(t("in.issues"), bad.map(draftIssueRow))}<div class="card stack"><div class="set-field"><h3>${esc(t("audit.present"))}</h3>${segGroup(["head", "family", "none"].map(presentOption), SA.audit.present, "auditPresent")}</div>${voiceNote()}</div></div>`;
}

function siteGpsLine(plotId) {
  const metres = siteDistance(plotId);
  const near = metres <= SA.field.gardenReach;
  return gpsLine(near, near ? t("ln.gpsOk", { g: tx(siteById(plotId).name) }) : t("audit.far", { d: distanceText(metres) }));
}

function renderInspectNew(plotId) {
  if (!siteById(plotId)) return missingPage("sites");
  if (!SA.audit) startAudit(plotId);
  const at = SA.audit.step;
  const checks = `<div class="stack loose">${siteChoice(plotId)}${siteGpsLine(plotId)}<div class="audit-groups">${SA.field.checklist.map(auditGroup).join("")}</div></div>`;
  const save = btn(esc(t("c.back")), { act: "auditStep", arg: "0", cls: "shrink" }) + btn(esc(t("audit.save")), { variant: "primary", icon: "check", act: "saveAudit" });
  return page({ bare: true, title: esc(t("audit.title")), sub: esc(siteHousehold(plotId).head), back: "site--" + plotId, backAct: "leaveForm", close: true, actions: stepDots(at, 2), narrow: at === 1, body: at ? auditReview() : checks, dock: at ? save : auditDock() });
}

function actAnswer(arg) {
  const p = arg.split("|");
  SA.audit.answers[p[0]] = p[1];
  if (p[1] === "bad" && !SA.audit.issues[p[0]]) SA.audit.issues[p[0]] = { level: "light", days: 7, photos: [] };
  rerender();
}

function setIssue(key, patch) {
  Object.assign(SA.audit.issues[key], patch);
  rerender();
}

function actIssueLevel(arg) {
  const p = arg.split("|");
  setIssue(p[0], { level: p[1] });
}

function actIssueDays(arg) {
  const p = arg.split("|");
  setIssue(p[0], { days: Number(p[1]) });
}

SA.issuePhotos = { pests: ["leaves", "tree-tall"], fallen: ["fruit-pile", "orchard-rows"], traps: ["trap"], drain: ["tree-tall", "irrigation"], weeds: ["orchard-rows", "tree-tall"], packaging: ["orchard-rows"], phi: ["fruit-on-tree"] };

function actIssueCamera(key) {
  openCameraFor(SA.audit.issues[key].photos, SA.issuePhotos[key] || ["orchard-rows", "tree-wide"]);
}

function actDropIssuePhoto(arg) {
  const p = arg.split("|");
  SA.audit.issues[p[0]].photos.splice(Number(p[1]), 1);
  rerender();
}

function actAuditStep(step) {
  SA.audit.step = Number(step);
  renderApp(false);
}

function actAuditPresent(id) {
  SA.audit.present = id;
  rerender();
}

function auditIssue(key) {
  const issue = SA.audit.issues[key];
  return { key: key, level: issue.level, due: addDays(SA.today, issue.days), photos: issue.photos, note: SA.form["n-" + key] || "", state: "open" };
}

function actSaveAudit() {
  const a = SA.audit;
  const site = siteById(a.plot);
  const id = fieldSeq("KT");
  const record = { id: id, plot: a.plot, at: nowIso(), by: SA.field.officer.name, present: a.present, answers: a.answers, issues: badKeys().map(auditIssue), note: SA.form.note, status: saveStatus("sent"), sentStatus: "sent" };
  SA.field.inspections.unshift(record);
  tellHousehold(a.plot, { icon: "inspection", tone: record.issues.length ? "warning" : "success", go: "inspection--" + id, title: SA.i18n.dict["audit.notice"], text: verdictText(record) });
  standAt(site.cx, site.cy);
  SA.audit = null;
  swap("field-saved", id);
}

function issueActions(inspection, issue) {
  const arg = `${inspection.id}|${issue.key}`;
  if (!isIssueOpen(issue)) return "";
  if (isOfficer()) return `<div class="btn-row">${btn(esc(t("in.confirm")), { variant: "primary", icon: "camera", act: "fixIssue", arg: arg })}${btn(esc(t("in.extend")), { act: "extendIssue", arg: arg })}</div>`;
  return issue.state === "open" ? btn(esc(t("in.report")), { variant: "primary", icon: "camera", act: "fixIssue", arg: arg, block: true }) : "";
}

function issuePhotos(label, photos) {
  return photos && photos.length ? `<div class="stack tight"><p class="small mute">${esc(label)}</p>${photoStrip(photos)}</div>` : "";
}

function issueCard(issue) {
  const open = isIssueOpen(issue);
  const badges = badge(t("is." + issue.state), SA.issueTone[issue.state], { icon: SA.issueIcon[issue.state], plain: true }) + badge(t("il." + issue.level), issue.level === "heavy" ? "warning" : "", { plain: true }) + (open ? dueBadge(issue.due) : "");
  return `<div class="card stack"><div class="stack tight"><h3>${esc(checkTrouble(issue.key))}</h3><div class="badges">${badges}</div></div>${tx(issue.note) ? `<p>${esc(tx(issue.note))}</p>` : ""}<div class="form-2">${issuePhotos(t("in.before"), issue.photos)}${issuePhotos(t("in.after"), issue.after)}</div>${issueActions(this, issue)}</div>`;
}

function answerRow(item) {
  const value = this.answers[item.id] || "na";
  return `<div class="answer-row"><span class="grow">${esc(tx(item.name))}</span>${badge(t("audit." + value), SA.answerTone[value], { icon: SA.answerIcon[value], plain: true })}</div>`;
}

function renderInspection(id) {
  const it = inspectionById(id);
  if (!it) return missingPage("home");
  const officer = isOfficer();
  const n = openIssues(it).length;
  const head = `<div class="verdict slim ${n ? "no" : "ok"}">${icon(n ? "wrench" : "checkCircle", 34)}<h2>${esc(verdictText(it))}</h2></div>`;
  const issues = it.issues.length ? section(t("in.issues"), `<div class="stack">${it.issues.map(issueCard, it).join("")}</div>`) : "";
  const info = `<div class="card">${facts([[t("in.by"), esc(it.by)], [t("in.at"), esc(fmtWhen(it.at))], [t("in.present"), esc(t("pr." + it.present))], [t("in.code"), codeChip(it.id, { copy: false })]].concat(it.note ? [[t("c.note"), esc(tx(it.note))]] : []))}</div>`;
  const items = section(t("in.items"), `<div class="card review">${checklistItems().map(answerRow, it).join("")}</div>`);
  const place = officer ? siteHousehold(it.plot).head + ", " + tx(siteById(it.plot).name) : tx(siteById(it.plot).name);
  return page({ nav: officer ? "results" : "gardens", title: esc(t("in.title")), sub: esc(place), back: officer ? "results" : "garden--" + it.plot, body: `<div class="split"><div class="stack">${head}${issues}</div><div class="stack">${info}${items}</div></div>` });
}

function issueOf(arg) {
  const p = arg.split("|");
  const inspection = inspectionById(p[0]);
  return { inspection: inspection, issue: inspection.issues.filter(hasIssueKey, p[1])[0] };
}

function hasIssueKey(issue) {
  return issue.key === String(this);
}

function actFixIssue(arg) {
  SA.fixing = arg;
  openCameraFor([], ["young-tree", "orchard-rows", "tree-wide"], finishFix);
}

function finishFix(photos) {
  if (!photos.length) {
    toast(t("in.needPhoto"), "", "warning");
    return;
  }
  const found = issueOf(SA.fixing);
  found.issue.after = photos;
  if (isOfficer()) closeIssue(found);
  else reportIssue(found);
  rerender();
}

function closeIssue(found) {
  const site = siteById(found.inspection.plot);
  found.issue.state = "closed";
  standAt(site.cx, site.cy);
  toast(t("in.closed"), checkTrouble(found.issue.key));
}

function fixNoticeTitle(lang) {
  return fillParams(SA.i18n.dict["in.fixTitle"][lang], { n: SA.farm.shortName });
}

function reportIssue(found) {
  const id = fieldSeq("KP");
  found.issue.state = "reported";
  found.issue.reportedAt = nowIso();
  SA.field.fixes.push({ id: id, plot: found.inspection.plot, inspection: found.inspection.id, key: found.issue.key, photos: found.issue.after, status: saveStatus("sent"), sentStatus: "sent" });
  SA.field.inbox.unshift({ id: id, at: nowIso(), icon: "wrench", tone: "success", go: "inspection--" + found.inspection.id, unread: true, title: [0, 1, 2].map(fixNoticeTitle), text: byId(checklistItems(), found.issue.key).trouble });
  if (SA.state.offline) toast(t("ln.okSaved"), t("ln.okSavedText"));
  else toast(t("in.reported"), checkTrouble(found.issue.key));
}

function actExtendIssue(arg) {
  const issue = issueOf(arg).issue;
  issue.state = "open";
  issue.due = addDays(SA.today, 7);
  rerender();
  toast(t("in.extended", { d: fmtDayMonth(issue.due) }));
}

function isMyOpenIssue(inspection) {
  return siteById(inspection.plot).household === SA.farm.household && inspection.issues.some(isIssueUntouched);
}

function isIssueUntouched(issue) {
  return issue.state === "open";
}

function urgentIssue(inspection) {
  const issue = inspection.issues.filter(isIssueUntouched)[0];
  return listRow({ act: "goto", arg: "inspection--" + inspection.id, lead: roundIcon("wrench", "warning"), title: esc(checkTrouble(issue.key)), sub: `${esc(tx(siteById(inspection.plot).name))}, ${esc(dueText(issue.due).toLowerCase())}` });
}

function urgentIssues() {
  return SA.field.inspections.filter(isMyOpenIssue).map(urgentIssue);
}

route("results", { render: renderResults });
route("inspect-new", { render: renderInspectNew });
route("inspection", { render: renderInspection });
regActs({
  resultView: actResultView, answer: actAnswer, issueLevel: actIssueLevel, issueDays: actIssueDays, issueCamera: actIssueCamera, dropIssuePhoto: actDropIssuePhoto,
  auditStep: actAuditStep, auditPresent: actAuditPresent, saveAudit: actSaveAudit, fixIssue: actFixIssue, extendIssue: actExtendIssue
});
