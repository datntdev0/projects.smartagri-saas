SA.db = {};

SA.db.tenant = {
  id: 1024,
  name: "HTX Nông nghiệp Thuận Phát",
  short: "Thuận Phát",
  initials: "TP",
  taxCode: "6001789452",
  regNo: "40G8001234",
  regDate: "2019-05-20",
  legalRep: "Nguyễn Minh Khoa",
  legalTitle: { vi: "Giám đốc", en: "Director", zh: "主任" },
  regime: { vi: "Chế độ kế toán HTX (Thông tư 71/2019/TT-BTC)", en: "Cooperative accounting regime (Circular 71/2019/TT-BTC)", zh: "合作社会计制度（第71/2019/TT-BTC号通知）" },
  province: "Đắk Lắk",
  commune: "Xã Ea Kly",
  street: "Thôn Tân Lập, Quốc lộ 26, Km 42",
  phone: "0262 3 555 018",
  email: "vanphong@htx-thuanphat.vn",
  website: "htx-thuanphat.vn",
  desc: { vi: "Sản xuất, thu mua và tiêu thụ sầu riêng, bơ đạt chuẩn VietGAP cho thị trường trong nước và xuất khẩu.", en: "Produces, buys and sells VietGAP durian and avocado for domestic and export markets.", zh: "生产、收购和销售符合 VietGAP 标准的榴莲和牛油果，面向国内及出口市场。" },
  plan: "pro",
  members: 86,
  founded: 2019,
  onboarding: { status: "completed", done: 5, total: 5 }
};

SA.db.villages = ["Buôn Ea Kênh", "Thôn Phước Hoà", "Thôn Tân Lập", "Thôn Hoà Bình", "Thôn Đoàn Kết", "Buôn Krông A"];

SA.db.gas = [
  {
    id: "GA1", idx: 1, code: "66-PUC-SR0012-00031", crop: "durian", varieties: ["Ri 6", "Dona (Monthong)"],
    name: { vi: "Vùng trồng sầu riêng Ea Kênh", en: "Ea Kenh durian growing area", zh: "Ea Kenh 榴莲种植区" },
    address: { vi: "Buôn Ea Kênh, xã Ea Kly, tỉnh Đắk Lắk", en: "Ea Kenh village, Ea Kly commune, Dak Lak province", zh: "多乐省 Ea Kly 乡 Ea Kenh 村" },
    from: "2024-03-15", to: "2027-03-15", facility: "Tây Nguyên Fresh — 66-DG-0042", market: ["domestic", "cn"], status: "active", officer: "Lê Hoàng Nam", dossierYear: 2026, dossierStatus: "exported"
  },
  {
    id: "GA2", idx: 2, code: "66-PUC-SR0012-00047", crop: "durian", varieties: ["Monthong"],
    name: { vi: "Vùng trồng sầu riêng Phước Hoà", en: "Phuoc Hoa durian growing area", zh: "Phuoc Hoa 榴莲种植区" },
    address: { vi: "Thôn Phước Hoà, xã Ea Kly, tỉnh Đắk Lắk", en: "Phuoc Hoa hamlet, Ea Kly commune, Dak Lak province", zh: "多乐省 Ea Kly 乡 Phuoc Hoa 村" },
    from: "2024-01-20", to: "2027-01-20", facility: "Tây Nguyên Fresh — 66-DG-0042", market: ["domestic"], status: "expiring", officer: "Lê Hoàng Nam", dossierYear: 2026, dossierStatus: "draft"
  },
  {
    id: "GA3", idx: 3, code: "VN-DLOR-0215", crop: "durian", varieties: ["Ri 6"],
    name: { vi: "Vùng trồng sầu riêng xuất khẩu Hoà Bình", en: "Hoa Binh export durian growing area", zh: "Hoa Binh 出口榴莲种植区" },
    address: { vi: "Thôn Hoà Bình, xã Ea Kly, tỉnh Đắk Lắk", en: "Hoa Binh hamlet, Ea Kly commune, Dak Lak province", zh: "多乐省 Ea Kly 乡 Hoa Binh 村" },
    from: "2025-06-30", to: "2028-06-30", facility: "Hưng Phát Export — 66-DG-0107", market: ["cn"], status: "active", officer: "Phạm Thu Trang", dossierYear: 2026, dossierStatus: "inProgress"
  },
  {
    id: "GA4", idx: 4, code: "66-PUC-SR0012-00058", crop: "avocado", varieties: ["Booth 7", "034"],
    name: { vi: "Vùng trồng bơ Tân Lập", en: "Tan Lap avocado growing area", zh: "Tan Lap 牛油果种植区" },
    address: { vi: "Thôn Tân Lập, xã Ea Kly, tỉnh Đắk Lắk", en: "Tan Lap hamlet, Ea Kly commune, Dak Lak province", zh: "多乐省 Ea Kly 乡 Tan Lap 村" },
    from: "2026-11-28", to: "2029-11-28", facility: "Tây Nguyên Fresh — 66-DG-0042", market: ["domestic"], status: "draft", officer: "Phạm Thu Trang", dossierYear: 2026, dossierStatus: "notStarted"
  }
];

SA.db.householdSeed = [
  ["HH01", "Nguyễn Thái Phong", "Buôn Ea Kênh", "GA1", 5, "0905 118 204"],
  ["HH02", "Trần Văn Hùng", "Buôn Ea Kênh", "GA1", 4, "0914 220 315"],
  ["HH03", "Lê Thị Mai", "Buôn Ea Kênh", "GA1", 3, "0987 331 426"],
  ["HH04", "Phạm Minh Tuấn", "Thôn Tân Lập", "GA1", 6, "0935 442 537"],
  ["HH05", "Hoàng Văn Sơn", "Buôn Ea Kênh", "GA1", 4, "0978 553 648"],
  ["HH06", "Võ Thị Hồng", "Thôn Tân Lập", "GA1", 5, "0906 664 759"],
  ["HH07", "Đặng Quốc Bảo", "Buôn Ea Kênh", "GA1", 3, "0916 775 860"],
  ["HH08", "Bùi Văn Lực", "Thôn Phước Hoà", "GA2", 4, "0889 886 971"],
  ["HH09", "Y Bhin Niê", "Buôn Krông A", "GA2", 7, "0977 997 182"],
  ["HH10", "H'Linh Mlô", "Buôn Krông A", "GA2", 5, "0963 108 293"],
  ["HH11", "Nguyễn Văn Toàn", "Thôn Phước Hoà", "GA2", 4, "0912 219 304"],
  ["HH12", "Trịnh Thị Lan", "Thôn Phước Hoà", "GA2", 3, "0934 320 415"],
  ["HH13", "Phan Văn Đức", "Thôn Phước Hoà", "GA2", 5, "0986 431 526"],
  ["HH14", "Lý Thị Thu", "Thôn Hoà Bình", "GA3", 4, "0905 542 637"],
  ["HH15", "Đỗ Văn Khánh", "Thôn Hoà Bình", "GA3", 6, "0913 653 748"],
  ["HH16", "Ngô Thị Hạnh", "Thôn Đoàn Kết", "GA3", 3, "0976 764 859"],
  ["HH17", "Huỳnh Văn Phúc", "Thôn Hoà Bình", "GA3", 5, "0938 875 960"],
  ["HH18", "Mai Xuân Trường", "Thôn Đoàn Kết", "GA3", 4, "0967 986 071"],
  ["HH19", "Dương Thị Nga", "Thôn Hoà Bình", "GA3", 4, "0919 097 182"],
  ["HH20", "Cao Văn Thịnh", "Thôn Đoàn Kết", "GA3", 5, "0985 108 203"],
  ["HH21", "Tạ Minh Châu", "Thôn Tân Lập", "GA4", 4, "0907 219 314"],
  ["HH22", "Lương Văn Hải", "Thôn Tân Lập", "GA4", 3, "0918 320 425"],
  ["HH23", "Y Kuăl Êban", "Buôn Krông A", "GA4", 6, "0979 431 536"],
  ["HH24", "Nguyễn Thị Yến", "Thôn Tân Lập", null, 4, "0936 542 647"]
];

SA.db.gaCenters = { GA1: [230, 190], GA2: [690, 170], GA3: [470, 410], GA4: [830, 430], none: [130, 470] };

function buildHouseholds() {
  const list = [];
  const appStatus = ["active", "active", "active", "active", "invited", "active", "notInvited"];
  for (let i = 0; i < SA.db.householdSeed.length; i++) {
    const s = SA.db.householdSeed[i];
    const debt = s[3] ? rndInt(4, 62) * 1000000 + rndInt(0, 9) * 100000 : 0;
    list.push({
      id: s[0], code: "HV-" + pad(i + 1, 3), head: s[1], village: s[2], ga: s[3], people: s[4], phone: s[5],
      app: i === 23 ? "notInvited" : i === 21 ? "invited" : appStatus[i % appStatus.length],
      memberSince: (2019 + (i % 6)) + "-0" + ((i % 9) + 1) + "-15",
      capital: (10 + (i % 5) * 5) * 1000000,
      debt: debt,
      lastLog: s[3] ? addDays(SA.today, -rndInt(0, i % 7 === 3 ? 26 : 6)) : null,
      status: "active"
    });
  }
  return list;
}

function plotPolygon(cx, cy, w, h) {
  const j = function0;
  return [
    [cx - w / 2 + j(), cy - h / 2 + j()],
    [cx + w / 2 + j(), cy - h / 2 + j()],
    [cx + w / 2 + j(), cy + h / 2 + j()],
    [cx - w / 2 + j(), cy + h / 2 + j()]
  ];
}

function function0() {
  return rndInt(-6, 6);
}

function buildPlots(households) {
  const list = [];
  const slot = { GA1: 0, GA2: 0, GA3: 0, GA4: 0, none: 0 };
  let n = 1;
  for (const hh of households) {
    const count = hh.id === "HH04" || hh.id === "HH09" || hh.id === "HH15" ? 3 : hh.id === "HH02" || hh.id === "HH11" || hh.id === "HH17" || hh.id === "HH21" ? 2 : 1 + (hh.people % 2);
    const key = hh.ga || "none";
    for (let k = 0; k < count; k++) {
      const s = slot[key]++;
      const center = SA.db.gaCenters[key];
      const col = s % 4;
      const row = Math.floor(s / 4);
      const cx = center[0] - 120 + col * 78;
      const cy = center[1] - 60 + row * 60;
      const area = round2(0.8 + rnd() * 2.6);
      const located = !(hh.id === "HH19" && k === 0) && !(hh.id === "HH23");
      list.push({
        id: "TD-" + pad(n, 3), household: hh.id, name: { vi: "Vườn " + (k + 1), en: "Garden " + (k + 1), zh: "果园 " + (k + 1) },
        ga: hh.ga, area: area, trees: Math.round(area * (hh.ga === "GA4" ? 200 : 160)),
        crop: hh.ga === "GA4" ? "avocado" : "durian",
        variety: hh.ga === "GA4" ? "Booth 7" : hh.ga === "GA2" ? "Monthong" : k % 2 ? "Dona (Monthong)" : "Ri 6",
        planted: 2014 + rndInt(0, 8), located: located,
        geo: located ? plotGeo(cx, cy, rnd(), rnd()) : null,
        poly: located ? plotPolygon(cx, cy, 64, 48) : null, cx: cx, cy: cy,
        landCert: rnd() > 0.15 ? "CS " + rndInt(100000, 999999) : null
      });
      n++;
    }
  }
  return list;
}

