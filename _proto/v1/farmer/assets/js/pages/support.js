i18nAdd({
  "ch.role": ["Cán bộ kỹ thuật", "Technical officer", "技术员"],
  "ch.ph": ["Nhập câu hỏi…", "Your question…", "输入问题…"],
  "ch.send": ["Gửi", "Send", "发送"],
  "ch.attach": ["Gửi kèm", "Attach", "附件"],
  "ch.photo": ["Gửi ảnh", "Send a photo", "发送照片"],
  "ch.log": ["Gửi một nhật ký", "Share a log", "分享日志"],
  "ch.voice": ["Nói thay vì gõ", "Speak instead", "语音输入"],
  "ch.q1": ["Hôm nay phun được không?", "Can I spray today?", "今天可以喷药吗？"],
  "ch.q2": ["Vườn 2 khi nào hái?", "When can I pick garden 2?", "果园 2 何时采收？"],
  "ch.q3": ["Lá vàng là bệnh gì?", "Why are the leaves yellow?", "叶片发黄是什么病？"],
  "ch.auto": ["Tôi đã nhận câu hỏi, sẽ xem và trả lời sớm nhé.", "Got your question. I will look into it and reply soon.", "已收到您的问题，会尽快查看并回复。"],
  "ch.offline": ["chờ có mạng để gửi", "waiting for a connection", "等待网络发送"],
  "tr.title": ["Tập huấn", "Training", "培训"],
  "tr.next": ["Sắp diễn ra", "Coming up", "即将举行"],
  "tr.past": ["Đã tham gia", "Attended", "已参加"],
  "tr.join": ["Đăng ký tham gia", "Register", "报名参加"],
  "tr.joined": ["Đã đăng ký", "Registered", "已报名"],
  "tr.leave": ["Huỷ đăng ký", "Cancel registration", "取消报名"],
  "tr.seats": ["Còn {n} chỗ", "{n} seats left", "剩余 {n} 个名额"],
  "tr.learn": ["Nội dung", "What you will learn", "学习内容"],
  "tr.where": ["Địa điểm", "Place", "地点"],
  "tr.trainer": ["Người hướng dẫn", "Trainer", "讲师"],
  "tr.qr": ["Mã điểm danh", "Attendance code", "签到码"],
  "tr.qrHint": ["Đưa mã này cho cán bộ khi đến lớp.", "Show this code when you arrive.", "到场时出示此码。"],
  "tr.why": ["Vùng trồng cần tập huấn ít nhất 2 lần mỗi năm để giữ mã số.", "The growing area needs at least 2 trainings a year to keep its code.", "种植区每年至少需 2 次培训以保留代码。"],
  "tr.wait": ["Đăng ký sẽ gửi khi có mạng", "Your registration is sent once you are connected", "联网后将发送报名"],
  "tr.askLeave": ["Huỷ đăng ký lớp này?", "Cancel this registration?", "取消该报名？"],
  "tr.askText": ["Chỗ của bạn sẽ nhường cho người khác.", "Your seat will go to someone else.", "您的名额将让给他人。"],
  "tr.keep": ["Giữ chỗ", "Keep my seat", "保留名额"],
  "tr.left": ["Đã huỷ đăng ký", "Registration cancelled", "报名已取消"],
  "ib.handled": ["Đã xử lý", "Handled", "已处理"],
  "tr.ok": ["Đã đăng ký tập huấn", "You are registered", "报名成功"],
  "tr.okText": ["App sẽ nhắc bạn trước 1 ngày.", "We will remind you the day before.", "将提前一天提醒您。"],
  "ib.readAll": ["Đọc hết", "Mark all read", "全部已读"],
  "ib.new": ["Mới", "New", "新消息"],
  "ib.old": ["Trước đó", "Earlier", "更早"],
  "ib.zalo": ["Thông báo quan trọng cũng được gửi qua Zalo và SMS.", "Important notices are also sent by Zalo and SMS.", "重要通知也会通过 Zalo 和短信发送。"],
  "cl.title": ["Liên hệ {n}", "Contact {n}", "联系 {n}"],
  "cl.call": ["Gọi điện", "Phone call", "电话"],
  "cl.zalo": ["Nhắn Zalo", "Zalo message", "Zalo 消息"],
  "cl.demo": ["Prototype không gọi hay nhắn thật", "The prototype does not place real calls or messages", "原型不会真正拨号或发送消息"],
  "cl.office": ["Văn phòng HTX", "Co-op office", "合作社办公室"]
});

