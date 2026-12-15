i18nAdd({
  "au.hero": ["Làm ngoài vườn, ghi ngay tại vườn", "Work in the garden, record it on the spot", "在果园工作，就地记录"],
  "au.sub": ["Nông dân ghi nhật ký. Cán bộ kiểm tra vườn và bẫy. Không có mạng vẫn ghi được.", "Farmers keep their logs. Officers inspect gardens and traps. It works without a connection.", "农户记录农事，技术员检查果园与诱捕器，无网络也能使用。"],
  "au.in": ["Đăng nhập", "Sign in", "登录"],
  "au.invite": ["Tôi có lời mời từ hợp tác xã", "I have an invitation from my co-op", "我有合作社邀请"],
  "au.phone": ["Số điện thoại", "Phone number", "手机号码"],
  "au.pass": ["Mật khẩu", "Password", "密码"],
  "au.show": ["Hiện mật khẩu", "Show password", "显示密码"],
  "au.forgot": ["Quên mật khẩu", "Forgot password", "忘记密码"],
  "au.forgotText": ["Nhờ văn phòng HTX gửi liên kết đặt lại qua SMS, hoặc gọi số bên dưới.", "Ask the co-op office to text you a reset link, or call the number below.", "请联系合作社办公室通过短信发送重置链接，或拨打以下电话。"],
  "au.bad": ["Số điện thoại hoặc mật khẩu chưa đúng", "Phone number or password is incorrect", "手机号码或密码不正确"],
  "au.badText": ["Kiểm tra lại rồi thử lần nữa.", "Check them and try again.", "请核对后重试。"],
  "au.demo": ["Prototype: số điện thoại đã điền sẵn, mật khẩu nhập gì cũng được.", "Prototype: the phone number is filled in, any password works.", "原型：手机号已填好，任意密码均可。"],
  "au.demoBad": ["Xem trạng thái sai mật khẩu", "Show the wrong password state", "查看密码错误状态"],
  "au.sso": ["Dùng chung một tài khoản Smartagri", "Uses your single Smartagri account", "使用统一的 Smartagri 账户"],
  "iv.title": ["Lời mời tham gia", "Your invitation", "加入邀请"],
  "iv.by": ["{n} mời bạn ghi nhật ký vườn", "{n} invites you to keep your farm log", "{n} 邀请您记录农事日志"],
  "iv.household": ["Hộ", "Household", "农户"],
  "iv.gardens": ["Số vườn", "Gardens", "果园数"],
  "iv.newPass": ["Tạo mật khẩu", "Create a password", "设置密码"],
  "iv.rule": ["Ít nhất 8 ký tự", "At least 8 characters", "至少 8 个字符"],
  "iv.accept": ["Nhận lời mời", "Accept invitation", "接受邀请"],
  "iv.short": ["Mật khẩu cần ít nhất 8 ký tự", "The password needs at least 8 characters", "密码至少需 8 个字符"],
  "tn.title": ["Chọn hợp tác xã", "Choose a cooperative", "选择合作社"],
  "tn.sub": ["Bạn là hội viên của 2 hợp tác xã.", "You are a member of 2 cooperatives.", "您是 2 个合作社的社员。"],
  "tn.gardens": ["{n} vườn", "{n} gardens", "{n} 个果园"],
  "tn.other": ["Bản prototype chỉ có dữ liệu của Thuận Phát", "The prototype only has data for Thuan Phat", "原型仅包含 Thuan Phat 的数据"],
  "pm.title": ["Chuẩn bị ra vườn", "Get ready for the garden", "下园准备"],
  "pm.sub": ["Cho phép một lần, sau đó app tự làm.", "Allow once and the app handles the rest.", "授权一次，之后自动完成。"],
  "pm.camera": ["Máy ảnh", "Camera", "相机"],
  "pm.cameraText": ["Chụp ảnh làm bằng chứng cho việc đã ghi", "Take photos as proof for your records", "为记录拍摄凭证照片"],
  "pm.gps": ["Vị trí", "Location", "位置"],
  "pm.gpsText": ["Ghi đúng vườn bạn đang đứng", "Records the garden you are in", "记录您所在的果园"],
  "pm.push": ["Thông báo", "Notifications", "通知"],
  "pm.pushText": ["Báo khi có việc cần làm hoặc cần sửa", "Tells you when something needs doing or fixing", "有待办或需修改时提醒"],
  "pm.go": ["Vào app", "Enter the app", "进入应用"],
  "pm.saved": ["Đã tải dữ liệu {n} vườn để dùng khi mất mạng", "{n} gardens downloaded for offline use", "已下载 {n} 个果园数据供离线使用"]
});

SA.permits = { camera: true, gps: true, push: false };

function langChip(l) {
  return chipBtn(l.label, SA.state.lang === l.id, "pickLang", l.id);
}

function authPage(o) {
  return `<div class="auth" id="view"><div class="auth-art">${pic(o.photo)}<div class="auth-brand">${brandMark(34)}<span>Smartagri</span></div></div><main class="auth-main"><div class="auth-box stack">${o.body}</div></main></div>`;
}

function renderWelcome() {
  const langs = `<div class="chip-row wrapped">${SA.i18n.langs.map(langChip).join("")}</div>`;
  return authPage({ photo: "orchard-rows", body: `${langs}<div class="stack tight"><h1 class="auth-title">${esc(t("au.hero"))}</h1><p class="body">${esc(t("au.sub"))}</p></div><div class="stack tight">${btn(esc(t("au.in")), { variant: "primary", act: "goto", arg: "sign-in", block: true })}${btn(esc(t("au.invite")), { act: "goto", arg: "invite", block: true })}</div>` });
}