SA.db.households = buildHouseholds();
SA.db.plots = buildPlots(SA.db.households);

SA.db.staff = [
  { id: "U01", name: "Nguyễn Minh Khoa", email: "khoa.nm@htx-thuanphat.vn", phone: "0905 001 122", roles: ["admin"], status: "active", lastActive: "2026-12-13T09:12", title: { vi: "Giám đốc", en: "Director", zh: "主任" } },
  { id: "U02", name: "Lê Hoàng Nam", email: "nam.lh@htx-thuanphat.vn", phone: "0905 002 233", roles: ["officer"], status: "active", lastActive: "2026-12-13T08:47", title: { vi: "Cán bộ kỹ thuật", en: "Agronomist", zh: "农艺师" } },
  { id: "U03", name: "Phạm Thu Trang", email: "trang.pt@htx-thuanphat.vn", phone: "0905 003 344", roles: ["officer"], status: "active", lastActive: "2026-12-12T17:20", title: { vi: "Cán bộ kỹ thuật", en: "Agronomist", zh: "农艺师" } },
  { id: "U04", name: "Trần Ngọc Ánh", email: "anh.tn@htx-thuanphat.vn", phone: "0905 004 455", roles: ["accountant"], status: "active", lastActive: "2026-12-13T09:31", title: { vi: "Kế toán trưởng", en: "Chief accountant", zh: "会计主管" } },
  { id: "U05", name: "Vũ Đức Long", email: "long.vd@htx-thuanphat.vn", phone: "0905 005 566", roles: ["storekeeper"], status: "active", lastActive: "2026-12-13T07:58", title: { vi: "Thủ kho", en: "Storekeeper", zh: "仓管员" } },
  { id: "U06", name: "Đinh Thị Hoa", email: "hoa.dt@htx-thuanphat.vn", phone: "0905 006 677", roles: ["accountant", "storekeeper"], status: "active", lastActive: "2026-12-11T16:05", title: { vi: "Kế toán kho", en: "Inventory accountant", zh: "仓库会计" } },
  { id: "U07", name: "Hồ Văn Quang", email: "quang.hv@htx-thuanphat.vn", phone: "0905 007 788", roles: ["officer"], status: "inactive", lastActive: "2026-08-30T10:00", title: { vi: "Cán bộ kỹ thuật (nghỉ việc)", en: "Agronomist (left)", zh: "农艺师（已离职）" } }
];

SA.db.invitations = [
  { id: "INV1", to: "thu.nh@htx-thuanphat.vn", name: "Nguyễn Hoài Thu", roles: ["accountant"], status: "pending", sent: "2026-12-10T14:20", expires: "2026-12-17" },
  { id: "INV2", to: "0918 320 425", name: "Lương Văn Hải", roles: ["farmer"], status: "pending", sent: "2026-12-09T10:05", expires: "2026-12-16" },
  { id: "INV3", to: "0936 542 647", name: "Nguyễn Thị Yến", roles: ["farmer"], status: "expired", sent: "2026-11-28T09:00", expires: "2026-12-05" },
  { id: "INV4", to: "duc.pv@htx-thuanphat.vn", name: "Phan Văn Đức", roles: ["storekeeper"], status: "accepted", sent: "2026-11-20T08:30", expires: "2026-11-27" },
  { id: "INV5", to: "binh.lt@gmail.com", name: "Lâm Thanh Bình", roles: ["officer"], status: "cancelled", sent: "2026-11-02T15:45", expires: "2026-11-09" }
];

SA.db.roles = [
  { id: "admin", system: true, locked: true, members: 1, desc: { vi: "Toàn quyền trong HTX, bao gồm quyền được bổ sung sau này.", en: "Every tenant permission, including ones added later.", zh: "拥有合作社内全部权限，包括日后新增的权限。" } },
  { id: "officer", system: true, members: 3, desc: { vi: "Vùng trồng, mùa vụ, giám sát dịch hại, duyệt nhật ký, thu hoạch.", en: "Growing areas, crop seasons, pest monitoring, log review, harvest.", zh: "种植区、作物季、病虫害监测、日志审核、采收。" } },
  { id: "accountant", system: true, members: 2, desc: { vi: "Vật tư, mua bán, công nợ, chứng từ và báo cáo.", en: "Inputs, trading, debts, vouchers and reports.", zh: "投入品、购销、往来账款、凭证与报表。" } },
  { id: "farmer", system: true, members: 18, desc: { vi: "Ghi nhật ký canh tác cho vườn của hộ mình trên Farm app.", en: "Logs farming activities for the household's own gardens in the Farm app.", zh: "在农场应用中为本户果园记录农事日志。" } },
  { id: "storekeeper", system: false, members: 2, desc: { vi: "Nhập, xuất kho vật tư và nông sản.", en: "Receives and issues inputs and produce.", zh: "投入品与农产品的出入库。" } }
];

SA.db.permGroups = [
  { svc: "admin", module: "tenancy", label: { vi: "Hồ sơ HTX", en: "Cooperative", zh: "合作社资料" }, perms: ["read", "manage"] },
  { svc: "admin", module: "users", label: { vi: "Người dùng & lời mời", en: "Users & invitations", zh: "用户与邀请" }, perms: ["read", "manage"] },
  { svc: "admin", module: "roles", label: { vi: "Vai trò & phân quyền", en: "Roles & permissions", zh: "角色与权限" }, perms: ["read", "manage"] },
  { svc: "admin", module: "members", label: { vi: "Hội viên & hộ", en: "Members & households", zh: "社员与农户" }, perms: ["read", "create", "update", "delete"] },
  { svc: "admin", module: "audit", label: { vi: "Nhật ký hoạt động", en: "Audit log", zh: "审计日志" }, perms: ["read"] },
  { svc: "farm", module: "growingareas", label: { vi: "Vùng trồng", en: "Growing areas", zh: "种植区" }, perms: ["read", "create", "update", "manage"] },
  { svc: "farm", module: "seasons", label: { vi: "Mùa vụ", en: "Crop seasons", zh: "作物季" }, perms: ["read", "create", "update"] },
  { svc: "farm", module: "logs", label: { vi: "Nhật ký canh tác", en: "Farming logs", zh: "农事日志" }, perms: ["read", "create", "approve"] },
  { svc: "farm", module: "harvest", label: { vi: "Thu hoạch", en: "Harvest", zh: "采收" }, perms: ["read", "create", "update"] },
  { svc: "coop", module: "inventory", label: { vi: "Vật tư & kho", en: "Inputs & stock", zh: "投入品与库存" }, perms: ["read", "create", "update", "approve"] },
  { svc: "coop", module: "trading", label: { vi: "Thu mua & bán hàng", en: "Trading", zh: "购销" }, perms: ["read", "create", "update", "approve"] },
  { svc: "coop", module: "accounting", label: { vi: "Kế toán", en: "Accounting", zh: "会计" }, perms: ["read", "create", "post", "manage"] },
  { svc: "trace", module: "batches", label: { vi: "Lô sản phẩm & QR", en: "Product batches & QR", zh: "产品批次与二维码" }, perms: ["read", "create", "manage"] }
];

SA.db.rolePerms = {
  officer: ["admin.tenancy.read", "admin.members.read", "farm.growingareas.read", "farm.growingareas.create", "farm.growingareas.update", "farm.growingareas.manage", "farm.seasons.read", "farm.seasons.create", "farm.seasons.update", "farm.logs.read", "farm.logs.approve", "farm.harvest.read", "farm.harvest.create", "farm.harvest.update", "coop.inventory.read", "trace.batches.read", "trace.batches.create"],
  accountant: ["admin.tenancy.read", "admin.members.read", "farm.harvest.read", "coop.inventory.read", "coop.inventory.create", "coop.inventory.update", "coop.inventory.approve", "coop.trading.read", "coop.trading.create", "coop.trading.update", "coop.trading.approve", "coop.accounting.read", "coop.accounting.create", "coop.accounting.post", "coop.accounting.manage", "trace.batches.read"],
  farmer: ["farm.logs.create", "farm.harvest.create"],
  storekeeper: ["coop.inventory.read", "coop.inventory.create", "coop.inventory.update", "coop.trading.read"]
};

SA.db.conditions = {
  GA1: [
    ["map", "met", "Bản đồ vùng trồng và toạ độ các thửa", "Area map and plot coordinates", "种植区地图及地块坐标"],
    ["logs", "met", "Nhật ký canh tác đầy đủ của 100% hộ", "Complete farming logs for 100% of households", "100% 农户农事日志完整"],
    ["pest", "met", "Giám sát sinh vật gây hại định kỳ 2 tuần/lần", "Pest monitoring every 2 weeks", "每两周一次病虫害监测"],
    ["training", "met", "Tập huấn IPM tối thiểu 2 lần/năm", "IPM training at least twice a year", "每年至少两次 IPM 培训"],
    ["pesticide", "met", "Chỉ sử dụng thuốc BVTV trong danh mục được phép", "Only approved pesticides used", "仅使用许可清单内农药"],
    ["storage", "expiring", "Kho chứa vật tư: ảnh kho và danh sách ra vào — kiểm tra lại trước 15/01/2027", "Input store: photos and entry list — recheck before 15 Jan 2027", "农资仓库：照片及出入登记 — 2027年1月15日前复查"],
    ["dossier", "met", "Hồ sơ bổ sung thông tin vùng trồng năm 2026", "2026 growing area dossier", "2026 年种植区补充资料"]
  ],
  GA2: [
    ["map", "met", "Bản đồ vùng trồng và toạ độ các thửa", "Area map and plot coordinates", "种植区地图及地块坐标"],
    ["logs", "met", "Nhật ký canh tác đầy đủ của 100% hộ", "Complete farming logs for 100% of households", "100% 农户农事日志完整"],
    ["pest", "met", "Giám sát sinh vật gây hại định kỳ 2 tuần/lần", "Pest monitoring every 2 weeks", "每两周一次病虫害监测"],
    ["training", "met", "Tập huấn IPM tối thiểu 2 lần/năm", "IPM training at least twice a year", "每年至少两次 IPM 培训"],
    ["pesticide", "unmet", "1 nhật ký dùng thuốc ngoài danh mục (Carbendazim) chưa xử lý", "1 log uses a non-approved pesticide (Carbendazim), unresolved", "1 条日志使用了清单外农药（多菌灵），尚未处理"],
    ["renewal", "expiring", "Mã số vùng trồng hết hạn 20/01/2027 — cần nộp hồ sơ gia hạn", "Code expires 20 Jan 2027 — renewal dossier needed", "代码将于2027年1月20日到期 — 需提交续期资料"],
    ["dossier", "unmet", "Hồ sơ bổ sung thông tin vùng trồng năm 2026 chưa xuất", "2026 growing area dossier not exported", "2026 年种植区补充资料尚未导出"]
  ],
  GA3: [
    ["map", "unmet", "1 thửa chưa có toạ độ (Dương Thị Nga — Vườn 1)", "1 plot without coordinates (Duong Thi Nga — Garden 1)", "1 块地无坐标（Duong Thi Nga — 果园 1）"],
    ["logs", "unmet", "2 hộ không có nhật ký trong 14 ngày qua", "2 households with no logs in the last 14 days", "2 户近14天无日志"],
    ["pest", "met", "Giám sát sinh vật gây hại định kỳ 2 tuần/lần", "Pest monitoring every 2 weeks", "每两周一次病虫害监测"],
    ["training", "unmet", "Thiếu ảnh buổi tập huấn IPM ngày 18/11/2026", "Photos missing for the IPM training on 18 Nov 2026", "缺少2026年11月18日 IPM 培训照片"],
    ["pesticide", "met", "Chỉ sử dụng thuốc BVTV trong danh mục được phép và yêu cầu thị trường Trung Quốc", "Only pesticides approved and allowed for China", "仅使用许可且符合中国市场要求的农药"],
    ["questionnaire", "met", "Phiếu điều tra vườn trồng (种植场调查表)", "Plantation questionnaire (种植场调查表)", "种植场调查表"],
    ["dossier", "expiring", "Hồ sơ năm 2026 đang soạn — hạn nộp 31/12/2026", "2026 dossier in progress — due 31 Dec 2026", "2026 年资料编制中 — 截止2026年12月31日"]
  ],
  GA4: [
    ["certificate", "unmet", "Chờ giấy chứng nhận mã số vùng trồng", "Waiting for the code certificate", "等待种植区代码证书"],
    ["map", "unmet", "1 hộ chưa định vị vườn (Y Kuăl Êban)", "1 household not located (Y Kual Eban)", "1 户果园未定位（Y Kual Eban）"],
    ["logs", "met", "Nhật ký canh tác đầy đủ của 100% hộ", "Complete farming logs for 100% of households", "100% 农户农事日志完整"],
    ["pest", "unmet", "Chưa đặt bẫy giám sát", "No monitoring traps placed", "尚未布设监测诱捕器"],
    ["training", "met", "Tập huấn IPM tối thiểu 2 lần/năm", "IPM training at least twice a year", "每年至少两次 IPM 培训"]
  ]
};

