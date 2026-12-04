/* Animal Toxins antidotes (claude/toxins, Dec 3 2026).
   The antivenom and antidote cards the Animal Toxins section links to almost all exist already in data.js under their own ids,
   so they are NOT duplicated here. DB.TOX_ANTIDOTE maps each short antidote id used by the toxin entries to the existing card id.
   The one card that did not exist (Lonomia antivenom) is added below in the same DB.add format, education only, no doses. */
DB.TOX_ANTIDOTE = {
  "crofab": "crotalidae-polyvalent-immune-fab",
  "anavip": "crotalidae-immune-fab2-equine",
  "coral-snake-antivenin": "north-american-coral-snake-antivenin",
  "black-widow-antivenin": "black-widow-spider-antivenin",
  "redback-antivenom": "csl-redback-spider-antivenom",
  "anascorp": "centruroides-scorpion-immune-fab2",
  "funnel-web-antivenom": "funnel-web-spider-antivenom",
  "box-jellyfish-antivenom": "csl-box-jellyfish-antivenom",
  "stonefish-antivenom": "stonefish-antivenom",
  "bothrops-polyvalent": "brazilian-antibothropic-serum",
  "african-polyvalent-antivenom": "saimr-polyvalent-snake-antivenom",
  "indian-polyvalent-antivenom": "indian-polyvalent-anti-snake-venom",
  "australian-polyvalent-antivenom": "csl-polyvalent-snake-antivenom",
  "sea-snake-antivenom": "csl-sea-snake-antivenom",
  "boomslang-antivenom": "saimr-boomslang-antivenom",
  "lonomia-antivenom": "lonomia-antivenom",
  "digifab": "digoxin-immune-fab",
  "epinephrine": "epinephrine", "atropine": "atropine", "calcium-gluconate": "calcium-gluconate",
  "mannitol": "mannitol", "diphenhydramine": "diphenhydramine", "famotidine": "famotidine"
};

