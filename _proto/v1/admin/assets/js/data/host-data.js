SA.host = {};

SA.host.plans = [
  { id: "pilot", name: { vi: "Thí điểm", en: "Pilot", zh: "试点" }, price: 0, yearly: 0, households: 50, seats: 5, storage: 5, qr: 2000, msgs: 300, features: ["members", "growing", "logs"], tenants: 3, desc: { vi: "Miễn phí 6 tháng cho HTX thí điểm, đủ quy trình vùng trồng và nhật ký.", en: "Free for 6 months for pilot cooperatives: growing areas and farming logs.", zh: "试点合作社免费 6 个月：种植区与农事日志。" } },
  { id: "starter", name: { vi: "Khởi đầu", en: "Starter", zh: "入门版" }, price: 1490000, yearly: 14900000, households: 80, seats: 8, storage: 20, qr: 5000, msgs: 1000, features: ["members", "growing", "logs", "trace", "inventory"], tenants: 4, desc: { vi: "Cho HTX nhỏ: vùng trồng, nhật ký, truy xuất và kho vật tư.", en: "For small cooperatives: growing areas, logs, traceability and inputs.", zh: "适合小型合作社：种植区、日志、溯源与投入品。" } },
  { id: "pro", name: { vi: "Chuyên nghiệp", en: "Professional", zh: "专业版" }, price: 3990000, yearly: 43080000, households: 200, seats: 15, storage: 50, qr: 20000, msgs: 3000, features: ["members", "growing", "logs", "trace", "inventory", "trading", "accounting", "dossier", "einvoice"], tenants: 5, featured: true, desc: { vi: "Đầy đủ chuỗi: thu mua, bán hàng, hoá đơn điện tử, kế toán HTX.", en: "Full chain: procurement, sales, e-invoices and cooperative accounting.", zh: "全链条：收购、销售、电子发票与合作社会计。" } },
  { id: "enterprise", name: { vi: "Doanh nghiệp", en: "Enterprise", zh: "企业版" }, price: null, yearly: null, households: null, seats: null, storage: 500, qr: null, msgs: null, features: ["members", "growing", "logs", "trace", "inventory", "trading", "accounting", "dossier", "einvoice", "api", "sso", "sla"], tenants: 2, desc: { vi: "Liên hiệp HTX, nhiều vùng trồng xuất khẩu, tích hợp riêng và SLA.", en: "Cooperative unions, many export areas, custom integrations and SLA.", zh: "合作社联社、多出口种植区、定制集成及 SLA。" } }
];

SA.host.featureDefs = [
  ["members", { vi: "Hội viên, hộ, thửa đất", en: "Members, households, plots", zh: "社员、农户、地块" }],
  ["growing", { vi: "Mã số vùng trồng, mùa vụ", en: "Growing area codes, seasons", zh: "种植区代码、作物季" }],
  ["logs", { vi: "Nhật ký canh tác & Farm app", en: "Farming logs & Farm app", zh: "农事日志与农场应用" }],
  ["trace", { vi: "Truy xuất nguồn gốc, QR", en: "Traceability, QR codes", zh: "溯源、二维码" }],
  ["inventory", { vi: "Vật tư, kho, bán chịu cho hội viên", en: "Inputs, stock, member credit", zh: "投入品、库存、社员赊销" }],
  ["trading", { vi: "Thu mua, hợp đồng bao tiêu, công nợ", en: "Procurement, offtake contracts, debts", zh: "收购、包销合同、往来" }],
  ["accounting", { vi: "Kế toán HTX, báo cáo, thuế", en: "Cooperative accounting, reports, tax", zh: "合作社会计、报表、税务" }],
  ["dossier", { vi: "Hồ sơ vùng trồng tự động", en: "Automated growing area dossier", zh: "自动生成种植区资料" }],
  ["einvoice", { vi: "Hoá đơn điện tử", en: "E-invoices", zh: "电子发票" }],
  ["api", { vi: "API & webhook", en: "API & webhooks", zh: "API 与 Webhook" }],
  ["sso", { vi: "Đăng nhập một lần (SAML/OIDC)", en: "Single sign-on (SAML/OIDC)", zh: "单点登录（SAML/OIDC）" }],
  ["sla", { vi: "SLA 99,9% & hỗ trợ ưu tiên", en: "99.9% SLA & priority support", zh: "99.9% SLA 与优先支持" }]
];

