SA.farm = {
  household: "HH09",
  shortName: "Y Bhin",
  officer: { name: "Lê Hoàng Nam", phone: "0905 002 233" },
  accountant: { name: "Trần Ngọc Ánh", phone: "0905 004 455" },
  storekeeper: { name: "Vũ Đức Long", phone: "0905 005 566" },
  hotline: "0262 3 555 018",
  lastSync: "2026-12-13T09:32",
  tenants: [
    { id: 1024, name: "HTX Nông nghiệp Thuận Phát", place: "Ea Kly, Đắk Lắk", initials: "TP", gardens: 4 },
    { id: 1031, name: "HTX Cà phê Ea Tu", place: "Ea Tu, Đắk Lắk", initials: "ET", gardens: 1 }
  ],
  people: [
    { name: "Y Bhin Niê", role: ["Chủ hộ", "Head of household", "户主"], app: true },
    { name: "H'Yar Êban", role: ["Vợ/chồng chủ hộ", "Spouse", "配偶"], app: true },
    { name: "Y Wik Êban", role: ["Con, phụ việc vườn", "Child, helps in the garden", "子女，协助果园工作"], app: false }
  ]
};

SA.farm.plots = filterBy(SA.db.plots, "household", "HH09").concat([
  { id: "TD-061", household: "HH09", name: { vi: "Vườn 4", en: "Garden 4", zh: "果园 4" }, ga: "GA1", area: 0.9, trees: 144, crop: "durian", variety: "Ri 6", planted: 2019, located: true, geo: plotGeo(150, 300, 0.5, 0.5), poly: [[118, 276], [184, 272], [186, 324], [121, 327]], cx: 150, cy: 300, landCert: "CS 402118" }
]);

SA.farm.plotExtra = {
  "TD-016": { season: "S2", photo: "fruit-on-tree", place: ["Bên suối, gần nhà", "By the stream, near the house", "溪边，靠近家"], estimate: 13200 },
  "TD-017": { season: "S2", photo: "orchard-rows", place: ["Dọc đường liên thôn", "Along the village road", "村道旁"], estimate: 32200 },
  "TD-018": { season: "S2", photo: "tree-wide", place: ["Trên đồi", "On the hill", "山坡上"], estimate: 37200 },
  "TD-061": { season: "S1", photo: "flowers-hanging", place: ["Buôn Ea Kênh", "Ea Kenh village", "Ea Kenh 村"], estimate: 8600 }
};

SA.farm.doseGuide = {
  F01: [1, 1.5, "kg", "tree", 0.1], F02: [1, 1.5, "kg", "tree", 0.1], F03: [5, 10, "kg", "tree", 0.5], F04: [0.3, 0.5, "kg", "tree", 0.1], F07: [1, 2, "kg", "tree", 0.1],
  F05: [20, 30, "mL", "tank", 5], F06: [50, 80, "g", "tank", 5], R01: [12, 18, "g", "canopy", 1],
  P01: [3, 5, "mL", "tank", 1], P02: [5, 10, "g", "tank", 1], P03: [8, 12, "mL", "tank", 1], P04: [40, 60, "g", "tank", 5], P05: [30, 50, "g", "tank", 5], P06: [6, 10, "mL", "tank", 1],
  P07: [15, 20, "mL", "tank", 1], P08: [20, 30, "mL", "tank", 1], P09: [6, 10, "mL", "tank", 1], P10: [6, 10, "mL", "tank", 1], P11: [8, 12, "mL", "tank", 1], P12: [10, 20, "g", "tank", 5], P13: [40, 80, "mL", "tank", 5], P14: [8, 12, "mL", "tank", 1]
};

SA.farm.works = {
  spray: { kinds: ["pesticide"], pests: true, photo: ["tree-wide", "leaves", "fruit-on-tree"] },
  fertilize: { kinds: ["fertilizer"], basis: "tree", photo: ["granules", "tree-wide", "young-tree"] },
  foliar: { kinds: ["fertilizer"], basis: "tank", photo: ["leaves", "tree-wide"] },
  regulate: { kinds: ["regulator"], photo: ["flowers-hanging", "tree-wide"] },
  lime: { kinds: ["fertilizer"], only: "F07", photo: ["young-tree", "orchard-rows"] },
  irrigate: { measure: "hours", photo: ["irrigation", "orchard-rows"] },
  prune: { measure: "trees", photo: ["tree-tall", "tree-wide"] },
  thin: { measure: "trees", photo: ["fruit-on-tree", "flower-buds"] },
  pollinate: { measure: "trees", photo: ["flower-cluster", "flower-open"] },
  weed: { measure: "trees", photo: ["orchard-rows", "tree-tall"] },
  inspect: { pests: true, photo: ["trap", "leaves", "fruit-on-tree"] },
  residue: { measure: "trees", photo: ["orchard-rows"] },
  packaging: { measure: "bags", photo: ["orchard-rows"] },
  harvest: { route: "harvest-new", photo: ["fruit-pile", "fruit-on-tree", "flesh"] }
};

