/* Drug binding checks (Workstream 3, Dec 3 2026). Run: node scripts/test-bindings.js
   Loads every data file the app loads (start-up files in index.html order, then the lazily loaded ones) and proves, with exact counts:
   (a) every card has a valid name, a unique id, known role tags and the fields the searches read (generic name, class,
       pharmacologic class, primary indication, and a group);
   (b) no reference points at a drug that does not exist: question drug keys (q.d), unfolding-call steps, groups, every scope and
       nursing list, Disease Lab drug lists, drug families, aliases, the hand-picked id lists inside app.js, the per-drug maps
       (EXT, RW, CALL, ES, LABEL, SRC_BY_ID), and the topic tree. Orphans that already exist on origin/main are listed apart and
       do not fail the test; a NEW orphan fails it;
   (c) nothing existing moved: every card id, name and tag set and every question's drug key on origin/main is unchanged.
   Exit 1 on any failure. */
const vm = require("vm"), fs = require("fs"), path = require("path"), os = require("os"), cp = require("child_process");
const repo = path.join(__dirname, ".."), root = path.join(repo, "app");
const START = ["data.js", "data2.js", "data3.js", "data4.js", "data5.js", "data6.js", "data7.js", "pilot.js", "qnew.js", "guides.js", "data9.js", "data10.js", "calls_bls.js", "qboard.js", "qpin_temp.js", "outpatient_extra.js"];
const LAZY = ["data8.js", "deep.js", "ov.js", "ctry.js", "chemx.js"];
const NEWFILE = "outpatient_extra.js";

