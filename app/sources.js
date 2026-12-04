/* sources.js: the Sources block on every Drug, Antidote and Toxin card (Workstream 2, Dec 3 2026).
   DB.SRC_BY_ID  per-card lines, only where a specific, real guideline exists for that drug. Other files may add to it:
                 DB.SRC_BY_ID = DB.SRC_BY_ID || {}; DB.SRC_BY_ID["<card id>"] = ["...", "..."];
   DB.SRC_DEFAULTS  class-level lines chosen from the card's tags, class and name, so no card is ever empty.
   srcFor(id)    per-card lines first, then the defaults, de-duplicated. Never empty.
   srcForToxin(t) the same for a toxin entry (its own `sources` array first). Never empty.
   srcBlockHTML(arr) the rendered block, for any card renderer (toxin cards included).
   Lines name published references only: no URLs, page numbers or quotations, and no year unless certain. */
(function () {
  var DB = (typeof window !== "undefined" && window.DB) || (typeof globalThis !== "undefined" && globalThis.DB) || {};
  var R = {
    fda: "FDA prescribing information (DailyMed)",
    fdaForms: "FDA prescribing information (DailyMed), for approved forms",
    nonUs: "Manufacturer product information (licensed outside the US)",
    ems: "NHTSA National EMS Scope of Practice Model (2019)",
    nasemso: "NASEMSO National Model EMS Clinical Guidelines",
    aha: "AHA Guidelines for CPR and ECC (ACLS/PALS)",
    tox: "Goldfrank's Toxicologic Emergencies, 11th ed.",
    pcc: "AAPCC / Poison Control",
    wms: "Wilderness Medical Society Clinical Practice Guidelines for the Treatment of Envenomation",
    who: "WHO guidance on snakebite envenoming",
    cdc: "CDC",
    nida: "NIDA (National Institute on Drug Abuse)",
    ods: "NIH Office of Dietary Supplements fact sheets",
    nccih: "NIH National Center for Complementary and Integrative Health (NCCIH)",
    lit: "Published research literature (PubMed); evidence limited",
    biochem: "Published biochemistry literature (PubMed)",
    fdaWarn: "FDA warning letters and public statements on unapproved products",
    ada: "ADA Standards of Care in Diabetes",
    nccn: "NCCN Clinical Practice Guidelines in Oncology",
    acip: "CDC Advisory Committee on Immunization Practices (ACIP) recommendations",
    acr: "ACR Manual on Contrast Media",
    snmmi: "SNMMI procedure standards (Society of Nuclear Medicine and Molecular Imaging)",
    opioid: "CDC Clinical Practice Guideline for Prescribing Opioids for Pain (2022)",
    gina: "GINA Global Strategy for Asthma Management and Prevention",
    gold: "GOLD Global Strategy for the Diagnosis, Management and Prevention of COPD",
    htn: "ACC/AHA Guideline for the Prevention, Detection, Evaluation and Management of High Blood Pressure in Adults",
    chol: "ACC/AHA Guideline on the Management of Blood Cholesterol",
    vte: "CHEST Guideline on Antithrombotic Therapy for VTE Disease",
    hiv: "HHS Guidelines for the Use of Antiretroviral Agents in Adults and Adolescents with HIV",
    tb: "ATS/CDC/IDSA Clinical Practice Guidelines for the Treatment of Drug-Susceptible Tuberculosis",
    malaria: "CDC Malaria Treatment Guidelines",
    idsa: "IDSA clinical practice guidelines",
    acs: "ACC/AHA Guideline for the Management of Acute Coronary Syndromes",
    stroke: "AHA/ASA Guidelines for the Early Management of Patients With Acute Ischemic Stroke",
    tccc: "Tactical Combat Casualty Care (TCCC) Guidelines, CoTCCC",
    anaPP: "AAAAI/ACAAI Joint Task Force on Practice Parameters: Anaphylaxis practice parameter update (2023)",
    wao: "World Allergy Organization Anaphylaxis Guidance",
    pph: "ACOG Practice Bulletin: Postpartum Hemorrhage",
    preec: "ACOG Practice Bulletin: Gestational Hypertension and Preeclampsia",
    apap: "Management of Acetaminophen Poisoning in the US and Canada: a consensus statement (2023)",
    samhsa: "SAMHSA Overdose Prevention and Response Toolkit",
    crotalid: "Unified treatment algorithm for the management of crotaline snakebite in the United States (2011)",
    aactAlc: "American Academy of Clinical Toxicology practice guidelines on methanol and ethylene glycol poisoning",
    charcoal: "AACT/EAPCCT position paper on single-dose activated charcoal",
    botul: "CDC Clinical Guidelines for Diagnosis and Treatment of Botulism (2021)",
    anthrax: "CDC guidelines for the prevention and treatment of anthrax",
    cdiff: "IDSA/SHEA Clinical Practice Guideline for Clostridioides difficile infection (2021 focused update)",
    mhaus: "Malignant Hyperthermia Association of the United States (MHAUS) guidance",
    ki: "FDA guidance: Potassium Iodide as a Thyroid Blocking Agent in Radiation Emergencies",
    chemm: "HHS Chemical Hazards Emergency Medical Management (CHEMM)",
    crash2: "CRASH-2 trial (Lancet, 2010)",
    woman: "WOMAN trial (Lancet, 2017)"
  };

  /* Per-card lines. Only real, specific guidelines this drug is known for; everything else comes from the defaults. */
  var S = DB.SRC_BY_ID = DB.SRC_BY_ID || {};
  function add(ids, lines) { ids.forEach(function (id) { S[id] = (S[id] || []).concat(lines.filter(function (l) { return (S[id] || []).indexOf(l) < 0; })); }); }
  add(["epinephrine", "epinephrine-auto-injector", "epinephrine-nasal"], [R.anaPP, R.wao]);
  add(["naloxone"], [R.samhsa, R.aha]);
  add(["n-acetylcysteine", "acetaminophen"], [R.apap]);
  add(["tranexamic-acid"], [R.crash2, R.woman, R.tccc]);
  add(["ketamine", "fentanyl", "moxifloxacin", "ertapenem"], [R.tccc]);
  add(["oxytocin", "methylergonovine", "carboprost", "misoprostol"], [R.pph]);
  add(["magnesium-sulfate"], [R.preec]);
  add(["alteplase"], [R.stroke]);
  add(["tenecteplase"], [R.stroke, R.acs]);
  add(["aspirin", "clopidogrel", "ticagrelor", "prasugrel", "nitroglycerin", "heparin"], [R.acs]);
  add(["crotalidae-polyvalent-immune-fab", "crotalidae-immune-fab2-equine"], [R.crotalid]);
  add(["fomepizole"], [R.aactAlc]);
  add(["activated-charcoal", "activated-charcoal-sorbitol"], [R.charcoal]);
  add(["botulism-antitoxin-heptavalent"], [R.botul]);
  add(["anthrax-immune-globulin", "obiltoxaximab"], [R.anthrax]);
  add(["bezlotoxumab"], [R.cdiff]);
  add(["dantrolene"], [R.mhaus]);
  add(["potassium-iodide"], [R.ki]);
  add(["pralidoxime", "atropine-pralidoxime-auto-injector"], [R.chemm]);
  add(["glucagon", "dextrose", "oral-glucose-gel"], [R.ada]);

  /* resuscitation drugs taught in ACLS / PALS */
  var RESUS = ["epinephrine", "amiodarone", "lidocaine", "adenosine", "atropine", "vasopressin", "calcium-chloride", "calcium-gluconate", "sodium-bicarbonate",
    "magnesium-sulfate", "procainamide", "diltiazem", "verapamil", "metoprolol", "dopamine", "norepinephrine", "dextrose", "naloxone", "aspirin", "nitroglycerin"];

  function cls(d) { return String((((d && d.s) || [])[0] || [])[3] || ""); }
  function has(d, t) { return (d.tags || []).indexOf(t) >= 0; }

  /* the class-level defaults, in order; each rule returns lines or nothing */
  DB.SRC_DEFAULTS = {
    lines: R,
    resus: RESUS,
    rules: [
      /* labeling */
      function (d, c, n) {
        if (/antiven|antivenin/i.test(c + " " + n)) return [/not fda approved/i.test(c) ? R.nonUs : R.fda, R.wms].concat(/snake|viper|cobra|adder|taipan|crotal|bothrop|echitab|anti-snake|antivip|vipera|krait|mamba|boomslang/i.test(n + " " + d.id) ? [R.who] : []);
        if (/^illicit use/i.test(c)) return [R.fdaForms];
        if (/not fda approved (in the us|in the united states)|licensed in|approved in (japan|the european)|authorized in the european/i.test(c) && !/supplement|food/i.test(c)) return [R.nonUs];
        if (/^fda approved/i.test(c) || !/not fda approved|not a (drug|current fda)|^not a|fermented food|dietary supplement/i.test(c)) return [R.fda];
        return [];
      },
      /* substances that are not approved drugs */
      function (d, c) {
        if (!/not fda approved|not a drug|not a current fda|^illicit use|dietary supplement|probiotic|fermented food/i.test(c)) return [];
        if (/^illicit use|hallucinogen|opioid agonist|stimulant|cannabinoid|dissociative|inhalant|cns depressant|benzodiazepine sedative|alpha-2|kratom|gaba-b|opioid agoni|entactogen/i.test(c) && !/supplement/i.test(c)) return [R.nida, R.tox, R.pcc];
        if (/toxin|mycotoxin|cyanogenic|natural plant compound/i.test(c)) return [R.tox, R.pcc];
        if (/endogenous metabolite|pathway intermediate/i.test(c)) return [R.biochem];
        if (/unapproved drug|research|investigational|peptide|never tested|never reached/i.test(c) && !/collagen|whey/i.test(c + " " + d.id)) return [R.lit];
        if (/hemp|cannabinoid|cannabidiol/i.test(c + " " + d.id)) return [R.nccih, R.lit];
        if (/supplement|probiotic|vitamin|food|nutrient|mushroom|fung|botanical|herbal|essential oil|cosmetic|medical food|trace element|fermented|electrolyte/i.test(c)) {
          var o = [R.ods];
          if (/herbal|botanical|mushroom|fung|essential oil|plant|probiotic|cultures|traditional|hemp|cannabinoid/i.test(c + " " + d.id) || !/vitamin|mineral|trace element|electrolyte|nutrient|folate|choline/i.test(c)) o.push(R.nccih);
          if (!/vitamin|trace element|electrolyte|nutrient/i.test(c)) o.push(R.lit);
          return o;
        }
        return [R.lit];
      },
      function (d, c) { return /fda (has|warning|stated|ruled|treats|issued)|warning letters/i.test(c) ? [R.fdaWarn] : []; },
      /* antidotes and toxicology */
      function (d, c, n) { return has(d, "AD") || /antidote|reversal|antagonist|chelat|antitoxin/i.test(c) || /antiven|antivenin/i.test(c + " " + n) ? [R.tox, R.pcc] : has(d, "TX") && !/supplement|probiotic|peptide|research|investigational|unapproved drug|food|vitamin/i.test(c) ? [R.tox] : []; },
      function (d, c) { return /antitoxin/i.test(c) ? [R.cdc] : []; },
      /* prehospital */
      function (d, c) { return has(d, "PH") ? (/not fda approved|^illicit use/i.test(c) ? [R.nasemso] : [R.ems, R.nasemso]) : []; },
      function (d) { return RESUS.indexOf(d.id) >= 0 ? [R.aha] : []; },
      /* class guidelines */
      function (d, c, n) {
        var o = [];
        if (/antidiabetic|insulin|glp-1|sglt2|sulfonylurea|antihypoglycemic/i.test(c) && !/not fda approved/i.test(c)) o.push(R.ada);
        if (/antineoplastic/i.test(c)) o.push(R.nccn);
        if (/^vaccine|\bvaccine\b/i.test(c)) o.push(R.acip);
        if (/contrast|ultrasound enhancing/i.test(c)) o.push(R.acr);
        if (/radiopharmaceutical/i.test(c)) o.push(R.snmmi);
        if (/opioid analgesic|opioid agonist analgesic/i.test(c) && !/not fda approved|illicit/i.test(c)) o.push(R.opioid);
        if (/bronchodilator|inhaled corticosteroid|corticosteroid \(inhaled|leukotriene/i.test(c) && !/vasopressor|sympathomimetic/i.test(c)) o.push(R.gina, R.gold);
        if (/antihypertensive|ace inhibitor|angiotensin ii receptor blocker|\barb\b/i.test(c)) o.push(R.htn);
        if (/lipid-lowering|statin|hmg-coa/i.test(c) && !/not fda approved/i.test(c)) o.push(R.chol);
        if (/anticoagulant(?! reversal)/i.test(c)) o.push(R.vte);
        if (/antiretroviral/i.test(c)) o.push(R.hiv);
        if (/antimycobacterial|antituberculosis|antitubercular/i.test(c)) o.push(R.tb);
        if (/antimalarial/i.test(c)) o.push(R.malaria);
        if (/^(antibiotic|antibacterial|antifungal|antiviral)|; antibiotic|\bantibiotic\b/i.test(c) && !/\b(topical|ophthalmic|otic)\b/i.test(c)) o.push(R.idsa);
        return o;
      }
    ]
  };

  function uniq(a) { var o = []; a.forEach(function (x) { x = String(x || "").trim(); if (x && o.indexOf(x) < 0) o.push(x); }); return o; }
  function srcDefaults(d) {
    if (!d) return [R.fda];
    var c = cls(d), n = String(d.name || ""), out = [];
    DB.SRC_DEFAULTS.rules.forEach(function (f) { try { out = out.concat(f(d, c, n) || []); } catch (e) {} });
    out = uniq(out);
    return out.length ? out : [R.lit];
  }
  function srcFor(id) {
    var d = DB.drugs && DB.drugs[id];
    var def = srcDefaults(d), out = uniq(def.slice(0, 1).concat(S[id] || [], def.slice(1)));   /* the labeling line first, then this card's own guidelines */
    return out.length ? out : [R.fda];
  }
  /* toxin entries (array or map in DB.TOXINS) carry their own `sources`; animal toxins get the envenomation references */
  function toxinById(id) {
    var T = DB.TOXINS; if (!T) return null;
    if (Array.isArray(T)) { for (var i = 0; i < T.length; i++) if (T[i] && T[i].id === id) return T[i]; return null; }
    return T[id] || null;
  }
  function srcForToxin(t) {
    if (typeof t === "string") t = toxinById(t) || { id: t };
    t = t || {};
    var own = Array.isArray(t.sources) ? t.sources : [];
    return uniq(own.concat(S[t.id] || [], [R.tox, R.pcc, R.wms]));
  }
  function escS(s) { return String(s).replace(/[&<>"']/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]; }); }
  function srcBlockHTML(arr) {
    arr = uniq(arr || []); if (!arr.length) arr = [R.fda];
    return '<section class="srcblock" aria-label="Sources"><h4 class="srcb-h">Sources</h4><p class="srcb-note">Compiled from these published references for study. Check current labeling before clinical use.</p>' +
      '<ul class="srcb-list">' + arr.map(function (s) { return '<li>' + escS(s) + '</li>'; }).join("") + '</ul></section>';
  }
  DB.srcFor = srcFor; DB.srcForToxin = srcForToxin; DB.srcBlockHTML = srcBlockHTML;
  try { window.srcFor = srcFor; window.srcForToxin = srcForToxin; window.srcBlockHTML = srcBlockHTML; } catch (e) {}
  if (typeof module !== "undefined" && module.exports) module.exports = { srcFor: srcFor, srcForToxin: srcForToxin, srcBlockHTML: srcBlockHTML, R: R };
})();
