SA.db.dossierYear = 2026;

SA.db.quarantinePests = [
  { key: "fly", name: { vi: "Ruồi đục quả", en: "Fruit flies", zh: "实蝇" }, species: ["Bactrocera correcta"], where: { vi: "Trái sầu riêng", en: "Durian fruit", zh: "榴莲果实" } },
  { key: "mealybug", name: { vi: "Rệp sáp", en: "Mealybugs", zh: "粉蚧" }, species: ["Dysmicoccus neobrevipes", "Planococcus minor", "Pseudococcus jackbeardsleyi", "Planococcus lilacinus", "Exallomochlus hispidus"], where: { vi: "Gốc cây, lá, trái, cành gần thân", en: "Tree base, leaves, fruit, branches near the trunk", zh: "树基、叶片、果实、近主干枝条" } }
];

SA.db.monitorMethods = {
  fly: [
    { vi: "Treo bẫy dẫn dụ và bẫy dính màu vàng để theo dõi số ruồi trong vườn.", en: "Hang lure traps and yellow sticky traps to monitor flies in the orchard." },
    { vi: "Chủ vườn kiểm tra bẫy 2 tuần/lần, đếm số ruồi trên bẫy và ghi vào sổ.", en: "The orchard owner checks the traps every two weeks, counts the flies and records the number." },
    { vi: "Thay thuốc trong bẫy dẫn dụ và bẫy dính sau mỗi lần ghi kết quả.", en: "Lure and sticky traps are renewed after each recording." }
  ],
  mealybug: [
    { vi: "Điều tra 5 điểm ngẫu nhiên trong vườn, 2 tuần/lần, ghi số rệp bình quân.", en: "Survey 5 random points in the orchard every two weeks and record the average count." },
    { vi: "Chọn nơi thường có rệp sáp: gốc cây, trái, nách lá, cành gần thân.", en: "Choose places where mealybugs are common: tree base, fruit, leaf axils, branches near the trunk." }
  ]
};

SA.db.trainingSkills = {
  identify: { name: { vi: "Nhận diện sâu bệnh chính", en: "Identify major pests and diseases", zh: "识别主要病虫害" }, text: { vi: "Nhận biết sớm rầy xanh, bọ trĩ, nhện đỏ, sâu đục trái, thán thư, cháy lá, nứt thân xì mủ và nấm rễ.", en: "Early detection of leafhoppers, thrips, red mites, fruit borers, anthracnose, leaf blight, stem canker and root rot." } },
  ipm: { name: { vi: "Quản lý dịch hại tổng hợp", en: "Integrated pest management", zh: "病虫害综合治理" }, text: { vi: "Áp dụng biện pháp sinh học, cơ học để giảm thuốc BVTV, chú trọng bẫy côn trùng và giám sát dư lượng.", en: "Biological and mechanical measures to reduce pesticides, with insect traps and residue monitoring." } },
  diary: { name: { vi: "Nhật ký canh tác", en: "Farming diary", zh: "农事日志" }, text: { vi: "Ghi chép tình hình sâu bệnh, thời điểm phun và loại thuốc sử dụng.", en: "Recording pest situations, spraying times and the pesticides used." } },
  inspect: { name: { vi: "Kỹ thuật kiểm tra vườn", en: "Orchard inspection techniques", zh: "巡园检查技术" }, text: { vi: "Cách đi vườn, xác định mật độ sâu bệnh để quyết định ngưỡng phòng trừ.", en: "How to walk the orchard and measure pest density to decide on control thresholds." } }
};

SA.db.harvestGroups = {
  timing: { vi: "Xác định thời điểm thu hoạch", en: "Determine the harvest time", zh: "确定采收时间" },
  garden: { vi: "Quy trình thu hoạch tại vườn", en: "Harvesting process in the orchard", zh: "果园采收流程" },
  packing: { vi: "Sơ chế và vận chuyển về nhà đóng gói", en: "Preparation and transport to the packing house", zh: "初加工及运往包装厂" }
};