SA.db.stageDefs = {
  recovery: { vi: "Phục hồi sau thu hoạch", en: "Post-harvest recovery", zh: "采后恢复" },
  induction: { vi: "Xử lý ra hoa", en: "Flower induction", zh: "催花处理" },
  budding: { vi: "Mắt cua", en: "Flower bud (crab-eye)", zh: "花芽（蟹眼）期" },
  anthesis: { vi: "Nở nhụy", en: "Anthesis", zh: "开花吐蕊" },
  flowering: { vi: "Ra hoa – thụ phấn", en: "Flowering & pollination", zh: "开花授粉" },
  fruit: { vi: "Phát triển trái", en: "Fruit development", zh: "果实发育" },
  harvest: { vi: "Thu hoạch", en: "Harvest", zh: "采收" },
  vegetative: { vi: "Phát triển lá", en: "Leaf development", zh: "叶片发育" }
};

SA.db.seasons = [
  {
    id: "S1", ga: "GA1", crop: "durian", year: 2027, name: { vi: "Vụ sầu riêng 2027", en: "Durian season 2027", zh: "2027 年榴莲季" },
    start: "2026-10-01", harvestFrom: "2027-07-15", harvestTo: "2027-09-30", status: "active", sop: "SOP-DUR-01",
    stages: [["recovery", "2026-10-01", "2026-10-20"], ["vegetative", "2026-10-21", "2026-11-14"], ["induction", "2026-11-15", "2026-12-20"], ["budding", "2026-12-21", "2027-01-31"], ["anthesis", "2027-02-01", "2027-02-15"], ["fruit", "2027-02-16", "2027-07-14"], ["harvest", "2027-07-15", "2027-09-30"]],
    estimate: 612000, actual: 0, sold: 0, inputPlan: "approved"
  },
  {
    id: "S2", ga: "GA2", crop: "durian", year: 2026, name: { vi: "Vụ nghịch 2026 – Monthong", en: "Off-season 2026 – Monthong", zh: "2026 反季 – 金枕" },
    start: "2026-04-01", harvestFrom: "2026-12-01", harvestTo: "2027-01-31", status: "active", sop: "SOP-DUR-02",
    stages: [["recovery", "2026-04-01", "2026-04-20"], ["vegetative", "2026-04-21", "2026-05-15"], ["induction", "2026-05-16", "2026-06-20"], ["budding", "2026-06-21", "2026-07-31"], ["anthesis", "2026-08-01", "2026-08-10"], ["fruit", "2026-08-11", "2026-11-30"], ["harvest", "2026-12-01", "2027-01-31"]],
    estimate: 248000, actual: 0, sold: 0, inputPlan: "approved"
  },
  {
    id: "S3", ga: "GA3", crop: "durian", year: 2027, name: { vi: "Vụ sầu riêng xuất khẩu 2027", en: "Export durian season 2027", zh: "2027 年出口榴莲季" },
    start: "2026-10-10", harvestFrom: "2027-07-20", harvestTo: "2027-09-30", status: "active", sop: "SOP-DUR-01",
    stages: [["recovery", "2026-10-10", "2026-10-31"], ["vegetative", "2026-11-01", "2026-11-20"], ["induction", "2026-11-21", "2026-12-25"], ["budding", "2026-12-26", "2027-02-05"], ["anthesis", "2027-02-06", "2027-02-20"], ["fruit", "2027-02-21", "2027-07-19"], ["harvest", "2027-07-20", "2027-09-30"]],
    estimate: 705000, actual: 0, sold: 0, inputPlan: "pending"
  },
  {
    id: "S4", ga: "GA1", crop: "durian", year: 2026, name: { vi: "Vụ sầu riêng 2026", en: "Durian season 2026", zh: "2026 年榴莲季" },
    start: "2025-10-01", harvestFrom: "2026-07-15", harvestTo: "2026-09-30", status: "completed", sop: "SOP-DUR-01",
    stages: [["recovery", "2025-10-01", "2025-10-20"], ["vegetative", "2025-10-21", "2025-11-14"], ["induction", "2025-11-15", "2025-12-20"], ["budding", "2025-12-21", "2026-01-31"], ["anthesis", "2026-02-01", "2026-02-15"], ["fruit", "2026-02-16", "2026-07-14"], ["harvest", "2026-07-15", "2026-09-30"]],
    estimate: 560000, actual: 584300, sold: 584300, inputPlan: "approved"
  },
  {
    id: "S5", ga: "GA4", crop: "avocado", year: 2027, name: { vi: "Vụ bơ 2027", en: "Avocado season 2027", zh: "2027 年牛油果季" },
    start: "2027-01-05", harvestFrom: "2027-06-15", harvestTo: "2027-09-15", status: "planned", sop: "SOP-AVO-01",
    stages: [["vegetative", "2027-01-05", "2027-02-10"], ["flowering", "2027-02-11", "2027-03-31"], ["fruit", "2027-04-01", "2027-06-14"], ["harvest", "2027-06-15", "2027-09-15"]],
    estimate: 180000, actual: 0, sold: 0, inputPlan: "draft"
  }
];

SA.db.inputs = [
  { id: "F01", kind: "fertilizer", name: "NPK 16-16-8+TE", ai: "N 16% · P₂O₅ 16% · K₂O 8%", unit: "kg", pack: "50 kg", price: 16400, phi: null, approved: true, min: 1500 },
  { id: "F02", kind: "fertilizer", name: "NPK 12-12-17+TE", ai: "N 12% · P₂O₅ 12% · K₂O 17%", unit: "kg", pack: "50 kg", price: 17600, phi: null, approved: true, min: 1500 },
  { id: "F03", kind: "fertilizer", name: "Phân hữu cơ vi sinh Trichoderma", ai: "OM 22% · Trichoderma 1×10⁶ CFU/g", unit: "kg", pack: "50 kg", price: 5200, phi: null, approved: true, min: 3000 },
  { id: "F04", kind: "fertilizer", name: "Kali sulfat (K₂SO₄)", ai: "K₂O 50%", unit: "kg", pack: "25 kg", price: 20400, phi: null, approved: true, min: 500 },
  { id: "F05", kind: "fertilizer", name: "Canxi – Bo 18-0,4", ai: "CaO 18% · B 0,4%", unit: "L", pack: "1 L", price: 95000, phi: null, approved: true, min: 60 },
  { id: "F06", kind: "fertilizer", name: "NPK 10-60-10 (phân bón lá)", ai: "N 10% · P₂O₅ 60% · K₂O 10%", unit: "kg", pack: "1 kg", price: 92000, phi: null, approved: true, min: 20 },
  { id: "F07", kind: "fertilizer", name: "Vôi nông nghiệp (CaO)", ai: "CaO 90%", unit: "kg", pack: "25 kg", price: 3200, phi: null, approved: true, min: 1000 },
  { id: "R01", kind: "regulator", name: "Paclobutrazol 15WP", ai: "Paclobutrazol 15%", unit: "kg", pack: "1 kg", price: 180000, phi: 60, approved: true, min: 40, reg: "PGR-0331" },
  { id: "P01", kind: "pesticide", name: "Abamectin 3.6EC", ai: "Abamectin 36 g/L", unit: "mL", pack: "480 mL", price: 210, phi: 7, approved: true, min: 9600, reg: "BVTV-1187", target: { vi: "Nhện đỏ, rầy xanh", en: "Red mites, leafhoppers", zh: "红蜘蛛、绿叶蝉" } },
  { id: "P02", kind: "pesticide", name: "Emamectin benzoate 5WG", ai: "Emamectin benzoate 50 g/kg", unit: "g", pack: "100 g", price: 650, phi: 7, approved: true, min: 3000, reg: "BVTV-2214", target: { vi: "Sâu đục trái", en: "Fruit borer", zh: "蛀果虫" } },
  { id: "P03", kind: "pesticide", name: "Azoxystrobin 250SC", ai: "Azoxystrobin 250 g/L", unit: "mL", pack: "1 L", price: 640, phi: 7, approved: true, min: 8000, reg: "BVTV-0902", target: { vi: "Thán thư, đốm lá", en: "Anthracnose, leaf spot", zh: "炭疽病、叶斑病" } },
  { id: "P04", kind: "pesticide", name: "Metalaxyl-M + Mancozeb 68WG", ai: "Metalaxyl-M 40 g/kg + Mancozeb 640 g/kg", unit: "g", pack: "1 kg", price: 330, phi: 14, approved: true, min: 15000, reg: "BVTV-0418", target: { vi: "Nứt thân xì mủ (Phytophthora)", en: "Phytophthora stem canker", zh: "疫霉茎溃疡病" } },
  { id: "P05", kind: "pesticide", name: "Fosetyl-aluminium 80WP", ai: "Fosetyl-Al 800 g/kg", unit: "g", pack: "1 kg", price: 410, phi: 14, approved: true, min: 10000, reg: "BVTV-0775", target: { vi: "Thối rễ (Phytophthora)", en: "Root rot (Phytophthora)", zh: "根腐病（疫霉）" } },
  { id: "P06", kind: "pesticide", name: "Spirotetramat 150OD", ai: "Spirotetramat 150 g/L", unit: "mL", pack: "500 mL", price: 1150, phi: 14, approved: true, min: 4000, reg: "BVTV-3021", target: { vi: "Rệp sáp", en: "Mealybugs", zh: "粉蚧" }, marketNote: "cn" },
  { id: "P07", kind: "pesticide", name: "Carbendazim 50SC", ai: "Carbendazim 500 g/L", unit: "mL", pack: "—", price: 0, phi: 14, approved: false, min: 0, banned: true },
  { id: "P08", kind: "pesticide", name: "Chlorpyrifos ethyl 48EC", ai: "Chlorpyrifos 480 g/L", unit: "mL", pack: "—", price: 0, phi: 21, approved: false, min: 0, banned: true },
  { id: "P09", kind: "pesticide", name: "Bamectin 5.55EC", ai: "Abamectin", unit: "mL", pack: "450 mL", price: 260, phi: 7, approved: true, min: 4500, target: { vi: "Sâu ăn lá, sâu ăn quả", en: "Leaf and fruit worms", zh: "食叶、食果害虫" } },
  { id: "P10", kind: "pesticide", name: "Movento 150OD", ai: "Spirotetramat", unit: "mL", pack: "500 mL", price: 1320, phi: 7, approved: true, min: 3000, target: { vi: "Bọ trĩ, rệp sáp", en: "Thrips, mealybugs", zh: "蓟马、粉蚧" } },
  { id: "P11", kind: "pesticide", name: "Amistar 250SC", ai: "Azoxystrobin 250 g/L", unit: "mL", pack: "250 mL", price: 980, phi: 7, approved: true, min: 2500, target: { vi: "Thán thư", en: "Anthracnose", zh: "炭疽病" } },
  { id: "P12", kind: "pesticide", name: "Actinovate 1SP", ai: "Streptomyces lydicus", unit: "g", pack: "100 g", price: 1450, phi: 1, approved: true, min: 1000, target: { vi: "Xì mủ nứt thân", en: "Stem canker and gummosis", zh: "茎干流胶病" } },
  { id: "P13", kind: "pesticide", name: "Agri-Fos 400SL", ai: "Phosphorous acid", unit: "mL", pack: "1 L", price: 310, phi: 1, approved: true, min: 5000, target: { vi: "Phòng nấm", en: "Fungal prevention", zh: "真菌预防" } },
  { id: "P14", kind: "pesticide", name: "Orande 280SC", ai: "Mandipropamid 250 g/L + Oxathiapiprolin 30 g/L", unit: "mL", pack: "240 mL", price: 2600, phi: 7, approved: true, min: 1200, target: { vi: "Thối quả", en: "Fruit rot", zh: "果腐病" } },
  { id: "T01", kind: "monitoring", name: "Bẫy dính vàng 25×40 cm", ai: "—", unit: "pcs", pack: "1", price: 8000, phi: null, approved: true, min: 200 },
  { id: "T02", kind: "monitoring", name: "Thuốc dẫn dụ ruồi đục quả (bẫy dẫn dụ)", ai: "Protein thuỷ phân 25%", unit: "L", pack: "1 L", price: 120000, phi: 1, approved: true, min: 30 }
];

