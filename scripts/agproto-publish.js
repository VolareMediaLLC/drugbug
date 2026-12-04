#!/usr/bin/env node
/* Publish an agency protocol set: decrypt it with the agency code, clear draft, record the written permission, re-encrypt with a fresh nonce.
   Mirrors agpKey / agpDecrypt in app/app.js (SHA-256 stretched n times, SHA-256 counter keystream, 16-byte tag). The code is read ONLY from the
   environment variable AGENCY_CODE. It is never accepted as an argument, never printed and never written anywhere.

   usage:
     AGENCY_CODE=... node scripts/agproto-publish.js --id chi-sjh-ems --by "Name, Title" --date 2026-12-01 --md "Dr. Name" [--file app/data4.js] [--write]
   Over the air (no App Store build): add  --ota N  to write app/content/agproto-N.json (the whole DB.AGPROTO object) and point
   app/content/manifest.json "agproto" at it (v, file, sha256, bytes). N must be higher than the last one. The file is still encrypted.
   Without --write it only checks that the code opens the set and shows what would change. With --write it replaces the set in the file.
   Then rebuild/commit data4.js as usual. Do not run this against the real set until the owner has supplied the real values (docs/ST_JOSEPH_TODO.md). */
"use strict";
const fs = require("fs"), crypto = require("crypto");
const sha = (b) => crypto.createHash("sha256").update(b).digest();
const norm = (c) => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
function arg(n) { const i = process.argv.indexOf("--" + n); return i > 0 ? process.argv[i + 1] : ""; }
function deriveKey(A, code) { const salt = Buffer.from(A.salt || "", "base64"); let k = sha(Buffer.concat([salt, Buffer.from(norm(code), "utf8")])); for (let i = 1; i < (A.n || 1); i++) k = sha(Buffer.concat([k, salt])); return k; }
function stream(k, len) { const out = Buffer.alloc(len); for (let o = 0, bl = 0; o < len; o += 32, bl++) { const c = Buffer.alloc(4); c.writeUInt32BE(bl); const ks = sha(Buffer.concat([k, c])); for (let j = 0; j < 32 && o + j < len; j++) out[o + j] = ks[j]; } return out; }
function decrypt(e, k0) {
  const k = sha(Buffer.concat([k0, Buffer.from(e.nonce, "base64")])), ct = Buffer.from(e.ct, "base64"), tag = sha(Buffer.concat([k, Buffer.from("tag"), ct])), want = Buffer.from(e.tag, "base64");
  for (let i = 0; i < 16; i++) if (tag[i] !== want[i]) return null;
  const ks = stream(k, ct.length), pt = Buffer.alloc(ct.length); for (let i = 0; i < ct.length; i++) pt[i] = ct[i] ^ ks[i];
  try { return JSON.parse(pt.toString("utf8")); } catch (x) { return null; }
}
function encrypt(obj, k0, nonce) {
  const k = sha(Buffer.concat([k0, nonce])), pt = Buffer.from(JSON.stringify(obj), "utf8"), ks = stream(k, pt.length), ct = Buffer.alloc(pt.length);
  for (let i = 0; i < pt.length; i++) ct[i] = pt[i] ^ ks[i];
  const tag = sha(Buffer.concat([k, Buffer.from("tag"), ct])).subarray(0, 16);
  return { nonce: nonce.toString("base64"), ct: ct.toString("base64"), tag: tag.toString("base64") };
}
function publish(A, id, code, perm) {   /* returns the new entry; throws if the code does not open the set */
  const i = (A.sets || []).findIndex((e) => e.id === id); if (i < 0) throw new Error("no set with id " + id);
  const k0 = deriveKey(A, code), d = decrypt(A.sets[i], k0); if (!d) throw new Error("that code does not open set " + id);
  d.draft = false; d.perm = { written: true, by: perm.by, date: perm.date, md: perm.md };
  const e = Object.assign({}, A.sets[i], encrypt(d, k0, crypto.randomBytes(16))); delete e.draft;
  return { index: i, entry: e, org: d.org, sections: (d.sections || []).length };
}
module.exports = { deriveKey, decrypt, encrypt, publish };
if (require.main === module) {
  const code = process.env.AGENCY_CODE, id = arg("id") || "chi-sjh-ems", file = arg("file") || "app/data4.js", by = arg("by"), date = arg("date"), md = arg("md");
  if (!code) { console.error("Set AGENCY_CODE in the environment (not as an argument)."); process.exit(2); }
  if (!by || !date || !md || !/^\d{4}-\d{2}-\d{2}$/.test(date)) { console.error("Need --by, --md and --date YYYY-MM-DD. These come from the owner; do not guess them."); process.exit(2); }
  const src = fs.readFileSync(file, "utf8"), m = src.match(/^DB\.AGPROTO = (\{.*\});$/m); if (!m) { console.error("DB.AGPROTO line not found in " + file); process.exit(2); }
  const A = JSON.parse(m[1]); let r; try { r = publish(A, id, code, { by, date, md }); } catch (e) { console.error(e.message); process.exit(1); }
  console.log("Opened set " + id + " (" + r.org + ", " + r.sections + " sections). Would set draft=false, perm.by/date/md as given.");
  if (arg("ota") && process.argv.includes("--write")) {
    const n = Math.floor(Number(arg("ota"))); if (!(n > 0)) { console.error("--ota needs a whole number above 0"); process.exit(2); }
    const dir = require("path").join(require("path").dirname(file), "content"), mf = require("path").join(dir, "manifest.json"), M = JSON.parse(fs.readFileSync(mf, "utf8"));
    if (M.agproto && n <= M.agproto.v) { console.error("--ota " + n + " is not higher than the published version " + M.agproto.v); process.exit(2); }
    A.sets[r.index] = r.entry; const name = "agproto-" + n + ".json", body = JSON.stringify(A);
    fs.writeFileSync(require("path").join(dir, name), body);
    M.agproto = { v: n, file: name, sha256: crypto.createHash("sha256").update(body).digest("hex"), bytes: Buffer.byteLength(body) };
    fs.writeFileSync(mf, JSON.stringify(M, null, 1) + "\n"); console.log("Wrote content/" + name + " and pointed manifest.json at it. The code was never written."); process.exit(0);
  }
  if (process.argv.includes("--write")) { A.sets[r.index] = r.entry; fs.writeFileSync(file, src.replace(m[0], () => "DB.AGPROTO = " + JSON.stringify(A) + ";")); console.log("Wrote " + file + " with a fresh nonce."); } else console.log("Dry run: nothing written. Add --write to save.");
}
