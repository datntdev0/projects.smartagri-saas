function gaIndex(gaId) {
  const ga = gaId ? byId(SA.db.gas, gaId) : null;
  return ga ? ga.idx : 0;
}

function polyPoints(poly) {
  return poly.map(joinPoint).join(" ");
}

function joinPoint(p) {
  return p[0] + "," + p[1];
}

function mapBase() {
  let s = "";
  for (let x = 0; x <= 1000; x += 50) s += '<line class="map-grid" x1="' + x + '" y1="0" x2="' + x + '" y2="600"/>';
  for (let y = 0; y <= 600; y += 50) s += '<line class="map-grid" x1="0" y1="' + y + '" x2="1000" y2="' + y + '"/>';
  s += '<path class="map-river" d="M-10 320 C 120 290, 220 360, 360 330 S 600 250, 720 300 S 900 360, 1010 330"/>';
  s += '<path class="map-road" d="M0 120 L 1000 90"/><path class="map-road" d="M560 0 L 600 600"/><path class="map-road" d="M0 540 C 300 520, 700 560, 1000 520"/>';
  return s;
}

SA.mapGeo = { lat: 12.73186, lng: 108.262, zoom: 16, frameW: 1000, frameH: 600 };
SA.mapTileUrl = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/";

function mapGoogleKey() {
  try {
    return localStorage.getItem("sa.proto.gmapsKey") || "";
  } catch (err) {
    return "";
  }
}

function worldSize(zoom) {
  return 256 * Math.pow(2, zoom);
}

function geoToWorld(lat, lng, zoom) {
  const size = worldSize(zoom);
  const sin = Math.sin((lat * Math.PI) / 180);
  return [((lng + 180) / 360) * size, (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * size];
}

function worldToGeo(x, y, zoom) {
  const size = worldSize(zoom);
  const lng = (x / size) * 360 - 180;
  const lat = (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / size))) * 180) / Math.PI;
  return [lat, lng];
}

function frameOrigin() {
  const g = SA.mapGeo;
  const c = geoToWorld(g.lat, g.lng, g.zoom);
  return [c[0] - g.frameW / 2, c[1] - g.frameH / 2];
}

function parseViewBox(vb) {
  return vb.split(/\s+/).map(Number);
}

function zoomBoost(vbW) {
  return Math.max(0, Math.min(2, Math.round(Math.log2(SA.mapGeo.frameW / vbW))));
}

function esriTile(o, zoom, scale, tx, ty) {
  const unit = 256 / scale;
  return '<image class="map-tile" data-src="' + SA.mapTileUrl + zoom + "/" + ty + "/" + tx + '" x="' + (tx * unit - o[0]).toFixed(2) + '" y="' + (ty * unit - o[1]).toFixed(2) + '" width="' + (unit + 0.4).toFixed(2) + '" height="' + (unit + 0.4).toFixed(2) + '" preserveAspectRatio="none"/>';
}

function esriLayer(vb) {
  const o = frameOrigin();
  const k = zoomBoost(vb[2]);
  const scale = Math.pow(2, k);
  const zoom = SA.mapGeo.zoom + k;
  const x0 = Math.floor(((o[0] + vb[0]) * scale) / 256);
  const x1 = Math.floor(((o[0] + vb[0] + vb[2]) * scale) / 256);
  const y0 = Math.floor(((o[1] + vb[1]) * scale) / 256);
  const y1 = Math.floor(((o[1] + vb[1] + vb[3]) * scale) / 256);
  let s = "";
  for (let tx = x0; tx <= x1; tx++) for (let ty = y0; ty <= y1; ty++) s += esriTile(o, zoom, scale, tx, ty);
  return s;
}

function googleLayer(vb, key) {
  const o = frameOrigin();
  const k = zoomBoost(vb[2]);
  const center = worldToGeo(o[0] + vb[0] + vb[2] / 2, o[1] + vb[1] + vb[3] / 2, SA.mapGeo.zoom);
  const half = Math.pow(2, k - 1);
  const size = Math.round(vb[2] * half) + "x" + Math.round(vb[3] * half);
  const url = "https://maps.googleapis.com/maps/api/staticmap?center=" + center[0].toFixed(6) + "," + center[1].toFixed(6) + "&zoom=" + (SA.mapGeo.zoom + k - 1) + "&size=" + size + "&scale=2&maptype=satellite&key=" + encodeURIComponent(key);
  return '<image class="map-tile" data-src="' + esc(url) + '" x="' + vb[0] + '" y="' + vb[1] + '" width="' + vb[2] + '" height="' + vb[3] + '" preserveAspectRatio="none"/>';
}

function loadMapTiles() {
  for (const img of document.querySelectorAll(".map-tile[data-src]")) {
    img.setAttribute("href", img.dataset.src);
    img.removeAttribute("data-src");
  }
}

