/* Deck classifier (claude/deck-keywords, Dec 3 2026). Transparent rules that decide whether a question is
   pharmacology ("drug") or clinical / board-style ("board"). Used to build app/deckmap.js and by the tests.
   Runs in node and in the browser (window.DECKCLS). No question id or text is changed by it.

   Words:
   - DRUG NAME   a medication name from the app's own drug list (generic and brand), 4+ letters, whole word.
                 Substances that are everyday clinical words (oxygen, water, glucose, sodium, potassium, calcium,
                 magnesium, blood, alcohol, cyanide ...) are WEAK names: they never make a question "drug" alone.
   - DRUG WORD   medication / medicine / drug / dose / mg/kg ... and class words (beta blocker, opioid, antibiotic ...).
   - FOCUS       a stem that asks a pharmacology question: mechanism of action, drug of choice, antidote, adverse or
                 side effect, contraindicated, dose / dosing / mg/kg, route, interaction, drug class, indication,
                 half-life, onset, therapeutic level, "which medication", or a patient "taking / receiving / on <drug>".
   - MATH        medication math: mg/kg, mcg/kg/min, mL/hr, drip rate, "how many mL", "calculate" with a number answer.
   - SCENARIO    a patient stem: an age ("62-year-old"), "a patient / client / casualty ...", vital signs, "you arrive".
   - ANSWER DRUG the keyed answer names a drug (strong name), a class, a dose (number + mg, mcg, mL, units ...),
                 a route (IV, IM, IO, SL, intranasal ...) or a mechanism (receptor, inhibits, blocks, agonist ...).

   Rules:
   - NON-DRUG (flagged in the Drug deck): no strong drug name in the stem, answer or options, no drug word in the stem or
     answer, no FOCUS, no MATH and no question drug key whose name shows up anywhere; OR a patient SCENARIO without
     FOCUS or MATH whose answer and options hold no drug content at all (the drug is only background).
   - PURE-DRUG (flagged in the Board deck): MATH with a number answer; OR no SCENARIO, a stem that names a strong drug
     or a drug word or has FOCUS, and an ANSWER DRUG; OR a SCENARIO whose stem asks explicitly for a mechanism of action,
     an antidote or a drug class, with an ANSWER DRUG; OR a SCENARIO that asks which drug or agent to give (drug of choice) with a
     drug answer; OR "put the steps in order" for giving a medication (route and administration). A scenario that only asks "which drug / next step" stays on
     Board as a clinical decision, unless the stem names a specific drug the patient takes or receives (or asks about its effects,
     dose, interactions or teaching), which is a pharmacology item (for example "A client taking clozapine reports a sore throat"). A stem with no scenario that names a specific drug is pure-drug too, unless it is a
     medication-safety or communication item (counts, labels, look-alike names, double checks, read-backs), which stays on Board. */