SA.host.tenants = [
  { id: 1024, name: "HTX Nông nghiệp Thuận Phát", province: "Đắk Lắk", crop: "durian", plan: "pro", status: "active", households: 24, users: 7, mrr: 3590000, created: "2024-05-20", lastActive: "2026-12-13T09:31", onboarding: 100, health: 92, logs30: 412, admin: "Nguyễn Minh Khoa" },
  { id: 1031, name: "HTX Cà phê Cầu Đất Xanh", province: "Lâm Đồng", crop: "coffee", plan: "pro", status: "active", households: 142, users: 12, mrr: 3590000, created: "2024-08-02", lastActive: "2026-12-13T08:10", onboarding: 100, health: 88, logs30: 1630, admin: "Trần Văn Lâm" },
  { id: 1037, name: "HTX Thanh long Hàm Thuận Nam", province: "Lâm Đồng", crop: "dragonfruit", plan: "starter", status: "active", households: 64, users: 6, mrr: 1241667, created: "2024-11-15", lastActive: "2026-12-12T17:44", onboarding: 100, health: 74, logs30: 588, admin: "Võ Thị Thanh" },
  { id: 1042, name: "HTX Nhãn lồng Phố Hiến", province: "Hưng Yên", crop: "longan", plan: "starter", status: "active", households: 51, users: 5, mrr: 1241667, created: "2025-01-09", lastActive: "2026-12-11T10:02", onboarding: 100, health: 61, logs30: 142, admin: "Đào Văn Hiến" },
  { id: 1048, name: "HTX Vải thiều Lục Ngạn Hồng", province: "Bắc Ninh", crop: "lychee", plan: "pro", status: "active", households: 188, users: 14, mrr: 3590000, created: "2025-02-27", lastActive: "2026-12-13T07:21", onboarding: 100, health: 81, logs30: 920, admin: "Nguyễn Thị Hồng" },
  { id: 1053, name: "HTX Bưởi da xanh Mỏ Cày", province: "Vĩnh Long", crop: "pomelo", plan: "starter", status: "active", households: 73, users: 7, mrr: 1241667, created: "2025-04-18", lastActive: "2026-12-10T15:39", onboarding: 100, health: 69, logs30: 301, admin: "Lê Văn Cày" },
  { id: 1059, name: "HTX Xoài Cao Lãnh Phát Đạt", province: "Đồng Tháp", crop: "mango", plan: "pro", status: "active", households: 121, users: 10, mrr: 3590000, created: "2025-06-03", lastActive: "2026-12-13T06:55", onboarding: 100, health: 85, logs30: 1104, admin: "Phạm Thành Đạt" },
  { id: 1064, name: "HTX Hồ tiêu Chư Sê", province: "Gia Lai", crop: "pepper", plan: "pilot", status: "trial", households: 38, users: 4, mrr: 0, created: "2026-09-12", lastActive: "2026-12-09T09:15", onboarding: 80, health: 55, logs30: 96, admin: "Rơ Mah Thơ", trialEnds: "2027-03-12" },
  { id: 1068, name: "Liên hiệp HTX Lúa gạo An Giang", province: "An Giang", crop: "rice", plan: "enterprise", status: "active", households: 860, users: 46, mrr: 18500000, created: "2025-03-01", lastActive: "2026-12-13T09:05", onboarding: 100, health: 90, logs30: 6120, admin: "Huỳnh Văn Phát" },
  { id: 1071, name: "HTX Chè Tân Cương Xanh", province: "Thái Nguyên", crop: "tea", plan: "starter", status: "suspended", households: 45, users: 3, mrr: 0, created: "2025-07-22", lastActive: "2026-10-02T11:20", onboarding: 100, health: 12, logs30: 0, admin: "Đỗ Thị Chè", suspendReason: { vi: "Quá hạn thanh toán 45 ngày", en: "Payment 45 days overdue", zh: "逾期付款 45 天" } },
  { id: 1075, name: "HTX Chanh dây Ia Pa", province: "Gia Lai", crop: "passion", plan: "pilot", status: "onboarding", households: 0, users: 2, mrr: 0, created: "2026-12-08", lastActive: "2026-12-12T20:11", onboarding: 40, health: 30, logs30: 0, admin: "Ksor Hin", trialEnds: "2027-06-08" },
  { id: 1077, name: "HTX Sầu riêng Krông Pắc Xanh", province: "Đắk Lắk", crop: "durian", plan: "pilot", status: "onboarding", households: 12, users: 3, mrr: 0, created: "2026-12-01", lastActive: "2026-12-13T08:40", onboarding: 60, health: 48, logs30: 18, admin: "Y Wang Knul", trialEnds: "2027-06-01" },
  { id: 1080, name: "HTX Điều Bù Đăng", province: "Đồng Nai", crop: "cashew", plan: "enterprise", status: "active", households: 410, users: 22, mrr: 14000000, created: "2025-10-10", lastActive: "2026-12-12T16:30", onboarding: 100, health: 77, logs30: 2210, admin: "Điểu Lâm" },
  { id: 1083, name: "HTX Chuối Tây Ninh Xanh", province: "Tây Ninh", crop: "banana", plan: "pro", status: "active", households: 96, users: 9, mrr: 3590000, created: "2026-02-14", lastActive: "2026-12-13T05:48", onboarding: 100, health: 83, logs30: 760, admin: "Trương Minh Chuối" }
];

