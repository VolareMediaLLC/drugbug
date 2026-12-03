/* Scope of practice (Dec 3 2026). Every track studies what that licence really does, and nothing above it.
   EMT is BLS: no 12-lead reading, rhythm naming, IV/IO, advanced airways, needle decompression or ACLS drugs. CNA does not give or dose medicines.
   LVN/LPN does not push IV cardiac drugs or start blood. Pharmacy technicians do not choose therapy or counsel.
   Anything that crosses a line is moved UP to the scope that owns it (EMT to Paramedic, CNA to LVN, LVN to RN, Pharm Tech to Pharmacy School).
   Same file runs in the app and in node (scripts/test-scope.js). Rules read the question and its keyed answer, never the explanation. */
var SCOPE = (function () {
  var EMT = /12[- ]lead|\bekg\b|\becg\b|st[- ]elevation|st[- ]depression|\bqrs\b|p wave|t wave|\bleads? v\d|atrial fibrillation|atrial flutter|ventricular tachycardia|\bsvt\b|supraventricular|heart block|av block|torsades|junctional|sinus (brady|tachy)|asystole|\bpea\b|arrhythmia|rhythm interpret|\bintraosseous\b|\bio (access|line)|\biv (drip|infusion|push|access|line|start|site)|\bdrip\b|intubat|endotracheal|supraglottic|king airway|igel|cricothyr|needle decompress|\brsi\b|rapid sequence|amiodarone|lidocaine|adenosine|atropine|vasopressin|norepinephrine|dopamine|dobutamine|ketamine|midazolam|diazepam|lorazepam|ondansetron|\bd50\b|d10\b|dextrose|magnesium sulfate|calcium chloride|sodium bicarbonate|diltiazem|etomidate|succinylcholine|rocuronium|propofol|cardioversion|transcutaneous|\bpacing\b|\bacls\b|\bpals\b|capnograph|central line|vasopressor/i;
  var EMT_KEEP = /12[- ]lead ecg is not available|which medication is outside the emt scope/i;   /* these teach where EMT scope ENDS, so they stay */
  var CNA = /\b(administer|dosage|mcg|titrat|inject|prescrib|mechanism|diagnos|contraindicat|therapeutic|pharmacolog)\w*|\b\d+ ?mg\b/i;
  var CNA_KEEP = /\b(report|reports|nurse|observe|observes|notice)\b/i;   /* observing and reporting a change in someone who takes a medicine is the CNA job */
  var LVN = /iv push|push.{0,20}\biv\b|initial (nursing )?care plan|vasopressor|titrat|central line|\bpicc\b|\btpn\b|total parenteral|\bdrip\b|\bacls\b|start(ing)? (a |the )?(blood )?transfusion/i;
  var LVN_KEEP = /question the order|decline|outside|notify|report/i;
  var PT = /first-line|therapy of choice|which (drug|therapy|regimen) (is|would)|drug interaction|mechanism of action|counsel the patient|counseling point|renal dose|dose adjust|therapeutic drug monitor/i;
  var MOVE = { emt: "paramedic", cna: "lvn", lvn: "rn", pharmtech: "pharmschool" };
  var RULE = { emt: EMT, cna: CNA, lvn: LVN, pharmtech: PT }, KEEP = { emt: EMT_KEEP, cna: CNA_KEEP, lvn: LVN_KEEP };
  function text(q) { return String((q.q || q.stem || "") + " " + (q.a || "")); }
  /* the scope a question belongs in: its own level if it is in scope, else the higher one */
  function ownerOf(q) {
    var lv = q && q.lv; if (!MOVE[lv]) return lv;
    var t = text(q); if (RULE[lv].test(t) && !(KEEP[lv] && KEEP[lv].test(t))) return MOVE[lv];
    return lv;
  }
  /* a call (several steps) moves up when two or more steps cross the line */
  function callOwner(c) {
    if (!c || !MOVE[c.lv]) return c && c.lv;
    var n = (c.steps || []).filter(function (s) { var t = text(s); return RULE[c.lv].test(t) && !(KEEP[c.lv] && KEEP[c.lv].test(t)); }).length;
    return n >= 2 ? MOVE[c.lv] : c.lv;
  }
  /* Critical Calls lessons for BLS readers (EMT, AEMT): the sections and lines that are 12-lead or ALS work are left out, and a short BLS version stands in */
  var BLS_HIDE = { stemi: ["Location and what it means", "STEMI equivalents and danger patterns", "Fibrinolytic contraindications to know"] };
  var BLS_LINE = /12[- ]lead|IV access|vasopressor|norepinephrine|blood cultures|Sgarbossa|V4R|reciprocal|end-tidal|capnograph|prehospital antibiotics|antecubital/i;
  var BLS_SWAP = {
    stemi: [["What an EMT does for a heart attack", ["Recognize it by the story: chest pressure or pain that spreads to the arm, jaw or back, sweating, nausea, shortness of breath. Women, older adults and people with diabetes often have quieter signs.", "EMTs do not read 12-leads. Your job is the history, vital signs, aspirin, oxygen only if needed, calm positioning, and a fast call to ALS or a pre-notification.", "Give chewed aspirin unless allergic or bleeding. Help the patient with their own nitroglycerin only if your protocol allows and the systolic pressure is high enough.", "Pads on early: ventricular fibrillation is most common in the first hours. Be ready with the AED.", "Know your destination protocol: a PCI center is the goal, and ALS crews usually acquire and send the 12-lead."]]],
    sepsis: [["What an EMT does for suspected sepsis", ["Look for a suspected infection plus poor perfusion: confusion, fast breathing, low blood pressure, hot or mottled skin.", "Oxygen to keep SpO2 in range, position of comfort or flat if weak, check a glucose, keep the patient warm.", "Call for ALS early, pre-notify the hospital with a sepsis alert, and transport without delay.", "Fluids, drugs and antibiotics are ALS and hospital tasks."]]],
    rosc: [["After the pulse comes back (BLS)", ["Keep the AED pads on and recheck the pulse often: re-arrest is common.", "Support the airway and ventilate about 10 breaths per minute. Do not over-ventilate.", "Give oxygen to keep SpO2 92 to 98 percent where your protocol allows.", "Keep the patient warm and flat, treat any obvious cause such as low glucose, and transport with ALS.", "The 12-lead, blood pressure drugs and temperature care are ALS and hospital work."]]]
  };
  function callSections(C, bls) {
    if (!bls) return C.sec;
    var hide = BLS_HIDE[C.id] || [], out = C.sec.filter(function (s) { return hide.indexOf(s[0]) < 0; }).map(function (s) { return [s[0], s[1].filter(function (l) { return !BLS_LINE.test(l); })]; }).filter(function (s) { return s[1].length; });
    if (BLS_SWAP[C.id]) { var sw = BLS_SWAP[C.id]; out = (C.id === "stemi" ? sw.concat(out.filter(function (s) { return s[0] === "Recognize it" ? false : true; })) : C.id === "rosc" ? sw : out.filter(function (s) { return s[0] !== "Field care"; }).concat(sw)); }
    return out;
  }
  var CALLQ_BLS_OUT = /12[- ]lead|ekg|ecg|st elevation|vasopressor|norepinephrine|intubat|iv access/i;
  function callQOk(q, bls) { if (!bls) return true; if (q.lv && q.lv !== "emt") return false; return !CALLQ_BLS_OUT.test(String(q.q || "") + " " + String(q.a || "")); }
  return { move: MOVE, rule: RULE, ownerOf: ownerOf, callOwner: callOwner, callSections: callSections, callQOk: callQOk };
})();
if (typeof module !== "undefined") module.exports = SCOPE;