SA.db.services = [
  { id: "SV1", name: { vi: "Phun thuốc bằng drone", en: "Drone spraying", zh: "无人机喷药" }, unit: { vi: "ha", en: "ha", zh: "公顷" }, price: 250000 },
  { id: "SV2", name: { vi: "Bón phân cơ giới", en: "Mechanised fertilizing", zh: "机械施肥" }, unit: { vi: "ha", en: "ha", zh: "公顷" }, price: 180000 },
  { id: "SV3", name: { vi: "Tỉa cành, tạo tán", en: "Pruning and canopy shaping", zh: "修枝整形" }, unit: { vi: "cây", en: "tree", zh: "株" }, price: 15000 },
  { id: "SV4", name: { vi: "Phân tích mẫu đất", en: "Soil sample analysis", zh: "土壤样品分析" }, unit: { vi: "mẫu", en: "sample", zh: "样" }, price: 450000 }
];

SA.db.activityTypes = {
  fertilize: { icon: "sprout", vi: "Bón phân", en: "Fertilizing", zh: "施肥" },
  spray: { icon: "spray", vi: "Phun thuốc BVTV", en: "Pesticide spraying", zh: "喷施农药" },
  prune: { icon: "scissors", vi: "Tỉa cành", en: "Pruning", zh: "修枝" },
  pollinate: { icon: "flower", vi: "Thụ phấn", en: "Pollination", zh: "授粉" },
  irrigate: { icon: "droplet", vi: "Tưới nước", en: "Irrigation", zh: "灌溉" },
  regulate: { icon: "flask", vi: "Xử lý ra hoa", en: "Flower induction", zh: "催花" },
  weed: { icon: "leaf", vi: "Làm cỏ", en: "Weeding", zh: "除草" },
  inspect: { icon: "search", vi: "Kiểm tra vườn", en: "Orchard inspection", zh: "巡园检查" },
  foliar: { icon: "spray", vi: "Phun phân bón lá", en: "Foliar feeding", zh: "喷施叶面肥" },
  lime: { icon: "layers", vi: "Bón vôi", en: "Liming", zh: "施石灰" },
  thin: { icon: "scissors", vi: "Tỉa quả", en: "Fruit thinning", zh: "疏果" },
  till: { icon: "sprout", vi: "Xới đất", en: "Soil loosening", zh: "松土" },
  drain: { icon: "droplet", vi: "Xiết nước", en: "Water withholding", zh: "控水" },
  residue: { icon: "trash", vi: "Thu gom tàn dư thực vật", en: "Plant residue collection", zh: "清理植物残体" },
  packaging: { icon: "package", vi: "Thu gom vỏ thuốc BVTV", en: "Pesticide packaging collection", zh: "回收农药包装" },
  harvest: { icon: "basket", vi: "Thu hoạch", en: "Harvest", zh: "采收" }
};

SA.db.flagDefs = {
  nonApproved: { tone: "danger", vi: "Thuốc ngoài danh mục được phép", en: "Non-approved pesticide", zh: "清单外农药" },
  phi: { tone: "danger", vi: "Thu hoạch trong thời gian cách ly", en: "Harvest inside pre-harvest interval", zh: "安全间隔期内采收" },
  gps: { tone: "warning", vi: "Vị trí GPS ngoài ranh giới thửa", en: "GPS outside plot boundary", zh: "GPS 位于地块边界外" },
  noPhoto: { tone: "warning", vi: "Thiếu ảnh minh chứng", en: "Missing photo evidence", zh: "缺少照片佐证" },
  dose: { tone: "warning", vi: "Liều lượng vượt khuyến cáo", en: "Dose above label rate", zh: "剂量超出推荐" },
  phiMissing: { tone: "warning", vi: "Thiếu thời gian cách ly", en: "Missing pre-harvest interval", zh: "缺少安全间隔期" }
};

function hhSeason(hh) {
  return hh.ga === "GA1" ? "S1" : hh.ga === "GA2" ? "S2" : hh.ga === "GA3" ? "S3" : null;
}

function stageAt(season, iso) {
  for (const st of season.stages) if (iso >= st[1] && iso <= st[2]) return st[0];
  return season.stages[0][0];
}

function plotsOf(hhId) {
  return filterBy(SA.db.plots, "household", hhId);
}

function logInputsFor(type, stage) {
  if (type === "fertilize") return stage === "harvest" || stage === "fruit" ? [["F02", "1,5 kg/cây"], ["F05", "30 mL/16 L nước"]] : [["F01", "1,2 kg/cây"], ["F03", "5 kg/cây"]];
  if (type === "regulate") return [["R01", "15 g/m tán"]];
  if (type === "spray") return stage === "harvest" ? [["P03", "10 mL/16 L nước"]] : rnd() > 0.5 ? [["P04", "50 g/16 L nước"]] : [["P01", "4 mL/16 L nước"], ["P06", "8 mL/16 L nước"]];
  return [];
}

function buildLogs() {
  const list = [];
  const typesBySeason = {
    S1: ["regulate", "spray", "fertilize", "irrigate", "prune", "spray", "irrigate"],
    S2: ["harvest", "spray", "fertilize", "irrigate", "harvest", "weed"],
    S3: ["regulate", "spray", "irrigate", "fertilize", "prune"]
  };
  const active = SA.db.households.filter(hasSeason);
  let n = 1;
  for (let day = 0; day < 12; day++) {
    const iso = addDays(SA.today, -day);
    const perDay = day === 0 ? 7 : day < 3 ? 5 : 3;
    for (let k = 0; k < perDay; k++) {
      const hh = active[(day * 5 + k * 3) % active.length];
      const seasonId = hhSeason(hh);
      const season = byId(SA.db.seasons, seasonId);
      const stage = stageAt(season, iso);
      const type = rndPick(typesBySeason[seasonId]);
      const plots = plotsOf(hh.id);
      const plot = plots[k % plots.length];
      const status = day === 0 || (day === 1 && k < 3) || (day === 2 && k < 1) ? "waiting" : rnd() > 0.1 ? "approved" : "rejected";
      list.push({
        id: "NK-2612-" + pad(400 - n, 3), household: hh.id, plot: plot.id, season: seasonId, stage: stage, type: type,
        at: iso + "T" + pad(day === 0 ? 5 + (k % 4) : 6 + ((k * 2 + day) % 11)) + ":" + pad((k * 17 + day * 7) % 60),
        inputs: logInputsFor(type, stage).map(toLogInput),
        qty: type === "harvest" ? rndInt(8, 26) * 100 : null,
        photos: type === "irrigate" ? 1 : 2 + (k % 2), gpsInside: true, offline: (k + day) % 4 === 0,
        status: status, flags: [], reason: status === "rejected" ? "photo" : null, by: hh.head
      });
      n++;
    }
  }
  return list;
}

function hasSeason(hh) {
  return !!hhSeason(hh);
}

function toLogInput(pair) {
  const inp = byId(SA.db.inputs, pair[0]);
  return { input: pair[0], dose: pair[1], approved: inp.approved, phi: inp.phi };
}

function seedLogFlags(logs) {
  const waiting = logs.filter(isWaiting);
  if (waiting[0]) {
    waiting[0].type = "spray";
    waiting[0].inputs = [{ input: "P07", dose: "15 mL/16 L nước", approved: false, phi: 14 }];
    waiting[0].flags = ["nonApproved"];
    waiting[0].household = "HH11";
    waiting[0].plot = plotsOf("HH11")[0].id;
    waiting[0].season = "S2";
    waiting[0].stage = "harvest";
  }
  if (waiting[1]) {
    waiting[1].type = "harvest";
    waiting[1].qty = 1850;
    waiting[1].inputs = [];
    waiting[1].flags = ["phi"];
    waiting[1].household = "HH12";
    waiting[1].plot = plotsOf("HH12")[0].id;
    waiting[1].season = "S2";
    waiting[1].stage = "harvest";
    waiting[1].phiNote = { input: "P03", sprayed: addDays(SA.today, -3), safe: addDays(SA.today, 4) };
  }
  if (waiting[3]) {
    waiting[3].gpsInside = false;
    waiting[3].flags = ["gps"];
  }
  if (waiting[5]) {
    waiting[5].type = "spray";
    waiting[5].inputs = [{ input: "P04", dose: "90 mL/16 L nước", approved: true, phi: 14 }];
    waiting[5].photos = 0;
    waiting[5].flags = ["noPhoto", "dose"];
  }
}

