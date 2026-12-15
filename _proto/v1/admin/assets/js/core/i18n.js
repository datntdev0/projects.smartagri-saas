window.SA = window.SA || {};

SA.i18n = {
  lang: "vi",
  langs: [
    { id: "vi", label: "Tiếng Việt", short: "VI", locale: "vi-VN" },
    { id: "en", label: "English", short: "EN", locale: "en-US" },
    { id: "zh", label: "简体中文", short: "中", locale: "zh-CN" }
  ],
  dict: {}
};

function i18nAdd(entries) {
  Object.assign(SA.i18n.dict, entries);
}

function langIndex() {
  return { vi: 0, en: 1, zh: 2 }[SA.i18n.lang] || 0;
}

function currentLocale() {
  return SA.i18n.langs[langIndex()].locale;
}

function fillParams(text, params) {
  if (!params) return text;
  let out = text;
  for (const key of Object.keys(params)) out = out.split("{" + key + "}").join(params[key]);
  return out;
}

function t(key, params) {
  const row = SA.i18n.dict[key];
  if (!row) return key;
  return fillParams(row[langIndex()] || row[0], params);
}

function tx(value) {
  if (value == null) return "";
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (Array.isArray(value)) return value[langIndex()] || value[0];
  return value[SA.i18n.lang] || value.vi || value.en || "";
}

function fmtNum(value, digits) {
  const d = digits == null ? 0 : digits;
  return new Intl.NumberFormat(currentLocale(), { minimumFractionDigits: d, maximumFractionDigits: d }).format(value || 0);
}

function fmtCompact(value) {
  const v = value || 0;
  if (SA.i18n.lang !== "vi") return new Intl.NumberFormat(currentLocale(), { notation: "compact", maximumFractionDigits: 1 }).format(v);
  const abs = Math.abs(v);
  if (abs >= 1e9) return fmtNum(v / 1e9, abs >= 1e10 ? 0 : 1) + " tỷ";
  if (abs >= 1e6) return fmtNum(v / 1e6, abs >= 1e7 ? 0 : 1) + " tr";
  if (abs >= 1e4) return fmtNum(v / 1e3, 0) + "k";
  return fmtNum(v, abs % 1 ? 1 : 0);
}

function fmtMoney(value) {
  return fmtNum(value) + " ₫";
}

function fmtMoneyShort(value) {
  return fmtCompact(value) + " ₫";
}

function fmtPct(value, digits) {
  return fmtNum(value, digits == null ? 0 : digits) + "%";
}

function parseDay(iso) {
  if (!iso) return null;
  if (iso instanceof Date) return iso;
  const parts = String(iso).split(/[-T: ]/).map(Number);
  return new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1, parts[3] || 0, parts[4] || 0);
}

function fmtDate(iso) {
  const d = parseDay(iso);
  if (!d) return "—";
  return new Intl.DateTimeFormat(currentLocale(), { day: "2-digit", month: "2-digit", year: "numeric" }).format(d);
}

function fmtDateShort(iso) {
  const d = parseDay(iso);
  if (!d) return "—";
  return new Intl.DateTimeFormat(currentLocale(), { day: "2-digit", month: "2-digit" }).format(d);
}

function fmtMonth(iso) {
  const d = parseDay(iso);
  return new Intl.DateTimeFormat(currentLocale(), { month: "short", year: "2-digit" }).format(d);
}

function fmtMonthOnly(iso) {
  const d = parseDay(iso);
  return new Intl.DateTimeFormat(currentLocale(), { month: "short" }).format(d);
}