DB.add("lonomia-antivenom","Lonomia Antivenom (Brazil)","TX AD",`
Anti-Lonomia serum (equine F(ab')2)|Soro Antilonomico (Instituto Butantan, Sao Paulo, Brazil)|SALon, soro antilonomico, Lonomia caterpillar antivenom|Antivenom (NOT FDA APPROVED in the US; licensed in Brazil)|Equine immunoglobulin fragments (F(ab')2) raised against an extract of Lonomia obliqua caterpillar bristles|Not controlled
A Brazilian horse-derived antivenom for the bleeding syndrome caused by touching Lonomia caterpillars. Education only; it is not FDA approved and not available in the US. Availability is regional; use and dosing follow the product insert and a toxicologist.|Horse antibody fragments neutralize the caterpillar toxins that consume clotting factors.|Used in Brazil for Lonomia obliqua contact with laboratory coagulopathy or bleeding.
Equine F(ab')2 fragments neutralize the procoagulant toxins in Lonomia obliqua bristle secretion, including Lopap (a prothrombin activator) and Losac (a factor X activator). Unchecked, these toxins cause a consumptive coagulopathy with low fibrinogen and secondary fibrinolysis, producing hemorrhage and acute kidney injury.|Lonomia obliqua procoagulant toxins|Neutralizing antibody fragment (toxin binder)|Stops further consumption of clotting factors so coagulation can recover; bleeding that has already occurred (for example intracranial hemorrhage) is not reversed.
Lonomia obliqua envenoming with coagulopathy or bleeding (Brazilian product information and Ministry of Health guidance)|Use for other Lonomia species (such as Lonomia achelous in northern South America) relies on cross-reactivity; evidence limited|None in the US|Not applicable (no US indication)
None absolute in product information|Prior reaction to equine serum, asthma, atopy
As with other equine antivenoms, early hypersensitivity reactions (urticaria, flushing, bronchospasm, rarely anaphylaxis) and delayed serum sickness can occur.|None (no FDA label)|Given in hospital with epinephrine (adrenaline) and airway equipment ready. Severity is graded by bleeding and coagulation tests; contact without coagulopathy is usually observed with serial coagulation tests rather than treated.
Not FDA approved; not available in the US. Dose per product insert and a toxicologist; DrugBug does not list doses.|Not FDA approved; not available in the US. Dose per product insert and a toxicologist; DrugBug does not list doses.|Not FDA approved; not available in the US. DrugBug does not list doses.|Not FDA approved; not available in the US. DrugBug does not list doses.|Not FDA approved; not available in the US. DrugBug does not list doses.|Not FDA approved; not available in the US. DrugBug does not list doses.|Not applicable (no labeled dose)|Not applicable (no labeled dose)
IV (Butantan product information)|IV infusion per product information|-|-|-|-|-|-|-|Not listed by DrugBug|Per product insert|Per product insert|Given in a hospital with anaphylaxis treatment available
Coagulation tests improve over hours after antivenom in published Brazilian series; exact timing varies|Not well characterized|Not well characterized|Longer than Fab fragments (F(ab')2)|Proteolytic catabolism|Reticuloendothelial clearance|Not applicable
Itching, urticaria, flushing, fever|Serum sickness (fever, rash, joint pain, lymphadenopathy days to weeks later)|Anaphylaxis (rare)
No known drug interactions|Beta-blockers can blunt the epinephrine response in anaphylaxis|Anticoagulants and antiplatelet agents add to venom-induced bleeding|Not applicable|IM injections in coagulopathic patients are associated with hematoma
Hypotension in anaphylaxis or major bleeding|Tachycardia|-|Hypoxia in anaphylaxis|-|Bronchospasm or airway edema in anaphylaxis|Headache, confusion or focal deficits suggest intracranial hemorrhage|Fever (reaction or serum sickness)|Fibrinogen, PT/INR, aPTT, whole-blood clotting time, platelets, hemoglobin, creatinine, urinalysis for hematuria|Contact site, gums, bruising, hematuria, urine output
Limited data; the envenoming itself threatens the pregnancy|Unknown|Children are envenomed by touching caterpillars on tree trunks; product information covers pediatric use|No specific data|Acute kidney injury is a complication of the envenoming|Not applicable
No known toxic dose|Hypersensitivity reactions|Anaphylaxis or serum sickness|Anaphylaxis is managed with epinephrine and supportive care; serum sickness is typically managed with corticosteroids per references|None|None
Not given by EMS.|Lonomia contact causes immediate burning pain, then hours later bruising, bleeding gums, hematuria and incoagulable blood; intracranial hemorrhage and kidney injury are the main causes of death.|Contact history (caterpillar on a tree trunk in southern Brazil), travel history and baseline coagulation tests are reviewed.|Coagulation tests, bleeding, neurologic status, urine output, renal function and anaphylaxis signs.|The infusion is stopped for an anaphylactic reaction per general antivenom practice.|Treating a traveler's caterpillar sting as a simple skin rash and missing a delayed coagulopathy; checking coagulation tests is the key step.|Anticoagulants (added bleeding), beta-blockers (blunted anaphylaxis treatment)|Lonomia is one of the few caterpillars whose sting can kill, by a delayed bleeding syndrome rather than by local pain.
Not a home medication; a recent dose suggests a treated Lonomia caterpillar contact in Brazil.|Hospital treatment of Lonomia envenoming.|Contact date, travel, and new bleeding, rash, fever or joint pain after treatment are relevant history.|Recurrent bleeding, kidney injury, serum sickness.|Not applicable.
Horse antibody fragments from Brazil against the Lonomia caterpillar's clotting toxins.|Lonomia antivenom (soro antilonomico) is a Butantan equine F(ab')2 product that neutralizes Lopap and Losac, the procoagulant toxins that cause consumptive coagulopathy after Lonomia obliqua contact.|Lonomia caterpillar contact can cause a delayed consumptive coagulopathy with bleeding and kidney injury; antivenom stops factor consumption but does not reverse a hemorrhage already present.|Availability is regional (Brazil); dose per product insert and a toxicologist.|Toxins Lopap (prothrombin activator) and Losac (factor X activator) drive a consumptive coagulopathy with low fibrinogen.|Brazilian antibothropic serum, other equine antivenoms|Brazilian antibothropic serum, Anavip|None
`);
/* list it with the other non-US antivenoms, and keep it off the nurse lists (an exotic, non-FDA product) the way DB.nurseSkip reads DB.MEDIDS */
(function () {
  (DB.GROUPS || []).forEach(function (g) {
    if (g.name === "Antivenoms (International, Not FDA Approved)" && g.ids && g.ids.indexOf("lonomia-antivenom") < 0) { g.ids.push("lonomia-antivenom"); g.list += ",lonomia-antivenom"; }
  });
  if (DB.MEDIDS && DB.MEDIDS.indexOf("lonomia-antivenom") < 0) DB.MEDIDS.push("lonomia-antivenom");
})();
