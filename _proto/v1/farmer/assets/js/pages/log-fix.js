i18nAdd({
  "fx.title": ["Sửa nhật ký", "Fix the log", "修改日志"],
  "fx.why": ["Vì sao cần sửa", "Why it was sent back", "退回原因"],
  "fx.old": ["Ảnh cũ", "Old photos", "原照片"],
  "fx.new": ["Ảnh mới", "New photos", "新照片"],
  "fx.newHint": ["Đứng cách gốc cây 1–2 mét, chụp thấy rõ mặt đất.", "Stand 1–2 metres from the trunk with the ground clearly visible.", "距树干 1–2 米，拍清地面。"],
  "fx.dose": ["Sửa liều thuốc", "Correct the dose", "更正剂量"],
  "fx.was": ["Đã ghi: {n}", "You logged: {n}", "原记录：{n}"],
  "fx.reply": ["Nhắn cho cán bộ kỹ thuật", "Message to the officer", "给技术员留言"],
  "fx.replyPh": ["Ví dụ: tôi ghi nhầm, thật ra pha 50 g", "E.g. typo, I actually mixed 50 g", "例如：填错了，实际配 50 g"],
  "fx.send": ["Gửi lại", "Resubmit", "重新提交"],
  "fx.needPhoto": ["Chụp ít nhất 1 ảnh mới để gửi lại", "Take at least 1 new photo to resubmit", "至少拍 1 张新照片后提交"],
  "fx.needDose": ["Liều vẫn cao hơn nhãn. Nếu đúng là đã pha vậy, hãy nhắn lý do.", "The dose is still above the label. If that is what you mixed, explain why.", "剂量仍高于标签。如确实如此，请说明原因。"],
  "fx.call": ["Gọi", "Call", "致电"],
  "fx.done": ["Đã gửi lại nhật ký", "Log resubmitted", "日志已重新提交"],
  "fx.gone": ["Nhật ký này không còn cần sửa", "This log no longer needs fixing", "该日志无需再修改"]
});

function startFix(log) {
  SA.fix = { id: log.id, photos: [] };
  SA.form = { note: "", dose: log.inputs.length ? log.inputs[0].dose : 0, count: log.inputs.length ? log.inputs[0].count : 0 };
  SA.draft = { plot: log.plot, input: log.inputs.length ? log.inputs[0].input : null, pests: [], photos: [] };
}

function bindFixBtn() {
  const log = logById(SA.fix.id);
  const photoMissing = log.reason === "photo" && !SA.fix.photos.length;
  const doseMissing = log.reason === "dose" && (!parseAmount(SA.form.dose) || (doseTooHigh(draftLine()) && !SA.form.note.trim()));
  const hint = photoMissing ? t("fx.needPhoto") : doseMissing ? t("fx.needDose") : "";
  return `${hint ? `<p class="small mute center">${esc(hint)}</p>` : ""}${btn(esc(t("fx.send")), { variant: "primary", icon: "send", act: "sendFix", disabled: photoMissing || doseMissing, block: true })}`;
}

function fixPhotos(log) {
  return `<div class="card stack"><div class="sec"><h2>${esc(t("fx.new"))}</h2><p class="small mute">${esc(t("fx.newHint"))}</p>${photoStrip(SA.fix.photos, { remove: "dropFixPhoto", add: photoAdder("fixCamera") })}</div><div class="sec"><h3>${esc(t("fx.old"))}</h3>${photoStrip(log.photos, { bad: true })}</div></div>`;
}

function fixDose(log) {
  const line = log.inputs[0];
  const g = guideOf(line.input);
  return `<div class="card stack"><div><h2>${esc(t("fx.dose"))}</h2><p class="small mute">${esc(lineName(line))}. ${esc(t("fx.was", { n: doseText(line) }))}</p></div><div class="field"><label for="st-dose">${esc(t("ln.dose"))}</label>${stepper("dose", { step: g.step, unit: unitLabel(g), label: t("ln.dose"), max: 999 })}${bound("doseHint")}</div>${bound("doseTotal", "dose-total")}</div>`;
}

function renderFix(id) {
  const log = logById(id);
  if (!log) return missingPage("logs");
  if (log.status !== "rejected") return page({ nav: "logs", title: esc(t("fx.title")), back: "logs", narrow: true, body: emptyState("checkCircle", t("fx.gone"), "", btn(esc(t("ln.view")), { variant: "primary", act: "goto", arg: "log--" + id })) });
  if (!SA.fix || SA.fix.id !== id) startFix(log);
  const officer = SA.farm.officer;
  const why = `<div class="officer-note">${avatar(officer.name)}<div class="grow"><p class="strong">${esc(officer.name)}</p><p>${esc(tx(log.message))}</p><p class="tiny mute">${esc(fmtWhen(log.reviewedAt))}</p></div></div>`;
  const what = `<div class="row"><span class="task-ic">${workIcon(log.type, 40)}</span><div class="grow"><p class="strong">${esc(workName(log.type))}, ${esc(plotName(log.plot))}</p><p class="small mute">${esc(fmtWhen(log.at))}${logSummary(log) ? " · " + esc(logSummary(log)) : ""}</p></div></div>`;
  const reply = `<div class="card field"><label for="fm-note">${esc(t("fx.reply"))}</label>${noteField("note", t("fx.replyPh"))}</div>`;
  const body = `<div class="split"><div class="stack">${section(t("fx.why"), why)}<div class="card">${what}</div></div><div class="stack">${log.reason === "dose" ? fixDose(log) : fixPhotos(log)}${reply}</div></div>`;
  return page({ nav: "logs", title: esc(t("fx.title")), back: "logs", actions: `<button type="button" class="icon-btn" data-act="callPerson" data-arg="officer" aria-label="${esc(t("fx.call") + " " + officer.name)}">${icon("phone", 23)}</button>`, body: body, dock: bound("fixBtn", "dock-bind") });
}

function actFixCamera() {
  openCameraFor(SA.fix.photos, ["orchard-rows", "young-tree", "tree-tall"]);
}

function actDropFixPhoto(i) {
  SA.fix.photos.splice(Number(i), 1);
  rerender();
}

function actSendFix() {
  const log = logById(SA.fix.id);
  if (SA.fix.photos.length) log.photos = SA.fix.photos;
  if (log.reason === "dose") log.inputs[0].dose = parseAmount(SA.form.dose);
  if (SA.form.note) log.note = SA.form.note;
  log.status = saveStatus("waiting");
  log.sentAt = nowIso();
  for (const n of SA.farm.inbox) if (n.go === "log-fix--" + log.id) Object.assign(n, { unread: false, handled: true });
  SA.fix = null;
  toast(t(SA.state.offline ? "ln.okSaved" : "fx.done"), t(SA.state.offline ? "ln.okSavedText" : "sy.sentText"));
  swap("log", log.id);
}

regBinds({ fixBtn: bindFixBtn });
route("log-fix", { render: renderFix });
regActs({ fixCamera: actFixCamera, dropFixPhoto: actDropFixPhoto, sendFix: actSendFix });