function fmtDateTime(iso) {
  const d = parseDay(iso);
  if (!d) return "—";
  return new Intl.DateTimeFormat(currentLocale(), { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(d);
}

function fmtTime(iso) {
  const d = parseDay(iso);
  return new Intl.DateTimeFormat(currentLocale(), { hour: "2-digit", minute: "2-digit" }).format(d);
}

function daysBetween(fromIso, toIso) {
  const a = parseDay(fromIso);
  const b = parseDay(toIso);
  return Math.round((b - a) / 86400000);
}

function fmtRelative(iso) {
  const now = parseDay(SA.today + "T" + SA.nowTime);
  const diffMin = Math.round((now - parseDay(iso)) / 60000);
  const rtf = new Intl.RelativeTimeFormat(currentLocale(), { numeric: "auto" });
  if (Math.abs(diffMin) < 60) return rtf.format(-diffMin, "minute");
  const diffHour = Math.round(diffMin / 60);
  if (Math.abs(diffHour) < 24) return rtf.format(-diffHour, "hour");
  return rtf.format(-Math.round(diffHour / 24), "day");
}

function fmtArea(ha) {
  return fmtNum(ha, ha < 10 ? 2 : 1) + " ha";
}

function fmtKg(kg) {
  if (kg >= 10000) return fmtNum(kg / 1000, 1) + " " + t("u.ton");
  return fmtNum(kg) + " kg";
}

SA.today = "2026-12-13";
SA.nowTime = "09:40";

i18nAdd({
  "app.name": ["Smartagri", "Smartagri", "Smartagri"],
  "app.platform": ["Nền tảng Smartagri", "Smartagri Platform", "Smartagri 平台"],
  "app.scope.host": ["Quản trị nền tảng", "Platform admin", "平台管理"],
  "app.scope.tenant": ["Hợp tác xã", "Cooperative", "合作社"],
  "app.demo": ["Bản prototype — dữ liệu mẫu, mọi thao tác chỉ mô phỏng.", "Prototype — sample data, every action is simulated.", "原型 — 示例数据，所有操作均为模拟。"],

  "u.ton": ["tấn", "t", "吨"],
  "u.ha": ["ha", "ha", "公顷"],
  "u.days": ["ngày", "days", "天"],
  "u.households": ["hộ", "households", "户"],
  "u.people": ["người", "people", "人"],
  "u.plots": ["thửa", "plots", "块"],
  "u.trees": ["cây", "trees", "株"],

  "c.save": ["Lưu", "Save", "保存"],
  "c.saveChanges": ["Lưu thay đổi", "Save changes", "保存更改"],
  "c.cancel": ["Huỷ", "Cancel", "取消"],
  "c.close": ["Đóng", "Close", "关闭"],
  "c.confirm": ["Xác nhận", "Confirm", "确认"],
  "c.create": ["Tạo mới", "Create", "新建"],
  "c.add": ["Thêm", "Add", "添加"],
  "c.edit": ["Chỉnh sửa", "Edit", "编辑"],
  "c.delete": ["Xoá", "Delete", "删除"],
  "c.view": ["Xem", "View", "查看"],
  "c.viewAll": ["Xem tất cả", "View all", "查看全部"],
  "c.back": ["Quay lại", "Back", "返回"],
  "c.next": ["Tiếp tục", "Continue", "继续"],
  "c.prev": ["Trước", "Previous", "上一步"],
  "c.skip": ["Bỏ qua", "Skip", "跳过"],
  "c.finish": ["Hoàn tất", "Finish", "完成"],
  "c.search": ["Tìm kiếm", "Search", "搜索"],
  "c.searchPh": ["Tìm theo tên, mã…", "Search by name, code…", "按名称、编码搜索…"],
  "c.filter": ["Lọc", "Filter", "筛选"],
  "c.export": ["Xuất Excel", "Export Excel", "导出 Excel"],
  "c.exportPdf": ["Xuất PDF", "Export PDF", "导出 PDF"],
  "c.import": ["Nhập từ Excel", "Import from Excel", "从 Excel 导入"],
  "c.print": ["In", "Print", "打印"],
  "c.copy": ["Sao chép", "Copy", "复制"],
  "c.copied": ["Đã sao chép", "Copied", "已复制"],
  "c.all": ["Tất cả", "All", "全部"],
  "c.more": ["Thêm thao tác", "More actions", "更多操作"],
  "c.actions": ["Thao tác", "Actions", "操作"],
  "c.status": ["Trạng thái", "Status", "状态"],
  "c.name": ["Tên", "Name", "名称"],
  "c.code": ["Mã", "Code", "编码"],
  "c.date": ["Ngày", "Date", "日期"],
  "c.time": ["Thời gian", "Time", "时间"],
  "c.note": ["Ghi chú", "Note", "备注"],
  "c.total": ["Tổng cộng", "Total", "合计"],
  "c.quantity": ["Số lượng", "Quantity", "数量"],
  "c.unit": ["Đơn vị", "Unit", "单位"],
  "c.price": ["Đơn giá", "Unit price", "单价"],
  "c.amount": ["Thành tiền", "Amount", "金额"],
  "c.type": ["Loại", "Type", "类型"],
  "c.owner": ["Phụ trách", "Owner", "负责人"],
  "c.updated": ["Cập nhật", "Updated", "更新"],
  "c.created": ["Ngày tạo", "Created", "创建时间"],
  "c.rows": ["{n} dòng", "{n} rows", "{n} 行"],
  "c.showing": ["Hiển thị {a}–{b} / {n}", "Showing {a}–{b} of {n}", "显示 {a}–{b} / 共 {n}"],
  "c.selected": ["Đã chọn {n}", "{n} selected", "已选 {n}"],
  "c.yes": ["Có", "Yes", "是"],
  "c.no": ["Không", "No", "否"],
  "c.none": ["Không có", "None", "无"],
  "c.today": ["Hôm nay", "Today", "今天"],
  "c.details": ["Chi tiết", "Details", "详情"],
  "c.overview": ["Tổng quan", "Overview", "概览"],
  "c.history": ["Lịch sử", "History", "历史"],
  "c.documents": ["Tài liệu", "Documents", "文件"],
  "c.photos": ["Ảnh", "Photos", "照片"],
  "c.settings": ["Cài đặt", "Settings", "设置"],
  "c.upload": ["Tải lên", "Upload", "上传"],
  "c.download": ["Tải xuống", "Download", "下载"],
  "c.retry": ["Thử lại", "Retry", "重试"],
  "c.resend": ["Gửi lại", "Resend", "重新发送"],
  "c.preview": ["Xem trước", "Preview", "预览"],
  "c.approve": ["Duyệt", "Approve", "批准"],
  "c.reject": ["Từ chối", "Reject", "驳回"],
  "c.submit": ["Gửi duyệt", "Submit", "提交"],
  "c.post": ["Ghi sổ", "Post", "过账"],
  "c.assign": ["Giao việc", "Assign", "指派"],
  "c.open": ["Mở", "Open", "打开"],
  "c.select": ["Chọn", "Select", "选择"],
  "c.selectPh": ["— Chọn —", "— Select —", "— 请选择 —"],
  "c.required": ["Bắt buộc", "Required", "必填"],
  "c.optional": ["Không bắt buộc", "Optional", "可选"],
  "c.demoDone": ["Đã thực hiện (mô phỏng)", "Done (simulated)", "已完成（模拟）"],
  "c.exported": ["Đã tạo tệp xuất (mô phỏng)", "Export file generated (simulated)", "已生成导出文件（模拟）"],
  "c.sampleData": ["Dữ liệu mẫu", "Sample data", "示例数据"],
  "c.illustrative": ["Bản đồ minh hoạ", "Illustrative map", "示意地图"],
  "c.lastSync": ["Đồng bộ lần cuối", "Last sync", "上次同步"],
  "c.from": ["Từ", "From", "从"],
  "c.to": ["Đến", "To", "至"],
  "c.period": ["Kỳ", "Period", "期间"],
  "c.month": ["Tháng", "Month", "月份"],
  "c.year": ["Năm", "Year", "年份"],
  "c.vs.lastMonth": ["so với tháng trước", "vs last month", "较上月"],
  "c.vs.lastSeason": ["so với vụ trước", "vs last season", "较上季"],
  "c.vs.lastWeek": ["so với tuần trước", "vs last week", "较上周"],
  "c.vs.plan": ["so với kế hoạch", "vs plan", "较计划"],
  "c.household": ["Hộ", "Household", "农户"],
  "c.growingArea": ["Vùng trồng", "Growing area", "种植区"],
  "c.season": ["Mùa vụ", "Crop season", "作物季"],
  "c.stage": ["Giai đoạn", "Growth stage", "生长阶段"],
  "c.crop": ["Cây trồng", "Crop", "作物"],
  "c.variety": ["Giống", "Variety", "品种"],
  "c.area": ["Diện tích", "Area", "面积"],
  "c.address": ["Địa chỉ", "Address", "地址"],
  "c.phone": ["Điện thoại", "Phone", "电话"],
  "c.email": ["Email", "Email", "邮箱"],
  "c.contact": ["Liên hệ", "Contact", "联系方式"],
  "c.partner": ["Đối tác", "Partner", "合作方"],
  "c.supplier": ["Nhà cung cấp", "Supplier", "供应商"],
  "c.warehouse": ["Kho", "Warehouse", "仓库"],
  "c.lot": ["Lô", "Lot", "批号"],
  "c.expiry": ["Hạn dùng", "Expiry", "有效期"],
  "c.dueDate": ["Hạn thanh toán", "Due date", "到期日"],
  "c.reason": ["Lý do", "Reason", "原因"],
  "c.user": ["Người dùng", "User", "用户"],
  "c.role": ["Vai trò", "Role", "角色"],
  "c.plan": ["Gói", "Plan", "套餐"],
  "c.province": ["Tỉnh/Thành", "Province", "省/市"],
  "c.language": ["Ngôn ngữ", "Language", "语言"],
  "c.theme": ["Giao diện", "Theme", "主题"],
  "c.theme.light": ["Sáng", "Light", "浅色"],
  "c.theme.dark": ["Tối", "Dark", "深色"],
  "c.notifications": ["Thông báo", "Notifications", "通知"],
  "c.markAllRead": ["Đánh dấu đã đọc", "Mark all as read", "全部标为已读"],
  "c.help": ["Trợ giúp", "Help", "帮助"],
  "c.profile": ["Hồ sơ cá nhân", "My profile", "个人资料"],
  "c.signOut": ["Đăng xuất", "Sign out", "退出登录"],
  "c.switchWs": ["Chuyển không gian làm việc", "Switch workspace", "切换工作空间"],
  "c.viewAs": ["Xem với vai trò", "View as role", "以角色查看"],
  "c.cmdk": ["Tìm nhanh hoặc chuyển trang…", "Search or jump to…", "搜索或跳转…"],
  "c.cmdk.pages": ["Trang", "Pages", "页面"],
  "c.cmdk.records": ["Bản ghi", "Records", "记录"],
  "c.cmdk.actions": ["Hành động", "Actions", "操作"],
  "c.cmdk.nav": ["di chuyển", "navigate", "移动"],
  "c.cmdk.open": ["mở", "open", "打开"],
  "c.cmdk.esc": ["đóng", "close", "关闭"],
  "c.cmdk.empty": ["Không tìm thấy kết quả", "No results found", "未找到结果"],
  "c.collapse": ["Thu gọn thanh bên", "Collapse sidebar", "收起侧栏"],
  "c.noData": ["Chưa có dữ liệu", "No data yet", "暂无数据"],
  "c.daysLeft": ["còn {n} ngày", "{n} days left", "剩余 {n} 天"],
  "c.overdueDays": ["quá hạn {n} ngày", "{n} days overdue", "逾期 {n} 天"],
  "c.hoursAgo": ["{n} giờ trước", "{n}h ago", "{n} 小时前"],
  "c.ofTotal": ["/ {n}", "of {n}", "/ {n}"],
  "c.usage": ["Mức sử dụng", "Usage", "用量"],
  "c.chartTable": ["Xem dạng bảng", "View as table", "以表格查看"],

  "st.active": ["Đang hoạt động", "Active", "活跃"],
  "st.inactive": ["Ngừng hoạt động", "Inactive", "停用"],
  "st.suspended": ["Tạm khoá", "Suspended", "已暂停"],
  "st.trial": ["Dùng thử", "Trial", "试用"],
  "st.onboarding": ["Đang thiết lập", "Onboarding", "入驻中"],
  "st.draft": ["Nháp", "Draft", "草稿"],
  "st.pending": ["Chờ xử lý", "Pending", "待处理"],
  "st.waiting": ["Chờ duyệt", "Waiting for review", "待审核"],
  "st.approved": ["Đã duyệt", "Approved", "已批准"],
  "st.rejected": ["Bị từ chối", "Rejected", "已驳回"],
  "st.flagged": ["Có cảnh báo", "Flagged", "已标记"],
  "st.posted": ["Đã ghi sổ", "Posted", "已过账"],
  "st.unposted": ["Chưa ghi sổ", "Unposted", "未过账"],
  "st.synced": ["Đã đồng bộ", "Synced", "已同步"],
  "st.syncing": ["Đang đồng bộ", "Syncing", "同步中"],
  "st.failed": ["Lỗi", "Failed", "失败"],
  "st.met": ["Đạt", "Met", "已满足"],
  "st.unmet": ["Chưa đạt", "Unmet", "未满足"],
  "st.expiring": ["Sắp hết hạn", "Expiring", "即将到期"],
  "st.expired": ["Hết hạn", "Expired", "已过期"],
  "st.valid": ["Còn hiệu lực", "Valid", "有效"],
  "st.paid": ["Đã thanh toán", "Paid", "已付款"],
  "st.partial": ["Thanh toán một phần", "Partially paid", "部分付款"],
  "st.unpaid": ["Chưa thanh toán", "Unpaid", "未付款"],
  "st.overdue": ["Quá hạn", "Overdue", "逾期"],
  "st.open": ["Đang mở", "Open", "进行中"],
  "st.closed": ["Đã khoá sổ", "Closed", "已结账"],
  "st.closing": ["Đang khoá sổ", "Closing", "结账中"],
  "st.completed": ["Hoàn thành", "Completed", "已完成"],
  "st.inProgress": ["Đang thực hiện", "In progress", "进行中"],
  "st.planned": ["Kế hoạch", "Planned", "计划中"],
  "st.cancelled": ["Đã huỷ", "Cancelled", "已取消"],
  "st.accepted": ["Đã chấp nhận", "Accepted", "已接受"],
  "st.invited": ["Đã mời", "Invited", "已邀请"],
  "st.notInvited": ["Chưa mời", "Not invited", "未邀请"],
  "st.issued": ["Đã phát hành", "Issued", "已开具"],
  "st.sent": ["Đã gửi", "Sent", "已发送"],
  "st.received": ["Đã nhận hàng", "Received", "已收货"],
  "st.partReceived": ["Nhận một phần", "Partially received", "部分收货"],
  "st.shipped": ["Đã giao", "Shipped", "已发货"],
  "st.ready": ["Sẵn sàng", "Ready", "就绪"],
  "st.sold": ["Đã bán", "Sold", "已售"],
  "st.inStock": ["Trong kho", "In stock", "在库"],
  "st.healthy": ["Ổn định", "Healthy", "正常"],
  "st.degraded": ["Suy giảm", "Degraded", "性能下降"],
  "st.down": ["Gián đoạn", "Down", "中断"],
  "st.connected": ["Đã kết nối", "Connected", "已连接"],
  "st.notConnected": ["Chưa kết nối", "Not connected", "未连接"],
  "st.explained": ["Đã giải trình", "Explained", "已说明"],
  "st.unexplained": ["Chưa giải trình", "Unexplained", "未说明"],
  "st.matched": ["Khớp", "Matched", "一致"],
  "st.signing": ["Chờ ký số", "Waiting for signature", "待签名"],
  "st.low": ["Sắp hết", "Low stock", "库存不足"],
  "st.enabled": ["Bật", "Enabled", "已启用"],
  "st.disabled": ["Tắt", "Disabled", "已禁用"],
  "st.delivered": ["Đã gửi tới", "Delivered", "已送达"],
  "st.new": ["Mới", "New", "新"],

  "role.admin": ["Quản trị viên", "Administrator", "管理员"],
  "role.officer": ["Cán bộ kỹ thuật", "Technical officer", "技术员"],
  "role.accountant": ["Kế toán", "Accountant", "会计"],
  "role.farmer": ["Nông dân", "Farmer", "农户"],
  "role.storekeeper": ["Thủ kho", "Storekeeper", "仓管员"],
  "role.platform": ["Quản trị nền tảng", "Platform administrator", "平台管理员"],
  "role.support": ["Hỗ trợ khách hàng", "Customer support", "客户支持"],
  "role.billing": ["Tài chính – thanh toán", "Billing", "账务"],
  "role.content": ["Quản lý danh mục", "Catalog manager", "目录管理员"],

  "crop.durian": ["Sầu riêng", "Durian", "榴莲"],
  "crop.avocado": ["Bơ", "Avocado", "牛油果"],
  "crop.coffee": ["Cà phê", "Coffee", "咖啡"],
  "crop.pepper": ["Hồ tiêu", "Black pepper", "胡椒"],
  "crop.dragonfruit": ["Thanh long", "Dragon fruit", "火龙果"],
  "crop.longan": ["Nhãn", "Longan", "龙眼"],
  "crop.lychee": ["Vải thiều", "Lychee", "荔枝"],
  "crop.pomelo": ["Bưởi da xanh", "Green-skin pomelo", "青皮柚"],
  "crop.mango": ["Xoài cát Hoà Lộc", "Hoa Loc mango", "和禄芒果"],
  "crop.rice": ["Lúa", "Rice", "水稻"],
  "crop.tea": ["Chè", "Tea", "茶"],
  "crop.passion": ["Chanh dây", "Passion fruit", "百香果"],
  "crop.banana": ["Chuối", "Banana", "香蕉"],
  "crop.cashew": ["Điều", "Cashew", "腰果"]
});