SA.farm.stageWorks = {
  harvest: ["harvest", "irrigate", "inspect", "weed", "packaging", "residue"],
  induction: ["regulate", "foliar", "spray", "irrigate", "inspect", "prune"]
};

SA.farm.logs = [
  { id: "NK-2612-391", plot: "TD-017", type: "weed", at: "2026-12-12T09:24", inputs: [], measure: 120, photos: ["orchard-rows", "tree-tall", "tree-wide"], gps: true, note: "", status: "waiting" },
  {
    id: "NK-2612-363", plot: "TD-017", type: "weed", at: "2026-12-04T06:20", inputs: [], measure: 90, photos: ["tree-tall"], gps: true, note: "", status: "rejected", reason: "photo", reviewedAt: "2026-12-12T16:40",
    message: ["Ảnh chụp từ xa nên không thấy phần cỏ đã làm. Nhờ chụp lại gần gốc cây, thấy rõ mặt đất.", "The photo was taken from too far away to see the weeded area. Please retake it close to the trunk, with the ground visible.", "照片距离太远，看不到已除草的区域。请靠近树干重新拍摄，拍清地面。"]
  },
  {
    id: "NK-2612-342", plot: "TD-061", type: "spray", at: "2026-12-10T06:35", inputs: [{ input: "P04", dose: 90, count: 12 }], pests: ["canker"], photos: ["tree-wide", "leaves"], gps: true, note: "", status: "rejected", reason: "dose", reviewedAt: "2026-12-11T10:05",
    message: ["Liều ghi 90 g/16 L, cao hơn nhãn thuốc (40–60 g). Nhờ xem lại bao bì, nếu ghi nhầm thì sửa lại.", "The log says 90 g per 16 L, above the label rate (40–60 g). Please check the pack and correct it if it was a typo.", "记录为 90 g/16 L，高于标签用量（40–60 g）。请核对包装，如填错请更正。"]
  },
  { id: "NK-2612-341", plot: "TD-017", type: "spray", at: "2026-12-10T06:10", inputs: [{ input: "P04", dose: 50, count: 36 }], pests: ["canker"], photos: ["tree-wide", "leaves"], gps: true, note: ["Xì mủ ở 14 cây phía giáp suối.", "Stem canker on 14 trees by the stream.", "靠近溪边的 14 株有流胶病。"], status: "approved", reviewedAt: "2026-12-10T15:20" },
  { id: "NK-2612-375", plot: "TD-017", type: "irrigate", at: "2026-12-08T13:52", inputs: [], measure: 3, photos: ["irrigation"], gps: true, note: "", status: "approved", reviewedAt: "2026-12-09T08:10" },
  { id: "NK-2612-340", plot: "TD-018", type: "spray", at: "2026-12-08T05:55", inputs: [{ input: "P03", dose: 10, count: 60 }], pests: ["anthracnose"], photos: ["leaves", "fruit-on-tree"], gps: true, note: "", status: "approved", reviewedAt: "2026-12-08T16:30" },
  { id: "NK-2612-339", plot: "TD-061", type: "regulate", at: "2026-12-06T06:15", inputs: [{ input: "R01", dose: 15, count: 120 }], photos: ["flowers-hanging", "tree-wide"], gps: true, note: "", status: "approved", reviewedAt: "2026-12-06T17:00" },
  { id: "NK-2612-338", plot: "TD-016", type: "fertilize", at: "2026-12-02T07:05", inputs: [{ input: "F02", dose: 1.2, count: 190 }], photos: ["granules", "tree-wide"], gps: true, note: "", status: "approved", reviewedAt: "2026-12-02T16:12" },
  { id: "NK-2611-214", plot: "TD-016", type: "spray", at: "2026-11-20T06:00", inputs: [{ input: "P01", dose: 4, count: 40 }], pests: ["hopper"], photos: ["leaves", "tree-wide"], gps: true, note: "", status: "approved", reviewedAt: "2026-11-20T14:45" }
];