function queueMapTiles() {
  requestAnimationFrame(loadMapTiles);
}

function satelliteLayer(vb) {
  const key = mapGoogleKey();
  return key ? googleLayer(vb, key) : esriLayer(vb);
}

function mapAttribution() {
  return mapGoogleKey() ? t("mp.attrGoogle") : t("mp.attrEsri");
}

function plotGeo(cx, cy, jx, jy) {
  const o = frameOrigin();
  const g = worldToGeo(o[0] + cx + jx - 0.5, o[1] + cy + jy - 0.5, SA.mapGeo.zoom);
  return [Math.round(g[0] * 1e6) / 1e6, Math.round(g[1] * 1e6) / 1e6];
}

function plotCoords(place) {
  return place.geo ? place.geo[0].toFixed(6) + ", " + place.geo[1].toFixed(6) : "";
}

function plotShape(o, plot) {
  if (!plot.poly) return "";
  const idx = gaIndex(plot.ga);
  const sel = o.selected && o.selected.indexOf(plot.id) >= 0 ? " sel" : "";
  const dim = o.focusGa && plot.ga !== o.focusGa ? ' opacity="0.35"' : "";
  const hh = byId(SA.db.households, plot.household);
  const title = "<title>" + esc(hh.head + " — " + tx(plot.name) + " · " + fmtArea(plot.area)) + "</title>";
  return '<polygon class="plot f' + idx + sel + '" points="' + polyPoints(plot.poly) + '"' + dim + actAttr(o.act || "mapPlot", plot.id) + ">" + title + "</polygon>";
}

function plotLabel(plot, lift) {
  if (!plot.poly) return "";
  const hh = byId(SA.db.households, plot.household);
  const short = hh.head.split(" ").slice(-1)[0];
  return '<text class="map-label" x="' + (plot.cx - 26) + '" y="' + (plot.cy + 3 - (lift || 0)) + '">' + esc(short) + "</text>";
}

function mapView(o) {
  const plots = o.plots || SA.db.plots;
  let shapes = "";
  let labels = "";
  for (const p of plots) {
    shapes += plotShape(o, p);
    if (o.labels) labels += plotLabel(p, o.traps || o.pin ? 14 : 0);
  }
  let extras = "";
  if (o.traps) for (const tr of o.traps) extras += '<circle class="trap" cx="' + tr.x + '" cy="' + tr.y + '" r="6"><title>' + esc(tr.name) + "</title></circle>";
  if (o.pin) extras += '<g transform="translate(' + o.pin.x + "," + o.pin.y + ')"><circle class="pin' + (o.pin.bad ? " bad" : "") + '" r="9"/><circle r="3" fill="#fff"/></g>';
  const vb = o.viewBox || "0 0 1000 600";
  const legendHtml = o.legend ? mapLegend() : "";
  return '<div class="map-well sat" style="height:' + (o.height || 360) + 'px"><svg viewBox="' + vb + '" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(t("mp.aria")) + '">' + mapBase() + satelliteLayer(parseViewBox(vb)) + '<g class="map-overlay">' + shapes + labels + extras + "</g></svg>" + '<div class="map-tools"><button type="button" data-act="demo" title="+">' + icon("plus", 14) + '</button><button type="button" data-act="demo" title="−">' + icon("minus", 14) + '</button><button type="button" data-act="demo" title="GPS">' + icon("crosshair", 14) + '</button></div><div class="map-note" title="' + esc(mapAttribution() + " · " + t("mp.sample")) + '">' + esc(mapAttribution()) + " · " + esc(t("mp.sample")) + "</div></div>" + legendHtml;
}

function mapLegendItem(ga) {
  return '<span><i class="f' + ga.idx + '"></i>' + esc(ga.code) + "</span>";
}

function mapLegend() {
  return '<div class="map-legend">' + SA.db.gas.map(mapLegendItem).join("") + '<span><i class="f0"></i>' + esc(t("mp.noArea")) + "</span></div>";
}

function gaViewBox(gaId) {
  const c = SA.db.gaCenters[gaId];
  return (c[0] - 190) + " " + (c[1] - 110) + " 380 230";
}

i18nAdd({
  "mp.noArea": ["Chưa thuộc vùng trồng", "Not in a growing area", "未纳入种植区"],
  "mp.aria": ["Bản đồ vệ tinh các thửa vườn", "Satellite map of garden plots", "果园地块卫星地图"],
  "mp.attrEsri": ["Ảnh vệ tinh © Esri, Maxar, Earthstar Geographics", "Imagery © Esri, Maxar, Earthstar Geographics", "影像 © Esri, Maxar, Earthstar Geographics"],
  "mp.attrGoogle": ["Ảnh vệ tinh © Google", "Imagery © Google", "影像 © Google"],
  "mp.sample": ["ranh giới thửa là dữ liệu mẫu", "plot boundaries are sample data", "地块边界为示例数据"]
});