SA.host.mrrSeries = [44.2, 46.9, 48.1, 50.4, 51.2, 53.6, 55.1, 56.8, 57.9, 59.3, 60.8, 62.6];
SA.host.mrrMonths = ["2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"];
SA.host.logsSeries = [8.2, 9.1, 10.4, 11.8, 12.1, 13.9, 15.2, 14.8, 13.6, 14.9, 15.8, 16.4];
SA.host.scanSeries = [21, 19, 24, 28, 33, 31, 46, 58, 61, 49, 52, 57];
SA.host.funnel = [
  [{ vi: "Đăng ký", en: "Registered", zh: "注册" }, 14],
  [{ vi: "Hoàn thành hồ sơ", en: "Profile done", zh: "完成资料" }, 14],
  [{ vi: "Mời nhân sự", en: "Staff invited", zh: "邀请员工" }, 13],
  [{ vi: "Nhập hộ & thửa", en: "Households added", zh: "录入农户" }, 13],
  [{ vi: "Có nhật ký đầu tiên", en: "First farming log", zh: "首条农事日志" }, 12],
  [{ vi: "Đang trả phí", en: "Paying now", zh: "当前付费" }, 10]
];

SA.host.invoices = [
  { id: "INV-2026-1083-12", tenant: 1083, date: "2026-12-01", amount: 3990000, status: "paid", method: "bank", due: "2026-12-15" },
  { id: "INV-2026-1080-12", tenant: 1080, date: "2026-12-01", amount: 14000000, status: "open", method: "bank", due: "2026-12-31" },
  { id: "INV-2026-1068-12", tenant: 1068, date: "2026-12-01", amount: 18500000, status: "paid", method: "bank", due: "2026-12-31" },
  { id: "INV-2026-1053-12", tenant: 1053, date: "2026-12-01", amount: 1490000, status: "overdue", method: "card", due: "2026-12-08" },
  { id: "INV-2026-1042-12", tenant: 1042, date: "2026-12-01", amount: 1490000, status: "paid", method: "card", due: "2026-12-08" },
  { id: "INV-2026-1037-12", tenant: 1037, date: "2026-12-01", amount: 1490000, status: "paid", method: "momo", due: "2026-12-08" },
  { id: "INV-2026-1059-06", tenant: 1059, date: "2026-06-03", amount: 43080000, status: "paid", method: "bank", due: "2026-06-17" },
  { id: "INV-2026-1048-02", tenant: 1048, date: "2026-02-27", amount: 43080000, status: "paid", method: "bank", due: "2026-03-13" },
  { id: "INV-2026-1071-09", tenant: 1071, date: "2026-09-01", amount: 1490000, status: "overdue", method: "card", due: "2026-09-08" },
  { id: "INV-2026-1031-08", tenant: 1031, date: "2026-08-02", amount: 43080000, status: "paid", method: "bank", due: "2026-08-16" },
  { id: "INV-2026-1024-05", tenant: 1024, date: "2026-05-20", amount: 43080000, status: "paid", method: "bank", due: "2026-06-03" }
];

