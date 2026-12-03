/* Scope-of-practice and topic-tree checks (Dec 3 2026). Run: node scripts/test-scope.js
   Loads the same data files the app does, applies the same rules, and fails if a licence level still holds out-of-scope questions
   or if the new question sets are not clean for their level. Also prints the topic tree counts per level. */
const vm = require("vm"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..", "app"), SCOPE = require(path.join(root, "scope.js")), QT = require(path.join(root, "qtree.js"));
const ctx = { DB: { drugs: {}, order: [] }, console: { log() {}, warn() {}, error() {} }, localStorage: { getItem() { return null; }, setItem() {} }, document: { addEventListener() {}, getElementById() { return null; } }, navigator: {}, setTimeout() {}, location: { search: "", hash: "" } };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ["data.js", "data2.js", "data3.js", "data4.js", "data5.js", "data6.js", "data7.js", "data8.js", "pilot.js", "qnew.js", "calls_bls.js", "guides.js", "data9.js", "data10.js"]) { try { vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f }); } catch (e) { console.error("load " + f + ": " + String(e.message).slice(0, 100)); process.exitCode = 1; } }
const errs = [], DB = ctx.DB;
if (!(DB.Q || []).length || !(DB.CASES || []).length) { console.error("the data files did not load: nothing to check"); process.exit(1); }
const bank = [].concat(DB.Q || [], DB.QX || [], DB.RQ || [], DB.PILOT || []).filter((q) => q && q.q);
/* 1. what the move would do, and that nothing new written crosses a line */
const moved = {}; bank.forEach((q) => { const to = SCOPE.ownerOf(q); if (to !== q.lv) { const k = q.lv + ">" + to; moved[k] = (moved[k] || 0) + 1; } });
console.log("questions the app moves up at load:", JSON.stringify(moved));
const fresh = (DB.PILOT || []).filter((q) => /^qpn/.test(q.id));
fresh.forEach((q) => { if (SCOPE.ownerOf(q) !== q.lv) errs.push(q.id + ": new " + q.lv + " question crosses its scope line: " + q.q.slice(0, 70)); });
const calls = (DB.CASES || []).filter((c) => /^bls-n\d+$/.test(c.id));
calls.forEach((c) => { if (c.lv !== "emt" || SCOPE.callOwner(c) !== "emt") errs.push(c.id + ": a new BLS call is not clean EMT scope"); c.steps.forEach((s, i) => { if (!Array.isArray(s.w) || s.w.length !== 3 || !s.x || !s.story) errs.push(c.id + " step " + (i + 1) + ": malformed"); if (SCOPE.rule.emt.test(s.q + " " + s.a)) errs.push(c.id + " step " + (i + 1) + ": ALS content in an EMT call"); }); });
console.log("new BLS calls:", calls.length, "| new questions:", fresh.length, "(emt " + fresh.filter((q) => q.lv === "emt").length + ", cna " + fresh.filter((q) => q.lv === "cna").length + ", lvn " + fresh.filter((q) => q.lv === "lvn").length + ", pharmtech " + fresh.filter((q) => q.lv === "pharmtech").length + ")");
/* 2. the tree: every node has questions for someone, and the tiers are all stocked */
const TIER = { gen: 1, cna: 2, emt: 2, aemt: 2, pharmtech: 2, lvn: 3, paramedic: 3, rn: 3, ms1: 4, ms3: 4, pharmschool: 4, pharmacist: 4, flight: 4 };
const seen = {}, byTier = {}; bank.forEach((q) => { const k = String(q.q).toLowerCase(); if (seen[k]) return; seen[k] = 1; const t = TIER[q.lv] || 3; QT.classify(q, "").forEach((id) => { byTier[id] = byTier[id] || {}; byTier[id][t] = (byTier[id][t] || 0) + 1; }); });
const rows = QT.order.filter((id) => QT.depth(id) <= 3).map((id) => QT.nodes[id].name + ": " + [1, 2, 3, 4].map((t) => (byTier[id] || {})[t] || 0).join("/"));
console.log("tree counts by tier (Everyday/EMT-CNA-Tech/Paramedic-RN-LVN/Med-Pharm), levels 1-3:\n  " + rows.join("\n  "));
QT.order.forEach((id) => { if (!Object.keys(byTier[id] || {}).length) errs.push("tree node with no questions at all: " + id); });
if (errs.length) { console.error(errs.length + " problem(s):\n" + errs.slice(0, 20).join("\n")); process.exit(1); }
console.log("OK: scope rules hold for every new question and call, and every topic in the tree has questions.");