SA.db.harvestSteps = [
  { id: "maturity", group: "timing", kind: "fruit", name: { vi: "Tuổi trái và dấu hiệu nhận biết", en: "Fruit age and signs", zh: "果龄与识别特征" }, text: { vi: "Thu hoạch khi trái đạt độ chín kỹ thuật, không cắt trái non. Gai cứng, khoảng cách gai giãn, gõ tiếng trầm đục, cuống cứng chắc.", en: "Harvest at technical maturity; do not cut unripe fruit. Hard, widely spaced spines, a dull sound when tapped, and a firm stem." } },
  { id: "tools", group: "garden", kind: "tree", name: { vi: "Vệ sinh công cụ", en: "Cleaning tools", zh: "工具清洁" }, text: { vi: "Kéo, sào, giỏ được vệ sinh và khử trùng trước khi dùng để tránh lây nhiễm chéo.", en: "Scissors, poles and baskets are cleaned and disinfected before use to avoid cross-contamination." } },
  { id: "cutting", group: "garden", kind: "tree", name: { vi: "Kỹ thuật cắt", en: "Cutting technique", zh: "采剪技术" }, text: { vi: "Cắt cuống cách gốc 5–10 cm, tuyệt đối không để trái rụng xuống đất.", en: "Cut the stem 5–10 cm from the base; never let the fruit fall to the ground." } },
  { id: "carrying", group: "garden", kind: "fruit", name: { vi: "Vận chuyển trong vườn", en: "Carrying in the orchard", zh: "园内搬运" }, text: { vi: "Đặt trái vào giỏ hoặc sọt có lót êm, không quăng ném.", en: "Place fruit in a basket or crate with soft lining; do not throw it." } },
  { id: "pollution", group: "garden", kind: "field", name: { vi: "Tránh ô nhiễm", en: "Avoid contamination", zh: "避免污染" }, text: { vi: "Không đặt trái trực tiếp trên mặt đất; dùng bạt hoặc sọt để chứa tạm.", en: "Do not place fruit directly on the ground; use a tarp or crate for temporary storage." } },
  { id: "sorting", group: "packing", kind: "fruit", name: { vi: "Phân loại", en: "Sorting", zh: "分级" }, text: { vi: "Loại trái bị sâu bệnh, nứt, méo hoặc không đạt kích thước.", en: "Remove fruit that is diseased, cracked, misshapen or off size." } },
  { id: "cleaning", group: "packing", kind: "fruit", name: { vi: "Vệ sinh trái", en: "Cleaning the fruit", zh: "果实清洁" }, text: { vi: "Lau sạch bụi bẩn bên ngoài vỏ trái.", en: "Wipe dirt off the outside of the fruit." } },
  { id: "transport", group: "packing", kind: "field", name: { vi: "Vận chuyển về cơ sở đóng gói", en: "Transport to the packing house", zh: "运往包装厂" }, text: { vi: "Dùng xe chuyên dụng chở về cơ sở đóng gói đã được cấp mã số.", en: "Use dedicated vehicles to the packing facility that holds a registered code." } }
];

SA.db.ipmAppendix = [
  { title: { vi: "Kỹ thuật chăm sóc vườn sầu riêng", en: "Durian orchard care" }, items: ["Vệ sinh vườn, cuốc mô, bón vôi / Orchard sanitation, mounding, liming", "Bón phân tạo cơi đọt / Fertilizing for new flushes", "Xử lý ra hoa / Flower induction", "Chăm sóc giai đoạn ra hoa, đậu trái / Flowering and fruit-set care", "Thu hoạch / Harvest"] },
  { title: { vi: "Côn trùng gây hại chính", en: "Main insect pests" }, items: ["Rầy xanh (Amrasca sp.)", "Rầy nhảy (Allocaridara malayensis)", "Bọ trĩ (Scirtothrips dorsalis)", "Sâu đục quả (Conogethes punctiferalis)", "Rệp sáp (Planococcus sp.)", "Nhện đỏ (Eutetranychus sp.)", "Xén tóc đục thân cành (Batocera rufomaculata)", "Mọt đục thân, cành (Xyleborus similis)", "Tuyến trùng / Nematodes"] },
  { title: { vi: "Bệnh hại chính", en: "Main diseases" }, items: ["Xì mủ chảy nhựa thân (Phytophthora palmivora)", "Thán thư (Colletotrichum gloeosporioides)", "Cháy lá chết ngọn (Rhizoctonia sp.)", "Thối hoa (Fusarium sp., Colletotrichum gloeosporioides)", "Đốm rong (Cephaleuros virescens)", "Nấm hồng (Corticium salmonicolor)", "Thối quả (Phytophthora palmivora, Lasiodiplodia theobromae)", "Thối rễ (Fusarium sp.)"] }
];

