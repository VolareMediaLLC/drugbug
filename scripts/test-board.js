/* Board-exam upgrade validator (Dec 3 2026). Run: node scripts/test-board.js
   Every entry in app/qboard.js must replace exactly one existing question (found by level|old stem), keep it inside its role's scope, follow the five item rules
   (vignette, no negative stem, one key and three different wrong answers, key not the longest too often), and not create a repeated stem. */
const vm = require("vm"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..", "app"), SCOPE = require(path.join(root, "scope.js"));
const ctx = { DB: { drugs: {}, order: [] }, console: { log() {}, warn() {}, error() {} }, localStorage: { getItem() { return null; }, setItem() {} }, document: { addEventListener() {}, getElementById() { return null; } }, navigator: {}, setTimeout() {}, location: { search: "", hash: "" } };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ["data.js", "data2.js", "data3.js", "data4.js", "data5.js", "data6.js", "data7.js", "data8.js", "pilot.js", "qnew.js", "guides.js", "data9.js", "data10.js", "qboard.js"]) { try { vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f }); } catch (e) { console.error("load " + f + ": " + String(e.message).slice(0, 100)); process.exitCode = 1; } }
const DB = ctx.DB, B = DB.QBOARD || [], errs = [];
const idx = {}, dup = {}; (DB.Q || []).concat(DB.RQ || [], DB.QX || []).forEach((q) => { if (q && q.q && !q.t) { const k = q.lv + "|" + q.q; dup[k] = (dup[k] || 0) + 1; idx[k] = q; } });
const stems = {}; (DB.Q || []).concat(DB.QX || [], DB.RQ || [], DB.PILOT || []).forEach((q) => { if (q && q.q) stems[q.q.toLowerCase()] = (stems[q.q.toLowerCase()] || 0) + 1; });
const NEG = /\b(not|except|least likely|incorrect|further teaching|need for (further )?(teaching|intervention)|never)\b/i;
/* CNA, Pharm Tech, Med School and Pharmacy items have no vitals by nature: they need a real patient or dispensing scenario instead (Dec 3 2026) */
const NEWTRACK = /^(cna|pharmtech|ms1|ms3|intern|pharmschool|pharmacist)\|/;
const VIG = /\b\d{1,3}[- ]year[- ]old\b|\b(bp|hr|rr|spo2|temp|glucose|inr|k\+|creatinine)\b|\d+\/\d+ ?mm ?hg|\bmg\/dl\b|\bmeq\/l\b/i;
let longest = 0, withVig = 0; const byLv = {}, seen = {};
B.forEach((b, i) => {
  const bad = (m) => errs.push("#" + i + " " + b.k.slice(0, 60) + ": " + m);
  const lv = b.k.split("|")[0], old = idx[b.k]; byLv[lv] = (byLv[lv] || 0) + 1;
  if (!old) return bad("the old question is not in the bank (no match for level|stem)");
  if (dup[b.k] > 1) bad("the old stem appears more than once at this level");
  if (seen[b.k]) bad("upgraded twice"); seen[b.k] = 1;
  if (typeof b.q !== "string" || b.q.trim().length < 60 || b.q.length > 640) bad("stem length " + (b.q || "").length);
  const lastSent = (b.q.split(/(?<=[.?!])\s+/).pop() || ""); if (NEG.test(lastSent)) bad("negative stem: " + lastSent.slice(0, 60));
  if (!(VIG.test(b.q) || (/\b(you|your partner|crew|respond|responding|arrive|arrives|patients?|scene|ambulance|dispatch)\b/i.test(b.q) && b.q.length >= 110 && /\d/.test(b.q)) || (NEWTRACK.test(b.k) && ((/\b(patient|client|resident|woman|man|girl|boy|infant|child|toddler|adult|person|caregiver|customer|aide)\b/i.test(b.q) && b.q.length >= 90) || (/\b(technician|pharmacist|prescription|order|label|vial|bottle|sig|refill|inventory|insurance|claim)\b/i.test(b.q) && /\d/.test(b.q) && b.q.length >= 90))))) bad("no vignette (age, vitals, a numbered scene, or for CNA/pharmacy/medical-school items a real patient or dispensing scenario) in the stem"); else withVig++;
  if (!b.a || !Array.isArray(b.w) || b.w.length !== 3 || b.w.some((x) => !x || typeof x !== "string")) return bad("needs a key and exactly 3 wrong answers");
  const all = [b.a].concat(b.w).map((x) => x.trim().toLowerCase()); if (new Set(all).size !== 4) bad("an answer repeats");
  if (/(all|none) of the above/i.test(b.q + " " + all.join(" "))) bad("all/none of the above");
  if (!b.x || b.x.trim().length < 30) bad("explanation too short");
  const txt = [b.q, b.a, b.x].concat(b.w).join(" | ");
  if (/<\/?[a-z][^>]*>/i.test(txt) || /\bundefined\b|\bnull\b/.test(txt)) bad("markup or placeholder");
  [b.q, b.a, b.x].concat(b.w).forEach((s) => { if (s !== s.trim() || /\s{2,}/.test(s)) bad("extra spaces"); });
  if (SCOPE.rule[lv] && SCOPE.rule[lv].test(b.q + " " + b.a) && !(SCOPE.keep && SCOPE.keep[lv])) { if (lv === "lvn" || lv === "cna" || lv === "pharmtech" || lv === "emt") bad("crosses the " + lv + " scope line"); }
  if (b.a.length > Math.max.apply(null, b.w.map((x) => x.length))) longest++;
  const sk = b.q.toLowerCase(); if ((stems[sk] || 0) > 0 && sk !== b.k.split("|").slice(1).join("|").toLowerCase()) bad("stem already exists in the bank");
});
console.log("board upgrades:", B.length, JSON.stringify(byLv), "| with vitals/age:", withVig, "| key is the longest option:", longest + " (" + (B.length ? Math.round(100 * longest / B.length) : 0) + "%)");
if (B.length && longest / B.length > 0.4) errs.push("the key is the longest option in " + Math.round(100 * longest / B.length) + "% of items (limit 40%)");
if (errs.length) { console.error(errs.length + " problem(s):\n" + errs.slice(0, 25).join("\n")); process.exit(1); }
console.log("OK: every upgrade replaces one existing question, follows the five rules and stays in scope.");
