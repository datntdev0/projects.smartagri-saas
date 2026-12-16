SA.workGlyph = { harvest: "basket" };

function glyphSvg(path, box, rule, size, cls) {
  return `<svg class="ic ${cls || ""}" width="${size}" height="${size}" viewBox="0 0 ${box} ${box}" fill="currentColor" fill-rule="${rule}" aria-hidden="true"><path d="${path}"/></svg>`;
}

function icon(name, size, cls) {
  const s = size || 18;
  const work = SA.glyphs.uix[name];
  return work ? glyphSvg(work, 24, "evenodd", s, cls) : glyphSvg(SA.glyphs.fa[name] || SA.glyphs.fa.info, 640, "nonzero", s, cls);
}

function workGlyph(type) {
  return SA.workGlyph[type] || type;
}

SA.flags = {
  vi: '<path fill="#da251d" d="M0 0h30v20H0z"/><path fill="#ff0" d="M15 4l1.35 4.15h4.36l-3.53 2.56 1.35 4.14L15 12.29l-3.53 2.56 1.35-4.14-3.53-2.56h4.36z"/>',
  en: '<path fill="#012169" d="M0 0h30v20H0z"/><path stroke="#fff" stroke-width="4" d="M0 0l30 20M30 0L0 20"/><path stroke="#c8102e" stroke-width="1.6" d="M0 0l30 20M30 0L0 20"/><path stroke="#fff" stroke-width="6.6" d="M15 0v20M0 10h30"/><path stroke="#c8102e" stroke-width="4" d="M15 0v20M0 10h30"/>',
  zh: '<path fill="#ee1c25" d="M0 0h30v20H0z"/><path fill="#ff0" d="M5 2l.67 2.07h2.18L6.09 5.35l.67 2.08L5 6.15 3.24 7.43l.67-2.08-1.76-1.28h2.18z"/><g fill="#ff0"><circle cx="10" cy="2" r=".9"/><circle cx="12" cy="4" r=".9"/><circle cx="12" cy="7" r=".9"/><circle cx="10" cy="9" r=".9"/></g>'
};

function flagIcon(lang) {
  return '<svg class="flag" width="21" height="14" viewBox="0 0 30 20" aria-hidden="true">' + SA.flags[lang] + "</svg>";
}

function brandMark(size) {
  const s = size || 22;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" aria-hidden="true"><path fill="#00d992" d="M 24 5 H 56 A 14 14 0 0 1 42 19 H 24 A 3 3 0 0 0 24 25 H 33.83 L 24.83 39 H 24 A 17 17 0 0 1 24 5 Z M 40 59 H 8 A 14 14 0 0 1 22 45 H 40 A 3 3 0 0 0 40 39 H 30.17 L 39.17 25 H 40 A 17 17 0 0 1 40 59 Z"/></svg>';
}
