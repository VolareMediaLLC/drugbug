#!/usr/bin/env node
/* Public drug study pages (owner, Dec 2 2026): one indexable page per FREE medication at learn/<id>.html, plus learn/index.html and
   the sitemap entries. Each page has the plain-language summary that is already free in the app and three practice questions,
   then points into the full app. Only the free medications are published, so nothing that is paid in the app is given away here.

   Usage: node scripts/build-drug-pages.js      (Playwright + Chromium needed; it opens the real app to read the same data the app shows)
   Re-run it whenever drug text or questions change; it rewrites learn/ and the learn block of sitemap.xml. */
"use strict";
const fs = require("fs"), path = require("path");
const { serve } = require("./make-appstore-shots.js");
let pw; try { pw = require("playwright"); } catch (e) { pw = require("/opt/node-tools/node_modules/playwright"); }
const ROOT = path.resolve(__dirname, ".."), OUT = path.join(ROOT, "learn"), SITE = "https://drugbugapp.com";
const STORE = "https://apps.apple.com/us/app/drugbug/id6820225080?pt=129571413";
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const clip = (s, n) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…"; };

function freeIds() { const m = fs.readFileSync(path.join(ROOT, "app", "app.js"), "utf8").match(/var FREE_DRUGS = "([^"]+)"/); if (!m) throw new Error("FREE_DRUGS not found in app/app.js"); return m[1].split(",").map((x) => x.trim()).filter(Boolean); }

/* three questions per drug: complete (an answer and at least three wrong choices), short, and preferring ones that are not a dose to memorise */
function pickQs(all) {
  const good = all.filter((q) => q && q.q && q.a && Array.isArray(q.w) && q.w.length >= 3 && !q.hidden && q.q.length <= 220 && String(q.a).length <= 160 && !q.t && !q.case && !q.img);
  const dose = (q) => /\b\d+(\.\d+)?\s?(mg|mcg|g|mL|units?|mEq)\b/i.test(q.a) ? 1 : 0;
  const seen = new Set(), out = [];
  good.sort((a, b) => dose(a) - dose(b)).forEach((q) => { const k = q.q.toLowerCase().slice(0, 60); if (out.length < 3 && !seen.has(k)) { seen.add(k); out.push(q); } });
  return out;
}
/* a steady shuffle so the right answer is not always first and the page does not change on every build */
function order(q) { const o = [q.a].concat(q.w.slice(0, 3)); let h = 0; for (const c of q.q) h = (h * 31 + c.charCodeAt(0)) >>> 0; for (let i = o.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [o[i], o[j]] = [o[j], o[i]]; } return o; }

const CSS = `:root{color-scheme:light;--bg:#f6f4fc;--card:#ffffff;--card2:#efe8fd;--ink:#1c1730;--head:#2e1065;--muted:#5f5878;--line:#e2dcef;--line2:#cbc2e0;--accent:#6d28d9;--accent-ink:#fff;--good:#17704e;--bad:#a8303a}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){color-scheme:dark;--bg:#13111c;--card:#1d1a2a;--card2:#2a2246;--ink:#f2effb;--head:#e4dcff;--muted:#aaa3c4;--line:#322c47;--line2:#463e63;--accent:#a78bfa;--accent-ink:#13111c;--good:#52c093;--bad:#ee7a82}}
:root[data-theme="dark"]{color-scheme:dark;--bg:#13111c;--card:#1d1a2a;--card2:#2a2246;--ink:#f2effb;--head:#e4dcff;--muted:#aaa3c4;--line:#322c47;--line2:#463e63;--accent:#a78bfa;--accent-ink:#13111c;--good:#52c093;--bad:#ee7a82}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}
.wrap{max-width:760px;margin:0 auto;padding:18px 16px 60px}a{color:var(--accent)}
.top{display:flex;align-items:center;gap:10px;margin:0 0 22px;padding-bottom:14px;border-bottom:1px solid var(--line)}.top img{width:28px;height:28px;border-radius:7px}.top b{font-size:17px}.top .sp{flex:1}
.crumb{font-size:14px;color:var(--muted);margin:0 0 6px}h1,h2{color:var(--head)}h1{font-size:30px;line-height:1.2;margin:0 0 8px;letter-spacing:-.02em}h2{font-size:21px;margin:28px 0 10px}
.lead{color:var(--muted);margin:0 0 16px}.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px 18px;margin:12px 0}
dl{margin:0;display:grid;grid-template-columns:130px 1fr;gap:8px 14px}dt{color:var(--muted);font-size:14px;font-weight:600}dd{margin:0}
@media (max-width:520px){dl{grid-template-columns:1fr}dt{margin-top:6px}h1{font-size:25px}}
.q{font-weight:650;margin:0 0 10px}.opts{display:grid;gap:8px}.opts button{font:inherit;text-align:left;padding:11px 13px;border-radius:10px;border:1px solid var(--line2);background:var(--bg);color:var(--ink);cursor:pointer}
.opts button:hover{border-color:var(--accent)}.opts button.ok{border-color:var(--good);background:color-mix(in srgb,var(--good) 14%,var(--card))}.opts button.no{border-color:var(--bad);background:color-mix(in srgb,var(--bad) 12%,var(--card))}
.opts button:disabled{cursor:default;opacity:1}.why{margin:10px 0 0;font-size:15.5px;color:var(--muted)}.why b{color:var(--ink)}
.cta{background:var(--card2);border:1px solid var(--line);border-left:5px solid var(--accent);border-radius:12px;padding:20px;margin:26px 0}.cta h2{margin:0 0 6px}.cta p{margin:0 0 14px;color:var(--muted)}
.btn{display:inline-block;font-weight:600;font-size:15px;text-decoration:none;padding:10px 16px;border-radius:10px;border:1px solid var(--accent);background:var(--accent);color:var(--accent-ink);margin:4px 8px 4px 0}.btn.ghost{background:var(--card);color:var(--ink);border-color:var(--line2)}.top .btn{margin:0}
.fine{font-size:13px;color:var(--muted);line-height:1.5;margin-top:26px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}.grid a{display:block;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:12px 14px;text-decoration:none;color:var(--ink)}.grid a small{display:block;color:var(--muted)}
.score{font-weight:700;margin:12px 0 0}`;