SA.db.journalColumns = [
  { vi: "Ngày", en: "Date", zh: "日期" },
  { vi: "Giai đoạn sinh trưởng", en: "Growth stage", zh: "生长阶段" },
  { vi: "Nội dung thực hiện", en: "Work carried out", zh: "作业内容" },
  { vi: "Tên SVGH phát hiện/xử lý", en: "Pests detected/treated", zh: "发现/处置的有害生物" },
  { vi: "Biện pháp xử lý (tên thuốc BVTV/phân bón/hóa chất)", en: "Treatment (pesticide/fertilizer/chemical)", zh: "处置措施（农药/肥料/化学品）" },
  { vi: "Tên hoạt chất", en: "Active ingredient", zh: "有效成分" },
  { vi: "Khối lượng sử dụng", en: "Usage volume", zh: "用量" },
  { vi: "Thời gian cách ly", en: "Quarantine period", zh: "安全间隔期" }
];

SA.db.journalMeasures = {
  site: { vi: "Gom về nơi quy định", en: "Moved to the designated place", zh: "集中至指定地点" },
  bin: { vi: "Gom về thùng chứa", en: "Moved to the collection bin", zh: "集中至回收桶" }
};

SA.db.journalPlan = {
  recovery: [
    { acts: ["inspect"], pest: "none" }, { acts: ["irrigate"] }, { acts: ["weed"] }, { acts: ["till"] },
    { acts: ["inspect"], pest: "canker", input: "P12", dose: "5 g/8 lít" }, { acts: ["irrigate"] }, { acts: ["lime"], input: "F07", dose: "2–3 kg/gốc" }, { acts: ["inspect"], pest: "fungus", input: "P13", dose: "40 ml/80 lít" }
  ],
  vegetative: [
    { acts: ["irrigate"] }, { acts: ["inspect"], pest: "none" }, { acts: ["fertilize"], input: "F01", dose: "2 kg/gốc" }, { acts: ["inspect"], pest: "thrips", input: "P10", dose: "16 ml/16 lít" },
    { acts: ["irrigate"] }, { acts: ["packaging"], measure: "bin" }, { acts: ["foliar"], input: "F06", dose: "20–35 g/25 lít" }, { acts: ["inspect"], pest: "leafworm", input: "P09", dose: "3–5 ml/16 lít" }
  ],
  induction: [
    { acts: ["drain"] }, { acts: ["inspect"], pest: "none" }, { acts: ["regulate"], input: "R01", dose: "15 g/m tán" }, { acts: ["irrigate"] },
    { acts: ["inspect"], pest: "anthracnose", input: "P11", dose: "100 ml/100 lít" }, { acts: ["inspect"], pest: "none" }, { acts: ["packaging"], measure: "bin" }
  ],
  budding: [
    { acts: ["irrigate"] }, { acts: ["inspect"], pest: "none" }, { acts: ["inspect"], pest: "anthracnose", input: "P11", dose: "100 ml/100 lít" }, { acts: ["irrigate"] },
    { acts: ["foliar"], input: "F05", dose: "30 ml/16 lít" }, { acts: ["inspect"], pest: "none" }
  ],
  anthesis: [{ acts: ["pollinate"] }, { acts: ["pollinate"] }, { acts: ["inspect"], pest: "none" }],
  fruit: [
    { acts: ["irrigate"] }, { acts: ["inspect"], pest: "thrips", input: "P10", dose: "16 ml/16 lít" }, { acts: ["inspect"], pest: "none" }, { acts: ["fertilize"], input: "F02", dose: "2 kg/gốc" },
    { acts: ["irrigate"] }, { acts: ["thin"] }, { acts: ["residue"], measure: "site" }, { acts: ["inspect"], pest: "fruitworm", input: "P09", dose: "3–5 ml/16 lít" },
    { acts: ["irrigate"] }, { acts: ["packaging"], measure: "bin" }, { acts: ["inspect"], pest: "fruitrot", input: "P14", dose: "80 ml/100 lít" }, { acts: ["irrigate", "inspect"], pest: "none" }
  ],
  harvest: [{ acts: ["harvest"] }, { acts: ["harvest"] }, { acts: ["inspect"], pest: "none" }]
};