SA.farm.sales = filterBy(SA.db.purchases, "household", "HH09");

SA.farm.stock = [
  { input: "F02", got: 478, unit: "kg", date: "2026-12-12" },
  { input: "F05", got: 6000, unit: "mL", date: "2026-12-12" },
  { input: "P04", got: 3600, unit: "g", date: "2026-12-08" },
  { input: "P03", got: 1000, unit: "mL", date: "2026-11-20" },
  { input: "R01", got: 2000, unit: "g", date: "2026-11-20" }
];

SA.farm.gaps = [
  { id: "DC-2612-03", input: "P01", qty: 160, log: "NK-2611-214", date: "2026-11-20", due: "2026-12-18", status: "open", answer: null }
];

SA.farm.ledger = [
  { id: "PM-2612-013", date: "2026-12-12", kind: "offset", amount: -23800000 },
  { id: "PX-2612-029", date: "2026-12-12", kind: "issue", amount: 4970000 },
  { id: "PM-2612-010", date: "2026-12-09", kind: "offset", amount: -32700000 },
  { id: "PX-2612-012", date: "2026-12-08", kind: "issue", amount: 990000 },
  { id: "PM-2612-004", date: "2026-12-03", kind: "offset", amount: -32700000 },
  { id: "S2-2026", date: "2026-11-30", kind: "opening", amount: 115940000 }
];

SA.farm.issueLines = {
  "PX-2612-029": [["F02", 250, 17600], ["F05", 6, 95000]],
  "PX-2612-012": [["P04", 3000, 330]]
};

SA.farm.requests = [
  { id: "YC-2612-007", kind: "supply", input: "F04", qty: 50, plot: "TD-016", need: "2026-12-15", status: "ready", at: "2026-12-11T18:20", note: ["Nhận tại Kho vật tư Tân Lập, trước 17:00 ngày 14/12.", "Pick up at the Tan Lap input store before 17:00 on 14 Dec.", "请于12月14日17:00前到 Tan Lap 农资仓库领取。"] },
  { id: "YC-2612-003", kind: "service", service: "SV1", qty: 2.9, plot: "TD-017", need: "2026-12-10", status: "done", at: "2026-12-07T19:05", note: ["Đội drone phun xong lúc 06:10 ngày 10/12.", "The drone team finished at 06:10 on 10 Dec.", "无人机队已于12月10日06:10完成喷洒。"] }
];

SA.farm.weather = {
  now: { temp: 24, sky: "partly", wind: 8, humidity: 68, rain: 5 },
  hours: [
    [5, 18, "partly", 4, 5], [6, 18, "sun", 4, 5], [7, 20, "sun", 5, 5], [8, 22, "partly", 7, 5], [9, 24, "partly", 8, 5], [10, 25, "sun", 12, 5], [11, 27, "sun", 15, 5], [12, 28, "sun", 17, 5],
    [13, 28, "sun", 18, 5], [14, 28, "partly", 17, 10], [15, 27, "partly", 14, 10], [16, 25, "partly", 9, 10], [17, 23, "partly", 7, 10], [18, 21, "cloud", 6, 15], [19, 20, "cloud", 5, 15], [20, 19, "cloud", 5, 15]
  ],
  days: [
    ["2026-12-13", 28, 18, "partly", 10, 18], ["2026-12-14", 28, 18, "sun", 5, 16], ["2026-12-15", 27, 17, "sun", 5, 14], ["2026-12-16", 26, 18, "cloud", 35, 15],
    ["2026-12-17", 25, 18, "rain", 70, 19], ["2026-12-18", 26, 18, "rain", 55, 17], ["2026-12-19", 28, 17, "partly", 15, 12]
  ]
};

