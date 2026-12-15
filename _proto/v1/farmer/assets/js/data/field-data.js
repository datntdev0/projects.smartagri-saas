SA.field = {
  officer: byId(SA.db.staff, "U02"),
  shortName: "Nam",
  areas: ["GA1", "GA2"],
  me: { x: 152, y: 152 },
  metresPerUnit: 2.33,
  nearLimit: 50,
  gardenReach: 80,
  flyLimit: 20,
  cycleDays: 30,
  lastCheckDays: { "TD-003": 31, "TD-005": 30, "TD-007": 29, "TD-009": 34, "TD-016": 32, "TD-021": 26 },
  round: { id: "DT-GA1-08", ga: "GA1", date: SA.today, next: "2026-12-27" },
  nextRound: { GA2: "2026-12-26" },
  sitePhotos: ["orchard-rows", "tree-wide", "tree-tall", "flowers-hanging", "leaves"]
};

SA.field.checklist = [
  {
    id: "pest", icon: "leafSpot", name: ["Cây và sâu bệnh", "Trees and pests", "树体与病虫害"],
    items: [
      { id: "pests", name: ["Không có sâu bệnh gây hại nặng", "No serious pest or disease damage", "无严重病虫害"], trouble: ["Có sâu bệnh gây hại", "Pest or disease damage", "存在病虫害"] },
      { id: "fallen", name: ["Trái rụng, cành bệnh đã được gom", "Fallen fruit and diseased branches are cleared", "落果与病枝已清理"], trouble: ["Trái rụng, cành bệnh chưa gom", "Fallen fruit or diseased branches left", "落果或病枝未清理"] },
      { id: "traps", name: ["Bẫy còn tốt, treo đúng chỗ", "Traps are intact and well placed", "诱捕器完好且位置正确"], trouble: ["Bẫy hỏng hoặc treo sai chỗ", "Trap damaged or badly placed", "诱捕器损坏或位置不当"] }
    ]
  },
  {
    id: "garden", icon: "orchard", name: ["Vệ sinh vườn", "Garden condition", "果园状况"],
    items: [
      { id: "drain", name: ["Gốc cây thoát nước, không đọng", "Trunks are well drained, no standing water", "根部排水良好，无积水"], trouble: ["Đọng nước ở gốc cây", "Standing water at the trunks", "树根积水"] },
      { id: "weeds", name: ["Cỏ dưới tán được cắt thấp", "Weeds under the canopy are cut low", "树冠下杂草已割低"], trouble: ["Cỏ dưới tán mọc cao", "Weeds under the canopy are tall", "树冠下杂草过高"] }
    ]
  },
  {
    id: "chem", icon: "cropCare", name: ["Thuốc và vật tư", "Pesticides and inputs", "农药与农资"],
    items: [
      { id: "approved", name: ["Không có thuốc ngoài danh mục", "No products outside the approved list", "无清单外农药"], trouble: ["Có thuốc ngoài danh mục", "Products outside the approved list", "存在清单外农药"] },
      { id: "store", name: ["Thuốc cất riêng, có khoá", "Pesticides stored apart and locked", "农药单独上锁存放"], trouble: ["Thuốc cất chưa đúng chỗ", "Pesticides stored improperly", "农药存放不当"] },
      { id: "packaging", name: ["Vỏ thuốc được gom riêng", "Empty packs are collected separately", "空包装单独收集"], trouble: ["Vỏ thuốc chưa gom riêng", "Empty packs not collected", "空包装未单独收集"] }
    ]
  },
  {
    id: "records", icon: "records", name: ["Nhật ký và cách ly", "Records and interval", "日志与安全间隔期"],
    items: [
      { id: "logs", name: ["Nhật ký ghi đủ, khớp thực tế", "Logs are complete and match the garden", "日志完整且与实际相符"], trouble: ["Nhật ký thiếu hoặc chưa khớp", "Logs missing or do not match", "日志缺失或不符"] },
      { id: "phi", name: ["Không hái khi còn cách ly", "No picking inside the pre-harvest interval", "安全间隔期内未采收"], trouble: ["Hái khi còn cách ly", "Picked inside the interval", "安全间隔期内采收"] }
    ]
  }
];

SA.field.route = [
  { plot: "TD-001", jobs: ["trap"] },
  { plot: "TD-003", jobs: ["trap", "garden"] },
  { plot: "TD-005", jobs: ["trap", "garden"] },
  { plot: "TD-010", jobs: ["trap", "recheck"] },
  { plot: "TD-013", jobs: ["trap"] },
  { plot: "TD-016", jobs: ["place", "garden"] }
];