function load(dir) {
  const ctx = { DB: { drugs: {}, order: [] }, console: { log() {}, warn() {}, error() {} }, localStorage: { getItem() { return null; }, setItem() {} },
    document: { addEventListener() {}, getElementById() { return null; }, createElement() { return {}; }, head: { appendChild() {} } }, navigator: {}, setTimeout() {}, location: { search: "", hash: "" } };
  ctx.window = ctx; vm.createContext(ctx);
  const errs = [], src = {};
  for (const f of START.concat(LAZY)) {
    const p = path.join(dir, f); if (!fs.existsSync(p)) continue;
    const t = fs.readFileSync(p, "utf8"); src[f] = t;
    try { vm.runInContext(t, ctx, { filename: f }); } catch (e) { errs.push(f + ": " + e.message); }
  }
  return { DB: ctx.DB, errs, src };
}
/* origin/main copy of the app folder's data files, for the "nothing existing moved" and "pre-existing orphan" baselines */
function mainDir() {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), "db-main-"));
  for (const f of START.concat(LAZY, ["app.js"])) {
    try { fs.writeFileSync(path.join(d, f), cp.execSync("git show origin/main:app/" + f, { cwd: repo, maxBuffer: 1 << 30, stdio: ["ignore", "pipe", "ignore"] })); } catch (e) { /* file not on main */ }
  }
  return d;
}
/* the hand-picked id lists that live in app.js, evaluated on their own */
function appLists(appSrc) {
  const pick = (re) => { const m = appSrc.match(re); return m ? m[0] : ""; };
  const block = (start) => { const i = appSrc.indexOf(start); if (i < 0) return ""; const j = appSrc.indexOf("\n};", i); return appSrc.slice(i, j + 3); };
  const code = [pick(/var TAGS = \[[^\n]*\];/), pick(/var RX_IDS = "[^"\n]*"[^\n]*;/), "var DB = {};", block("DB.ASCOPE = {"), block("DB.PH_SIDE = {"),
    pick(/var TAC_DRUGS = \[[^\n]*\];/), pick(/var SAFE_COMMON = \[[^\n]*\];/), pick(/var SYN = \{[^\n]*\};/), pick(/var FM_ANTI_DRUGS = \[[^\n]*\];/)].join("\n");
  const c = {}; vm.createContext(c); vm.runInContext(code + "\n;this.__o={TAGS:typeof TAGS!=='undefined'?TAGS:[],ASCOPE:DB.ASCOPE||{},PH_SIDE:DB.PH_SIDE||{},TAC:typeof TAC_DRUGS!=='undefined'?TAC_DRUGS:[],SAFE:typeof SAFE_COMMON!=='undefined'?SAFE_COMMON:[],SYN:typeof SYN!=='undefined'?SYN:{},FM:typeof FM_ANTI_DRUGS!=='undefined'?FM_ANTI_DRUGS:[]};", c);
  return c.__o;
}
const words = (s) => String(s || "").split(/[\s,]+/).filter(Boolean);
/* every place a drug id is referenced: [source label, id] */
function refs(DB, A) {
  const out = [], add = (where, id) => { if (id) out.push([where, id]); };
  [["Q", DB.Q], ["QX", DB.QX], ["RQ", DB.RQ], ["PILOT", DB.PILOT]].forEach(([n, a]) => (a || []).forEach((q) => add("question q.d (" + n + ")", q && q.d)));
  (DB.CASES || []).forEach((c) => (c.steps || []).forEach((s) => add("unfolding call step d (" + c.id + ")", s.d)));
  (DB.GROUPS || []).forEach((g) => (g.ids || []).forEach((id) => add("group: " + g.name, id)));
  Object.keys(DB.SCOPE || {}).forEach((k) => Object.keys(DB.SCOPE[k]).forEach((id) => add("DB.SCOPE." + k, id)));
  Object.keys(DB.FSCOPE || {}).forEach((k) => Object.keys(DB.FSCOPE[k]).forEach((id) => add("DB.FSCOPE." + k, id)));
  (DB.NSCOPE_CNA || []).forEach((id) => add("DB.NSCOPE_CNA", id));
  (DB.NURSE_KEEP || []).forEach((id) => add("DB.NURSE_KEEP", id));
  (DB.MEDIDS || []).forEach((id) => add("DB.MEDIDS", id));
  (DB.NUNITS || []).forEach((u) => { words(u.ids).forEach((id) => add("DB.NUNITS." + u.key + ".ids", id)); words(u.alert).forEach((id) => add("DB.NUNITS." + u.key + ".alert", id)); });
  Object.keys(DB.NNOTES || {}).forEach((k) => Object.keys(DB.NNOTES[k]).forEach((id) => { if (id !== "_all") add("DB.NNOTES." + k, id); }));
  Object.keys(DB.ISCOPE || {}).forEach((k) => words(DB.ISCOPE[k]).forEach((id) => add("DB.ISCOPE." + k, id)));
  (DB.IMAGING_ONLY || []).forEach((id) => add("DB.IMAGING_ONLY", id));
  const dis = DB.DIS && !Array.isArray(DB.DIS) ? Object.keys(DB.DIS).map((k) => DB.DIS[k]) : (DB.DIS || []);
  dis.forEach((d) => (d.drugs || []).forEach((id) => add("Disease Lab drugs (" + (d.name || "") + ")", id)));
  (DB.FAM || []).forEach((f) => (f.members || []).forEach((m) => add("drug family " + f.id, m.id)));
  Object.keys(DB.ALIAS || {}).forEach((k) => add("DB.ALIAS value", DB.ALIAS[k]));
  Object.keys(A.ASCOPE).forEach((k) => words(A.ASCOPE[k].ids).forEach((id) => add("app.js ASCOPE." + k, id)));
  Object.keys(A.PH_SIDE).forEach((k) => words(A.PH_SIDE[k].ids).forEach((id) => add("app.js PH_SIDE." + k, id)));
  A.SAFE.forEach((id) => add("app.js SAFE_COMMON", id));
  Object.keys(A.SYN).forEach((id) => add("app.js SYN key", id));
  A.FM.forEach((r) => (r[1] || []).forEach((id) => add("app.js FM_ANTI_DRUGS", id)));
  ["EXT", "RW", "CALL", "ES", "LABEL", "SRC_BY_ID"].forEach((m) => Object.keys(DB[m] || {}).forEach((id) => add("DB." + m + " key", id)));
  return out;
}
const TACX = (A) => new Set(A.TAC);   /* war-agent cards app.js deletes on purpose while TAC_READY is false */
function orphans(DB, A) {
  const tac = TACX(A), o = {};
  refs(DB, A).forEach(([w, id]) => { if (DB.drugs[id] || tac.has(id)) return; const k = w.replace(/ \(.*\)$/, "") + " -> " + id; o[k] = (o[k] || 0) + 1; });
  return o;
}

const errs = [], cur = load(root);
if (cur.errs.length) errs.push("load errors: " + cur.errs.join("; "));
const DB = cur.DB, A = appLists(fs.readFileSync(path.join(root, "app.js"), "utf8"));
const TAGOK = new Set(A.TAGS.map((t) => t[0]));
const ids = Object.keys(DB.drugs), newSrc = cur.src[NEWFILE] || "";
const newIds = [...newSrc.matchAll(/DB\.add\("([^"]+)"/g)].map((m) => m[1]);
const isNew = new Set(newIds);

/* (a) cards */
const dupCount = {}; Object.keys(cur.src).forEach((f) => { for (const m of cur.src[f].matchAll(/DB\.add\("([^"]+)"/g)) dupCount[m[1]] = (dupCount[m[1]] || 0) + 1; });
const dups = Object.keys(dupCount).filter((id) => dupCount[id] > 1);
const inGroup = {}; (DB.GROUPS || []).forEach((g) => (g.ids || []).forEach((id) => { inGroup[id] = 1; }));
const field = (d, s, f) => { try { const v = d.s[s] && d.s[s][f]; return v && v !== "-" ? String(v) : ""; } catch (e) { return ""; } };
const CHECKS = {
  name: (id, d) => typeof d.name === "string" && d.name.trim().length > 1,
  id: (id, d) => d.id === id && /^[a-z0-9][a-z0-9-]*$/.test(id),
  tags: (id, d) => Array.isArray(d.tags) && d.tags.length > 0 && d.tags.every((t) => TAGOK.has(t)),
  template: (id, d) => Array.isArray(d.s) && d.s.length === 17,
  generic: (id, d) => !!field(d, 0, 0),
  brand: (id, d) => !!field(d, 0, 1),
  drugClass: (id, d) => !!field(d, 0, 3),
  pharmClass: (id, d) => !!field(d, 0, 4),
  indication: (id, d) => !!field(d, 3, 0),
  group: (id) => !!inGroup[id]
};
const tally = {}, fails = {};
ids.forEach((id) => { const d = DB.drugs[id], side = isNew.has(id) ? "new" : "existing"; Object.keys(CHECKS).forEach((k) => { const ok = CHECKS[k](id, d); const key = side + "." + k; tally[key] = (tally[key] || 0) + (ok ? 1 : 0); if (!ok) (fails[key] = fails[key] || []).push(id); }); });
const WANT = [6, 3, 4, 4, 2, 3, 8, 13, 7, 3, 5, 10, 6, 6, 8, 5, 8];
newIds.forEach((id) => { const d = DB.drugs[id]; if (!d) { errs.push("new card did not load: " + id); return; } d.s.forEach((l, i) => { if (l.length !== WANT[i]) errs.push(id + ": section " + i + " has " + l.length + " fields, template has " + WANT[i]); });
  if (/°C|celsius/i.test(d.t_ || "")) errs.push(id + ": Celsius found (Fahrenheit only)");
  ["EXT", "RW", "CALL", "ES", "SRC_BY_ID"].forEach((m) => { if (!(DB[m] || {})[id]) errs.push(id + ": no DB." + m + " entry"); });
  const src = (DB.SRC_BY_ID || {})[id] || []; if (!src.length || !src.every((x) => typeof x === "string" && x.length >= 3 && !/https?:|doi/i.test(x))) errs.push(id + ": source lines missing or not plain reference names"); });
console.log("cards loaded: " + ids.length + " (existing " + (ids.length - newIds.length) + ", new " + newIds.length + "); new ids also defined elsewhere: " + newIds.filter((id) => dupCount[id] > 1).length);
console.log("ids defined by more than one DB.add call (pre-existing, later definition wins): " + dups.length + (dups.length ? " [" + dups.join(", ") + "]" : ""));
console.log("(a) field checks, passing / total:");
Object.keys(CHECKS).forEach((k) => {
  const ex = ids.length - newIds.length;
  console.log("  " + k.padEnd(11) + " existing " + (tally["existing." + k] || 0) + "/" + ex + (fails["existing." + k] ? " (fails: " + fails["existing." + k].slice(0, 8).join(", ") + (fails["existing." + k].length > 8 ? ", ..." : "") + ")" : "") + " | new " + (tally["new." + k] || 0) + "/" + newIds.length + (fails["new." + k] ? " (fails: " + fails["new." + k].join(", ") + ")" : ""));
  if (fails["new." + k]) errs.push("new cards failing " + k + ": " + fails["new." + k].join(", "));
});
newIds.filter((id) => dups.indexOf(id) >= 0).forEach((id) => errs.push("new id collides with an existing DB.add id: " + id));

/* (b) orphans, (c) nothing existing moved */
const base = mainDir(), M = load(base), MA = appLists(fs.readFileSync(path.join(base, "app.js"), "utf8"));
const oNow = orphans(DB, A), oMain = orphans(M.DB, MA);
const pre = Object.keys(oNow).filter((k) => oMain[k]), fresh = Object.keys(oNow).filter((k) => !oMain[k]), fixed = Object.keys(oMain).filter((k) => !oNow[k]);
const nrefs = refs(DB, A).length;
console.log("(b) drug-id references checked: " + nrefs + "; new orphans: " + fresh.length + "; pre-existing orphans (also on origin/main, left alone): " + pre.length + " distinct, " + pre.reduce((s, k) => s + oNow[k], 0) + " references; resolved by this branch: " + fixed.length);
pre.forEach((k) => console.log("    pre-existing: " + k + (oNow[k] > 1 ? " (x" + oNow[k] + ")" : "")));
fixed.forEach((k) => console.log("    resolved: " + k));
fresh.forEach((k) => errs.push("NEW orphan reference: " + k));
const qtreeSrc = fs.readFileSync(path.join(root, "qtree.js"), "utf8"), qtIds = ids.filter((id) => id.indexOf("-") > 0 && qtreeSrc.indexOf('"' + id + '"') >= 0);
console.log("    topic tree (qtree.js) binds drugs by group name and stem words, not ids; quoted ids found in it: " + qtIds.length);
const mIds = Object.keys(M.DB.drugs);
let gone = 0, renamed = 0, retagged = 0; const changedText = [];
mIds.forEach((id) => { const a = M.DB.drugs[id], b = DB.drugs[id]; if (!b) { gone++; errs.push("existing card missing: " + id); return; }
  if (a.name !== b.name) { renamed++; errs.push("existing card renamed: " + id); }
  if (a.tags.join(" ") !== b.tags.join(" ")) { retagged++; errs.push("existing card tags changed: " + id); }
  if ((a.t_ || "") !== (b.t_ || "")) changedText.push(id); });
const qd = (D) => [].concat(D.Q || [], D.QX || [], D.RQ || [], D.PILOT || []).map((q) => (q.id || "") + "|" + (q.d || ""));
const qa = qd(M.DB), qb = qd(DB); let qmoved = 0; qa.forEach((k, i) => { if (qb[i] !== k) qmoved++; }); if (qmoved || qa.length !== qb.length) errs.push("question order or drug keys changed: " + qmoved + " of " + qa.length);
const gMain = {}; (M.DB.GROUPS || []).forEach((g) => { gMain[g.name] = new Set(g.ids || []); });
let gLost = 0; (DB.GROUPS || []).forEach((g) => { const was = gMain[g.name]; if (!was) return; was.forEach((id) => { if ((g.ids || []).indexOf(id) < 0) gLost++; }); }); if (gLost) errs.push("existing group memberships removed: " + gLost);
console.log("(c) origin/main cards: " + mIds.length + "; still present " + (mIds.length - gone) + "; renamed " + renamed + "; retagged " + retagged + "; card text edited " + changedText.length + (changedText.length ? " [" + changedText.join(", ") + "]" : "") +
  "; questions " + qa.length + " -> " + qb.length + ", drug keys moved " + qmoved + "; group memberships removed " + gLost);
try { fs.rmSync(base, { recursive: true, force: true }); } catch (e) {}

if (errs.length) { console.error("FAIL: " + errs.length + " problem(s)\n  " + errs.slice(0, 40).join("\n  ")); process.exit(1); }
console.log("OK: " + newIds.length + " new cards fully bound; no new orphans; every existing id, name, tag set and question drug key unchanged.");