SA.db.journalSteps = [3, 2, 4, 3];

function stagesInYear(gaId, year) {
  const out = [];
  for (const season of filterBy(SA.db.seasons, "ga", gaId)) {
    for (const st of season.stages) {
      const from = st[1] < year + "-01-01" ? year + "-01-01" : st[1];
      const to = st[2] < SA.today ? st[2] : SA.today;
      if (from <= to && from.slice(0, 4) === String(year)) out.push({ stage: st[0], from: from, to: to, harvestFrom: season.harvestFrom });
    }
  }
  out.sort(compareStageStart);
  return out;
}

function compareStageStart(a, b) {
  return a.from < b.from ? -1 : 1;
}

function breaksInterval(entry, date, harvestFrom) {
  const inp = entry.input ? byId(SA.db.inputs, entry.input) : null;
  return !!(inp && inp.phi && date < harvestFrom && addDays(date, inp.phi) >= harvestFrom);
}

function journalRow(entry, date, seg) {
  const source = breaksInterval(entry, date, seg.harvestFrom) ? { acts: ["inspect"], pest: "none" } : entry;
  return { date: date, stage: seg.stage, acts: source.acts, pest: source.pest || null, measure: source.measure || null, inputs: source.input ? [[source.input, source.dose]] : [] };
}

function buildJournal(householdId, year) {
  const hh = byId(SA.db.households, householdId);
  const shift = hh.id === SA.db.representatives[hh.ga] ? 0 : hashNum(hh.id) % 4;
  const rows = [];
  for (const seg of stagesInYear(hh.ga, year)) {
    const plan = SA.db.journalPlan[seg.stage];
    let i = shift;
    for (let date = seg.from; date <= seg.to; date = addDays(date, SA.db.journalSteps[i % 4])) {
      rows.push(journalRow(plan[i % plan.length], date, seg));
      i++;
    }
  }
  return rows;
}

function usesInputs(row) {
  return row.inputs.length > 0;
}

function inputDates(householdId, year) {
  return buildJournal(householdId, year).filter(usesInputs).map(dateOf);
}

function dateOf(row) {
  return row.date;
}

SA.db.storeWorkers = { GA1: ["Trương Quốc Dũng", "Lâm Thị Bích"], GA2: ["Đào Văn Tú", "Kiều Thị Ngân"], GA3: ["Lý Văn Hậu", "Tống Thị Kim"], GA4: [] };

function storeVisit(gaId, date) {
  const head = byId(SA.db.households, SA.db.dossiers ? SA.db.dossiers[gaId].rep : SA.db.representatives[gaId]).head;
  return { date: date, names: [head].concat(SA.db.storeWorkers[gaId]), note: "" };
}

function buildVisits(gaId, missing) {
  const dates = inputDates(SA.db.representatives[gaId], SA.db.dossierYear);
  const kept = missing ? dates.slice(0, -missing) : dates;
  const out = [];
  for (const date of kept) out.push(storeVisit(gaId, date));
  return out;
}