/* the site's saved Light / Dark choice (localStorage "dbsite:theme"), applied before first paint */
const THEME = `(function(){try{var t=localStorage.getItem("dbsite:theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

/* the page's small script: answers, the score, and three daily counters (page view, answers, taps into the app). No cookie, nothing about the person. */
const JS = (id) => `(function(){var camp="seo_${id}",q=location.search,via=((q.match(/[?&]via=([^&#]+)/)||[])[1]||"");
var FU="https://us-central1-drugbug-69d42.cloudfunctions.net/funnelPing",live=/drugbugapp\\.com$/.test(location.hostname);
function ping(ev){if(!live)return;try{if(localStorage.getItem("drugbug:noCount")==="1")return;}catch(e){}try{fetch(FU,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({data:{ev:ev,plat:"site",camp:camp}}),keepalive:true}).catch(function(){});}catch(e){}}
ping("seo_view");
/* a creator's link (?via=name) rides along into the app so the referral is credited there */
if(via)Array.prototype.forEach.call(document.querySelectorAll("a[data-go]"),function(a){var h=a.getAttribute("href");if(/\\/app\\//.test(h))a.setAttribute("href",h+"&via="+via);});
var done=0,right=0,total=document.querySelectorAll(".quiz").length;
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".opts button");
 if(b&&!b.disabled){var box=b.closest(".quiz"),ok=b.getAttribute("data-ok")==="1";Array.prototype.forEach.call(box.querySelectorAll("button"),function(x){x.disabled=true;if(x.getAttribute("data-ok")==="1")x.className="ok";});if(!ok)b.className="no";
  box.querySelector(".why").hidden=false;box.querySelector(".why b").textContent=ok?"Correct. ":"Not quite. ";done++;if(ok)right++;ping("seo_answer");
  if(done===total){var s=document.getElementById("score");s.hidden=false;s.textContent="You got "+right+" of "+total+". There are more questions on this drug in DrugBug.";}return;}
 var a=e.target.closest&&e.target.closest("a[data-go]");if(a)ping("seo_cta");},true);})();`;

function page(d) {
  const url = SITE + "/learn/" + d.id + ".html", brand = d.brand ? " (" + d.brand + ")" : "";
  let title = d.name + brand + ": class, uses and practice questions | DrugBug"; if (title.length > 68) title = d.name + ": class, uses and practice questions | DrugBug"; if (title.length > 68) title = d.name + ": study guide | DrugBug";
  const cls1 = d.cls ? d.cls.replace(/;.*$/, "").replace(/\s*\(.*$/, "").trim().toLowerCase() : "", an = /^[aeiou]/.test(cls1) ? "an " : "a ";
  const desc = clip((d.name + brand + (cls1 ? " is " + an + cls1 + ". " : ". ") + (d.plain[0] || "") + " Free plain-language summary and 3 practice questions for nursing, EMS, medical and pharmacy students.").replace(/["“”]/g, ""), 156).replace(/…$/, "");
  const ld = [{ "@context": "https://schema.org", "@type": "LearningResource", name: d.name + " study guide and practice questions", description: desc, url, learningResourceType: "Practice quiz", educationalUse: "Exam preparation", isAccessibleForFree: true, inLanguage: "en", about: { "@type": "Drug", name: d.name, alternateName: d.brand || undefined, drugClass: d.cls || undefined }, provider: { "@type": "Organization", name: "DrugBug", url: SITE + "/" } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "DrugBug", item: SITE + "/" }, { "@type": "ListItem", position: 2, name: "Drug study pages", item: SITE + "/learn/" }, { "@type": "ListItem", position: 3, name: d.name, item: url }] }];
  const facts = [["Drug class", d.cls], ["Brand names", d.brands], ["What it is", d.plain[0]], ["What it does", d.plain[1]], ["Used for", d.plain[2]], ["How it works", d.moa]].filter((x) => x[1]);
  const quiz = d.qs.map((q, i) => '<div class="card quiz"><p class="q">' + (i + 1) + ". " + esc(q.q) + '</p><div class="opts">' + order(q).map((o) => '<button type="button" data-ok="' + (o === q.a ? 1 : 0) + '">' + esc(o) + "</button>").join("") + '</div><p class="why" hidden><b></b>' + esc(q.x || ("The answer is: " + q.a)) + "</p></div>").join("\n");
  const app = "../app/?c=seo_" + d.id, store = STORE + "&ct=seo_" + d.id;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">
<link rel="icon" href="../icon-48.png"><meta property="og:type" content="article"><meta property="og:site_name" content="DrugBug"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/og.png">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${SITE}/og.png">
<script type="application/ld+json">${JSON.stringify(ld)}</script><style>${CSS}</style><script>${THEME}</script></head>
<body><div class="wrap"><header class="top"><a href="../" aria-label="DrugBug home"><img src="../icon-48.png" alt=""></a><b>DrugBug</b><span class="sp"></span><a class="btn ghost" data-go="1" href="${app}">Open the app</a></header>
<p class="crumb"><a href="../">DrugBug</a> › <a href="./">Drug study pages</a> › ${esc(d.name)}</p>
<h1>${esc(d.name)}${esc(brand)}: study guide and practice questions</h1>
<p class="lead">A plain-language summary for nursing, EMS, medical and pharmacy students, with three practice questions. For study only, not for patient care.</p>
<div class="card"><dl>${facts.map((f) => "<dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd>").join("")}</dl></div>
<h2>3 practice questions on ${esc(d.name.toLowerCase())}</h2>
${quiz}
<p class="score" id="score" hidden></p>
<div class="cta"><h2>Keep studying ${esc(d.name.toLowerCase())} in DrugBug</h2><p>${d.nq > 3 ? d.nq + " questions on this drug, and " : ""}${d.total.toLocaleString("en-US")} medication entries in plain language. Free to start on iPhone and in your browser.</p>
<a class="btn" data-go="1" href="${esc(store)}" target="_blank" rel="noopener">Get DrugBug on the App Store</a><a class="btn ghost" data-go="1" href="${app}">Study in your browser</a></div>
<p><a href="./">See all drug study pages</a></p>
<p class="fine">Education only. DrugBug is a study tool for adults 18 and older. Do not use it to assess, diagnose or treat a real person, or to select or give a medication or dose. Content can contain errors or lag behind the current FDA label. For a personal health question, contact a licensed clinician or pharmacist. DrugBug is not affiliated with or endorsed by any examination, certification or professional organization. © Volare Media LLC · <a href="../privacy.html">Privacy</a> · <a href="../terms.html">Terms</a></p>
</div><script>${JS(d.id)}</script></body></html>
`;
}
function indexPage(list) {
  const url = SITE + "/learn/", title = "Free drug study pages with practice questions | DrugBug", desc = "Plain-language study pages for " + list.length + " common medications, each with three free practice questions for nursing, EMS, medical and pharmacy students.";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><link rel="icon" href="../icon-48.png">
<meta property="og:type" content="website"><meta property="og:site_name" content="DrugBug"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/og.png"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${SITE}/og.png">
<style>${CSS}</style><script>${THEME}</script></head><body><div class="wrap"><header class="top"><a href="../" aria-label="DrugBug home"><img src="../icon-48.png" alt=""></a><b>DrugBug</b><span class="sp"></span><a class="btn ghost" href="../app/?c=seo_index">Open the app</a></header>
<h1>Drug study pages</h1><p class="lead">${esc(desc)} For study only, not for patient care.</p>
<div class="grid">${list.map((d) => '<a href="' + d.id + '.html">' + esc(d.name) + "<small>" + esc(clip(d.cls || d.brand || "", 46)) + "</small></a>").join("")}</div>
<div class="cta"><h2>${list.length ? list[0].total.toLocaleString("en-US") : ""} medication entries in the app</h2><p>These pages cover the free medications. DrugBug has the rest, with exam-style questions for your level.</p><a class="btn" href="${STORE}&ct=seo_index" target="_blank" rel="noopener">Get DrugBug on the App Store</a><a class="btn ghost" href="../app/?c=seo_index">Study in your browser</a></div>
<p class="fine">Education only. DrugBug is a study tool for adults 18 and older and is not for patient care. DrugBug is not affiliated with or endorsed by any examination, certification or professional organization. © Volare Media LLC · <a href="../privacy.html">Privacy</a> · <a href="../terms.html">Terms</a></p></div></body></html>
`;
}

(async () => {
  const ids = freeIds(); const srv = await serve(); const base = "http://127.0.0.1:" + srv.address().port;
  const b = await pw.chromium.launch(), p = await (await b.newContext()).newPage();
  await p.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await p.goto(base + "/index.html"); await p.waitForFunction(() => window.DB && window.DB.drugs && window.DB.Q && window.DB.Q.length > 1000, null, { timeout: 60000 });
  const total = await p.evaluate(() => Object.keys(window.DB.drugs).length);
  const raw = await p.evaluate((ids) => ids.map((id) => { const d = window.DB.drugs[id]; if (!d) return null; const s = d.s || [];
    return { id, name: d.name, s0: s[0] || [], s1: s[1] || [], s2: s[2] || [], qs: window.DB.Q.filter((q) => q.d === id) }; }), ids);
  await b.close(); srv.close();
  fs.mkdirSync(OUT, { recursive: true }); for (const f of fs.readdirSync(OUT)) if (/\.html$/.test(f)) fs.unlinkSync(path.join(OUT, f));
  const list = [];
  for (const r of raw) { if (!r) continue; const qs = pickQs(r.qs); if (qs.length < 3) { console.log("skipped (fewer than 3 usable questions):", r.id); continue; }
    /* one real brand name for the title: the first entry of the brand list, only when it looks like a brand (a capitalised word or two, no quotes, digits or ratios) */
    const b0 = String(r.s0[1] || "").split(/[,;]/)[0].replace(/\(.*?\)/g, "").trim(), brand = /^[A-Z][A-Za-z-]{2,}( [A-Z][A-Za-z-]+)?$/.test(b0) && b0.toLowerCase() !== r.name.toLowerCase() && r.name.toLowerCase().indexOf(b0.toLowerCase()) < 0 ? b0 : "";
    const d = { id: r.id, name: r.name, brand: brand, brands: r.s0[1] || "", cls: r.s0[3] || "", plain: [r.s1[0] || "", r.s1[1] || "", r.s1[2] || ""], moa: r.s2[0] || "", qs, nq: r.qs.length, total };
    fs.writeFileSync(path.join(OUT, d.id + ".html"), page(d)); list.push(d); }
  list.sort((a, b2) => a.name.localeCompare(b2.name)); fs.writeFileSync(path.join(OUT, "index.html"), indexPage(list));
  /* sitemap: replace the learn block */
  const smp = path.join(ROOT, "sitemap.xml"), today = new Date().toISOString().slice(0, 10); let sm = fs.readFileSync(smp, "utf8").replace(/\n\s*<!-- learn:start -->[\s\S]*?<!-- learn:end -->/, "");
  const block = "\n  <!-- learn:start -->\n  <url><loc>" + SITE + "/learn/</loc><lastmod>" + today + "</lastmod><priority>0.7</priority></url>\n" + list.map((d) => "  <url><loc>" + SITE + "/learn/" + d.id + ".html</loc><lastmod>" + today + "</lastmod><priority>0.6</priority></url>").join("\n") + "\n  <!-- learn:end -->";
  fs.writeFileSync(smp, sm.replace(/\n<\/urlset>/, block + "\n</urlset>"));
  console.log("wrote", list.length, "drug pages to learn/ and updated sitemap.xml");
})().catch((e) => { console.error(e); process.exit(1); });
