/* Sources check (Dec 3 2026). Run: node scripts/test-sources.js
   Loads the card data and app/sources.js and proves that every Drug, Antidote and Toxin card has a non-empty Sources list.
   Toxins (DB.TOXINS) arrive from another branch; when present they are checked too. Also checks that every line is a short
   plain reference name (no URL, no markup, no "reviewed by" claim). Exits 1 on any failure. */
const vm = require("vm"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..", "app");
const ctx = { DB: { drugs: {}, order: [] }, console: { log() {}, warn() {}, error() {} }, localStorage: { getItem() { return null; }, setItem() {} }, document: { addEventListener() {}, getElementById() { return null; }, createElement() { return {}; } }, navigator: {}, setTimeout() {}, location: { search: "", hash: "" } };
ctx.window = ctx; vm.createContext(ctx);
const dataFiles = fs.readdirSync(root).filter((f) => /^(data\d*|pilot|qnew|guides|calls_bls|deep|chemx|ctry|ov|toxins?\w*)\.js$/.test(f)).sort();
const loadErr = [];
for (const f of dataFiles.concat(["sources.js"])) { try { vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f }); } catch (e) { loadErr.push(f + ": " + e.message); } }
const DB = ctx.DB, errs = [];
if (typeof DB.srcFor !== "function" || typeof DB.srcBlockHTML !== "function") { console.log("FAIL sources.js did not load: " + loadErr.join("; ")); process.exit(1); }
const BAD = /https?:|www\.|<|>|reviewed by|medically reviewed|clinician[- ]verified|endorsed|doi:/i;
const cls = (d) => String((((d && d.s) || [])[0] || [])[3] || "");
const ids = Object.keys(DB.drugs);
let empty = 0, withOverride = 0, defaultOnly = 0, lines = 0;
const isAnti = (id) => { const d = DB.drugs[id]; return (d.tags || []).includes("AD") || /antidote|reversal|antiven|antivenin|antitoxin/i.test(cls(d) + " " + d.name); };
const kinds = { drug: 0, antidote: 0 };
const byLine = {};
ids.forEach((id) => {
  kinds[isAnti(id) ? "antidote" : "drug"]++;
  const s = DB.srcFor(id);
  if (!Array.isArray(s) || !s.length || s.some((x) => !x || !String(x).trim())) { empty++; errs.push(id + ": empty sources"); return; }
  s.forEach((x) => { byLine[x] = (byLine[x] || 0) + 1; if (BAD.test(x) || x.length > 140) errs.push(id + ": bad line: " + x); });
  lines += s.length;
  if ((DB.SRC_BY_ID[id] || []).length) withOverride++; else defaultOnly++;
  const h = DB.srcBlockHTML(s); if (!/class="srcblock"/.test(h) || !/<h4 class="srcb-h">Sources<\/h4>/.test(h)) errs.push(id + ": block HTML");
});
Object.keys(DB.SRC_BY_ID).forEach((id) => { if (!DB.drugs[id] && !(DB.TOXINS && (Array.isArray(DB.TOXINS) ? DB.TOXINS.some((t) => t && t.id === id) : DB.TOXINS[id]))) errs.push("SRC_BY_ID names a card that does not exist: " + id); });
let tox = 0, toxEmpty = 0, toxOwn = 0;
if (DB.TOXINS) {
  const list = Array.isArray(DB.TOXINS) ? DB.TOXINS : Object.keys(DB.TOXINS).map((k) => Object.assign({ id: k }, DB.TOXINS[k]));
  list.forEach((t) => {
    tox++; if (Array.isArray(t.sources) && t.sources.length) toxOwn++;
    const s = DB.srcForToxin(t);
    if (!Array.isArray(s) || !s.length || s.some((x) => !x || !String(x).trim())) { toxEmpty++; errs.push("toxin " + t.id + ": empty sources"); }
    else s.forEach((x) => { if (BAD.test(x)) errs.push("toxin " + t.id + ": bad line: " + x); });
  });
}
if (DB.srcBlockHTML([]).indexOf("<li>") < 0) errs.push("srcBlockHTML([]) rendered an empty list");
console.log("Data files: " + dataFiles.join(", ") + (loadErr.length ? "  (load errors: " + loadErr.join("; ") + ")" : ""));
console.log("Drug cards: " + ids.length + " (" + kinds.drug + " drugs, " + kinds.antidote + " antidotes / reversal agents / antivenoms / antitoxins)");
console.log("  with per-card overrides (DB.SRC_BY_ID): " + withOverride);
console.log("  with class defaults only:              " + defaultOnly);
console.log("  empty:                                 " + empty);
console.log("  source lines shown: " + lines + " (average " + (lines / ids.length).toFixed(2) + " per card), distinct lines: " + Object.keys(byLine).length);
console.log("Toxin cards: " + (DB.TOXINS ? tox + " (own sources " + toxOwn + "), empty: " + toxEmpty : "DB.TOXINS not present (skipped)"));
if (process.argv.includes("--lines")) Object.entries(byLine).sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log(String(v).padStart(6) + "  " + k));
if (errs.length) { console.log("FAIL " + errs.length + " problem(s):\n  " + errs.slice(0, 40).join("\n  ")); process.exit(1); }
console.log("PASS 0 empty Sources across " + (ids.length + tox) + " cards");