SA.db.answerTemplate = {
  inspectionNo: "",
  otherFruits: "—",
  mainPests: "Leafhoppers, thrips, mealybugs, fruit borers\nRầy, bọ trĩ, rệp sáp, sâu đục trái",
  occasionalPests: "Red mites, nematodes, stem borers\nNhện đỏ, tuyến trùng, xén tóc đục thân",
  hasProcedure: "yes",
  hasRecords: "yes",
  monitorBranch: "Regular inspection every 3–5 days; spray approved pesticides when the threshold is exceeded.\nKiểm tra vườn 3–5 ngày/lần; phun thuốc BVTV được phép khi vượt ngưỡng.",
  monitorTrunk: "Inspect trunks and apply a coating of pesticide to affected areas.\nKiểm tra thân, quét thuốc lên vùng bị hại.",
  monitorRoot: "Inspect the root zone and drench with pesticide when needed.\nKiểm tra vùng rễ, tưới thuốc khi cần.",
  newSituations: "None / Không",
  sanitation: "Weed regularly; collect and destroy fallen leaves, dry branches and infested fruit; return used pesticide packaging to the collection bin.\nLàm cỏ thường xuyên; thu gom, tiêu hủy lá rụng, cành khô, trái nhiễm bệnh; gom vỏ bao thuốc BVTV về thùng chứa.",
  cultivation: "Prune for ventilation, balance fertilizer by growth stage, and follow the “Four Rights” and the pre-harvest interval.\nTỉa cành tạo thông thoáng, bón phân cân đối theo giai đoạn, tuân thủ “4 đúng” và thời gian cách ly.",
  biological: "Yellow sticky traps, lure traps, biological products and protection of natural enemies.\nBẫy dính vàng, bẫy dẫn dụ, chế phẩm sinh học và bảo vệ thiên địch.",
  chemical: "Only pesticides permitted in Viet Nam.\nChỉ dùng thuốc BVTV được phép lưu hành tại Việt Nam.",
  registration: "The code was registered with the competent plant protection authority and the dossier was reviewed.\nMã số vùng trồng đã đăng ký và được cơ quan bảo vệ thực vật có thẩm quyền thẩm định hồ sơ.",
  preHarvest: "Check the journal and pre-harvest intervals; take samples for pesticide residue testing when needed.\nKiểm tra nhật ký và thời gian cách ly; lấy mẫu kiểm tra dư lượng thuốc BVTV khi cần.",
  flyControl: "Lure and yellow sticky traps; collect and destroy fallen and infested fruit; inspect regularly.\nBẫy dẫn dụ và bẫy dính vàng; thu gom, tiêu hủy trái rụng và trái nhiễm; kiểm tra định kỳ.",
  mealybugControl: "Prune and remove infested parts; control weeds and ants; prioritise biological control.\nTỉa cành, loại bỏ bộ phận nhiễm rệp; kiểm soát cỏ dại và kiến; ưu tiên biện pháp sinh học.",
  mealybugPostHarvest: "Sort the fruit after harvest, remove infested fruit, and inspect again before packing.\nPhân loại sau thu hoạch, loại trái nhiễm rệp và kiểm tra lại trước khi đóng gói.",
  corrective: "Isolate the affected lot, find the cause and apply corrective actions immediately.\nCách ly lô hàng liên quan, xác định nguyên nhân và khắc phục ngay.",
  technician: "Trained in growing area management, safe pesticide use, pest monitoring and export requirements.\nĐã tập huấn về quản lý vùng trồng, sử dụng thuốc BVTV an toàn, giám sát SVGH và quy định xuất khẩu.",
  plannedTraining: "yes",
  cadmiumFertilizer: "yes",
  cadmiumSoilWater: "yes",
  traceability: "Harvest follows the procedure; records are kept and every lot is traceable by the growing area code.\nThu hoạch theo quy trình; hồ sơ được lưu và mọi lô hàng truy xuất được theo mã số vùng trồng.",
  production: "VietGAP and IPM are applied.\nÁp dụng VietGAP và IPM.",
  output: "",
  harvestTime: ""
};

function dossierAnswers(values) {
  return Object.assign({}, SA.db.answerTemplate, values);
}