function isWaiting(log) {
  return log.status === "waiting";
}

SA.db.pestDefs = {
  none: { vi: "Không phát hiện", en: "None detected", zh: "未发现" },
  hopper: { vi: "Rầy", en: "Leafhoppers", zh: "叶蝉" },
  thrips: { vi: "Bọ trĩ", en: "Thrips", zh: "蓟马" },
  leafworm: { vi: "Sâu ăn lá", en: "Leaf worms", zh: "食叶害虫" },
  fruitworm: { vi: "Sâu ăn quả", en: "Fruit worms", zh: "食果害虫" },
  mealybug: { vi: "Rệp sáp", en: "Mealybugs", zh: "粉蚧" },
  anthracnose: { vi: "Thán thư", en: "Anthracnose", zh: "炭疽病" },
  fruitrot: { vi: "Thối quả", en: "Fruit rot", zh: "果腐病" },
  canker: { vi: "Xì mủ nứt thân", en: "Stem canker and gummosis", zh: "茎干流胶病" },
  fungus: { vi: "Phòng nấm", en: "Fungal prevention", zh: "真菌预防" }
};

SA.db.pestByInput = { P01: "hopper", P03: "anthracnose", P04: "canker", P07: "anthracnose" };

function fillLogPests(logs) {
  for (let i = 0; i < logs.length; i++) {
    const log = logs[i];
    if (log.type === "irrigate" && i % 2) log.type = "inspect";
    log.pest = log.type === "inspect" ? "none" : log.inputs.length ? SA.db.pestByInput[log.inputs[0].input] || null : null;
  }
}

SA.db.logs = buildLogs();
seedLogFlags(SA.db.logs);
fillLogPests(SA.db.logs);

SA.db.rejectReasons = [
  ["photo", "Ảnh không rõ hoặc không đúng hoạt động", "Photo unclear or does not show the activity", "照片不清晰或与作业不符"],
  ["dose", "Liều lượng không đúng khuyến cáo", "Dose differs from the label rate", "剂量与推荐不符"],
  ["input", "Vật tư không có trong danh mục được phép", "Input is not on the approved list", "投入品不在许可清单内"],
  ["gps", "Vị trí không thuộc thửa đã đăng ký", "Location is outside the registered plot", "位置不在登记地块内"],
  ["other", "Lý do khác", "Other reason", "其他原因"]
];

function buildHarvests() {
  const list = [];
  const growers = ["HH08", "HH09", "HH10", "HH11", "HH12", "HH13"];
  let n = 1;
  for (let day = 12; day >= 0; day--) {
    if (day % 2 === 1 && day > 1) continue;
    for (let k = 0; k < 2; k++) {
      const hh = growers[(day + k * 3) % growers.length];
      const qty = rndInt(9, 24) * 100;
      const a = Math.round(qty * (0.55 + rnd() * 0.2));
      const b = Math.round(qty * 0.22);
      const reject = Math.round(qty * 0.04);
      const batched = day > 1 || (day === 1 && k === 0);
      list.push({
        id: "TH-2612-" + pad(n, 3), household: hh, plot: plotsOf(hh)[0].id, season: "S2", date: addDays(SA.today, -day),
        qty: qty, gradeA: a, gradeB: b, gradeC: qty - a - b - reject, reject: reject,
        phiFlag: hh === "HH12" && day === 0, batch: batched ? "HB-2612-" + pad(Math.ceil((13 - day) / 2), 2) : null, photos: 2
      });
      n++;
    }
  }
  return list;
}

SA.db.harvests = buildHarvests();

function buildHarvestBatches(harvests) {
  const map = {};
  const list = [];
  for (const h of harvests) {
    if (!h.batch) continue;
    if (!map[h.batch]) {
      map[h.batch] = { id: h.batch, ga: "GA2", season: "S2", date: h.date, records: [], qty: 0, product: null };
      list.push(map[h.batch]);
    }
    map[h.batch].records.push(h.id);
    map[h.batch].qty += h.qty;
  }
  return list;
}

SA.db.harvestBatches = buildHarvestBatches(SA.db.harvests);

function buildProductBatches(hbs) {
  const list = [];
  const sync = ["synced", "synced", "synced", "synced", "failed", "syncing", "synced"];
  for (let i = 0; i < hbs.length; i++) {
    const hb = hbs[i];
    const d = hb.date.replace(/-/g, "").slice(2);
    const pb = {
      id: "LSP-66PH-" + d + "-" + pad(i + 1, 2), harvestBatch: hb.id, ga: hb.ga, season: hb.season, date: hb.date,
      product: { vi: "Sầu riêng Monthong tươi", en: "Fresh Monthong durian", zh: "新鲜金枕榴莲" }, qty: hb.qty,
      qr: i < hbs.length - 1, printed: i < hbs.length - 2, sync: i === hbs.length - 1 ? "pending" : sync[i % sync.length],
      ministryRef: i === hbs.length - 1 ? null : "VNTR-66-2612-" + pad(3410 + i * 7, 6),
      sold: i < hbs.length - 2 ? "sold" : "inStock", scans: i < hbs.length - 2 ? rndInt(4, 61) : 0
    };
    hb.product = pb.id;
    list.push(pb);
  }
  return list;
}

SA.db.productBatches = buildProductBatches(SA.db.harvestBatches);

SA.db.warehouses = [
  { id: "WH1", name: { vi: "Kho vật tư Tân Lập", en: "Tan Lap input warehouse", zh: "Tan Lap 投入品仓库" }, kind: "inputs", keeper: "Vũ Đức Long" },
  { id: "WH2", name: { vi: "Điểm thu mua Phước Hoà", en: "Phuoc Hoa collection point", zh: "Phuoc Hoa 收购点" }, kind: "produce", keeper: "Đinh Thị Hoa" }
];

SA.db.stock = [
  { input: "F01", onHand: 6200, reserved: 4100, lots: [["NPK-2610-A", "2028-10-01", 2200], ["NPK-2611-B", "2028-11-15", 4000]] },
  { input: "F02", onHand: 1350, reserved: 3600, lots: [["NPK17-2609", "2028-09-01", 1350]] },
  { input: "F03", onHand: 12500, reserved: 9800, lots: [["HCVS-2611", "2027-11-30", 12500]] },
  { input: "F04", onHand: 875, reserved: 600, lots: [["K2SO4-2608", "2029-08-01", 875]] },
  { input: "F05", onHand: 142, reserved: 90, lots: [["CABO-2607", "2027-07-31", 142]] },
  { input: "R01", onHand: 36, reserved: 52, lots: [["PBZ-2609", "2028-09-30", 36]] },
  { input: "P01", onHand: 14400, reserved: 6200, lots: [["ABA-2603", "2027-02-28", 4800], ["ABA-2610", "2028-10-31", 9600]] },
  { input: "P02", onHand: 2600, reserved: 1800, lots: [["EMA-2605", "2028-05-31", 2600]] },
  { input: "P03", onHand: 9000, reserved: 4000, lots: [["AZO-2604", "2027-01-31", 3000], ["AZO-2611", "2028-11-30", 6000]] },
  { input: "P04", onHand: 21000, reserved: 18500, lots: [["MMZ-2608", "2028-08-31", 21000]] },
  { input: "P05", onHand: 7000, reserved: 9000, lots: [["FOS-2607", "2028-07-31", 7000]] },
  { input: "P06", onHand: 6500, reserved: 3000, lots: [["SPI-2609", "2028-09-30", 6500]] },
  { input: "T01", onHand: 340, reserved: 120, lots: [["BDV-2610", "2029-01-01", 340]] },
  { input: "T02", onHand: 22, reserved: 40, lots: [["PRO-2611", "2027-05-31", 22]] }
];

SA.db.suppliers = [
  { id: "SUP1", name: "Đại lý vật tư nông nghiệp Hưng Thịnh", kind: "dealer", taxCode: "6001234561", phone: "0262 3 777 120", payable: 186400000, terms: { vi: "Trả cuối vụ (120 ngày)", en: "End of season (120 days)", zh: "季末付款（120天）" } },
  { id: "SUP2", name: "Công ty CP Phân bón Miền Trung Xanh", kind: "manufacturer", taxCode: "4101234562", phone: "0256 3 811 900", payable: 94500000, terms: { vi: "60 ngày", en: "60 days", zh: "60 天" } },
  { id: "SUP3", name: "Công ty TNHH Nông dược Cao Nguyên", kind: "manufacturer", taxCode: "5801234563", phone: "0263 3 922 455", payable: 41200000, terms: { vi: "30 ngày", en: "30 days", zh: "30 天" } }
];

SA.db.purchaseOrders = [
  { id: "PO-2612-004", supplier: "SUP2", date: "2026-12-11", status: "sent", due: "2027-02-09", lines: [["F02", 3000, 17200], ["F03", 5000, 5000]], received: 0 },
  { id: "PO-2612-003", supplier: "SUP3", date: "2026-12-08", status: "partReceived", due: "2027-01-07", lines: [["P05", 5000, 395], ["R01", 30, 176000], ["T02", 40, 118000]], received: 0.5 },
  { id: "PO-2612-001", supplier: "SUP1", date: "2026-12-02", status: "received", due: "2027-04-01", lines: [["F01", 4000, 16100], ["P04", 10000, 320]], received: 1 },
  { id: "PO-2611-019", supplier: "SUP1", date: "2026-11-24", status: "received", due: "2027-03-24", lines: [["P01", 9600, 205], ["P03", 6000, 630], ["P06", 3000, 1120]], received: 1 },
  { id: "PO-2611-012", supplier: "SUP2", date: "2026-11-10", status: "received", due: "2027-01-09", lines: [["F03", 12500, 5100], ["F04", 500, 20000]], received: 1 },
  { id: "PO-2612-005", supplier: "SUP1", date: "2026-12-13", status: "draft", due: "2027-04-12", lines: [["P04", 8000, 320]], received: 0 }
];

SA.db.issues = [
  { id: "PX-2612-031", household: "HH03", date: "2026-12-13", mode: "credit", lines: [["R01", 2, 180000], ["F01", 300, 16400]], services: [], status: "posted" },
  { id: "PX-2612-030", household: "HH15", date: "2026-12-12", mode: "credit", lines: [["P04", 1500, 330], ["P05", 1000, 410]], services: [["SV1", 2.4]], status: "posted" },
  { id: "PX-2612-029", household: "HH09", date: "2026-12-12", mode: "credit", lines: [["F02", 250, 17600], ["F05", 6, 95000]], services: [], status: "posted" },
  { id: "PX-2612-028", household: "HH01", date: "2026-12-11", mode: "allocation", lines: [["T01", 12, 8000], ["T02", 2, 120000]], services: [], status: "posted" },
  { id: "PX-2612-027", household: "HH17", date: "2026-12-10", mode: "credit", lines: [["R01", 3, 180000]], services: [["SV3", 120]], status: "posted" },
  { id: "PX-2612-026", household: "HH06", date: "2026-12-09", mode: "credit", lines: [["F01", 450, 16400], ["F03", 800, 5200]], services: [["SV2", 2.1]], status: "posted" }
];