SA.host.admins = [
  { id: "PA1", name: "Đoàn Gia Huy", email: "huy.dg@smartagri.vn", role: "platform", mfa: true, status: "active", lastActive: "2026-12-13T09:38" },
  { id: "PA2", name: "Ngô Bảo Châu Anh", email: "chauanh.nb@smartagri.vn", role: "support", mfa: true, status: "active", lastActive: "2026-12-13T09:02" },
  { id: "PA3", name: "Lại Thị Minh Thư", email: "thu.ltm@smartagri.vn", role: "billing", mfa: true, status: "active", lastActive: "2026-12-12T18:15" },
  { id: "PA4", name: "Tôn Thất Khải", email: "khai.tt@smartagri.vn", role: "content", mfa: false, status: "active", lastActive: "2026-12-11T14:40" },
  { id: "PA5", name: "Mạc Văn Tùng", email: "tung.mv@smartagri.vn", role: "support", mfa: true, status: "inactive", lastActive: "2026-09-30T17:00" }
];

SA.host.services = [
  { id: "gateway", name: "API Gateway (YARP)", status: "healthy", p95: 42, uptime: 99.99, rpm: 1840 },
  { id: "idp", name: "Identity provider (OpenIddict)", status: "healthy", p95: 88, uptime: 99.98, rpm: 210 },
  { id: "admin", name: "srv-admin", status: "healthy", p95: 61, uptime: 99.97, rpm: 420 },
  { id: "coop", name: "srv-coop", status: "healthy", p95: 97, uptime: 99.95, rpm: 380 },
  { id: "farm", name: "srv-farm", status: "degraded", p95: 412, uptime: 99.71, rpm: 760 },
  { id: "trace", name: "srv-trace", status: "healthy", p95: 54, uptime: 99.99, rpm: 290 },
  { id: "rabbit", name: "RabbitMQ — smartagri.events", status: "healthy", p95: 3, uptime: 99.99, rpm: 5200 },
  { id: "rustfs", name: "RustFS object storage", status: "healthy", p95: 120, uptime: 99.96, rpm: 640 }
];

SA.host.providers = [
  { id: "ministry", name: { vi: "Truy xuất quốc gia (Bộ NN&MT)", en: "National traceability (MAE)", zh: "国家溯源（农业与环境部）" }, status: "degraded", success: 96.4, queue: 37, last: "2026-12-13T09:36", note: { vi: "Tỷ lệ lỗi xác thực tăng từ 08:10, đang thử lại tự động", en: "Auth errors increased since 08:10, auto-retrying", zh: "08:10 起认证错误增多，正在自动重试" } },
  { id: "vnpt", name: { vi: "VNPT Invoice", en: "VNPT Invoice", zh: "VNPT 电子发票" }, status: "healthy", success: 99.8, queue: 0, last: "2026-12-13T09:31" },
  { id: "viettel", name: { vi: "Viettel S-Invoice", en: "Viettel S-Invoice", zh: "Viettel 电子发票" }, status: "healthy", success: 99.6, queue: 2, last: "2026-12-13T09:12" },
  { id: "zalo", name: { vi: "Zalo ZNS", en: "Zalo ZNS", zh: "Zalo ZNS" }, status: "healthy", success: 98.9, queue: 4, last: "2026-12-13T09:39" },
  { id: "sms", name: { vi: "SMS Brandname", en: "SMS brandname", zh: "短信品牌名" }, status: "healthy", success: 99.2, queue: 0, last: "2026-12-13T09:20" },
  { id: "email", name: { vi: "Email (SMTP)", en: "Email (SMTP)", zh: "邮件（SMTP）" }, status: "healthy", success: 99.9, queue: 1, last: "2026-12-13T09:37" }
];