SA.db.dossiers = {
  GA1: {
    rep: "HH01", facility: { name: "Tây Nguyên Fresh", code: "66-DG-0042", km: 12 }, photos: { drone: 4, storage: 2, equipment: 4 },
    harvestPhotos: SA.db.harvestSteps.map(idOf), visits: buildVisits("GA1", 0), missedRounds: [],
    answers: dossierAnswers({ output: "584.3 t — 420 t China, 164.3 t domestic / 584,3 tấn — 420 tấn Trung Quốc, 164,3 tấn nội địa", harvestTime: "July – September / Tháng 7 – tháng 9" }),
    versions: [["v2", "2026-06-30", "Lê Hoàng Nam", "DOCX"], ["v1", "2026-04-12", "Lê Hoàng Nam", "PDF"]]
  },
  GA2: {
    rep: "HH08", facility: { name: "Tây Nguyên Fresh", code: "66-DG-0042", km: 15 }, photos: { drone: 3, storage: 2, equipment: 3 },
    harvestPhotos: SA.db.harvestSteps.map(idOf), visits: buildVisits("GA2", 0), missedRounds: [10],
    answers: dossierAnswers({ output: "248 t (estimate) — domestic / 248 tấn (ước tính) — nội địa", harvestTime: "December – January / Tháng 12 – tháng 1" }), versions: []
  },
  GA3: {
    rep: "HH14", facility: { name: "Hưng Phát Export", code: "66-DG-0107", km: null }, photos: { drone: 5, storage: 2, equipment: 4 },
    harvestPhotos: ["maturity", "tools", "cutting", "carrying", "pollution", "sorting"], visits: buildVisits("GA3", 2), missedRounds: [],
    answers: dossierAnswers({ output: "705 t (estimate) — China / 705 tấn (ước tính) — Trung Quốc", harvestTime: "July – September / Tháng 7 – tháng 9" }),
    versions: [["v1", "2026-11-30", "Phạm Thu Trang", "DOCX"]]
  },
  GA4: {
    rep: "HH21", facility: { name: "Tây Nguyên Fresh", code: "66-DG-0042", km: 9 }, photos: { drone: 0, storage: 0, equipment: 0 },
    harvestPhotos: [], visits: [], missedRounds: [], answers: dossierAnswers({}), versions: []
  }
};

function idOf(item) {
  return item.id;
}