SA.db.reconciliation = [
  { household: "HH14", issued: [["P04", 1500], ["F01", 300]], logged: [["P04", 1500], ["F01", 300]], gap: "matched" },
  { household: "HH15", issued: [["P04", 1500], ["P05", 1000]], logged: [["P04", 1500]], gap: "issuedNotLogged", input: "P05", qty: 1000, status: "unexplained" },
  { household: "HH16", issued: [["F01", 250]], logged: [["F01", 250], ["P02", 200]], gap: "loggedNotIssued", input: "P02", qty: 200, status: "explained", note: { vi: "Mua tại đại lý Hưng Thịnh, có hoá đơn (ảnh đính kèm).", en: "Bought at Hung Thinh dealer, invoice photo attached.", zh: "在 Hung Thinh 经销商购买，附发票照片。" } },
  { household: "HH17", issued: [["R01", 3]], logged: [["R01", 5]], gap: "overDose", input: "R01", qty: 2, status: "unexplained" },
  { household: "HH18", issued: [["F03", 600]], logged: [["F03", 600]], gap: "matched" },
  { household: "HH19", issued: [["P01", 480]], logged: [], gap: "issuedNotLogged", input: "P01", qty: 480, status: "unexplained" },
  { household: "HH20", issued: [["F01", 400], ["P04", 1000]], logged: [["F01", 400], ["P04", 1000]], gap: "matched" }
];

SA.db.partners = [
  { id: "CUS1", name: "Công ty TNHH Tây Nguyên Fresh", kind: "packing", taxCode: "6001556677", contact: "Trần Quốc Vinh", phone: "0262 3 666 789", receivable: 412800000 },
  { id: "CUS2", name: "Công ty CP XNK Nông sản Hưng Phát", kind: "exporter", taxCode: "0312345678", contact: "Lâm Bảo Ngọc", phone: "028 3 822 4567", receivable: 0 },
  { id: "CUS3", name: "Chuỗi cửa hàng thực phẩm Xanh Mart", kind: "retail", taxCode: "0109876543", contact: "Đỗ Thu Hà", phone: "024 3 933 2211", receivable: 38500000 }
];

SA.db.contracts = [
  { id: "HĐ-2026-007", partner: "CUS1", crop: "durian", product: { vi: "Sầu riêng Monthong tươi — vụ nghịch 2026", en: "Fresh Monthong durian — off-season 2026", zh: "新鲜金枕榴莲 — 2026 反季" }, volume: 120000, delivered: 0, from: "2026-12-01", to: "2027-01-31", prices: [["A", 92000], ["B", 78000], ["C", 55000]], status: "active", season: "S2" },
  { id: "HĐ-2026-011", partner: "CUS2", crop: "durian", product: { vi: "Sầu riêng Ri 6 xuất khẩu Trung Quốc — vụ 2027", en: "Ri 6 durian for export to China — 2027", zh: "出口中国 Ri 6 榴莲 — 2027 季" }, volume: 300000, delivered: 0, from: "2027-07-15", to: "2027-09-30", prices: [["A", 85000], ["B", 70000]], status: "planned", season: "S3" },
  { id: "HĐ-2026-003", partner: "CUS3", crop: "avocado", product: { vi: "Bơ Booth 7 loại 1", en: "Booth 7 avocado grade 1", zh: "Booth 7 一级牛油果" }, volume: 30000, delivered: 30000, from: "2026-06-15", to: "2026-09-15", prices: [["A", 32000]], status: "completed" },
  { id: "HĐ-2025-018", partner: "CUS1", crop: "durian", product: { vi: "Sầu riêng Ri 6 & Monthong — vụ 2026", en: "Ri 6 & Monthong durian — 2026 season", zh: "Ri 6 与金枕榴莲 — 2026 季" }, volume: 550000, delivered: 584300, from: "2026-07-15", to: "2026-09-30", prices: [["A", 88000], ["B", 72000], ["C", 50000]], status: "completed" }
];

function buildPurchases(harvests) {
  const list = [];
  let n = 1;
  for (const h of harvests) {
    if (!h.batch) continue;
    const hh = byId(SA.db.households, h.household);
    const gross = h.gradeA * 86000 + h.gradeB * 72000 + h.gradeC * 50000;
    const offset = Math.min(hh.debt, Math.round(gross * 0.3 / 100000) * 100000);
    list.push({
      id: "PM-2612-" + pad(n, 3), household: h.household, harvest: h.id, batch: h.batch, date: h.date,
      qty: h.qty - h.reject, gradeA: h.gradeA, gradeB: h.gradeB, gradeC: h.gradeC,
      gross: gross, offset: offset, paid: gross - offset, status: "posted", at: h.date + "T" + pad(14 + (n % 4)) + ":" + pad((n * 13) % 60)
    });
    n++;
  }
  return list.reverse();
}

SA.db.purchases = buildPurchases(SA.db.harvests);

function buildShipments(purchases) {
  const list = [];
  const byBatch = {};
  for (const p of purchases) {
    if (!byBatch[p.batch]) byBatch[p.batch] = { qty: 0, value: 0, date: p.date, a: 0, b: 0, c: 0 };
    byBatch[p.batch].qty += p.qty;
    byBatch[p.batch].a += p.gradeA;
    byBatch[p.batch].b += p.gradeB;
    byBatch[p.batch].c += p.gradeC;
  }
  const keys = Object.keys(byBatch).sort();
  const status = ["paid", "paid", "invoiced", "invoiced", "shipped"];
  for (let i = 0; i < keys.length - 2; i++) {
    const b = byBatch[keys[i]];
    const pb = SA.db.productBatches.find(matchHarvestBatch, keys[i]);
    const value = b.a * 92000 + b.b * 78000 + b.c * 55000;
    list.push({
      id: "XH-2612-" + pad(i + 1, 3), contract: "HĐ-2026-007", partner: "CUS1", date: addDays(b.date, 1), batches: [pb ? pb.id : keys[i]],
      qty: b.qty, value: value, status: status[i % status.length], invoice: status[i % status.length] === "shipped" ? null : "1C26TTP-" + pad(118 + i, 8),
      paid: status[i % status.length] === "paid" ? value : 0
    });
  }
  return list.reverse();
}

function matchHarvestBatch(pb) {
  return pb.harvestBatch === String(this);
}

SA.db.shipments = buildShipments(SA.db.purchases);
SA.db.contracts[0].delivered = sumBy(SA.db.shipments, "qty");

SA.db.einvoices = [];
for (const sh of SA.db.shipments) {
  if (sh.invoice) SA.db.einvoices.push({ id: sh.invoice, shipment: sh.id, partner: sh.partner, date: sh.date, amount: sh.value, vat: 0, status: "issued", provider: "VNPT Invoice", lookup: "TP" + sh.invoice.slice(-4) + "KX" });
}
SA.db.einvoices.unshift({ id: "1C26TTP-00000131", shipment: "XH-2612-009", partner: "CUS3", date: "2026-12-13", amount: 38500000, vat: 0, status: "signing", provider: "VNPT Invoice", lookup: "—" });
SA.db.einvoices.push({ id: "1C26TTP-00000109", shipment: "XH-2611-044", partner: "CUS1", date: "2026-11-28", amount: 12400000, vat: 0, status: "cancelled", provider: "VNPT Invoice", lookup: "TP0109QZ" });

SA.db.accounts = [
  ["111", { vi: "Tiền mặt", en: "Cash on hand", zh: "库存现金" }, 182400000, 1284500000, 1210300000],
  ["112", { vi: "Tiền gửi ngân hàng", en: "Cash at bank", zh: "银行存款" }, 1450200000, 2865000000, 3188800000],
  ["131", { vi: "Phải thu của khách hàng", en: "Trade receivables", zh: "应收账款" }, 0, 1922400000, 1471100000],
  ["132", { vi: "Phải thu hội viên (công nợ vật tư)", en: "Receivables from members (input debt)", zh: "应收社员款（投入品欠款）" }, 486700000, 214800000, 152300000],
  ["152", { vi: "Nguyên liệu, vật liệu (vật tư nông nghiệp)", en: "Raw materials (farm inputs)", zh: "原材料（农资）" }, 612300000, 398200000, 341900000],
  ["156", { vi: "Hàng hoá (nông sản thu mua)", en: "Goods (purchased produce)", zh: "商品（收购农产品）" }, 0, 1640200000, 1598800000],
  ["211", { vi: "Tài sản cố định hữu hình", en: "Tangible fixed assets", zh: "有形固定资产" }, 2380000000, 0, 0],
  ["331", { vi: "Phải trả người bán", en: "Trade payables", zh: "应付账款" }, -205600000, 1702300000, -1819000000],
  ["338", { vi: "Phải trả, phải nộp khác", en: "Other payables", zh: "其他应付款" }, -48200000, 12600000, -18400000],
  ["411", { vi: "Vốn góp của thành viên", en: "Members' contributed capital", zh: "社员出资" }, -3850000000, 0, -40000000],
  ["421", { vi: "Lợi nhuận sau thuế chưa phân phối", en: "Undistributed profit", zh: "未分配利润" }, -1007800000, 0, 0],
  ["511", { vi: "Doanh thu bán hàng và cung cấp dịch vụ", en: "Revenue from sales and services", zh: "销售及服务收入" }, 0, 0, -1984600000],
  ["632", { vi: "Giá vốn hàng bán", en: "Cost of goods sold", zh: "销售成本" }, 0, 1598800000, 0],
  ["642", { vi: "Chi phí quản lý kinh doanh", en: "Operating expenses", zh: "经营管理费用" }, 0, 186400000, 0]
];

SA.db.vouchers = [
  { id: "BH-2612-0018", type: "sale", date: "2026-12-13", desc: { vi: "Bán sầu riêng theo XH-2612-005", en: "Durian sale, shipment XH-2612-005", zh: "按 XH-2612-005 销售榴莲" }, amount: 214600000, status: "posted", entries: [["131", "511", 214600000]], source: "XH-2612-005" },
  { id: "MH-2612-0042", type: "purchase", date: "2026-12-13", desc: { vi: "Thu mua sầu riêng hộ Phan Văn Đức", en: "Durian purchase from Phan Van Duc", zh: "向 Phan Van Duc 收购榴莲" }, amount: 128700000, status: "posted", entries: [["156", "331", 128700000], ["331", "132", 38600000], ["331", "111", 90100000]], source: "PM-2612-001" },
  { id: "PX-2612-0031", type: "issue", date: "2026-12-13", desc: { vi: "Xuất vật tư bán chịu cho hộ Lê Thị Mai", en: "Inputs on credit to Le Thi Mai", zh: "向 Le Thi Mai 赊销投入品" }, amount: 5280000, status: "posted", entries: [["132", "511", 5280000], ["632", "152", 4960000]], source: "PX-2612-031" },
  { id: "PC-2612-0057", type: "payment", date: "2026-12-12", desc: { vi: "Trả tiền điện kho tháng 11", en: "November warehouse electricity", zh: "支付11月仓库电费" }, amount: 3420000, status: "draft", entries: [["642", "111", 3420000]], source: null },
  { id: "PN-2612-0011", type: "receipt", date: "2026-12-12", desc: { vi: "Nhập kho vật tư theo PO-2612-003 (đợt 1)", en: "Goods receipt PO-2612-003 (part 1)", zh: "按 PO-2612-003 入库（第1批）" }, amount: 6402500, status: "posted", entries: [["152", "331", 6402500]], source: "PO-2612-003" },
  { id: "PT-2612-0023", type: "collection", date: "2026-12-11", desc: { vi: "Tây Nguyên Fresh thanh toán HĐ 1C26TTP-00000118", en: "Tay Nguyen Fresh pays invoice 1C26TTP-00000118", zh: "Tay Nguyen Fresh 支付发票 1C26TTP-00000118" }, amount: 198300000, status: "posted", entries: [["112", "131", 198300000]], source: "1C26TTP-00000118" },
  { id: "PC-2612-0056", type: "payment", date: "2026-12-10", desc: { vi: "Tạm ứng công tác phí cán bộ kỹ thuật", en: "Travel advance for agronomist", zh: "技术员差旅预支" }, amount: 2500000, status: "draft", entries: [["141", "111", 2500000]], source: null },
  { id: "KC-2611-0001", type: "closing", date: "2026-11-30", desc: { vi: "Kết chuyển doanh thu, chi phí tháng 11", en: "November revenue and expense closing", zh: "11月收入费用结转" }, amount: 412900000, status: "draft", entries: [["511", "911", 412900000]], source: null },
  { id: "GV-2611-0004", type: "capital", date: "2026-11-25", desc: { vi: "Hội viên Nguyễn Thị Yến góp vốn", en: "Capital contribution from Nguyen Thi Yen", zh: "社员 Nguyen Thi Yen 出资" }, amount: 20000000, status: "posted", entries: [["111", "411", 20000000]], source: "HV-024" }
];