SA.host.syncJobs = [
  { id: "SYNC-88412", tenant: 1024, kind: { vi: "Lô sản phẩm → Bộ NN&MT", en: "Product batch → MAE", zh: "产品批次 → 农业部" }, ref: "LSP-66PH-261205-05", attempts: 3, status: "failed", error: "401 invalid_client — certificate rotated", at: "2026-12-13T09:36" },
  { id: "SYNC-88409", tenant: 1059, kind: { vi: "Lô sản phẩm → Bộ NN&MT", en: "Product batch → MAE", zh: "产品批次 → 农业部" }, ref: "LSP-87CL-261212-03", attempts: 1, status: "syncing", error: "", at: "2026-12-13T09:35" },
  { id: "SYNC-88401", tenant: 1048, kind: { vi: "Lô sản phẩm → Bộ NN&MT", en: "Product batch → MAE", zh: "产品批次 → 农业部" }, ref: "LSP-24LN-261211-11", attempts: 2, status: "synced", error: "", at: "2026-12-13T09:20" },
  { id: "INV-55120", tenant: 1080, kind: { vi: "Phát hành hoá đơn", en: "Invoice issuance", zh: "开具发票" }, ref: "1C26TBD-00000412", attempts: 4, status: "failed", error: "E-INV-209 Mã số thuế người mua không hợp lệ", at: "2026-12-13T08:58" },
  { id: "ZNS-99031", tenant: 1068, kind: { vi: "Tin Zalo ZNS", en: "Zalo ZNS message", zh: "Zalo ZNS 消息" }, ref: "log_rejected", attempts: 1, status: "synced", error: "", at: "2026-12-13T08:51" }
];

SA.host.templates = [
  { id: "log_rejected", channel: ["zalo", "sms"], name: { vi: "Nhật ký bị từ chối", en: "Log rejected", zh: "日志被驳回" }, langs: ["vi", "en", "zh"], sent30: 1820, rate: 98.7, status: "active", body: "HTX {coop}: Nhật ký {activity} ngày {date} tại {garden} cần bổ sung. Lý do: {reason}. Mở Farm app để sửa." },
  { id: "phi_warning", channel: ["zalo", "sms"], name: { vi: "Cảnh báo thời gian cách ly", en: "Pre-harvest interval warning", zh: "安全间隔期提醒" }, langs: ["vi"], sent30: 640, rate: 99.1, status: "active", body: "HTX {coop}: Vườn {garden} phun {input} ngày {date}. Chỉ thu hoạch từ ngày {safe_date}." },
  { id: "invite_farmer", channel: ["zalo", "sms"], name: { vi: "Mời nông dân dùng Farm app", en: "Invite farmer to Farm app", zh: "邀请农户使用农场应用" }, langs: ["vi"], sent30: 212, rate: 97.4, status: "active", body: "{coop} mời bạn ghi nhật ký vườn trên Smartagri Farm. Nhấn: {link}" },
  { id: "invite_staff", channel: ["email"], name: { vi: "Mời nhân sự", en: "Invite staff", zh: "邀请员工" }, langs: ["vi", "en", "zh"], sent30: 96, rate: 99.9, status: "active", body: "{inviter} mời bạn tham gia {coop} trên Smartagri với vai trò {role}." },
  { id: "pest_alert", channel: ["zalo"], name: { vi: "Cảnh báo dịch hại vượt ngưỡng", en: "Pest above threshold", zh: "病虫害超过阈值" }, langs: ["vi"], sent30: 74, rate: 98.6, status: "active", body: "HTX {coop}: Ruồi đục trái tại {area} vượt ngưỡng ({level}/bẫy). Hướng dẫn xử lý: {guide}" },
  { id: "invoice_due", channel: ["email"], name: { vi: "Hoá đơn dịch vụ đến hạn", en: "Subscription invoice due", zh: "订阅账单到期" }, langs: ["vi", "en"], sent30: 14, rate: 100, status: "active", body: "Hoá đơn {invoice} gói {plan} của {coop} đến hạn ngày {due}." },
  { id: "debt_offset", channel: ["zalo"], name: { vi: "Biên nhận thu mua & cấn trừ nợ", en: "Purchase receipt & debt offset", zh: "收购收据与抵扣欠款" }, langs: ["vi"], sent30: 0, rate: 0, status: "draft", body: "HTX {coop} mua {qty} kg {product} của hộ {household}: {gross}. Cấn trừ nợ vật tư {offset}. Thực nhận {net}." }
];

