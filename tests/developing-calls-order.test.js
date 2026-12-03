/* Developing calls stay together and in order (owner, Dec 3 2026). Run: node t_calls_order.js */
const L = require("./lib.js");
const SEED = require("fs").readFileSync(__dirname + "/t_batch.js", "utf8").match(/const SEED = `([^`]*)`/)[1];
const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) process.exitCode = 1; };
(async () => {
  const { b, p, errs } = await L.open({ init: SEED }); await p.waitForTimeout(3500);
  if (await p.$("#discok")) { await p.click("#discok"); await p.waitForTimeout(400); }
  const res = await p.evaluate(() => {
    const E = (s) => __ev(s), out = { problems: [], runs: 0, calls: 0 };
    /* every call in the list: all its parts, consecutive, Part 1..N */
    const check = (name, list) => {
      const by = {}; list.forEach((q, i) => { if (q && q.cs) (by[q.cs] = by[q.cs] || []).push([i, q.part, q.parts]); });
      Object.keys(by).forEach((id) => { const a = by[id]; out.calls++;
        const together = a.every((x, k) => k === 0 || x[0] === a[k - 1][0] + 1), inOrder = a.every((x, k) => x[1] === k + 1), whole = a.length === a[0][2];
        if (!(together && inOrder && whole)) out.problems.push(name + " " + id + " " + JSON.stringify(a)); });
    };
    const cases = E("DB.CASES").filter((c) => c.steps.length >= 3);
    const pick = (n) => { const r = []; while (r.length < n) { const c = cases[Math.floor(Math.random() * cases.length)]; if (r.indexOf(c) < 0) r.push(c); } return r; };
    const plain = E("DB.Q").filter((q) => !q.cs).slice(0, 12);
    /* A: nrStart gets a deliberately scrambled list */
    E('S.view="level"; S.level="paramedic"');
    for (let t = 0; t < 40; t++) {
      const cs = pick(3), parts = [].concat(...cs.map((c) => E("caseItems(DB.CASES.filter(function(x){return x.id==='" + c.id + "'})[0])"))), mix = parts.concat(plain.slice(0, 6));
      for (let i = mix.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [mix[i], mix[j]] = [mix[j], mix[i]]; }
      window.__mix = mix; E("nrStart(window.__mix)"); out.runs++;
      check("nrStart", E("S.nr.qs").map((x) => x.q));
    }
    /* B: the real "Practice my misses" button after a test with wrong answers on call parts */
    for (let t = 0; t < 40; t++) {
      const cs = pick(2), items = [].concat(...cs.map((c) => E("caseItems(DB.CASES.filter(function(x){return x.id==='" + c.id + "'})[0])"))).concat(plain.slice(0, 4));
      for (let i = items.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [items[i], items[j]] = [items[j], items[i]]; }   /* a scrambled test, to be harsh */
      window.__items = items; E("(function(){ var st = nrState(); st.qs = window.__items.map(function(q){ return { q: q, opts: [] }; }); st.ans = {}; st.qs.forEach(function(x, i){ st.ans[i] = '__wrong__'; }); st.phase = 'done'; })()");
      const btn = document.createElement("button"); btn.setAttribute("data-act", "nrmissed"); document.body.appendChild(btn); btn.click(); btn.remove(); out.runs++;
      const after = E("S.nr.qs").map((x) => x.q); check("nrmissed", after);
      cs.forEach((c) => { if (after.filter((q) => q.cs === c.id).length !== c.steps.length) out.problems.push("nrmissed lost parts of " + c.id); });
    }
    /* C: Bug Rush plays a call strictly Part 1, 2, 3 ... and never swaps it for another call mid-way */
    for (let t = 0; t < 30; t++) {
      const c = pick(1)[0]; E("S.rush = { n: 0 }"); E("S.rush.call = { id: '" + c.id + "', i: 0, ans: null, right: 0 }; S.rush.cur = { k: 'call', id: '" + c.id + "' }");
      const seen = [];
      for (let k = 0; k < c.steps.length; k++) {
        seen.push(E("rushCase(S.rush.call.id).steps[S.rush.call.i].q"));
        const btn = document.createElement("button"); btn.setAttribute("data-act", "rushcnext"); document.body.appendChild(btn); btn.click(); btn.remove();
      }
      out.runs++; if (seen.join("|") !== c.steps.map((s) => s.q).join("|") || E("S.rush.call.id") !== c.id) out.problems.push("rush " + c.id);
    }
    return out;
  });
  console.log("runs", res.runs, "calls checked", res.calls);
  ok(res.problems.length === 0, "calls stay whole, together and in order across " + res.runs + " runs" + (res.problems.length ? ": " + res.problems.slice(0, 3).join(" ; ").slice(0, 400) : ""));
  console.log("errors", JSON.stringify(errs).slice(0, 300)); await b.close();
})();
