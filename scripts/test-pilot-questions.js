/* Checks every pilot question before it goes live for everyone (Dec 3 2026). Run: node scripts/test-pilot-questions.js
   Fails (exit 1) on any malformed question; prints the totals the release adds. Duplicate stems are reported, not failed. */
const vm = require("vm"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..", "app");
const ctx = { DB: {} }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(root, "pilot.js"), "utf8"), ctx);
vm.runInContext(fs.readFileSync(path.join(root, "qnew.js"), "utf8"), ctx);   /* the Dec 3 2026 batch adds to DB.PILOT */
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const tac = (app.match(/var TAC_LV = \{([^}]*)\}/) || [, ""])[1].split(",").map((x) => x.split(":")[0].trim()).filter(Boolean);
const P = ctx.DB.PILOT || [], errs = [], ids = new Set(), stems = {}, byLv = {};
const bad = (q, why) => errs.push((q && q.id) + ": " + why);
P.forEach((q) => {
  if (!q || typeof q !== "object") return bad(q, "not an object");
  if (!/^qp[a-z0-9]+$/i.test(String(q.id))) bad(q, "id is not a pilot id");
  if (ids.has(q.id)) bad(q, "duplicate id"); ids.add(q.id);
  if (q.pilot !== 1) bad(q, "pilot flag missing");
  if (typeof q.lv !== "string" || !q.lv) bad(q, "no level");
  if (typeof q.q !== "string" || q.q.trim().length < 12) bad(q, "question text missing or too short");
  if (typeof q.a !== "string" || !q.a.trim()) bad(q, "no correct answer");
  if (!Array.isArray(q.w) || q.w.length !== 3 || q.w.some((x) => typeof x !== "string" || !x.trim())) bad(q, "needs exactly 3 wrong answers");
  else { const all = [q.a].concat(q.w).map((x) => x.trim().toLowerCase()); if (new Set(all).size !== 4) bad(q, "an answer repeats (or the key is also a wrong answer)"); }
  if (typeof q.x !== "string" || q.x.trim().length < 15) bad(q, "no explanation");
  const text = [q.q, q.a, q.x].concat(q.w || []).join(" | ");
  if (/<\/?[a-z][^>]*>/i.test(text) || /\bundefined\b|\bnull\b|\[object /.test(text)) bad(q, "stray markup or placeholder text");
  [q.q, q.a, q.x].concat(q.w || []).forEach((s) => { if (typeof s === "string" && (s !== s.trim() || /\s{2,}/.test(s))) bad(q, "extra spaces"); });
  stems[q.q] = (stems[q.q] || 0) + 1; byLv[q.lv] = (byLv[q.lv] || 0) + 1;
});
const tactical = P.filter((q) => tac.indexOf(q.lv) >= 0).length, live = P.length - tactical, dups = Object.values(stems).filter((n) => n > 1).length;
console.log("pilot questions: " + P.length + " | tactical, kept out: " + tactical + " (" + tac.join(", ") + ") | released to everyone: " + live + " | repeated question stems: " + dups);
console.log("by level: " + Object.keys(byLv).sort().map((k) => k + " " + byLv[k]).join(", "));
if (errs.length) { console.error(errs.length + " problem(s):\n" + errs.slice(0, 20).join("\n")); process.exit(1); }
console.log("OK: every pilot question has a key, 3 distinct wrong answers, an explanation and clean text.");