SA.farm.tasks = [
  { id: "T01", plot: "TD-016", type: "harvest", date: "2026-12-13", at: "6:00 – 10:00", title: ["Hái đợt 4, trái gõ kêu bộp", "Pick round 4, fruit that sounds hollow", "第4批采收，敲击声空响的果"], status: "todo" },
  { id: "T02", plot: "TD-061", type: "foliar", date: "2026-12-13", at: "16:00 – 18:00", title: ["Phun lân cao giúp ra hoa", "High-phosphorus foliar feed for flowering", "喷施高磷叶面肥促花"], input: "F06", status: "todo" },
  { id: "T03", plot: "TD-018", type: "inspect", date: "2026-12-13", at: ["Trong ngày", "Any time today", "当天任意时间"], title: ["Xem bẫy ruồi, nhặt trái rụng", "Check fly traps, pick up fallen fruit", "检查诱捕器，捡拾落果"], status: "done" },
  { id: "T04", plot: "TD-017", type: "irrigate", date: "2026-12-14", at: "6:00 – 8:00", title: ["Tưới nhẹ, giữ ẩm đều", "Light watering, keep the soil evenly moist", "少量灌溉，保持土壤湿润"], status: "todo" },
  { id: "T05", plot: "TD-016", type: "fertilize", date: "2026-12-15", at: "6:00 – 9:00", title: ["Bón kali giúp cơm ngọt", "Potassium feed to sweeten the flesh", "施钾肥提高果肉甜度"], input: "F04", status: "todo" },
  { id: "T06", plot: "TD-018", type: "harvest", date: "2026-12-16", at: "6:00 – 10:00", title: ["Hái đợt 1, đã hết cách ly", "Pick round 1, interval has ended", "第1批采收，安全间隔期已满"], status: "todo" },
  { id: "T07", plot: "TD-061", type: "irrigate", date: "2026-12-16", at: "6:00 – 7:00", title: ["Ngưng tưới, giữ khô gốc", "Stop watering, keep the root zone dry", "停止灌溉，保持根部干燥"], status: "todo" },
  { id: "T08", plot: "TD-017", type: "packaging", date: "2026-12-19", at: ["Buổi sáng", "Morning", "上午"], title: ["Nộp vỏ thuốc tại điểm thu gom", "Hand in empty pesticide packs", "将空农药包装交至回收点"], status: "todo" },
  { id: "T09", plot: "TD-016", type: "harvest", date: "2026-12-12", at: "6:00 – 10:00", title: ["Hái đợt 3", "Pick round 3", "第3批采收"], status: "done" },
  { id: "T10", plot: "TD-017", type: "harvest", date: "2026-12-24", at: "6:00 – 10:00", title: ["Hái đợt 1, sau khi hết cách ly", "Pick round 1, once the interval ends", "第1批采收，待安全间隔期结束"], status: "todo" },
  { id: "T11", plot: "TD-061", type: "prune", date: "2026-12-20", at: ["Trong ngày", "Any time", "当天任意时间"], title: ["Tỉa cành vượt, cành trong tán", "Prune water shoots and inner branches", "修剪徒长枝和内膛枝"], status: "todo" }
];

SA.farm.workTips = {
  harvest: [["Kiểm tra thời gian cách ly của vườn trước khi hái.", "Check the garden's pre-harvest interval first.", "采收前先确认安全间隔期。"], ["Cắt cuống dài 5 cm, không để trái chạm đất.", "Leave a 5 cm stalk and keep fruit off the ground.", "留 5 厘米果柄，果实不着地。"], ["Ghi số ký theo từng loại ngay khi cân.", "Log the weight of each grade while weighing.", "过秤时按等级记录重量。"]],
  foliar: [["Phun khi trời mát, gió nhẹ.", "Spray when it is cool with light wind.", "天凉风小时喷施。"], ["Phun đều hai mặt lá.", "Cover both sides of the leaves.", "叶片正反面均匀喷施。"], ["Không pha chung với vôi hoặc canxi.", "Do not mix with lime or calcium.", "不与石灰或钙肥混用。"]],
  inspect: [["Xem bẫy, đếm số ruồi dính.", "Check the traps and count the flies.", "查看诱捕器并计数。"], ["Nhặt trái rụng, chôn sâu 50 cm.", "Bury fallen fruit 50 cm deep.", "落果深埋 50 厘米。"], ["Thấy lạ thì chụp ảnh gửi kỹ thuật.", "Send a photo if anything looks unusual.", "发现异常请拍照发给技术员。"]],
  irrigate: [["Tưới quanh tán, tránh sát gốc.", "Water around the canopy edge, not at the trunk.", "沿树冠边缘灌溉，避开树干。"], ["Dừng khi đất ẩm sâu 20 cm.", "Stop when the soil is moist 20 cm deep.", "土壤湿润至 20 厘米即停。"]],
  fertilize: [["Rải đều theo mép tán, lấp đất mỏng.", "Spread along the canopy edge and cover lightly.", "沿树冠边缘撒施并薄土覆盖。"], ["Tưới nhẹ sau khi bón.", "Water lightly afterwards.", "施肥后少量灌溉。"]],
  packaging: [["Súc vỏ chai 3 lần, đổ nước súc vào bình phun.", "Rinse bottles three times into the sprayer tank.", "空瓶冲洗三次，冲洗液倒入喷雾器。"], ["Gom vào bao riêng, không đốt, không chôn.", "Keep in a separate bag. Do not burn or bury.", "单独装袋，不焚烧、不掩埋。"]],
  prune: [["Dùng kéo sạch, cắt sát thân.", "Use clean shears and cut close to the trunk.", "使用干净剪刀贴近主干修剪。"], ["Quét vôi hoặc thuốc gốc đồng lên vết cắt lớn.", "Paint large cuts with lime or copper.", "大伤口涂石灰或铜制剂。"]]
};