SA.db.questionnaire = [
  { title: { zh: "种植场信息", en: "Plantation information", vi: "Thông tin vùng trồng" }, fields: [
    { key: "inspectionNo", kind: "text", optional: true, label: { zh: "考察编号", en: "Inspection number", vi: "Số kiểm tra (cơ quan kiểm tra ghi)" } },
    { key: "name", kind: "auto", label: { zh: "种植场名称", en: "Name of plantation", vi: "Tên vùng trồng" } },
    { key: "totalArea", kind: "auto", label: { zh: "总面积", en: "Acreage total", vi: "Tổng diện tích" } },
    { key: "code", kind: "auto", label: { zh: "注册编号", en: "Registration code", vi: "Mã số vùng trồng" } },
    { key: "owner", kind: "auto", label: { zh: "所有者", en: "Owner", vi: "Hộ đại diện" } },
    { key: "ownerArea", kind: "auto", label: { zh: "面积", en: "Acreage", vi: "Diện tích hộ đại diện" } },
    { key: "facilityName", kind: "facility", prop: "name", label: { zh: "相关联包装厂", en: "Associated packaging factory", vi: "Cơ sở đóng gói liên kết" } },
    { key: "facilityCode", kind: "facility", prop: "code", label: { zh: "包装厂代码", en: "Registration code of packaging factory", vi: "Mã số cơ sở đóng gói" } },
    { key: "facilityKm", kind: "facility", prop: "km", label: { zh: "与包装厂的距离", en: "Distance from packaging factory", vi: "Khoảng cách đến cơ sở đóng gói (km)" } }
  ] },
  { title: { zh: "产品信息", en: "Product information", vi: "Thông tin sản phẩm" }, fields: [
    { key: "varieties", kind: "auto", label: { zh: "拟输华品种", en: "Varieties to be exported to China", vi: "Giống dự kiến xuất sang Trung Quốc" } },
    { key: "otherFruits", kind: "text", label: { zh: "种植的其他果树品种及名称", en: "Varieties and names of other fruit trees planted", vi: "Cây ăn trái khác đang trồng" } }
  ] },
  { title: { zh: "种植场有害生物名称", en: "Name of pests in plantation", vi: "Sinh vật gây hại tại vùng trồng" }, fields: [
    { key: "mainPests", kind: "long", label: { zh: "主要发生的种类", en: "Main pest species", vi: "Loài thường xuất hiện" } },
    { key: "occasionalPests", kind: "long", label: { zh: "偶尔发生的种类", en: "Occasional pest species", vi: "Loài thỉnh thoảng xuất hiện" } }
  ] },
  { title: { zh: "疫情监测情况", en: "Epidemic situation monitoring", vi: "Giám sát tình hình dịch hại" }, fields: [
    { key: "hasProcedure", kind: "yesno", label: { zh: "是否有监测程序", en: "Is there a monitoring procedure", vi: "Có quy trình giám sát" } },
    { key: "hasRecords", kind: "yesno", label: { zh: "是否有监测记录", en: "Are there monitoring records", vi: "Có hồ sơ ghi chép giám sát" } },
    { key: "monitorBranch", kind: "long", label: { zh: "枝条、花果有害生物监测方法", en: "Monitoring of branch, flower and fruit pests", vi: "Giám sát dịch hại trên cành, hoa, trái" } },
    { key: "monitorTrunk", kind: "long", label: { zh: "树干有害生物监测方法", en: "Monitoring of stem/trunk pests", vi: "Giám sát dịch hại trên thân" } },
    { key: "monitorRoot", kind: "long", label: { zh: "根部有害生物监测方法", en: "Monitoring of root pests", vi: "Giám sát dịch hại ở rễ" } },
    { key: "concernTable", kind: "table", label: { zh: "中方关注的有害生物发生及监测情况", en: "Occurrence and monitoring of pests concerned by China", vi: "Dịch hại Trung Quốc quan tâm" } },
    { key: "newSituations", kind: "text", label: { zh: "其他需要关注的新情况、新问题", en: "Other new situations and problems", vi: "Tình hình mới cần lưu ý" } }
  ] },
  { title: { zh: "有害生物综合管理体系", en: "Integrated pest management system", vi: "Hệ thống quản lý dịch hại tổng hợp" }, fields: [
    { key: "sanitation", kind: "long", label: { zh: "田间卫生管理措施", en: "Field sanitation measures", vi: "Vệ sinh đồng ruộng" } },
    { key: "cultivation", kind: "long", label: { zh: "农业栽培管理措施", en: "Field cultivation management measures", vi: "Biện pháp canh tác" } },
    { key: "biological", kind: "long", label: { zh: "生物/物理防治措施", en: "Biological / physical control measures", vi: "Biện pháp sinh học, vật lý" } },
    { key: "chemical", kind: "long", label: { zh: "化学防治措施", en: "Chemical control measures", vi: "Biện pháp hoá học" } },
    { key: "pesticideTable", kind: "table", label: { zh: "农药使用情况", en: "Pesticide use", vi: "Tình hình sử dụng thuốc BVTV" } }
  ] },
  { title: { zh: "植物检疫部门对种植场所采取的监管措施", en: "Regulatory measures taken by the plant quarantine department", vi: "Biện pháp giám sát của cơ quan kiểm dịch thực vật" }, fields: [
    { key: "registration", kind: "long", label: { zh: "种植场注册程序", en: "Plantation registration procedures", vi: "Thủ tục đăng ký vùng trồng" } },
    { key: "preHarvest", kind: "long", label: { zh: "采收前符合性检查程序", en: "Compliance inspection before harvest", vi: "Kiểm tra tuân thủ trước thu hoạch" } },
    { key: "flyControl", kind: "long", label: { zh: "实蝇管理措施", en: "Fruit fly management", vi: "Biện pháp quản lý ruồi đục quả" } },
    { key: "mealybugControl", kind: "long", label: { zh: "粉蚧综合防治措施", en: "Mealybug prevention — integrated methods", vi: "Biện pháp tổng hợp phòng rệp sáp" } },
    { key: "mealybugPostHarvest", kind: "long", label: { zh: "采后去除果面粉蚧流程", en: "Removing mealybugs from fruit after harvest", vi: "Loại bỏ rệp sáp trên trái sau thu hoạch" } },
    { key: "corrective", kind: "long", label: { zh: "与议定书不符时的纠正措施", en: "Corrective measures when not compliant with the protocol", vi: "Khắc phục khi không phù hợp nghị định thư" } }
  ] },
  { title: { zh: "其他有助于增加了解的资料", en: "Other information provided by the plantation", vi: "Thông tin khác" }, fields: [
    { key: "technician", kind: "long", label: { zh: "技术人员资质/培训情况", en: "Qualification / training of technicians", vi: "Trình độ, tập huấn của kỹ thuật viên" } },
    { key: "plannedTraining", kind: "yesno", label: { zh: "是否针对中方关注的有害生物进行培训", en: "Planned training on pests of concern to China", vi: "Có tập huấn về dịch hại Trung Quốc quan tâm" } },
    { key: "cadmiumFertilizer", kind: "yesno", report: true, label: { zh: "是否对化肥进行镉含量检测", en: "Fertilizer tested for cadmium", vi: "Có kiểm tra cadimi trong phân bón" } },
    { key: "cadmiumSoilWater", kind: "yesno", report: true, label: { zh: "是否对水、土壤进行镉含量检测", en: "Water and soil tested for cadmium", vi: "Có kiểm tra cadimi trong nước và đất" } },
    { key: "traceability", kind: "long", label: { zh: "采收管理与溯源管理情况", en: "Harvest and traceability management", vi: "Quản lý thu hoạch và truy xuất nguồn gốc" } },
    { key: "production", kind: "long", label: { zh: "生产情况", en: "Production situation", vi: "Tình hình sản xuất" } },
    { key: "output", kind: "text", label: { zh: "产量与出口量及国家（地区）", en: "Output and export volume and country (region)", vi: "Sản lượng, lượng xuất khẩu và thị trường" } },
    { key: "harvestTime", kind: "text", label: { zh: "采收与出口时间", en: "Harvest and export time", vi: "Thời gian thu hoạch và xuất khẩu" } }
  ] }
];

