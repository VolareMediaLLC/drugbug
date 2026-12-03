/* Keeps saved progress attached after the Fahrenheit conversion (Dec 3 2026). A question's id is a hash of its level and stem, so changing 38.4 °C to 101.1 °F
   would have given it a new id. This compares the bank before and after and writes app/qpin_temp.js: { "<level>|<new stem>": "<old id>" } for every changed stem.
   Run: node scripts/pin-temp-ids.js <folder with the OLD app files>   (e.g. git show origin/main:app/<file> for each data file) */
const vm = require("vm"), fs = require("fs"), path = require("path");
const OLD = process.argv[2], NEW = path.join(__dirname, "..", "app");
const FILES = ["data.js", "data2.js", "data3.js", "data4.js", "data5.js", "data6.js", "data7.js", "data8.js", "pilot.js", "qnew.js", "calls_bls.js", "guides.js", "data9.js", "data10.js"];
function load(dir) {
  const ctx = { DB: { drugs: {}, order: [] }, console: { log() {}, warn() {}, error() {} }, localStorage: { getItem() { return null; }, setItem() {} }, document: { addEventListener() {}, getElementById() { return null; } }, navigator: {}, setTimeout() {}, location: { search: "", hash: "" } };
  ctx.window = ctx; vm.createContext(ctx);
  for (const f of FILES) { const p = path.join(dir, f); if (!fs.existsSync(p)) continue; try { vm.runInContext(fs.readFileSync(p, "utf8"), ctx, { filename: f }); } catch (e) { console.error("load " + f + ": " + String(e.message).slice(0, 80)); } }
  return ctx.DB;
}
function hashStr(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
const A = load(OLD), B = load(NEW), pins = {};
let n = 0;
const oldPins = A.QPIN || {};
function pin(lv, oldQ, newQ, explicitId) {
  if (oldQ === newQ || !oldQ || !newQ) return;
  const oldKey = lv + "|" + oldQ, id = explicitId || oldPins[oldKey] || ("q" + hashStr(oldKey));
  pins[lv + "|" + newQ] = id; n++;
}
["Q", "QX", "RQ"].forEach((k) => { const a = A[k] || [], b = B[k] || []; for (let i = 0; i < Math.min(a.length, b.length); i++) if (!b[i].id) pin(b[i].lv, a[i].q, b[i].q, a[i].id); });
/* call steps: the app builds a question per step with the call's level, and also asks for the id of the bare step (no level) */
const ca = {}; (A.CASES || []).forEach((c) => (ca[c.id] = c));
(B.CASES || []).forEach((c) => { const o = ca[c.id]; if (!o) return; c.steps.forEach((s, i) => { const os = o.steps[i]; if (!os) return; pin(c.lv, os.q, s.q); if (os.q !== s.q) { pins["undefined|" + s.q] = "q" + hashStr("undefined|" + os.q); } }); });
fs.writeFileSync(path.join(NEW, "qpin_temp.js"), "/* Keeps progress attached after wording changes (temperatures now in Fahrenheit, Dec 3 2026): { level|new stem: old id }. See scripts/pin-temp-ids.js. */\nDB.QPIN = Object.assign(DB.QPIN || {}, " + JSON.stringify(pins) + ");\n");
console.log("pinned", Object.keys(pins).length, "changed stems");