function chatLogCard(id) {
  const log = logById(id);
  return `<button type="button" class="chat-log" data-act="goto" data-arg="${log.status === "rejected" ? "log-fix" : "log"}--${id}"><span class="task-ic">${workIcon(log.type, 34)}</span><span class="lr-main"><span class="lr-title">${esc(workName(log.type))}</span><span class="lr-sub">${esc(plotName(log.plot))}, ${esc(fmtDayMonth(log.at))}</span></span></button>`;
}

function chatMsg(m) {
  const mine = m.from === "me";
  const photo = m.photo ? `<button type="button" class="chat-photo" data-act="viewPhoto" data-arg="${m.photo}">${pic(m.photo)}</button>` : "";
  const text = m.text ? `<p>${esc(tx(m.text))}</p>` : "";
  return `<div class="msg${mine ? " mine" : ""}">${mine ? "" : avatar(SA.farm.officer.name)}<div class="bubble">${photo}${text}${m.log ? chatLogCard(m.log) : ""}<span class="msg-at">${esc(fmtDayMonth(m.at))} ${esc(fmtTime(m.at))}${m.queued ? ", " + esc(t("ch.offline")) : ""}</span></div></div>`;
}

function quickQuestion(key) {
  return chipBtn(t(key), false, "chatQuick", key);
}

function renderChat() {
  const quick = `<div class="chip-row hscroll" data-keep-x="chatq">${["ch.q1", "ch.q2", "ch.q3"].map(quickQuestion).join("")}</div>`;
  const bar = `<div class="chat-bar"><button type="button" class="icon-btn" data-act="chatAttach" data-keep-menu="1" aria-haspopup="menu" aria-label="${esc(t("ch.attach"))}">${icon("plus", 26)}</button><input class="input" id="chat-in" type="text" autocomplete="off" placeholder="${esc(t("ch.ph"))}" aria-label="${esc(t("ch.ph"))}"><button type="button" class="icon-btn send" data-act="chatSend" aria-label="${esc(t("ch.send"))}">${icon("send", 22)}</button></div>`;
  return page({ nav: "chat", title: esc(SA.farm.officer.name), sub: esc(t("ch.role")), back: "home", narrow: true, viewCls: "chat-view", actions: `<button type="button" class="icon-btn" data-act="callPerson" data-arg="officer" aria-label="${esc(t("cl.call"))}">${icon("phone", 23)}</button>`, body: `<div class="chat">${SA.farm.chat.map(chatMsg).join("")}</div>${quick}`, dock: bar, lowDock: true });
}

function chatToEnd() {
  const view = document.getElementById("view");
  view.scrollTop = view.scrollHeight;
}

function pushChat(msg) {
  document.getElementById("chat-in").value = "";
  SA.farm.chat.push(Object.assign({ from: "me", at: nowIso(), queued: SA.state.offline }, msg));
  rerender();
  chatToEnd();
  document.getElementById("chat-in").focus({ preventScroll: true });
  if (SA.state.offline || SA.chatReplied) return;
  SA.chatReplied = true;
  setTimeout(chatAutoReply, 1400);
}

function isAtChatEnd() {
  const view = document.getElementById("view");
  return view.scrollHeight - view.scrollTop - view.clientHeight < 80;
}

function chatAutoReply() {
  SA.farm.chat.push({ from: "officer", at: nowIso(), text: SA.i18n.dict["ch.auto"] });
  if (parseHash().name !== "chat") return;
  const follow = isAtChatEnd();
  rerender();
  if (follow) chatToEnd();
}

function actChatSend() {
  const text = valueOf("chat-in").trim();
  if (text) pushChat({ text: text });
}