SA.host.pesticides = [
  { ai: "Abamectin", group: { vi: "Thuốc trừ sâu", en: "Insecticide", zh: "杀虫剂" }, products: 214, status: "allowed", circular: "TT 09/2023/TT-BNNPTNT", markets: ["cn", "eu"] },
  { ai: "Azoxystrobin", group: { vi: "Thuốc trừ bệnh", en: "Fungicide", zh: "杀菌剂" }, products: 96, status: "allowed", circular: "TT 09/2023/TT-BNNPTNT", markets: ["cn", "eu", "us"] },
  { ai: "Emamectin benzoate", group: { vi: "Thuốc trừ sâu", en: "Insecticide", zh: "杀虫剂" }, products: 188, status: "allowed", circular: "TT 09/2023/TT-BNNPTNT", markets: ["cn"] },
  { ai: "Metalaxyl-M + Mancozeb", group: { vi: "Thuốc trừ bệnh", en: "Fungicide", zh: "杀菌剂" }, products: 41, status: "allowed", circular: "TT 09/2023/TT-BNNPTNT", markets: ["cn", "eu"] },
  { ai: "Spirotetramat", group: { vi: "Thuốc trừ sâu", en: "Insecticide", zh: "杀虫剂" }, products: 12, status: "allowed", circular: "TT 09/2023/TT-BNNPTNT", markets: ["cn", "eu", "us"] },
  { ai: "Paclobutrazol", group: { vi: "Điều hoà sinh trưởng", en: "Plant growth regulator", zh: "植物生长调节剂" }, products: 23, status: "allowed", circular: "TT 09/2023/TT-BNNPTNT", markets: ["cn"] },
  { ai: "Carbendazim", group: { vi: "Thuốc trừ bệnh", en: "Fungicide", zh: "杀菌剂" }, products: 0, status: "banned", circular: "QĐ 03/QĐ-BNN-BVTV (2019)", markets: [] },
  { ai: "Chlorpyrifos ethyl", group: { vi: "Thuốc trừ sâu", en: "Insecticide", zh: "杀虫剂" }, products: 0, status: "banned", circular: "QĐ 501/QĐ-BNN-BVTV (2019)", markets: [] },
  { ai: "Glyphosate", group: { vi: "Thuốc trừ cỏ", en: "Herbicide", zh: "除草剂" }, products: 0, status: "banned", circular: "QĐ 1186/QĐ-BNN-BVTV (2019)", markets: [] }
];

SA.host.crops = [
  ["durian", ["Ri 6", "Monthong (Dona)", "Musang King", "Chuồng bò"], 3, 18],
  ["coffee", ["Robusta TR4", "TR9", "Arabica Catimor"], 1, 9],
  ["dragonfruit", ["Ruột trắng", "Ruột đỏ LĐ5"], 1, 6],
  ["longan", ["Nhãn lồng Hưng Yên", "Nhãn Ido"], 1, 5],
  ["lychee", ["Vải thiều Thanh Hà", "Vải U Hồng"], 1, 7],
  ["pomelo", ["Da xanh"], 1, 4],
  ["mango", ["Cát Hoà Lộc", "Cát Chu", "Keo"], 1, 6],
  ["avocado", ["Booth 7", "034", "Hass"], 1, 3],
  ["pepper", ["Vĩnh Linh", "Lộc Ninh"], 1, 4],
  ["rice", ["ST25", "OM18", "Đài Thơm 8"], 2, 14],
  ["tea", ["Trung du", "Kim Tuyên"], 1, 3],
  ["cashew", ["PN1", "AB29"], 1, 4]
];