function backLink(to) {
  return `<button type="button" class="icon-btn auth-back" data-act="goto" data-arg="${to}" aria-label="${esc(t("c.back"))}">${icon("arrowLeft", 26)}</button>`;
}

function passField(id, label, hint) {
  return `<div class="field"><label for="${id}">${esc(label)}</label><div class="input-wrap end"><input class="input" id="${id}" type="password" autocomplete="off"><button type="button" class="icon-btn" data-act="showPass" data-arg="${id}" aria-label="${esc(t("au.show"))}">${icon("eye", 22)}</button></div>${hint ? `<span class="hint">${esc(hint)}</span>` : ""}</div>`;
}

function renderSignIn(state) {
  const bad = state === "invalid" ? alertBox("danger", esc(t("au.bad")), esc(t("au.badText"))) : "";
  const demo = `<div class="proto"><p class="small">${esc(t("au.demo"))}</p><div><button type="button" class="link-btn flush" data-act="goto" data-arg="sign-in--invalid">${esc(t("au.demoBad"))}</button></div></div>`;
  return authPage({ photo: "tree-tall", body: `${backLink("welcome")}<div><h1 class="auth-title">${esc(t("au.in"))}</h1><p class="body">${esc(t("au.sso"))}</p></div>${roleSwitch()}${bad}<div class="field"><label for="si-phone">${esc(t("au.phone"))}</label><input class="input" id="si-phone" type="tel" value="${esc(isOfficer() ? SA.field.officer.phone : farmHousehold().phone)}" autocomplete="off"></div>${passField("si-pass", t("au.pass"))}${btn(esc(t("au.in")), { variant: "primary", act: "signIn", block: true })}<button type="button" class="link-btn flush" data-act="forgotPass">${esc(t("au.forgot"))}</button>${demo}` });
}

function renderInvite() {
  const hh = farmHousehold();
  const tenant = SA.db.tenant;
  return authPage({ photo: "fruit-on-tree", body: `${backLink("welcome")}<h1 class="auth-title">${esc(t("iv.title"))}</h1><div class="card soft stack tight"><div class="row">${avatar(tenant.short, "lg")}<p class="strong">${esc(t("iv.by", { n: tenant.name }))}</p></div>${facts([[t("iv.household"), esc(hh.head)], [t("au.phone"), esc(hh.phone)], [t("iv.gardens"), SA.farm.plots.length]])}</div>${passField("iv-pass", t("iv.newPass"), t("iv.rule"))}${btn(esc(t("iv.accept")), { variant: "primary", act: "acceptInvite", block: true })}` });
}

function tenantRow(tn) {
  return listRow({ act: "pickTenant", arg: tn.id, lead: avatar(tn.name.replace("HTX ", ""), "lg"), title: esc(tn.name), sub: `${esc(tn.place)}<br>${esc(t("tn.gardens", { n: tn.gardens }))}` });
}

function renderTenant() {
  return authPage({ photo: "tree-wide", body: `<div><h1 class="auth-title">${esc(t("tn.title"))}</h1><p class="body">${esc(t("tn.sub"))}</p></div>${listCard(SA.farm.tenants.map(tenantRow), "outlined")}` });
}

function permitRow(key, ic) {
  return `<label class="permit"><span class="round-ic success">${icon(ic, 22)}</span><span class="lr-main"><span class="lr-title">${esc(t("pm." + key))}</span><span class="lr-sub">${esc(t("pm." + key + "Text"))}</span></span>${switchEl("", SA.permits[key], { act: "togglePermit", arg: key }).replace("<label", "<span").replace("</label>", "</span>")}</label>`;
}

function renderPermits() {
  return authPage({ photo: "flowers-hanging", body: `<div><h1 class="auth-title">${esc(t("pm.title"))}</h1><p class="body">${esc(t("pm.sub"))}</p></div><div class="card list outlined">${permitRow("camera", "camera")}${permitRow("gps", "pin")}${permitRow("push", "bell")}</div><p class="saved-line">${icon("checkCircle", 20)}<span>${esc(t("pm.saved", { n: isOfficer() ? SA.field.sites.length : SA.farm.plots.length }))}</span></p>${btn(esc(t("pm.go")), { variant: "primary", act: "goto", arg: "home", block: true })}` });
}

function actPickLang(id) {
  setState({ lang: id });
}

function actShowPass(id) {
  const el = document.getElementById(id);
  el.type = el.type === "password" ? "text" : "password";
}

function actSignIn() {
  const inside = isOfficer() ? "permits" : "tenant";
  actGoto(valueOf("si-pass") ? inside : "sign-in--invalid");
}

function actForgotPass() {
  openSheet({ title: t("au.forgot"), body: `<p>${esc(t("au.forgotText"))}</p>${listRow({ act: "fakeCall", arg: SA.farm.hotline, chev: false, lead: roundIcon("phone", "success"), title: esc(t("cl.office")), sub: esc(SA.farm.hotline) })}` });
}

function actAcceptInvite() {
  if (valueOf("iv-pass").length < 8) {
    toast(t("iv.short"), "", "warning");
    document.getElementById("iv-pass").focus();
    return;
  }
  actGoto("permits");
}

function actPickTenant(id) {
  if (id === "1024") actGoto("permits");
  else toast(t("tn.other"), "", "info");
}

function actTogglePermit(key) {
  SA.permits[key] = !SA.permits[key];
}

route("welcome", { render: renderWelcome });
route("sign-in", { render: renderSignIn });
route("invite", { render: renderInvite });
route("tenant", { render: renderTenant });
route("permits", { render: renderPermits });
regActs({ pickLang: actPickLang, showPass: actShowPass, signIn: actSignIn, forgotPass: actForgotPass, acceptInvite: actAcceptInvite, pickTenant: actPickTenant, togglePermit: actTogglePermit });