SA.farm.alerts = [
  {
    id: "CB-07", pest: "fruitfly", photo: "fruit-fly", date: "2026-12-12", area: "GA2",
    title: ["Ruồi đục trái vượt ngưỡng", "Fruit flies above the threshold", "果蝇超过阈值"],
    text: ["Đợt kiểm tra ngày 12/12 đếm được 21 con, ngưỡng là 20. Các hộ ở vùng Phước Hoà cần làm ba việc dưới đây trong tuần này.", "The 12 Dec survey counted 21 flies; the threshold is 20. Households in Phuoc Hoa should do the three steps below this week.", "12月12日监测到 21 只，阈值为 20 只。Phuoc Hoa 区农户本周需完成以下三项工作。"],
    steps: [["Thay chất dẫn dụ trong bẫy", "Refill the lure in the traps", "更换诱捕器诱剂"], ["Nhặt trái rụng mỗi ngày, chôn sâu", "Bury fallen fruit every day", "每天捡拾并深埋落果"], ["Bao trái ở cây gần bìa vườn", "Bag fruit on trees at the garden edge", "园边果树套袋"]], doneSteps: [0]
  }
];

SA.farm.guides = [
  { id: "fruitfly", photo: "fruit-fly", name: ["Ruồi đục trái", "Fruit fly", "果蝇"], latin: "Bactrocera dorsalis", when: ["Trái già đến thu hoạch", "Mature fruit to harvest", "果实成熟至采收"], signs: [["Vết chích nhỏ, rỉ nước trên vỏ", "Small weeping punctures on the skin", "果皮有渗液小孔"], ["Trái rụng sớm, có dòi bên trong", "Early fruit drop with maggots inside", "提前落果，内有蛆虫"]], todo: [["Treo 20 bẫy mỗi hecta, kiểm tra mỗi tuần", "Hang 20 traps per hectare, check weekly", "每公顷挂 20 个诱捕器，每周检查"], ["Chôn trái rụng, vệ sinh vườn", "Bury fallen fruit and keep the garden clean", "深埋落果，保持果园清洁"]], inputs: [] },
  { id: "mealybug", photo: "mealybug", name: ["Rệp sáp", "Mealybug", "粉蚧"], latin: "Planococcus minor", when: ["Trái non, mùa khô", "Young fruit, dry season", "幼果期、旱季"], signs: [["Bụi trắng như bông ở cuống, gai trái", "White cottony spots on stalks and spines", "果柄与果刺上有白色棉絮状物"], ["Nhiều kiến, có lớp muội đen", "Many ants and black sooty mould", "蚂蚁多并有黑色煤污"]], todo: [["Phun nước áp lực để rửa trôi rệp", "Wash them off with a strong water jet", "用高压水冲洗"], ["Chỉ phun thuốc ở cây bị nặng", "Spray only the badly affected trees", "仅对严重植株喷药"]], inputs: ["P06", "P10"] },
  { id: "anthracnose", photo: "anthracnose", name: ["Thán thư", "Anthracnose", "炭疽病"], latin: "Colletotrichum gloeosporioides", when: ["Ra hoa, mưa ẩm kéo dài", "Flowering, long wet spells", "花期、持续潮湿"], signs: [["Đốm nâu lan từ mép lá, có vòng đồng tâm", "Brown ringed spots spreading from leaf edges", "叶缘褐斑扩展并有同心纹"], ["Hoa khô đen và rụng", "Flowers turn black and drop", "花朵变黑脱落"]], todo: [["Tỉa tán cho thoáng", "Prune to open the canopy", "修剪使树冠通风"], ["Gom lá bệnh ra khỏi vườn", "Remove diseased leaves from the garden", "清除病叶"]], inputs: ["P03", "P11"] },
  { id: "canker", photo: null, name: ["Xì mủ nứt thân", "Stem canker", "茎干流胶病"], latin: "Phytophthora palmivora", when: ["Quanh năm, nặng vào mùa mưa", "All year, worst in the rainy season", "全年，雨季严重"], signs: [["Vỏ thân ướt, rỉ mủ nâu đỏ", "Wet bark oozing reddish-brown gum", "树皮湿润并渗出红褐色胶液"], ["Lá vàng từng cành rồi rụng", "Leaves yellow branch by branch and drop", "叶片逐枝变黄脱落"]], todo: [["Cạo sạch vỏ bệnh, quét thuốc lên vết", "Scrape off diseased bark and paint the wound", "刮除病皮并涂药"], ["Khơi rãnh, không để đọng nước ở gốc", "Dig drains so water does not pool at the trunk", "开沟排水，避免根部积水"]], inputs: ["P04", "P05", "P12"] }
];

