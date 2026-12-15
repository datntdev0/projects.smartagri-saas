SA.seedState = 20261213;

function rnd() {
  SA.seedState = (SA.seedState + 0x6d2b79f5) | 0;
  let v = SA.seedState;
  v = Math.imul(v ^ (v >>> 15), v | 1);
  v ^= v + Math.imul(v ^ (v >>> 7), v | 61);
  return ((v ^ (v >>> 14)) >>> 0) / 4294967296;
}

function rndInt(min, max) {
  return min + Math.floor(rnd() * (max - min + 1));
}

function rndPick(list) {
  return list[Math.floor(rnd() * list.length)];
}

function round1(v) {
  return Math.round(v * 10) / 10;
}

function round2(v) {
  return Math.round(v * 100) / 100;
}

function pad(n, len) {
  return String(n).padStart(len || 2, "0");
}

function isoDay(d) {
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

function addDays(iso, days) {
  const d = parseDay(iso);
  d.setDate(d.getDate() + days);
  return isoDay(d);
}

function byId(list, id) {
  for (const item of list) if (item.id === id) return item;
  return null;
}

function sumBy(list, key) {
  let s = 0;
  for (const item of list) s += typeof key === "function" ? key(item) : item[key] || 0;
  return s;
}

function countBy(list, key, value) {
  let n = 0;
  for (const item of list) if (item[key] === value) n++;
  return n;
}

function filterBy(list, key, value) {
  const out = [];
  for (const item of list) if (item[key] === value) out.push(item);
  return out;
}