function actChatQuick(key) {
  pushChat({ text: SA.i18n.dict[key] });
}

function actChatAttach(arg, el) {
  openMenu(el, menuItem(t("ch.photo"), "chatPhoto", null, { icon: "camera" }) + menuItem(t("ch.log"), "chatPickLog", null, { icon: "book" }) + menuItem(t("ch.voice"), "chatVoice", null, { icon: "mic" }), "left", { width: "min(280px, calc(100vw - 16px))" });
  document.querySelector("#menu .menu-item").focus({ preventScroll: true });
}

function actChatPhoto() {
  openCameraFor([], ["leaves", "tree-tall", "fruit-on-tree"], sendChatPhotos);
}

function sendChatPhotos(photos) {
  for (const name of photos) pushChat({ photo: name });
}

function actChatVoice() {
  actOpenVoice("chat-in");
}

function chatLogOption(log) {
  return listRow({ act: "chatShareLog", arg: log.id, chev: false, lead: `<span class="task-ic">${workIcon(log.type, 36)}</span>`, title: esc(workName(log.type)), sub: `${esc(plotName(log.plot))}, ${esc(fmtDayMonth(log.at))}` });
}

function actChatPickLog() {
  openSheet({ title: t("ch.log"), body: SA.farm.logs.slice(0, 6).map(chatLogOption).join("") });
}

function actChatShareLog(id) {
  dismissTop();
  pushChat({ log: id });
}

function trainingBadge(tr) {
  if (isUnsent(tr)) return logBadge(tr.status);
  if (tr.status === "open") return badge(t("tr.seats", { n: tr.seats[1] - tr.seats[0] }), "info", { plain: true });
  return badge(t(tr.status === "attended" ? "tr.past" : "tr.joined"), "success", { icon: "check", plain: true });
}

function trainingCard(tr) {
  return `<button type="button" class="train-card" data-act="goto" data-arg="training--${tr.id}">${pic(tr.photo)}<span class="tc-body"><span>${trainingBadge(tr)}</span><span class="lr-title">${esc(tx(tr.topic))}</span><span class="lr-sub">${esc(fmtDate(tr.date))}, ${esc(tr.time)}</span><span class="lr-sub">${esc(tx(tr.place))}</span></span></button>`;
}

function isPastTraining(tr) {
  return tr.status === "attended";
}

function isNextTraining(tr) {
  return tr.status !== "attended";
}

function renderTrainings() {
  const list = SA.farm.trainings;
  return page({ nav: "coop", title: esc(t("tr.title")), back: "coop", body: `<div class="stack"><p class="body">${esc(t("tr.why"))}</p><div class="split even">${section(t("tr.next"), list.filter(isNextTraining).map(trainingCard).join(""))}${section(t("tr.past"), list.filter(isPastTraining).map(trainingCard).join(""))}</div></div>` });
}

function renderTraining(id) {
  const tr = byId(SA.farm.trainings, id);
  if (!tr) return missingPage("trainings");
  const qr = tr.status === "joined" ? `<div class="card qr-card"><h3>${esc(t("tr.qr"))}</h3><div class="qr">${qrSvg(tr.id + "HV-009", 180)}</div><p class="mono strong">${esc(tr.id)} · HV-009</p><p class="small mute">${esc(t("tr.qrHint"))}</p></div>` : isUnsent(tr) ? alertBox("warning", esc(t("ls.queued")), esc(t("tr.wait"))) : "";
  const body = `<div class="split"><div class="stack"><div class="banner-img">${pic(tr.photo)}</div><h2>${esc(tx(tr.topic))}</h2><div class="card">${facts([[t("lg.when"), `${esc(fmtDate(tr.date))}<br>${esc(tr.time)}`], [t("tr.where"), esc(tx(tr.place))], [t("tr.trainer"), esc(tr.trainer)]])}</div></div><div class="stack">${qr}${section(t("tr.learn"), `<ul class="bullets">${tr.learn.map(tipItem).join("")}</ul>`)}</div></div>`;
  const dock = tr.status === "attended" ? "" : btn(esc(t(tr.status === "open" ? "tr.join" : "tr.leave")), { variant: tr.status === "open" ? "primary" : "secondary", act: tr.status === "open" ? "joinTraining" : "askLeaveTraining", arg: id });
  return page({ nav: "coop", title: esc(t("tr.title")), back: "trainings", body: body, dock: dock });
}

