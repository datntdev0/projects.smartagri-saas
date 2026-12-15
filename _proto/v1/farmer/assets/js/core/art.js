SA.photoAlt = {
  "orchard-rows": ["Vườn sầu riêng", "Durian orchard", "榴莲果园"],
  "flower-buds": ["Nụ hoa sầu riêng", "Durian flower buds", "榴莲花蕾"],
  "flowers-hanging": ["Chùm nụ hoa dưới cành", "Flower buds under a branch", "枝下花蕾"],
  "flower-open": ["Hoa sầu riêng nở", "Open durian flowers", "盛开的榴莲花"],
  "flower-cluster": ["Chùm hoa sầu riêng", "Durian flower cluster", "榴莲花簇"],
  "tree-tall": ["Cây sầu riêng", "Durian tree", "榴莲树"],
  "tree-wide": ["Tán cây sầu riêng", "Durian tree canopy", "榴莲树冠"],
  leaves: ["Lá sầu riêng", "Durian leaves", "榴莲叶"],
  "fruit-on-tree": ["Trái sầu riêng trên cây", "Durians on the tree", "树上的榴莲"],
  "fruit-pile": ["Sầu riêng đã hái", "Harvested durians", "采收的榴莲"],
  "young-tree": ["Cây sầu riêng con", "Young durian tree", "榴莲幼树"],
  mealybug: ["Rệp sáp trên lá non", "Mealybug on a young leaf", "嫩叶上的粉蚧"],
  "fruit-fly": ["Ruồi đục trái", "Oriental fruit fly", "桔小实蝇"],
  anthracnose: ["Vết bệnh thán thư", "Anthracnose damage", "炭疽病病斑"],
  trap: ["Bẫy ruồi treo trên cây", "Fruit fly trap in a tree", "树上的果蝇诱捕器"],
  granules: ["Phân bón dạng hạt", "Granular fertilizer", "颗粒肥料"],
  irrigation: ["Hệ thống tưới trong vườn", "Orchard irrigation lines", "果园灌溉管"],
  "sample-invoice": ["Hoá đơn mẫu", "Sample invoice", "示例发票"],
  flesh: ["Múi sầu riêng chín", "Ripe durian flesh", "成熟榴莲果肉"]
};

SA.stagePhoto = { recovery: "tree-wide", vegetative: "leaves", induction: "flowers-hanging", budding: "flower-buds", anthesis: "flower-open", flowering: "flower-cluster", fruit: "fruit-on-tree", harvest: "fruit-pile" };

function photoUrl(name) {
  return `assets/img/${name}.jpg`;
}

function pic(name, cls) {
  return `<img class="${cls || ""}" src="${photoUrl(name)}" alt="${esc(tx(SA.photoAlt[name]))}" draggable="false">`;
}

function tileIcon(name, size, tone) {
  const s = size || 44;
  return `<span class="tile-ic ${tone || ""}" style="width:${s}px;height:${s}px">${icon(name, Math.round(s * 0.58))}</span>`;
}

function workIcon(type, size) {
  return tileIcon(workGlyph(type), size);
}

function skyIcon(kind, size) {
  return icon(kind, size || 40, "sky " + kind);
}

SA.ring = { seq: 0, minThorns: 12, arc: 2 * Math.PI * 41 };

function ringPoint(angle, radius) {
  return `${(60 + Math.cos(angle) * radius).toFixed(2)} ${(60 + Math.sin(angle) * radius).toFixed(2)}`;
}

function ringThorn(i, count, filled) {
  const step = (Math.PI * 2) / count;
  const mid = -Math.PI / 2 + step * (i + 0.5);
  const base = step * 0.46;
  const neck = step * 0.13;
  return `<path class="thorn${filled ? " on" : ""}" d="M${ringPoint(mid - base, 42)}Q${ringPoint(mid - neck, 47)} ${ringPoint(mid, 57)}Q${ringPoint(mid + neck, 47)} ${ringPoint(mid + base, 42)}Z"/>`;
}

function ringThorns(phi, total) {
  const perDay = Math.ceil(SA.ring.minThorns / total);
  const count = total * perDay;
  let html = "";
  for (let i = 0; i < count; i++) html += ringThorn(i, count, phi.safe || i < phi.passed * perDay);
  return html;
}

function ringCenter(phi) {
  if (phi.safe) return '<path class="ring-check" d="M45 61.500l10.500 10.500 20-22.500"/>';
  return `<text class="ring-num" x="60" y="65" text-anchor="middle">${phi.left}</text><text class="ring-unit" x="60" y="80" text-anchor="middle">${esc(t("u.days"))}</text>`;
}

function phiRing(phi, size) {
  const total = Math.max(phi.total, 1);
  const share = phi.safe ? 1 : phi.passed / total;
  const id = `ring-${(SA.ring.seq += 1)}`;
  const label = phi.safe ? t("phi.ringSafe") : t("phi.ringDays", { n: phi.left });
  const fill = `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="20" y1="8" x2="100" y2="112"><stop class="ring-from" offset="0"/><stop class="ring-to" offset="1"/></linearGradient></defs>`;
  const arc = share ? `<circle class="ring-arc" cx="60" cy="60" r="41" stroke-dasharray="${(SA.ring.arc * share).toFixed(2)} ${SA.ring.arc.toFixed(2)}" transform="rotate(-90 60 60)"/>` : "";
  return `<svg class="phi-ring${phi.safe ? " safe" : ""}" style="--ring-fill:url(#${id})" width="${size || 96}" height="${size || 96}" viewBox="0 0 120 120" role="img" aria-label="${esc(label)}">${fill}<circle class="ring-track" cx="60" cy="60" r="41"/>${ringThorns(phi, total)}${arc}<circle class="ring-core" cx="60" cy="60" r="35"/>${ringCenter(phi)}</svg>`;
}

function cankerArt() {
  return '<svg class="drawn" viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true"><rect width="320" height="240" fill="#cfe3c8"/><path d="M108 0h104l12 240H96z" fill="#7a5a3e"/><path d="M122 0l-6 240M150 0l4 240M184 0l6 240" stroke="#5f432d" stroke-width="5" fill="none"/><path d="M146 70c22-10 36 8 32 34s4 46-12 62-30-8-28-36-12-48 8-60z" fill="#4a2a1b"/><path d="M158 96c-2 30 2 52 0 92" stroke="#c9792b" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="158" cy="194" r="9" fill="#e0913a"/><circle cx="170" cy="120" r="6" fill="#e0913a"/></svg>';
}
