import { readFile, writeFile } from "node:fs/promises";

const mapFile = new URL("icon-map.json", import.meta.url);
const outFile = new URL("glyphs.js", import.meta.url);

function readPath(body) {
  return Array.from(body.matchAll(/ d="([^"]+)"/g), (match) => match[1]).join(" ");
}

function findIcon(data, name) {
  const alias = (data.aliases || {})[name];
  const found = data.icons[name] || (alias && data.icons[alias.parent]);
  if (!found) throw new Error(`Icon "${name}" is missing in "${data.prefix}"`);
  return found;
}

async function loadSet(key, set) {
  const names = [...new Set(Object.values(set.icons))].join(",");
  const response = await fetch(`https://api.iconify.design/${set.prefix}.json?icons=${names}`);
  if (!response.ok) throw new Error(`Cannot load "${set.prefix}": ${response.status}`);
  const data = await response.json();
  const rows = Object.entries(set.icons).map(([name, source]) => `  ${name}: "${readPath(findIcon(data, source).body)}"`);
  return `SA.glyphs.${key} = {\n${rows.join(",\n")}\n};\n`;
}

const sets = JSON.parse(await readFile(mapFile, "utf8"));
const blocks = [];
for (const [key, set] of Object.entries(sets)) blocks.push(await loadSet(key, set));
await writeFile(outFile, `SA.glyphs = {};\n\n${blocks.join("\n")}`);