function actJoinTraining(id) {
  const tr = byId(SA.farm.trainings, id);
  Object.assign(tr, { status: saveStatus("joined"), sentStatus: "joined" });
  tr.seats[0] += 1;
  rerender();
  if (SA.state.offline) toast(t("ln.okSaved"), t("tr.wait"));
  else toast(t("tr.ok"), t("tr.okText"));
}

function actAskLeaveTraining(id) {
  openSheet({ title: t("tr.askLeave"), body: `<p>${esc(t("tr.askText"))}</p>`, foot: btn(esc(t("tr.leave")), { variant: "danger", act: "leaveTraining", arg: id }) + btn(esc(t("tr.keep")), { variant: "primary", act: "closeOverlay" }) });
}

function actLeaveTraining(id) {
  const tr = byId(SA.farm.trainings, id);
  tr.status = "open";
  tr.seats[0] -= 1;
  closeAllLayers();
  rerender();
  toast(t("tr.left"));
}

function inboxRow(n) {
  return listRow({ act: "openNotice", arg: n.id, chev: false, cls: n.unread ? "unread" : "", lead: roundIcon(n.icon, n.tone), title: esc(tx(n.title)), sub: `${esc(tx(n.text))}<br>${esc(fmtRelative(n.at))}`, end: n.handled ? badge(t("ib.handled"), "success", { icon: "check", plain: true }) : "" });
}

function renderInbox() {
  const fresh = filterBy(roleInbox(), "unread", true);
  const old = filterBy(roleInbox(), "unread", false);
  const body = (fresh.length ? section(t("ib.new"), listCard(fresh.map(inboxRow)), `<button type="button" class="link-btn" data-act="readAll">${esc(t("ib.readAll"))}</button>`) : "") + (old.length ? section(t("ib.old"), listCard(old.map(inboxRow))) : "");
  return page({ nav: "home", title: esc(t("sh.inbox")), back: "home", narrow: true, body: `<div class="stack">${body}<p class="small mute center">${esc(t("ib.zalo"))}</p></div>` });
}

function actOpenNotice(id) {
  const n = byId(roleInbox(), id);
  n.unread = false;
  actGoto(n.go);
}

function actReadAll() {
  for (const n of roleInbox()) n.unread = false;
  rerender();
}

function actCallPerson(key) {
  callSheet(key === "office" ? { name: t("cl.office"), phone: SA.farm.hotline } : SA.farm[key]);
}

function callSheet(p) {
  openSheet({ title: t("cl.title", { n: p.name }), sub: esc(t("cl.demo")), body: listRow({ act: "fakeCall", arg: p.phone, chev: false, lead: roundIcon("phone", "success"), title: esc(t("cl.call")), sub: esc(p.phone) }) + listRow({ act: "fakeCall", arg: p.phone, chev: false, lead: roundIcon("message", "info"), title: esc(t("cl.zalo")), sub: esc(p.phone) }) });
}

function actFakeCall(phone) {
  dismissTop();
  toast(t("cl.demo"), phone, "info");
}

route("chat", { render: renderChat, after: chatToEnd });
route("trainings", { render: renderTrainings });
route("training", { render: renderTraining });
route("inbox", { render: renderInbox });
regActs({ chatSend: actChatSend, chatQuick: actChatQuick, chatAttach: actChatAttach, chatPhoto: actChatPhoto, chatPickLog: actChatPickLog, chatShareLog: actChatShareLog, chatVoice: actChatVoice, joinTraining: actJoinTraining, askLeaveTraining: actAskLeaveTraining, leaveTraining: actLeaveTraining, openNotice: actOpenNotice, readAll: actReadAll, callPerson: actCallPerson, fakeCall: actFakeCall });