SA.field.upcoming = [
  { date: "2026-12-14", plot: "TD-007", jobs: ["trap", "garden"] },
  { date: "2026-12-14", plot: "TD-011", jobs: ["trap"] },
  { date: "2026-12-16", plot: "TD-018", jobs: ["recheck"] },
  { date: "2026-12-17", plot: "TD-021", jobs: ["garden"] }
];

SA.field.checks = [
  { id: "KB-2612-101", trap: "TR-001", at: "2026-12-13T07:58", flies: 1, mealybug: 0, state: "good", renewed: true, photos: ["trap"], note: "", status: "sent" },
  { id: "KB-2612-102", trap: "TR-002", at: "2026-12-13T08:03", flies: 2, mealybug: 0, state: "good", renewed: true, photos: ["trap"], note: "", status: "sent" },
  { id: "KB-2612-103", trap: "TR-003", at: "2026-12-13T08:09", flies: 0, mealybug: 1, state: "good", renewed: true, photos: ["trap"], note: "", status: "sent" },
  { id: "KB-2612-104", trap: "TR-004", at: "2026-12-13T08:14", flies: 0, mealybug: 0, state: "damaged", renewed: true, photos: ["trap"], note: ["Keo khô vì mưa, đã thay tấm mới.", "The glue had dried out from rain, sheet replaced.", "雨后胶面失效，已更换新板。"], status: "sent" },
  { id: "KB-2612-105", trap: "TR-005", at: "2026-12-13T08:20", flies: 4, mealybug: 0, state: "good", renewed: true, photos: ["trap", "fruit-fly"], note: "", status: "sent" },
  { id: "KB-2612-106", trap: "TR-006", at: "2026-12-13T08:41", flies: 1, mealybug: 1, state: "good", renewed: true, photos: ["trap"], note: "", status: "sent" }
];

SA.field.inspectionSeed = [
  { id: "KT-2612-031", plot: "TD-003", at: "2026-12-13T09:12", present: "head", issues: [{ key: "packaging", level: "light", due: "2026-12-20", photos: ["orchard-rows"], note: ["Vỏ chai để lẫn ở gốc cây gần lối vào.", "Empty bottles left under the trees by the entrance.", "入口附近树下散落空瓶。"], state: "open" }] },
  { id: "KT-2612-024", plot: "TD-010", at: "2026-12-06T10:20", present: "head", issues: [{ key: "drain", level: "heavy", due: "2026-12-13", photos: ["tree-tall"], note: ["Nước đọng ở 6 gốc phía thấp, dễ bị thối rễ. Cần khơi rãnh.", "Water pools at 6 trunks on the low side and may cause root rot. Dig drains.", "低处 6 株根部积水，易烂根，需开沟排水。"], state: "reported", after: ["young-tree"], reportedAt: "2026-12-12T17:25" }] },
  { id: "KT-2612-022", plot: "TD-018", at: "2026-12-11T15:30", present: "family", issues: [{ key: "fallen", level: "heavy", due: "2026-12-16", photos: ["fruit-pile"], note: ["Trái rụng còn ở hai hàng cuối, có dấu ruồi đục. Gom và chôn sâu 50 cm.", "Fallen fruit in the last two rows shows fly damage. Collect it and bury it 50 cm deep.", "末两行仍有落果并有果蝇为害，请收集并深埋 50 厘米。"], state: "open" }] }
];

SA.field.inbox = [
  { id: "CB1", at: "2026-12-13T07:10", icon: "trap", tone: "info", go: "traps", unread: true, title: ["Đợt kiểm tra bẫy Ea Kênh bắt đầu", "The Ea Kenh trap round has started", "Ea Kenh 诱捕器检查已开始"], text: ["11 bẫy cần ghi kết quả trước 15/12.", "11 traps need a result before 15 Dec.", "11 个诱捕器需在12月15日前记录。"] },
  { id: "CB2", at: "2026-12-12T17:25", icon: "wrench", tone: "success", go: "inspection--KT-2612-024", unread: true, title: ["Hộ Sơn báo đã khắc phục", "The Son household reports a fix", "Son 户报告已整改"], text: ["Đã khơi rãnh thoát nước. Cần đến xem lại.", "Drains have been dug. Please check on site.", "已开沟排水，请到场复查。"] },
  { id: "CB3", at: "2026-12-12T11:30", icon: "fruitFly", tone: "warning", go: "site--TD-016", unread: false, title: ["Phước Hoà vượt ngưỡng ruồi", "Phuoc Hoa is above the fly threshold", "Phuoc Hoa 果蝇超过阈值"], text: ["Đặt thêm bẫy dẫn dụ ở vườn gần suối.", "Place an extra lure trap in the garden by the stream.", "请在溪边果园增设诱捕器。"] }
];

SA.field.fixes = [];
