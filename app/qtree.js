/* Question topic tree (Dec 3 2026). Four levels: body region > organ or system > sub-area > specific condition.
   Rules, not a stored list: a question lands in every node whose words appear in its stem or keyed answer, and in the nodes its
   existing tags (body system, topic, drug group) point to. The same file runs in the app and in node (scripts/test-qtree.js), so the
   counts the test prints are the counts students see. Level 1 also holds cross-system boxes (Dose Math, Toxicology, Everyday Health). */
var QTREE = (function () {
  /* [id, parent, name, words (regex source), tag hints] ; tag hints: { sys: [...], topic: /regex/ } */
  var N = [
    ["head", "", "Head", ""],
    ["brain", "head", "Brain & Neuro", "stroke|cva|\\btia\\b|seizure|epilep|brain|intracranial|\\bgcs\\b|dementia|alzheimer|parkinson|migraine|neuropath|delirium|cerebral|concussion|neurolog|psych|depress|anxiety|schizo|bipolar|antipsychotic|antidepress|\\bssri|benzodiazepine|lithium|adhd", { sys: ["neuro", "psych", "c:neuro", "c:psych"] }],
    ["stroke", "brain", "Stroke & TIA", "stroke|cva|\\btia\\b|alteplase|\\btpa\\b|cincinnati|\\bface droop|thrombectomy|\\blvo\\b|\\bnihss", { sys: ["c:neuro"], topic: "stroke" }],
    ["stroke4", "stroke", "Stroke", "stroke|cva|alteplase|\\btpa\\b|cincinnati"],
    ["seiz", "brain", "Seizures", "seizure|epilep|status epilepticus|phenytoin|levetiracetam|valpro|carbamazepine|lamotrigine|febrile seiz|antiepileptic|anticonvulsant", {}],
    ["seiz4", "seiz", "Status Epilepticus", "status epilepticus|seizure"],
    ["headtr", "brain", "Head Injury", "head injury|\\btbi\\b|traumatic brain|intracranial|herniation|cushing|concussion|skull|epidural|subdural|\\bgcs\\b|glasgow", {}],
    ["dem", "brain", "Dementia & Parkinson", "dementia|alzheimer|donepezil|memantine|parkinson|levodopa|carbidopa|tremor|rivastigmine|\\bpd\\b", {}],
    ["mh", "brain", "Mental Health", "psych|depress|anxiety|schizo|bipolar|antipsychotic|antidepress|\\bssri|\\bsnri|benzodiazepine|lithium|mania|suicid|\\badhd|haloperidol|olanzapine|quetiapine|sertraline|fluoxetine|lorazepam|serotonin syndrome|neuroleptic", { sys: ["psych", "c:psych"] }],
    ["dep4", "mh", "Depression", "depress|antidepress|\\bssri|\\bsnri|sertraline|fluoxetine"],
    ["neck", "", "Neck", ""],
    ["airway", "neck", "Airway & Neck", "airway|intubat|laryn|trache|epiglott|stridor|cricothyr|\\bett\\b|cervical|c-spine|neck|pharyn|\\bnpa\\b|\\bopa\\b|rapid sequence|\\brsi\\b", { sys: ["airway", "c:airway", "c:rsi"] }],
    ["upair", "airway", "Upper Airway", "airway|intubat|laryn|trache|epiglott|stridor|cricothyr|\\bett\\b|pharyn|\\bnpa\\b|\\bopa\\b|rapid sequence|\\brsi\\b", {}],
    ["neckt", "airway", "Neck & Spine Injury", "cervical|c-spine|neck|spinal|spine|collar|immobiliz|backboard", {}],
    ["trunk", "", "Trunk", ""],
    ["heart", "trunk", "Heart", "heart|cardiac|cardio|myocard|angina|coronary|atri|ventric|\\bekg\\b|\\becg\\b|arrhythm|nitroglycerin|amiodarone|adenosine|digoxin|beta[- ]?block|ace inhibitor|\\barb\\b|statin|anticoag|antiplatelet|aspirin|heparin|hypertens|blood pressure|vasopress|\\bchf\\b|aort|valve|pericard|cpr|acls|defibrill", { sys: ["cardio", "c:acs", "c:htn", "c:acls"] }],
    ["chambers", "heart", "Heart Chambers", "atrium|atria|atrial|ventricle|ventricular wall|left ventric|right ventric|\\bchamber|septum|septal|apex of the heart|\\blv\\b|\\brv\\b|\\bla\\b|\\bra\\b|ejection fraction|preload|afterload|cardiac output|stroke volume", { topic: "chamber" }],
    ["valves", "heart", "Heart Valves", "valve|mitral|tricuspid|pulmonic|aortic stenosis|regurgitation|murmur|papillary|chordae|endocarditis|s1\\b|s2\\b|\\bs3\\b|\\bs4\\b", {}],
    ["vessels", "heart", "Major Arteries & Veins", "aorta|aortic|vena cava|carotid|jugular|femoral|pulmonary artery|pulmonary vein|subclavian|brachial|radial artery|popliteal|dorsalis pedis|iliac|artery|arteries|veins|venous|\\bdvt\\b|varic|aneurysm|dissection", {}],
    ["coron", "heart", "Coronary Circulation", "coronary|\\blad\\b|left anterior descending|circumflex|right coronary|\\brca\\b|collateral|infarct|stemi|nstemi|angina|nitroglycerin|troponin|\\bacs\\b|chest pain|myocardial infarction", { sys: ["c:acs"] }],
    ["acs4", "coron", "Acute Coronary Syndrome", "\\bacs\\b|stemi|nstemi|angina|myocardial infarction|chest pain|troponin|nitroglycerin|clopidogrel|ticagrelor|aspirin"],
    ["cond", "heart", "Conduction System", "sa node|sinoatrial|av node|atrioventricular|purkinje|bundle of his|bundle branch|conduction|\\bpr interval|\\bqrs|depolariz|repolariz|pacemaker cell", {}],
    ["ekg", "heart", "EKG & Rhythms", "\\bekg\\b|\\becg\\b|rhythm|fibrillation|flutter|tachycardia|bradycardia|asystole|\\bpea\\b|torsades|heart block|\\bsvt\\b|\\bvf\\b|v-?fib|v-?tach|defibrill|cardiover|pacing|\\bqrs|st elevation|st[- ]segment|\\bqtc?\\b|p wave|t wave|12[- ]lead|telemetry|arrhythm|sinus|adenosine|amiodarone|lidocaine|atropine", { sys: ["c:acls"], topic: "rate and conduction|qt prolongation|digoxin" }],
    ["arrest", "heart", "Cardiac Arrest & ACLS", "cardiac arrest|\\bcpr\\b|\\brosc\\b|\\bacls\\b|compression|defibrill|epinephrine|post-?arrest|code blue|resuscitat", { sys: ["c:acls"], topic: "acls" }],
    ["hfbp", "heart", "Heart Failure & Blood Pressure", "heart failure|\\bchf\\b|cardiomyopath|hypertens|blood pressure|antihypertens|diuretic|furosemide|lisinopril|metoprolol|amlodipine|spironolactone|hypotens|ejection fraction|\\bace inhibitor|\\barb\\b|beta[- ]?block", { sys: ["c:htn"] }],
    ["chf4", "hfbp", "Heart Failure (CHF)", "heart failure|\\bchf\\b|cardiomyopath|ejection fraction|furosemide|bnp"],
    ["htn4", "hfbp", "Hypertension", "hypertens|antihypertens|blood pressure|lisinopril|amlodipine|hydrochlorothiazide"],
    ["clot", "heart", "Clots & Blood Thinners", "anticoag|heparin|warfarin|\\binr\\b|enoxaparin|apixaban|rivaroxaban|\\bdoac\\b|\\bdvt\\b|embol|thromb|antiplatelet|clopidogrel|bleeding risk|protamine|vitamin k", {}],
    ["lungs", "trunk", "Lungs", "lung|pulmon|respirat|breath|airway|asthma|copd|pneumo|bronch|albuterol|oxygen|ventilat|\\bspo2|hypox|wheez|nebuli|dyspnea|apnea|\\bcpap|\\bbipap|inhal", { sys: ["resp", "c:airway"] }],
    ["lsound", "lungs", "Lung Sounds", "wheez|crackle|\\brales|rhonch|stridor|breath sounds|diminished|auscultat|silent chest|pleural rub|egophony|lung sounds", { topic: "lung sounds" }],
    ["ldis", "lungs", "Lung Diseases", "asthma|copd|emphysema|chronic bronchitis|pneumonia|pulmonary embol|tubercul|cystic fibrosis|bronchiolitis|croup|\\bpe\\b|albuterol|ipratropium|tiotropium|inhaler|theophylline|montelukast|steroid inhal", {}],
    ["asthma4", "ldis", "Asthma", "asthma|albuterol|wheez|montelukast|bronchospasm"],
    ["copd4", "ldis", "COPD", "copd|emphysema|chronic bronchitis|ipratropium|tiotropium"],
    ["pna4", "ldis", "Pneumonia", "pneumonia|consolidation"],
    ["pe4", "ldis", "Pulmonary Embolism", "pulmonary embol|\\bpe\\b|d-dimer|wells score|\\bvq\\b"],
    ["lcond", "lungs", "Lung Conditions", "pulmonary edema|\\bards\\b|respiratory failure|respiratory distress|hypox|hypercap|apnea|aspiration|oxygen|ventilat|\\bcpap|\\bbipap|\\bspo2|dyspnea|cyanosis|intubat", {}],
    ["ltrauma", "lungs", "Trauma to Lungs", "pneumothorax|hemothorax|flail|pulmonary contusion|tension pneumo|chest trauma|rib fractur|sucking chest|chest tube|needle decompression|thoracic", { topic: "lung trauma|pneumothorax" }],
    ["ptx4", "ltrauma", "Pneumothorax", "pneumothorax|tension pneumo|needle decompression|chest tube"],
    ["flail4", "ltrauma", "Flail Chest & Contusion", "flail|pulmonary contusion|rib fractur|hemothorax"],
    ["gi", "trunk", "Stomach & GI", "stomach|gastr|\\bgi\\b|bowel|intestin|colon|liver|hepat|pancrea|gallbladder|appendic|abdomen|abdominal|nausea|vomit|ulcer|reflux|\\bgerd\\b|diarrhea|constipat|ondansetron|\\bppi\\b|omeprazole|cirrhosis|esophag|laxative|antiemetic|bile", { sys: ["gi", "c:gi"] }],
    ["quad", "gi", "Stomach Quadrants", "quadrant|\\bruq\\b|\\bluq\\b|\\brlq\\b|\\bllq\\b|epigastr|mcburney|appendic|gallbladder|cholecyst|abdominal pain|abdomen|spleen|\\bliver\\b", { topic: "quadrant" }],
    ["gimed", "gi", "GI Medicines", "antiemetic|ondansetron|\\bppi\\b|omeprazole|pantoprazole|famotidine|antacid|laxative|loperamide|metoclopramide|promethazine|sucralfate|lactulose|nausea|reflux|\\bgerd\\b|ulcer", {}],
    ["liver", "gi", "Liver & Pancreas", "liver|hepat|pancrea|cirrhosis|bilirubin|jaundice|ascites|varice|lactulose|\\bast\\b|\\balt\\b|lipase|acetaminophen overdose", {}],
    ["gib", "gi", "GI Bleeding & Infection", "gi bleed|melena|hematemesis|varice|diarrhea|c\\.? diff|clostridi|gastroenteritis|dehydrat|dysentery", {}],
    ["kid", "trunk", "Kidneys & Electrolytes", "kidney|renal|creatinine|\\bgfr\\b|dialysis|electrolyte|potassium|hyperkal|hypokal|sodium|hypernat|hyponat|calcium|magnesium|phosph|\\bbun\\b|nephro|urine|urinary|diuretic|acidosis|alkalosis|fluid", { sys: ["renal", "c:lytes", "c:fluids"] }],
    ["kdis", "kid", "Kidney Disease", "kidney|renal|creatinine|\\bgfr\\b|dialysis|\\baki\\b|\\bckd\\b|nephro|renal dosing|nephrotox|urine output|oliguria|urinary tract|\\buti\\b|bph|kidney stone", {}],
    ["aki4", "kdis", "Kidney Injury (AKI/CKD)", "\\baki\\b|\\bckd\\b|acute kidney|chronic kidney|nephrotox|creatinine|\\bgfr\\b|dialysis"],
    ["lyte", "kid", "Electrolytes", "electrolyte|potassium|hyperkal|hypokal|sodium|hypernat|hyponat|calcium|magnesium|phosph|chloride|bicarbonate", { sys: ["c:lytes"] }],
    ["k4", "lyte", "Potassium", "potassium|hyperkal|hypokal"],
    ["na4", "lyte", "Sodium", "sodium|hypernat|hyponat|siadh|hypertonic|saline"],
    ["fluid", "kid", "Fluids & Acid-Base", "fluid|saline|lactated|ringer|acidosis|alkalosis|\\babg\\b|bicarbonate|dehydrat|dextrose|\\biv fluid|crystalloid|colloid|bolus", { sys: ["c:fluids"] }],
    ["blood", "trunk", "Blood & Immune", "blood|anemia|hemoglobin|platelet|transfus|coagul|bleeding|hemorrhag|immun|allerg|anaphyla|sepsis|septic|infect|antibiotic|bacteri|virus|viral|fung|vaccin|\\bhiv\\b|leukem|lymph|transplant|autoimmun", { sys: ["blood", "immune", "infect", "c:sepsis", "c:allergy"] }],
    ["anemia", "blood", "Anemia & Bleeding", "anemia|hemoglobin|hematocrit|iron|b12|folate|bleeding|hemorrhag|transfus|platelet|coagul|hemophil|\\bitp\\b|tranexamic|sickle", { sys: ["blood"] }],
    ["inf", "blood", "Infection & Antibiotics", "infect|antibiotic|antimicrob|bacteri|virus|viral|antiviral|fung|antifungal|sepsis|septic|penicillin|cephalosporin|vancomycin|culture|mrsa|\\bhiv\\b|tubercul|vaccin|meningitis|cellulitis|\\buti\\b", { sys: ["infect", "c:sepsis"] }],
    ["sepsis4", "inf", "Sepsis", "sepsis|septic|\\bsirs\\b|lactate|qsofa|source control"],
    ["allergy", "blood", "Allergy & Anaphylaxis", "anaphyla|allerg|antihistamine|diphenhydramine|epipen|auto-?injector|angioedema|urticaria|hives|hypersensitiv", { sys: ["c:allergy"] }],
    ["endo", "trunk", "Endocrine", "diabet|insulin|thyroid|adrenal|pituitary|parathyroid|hormone|cortisol|steroid|glucose|endocrin|\\ba1c\\b|dka|\\bhhs\\b|hypoglyc|hyperglyc|metformin|levothyrox|addison|cushing|testosterone|estrogen", { sys: ["endo", "c:endo"] }],
    ["thy", "endo", "Thyroid & Parathyroid", "thyroid|levothyrox|methimazole|propylthiouracil|\\bptu\\b|myxedema|graves|hashimoto|parathyroid|goiter|thyroid storm|hypercalc|hypocalc|\\bpth\\b", { topic: "thyroid" }],
    ["adr", "endo", "Adrenal & Pituitary", "adrenal|addison|cushing|cortisol|hydrocortisone|pituitary|siadh|diabetes insipidus|vasopressin|acromegal|prolactin|\\bacth\\b|pheochromocytoma|fludrocortisone|growth hormone", {}],
    ["dm", "endo", "Diabetes & Insulin", "diabet|insulin|\\bdka\\b|\\bhhs\\b|hypoglyc|hyperglyc|metformin|glucose|\\ba1c\\b|sglt2|glp-?1|sulfonylurea|glipizide|glargine|lispro|\\bglucagon|dextrose|sliding scale|ketoacid", { topic: "diabetes" }],
    ["dm4", "dm", "Diabetes", "diabet|\\bdka\\b|\\bhhs\\b|metformin|\\ba1c\\b|hyperglyc|sglt2|glp-?1"],
    ["hormed", "endo", "Hormone Medicines", "hormone|estrogen|testosterone|progest|contracepti|levothyrox|prednisone|prednisolone|dexamethasone|hydrocortisone|corticosteroid|oxytocin|anabolic|growth hormone", {}],
    ["ext", "", "Extremities", ""],
    ["bone", "ext", "Bones & MSK", "bone|fractur|osteo|skeletal|musculoskeletal|joint|arthritis|gout|spine|spinal|vertebra|femur|femoral|tibia|humerus|pelvi|splint|dislocat|sprain|tendon|ligament|muscle|myalgia|rhabdo|cartilage|skeleton|compartment|limb|extremit|amputat|traction", { sys: ["bone"] }],
    ["fract", "bone", "Fractures & Joints", "fractur|dislocat|splint|joint|sprain|compartment|traction|femur|femoral|tibia|humerus|pelvic|pelvis|clavicle|radius|ulna|hip|knee|shoulder|ankle|amputat|extremit|limb|immobiliz|cast|reduction", { topic: "fractur" }],
    ["fx4", "fract", "Fractures", "fractur|femur|pelvic|splint|traction|compartment|open fracture"],
    ["mbone", "bone", "Major Bones", "femur|tibia|fibula|humerus|radius|ulna|clavicle|scapula|sternum|\\bribs?\\b|skull|cranium|mandible|vertebra|sacrum|coccyx|patella|pelvis|bone marrow|long bone|periosteum|osteoblast|osteoclast|bone density|\\bbones\\b", { topic: "major bones" }],
    ["bdis", "bone", "Bone & Joint Disease", "osteopor|bisphosph|alendronate|gout|allopurinol|colchicine|arthritis|osteoarth|rheumatoid|methotrexate|\\bdmard|lupus|osteomyel|paget|fibromyalg|uric acid|denosumab|calcium and vitamin d|\\bdexa\\b|joint pain", {}],
    ["osp4", "bdis", "Osteoporosis", "osteopor|bisphosph|alendronate|denosumab|\\bdexa\\b|bone density"],
    ["gout4", "bdis", "Gout & Arthritis", "gout|allopurinol|colchicine|uric acid|arthritis|osteoarth|rheumatoid|methotrexate"],
    ["musc", "bone", "Muscles & Relaxants", "muscle|myalgia|rhabdo|relaxant|cyclobenzaprine|baclofen|tizanidine|methocarbamol|spasm|tendon|ligament|strain|neuromuscular|myasthen|dantrolene|malignant hyperthermia|succinylcholine|rocuronium", { topic: "muscle relaxants" }],
    ["math", "", "Dose Math", "calculat|mg\\/kg|ml\\/hr|\\bml per hour|drip rate|dosage|how many (ml|mg|tablets|capsules)|infusion rate|mcg\\/kg\\/min|\\bgtt|drop factor|convert|conversion|\\bkg\\b.*\\blb\\b|\\blb\\b.*\\bkg\\b|concentration|how much|volume to|weight-?based|titrat|units\\/kg|mg\\/min|mcg\\/min", { topic: "dosage calculation|iv drip rate math|pediatric weight-based|math" }],
    ["conv", "math", "Weight & Unit Conversion", "convert|conversion|\\bkg\\b|\\blb\\b|pounds|kilogram|\\bmcg\\b.*\\bmg\\b|teaspoon|tablespoon|ounce|millilit|\\bcc\\b|units"],
    ["vol", "math", "Volume & Concentration", "concentration|how many ml|volume|mg\\/ml|supplied as|dilut|reconstitut|how many tablets|how many capsules|\\bml\\b.*\\bgive|\\bpercent solution|% solution"],
    ["drip", "math", "Drip Rates", "drip rate|ml\\/hr|\\bml per hour|\\bgtt|drop factor|infusion rate|pump|over \\d+ (min|hour)|\\bml\\/min"],
    ["wbd", "math", "Weight-Based Dosing", "mg\\/kg|mcg\\/kg|weight-?based|units\\/kg|\\bkg\\b.*\\bdose|\\bdose.*\\bkg\\b|pediatric dose|titrat|mcg\\/kg\\/min"],
    ["tox", "", "Toxicology", "toxic|poison|overdose|antidote|naloxone|acetylcysteine|charcoal|withdrawal|toxidrome|chelat|digoxin toxic|salicylate|acetaminophen overdose|opioid overdose|flumazenil|methylene blue|hydroxocobalamin|cyanide|organophosph|physostigmine|fomepizole|ingestion", { sys: ["tox", "c:tox"] }],
    ["antid", "tox", "Overdose & Antidotes", "overdose|antidote|naloxone|acetylcysteine|charcoal|flumazenil|methylene blue|hydroxocobalamin|fomepizole|physostigmine|pralidoxime|digoxin immune|glucagon|calcium chloride|sodium bicarbonate|lipid emulsion|ingestion|toxic dose|reversal agent|reversal", {}],
    ["toxd", "tox", "Toxidromes & Withdrawal", "toxidrome|withdrawal|anticholinergic|cholinergic|sympathomimetic|serotonin syndrome|neuroleptic malignant|opioid toxidrome|sedative|alcohol withdrawal|delirium tremens|\\bciwa|cyanide|carbon monoxide|organophosph|salicylate", {}],
    ["every", "", "Everyday Health & Supplements", "vitamin|supplement|probiotic|over-the-counter|\\botc\\b|herbal|multivitamin|melatonin|fish oil|omega|magnesium supplement|zinc|elderberry|echinacea|turmeric|creatine|protein powder|caffeine|cold medicine|cough|antacid|ibuprofen|acetaminophen|tylenol|advil|aspirin|loratadine|cetirizine|diphenhydramine|pseudoephedrine", { sys: [], lv: ["gen"] }],
    ["evpain", "every", "Pain & Fever Relievers", "acetaminophen|tylenol|ibuprofen|advil|motrin|naproxen|aleve|aspirin|fever|headache|pain reliever|nsaid", {}],
    ["evcold", "every", "Cold, Cough & Allergy", "cold|cough|allerg|loratadine|cetirizine|diphenhydramine|pseudoephedrine|phenylephrine|dextromethorphan|guaifenesin|decongestant|antihistamine|nasal spray|sinus|sore throat|lozenge", {}],
    ["evgi", "every", "Stomach & Digestion (OTC)", "antacid|heartburn|reflux|laxative|diarrhea|constipat|loperamide|imodium|famotidine|pepcid|tums|simethicone|bismuth|pepto|fiber|nausea|upset stomach|probiotic", {}],
    ["evvit", "every", "Vitamins & Minerals", "vitamin|mineral|iron|zinc|folate|folic|b12|calcium|magnesium|potassium|multivitamin|deficien|biotin|selenium", {}],
    ["evsupp", "every", "Supplements & Probiotics", "supplement|herbal|probiotic|melatonin|fish oil|omega|creatine|turmeric|elderberry|echinacea|ginger|garlic|st\\.? john|ashwagandha|collagen|protein|caffeine", {}],
    ["evsafe", "every", "Safe Use & Interactions", "interact|safe|expire|label|storage|child|pregnan|grapefruit|alcohol|blood thinner|ask a pharmacist|ask your doctor|side effect|too much|double|overdose|dose on the label", {}]
  ];

  /* synonym groups for the search bar: [label, words the question text can use, other names a student might type] */
  var ALIAS = [
    ["Brain injury (TBI)", "traumatic brain|\\btbi\\b|brain injur|head injur|head trauma|head trauma|concussion|intracranial|subdural|epidural|cerebral contusion|diffuse axonal|skull fractur|cushing", ["brain injury", "brain injuries", "tbi", "traumatic brain injury", "head trauma", "head injury", "head injuries", "concussion", "skull fracture", "neuro trauma"]],
    ["Heart valves", "valve|mitral|tricuspid|pulmonic|aortic stenosis|aortic regurg|aortic valve|regurgitation|murmur|papillary|chordae|endocarditis", ["heart valves", "heart valve", "valves", "mitral", "mitral valve", "aortic valve", "aortic", "tricuspid", "pulmonic", "murmur", "murmurs", "stenosis", "regurgitation"]],
    ["Patella & knee", "patella|patellar|kneecap|knee|\\bacl\\b|\\bmcl\\b|meniscus|menisci|quadriceps tendon", ["patella", "kneecap", "knee", "knees", "acl", "mcl", "meniscus", "patellar"]],
    ["Femur & hip", "femur|femoral|hip fractur|hip dislocation|femoral neck|acetabul|hip", ["femur", "femoral", "hip", "hip fracture", "thigh"]],
    ["Cranial nerves", "cranial nerve|olfactory nerve|optic nerve|oculomotor|trochlear|trigeminal|abducens|facial nerve|vestibulocochlear|glossopharyngeal|vagus|accessory nerve|hypoglossal|bell palsy|bell.s palsy", ["cranial nerves", "cranial nerve", "vagus", "facial nerve", "optic nerve", "trigeminal", "bell palsy"]],
    ["Spinal cord & spine", "spinal cord|spinal|spine|vertebra|cervical|lumbar|thoracic spine|sacrum|neurogenic shock|cauda equina|disc herniat|c-spine", ["spine", "spinal cord", "vertebra", "vertebrae", "neurogenic shock", "c-spine", "back"]],
    ["Brain anatomy", "frontal lobe|temporal lobe|parietal lobe|occipital lobe|cerebell|brainstem|brain stem|medulla|pons|midbrain|hypothalam|thalam|basal ganglia|meninges|ventricular system|cerebrospinal|\\bcsf\\b|circle of willis", ["brain lobes", "cerebellum", "brainstem", "meninges", "csf", "frontal lobe", "temporal lobe", "circle of willis", "hypothalamus"]],
    ["Shoulder & arm", "shoulder|rotator cuff|clavicle|scapula|humerus|elbow|forearm|radius|ulna|wrist|scaphoid|carpal|hand|finger|upper limb|brachial", ["shoulder", "arm", "elbow", "wrist", "clavicle", "humerus", "radius", "ulna", "scaphoid", "collarbone"]],
    ["Leg & foot", "tibia|fibula|ankle|achilles|foot|toe|calf|lower limb|leg|metatars|calcaneus", ["leg", "tibia", "fibula", "ankle", "foot", "achilles", "shin"]],
    ["Ribs & chest wall", "\\bribs?\\b|sternum|chest wall|flail|costochondr|intercostal|thoracic cage|chest trauma", ["ribs", "rib fracture", "sternum", "chest wall", "flail chest"]],
    ["Pelvis", "pelvi|pelvic fractur|acetabul|sacroil|symphysis|pelvic binder", ["pelvis", "pelvic fracture", "pelvic binder"]],
    ["Skull & face", "skull|facial fractur|mandible|maxilla|orbital|zygomat|le fort|nasal fractur|cranium|basilar", ["skull", "face", "jaw", "mandible", "facial fracture", "orbit"]],
    ["Heart attack (MI)", "myocardial infarction|\\bmi\\b|stemi|nstemi|acute coronary|\\bacs\\b|troponin|chest pain|angina", ["heart attack", "mi", "myocardial infarction", "acs", "chest pain", "stemi", "nstemi", "angina"]],
    ["Heart failure", "heart failure|\\bchf\\b|cardiomyopath|ejection fraction|pulmonary edema|bnp|furosemide|\\blvef", ["heart failure", "chf", "congestive heart failure", "cardiomyopathy", "edema"]],
    ["Arrhythmias", "arrhythm|fibrillation|flutter|tachycardia|bradycardia|\\bsvt\\b|torsades|heart block|asystole|\\bpea\\b|premature ventricular|\\bpvc|ectopic|\\bqt\\b", ["arrhythmia", "arrhythmias", "afib", "atrial fibrillation", "vtach", "v-tach", "svt", "heart block", "bradycardia", "tachycardia", "torsades", "pvc"]],
    ["Beta blockers", "beta[- ]?block|metoprolol|propranolol|atenolol|carvedilol|esmolol|labetalol|bisoprolol|nadolol|sotalol", ["beta blockers", "beta blocker", "metoprolol", "propranolol", "-olol", "olol"]],
    ["Blood pressure medicines", "antihypertens|ace inhibitor|\\barb\\b|calcium channel|lisinopril|losartan|amlodipine|hydrochlorothiazide|clonidine|hydralazine|nitroprusside|blood pressure medic", ["ace inhibitors", "ace inhibitor", "arb", "arbs", "calcium channel blocker", "ccb", "bp meds", "antihypertensive", "diuretic", "diuretics"]],
    ["Blood thinners", "anticoag|heparin|warfarin|enoxaparin|apixaban|rivaroxaban|\\bdoac\\b|antiplatelet|clopidogrel|aspirin|\\binr\\b|thrombolytic|alteplase", ["blood thinners", "blood thinner", "anticoagulant", "anticoagulants", "warfarin", "heparin", "coumadin", "eliquis", "plavix", "antiplatelet"]],
    ["Anaphylaxis & allergy", "anaphyla|allerg|epinephrine auto|angioedema|hives|urticaria|antihistamine|hypersensitiv", ["anaphylaxis", "allergy", "allergic reaction", "epipen", "hives", "angioedema"]],
    ["Sepsis & infection", "sepsis|septic|infect|bacteremia|antibiotic|\\bsirs\\b|lactate|meningitis|cellulitis|pneumonia", ["sepsis", "septic shock", "infection", "infections", "bacteremia", "antibiotics"]],
    ["Shock", "shock|hypovolem|cardiogenic|distributive|obstructive|hemorrhag|perfusion|vasopress", ["shock", "hypovolemic shock", "cardiogenic shock", "hemorrhage", "bleeding"]],
    ["Burns", "\\bburn|scald|inhalation injur|rule of nines|parkland|escharotomy|thermal injur|chemical burn|electrical injur", ["burns", "burn", "scald", "rule of nines"]],
    ["Trauma & bleeding", "trauma|hemorrhag|tourniquet|hemostatic|penetrating|blunt|crush|amputat|wound|laceration|gunshot|stab|massive bleed|tranexamic|\\bxabcde|\\bmarch\\b", ["trauma", "tourniquet", "bleeding", "wound", "gunshot", "stab", "crush injury", "amputation"]],
    ["Opioids & pain", "opioid|morphine|fentanyl|hydromorphone|oxycodone|methadone|naloxone|analgesi|ketorolac|nsaid|\\bpain\\b|pca\\b", ["opioids", "opioid", "morphine", "fentanyl", "narcotics", "pain", "painkillers", "nsaids", "naloxone", "narcan"]],
    ["Benzodiazepines & sedation", "benzodiazepine|lorazepam|midazolam|diazepam|alprazolam|sedat|propofol|ketamine|etomidate|dexmedetomidine|flumazenil", ["benzos", "benzodiazepines", "benzodiazepine", "ativan", "versed", "valium", "sedation", "propofol", "ketamine"]],
    ["Antibiotics", "antibiotic|penicillin|cephalosporin|vancomycin|gentamicin|azithromycin|ceftriaxone|fluoroquinolone|carbapenem|doxycycline|clindamycin|amoxicillin|piperacillin|antimicrob", ["antibiotics", "antibiotic", "penicillin", "cephalosporin", "vancomycin", "antimicrobial", "abx"]],
    ["Antidepressants & antipsychotics", "antidepress|\\bssri|\\bsnri|antipsychotic|haloperidol|olanzapine|quetiapine|risperidone|sertraline|fluoxetine|lithium|bupropion|serotonin syndrome|neuroleptic", ["antidepressants", "ssri", "ssris", "antipsychotics", "psych meds", "lithium", "haloperidol", "haldol"]],
    ["Seizures & antiepileptics", "seizure|epilep|status epilepticus|phenytoin|levetiracetam|valpro|carbamazepine|lamotrigine|antiepileptic|anticonvulsant|keppra", ["seizures", "seizure", "epilepsy", "antiepileptics", "anticonvulsants", "status epilepticus", "keppra", "dilantin"]],
    ["Stroke", "stroke|cva|\\btia\\b|alteplase|cincinnati|thrombectomy|nihss|hemorrhagic stroke|ischemic stroke", ["stroke", "cva", "tia", "mini stroke", "brain attack"]],
    ["Diabetes & insulin", "diabet|insulin|\\bdka\\b|\\bhhs\\b|hypoglyc|hyperglyc|metformin|glucose|\\ba1c\\b|sglt2|glp-?1", ["diabetes", "insulin", "dka", "blood sugar", "glucose", "hypoglycemia", "metformin", "sugar"]],
    ["Asthma & COPD", "asthma|copd|emphysema|chronic bronchitis|albuterol|bronchospasm|wheez|ipratropium|inhaler", ["asthma", "copd", "inhaler", "inhalers", "albuterol", "wheezing", "bronchodilator"]],
    ["Lung sounds", "wheez|crackle|\\brales|rhonch|stridor|breath sounds|auscultat|diminished|pleural rub", ["lung sounds", "breath sounds", "wheezes", "crackles", "rales", "rhonchi", "stridor"]],
    ["Pneumothorax & chest injury", "pneumothorax|hemothorax|tension pneumo|needle decompression|chest tube|flail|pulmonary contusion", ["pneumothorax", "collapsed lung", "tension pneumothorax", "hemothorax", "flail chest", "chest injury"]],
    ["Electrolytes", "electrolyte|potassium|hyperkal|hypokal|sodium|hypernat|hyponat|calcium|magnesium|phosph|bicarbonate", ["electrolytes", "potassium", "sodium", "calcium", "magnesium", "hyperkalemia", "hypokalemia", "hyponatremia"]],
    ["Kidney", "kidney|renal|creatinine|\\bgfr\\b|dialysis|\\baki\\b|\\bckd\\b|nephro|urine output|oliguria", ["kidney", "kidneys", "renal", "aki", "ckd", "dialysis", "creatinine", "nephrology"]],
    ["Liver & GI", "liver|hepat|cirrhosis|pancrea|gi bleed|ulcer|gerd|reflux|bowel|appendic|gallbladder|diarrhea|nausea|vomit|abdominal", ["liver", "gi", "stomach", "bowel", "belly", "abdomen", "pancreas", "gallbladder", "appendix", "ulcer", "gerd", "nausea"]],
    ["Thyroid", "thyroid|levothyrox|methimazole|graves|hashimoto|myxedema|thyroid storm", ["thyroid", "hypothyroidism", "hyperthyroidism", "graves", "levothyroxine", "synthroid"]],
    ["Pregnancy & OB", "pregnan|obstetric|postpartum|fetal|preeclampsia|eclampsia|\\blabor\\b|delivery|neonat|contracepti|magnesium sulfate|oxytocin|ectopic", ["pregnancy", "ob", "obstetrics", "labor", "delivery", "preeclampsia", "postpartum", "newborn", "birth"]],
    ["Children (pediatrics)", "pediatric|infant|child\\b|children|neonat|toddler|newborn|weight-?based|broselow|\\bpals\\b", ["pediatric", "pediatrics", "peds", "kids", "children", "infant", "baby", "pals"]],
    ["Older adults (geriatrics)", "elderly|older adult|geriatric|beers|polypharmacy|fall risk|dementia|frail|aged", ["elderly", "geriatric", "geriatrics", "older adults", "seniors", "beers criteria"]],
    ["Vitamins & minerals", "vitamin|mineral|iron|zinc|folate|folic|b12|biotin|selenium|multivitamin|deficien", ["vitamins", "vitamin", "minerals", "iron", "zinc", "folate", "b12", "vitamin d", "vitamin c"]],
    ["Supplements", "supplement|herbal|probiotic|melatonin|fish oil|omega|creatine|turmeric|echinacea|elderberry|ashwagandha|collagen|protein powder|caffeine", ["supplements", "supplement", "herbal", "probiotics", "melatonin", "fish oil", "creatine", "protein"]],
    ["Cold, cough & allergy (OTC)", "cough|cold|decongestant|antihistamine|loratadine|cetirizine|diphenhydramine|pseudoephedrine|guaifenesin|dextromethorphan|nasal spray|sinus", ["cold medicine", "cough", "cold", "allergy medicine", "benadryl", "zyrtec", "claritin", "sudafed", "decongestant"]],
    ["Drug interactions", "interact|cyp3a4|cyp2d6|cyp2c9|inhibitor|inducer|grapefruit|serotonin syndrome|qt prolong|synergis|antagonis|additive", ["drug interactions", "interactions", "cyp", "grapefruit", "qt prolongation"]],
    ["Narrow therapeutic index", "narrow therapeutic|therapeutic range|\\binr\\b|digoxin level|lithium level|vancomycin trough|phenytoin level|tacrolimus|aminoglycoside|theophylline|drug level|trough|peak level", ["narrow therapeutic index", "drug levels", "toxic levels", "monitoring", "trough", "digoxin", "lithium", "phenytoin"]],
    ["Pharmacokinetics", "half-life|bioavailab|first-pass|clearance|volume of distribution|steady state|absorption|metabolism|excretion|pharmacokinetic|protein binding|loading dose", ["pharmacokinetics", "half life", "bioavailability", "clearance", "first pass", "metabolism"]],
    ["Pharmacy law & safety", "\\bdea\\b|schedule ii|controlled substance|tall man|look-alike|sound-alike|high-alert|ismp|prescription|sig code|refill|compound|\\busp\\b|hipaa|label", ["pharmacy law", "dea", "controlled substances", "look alike", "tall man", "high alert", "sig codes"]],
    ["Dose calculations", "calculat|mg\\/kg|ml\\/hr|drip rate|dosage|infusion rate|mcg\\/kg\\/min|drop factor|conversion|concentration|how many ml", ["dose math", "dosage calculation", "drip rate", "drip rates", "calculations", "math", "conversions", "mcg/kg/min"]]
  ];
  var STOP = "the and for with that this from what which when where have has are was were not into than then them they their there these those been being does doing done also only most more some such very will would could should about after before between during each other over under both same can may might must its his her you your who whom whose how why because while either neither whether per via".split(" ");
  var byId = {}, kids = {};
  N.forEach(function (n) { byId[n[0]] = { id: n[0], parent: n[1], name: n[2], re: n[3] ? new RegExp(n[3], "i") : null, hint: n[4] || {}, kids: [] }; });
  N.forEach(function (n) { if (n[1]) byId[n[1]].kids.push(n[0]); });
  function depth(id) { var d = 1; while (byId[id].parent) { id = byId[id].parent; d++; } return d; }
  function ancestors(id) { var out = []; while (byId[id].parent) { id = byId[id].parent; out.push(id); } return out; }
  function descendants(id) { var out = []; (function walk(x) { byId[x].kids.forEach(function (k) { out.push(k); walk(k); }); })(id); return out; }
  function plain(s) { return String(s || "").replace(/&amp;/g, "&").replace(/[‘’]/g, "'").replace(/[–—]/g, "-"); }
  /* nodes a question belongs to: node ids, with every ancestor included. The two region boxes that only group (Head, Neck, Trunk, Extremities)
     are never matched on words, only through what they hold. */
  function classify(q, groupNames) {
    if (q._qt) return q._qt;
    var strong = plain((q.q || "") + " " + (q.a || "") + (q.story ? " " + q.story : "")), tags = {}, hit = {};
    var sys = q.sys || "", top = String(q.topic || "").toLowerCase();
    Object.keys(byId).forEach(function (id) {
      var n = byId[id], ok = false;
      if (n.re && n.re.test(strong)) ok = true;
      if (!ok && n.hint) {
        if (n.hint.sys && sys && n.hint.sys.indexOf(sys) >= 0) ok = true;
        if (n.hint.topic && top && new RegExp(n.hint.topic, "i").test(top)) ok = true;
        if (n.hint.lv && n.hint.lv.indexOf(q.lv) >= 0 && /vitamin|supplement|probiotic|otc|over-the-counter|herbal/i.test(strong + " " + (groupNames || ""))) ok = true;
      }
      if (ok) hit[id] = 1;
    });
    /* drug groups: a question about a drug in the "Diabetes" group is a diabetes question, and so on */
    var g = String(groupNames || "");
    if (g) {
      if (/Diabetes/i.test(g)) hit.dm = 1;
      if (/Thyroid/i.test(g)) hit.thy = 1;
      if (/Antiarrhythmic/i.test(g)) hit.ekg = 1;
      if (/Anticoag|Antiplatelet|Thrombolytic/i.test(g)) hit.clot = 1;
      if (/Cardiovascular|Lipid|Diuretic|Vasopressor/i.test(g)) hit.heart = 1;
      if (/Respiratory/i.test(g)) hit.lungs = 1;
      if (/Antibiotic|Antiviral|Antifungal/i.test(g)) hit.inf = 1;
      if (/Renal|Electrolyte/i.test(g)) hit.kid = 1;
      if (/Gout|Muscle Relax/i.test(g)) hit.bone = 1;
      if (/GI/i.test(g)) hit.gi = 1;
      if (/Antidote|Reversal|Toxicology/i.test(g)) hit.tox = 1;
      if (/Over-the-Counter|Vitamins|Probiotics/i.test(g)) hit.every = 1;
      if (/Seizure|Antidepress|Antipsychotic|Mood|ADHD|Parkinson|Dementia/i.test(g)) hit.brain = 1;
    }
    Object.keys(hit).forEach(function (id) { tags[id] = 1; ancestors(id).forEach(function (a) { tags[a] = 1; }); });
    q._qt = Object.keys(tags);
    return q._qt;
  }
  /* keywords typed in the search bar that are not tree names: each points at one or more nodes, or its own words */
  var KW = [
    ["EKG", "ekg"], ["ECG", "ekg"], ["Rhythms", "ekg"], ["Arrhythmia", "ekg"], ["Afib", "ekg"], ["STEMI", "acs4"], ["Heart attack", "acs4"], ["MI", "acs4"], ["CHF", "chf4"], ["Heart failure", "chf4"], ["High blood pressure", "htn4"], ["Beta blocker", null, "beta[- ]?block|metoprolol|propranolol|atenolol|carvedilol|esmolol|labetalol"], ["ACE inhibitor", null, "ace inhibitor|lisinopril|enalapril|captopril|ramipril"], ["Statin", null, "statin|atorvastatin|rosuvastatin|simvastatin|lipid|cholesterol"],
    ["Stroke", "stroke4"], ["Seizure", "seiz4"], ["Sepsis", "sepsis4"], ["Septic shock", "sepsis4"], ["Asthma", "asthma4"], ["COPD", "copd4"], ["Pneumonia", "pna4"], ["PE", "pe4"], ["Pneumothorax", "ptx4"], ["Flail chest", "flail4"], ["Wheezing", "lsound"], ["Crackles", "lsound"], ["Diabetes", "dm4"], ["DKA", null, "\\bdka\\b|ketoacid"], ["Insulin", "dm"], ["Thyroid", "thy"], ["Gout", "gout4"], ["Osteoporosis", "osp4"], ["Fracture", "fx4"], ["Potassium", "k4"], ["Sodium", "na4"], ["Kidney injury", "aki4"], ["Anaphylaxis", "allergy"], ["Antibiotics", "inf"], ["Antidote", "antid"], ["Overdose", "antid"], ["Opioid", null, "opioid|morphine|fentanyl|naloxone|oxycodone|hydromorphone"], ["Benzodiazepine", null, "benzodiazepine|lorazepam|midazolam|diazepam|alprazolam"], ["Anticoagulant", "clot"], ["Warfarin", null, "warfarin|\\binr\\b|vitamin k"], ["Vasopressor", null, "vasopress|norepinephrine|dopamine|epinephrine infusion|phenylephrine"], ["Intubation", "upair"], ["Trauma", null, "trauma|hemorrhag|fractur|tourniquet|burn|crush"], ["Pediatric", null, "pediatric|infant|child\\b|children|neonat|toddler|weight-?based"], ["Pregnancy", null, "pregnan|obstetric|postpartum|fetal|preeclampsia|\\blabor\\b"], ["Pain", null, "analgesi|opioid|morphine|fentanyl|nsaid|\\bpain\\b|ketorolac"], ["Vitamins", "evvit"], ["Supplements", "evsupp"]
  ];
  return { nodes: byId, order: N.map(function (n) { return n[0]; }), roots: N.filter(function (n) { return !n[1]; }).map(function (n) { return n[0]; }), kw: KW, alias: ALIAS, stop: STOP, depth: depth, ancestors: ancestors, descendants: descendants, classify: classify };
})();
if (typeof module !== "undefined") module.exports = QTREE;