SA.db.periods = [
  { id: "2026-12", status: "open", vouchers: 128, draft: 2 },
  { id: "2026-11", status: "closing", vouchers: 342, draft: 1, steps: [true, true, false, false, false] },
  { id: "2026-10", status: "closed", vouchers: 311, draft: 0, closedBy: "Trần Ngọc Ánh", closedAt: "2026-11-08T16:20" },
  { id: "2026-09", status: "closed", vouchers: 486, draft: 0, closedBy: "Trần Ngọc Ánh", closedAt: "2026-10-07T15:02" },
  { id: "2026-Q3", status: "closed", vouchers: 1204, draft: 0, closedBy: "Trần Ngọc Ánh", closedAt: "2026-10-18T10:45", quarter: true }
];

SA.db.taxes = [
  { id: "TX1", form: "01/GTGT", name: { vi: "Tờ khai thuế GTGT (phương pháp khấu trừ)", en: "VAT return (credit method)", zh: "增值税申报表（抵扣法）" }, period: { vi: "Quý 4/2026", en: "Q4 2026", zh: "2026 年第四季度" }, due: "2027-01-31", status: "draft", amount: 0 },
  { id: "TX2", form: "03/TNDN", name: { vi: "Tờ khai quyết toán thuế TNDN", en: "Corporate income tax finalization", zh: "企业所得税汇算清缴" }, period: { vi: "Năm 2026", en: "Year 2026", zh: "2026 年度" }, due: "2027-03-31", status: "planned", amount: 0 },
  { id: "TX3", form: "01/GTGT", name: { vi: "Tờ khai thuế GTGT (phương pháp khấu trừ)", en: "VAT return (credit method)", zh: "增值税申报表（抵扣法）" }, period: { vi: "Quý 3/2026", en: "Q3 2026", zh: "2026 年第三季度" }, due: "2026-10-31", status: "sent", amount: 0, submitted: "2026-10-24" },
  { id: "TX4", form: "05/QTT-TNCN", name: { vi: "Quyết toán thuế TNCN", en: "Personal income tax finalization", zh: "个人所得税汇算" }, period: { vi: "Năm 2025", en: "Year 2025", zh: "2025 年度" }, due: "2026-03-31", status: "sent", amount: 4860000, submitted: "2026-03-20" }
];

SA.db.representatives = { GA1: "HH01", GA2: "HH08", GA3: "HH14", GA4: "HH21" };
SA.db.trapSpots = [[-18, 10], [-6, -8], [8, 12], [20, -4], [14, 8]];
SA.db.traps = [];
SA.db.surveyRounds = [];

function buildTraps() {
  let n = 1;
  for (const hh of SA.db.households) {
    if (!hh.ga || hh.ga === "GA4") continue;
    const plot = plotsOf(hh.id)[0];
    const total = SA.db.representatives[hh.ga] === hh.id ? 5 : hh.ga === "GA3" ? 2 : 1;
    for (let k = 1; k <= total; k++) {
      const lure = total > 1 && k === total;
      const spot = SA.db.trapSpots[total === 2 && lure ? 4 : k - 1];
      const x = plot.cx + spot[0];
      const y = plot.cy + spot[1];
      SA.db.traps.push({ id: "TR-" + pad(n, 3), name: hh.head + " - " + pad(k) + " - " + (lure ? "BDD" : "BD"), household: hh.id, ga: hh.ga, type: lure ? "lure" : "sticky", x: x, y: y, geo: plotGeo(x, y, 0.5, 0.5), placed: hh.ga === "GA3" ? "2025-07-05" : "2024-03-20" });
      n++;
    }
  }
}

buildTraps();

function buildRounds() {
  const series = { GA1: [6, 8, 7, 11, 9, 12, 10, 14], GA2: [12, 15, 19, 22, 18, 26, 24, 21], GA3: [4, 5, 7, 6, 9, 8, 11, 13] };
  for (const ga of Object.keys(series)) {
    for (let i = 0; i < 8; i++) {
      const date = addDays(SA.today, -(7 - i) * 14 - (ga === "GA3" ? 2 : ga === "GA2" ? 1 : 0));
      SA.db.surveyRounds.push({ id: "DT-" + ga + "-" + pad(i + 1), ga: ga, date: date, flies: series[ga][i], mealybug: Math.max(0, Math.round(series[ga][i] / 5) - 1), status: i === 7 && ga === "GA3" ? "inProgress" : "completed", investigator: ga === "GA3" ? "Phạm Thu Trang" : "Lê Hoàng Nam" });
    }
  }
}

buildRounds();

SA.db.trainings = [
  { id: "TRN-04", ga: "GA3", date: "2026-11-18", topic: { vi: "Quản lý dịch hại tổng hợp (IPM) trên sầu riêng giai đoạn xử lý ra hoa", en: "IPM for durian during flower induction", zh: "榴莲催花期病虫害综合防治（IPM）" }, skills: ["identify", "ipm", "diary", "inspect"], attendees: 17, photos: 0, trainer: "Phạm Thu Trang" },
  { id: "TRN-03", ga: "GA2", date: "2026-10-22", topic: { vi: "An toàn thời gian cách ly trước thu hoạch", en: "Pre-harvest interval safety", zh: "采收前安全间隔期" }, skills: ["ipm", "diary"], attendees: 14, photos: 6, trainer: "Lê Hoàng Nam" },
  { id: "TRN-02", ga: "GA1", date: "2026-09-12", topic: { vi: "Giám sát ruồi đục trái và rệp sáp bằng bẫy", en: "Trapping fruit flies and mealybugs", zh: "利用诱捕器监测果蝇与粉蚧" }, skills: ["identify", "ipm", "diary", "inspect"], attendees: 21, photos: 8, trainer: "Lê Hoàng Nam" },
  { id: "TRN-01", ga: "GA3", date: "2026-05-30", topic: { vi: "Yêu cầu vùng trồng xuất khẩu sang Trung Quốc", en: "Requirements for export growing areas (China)", zh: "出口中国种植区要求" }, skills: ["identify", "diary"], attendees: 19, photos: 11, trainer: "Phạm Thu Trang" }
];

SA.db.findings = [
  { id: "PH-07", ga: "GA2", date: addDays(SA.today, -15), pest: { vi: "Ruồi đục trái (Bactrocera correcta)", en: "Guava fruit fly (Bactrocera correcta)", zh: "番石榴实蝇（Bactrocera correcta）" }, level: 26, threshold: 20, treatment: { vi: "Treo thêm bẫy dẫn dụ, thu gom trái rụng, thông báo 6 hộ", en: "Extra lure traps, fallen fruit collected, 6 households notified", zh: "增设诱捕器、清理落果，已通知 6 户" }, status: "inProgress" },
  { id: "PH-06", ga: "GA2", date: addDays(SA.today, -43), pest: { vi: "Ruồi đục trái (Bactrocera correcta)", en: "Guava fruit fly (Bactrocera correcta)", zh: "番石榴实蝇（Bactrocera correcta）" }, level: 22, threshold: 20, treatment: { vi: "Treo bẫy dẫn dụ toàn vùng", en: "Area-wide lure traps", zh: "全区增设诱捕器" }, status: "completed" },
  { id: "PH-05", ga: "GA1", date: addDays(SA.today, -70), pest: { vi: "Rệp sáp (Planococcus minor)", en: "Mealybug (Planococcus minor)", zh: "粉蚧（Planococcus minor）" }, level: 3, threshold: 3, treatment: { vi: "Phun Spirotetramat 150OD cục bộ 3 hộ", en: "Spot spraying Spirotetramat 150OD on 3 households", zh: "3 户局部喷施螺虫乙酯 150OD" }, status: "completed" }
];

SA.db.documents = {
  GA1: [["cert", "Giấy chứng nhận mã số vùng trồng 66-PUC-SR0012-00031.pdf", "2024-03-18", "1,2 MB"], ["drone", "Ảnh drone toàn vùng — 03/2026 (12 ảnh)", "2026-03-22", "48,6 MB"], ["dossier", "Hồ sơ bổ sung thông tin vùng trồng 2026 — v2.docx", "2026-06-30", "8,4 MB"], ["storage", "Ảnh kho chứa vật tư và danh sách ra vào kho 2026.pdf", "2025-01-10", "2,1 MB"]],
  GA2: [["cert", "Giấy chứng nhận mã số vùng trồng 66-PUC-SR0012-00047.pdf", "2024-01-25", "1,1 MB"], ["drone", "Ảnh drone toàn vùng — 02/2026 (9 ảnh)", "2026-02-14", "36,2 MB"]],
  GA3: [["cert", "Giấy chứng nhận mã số vùng trồng VN-DLOR-0215.pdf", "2025-07-02", "1,4 MB"], ["questionnaire", "种植场调查表 — 2026.docx", "2026-11-30", "640 KB"], ["drone", "Ảnh drone toàn vùng — 10/2026 (15 ảnh)", "2026-10-28", "61,0 MB"]],
  GA4: [["application", "Đơn đề nghị cấp mã số vùng trồng — bơ Tân Lập.pdf", "2026-11-28", "980 KB"]]
};