SA.host.sops = [
  { id: "SOP-DUR-01", crop: "durian", name: { vi: "Quy trình sầu riêng chính vụ — Tây Nguyên", en: "Main-season durian — Central Highlands", zh: "榴莲正季 — 西原地区" }, stages: 7, inputs: 14, version: "2.3", used: 9, updated: "2026-08-14" },
  { id: "SOP-DUR-02", crop: "durian", name: { vi: "Quy trình sầu riêng nghịch vụ (Monthong)", en: "Off-season durian (Monthong)", zh: "反季榴莲（金枕）" }, stages: 7, inputs: 16, version: "1.4", used: 4, updated: "2026-03-02" },
  { id: "SOP-AVO-01", crop: "avocado", name: { vi: "Quy trình bơ Booth VietGAP", en: "Booth avocado VietGAP", zh: "Booth 牛油果 VietGAP" }, stages: 4, inputs: 9, version: "1.1", used: 2, updated: "2026-05-20" },
  { id: "SOP-COF-01", crop: "coffee", name: { vi: "Quy trình cà phê Robusta bền vững (4C)", en: "Sustainable Robusta coffee (4C)", zh: "可持续罗布斯塔咖啡（4C）" }, stages: 6, inputs: 11, version: "3.0", used: 6, updated: "2026-07-01" },
  { id: "SOP-LYC-01", crop: "lychee", name: { vi: "Quy trình vải thiều xuất khẩu", en: "Export lychee", zh: "出口荔枝" }, stages: 5, inputs: 12, version: "2.0", used: 3, updated: "2026-01-18" },
  { id: "SOP-RIC-01", crop: "rice", name: { vi: "Quy trình lúa 1 phải 5 giảm", en: "Rice '1 must 5 reductions'", zh: "水稻“一必五减”" }, stages: 4, inputs: 8, version: "4.2", used: 14, updated: "2026-10-05" }
];

SA.host.markets = [
  { id: "cn", name: { vi: "Trung Quốc", en: "China", zh: "中国" }, crops: ["durian", "dragonfruit", "longan", "lychee", "mango"], rules: 38, updated: "2026-11-20", note: { vi: "Yêu cầu mã số vùng trồng và cơ sở đóng gói được GACC phê duyệt", en: "Requires GACC-approved growing area and packing facility codes", zh: "需海关总署批准的种植区和包装厂代码" } },
  { id: "eu", name: { vi: "Liên minh châu Âu", en: "European Union", zh: "欧盟" }, crops: ["dragonfruit", "pepper", "coffee", "cashew"], rules: 112, updated: "2026-09-30", note: { vi: "Theo dõi giới hạn dư lượng tối đa (MRL) và quy định chống phá rừng (EUDR)", en: "Tracks maximum residue limits (MRL) and the deforestation regulation (EUDR)", zh: "跟踪最大残留限量（MRL）与反毁林法规（EUDR）" } },
  { id: "us", name: { vi: "Hoa Kỳ", en: "United States", zh: "美国" }, crops: ["dragonfruit", "longan", "lychee", "mango"], rules: 46, updated: "2026-06-12", note: { vi: "Yêu cầu chiếu xạ cho một số trái cây tươi", en: "Irradiation required for some fresh fruit", zh: "部分鲜果需辐照处理" } },
  { id: "jp", name: { vi: "Nhật Bản", en: "Japan", zh: "日本" }, crops: ["dragonfruit", "mango", "lychee"], rules: 29, updated: "2026-04-08", note: { vi: "Danh sách tích cực (Positive List) cho dư lượng", en: "Positive List system for residues", zh: "残留肯定列表制度" } }
];

SA.host.flags = [
  { id: "dossier_generator", name: { vi: "Trình tạo hồ sơ vùng trồng", en: "Growing area dossier generator", zh: "种植区资料生成器" }, scope: "plans", target: "pro, enterprise", on: true, stage: "GA" },
  { id: "pest_monitoring", name: { vi: "Giám sát sinh vật gây hại (TO-04)", en: "Pest monitoring (TO-04)", zh: "病虫害监测（TO-04）" }, scope: "tenants", target: "1024, 1048, 1059", on: true, stage: "Beta" },
  { id: "input_reconciliation", name: { vi: "Đối chiếu vật tư với nhật ký (TO-08)", en: "Input reconciliation (TO-08)", zh: "投入品与日志核对（TO-08）" }, scope: "tenants", target: "1024", on: true, stage: "Beta" },
  { id: "export_market_rules", name: { vi: "Kiểm tra quy định thị trường xuất khẩu", en: "Export market rule checks", zh: "出口市场规则检查" }, scope: "global", target: "—", on: false, stage: "Alpha" },
  { id: "bank_reconciliation", name: { vi: "Đối soát ngân hàng tự động", en: "Automatic bank reconciliation", zh: "自动银行对账" }, scope: "global", target: "—", on: false, stage: "Alpha" },
  { id: "farm_app_voice", name: { vi: "Ghi nhật ký bằng giọng nói (Farm app)", en: "Voice logging (Farm app)", zh: "语音记录日志（农场应用）" }, scope: "tenants", target: "1068", on: true, stage: "Beta" }
];