SA.farm.reports = [
  { id: "BC-2612-02", pest: "canker", plot: "TD-017", at: "2026-12-09T07:15", level: "medium", trees: 14, photos: ["tree-tall", "leaves"], status: "answered", note: ["Mủ nâu ở gốc, giáp suối.", "Brown gum near the base, by the stream.", "靠近溪边，基部有褐色胶液。"], reply: ["Đúng là xì mủ do nấm. Cạo vết bệnh, phun Metalaxyl-M + Mancozeb 50 g/16 L. Nhớ cách ly 14 ngày.", "This is fungal stem canker. Scrape the wound and spray Metalaxyl-M + Mancozeb at 50 g per 16 L. Keep the 14-day interval.", "确认为真菌性流胶病。刮除病斑并喷施 Metalaxyl-M + Mancozeb 50 g/16 L，注意14天安全间隔期。"], replyAt: "2026-12-09T09:40" }
];

SA.farm.chat = [
  { from: "officer", at: "2026-12-09T09:40", text: ["Tôi xem ảnh rồi, vườn 2 bị xì mủ. Tôi đã gửi hướng dẫn trong báo cáo sâu bệnh.", "I saw the photos. Garden 2 has stem canker. The steps are in your pest report.", "照片已看，果园 2 为流胶病。处理方法已写在病虫害报告中。"] },
  { from: "me", at: "2026-12-09T10:02", text: ["Phun xong bao lâu thì hái được?", "How long after spraying can I pick?", "喷药后多久可以采收？"] },
  { from: "officer", at: "2026-12-09T10:05", text: ["Cách ly 14 ngày. Phun ngày 10 thì từ ngày 24 mới hái, app sẽ tự đếm.", "14 days. If you spray on the 10th you can pick from the 24th. The app counts it for you.", "14 天。10 日喷药则 24 日起可采收，应用会自动倒计时。"] },
  { from: "officer", at: "2026-12-12T16:42", log: "NK-2612-363", text: ["Nhật ký này cần chụp lại ảnh nhé.", "This log needs a new photo.", "这条日志需要重新拍照。"] }
];

SA.farm.trainings = [
  { id: "TRN-05", date: "2026-12-18", time: "08:00 – 10:30", topic: ["Nhận biết ruồi đục trái và đặt bẫy đúng cách", "Identifying fruit flies and placing traps", "识别果蝇与正确布设诱捕器"], place: ["Nhà văn hoá thôn Phước Hoà", "Phuoc Hoa community house", "Phuoc Hoa 村文化室"], trainer: "Lê Hoàng Nam", photo: "trap", seats: [18, 30], status: "open", learn: [["Phân biệt ruồi đục trái với ruồi nhà", "Tell fruit flies from house flies", "区分果蝇与家蝇"], ["Đặt bẫy đúng chỗ, đúng độ cao", "Place traps at the right spot and height", "在正确位置与高度放置"], ["Ghi số ruồi vào app", "Log the fly count in the app", "在应用中记录数量"]] },
  { id: "TRN-03", date: "2026-10-22", time: "08:00 – 11:00", topic: SA.db.trainings[1].topic, place: ["Nhà văn hoá thôn Phước Hoà", "Phuoc Hoa community house", "Phuoc Hoa 村文化室"], trainer: "Lê Hoàng Nam", photo: "orchard-rows", seats: [14, 30], status: "attended", learn: [["Cách tính ngày hái an toàn", "How to work out the safe harvest date", "如何计算安全采收日期"], ["Chọn thuốc có thời gian cách ly ngắn khi gần thu hoạch", "Choose short-interval products near harvest", "临近采收选用间隔期短的农药"]] }
];