SA.db.dossierSections = [
  ["cover", { vi: "Trang bìa", en: "Cover", zh: "封面" }],
  ["info", { vi: "Thông tin vùng trồng và định vị các hộ", en: "Area information and household locations", zh: "种植区信息及农户定位" }],
  ["drone", { vi: "Ảnh flycam vùng trồng", en: "Flycam photos", zh: "航拍照片" }],
  ["storage", { vi: "Ảnh kho chứa vật tư", en: "Input store photos", zh: "农资仓库照片" }],
  ["visits", { vi: "Danh sách ra vào kho", en: "Store entry and exit list", zh: "仓库出入登记" }],
  ["harvestProc", { vi: "Quy trình thu hoạch", en: "Harvesting process", zh: "采收流程" }],
  ["journal", { vi: "Sổ nhật ký canh tác", en: "Cultivation journal", zh: "种植日志" }],
  ["equipment", { vi: "Thiết bị / bẫy giám sát sâu bệnh", en: "Pest monitoring equipment", zh: "病虫害监测设备" }],
  ["pest", { vi: "Sổ ghi chép sinh vật gây hại", en: "Pest record book", zh: "有害生物记录簿" }],
  ["training", { vi: "Đào tạo kiểm soát sâu bệnh", en: "Pest control training", zh: "病虫害防控培训" }],
  ["ipm", { vi: "Phụ lục kỹ thuật canh tác & IPM (tuỳ chọn)", en: "Cultivation & IPM appendix (optional)", zh: "种植技术与 IPM 附录（可选）" }],
  ["questionnaire", { vi: "Phiếu điều tra vườn trồng (种植场调查表)", en: "Plantation questionnaire (种植场调查表)", zh: "种植场调查表" }]
];

SA.db.audit = [
  { at: "2026-12-13T09:31", user: "Trần Ngọc Ánh", action: { vi: "Ghi sổ chứng từ BH-2612-0018", en: "Posted voucher BH-2612-0018", zh: "过账凭证 BH-2612-0018" }, entity: "Accounting", ip: "113.161.42.18" },
  { at: "2026-12-13T09:12", user: "Nguyễn Minh Khoa", action: { vi: "Mời Nguyễn Hoài Thu với vai trò Kế toán", en: "Invited Nguyen Hoai Thu as Accountant", zh: "邀请 Nguyen Hoai Thu 担任会计" }, entity: "Permission", ip: "113.161.42.10" },
  { at: "2026-12-13T08:47", user: "Lê Hoàng Nam", action: { vi: "Duyệt 6 nhật ký canh tác vùng GA1", en: "Approved 6 farming logs in GA1", zh: "审核通过 GA1 的 6 条农事日志" }, entity: "Logbook", ip: "14.232.18.77" },
  { at: "2026-12-13T08:40", user: "Lê Hoàng Nam", action: { vi: "Từ chối nhật ký NK-2612-371 — ảnh không rõ", en: "Rejected log NK-2612-371 — photo unclear", zh: "驳回日志 NK-2612-371 — 照片不清晰" }, entity: "Logbook", ip: "14.232.18.77" },
  { at: "2026-12-13T07:58", user: "Vũ Đức Long", action: { vi: "Xuất kho PX-2612-031 cho hộ Lê Thị Mai", en: "Goods issue PX-2612-031 to Le Thi Mai", zh: "向 Le Thi Mai 出库 PX-2612-031" }, entity: "Inventory", ip: "113.161.42.22" },
  { at: "2026-12-12T17:20", user: "Phạm Thu Trang", action: { vi: "Cập nhật danh sách thửa vùng VN-DLOR-0215", en: "Updated plot list of VN-DLOR-0215", zh: "更新 VN-DLOR-0215 地块清单" }, entity: "Cultivation", ip: "171.244.9.120" },
  { at: "2026-12-12T15:02", user: "Trần Ngọc Ánh", action: { vi: "Tạo đơn mua PO-2612-004", en: "Created purchase order PO-2612-004", zh: "创建采购单 PO-2612-004" }, entity: "Inventory", ip: "113.161.42.18" },
  { at: "2026-12-11T10:15", user: "Nguyễn Minh Khoa", action: { vi: "Đổi quyền vai trò Thủ kho", en: "Changed permissions of role Storekeeper", zh: "修改仓管员角色权限" }, entity: "Permission", ip: "113.161.42.10" },
  { at: "2026-12-10T16:44", user: "Nguyễn Minh Khoa", action: { vi: "Cập nhật múi giờ, định dạng số của HTX", en: "Updated tenant time zone and number format", zh: "更新合作社时区与数字格式" }, entity: "Tenancy", ip: "113.161.42.10" },
  { at: "2026-12-09T09:05", user: "Nguyễn Minh Khoa", action: { vi: "Nhập 3 hộ từ tệp Excel", en: "Imported 3 households from Excel", zh: "从 Excel 导入 3 户" }, entity: "Membership", ip: "113.161.42.10" }
];

SA.db.notifications = [
  { id: "N1", at: "2026-12-13T09:20", icon: "alert", tone: "danger", title: { vi: "Nhật ký dùng thuốc ngoài danh mục", en: "Log uses a non-approved pesticide", zh: "日志使用清单外农药" }, text: { vi: "Nguyễn Văn Toàn — Carbendazim 50SC, vùng 66-PUC-SR0012-00047", en: "Nguyen Van Toan — Carbendazim 50SC, area 66-PUC-SR0012-00047", zh: "Nguyen Van Toan — 多菌灵 50SC，种植区 66-PUC-SR0012-00047" }, href: "t-logs", unread: true, roles: ["admin", "officer"] },
  { id: "N2", at: "2026-12-13T08:55", icon: "basket", tone: "warning", title: { vi: "Thu hoạch trong thời gian cách ly", en: "Harvest inside pre-harvest interval", zh: "安全间隔期内采收" }, text: { vi: "Trịnh Thị Lan báo thu hoạch 1.850 kg, phun Azoxystrobin 3 ngày trước", en: "Trinh Thi Lan reported 1,850 kg, sprayed Azoxystrobin 3 days ago", zh: "Trinh Thi Lan 上报采收 1,850 kg，3 天前喷施嘧菌酯" }, href: "t-harvest", unread: true, roles: ["admin", "officer"] },
  { id: "N3", at: "2026-12-13T07:30", icon: "clock", tone: "warning", title: { vi: "Mã số vùng trồng sắp hết hạn", en: "Growing area code expiring", zh: "种植区代码即将到期" }, text: { vi: "66-PUC-SR0012-00047 hết hạn sau 38 ngày", en: "66-PUC-SR0012-00047 expires in 38 days", zh: "66-PUC-SR0012-00047 将于 38 天后到期" }, href: "t-growing-area--GA2", unread: true, roles: ["admin", "officer"] },
  { id: "N4", at: "2026-12-12T16:10", icon: "package", tone: "warning", title: { vi: "Tồn kho thấp hơn nhu cầu kế hoạch", en: "Stock below planned demand", zh: "库存低于计划需求" }, text: { vi: "NPK 12-12-17+TE, Paclobutrazol 15WP, Fosetyl-Al 80WP", en: "NPK 12-12-17+TE, Paclobutrazol 15WP, Fosetyl-Al 80WP", zh: "NPK 12-12-17+TE、多效唑 15WP、三乙膦酸铝 80WP" }, href: "t-stock", unread: false, roles: ["admin", "accountant"] },
  { id: "N5", at: "2026-12-12T11:00", icon: "qr", tone: "danger", title: { vi: "Đồng bộ truy xuất quốc gia thất bại", en: "National traceability sync failed", zh: "国家溯源同步失败" }, text: { vi: "Lô LSP-66PH-261205-05 — lỗi xác thực, hệ thống sẽ thử lại", en: "Batch LSP-66PH-261205-05 — auth error, will retry", zh: "批次 LSP-66PH-261205-05 — 认证错误，系统将重试" }, href: "t-batches", unread: false, roles: ["admin", "officer"] },
  { id: "N6", at: "2026-12-11T14:00", icon: "receipt", tone: "info", title: { vi: "Hoá đơn chờ ký số", en: "Invoice waiting for signature", zh: "发票待签名" }, text: { vi: "1C26TTP-00000131 — Xanh Mart, 38.500.000 ₫", en: "1C26TTP-00000131 — Xanh Mart, 38,500,000 ₫", zh: "1C26TTP-00000131 — Xanh Mart，38,500,000 ₫" }, href: "t-einvoices", unread: false, roles: ["admin", "accountant"] },
  { id: "N7", at: "2026-12-10T09:00", icon: "calendar", tone: "info", title: { vi: "Kỳ kế toán tháng 11 chưa khoá sổ", en: "November period not closed", zh: "11 月会计期间尚未结账" }, text: { vi: "Còn 1 chứng từ nháp và tờ khai chưa lập", en: "1 draft voucher and the tax return remain", zh: "尚有 1 张草稿凭证及申报表未编制" }, href: "t-periods", unread: false, roles: ["admin", "accountant"] }
];

SA.db.subscription = {
  plan: "pro", cycle: "yearly", renews: "2027-05-20", seats: [7, 15], households: [24, 200], storage: [12.4, 50], qrScans: [3820, 20000], smsZalo: [1240, 3000],
  invoices: [["INV-2026-1024-01", "2026-05-20", 43080000, "paid"], ["INV-2025-1024-01", "2025-05-20", 35880000, "paid"], ["INV-2025-1024-A1", "2025-11-02", 1500000, "paid"]]
};

SA.db.integrations = [
  { id: "ministry", icon: "shieldCheck", name: { vi: "Hệ thống truy xuất nguồn gốc quốc gia", en: "National traceability system", zh: "国家溯源系统" }, desc: { vi: "Đồng bộ lô sản phẩm và thông tin nguồn gốc với hệ thống của Bộ Nông nghiệp và Môi trường.", en: "Syncs product batches and origin data with the Ministry of Agriculture and Environment.", zh: "与农业与环境部系统同步产品批次及溯源信息。" }, status: "connected", detail: "Mã doanh nghiệp: TP-66-00128 · 46 lô đã đồng bộ" },
  { id: "einvoice", icon: "receipt", name: { vi: "Hoá đơn điện tử", en: "E-invoice provider", zh: "电子发票服务商" }, desc: { vi: "Phát hành, huỷ và tra cứu hoá đơn điện tử qua nhà cung cấp.", en: "Issue, cancel and look up e-invoices through the provider.", zh: "通过服务商开具、作废及查询电子发票。" }, status: "connected", detail: "VNPT Invoice · Ký hiệu 1C26TTP" },
  { id: "zalo", icon: "message", name: { vi: "Zalo OA / ZNS", en: "Zalo OA / ZNS", zh: "Zalo 公众号 / ZNS" }, desc: { vi: "Gửi thông báo kết quả duyệt nhật ký, cảnh báo cách ly cho nông dân.", en: "Sends log review results and PHI warnings to farmers.", zh: "向农户发送日志审核结果和安全间隔期提醒。" }, status: "connected", detail: "OA: HTX Thuận Phát · 1.240 tin tháng này" },
  { id: "sms", icon: "send", name: { vi: "SMS Brandname", en: "SMS brandname", zh: "短信品牌名" }, desc: { vi: "Dự phòng khi nông dân không dùng Zalo.", en: "Fallback when a farmer does not use Zalo.", zh: "农户未使用 Zalo 时的备用渠道。" }, status: "notConnected", detail: "" },
  { id: "bank", icon: "card", name: { vi: "Ngân hàng (đối soát)", en: "Bank (reconciliation)", zh: "银行（对账）" }, desc: { vi: "Nhập sao kê để đối soát thanh toán của đối tác và chi trả hội viên.", en: "Imports statements to reconcile partner payments and member payouts.", zh: "导入流水以对账合作方付款和社员付款。" }, status: "notConnected", detail: "" }
];

SA.db.contributions = [];
for (const hh of SA.db.households) SA.db.contributions.push({ household: hh.id, amount: hh.capital, date: hh.memberSince, method: hh.capital > 20000000 ? "bank" : "cash" });