SA.host.announcements = [
  { id: "AN-12", title: { vi: "Bảo trì hệ thống 02:00–03:00 ngày 20/12/2026", en: "Maintenance 02:00–03:00 on 20 Dec 2026", zh: "2026年12月20日 02:00–03:00 系统维护" }, audience: { vi: "Tất cả HTX", en: "All cooperatives", zh: "全部合作社" }, from: "2026-12-14", to: "2026-12-20", status: "planned" },
  { id: "AN-11", title: { vi: "Ra mắt Đối chiếu vật tư với nhật ký (beta)", en: "Input reconciliation launched (beta)", zh: "投入品核对功能上线（测试版）" }, audience: { vi: "Gói Chuyên nghiệp", en: "Professional plan", zh: "专业版" }, from: "2026-12-01", to: "2026-12-31", status: "active" },
  { id: "AN-10", title: { vi: "Cập nhật danh mục thuốc BVTV theo thông tư mới", en: "Pesticide list updated to the new circular", zh: "按新通知更新农药清单" }, audience: { vi: "Tất cả HTX", en: "All cooperatives", zh: "全部合作社" }, from: "2026-11-15", to: "2026-11-30", status: "completed" }
];

SA.host.audit = [
  { at: "2026-12-13T09:38", user: "Đoàn Gia Huy", action: { vi: "Bật cờ tính năng input_reconciliation cho tenant 1024", en: "Enabled flag input_reconciliation for tenant 1024", zh: "为租户 1024 启用 input_reconciliation" }, target: "Feature flags", ip: "10.0.4.12" },
  { at: "2026-12-13T09:02", user: "Ngô Bảo Châu Anh", action: { vi: "Mở phiên hỗ trợ (chỉ đọc) tenant 1077 — 30 phút, có đồng ý của HTX", en: "Opened read-only support session on tenant 1077 — 30 min, consent given", zh: "对租户 1077 开启只读支持会话 — 30 分钟，已获同意" }, target: "Tenant 1077", ip: "10.0.4.31" },
  { at: "2026-12-12T18:15", user: "Lại Thị Minh Thư", action: { vi: "Đánh dấu hoá đơn INV-2026-1083-12 đã thanh toán", en: "Marked invoice INV-2026-1083-12 as paid", zh: "将账单 INV-2026-1083-12 标为已付" }, target: "Billing", ip: "10.0.4.44" },
  { at: "2026-12-11T14:40", user: "Tôn Thất Khải", action: { vi: "Phát hành quy trình SOP-DUR-01 v2.3", en: "Published SOP-DUR-01 v2.3", zh: "发布 SOP-DUR-01 v2.3" }, target: "Catalogs", ip: "10.0.4.52" },
  { at: "2026-12-08T10:00", user: "Hệ thống", action: { vi: "Tạo tenant 1075 — HTX Chanh dây Ia Pa (tự đăng ký)", en: "Created tenant 1075 — Ia Pa Passion Fruit Coop (self-registration)", zh: "创建租户 1075 — Ia Pa 百香果合作社（自助注册）" }, target: "Tenant 1075", ip: "—" },
  { at: "2026-11-17T08:30", user: "Đoàn Gia Huy", action: { vi: "Tạm khoá tenant 1071 — quá hạn thanh toán 45 ngày", en: "Suspended tenant 1071 — payment 45 days overdue", zh: "暂停租户 1071 — 逾期付款 45 天" }, target: "Tenant 1071", ip: "10.0.4.12" }
];