(function (root) {
  var WEAK = "oxygen water air blood plasma glucose dextrose sugar sodium potassium calcium magnesium chloride bicarbonate iron zinc alcohol ethanol nicotine caffeine cyanide carbon nitrogen helium ice honey salt protein fiber saline normal lactate ringer heat cold milk food coffee tea juice juices vitamin vitamins mineral minerals cannabis marijuana tobacco smoke venom gas fluid fluids electrolyte electrolytes acid base bleach lead mercury arsenic methanol glycol antifreeze gasoline nitrous rest sleep exercise light".split(" ");
  var COMMON = "care plan help sure ready tiger aspen bayer mars nova rapid able active gold star prime clear core fast life plus pure even onset trial ultra free cure calm aid aids aim ease safe flex well same live mood nurses monophasic blood_sugar".split(" ").map(function (w) { return w.replace(/_/g, " "); });
  var CLASSES = "\\w+(?:azole|olol|pril|sartan|statin|azepam|azolam|cycline|floxacin|quinolone|mycin|cillin|parin|xaban|gliptin|gliflozin|glutide|tidine|prazole|triptan|dipine|afil|setron|dronate|lukast|tropium|curonium)s?\\b|cephalosporins?|penicillins?|aminoglycosides?|macrolides?|carbapenems?|sulfonamides?|nitrates?|thiazides?|loop diuretics?|antidotes?|reversal agent|beta[- ]?blockers?|ace inhibitors?|\\barbs?\\b|calcium channel blockers?|statins?|diuretics?|opioids?|opiates?|benzodiazepines?|barbiturates?|antibiotics?|antimicrobials?|antivirals?|antifungals?|anticoagulants?|antiplatelets?|thrombolytics?|fibrinolytics?|vasopressors?|inotropes?|antiarrhythmics?|antiemetics?|antihistamines?|bronchodilators?|corticosteroids?|steroids?|sedatives?|paralytics?|neuromuscular block\\w*|analgesics?|nsaids?|ssris?|snris?|maois?|tricyclics?|antidepressants?|antipsychotics?|anticonvulsants?|antiepileptics?|anticholinergics?|cholinergics?|sympathomimetics?|insulins?|vaccines?|immunizations?|antivenoms?|antivenins?|laxatives?|antacids?|anesthetics?|sulfonylureas?|biguanides?|glp-?1|sglt-?2|dpp-?4|ppis?\\b|proton pump|h2 blockers?";
  var WORDS = "(?:potassium|magnesium|calcium|sodium|phosphate|electrolyte|iron|vitamin|hormone|fluid|factor|enzyme|nicotine) replacement|medications?|medicines?|drugs?|pills?|supplements?|chemotherap\\w*|pca|(?:ear|eye|nasal|nose) drops|oral glucose|glucose gel|charcoal|auto-?injectors?|epipens?|antihypertens\\w*|tpa|tnk|ntg|d50|d25|d10|mgso4|nahco3|controlled substances?|schedule (?:i|ii|iii|iv|v)\\b|overdos\\w*|sedation|sedated|analgesia|paralyz\\w*|anesthesia|dos(?:e|es|ing|age)|tablets?|capsules?|inhalers?|nebuliz\\w*|infusions?|injections?|prescri\\w*|pharmac\\w*|agonists?|antagonists?|inhibitors?|receptor|" + CLASSES;
  var FOCUS = /mechanism of action|\bmechanism\b|how does \w+ work|drug of choice|first-?line (drug|medication|agent|treatment)|should not (take|use|receive|be given)|who should avoid|contraindication to|brand name|generic name|is used (to|for)|used to treat|works by|what does \\w+ do\\b|antidote|reversal agent|reverses?\b|adverse (effect|reaction)s?|side[- ]effects?|contraindicat|\bdos(e|es|ing|age)\b|mg\/kg|mcg\/kg|units?\/kg|\broutes?\b|interact(s|ion|ions)?\b|drug class|class of (drug|medication)|classified as|belongs? to which|indicat(ed|ion|ions)\b|half-?life|onset of action|duration of action|peak effect|therapeutic (effect|level|range|index)|toxicity|toxic level|which (medication|medicine|drug|agent)s?\b|what (medication|medicine|drug)s?\b|purpose of (giving|the|this)? ?\w+|suffix|pharmacolog|pregnancy category|boxed warning|black box|before (giving|administering|the next dose)|hold the (dose|medication)|\bteach(ing)?\b.*\b(medication|taking|starting|start)\b/i;
  var STRONGFOCUS = /mechanism of action|\bmechanism\b|how does \w+ work|antidote|reversal agent|drug class|class of (drug|medication)|classified as|belongs? to which (class|group)|suffix|half-?life|pregnancy category|boxed warning|black box/i;
  var MATH = /mg\/kg|mcg\/kg|units?\/kg|ml\/hr|ml per hour|ml\/min|mcg\/min|mg\/min|gtt|drip rate|drop factor|drops? per minute|how many (ml|milliliters|mg|mcg|tablets|capsules|units|grams|g)\b|calculat\w*|what volume|what rate|infusion rate|pump (rate|setting)|concentration of \d|supplied as|on hand|reconstitut/i;
  var NUMANS = /^\s*(about |approximately |give |infuse |draw up |set the pump (to|at) )?[\d.,]+\s*(mg|mcg|g|grams?|ml|mL|units?|gtt|drops?|tablets?|capsules?|kg|mEq|ml\/hr|mL\/hr|mL\/h|ml\/h|mcg\/min|mg\/min|mcg\/kg\/min|drops\/min|gtt\/min|%)\b/i;
  var SCEN = /\b\d{1,3}[- ](year|month|week|day)[- ]old\b|\b\d{1,2}[- ]weeks?\b|\b\d{1,3}-?(yo|y\/o)\b|\b(a|an|the|your|this|that|her|his)\s+([\w'-]+\s+){0,3}(patient|patients|client|clients|casualty|casualties|resident|man|woman|men|women|boy|girl|child|children|infant|toddler|newborn|neonate|baby|teen|teenager|adolescent|adult|athlete|worker|driver|passenger|soldier|diver|hiker|mother|father|pedestrian|victim|student|person|people)\b|\b(bp|hr|rr|spo2|gcs|etco2|map)\b\s*[:=]?\s*\d|\d+\/\d+\s*mm ?hg|\bmg\/dl\b|\byou (arrive|are dispatched|respond|find|are called|are caring|are treating|assess)\b|\bon scene\b|\bdispatched\b|\bpresents\b|\bis found\b|\bcomplains? of\b/i;
  var ROUTE = /\b(iv|im|io|sl|po|sq|subq|subcut|subcutaneous(ly)?|intramuscular(ly)?|intravenous(ly)?|intraosseous|intranasal(ly)?|sublingual(ly)?|nebulized|inhaled|rectal(ly)?|transdermal|buccal|by mouth|orally|iv push|slow push|rapid push)\b/i;
  var MECH = /receptors?\b|\binhibit(s|or|ors|ion)?\b|\bblocks?\b|\bblockade\b|\bagonist|\bantagonist|channels?\b|reuptake|enzyme|synthesis|binds?\b|vasodilat|vasoconstrict|bronchodilat|competitive/i;
  var DOSE = /\b\d[\d.,]*\s*(mg|mcg|micrograms?|milligrams?|g|grams?|ml|mL|units?|mEq|mg\/kg|mcg\/kg|units\/kg|mg\/min|mcg\/min|ml\/hr|mL\/hr|joules|J)\b/;
  var SAFETY = /\bwrong\b|\bcount\b|discrepanc|\blabels?\b|look-?alike|sound-?alike|double[- ]check|high-alert|pharmacy|wast(e|ed|ing)\b|witness|polic(y|ies)|errors?\b|verif|telephone|verbal order|prescription|identif|closes? the loop|team leader|storage|stored|expired|disposal/i;
  var IDSTOP = {}; "sulfate chloride sodium potassium calcium magnesium hydrochloride acetate citrate phosphate bicarbonate oxide acid oral insulin vaccine extended release regular injection topical immune globulin percent hypertonic normal saline water dextrose human recombinant alfa".split(" ").forEach(function (w) { IDSTOP[w] = 1; });
  var ADMIN = /medication|medicine|\bdrugs?\b|drip|inhaler|injection|insulin|infusion|iv push|eye drops|ear drops|nebuliz|suppositor|transdermal|patch/i;
  var CHOICE = /which (\w+ )?(treatment|therapy)\b|specific (treatment|therapy)|which (prescribed |\w+ )?(drug|medication|medicine|antidote|vasopressor|pressor|sedative|analgesic|antibiotic|antiarrhythmic|(\w+ )?agent)s?\b|drug of choice|first-?line (drug|medication|agent|vasopressor)|what (drug|medication)\b/i;
  var CLASSW = new RegExp("(^|[^a-z])(" + CLASSES + ")", "i");
  var DOSEAMT = /\b\d[\d.,]*\s*(mg|mcg|micrograms?|milligrams?|g|grams?|units?|mEq|mg\/kg|mcg\/kg|units\/kg|mg\/min|mcg\/min|mcg\/kg\/min)\b/;
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  /* lex: { drugs: { id: { name, n: [other names] } } }; qs: the questions ({ q, a, w, d }), used to drop other names that are everyday
     words: a one-word alias that 3+ questions about OTHER drugs (or no drug) also write in lower case, like "only" or "nurses",
     is not treated as a drug name. Short capital abbreviations (NICU, ASA, PCA) are dropped too. Primary names always stay, and a
     question's own drug key (q.d) is always matched on all of its names. */
  function build(lex, qs) {
    var strong = {}, weak = {}, W = {}, C = {}; WEAK.forEach(function (w) { W[w] = 1; }); COMMON.forEach(function (w) { C[w] = 1; });
    var byId = {}, cnt = {}, own = {};
    (qs || []).forEach(function (q) {
      var t = [q.q, Array.isArray(q.a) ? q.a.join(" ") : q.a].concat(q.w || []).join(" "), u = {};
      (String(t).match(/(^|[^A-Za-z])[a-z][a-z\-]{3,}/g) || []).forEach(function (w) { u[w.replace(/^[^a-z]/, "")] = 1; });
      Object.keys(u).forEach(function (w) { cnt[w] = (cnt[w] || 0) + 1; if (q.d) { var k = q.d + "|" + w; own[k] = (own[k] || 0) + 1; } });
    });
    Object.keys(lex.drugs || {}).forEach(function (id) {
      var d = lex.drugs[id], prim = [String(d.name || "").toLowerCase(), id.replace(/-/g, " ")], ns = [d.name].concat(d.n || []).concat([id.replace(/-/g, " ")]), mine = [];
      ns.forEach(function (n) {
        var raw = String(n || "").trim(), lo = raw.toLowerCase().replace(/\s*\(.*?\)\s*/g, " ").trim();
        if (lo.length >= 3 && !/[^a-z0-9 \-\/'.]/.test(lo)) mine.push(lo);
        if (prim.indexOf(lo) < 0) {
          if (raw.indexOf(" ") < 0 && (cnt[lo] || 0) - (own[id + "|" + lo] || 0) >= 3) return;   /* an alias used as an ordinary word */
          if (/^[A-Z0-9\-]{2,6}$/.test(raw)) return;   /* short capital abbreviations are too ambiguous */
        }
        n = lo; if (n.length < 4 || /[^a-z0-9 \-\/'.]/.test(n)) return;
        if (W[n] || C[n] || /^component of/.test(n)) { weak[n] = 1; return; }
        strong[n] = 1;
      });
      id.split("-").forEach(function (t) { if (t.length >= 5 && !IDSTOP[t] && mine.indexOf(t) < 0) mine.push(t); });   /* "lispro" for insulin-lispro */
      byId[id] = mine;
    });
    function rx(set) { var ks = Object.keys(set).sort(function (a, b) { return b.length - a.length; }); var parts = []; for (var i = 0; i < ks.length; i += 400) parts.push(new RegExp("(^|[^a-z0-9])(" + ks.slice(i, i + 400).map(esc).join("|") + ")(?![a-z0-9])", "i")); return { test: function (s) { for (var j = 0; j < parts.length; j++) if (parts[j].test(s)) return true; return false; } }; }
    var sk = Object.keys(strong);
    return { which: function (t) { t = String(t).toLowerCase(); return sk.filter(function (n) { return new RegExp("(^|[^a-z0-9])" + esc(n) + "(?![a-z0-9])").test(t); }); }, strong: rx(strong), weak: rx(weak), words: new RegExp("(^|[^a-z])(" + WORDS + ")", "i"), byId: byId };
  }
  function plain(s) { return String(s || "").replace(/&amp;/g, "&").replace(/[‘’]/g, "'").replace(/[–—]/g, "-").replace(/<[^>]+>/g, " "); }
  function features(q, L) {
    var S = plain(q.q), A = plain(Array.isArray(q.a) ? q.a.join("; ") : q.a), Wo = (q.w || []).map(plain), all = S + " | " + A + " | " + Wo.join(" | ");
    var dNames = (q.d && L.byId[q.d]) || [], dKey = false; if (q.d && L.byId[q.d]) dKey = L.byId[q.d].some(function (n) { return new RegExp("(^|[^a-z0-9])" + esc(n) + "(?![a-z0-9])", "i").test(all); });
    var ansDrug = function (s) { return L.strong.test(s) || L.words.test(s) || DOSE.test(s) || ROUTE.test(s) || MECH.test(s); };
    var stemTaking = /\b(taking|takes|took|taken|receiving|receives|received|on|started|starting|starts|prescribed|given|gave|ordered|due|uses|using|used|after|swallowed|ingested|overdosed? on|administer(ed|ing)?)\s+(\w+\s+){0,2}/i;
    var takingDrug = false; if (stemTaking.test(S)) { var m, re = /\b(taking|takes|took|taken|receiving|receives|received|on|started|starting|starts|prescribed|given|gave|ordered|due|uses|using|used|after|swallowed|ingested|overdosed? on|administer(?:ed|ing)?)\s+((?:\w+\s+){0,2}[\w\-]+)/ig; while ((m = re.exec(S))) { if (L.strong.test(m[2]) || L.words.test(m[2]) || dNames.some(function (n) { return m[2].toLowerCase().indexOf(n) >= 0; }) || (q.d && L.weak.test(m[2]))) { takingDrug = true; break; } re.lastIndex = m.index + m[1].length; } }
    return {
      S: S, A: A,
      stemStrong: L.strong.test(S), stemWord: L.words.test(S), ansStrong: L.strong.test(A), ansWord: L.words.test(A), optStrong: Wo.some(function (w) { return L.strong.test(w); }),
      optDrugN: Wo.filter(ansDrug).length, ansDrug: ansDrug(A), dKey: dKey, hasD: !!q.d,
      stemClass: CLASSW.test(S), ordered: /^\s*1\.\s/.test(A), ansStrict: L.strong.test(A) || CLASSW.test(A) || DOSEAMT.test(A) || (STRONGFOCUS.test(S) && MECH.test(A)),
      stemDose: DOSE.test(S), ansDose: DOSE.test(A), ansFocus: !!q.d && /toxicity|toxic effect|side effect|adverse|interaction|withdrawal|overdose/i.test(A),
      focus: FOCUS.test(S) || takingDrug, strongFocus: STRONGFOCUS.test(S), math: MATH.test(S) && (NUMANS.test(A) || DOSE.test(A)), scen: SCEN.test(S) || !!q.story, takingDrug: takingDrug
    };
  }
  function classify(q, L) {
    var f = features(q, L), why = [];
    var anyDrug = f.stemDose || f.ansDose || f.ansFocus || f.stemStrong || f.ansStrong || f.optStrong || f.stemWord || f.ansWord || f.focus || f.math || f.dKey;
    var nonDrug = false, pureDrug = false;
    if (!anyDrug) { nonDrug = true; why.push("no drug name, drug word, focus or math anywhere"); }
    else if (f.scen && !f.focus && !f.math && !f.stemStrong && !f.stemWord && !f.stemDose && !f.dKey && !f.ansDrug && f.optDrugN === 0) { nonDrug = true; why.push("patient scenario, no pharmacology focus, answer and options hold no drug content"); }
    if (/close[sd]? the loop|closed-loop|read(s|ing)? back|repl(y|ies)/i.test(f.S)) { /* communication items stay on Board */ }
    else if (f.math) { pureDrug = true; why.push("medication math with a number answer"); }
    else if (!f.scen && !f.ordered && (f.stemStrong || f.stemClass || f.focus) && f.ansStrict) { pureDrug = true; why.push("no patient scenario, drug stem and drug-specific answer"); }
    else if (!f.scen && !f.ordered && f.stemStrong && !SAFETY.test(f.S + " " + f.A)) { pureDrug = true; why.push("no patient scenario, the stem asks about a named drug"); }
    else if (f.ordered && ADMIN.test(f.S) && /\b(giv(e|es|ing)|administer\w*|draw(s|ing)? up|instill\w*|inject\w*|uses?|using|apply\w*|how to use|weight-based drip)\b/i.test(f.S) && !SAFETY.test(f.S)) { pureDrug = true; why.push("steps for giving a medication (route and administration)"); }
    else if (f.scen && CHOICE.test(f.S) && f.ansStrict) { pureDrug = true; why.push("asks which drug or agent (drug of choice), with a drug answer"); }
    else if (f.scen && f.stemStrong && f.focus && !SAFETY.test(f.S + " " + f.A)) { pureDrug = true; why.push("patient scenario built around a named drug the patient takes or receives, or its effects, dose or teaching"); }
    else if (f.scen && f.strongFocus && f.ansStrict) { pureDrug = true; why.push("scenario that asks for a mechanism, antidote or drug class"); }
    if (pureDrug && nonDrug) { nonDrug = false; why.push("(pure-drug wins over the non-drug flag)"); }   /* e.g. "steps for a weight-based drip" names no drug but is medication math */
    return { nonDrug: nonDrug, pureDrug: pureDrug, why: why.join("; "), f: f };
  }
  var API = { build: build, classify: classify, features: features };
  if (typeof module !== "undefined" && module.exports) module.exports = API; else root.DECKCLS = API;
})(typeof window !== "undefined" ? window : this);