SA.db.bookOffsets = { fly: [-2, 1, 0, 3, -2], mealybug: [0, 1, -1, 1, -1] };

function bookRoundDates(gaId, year) {
  const done = SA.db.surveyRounds.filter(isCompletedRound, gaId);
  if (!done.length) return [];
  const missed = SA.db.dossiers[gaId].missedRounds;
  const out = [];
  let back = 0;
  for (let date = done[done.length - 1].date; date >= year + "-01-01"; date = addDays(date, -14)) {
    if (missed.indexOf(back) < 0) out.unshift(date);
    back++;
  }
  return out;
}

function isCompletedRound(round) {
  return round.ga === String(this) && round.status === "completed";
}

function roundOn(gaId, date) {
  for (const round of SA.db.surveyRounds) if (round.ga === gaId && round.date === date) return round;
  return null;
}

function spreadCount(average, offset) {
  return average > 2 ? average + offset : average;
}

function buildPestBook(gaId, year) {
  const rep = SA.db.dossiers[gaId].rep;
  const traps = filterBy(SA.db.traps, "household", rep);
  const book = { traps: traps, flies: [], mealybugs: [] };
  for (const date of bookRoundDates(gaId, year)) {
    const round = roundOn(gaId, date);
    const investigator = round ? round.investigator : byId(SA.db.households, rep).head;
    for (let i = 0; i < traps.length; i++) {
      const flies = round ? spreadCount(round.flies, SA.db.bookOffsets.fly[i % 5]) : hashNum(date + i) % 3;
      const bugs = round ? spreadCount(round.mealybug, SA.db.bookOffsets.mealybug[i % 5]) : hashNum(i + date) % 2;
      book.flies.push({ date: date, trap: traps[i], count: flies, other: "none", investigator: investigator });
      book.mealybugs.push({ date: date, trap: traps[i], count: bugs, investigator: investigator });
    }
  }
  return book;
}