SA.farm.inbox = [
  { id: "TB1", at: "2026-12-12T16:40", icon: "camera", tone: "danger", go: "log-fix--NK-2612-363", unread: true, title: ["Cần chụp lại ảnh làm cỏ", "Retake the weeding photo", "请重拍除草照片"], text: ["Vườn 2, ngày 04/12. Cán bộ Nam gửi lại nhật ký.", "Garden 2, 4 Dec. Officer Nam sent the log back.", "果园 2，12月4日。技术员 Nam 已退回日志。"] },
  { id: "TB2", at: "2026-12-12T15:49", icon: "moneyIn", tone: "success", go: "sale--PM-2612-013", unread: true, title: ["HTX đã mua 960 kg sầu riêng", "The co-op bought 960 kg of durian", "合作社已收购 960 kg 榴莲"], text: ["Thực nhận 55.644.000 ₫ sau khi trừ nợ vật tư.", "You receive 55,644,000 ₫ after the input debt offset.", "抵扣农资欠款后实收 55,644,000 ₫。"] },
  { id: "TB3", at: "2026-12-12T11:30", icon: "bug", tone: "warning", go: "pest-alert--CB-07", unread: true, title: ["Cảnh báo ruồi đục trái", "Fruit fly alert", "果蝇预警"], text: ["Vùng Phước Hoà vượt ngưỡng. Có 3 việc cần làm.", "Phuoc Hoa is above the threshold. 3 steps to do.", "Phuoc Hoa 区超过阈值，有 3 项工作。"] },
  { id: "TB4", at: "2026-12-11T18:55", icon: "package", tone: "info", go: "request--YC-2612-007", unread: false, title: ["Vật tư đã sẵn sàng", "Your inputs are ready", "农资已备好"], text: ["Kali sulfat 50 kg, nhận trước 17:00 ngày 14/12.", "Potassium sulphate 50 kg, pick up by 17:00 on 14 Dec.", "硫酸钾 50 kg，12月14日17:00前领取。"] },
  { id: "TB5", at: "2026-12-11T10:05", icon: "edit", tone: "danger", go: "log-fix--NK-2612-342", unread: false, title: ["Xem lại liều thuốc đã ghi", "Check the dose you logged", "请核对已记录的剂量"], text: ["Vườn 4, ngày 10/12. Liều cao hơn nhãn thuốc.", "Garden 4, 10 Dec. The dose is above the label rate.", "果园 4，12月10日。剂量高于标签用量。"] },
  { id: "TB6", at: "2026-12-10T15:20", icon: "checkCircle", tone: "success", go: "log--NK-2612-341", unread: false, title: ["Nhật ký phun thuốc đã duyệt", "Spraying log approved", "喷药日志已通过"], text: ["Vườn 2, hái an toàn từ ngày 24/12.", "Garden 2, safe to harvest from 24 Dec.", "果园 2，12月24日起可安全采收。"] }
];

SA.farm.conflict = {
  log: "NK-2612-391", status: "open",
  mine: { at: "2026-12-12T09:24", measure: 120, note: ["Làm cỏ 120 cây phía đường.", "Weeded 120 trees on the road side.", "道路一侧除草 120 株。"], by: "Y Bhin Niê" },
  other: { at: "2026-12-12T17:05", measure: 150, note: ["Làm thêm 30 cây buổi chiều.", "Did 30 more trees in the afternoon.", "下午又除草 30 株。"], by: "H'Yar Êban" }
};

SA.farm.devices = [
  { name: "Samsung Galaxy A15", here: true, at: "2026-12-13T09:40" },
  { name: "OPPO A58", here: false, at: "2026-12-12T17:05" }
];
