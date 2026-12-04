/* Outpatient class audit (Workstream 3, Dec 3 2026). Cards that a generic AND brand check of every data file showed were truly
   missing: the two flagged hospital drugs (pentobarbital, sodium acetate) plus outpatient and OTC medicines across infectious
   disease, endocrine, neuro, GI, ENT, eye, skin and hematology. Same 17-line template and the same DB.add helper as data.js, so
   they render identically. Bindings use the same fields existing cards use: groups (DB.GROUPS ids), DB.EXT (education, nursing,
   citations), DB.RW (route wording), DB.CALL (EMS "on a call" line), DB.ES (pronunciation) and DB.SRC_BY_ID (Sources contract).
   Educational study only, compiled from published references (FDA labeling on DailyMed and the named guidelines); not reviewed
   by a medical director. Doses are standard labeled doses only; anything not certain is left out or marked "see label".
   valproate is already covered by valproic-acid (Valproic Acid / divalproex, Depakote): not duplicated here. */
window.DB = window.DB || { drugs: {}, order: [] };

DB.add("pentobarbital","Pentobarbital","ED ICU NE SE",`
Pentobarbital sodium|Nembutal Sodium|Pentobarb|Barbiturate; sedative-hypnotic; anticonvulsant|Short-acting barbiturate (GABA-A positive modulator)|Schedule II
A short-acting barbiturate given by injection in the hospital.|Deeply depresses the brain by boosting GABA, the main calming signal.|Refractory status epilepticus and refractory high intracranial pressure (barbiturate coma), and short-term sedation.
Binds the GABA-A receptor and prolongs chloride channel opening; at high doses opens the channel directly and blocks glutamate (AMPA) signaling, producing sedation, anesthesia and burst suppression on EEG.|GABA-A receptor (barbiturate site)|Positive allosteric modulator; direct agonist at high doses|Sedation to coma, anticonvulsant effect, lower cerebral metabolic rate and ICP; dose-dependent respiratory depression, hypotension and myocardial depression
Sedative; preanesthetic; anticonvulsant in emergency control of acute convulsive episodes (label)|Refractory status epilepticus (continuous infusion to EEG burst suppression); refractory intracranial hypertension (barbiturate coma)|Not given by EMS|Pediatric procedural sedation for imaging (institution protocols)
Hypersensitivity to barbiturates; history of manifest or latent porphyria|Hypotension or shock; severe hepatic impairment; respiratory depression without airway control; history of substance use disorder
Profound respiratory depression and hypotension at coma doses: needs intubation, ventilation, arterial line and vasopressors ready.|-|Highly alkaline solution: severe tissue injury with extravasation or intra-arterial injection. Strong CYP inducer with long-term use. Tolerance and dependence; abrupt withdrawal can cause seizures.
Adult IM 150-200 mg; adult IV 100 mg initially, then small increments after at least 1 minute between doses, usually up to a total of 200-500 mg (label)|Individualized; see label (IM 2-6 mg/kg, max 100 mg)|Refractory status epilepticus (guideline, off-label): load 5-15 mg/kg IV, then 0.5-5 mg/kg/h|See label|After at least 1 minute between IV increments|Continuous infusion titrated to EEG burst suppression (ICU only)|Use caution; reduce dose|Reduce dose in hepatic impairment
IV, IM|Slow IV push, rate not to exceed 50 mg/min|-|Deep IM into a large muscle, no more than 5 mL at one site|-|-|-|-|-|Not to exceed 50 mg/min IV|Use undiluted or diluted per label; do not use if cloudy or precipitated|Do not mix with acidic solutions (precipitates)|Avoid extravasation and intra-arterial injection; give in a large, secure vein
IV about 1 minute; IM 10-25 minutes|IV within minutes|IV about 15 minutes; prolonged with infusion|About 15-50 hours|Hepatic (CYP-mediated); CYP inducer|Renal (metabolites)|About 35-55%
Sedation, hypotension|Respiratory depression, myocardial depression, ileus, hypothermia with coma doses|Respiratory arrest, cardiovascular collapse, severe tissue necrosis with extravasation
Other CNS depressants (opioids, benzodiazepines, alcohol), warfarin and other CYP-metabolized drugs (reduced levels), oral contraceptives (reduced effect), corticosteroids|Opioids, benzodiazepines, alcohol|-|Additive CNS and respiratory depression|With other sedatives: apnea and hypotension
Hypotension common at coma doses; arterial line|Bradycardia or tachycardia|Continuous|Continuous|Continuous on ventilator|Ventilator required at coma doses|Continuous EEG for burst suppression; pupils may become fixed|-|LFTs, electrolytes, drug levels where available|Temperature (hypothermia), bowel function (ileus), infection
Use only if clearly needed; neonatal withdrawal after prolonged use|Present in breast milk; caution|Individualized dosing per label|Lower doses; more confusion and hypotension|Use caution|Reduce dose; avoid in severe impairment
Overdose or coma-dose accumulation|Deep coma, apnea, hypotension, hypothermia, absent reflexes that can mimic brain death|Coma with respiratory depression and shock|Airway, ventilation and blood pressure support; time for clearance|None|None
Not given by EMS.|At barbiturate-coma doses the neurologic exam (including pupils and brain-stem reflexes) can be suppressed for days, so it cannot be used to judge brain death until the drug clears.|Airway secured, arterial line, vasopressor ready, EEG plan.|BP, ventilation, EEG burst suppression, temperature.|Seizures controlled and EEG goal reached, or severe hypotension.|Pushing faster than 50 mg/min; confusing it with phenobarbital.|Opioids or benzodiazepines (additive apnea).|Pentobarbital coma is the last-line option after benzodiazepines, a second-line antiseizure drug and an anesthetic infusion fail.
Hospital-only drug; not a home medication.|Not applicable|Not applicable|Not applicable|Not applicable
A powerful sleep and seizure drug that can put the brain into a deep, protective coma.|Pentobarbital is a short-acting barbiturate used for refractory status epilepticus and refractory intracranial pressure, at the cost of apnea and hypotension.|PENTObarbital = the coma barb (penthouse = top floor of treatment); PHENObarbital = the long-acting seizure barb.|Schedule II; IV no faster than 50 mg/min.|Refractory status epilepticus: infuse to EEG burst suppression with intubation and pressors ready.|Phenobarbital|Phenobarbital, Thiopental, Propofol|None (supportive care)
`);

DB.add("sodium-acetate","Sodium Acetate","ICU",`
Sodium acetate injection|Sodium Acetate Injection, USP (2 mEq/mL and 4 mEq/mL)|Sodium acetate|Electrolyte replenisher; alkalinizing agent|Sodium salt of acetic acid (bicarbonate precursor)|Not controlled
A concentrated sodium salt added to IV fluids and parenteral nutrition.|Supplies sodium; the acetate is turned into bicarbonate by the liver and muscle.|Sodium replacement and a bicarbonate source in IV fluids and parenteral nutrition, especially for metabolic acidosis.
Acetate is metabolized (mainly in liver and muscle) to bicarbonate on a 1 to 1 mEq basis, raising serum bicarbonate and pH; sodium replaces extracellular sodium.|Not receptor-based|Not applicable|Raises serum bicarbonate and sodium; alkalinizes the urine
Source of sodium for addition to large-volume IV fluids to prevent or correct hyponatremia (label)|Bicarbonate precursor in parenteral nutrition for metabolic acidosis; used when sodium bicarbonate is in shortage|Not given by EMS|-
Hypernatremia; fluid retention or overload states where sodium is harmful|Metabolic or respiratory alkalosis; heart failure, edema, severe kidney disease; severe liver disease (impaired acetate metabolism)
Concentrated: must be diluted before use; never give undiluted by direct IV push.|-|Too much causes hypernatremia, fluid overload and metabolic alkalosis. Contains aluminum (parenteral products) relevant with prolonged use in kidney impairment.
Individualized to sodium and acid-base needs; added to IV fluids or PN (label)|Individualized|Individualized by mEq|Individualized|-|Added to maintenance fluids or PN|Use caution; monitor closely|Use caution (acetate conversion depends on the liver)
IV (after dilution)|Only after dilution in a larger volume|-|-|-|-|-|-|-|Per the rate of the fluid it is added to|Each mL of 2 mEq/mL provides 2 mEq sodium and 2 mEq acetate; dilute in compatible fluid or PN|Compatible with common IV fluids and PN per pharmacy|Pharmacy-prepared additive; label the bag with total sodium
Hours (bicarbonate generation)|-|-|-|Acetate metabolized to bicarbonate in liver and muscle|Sodium renally excreted|Not applicable
Fluid retention|Hypernatremia, metabolic alkalosis, hypokalemia (with alkalosis)|Severe hypernatremia, pulmonary edema
Other sodium-containing products, corticosteroids (sodium retention)|-|-|-|Sodium load adds up with other sodium sources
-|-|-|-|-|Pulmonary edema in overload|Altered mental status from sodium changes|-|Serum sodium, bicarbonate, potassium, chloride, blood gases|Fluid balance, weights, edema
Use only if clearly needed|Not expected to be harmful|Dose by weight and labs|Watch fluid overload|Avoid in severe impairment|Acetate conversion reduced
Excess administration|Thirst, edema, confusion, seizures (hypernatremia), tetany or arrhythmias (alkalosis)|Hypernatremia with alkalosis|Stop the infusion; correct sodium and acid-base gradually|None|None
Not given by EMS.|An IV fluid additive, not a push medication.|Sodium level, bicarbonate, fluid status.|Sodium, bicarbonate, fluid status.|Sodium rising too high or alkalosis.|Confusing mEq per mL strengths; giving undiluted.|Other hypertonic sodium sources.|Acetate is the bicarbonate precursor in PN because bicarbonate itself is not stable in PN admixtures.
Hospital IV additive; not a home medication.|Not applicable|Not applicable|Not applicable|Not applicable
A salty additive for IV fluids that the body turns into bicarbonate.|Sodium acetate is a concentrated IV sodium source whose acetate is converted to bicarbonate, used in IV fluids and parenteral nutrition.|Acetate goes in, bicarbonate comes out.|1 mEq acetate yields about 1 mEq bicarbonate.|Used in PN to correct metabolic acidosis because bicarbonate is incompatible in PN.|Sodium bicarbonate|Sodium bicarbonate, Potassium acetate, Plasma-Lyte|None
`);

DB.add("molnupiravir","Molnupiravir","HM",`
Molnupiravir|Lagevrio|Lagevrio|Antiviral (COVID-19)|Nucleoside analog prodrug (N-hydroxycytidine); viral lethal mutagenesis|Not controlled
An oral antiviral pill for COVID-19 authorized for emergency use.|Causes so many copying errors in the virus's RNA that it cannot multiply.|Mild to moderate COVID-19 in high-risk adults when other authorized or approved options are not accessible or appropriate.
Prodrug converted to N-hydroxycytidine triphosphate, which SARS-CoV-2 RNA polymerase incorporates into viral RNA, causing accumulating errors (lethal mutagenesis).|SARS-CoV-2 RNA-dependent RNA polymerase (substrate)|Nucleoside analog|Reduced viral replication
Mild to moderate COVID-19 in adults at high risk for progression, within 5 days of symptom onset, when alternative options are not accessible or clinically appropriate (FDA Emergency Use Authorization; not FDA approved)|-|Not given by EMS|-
Use under 18 years (not authorized: bone and cartilage toxicity in animals)|Pregnancy (not recommended; fetal toxicity in animals); hospitalized patients (not authorized to start in hospital); pre-exposure or post-exposure prophylaxis (not authorized)
Embryo-fetal toxicity in animal studies: pregnancy testing advised; effective contraception during and after treatment.|-|Authorized only under an Emergency Use Authorization; not an FDA-approved drug. Effective contraception for females during treatment and for 4 days after the last dose; males with partners who could become pregnant for at least 3 months after the last dose.
800 mg (four 200 mg capsules) PO every 12 hours for 5 days (EUA)|Not authorized under 18|Not applicable|1,600 mg/day for 5 days|Every 12 hours|Not applicable|No adjustment|No adjustment
PO|-|-|-|-|Capsules with or without food|-|-|-|-|Swallow capsules whole|-|Start within 5 days of symptom onset; complete the 5-day course
Hours|About 1.5 h (NHC)|12-hour dosing|About 3 h (NHC)|Hydrolyzed to NHC; intracellular phosphorylation|Metabolized like endogenous pyrimidines; little renal excretion|None (NHC)
Diarrhea, nausea, dizziness|Hypersensitivity reactions|Anaphylaxis (rare)
No drug interactions identified (EUA fact sheet)|-|None|-|-
-|-|-|-|-|Breathing status|-|-|Pregnancy test in people who could become pregnant|Symptoms worsening toward hospital care
Not recommended|Breastfeeding not recommended during and for 4 days after treatment|Not authorized|No adjustment|No adjustment|No adjustment
Limited data|-|-|Supportive care|None|None
Not given by EMS.|A 5-day COVID pill for high-risk adults when Paxlovid is not an option; interacts with almost nothing.|-|-|-|-|-|Molnupiravir is the COVID-19 pill to remember for few drug interactions but pregnancy and under-18 exclusions.
Recent COVID-19 in a high-risk adult.|Started within 5 days of symptoms.|Pregnancy status, symptom day, worsening breathing.|Progression to severe COVID-19 despite treatment.|Course may be incomplete; no withdrawal effect
A 5-day COVID pill that makes the virus copy itself wrong.|Molnupiravir is an oral EUA antiviral for mild to moderate COVID-19 in high-risk adults when Paxlovid or other options are not suitable.|MOLNU = MOre mutations: lethal mutagenesis.|Not authorized under 18 or in pregnancy.|EUA only: alternative when nirmatrelvir-ritonavir or remdesivir is not accessible or appropriate.|Nirmatrelvir-ritonavir (Paxlovid)|Nirmatrelvir-Ritonavir, Remdesivir|None
`);

DB.add("rimantadine","Rimantadine","HM RE",`
Rimantadine hydrochloride|Flumadine|Flumadine|Antiviral (influenza A)|Adamantane; M2 ion channel blocker|Not controlled
An older flu pill that works only on influenza A.|Blocks the M2 channel influenza A needs to uncoat inside cells.|Labeled for influenza A treatment and prevention, but not currently recommended by CDC because of widespread resistance.
Blocks the M2 proton channel of influenza A, preventing viral uncoating and release of viral RNA into the cell. No activity against influenza B (no M2 protein).|Influenza A M2 ion channel|Inhibitor|Reduced influenza A replication when the strain is susceptible
Influenza A treatment in adults and prophylaxis in adults and children 1 year and older (label)|-|Not given by EMS|-
Hypersensitivity to rimantadine or amantadine|Seizure disorders; severe hepatic or renal impairment (reduce dose)
High resistance in circulating influenza A viruses: CDC does not recommend adamantanes for treatment or prophylaxis.|-|Ineffective against influenza B. CNS effects (insomnia, nervousness) are less than with amantadine. Seizure risk in epilepsy.
Adults: 100 mg PO twice daily (label)|Prophylaxis age 1-9 years: 5 mg/kg PO once daily, max 150 mg/day (label)|5 mg/kg/day (children 1-9)|200 mg/day|Twice daily|Not applicable|Severe renal impairment: 100 mg daily|Severe hepatic impairment: 100 mg daily
PO|-|-|-|-|Tablets|-|-|-|-|-|-|Older adults in nursing homes: 100 mg daily
Hours|About 6 h|-|About 25-30 h (longer in older adults)|Hepatic (extensive)|Renal (metabolites)|About 40%
Nausea, insomnia, dizziness, nervousness|Seizures in people with epilepsy|-
Acetaminophen and aspirin (slightly lower rimantadine levels), cimetidine (higher levels), live attenuated influenza vaccine (antivirals can blunt it)|-|-|Avoid|-
-|-|-|-|-|-|Insomnia, confusion, seizures|-|Renal and hepatic function|Influenza symptoms
Use only if clearly needed|Avoid (excreted in milk)|Prophylaxis from 1 year; treatment labeled for adults|Reduce dose in nursing home residents|Reduce dose|Reduce dose
Overdose|Agitation, hallucinations, arrhythmia (by analogy to amantadine)|Anticholinergic-like CNS toxicity|Supportive care|None|None
Not given by EMS.|An old flu A pill rarely used today because the flu virus is resistant.|-|-|-|Confusing it with amantadine (amantadine has more CNS and anticholinergic effects).|-|Adamantanes (rimantadine, amantadine) have no activity against influenza B and face high resistance in influenza A.
Influenza A exposure or infection (rare use today).|Older prescription for flu prevention.|Flu symptoms, seizures history.|Seizures in epilepsy.|No withdrawal effect
An old flu pill that only works against flu A.|Rimantadine is an adamantane M2 blocker for influenza A that CDC no longer recommends because of resistance.|Rima-NTADINE and ama-NTADINE: the two adamantanes, flu A only.|No activity against influenza B.|Not recommended now due to adamantane resistance.|Amantadine|Amantadine, Oseltamivir, Baloxavir|None
`);

DB.add("emtricitabine-tenofovir-alafenamide","Emtricitabine-Tenofovir Alafenamide","HM",`
Emtricitabine and tenofovir alafenamide (FTC/TAF)|Descovy|Descovy|Antiretroviral; HIV PrEP|Two nucleoside/nucleotide reverse transcriptase inhibitors (NRTIs)|Not controlled
A two-drug HIV pill used for treatment (with other drugs) and for HIV prevention (PrEP).|Blocks HIV reverse transcriptase so the virus cannot copy its RNA into DNA.|HIV-1 treatment in combination with other antiretrovirals, and HIV-1 pre-exposure prophylaxis (PrEP) in at-risk adults and adolescents.
Emtricitabine (cytidine analog) and tenofovir alafenamide (a tenofovir prodrug that concentrates in cells) are phosphorylated and incorporated into viral DNA, causing chain termination of HIV reverse transcriptase; both also act on hepatitis B polymerase.|HIV-1 reverse transcriptase; HBV polymerase|Inhibitors (chain terminators)|Viral suppression; prevents HIV acquisition when taken consistently
HIV-1 treatment with other antiretrovirals; HIV-1 PrEP in adults and adolescents at least 35 kg, excluding people at risk from receptive vaginal sex (label)|-|Not given by EMS|-
PrEP use in people with unknown or positive HIV status|Hepatitis B coinfection (flare on stopping); CrCl 15 to under 30 mL/min (not recommended; see label for dialysis)
Boxed warning: severe acute flare of hepatitis B after stopping in HBV coinfection; for PrEP, drug-resistant HIV can develop if used by someone with undiagnosed HIV.|Boxed warning: post-treatment acute exacerbation of hepatitis B; risk of drug resistance with PrEP in undiagnosed early HIV-1 infection.|Confirm HIV-negative before PrEP and at least every 3 months; test for HBV before starting.
1 tablet (200 mg/25 mg) PO once daily (label)|Weight at least 35 kg: 1 tablet daily (label)|At least 35 kg|1 tablet/day|Daily|Not applicable|Not recommended CrCl 15 to under 30; see label|No adjustment (mild to moderate)
PO|-|-|-|-|Tablet with or without food|-|-|-|-|-|-|Daily adherence is critical for PrEP effectiveness
Hours|1-2 h|Daily|FTC about 10 h plasma; long intracellular half-lives|Intracellular activation; TAF hydrolyzed by cathepsin A|Renal (FTC, tenofovir)|Low (FTC); about 80% (TAF)
Nausea, diarrhea, headache|Kidney injury (less than TDF), lactic acidosis (rare)|Hepatitis B flare on stopping; resistant HIV if used as PrEP during undiagnosed infection
Rifampin, rifabutin, rifapentine, carbamazepine, phenytoin, St. John's wort (lower TAF levels; avoid)|Strong P-gp inducers|None|-|-
-|-|-|-|-|-|-|-|HIV test before and every 3 months on PrEP; HBV serology; creatinine, urine protein; STI testing|Adherence; bone and kidney health
Data support use; follow current HIV guidelines|Follow current HIV guidelines|At least 35 kg|Kidney function|Not recommended CrCl 15 to under 30 (see label)|No adjustment mild to moderate
Limited data|-|-|Supportive care; hemodialysis removes tenofovir partly|None|None
Not given by EMS.|A daily HIV pill, either part of treatment or used to prevent HIV (PrEP).|-|-|-|Calling all PrEP pills the same: this one is not labeled for people at risk from receptive vaginal sex.|-|TAF gives lower tenofovir blood levels than TDF, with less kidney and bone effect.
HIV infection or ongoing HIV prevention (PrEP).|Daily HIV treatment or PrEP.|Missed doses, HIV testing, hepatitis B status.|Hepatitis B flare if stopped in coinfection.|HIV viral rebound or loss of PrEP protection; hepatitis B flare
A daily two-drug pill that treats or prevents HIV.|Descovy (FTC/TAF) is an NRTI backbone for HIV treatment and PrEP, with a boxed warning for hepatitis B flare and resistance if used during undiagnosed HIV.|D for Descovy, D for Daily PrEP pill.|Test HIV-negative before starting PrEP.|PrEP not labeled for people at risk from receptive vaginal sex.|Emtricitabine-Tenofovir Disoproxil (Truvada)|Emtricitabine-Tenofovir Disoproxil, Tenofovir, Cabotegravir|None
`);

DB.add("insulin-aspart-protamine-aspart","Insulin Aspart Protamine-Insulin Aspart 70/30","HM",`
Insulin aspart protamine and insulin aspart injectable suspension 70/30|NovoLog Mix 70/30|NovoLog Mix|Antidiabetic; premixed insulin|Rapid-acting insulin analog premixed with its intermediate-acting protamine form|Not controlled
A premixed insulin with 70% intermediate-acting and 30% rapid-acting aspart.|Covers both a meal and the hours after it in one shot.|Glycemic control in adults and children with diabetes mellitus.
Insulin binds the insulin receptor, increasing glucose uptake into muscle and fat and suppressing liver glucose output; protamine slows absorption of 70% of the dose.|Insulin receptor|Agonist|Lowers blood glucose; shifts potassium into cells
Diabetes mellitus (label)|Type 2 diabetes on twice-daily premixed regimens|Not given by EMS (EMS treats its hypoglycemia)|-
During hypoglycemia; hypersensitivity|Irregular meal patterns; renal or hepatic impairment
Hypoglycemia, the most common serious effect.|-|Never IV or in an insulin pump. Never share pens. Hypokalemia. Fluid retention and heart failure with thiazolidinediones.
Individualized; typically injected subcut within 15 minutes before a meal, often twice daily (label)|Individualized|Units/kg individualized|Individualized|Usually with breakfast and dinner|Not applicable|Monitor; may need less|Monitor; may need less
Subcut|Not IV|-|-|-|-|Abdomen, thigh, upper arm, buttocks; rotate sites|-|-|-|Roll the pen between the hands to resuspend until uniformly cloudy|Do not mix with other insulins|Inject within 15 minutes before a meal; unopened pens in refrigerator (36°F to 46°F)
About 10-20 minutes|About 1-4 hours (dual action)|Up to about 24 hours|-|Like endogenous insulin|Renal and hepatic|Low
Hypoglycemia, weight gain, injection site reactions|Hypokalemia, lipodystrophy|Severe hypoglycemia
Sulfonylureas, alcohol, beta-blockers (mask symptoms), thiazolidinediones (fluid retention)|-|Must eat after injecting|Alcohol increases hypoglycemia risk|Beta-blockers hide tremor and fast heart rate of lows
-|-|-|-|-|-|Mental status (hypoglycemia)|Before meals and at bedtime|A1C, potassium|Hypoglycemia signs
Insulin is preferred in pregnancy; adjust per provider|Compatible|Individualized|Higher hypoglycemia risk|Needs may fall|Needs may fall
Insulin overdose|Sweating, tremor, confusion, seizures|Severe hypoglycemia, possibly prolonged|Glucose PO if alert; IV dextrose or glucagon; observe for recurrence|Dextrose or glucagon|Dextrose or glucagon
Not given by EMS.|A premixed insulin taken right before meals; a skipped meal after the shot is a classic cause of hypoglycemia.|Glucose, meal intake.|Glucose rechecks; recurrent lows.|-|Treating cloudy mixed insulin like clear rapid insulin; dosing without a meal.|Sulfonylureas, alcohol.|Premixed analog insulins are cloudy and must be resuspended; dose them within 15 minutes before a meal.
Diabetes (type 1 or 2) on a premixed regimen.|Simplified twice-daily insulin.|Meal timing, last dose, glucose log.|Hypoglycemia, especially with skipped meals.|Hyperglycemia, DKA or HHS
Two insulins in one pen: one fast for the meal, one slower for later.|NovoLog Mix 70/30 is a cloudy premixed rapid-acting analog insulin given within 15 minutes before meals, usually twice daily.|70/30: 70 slow, 30 fast.|Cloudy: roll to resuspend.|Must eat within 15 minutes of injecting.|Insulin NPH-Regular 70/30|Insulin NPH-Regular 70/30, Insulin Lispro Protamine-Insulin Lispro, Insulin Aspart|Glucagon
`);

DB.add("insulin-lispro-protamine-lispro","Insulin Lispro Protamine-Insulin Lispro","HM",`
Insulin lispro protamine and insulin lispro injectable suspension (75/25 and 50/50)|Humalog Mix 75/25, Humalog Mix 50/50|Humalog Mix|Antidiabetic; premixed insulin|Rapid-acting insulin analog premixed with its intermediate-acting protamine form|Not controlled
A premixed insulin combining intermediate-acting and rapid-acting lispro.|Covers both a meal and the hours after it in one shot.|Glycemic control in diabetes mellitus.
Insulin binds the insulin receptor, increasing glucose uptake into muscle and fat and suppressing liver glucose output; protamine slows absorption of the protamine fraction (75% or 50%).|Insulin receptor|Agonist|Lowers blood glucose; shifts potassium into cells
Diabetes mellitus (label)|Type 2 diabetes on twice-daily premixed regimens|Not given by EMS (EMS treats its hypoglycemia)|-
During hypoglycemia; hypersensitivity|Irregular meal patterns; renal or hepatic impairment
Hypoglycemia, the most common serious effect.|-|Never IV or in an insulin pump. Never share pens. Hypokalemia. Fluid retention and heart failure with thiazolidinediones.
Individualized; injected subcut within 15 minutes before a meal (label)|Individualized|Units/kg individualized|Individualized|Usually with breakfast and dinner|Not applicable|Monitor; may need less|Monitor; may need less
Subcut|Not IV|-|-|-|-|Abdomen, thigh, upper arm, buttocks; rotate sites|-|-|-|Roll to resuspend until uniformly cloudy|Do not mix with other insulins|Inject within 15 minutes before a meal; unopened pens in refrigerator (36°F to 46°F)
About 15 minutes|About 1-3 hours (dual action)|Up to about 24 hours|-|Like endogenous insulin|Renal and hepatic|Low
Hypoglycemia, weight gain, injection site reactions|Hypokalemia, lipodystrophy|Severe hypoglycemia
Sulfonylureas, alcohol, beta-blockers (mask symptoms), thiazolidinediones (fluid retention)|-|Must eat after injecting|Alcohol increases hypoglycemia risk|Beta-blockers hide tremor and fast heart rate of lows
-|-|-|-|-|-|Mental status (hypoglycemia)|Before meals and at bedtime|A1C, potassium|Hypoglycemia signs
Insulin is preferred in pregnancy; adjust per provider|Compatible|Individualized|Higher hypoglycemia risk|Needs may fall|Needs may fall
Insulin overdose|Sweating, tremor, confusion, seizures|Severe hypoglycemia, possibly prolonged|Glucose PO if alert; IV dextrose or glucagon; observe for recurrence|Dextrose or glucagon|Dextrose or glucagon
Not given by EMS.|A premixed insulin taken right before meals; a skipped meal after the shot is a classic cause of hypoglycemia.|Glucose, meal intake.|Glucose rechecks; recurrent lows.|-|Mixing up 75/25 and 50/50 strengths.|Sulfonylureas, alcohol.|Humalog Mix comes as 75/25 and 50/50; the second number is the rapid-acting share.
Diabetes on a premixed regimen.|Simplified twice-daily insulin.|Meal timing, last dose, glucose log.|Hypoglycemia, especially with skipped meals.|Hyperglycemia, DKA or HHS
Two insulins in one pen, one fast and one slower.|Humalog Mix is a cloudy premixed lispro insulin (75/25 or 50/50) given within 15 minutes before meals.|Mix 75/25: 75 slow, 25 fast.|Cloudy: roll to resuspend.|Eat within 15 minutes of injecting.|Insulin Aspart Protamine-Insulin Aspart 70/30|Insulin Aspart Protamine-Insulin Aspart 70/30, Insulin NPH-Regular 70/30, Insulin Lispro|Glucagon
`);

DB.add("chlorpropamide","Chlorpropamide","HM",`
Chlorpropamide|Diabinese (brand discontinued)|Chlorpropamide|Antidiabetic|First-generation sulfonylurea|Not controlled
An old, long-acting diabetes pill, rarely used today.|Makes the pancreas release more insulin.|Type 2 diabetes (historical; replaced by safer agents).
Closes ATP-sensitive potassium channels on pancreatic beta cells, depolarizing them and releasing insulin; also potentiates antidiuretic hormone at the kidney.|Sulfonylurea receptor (SUR1) of K-ATP channel|Channel blocker (insulin secretagogue)|Lowers glucose; can cause water retention and hyponatremia
Type 2 diabetes as an adjunct to diet (label)|-|Not given by EMS|Historically partial central diabetes insipidus
Type 1 diabetes; diabetic ketoacidosis; hypersensitivity to sulfonylureas|Older adults (prolonged hypoglycemia); kidney or liver impairment; G6PD deficiency
Very long half-life: prolonged, recurrent hypoglycemia, especially in older adults and kidney disease.|Special warning (sulfonylurea class): increased risk of cardiovascular mortality (UGDP study).|Disulfiram-like flushing with alcohol. SIADH-like hyponatremia. Listed in the Beers Criteria to avoid in older adults.
250 mg PO once daily with breakfast initially; older adults 100-125 mg; maintenance usually 250-500 mg/day (label)|Not established|Not applicable|750 mg/day|Daily|Not applicable|Avoid|Avoid
PO|-|-|-|-|Tablets|-|-|-|-|-|-|With breakfast
About 1 hour|3-6 hours|Up to 60 hours|About 36 hours|Hepatic (partial)|Renal|High
Hypoglycemia, GI upset|Hyponatremia (SIADH-like), disulfiram-like reaction with alcohol, cholestatic jaundice|Prolonged severe hypoglycemia
Alcohol, warfarin, sulfonamides, salicylates, beta-blockers (mask symptoms), fluconazole|Other hypoglycemics|Skipped meals raise hypoglycemia risk|Flushing (disulfiram-like) and hypoglycemia|-
-|-|-|-|-|-|Mental status|Before meals|Sodium, A1C, renal and liver function|Hypoglycemia signs
Avoid (prolonged neonatal hypoglycemia)|Avoid|Not established|Avoid (Beers Criteria)|Avoid|Avoid
Overdose|Sweating, confusion, seizures|Severe, prolonged, recurrent hypoglycemia|IV dextrose; octreotide for recurrent hypoglycemia; prolonged observation|Octreotide (adjunct)|Dextrose
Not given by EMS.|An old sulfonylurea whose lows can last days; a refusal after a single glucose fix is risky.|Glucose; repeated rechecks.|Recurrent hypoglycemia.|-|Assuming one dose of dextrose is enough.|Alcohol.|Chlorpropamide is the sulfonylurea with disulfiram-like reactions and SIADH.
Type 2 diabetes on an older regimen.|Long-term diabetes control.|Last dose, meals, alcohol.|Prolonged hypoglycemia, hyponatremia.|Hyperglycemia
An old diabetes pill that lasts a very long time.|Chlorpropamide is a long-acting first-generation sulfonylurea notable for prolonged hypoglycemia, SIADH and a disulfiram-like reaction.|chlorPROPamide: PROlonged lows, PROblem with alcohol.|Half-life about 36 hours.|Disulfiram-like reaction and SIADH.|Chlorpromazine (name)|Tolbutamide, Glipizide, Glyburide|Octreotide
`);

DB.add("tolbutamide","Tolbutamide","HM",`
Tolbutamide|Orinase (brand discontinued)|Tolbutamide|Antidiabetic|First-generation sulfonylurea|Not controlled
An old, short-acting diabetes pill.|Makes the pancreas release more insulin.|Type 2 diabetes (now rarely used).
Closes ATP-sensitive potassium channels on pancreatic beta cells, depolarizing them and releasing insulin.|Sulfonylurea receptor (SUR1) of K-ATP channel|Channel blocker (insulin secretagogue)|Lowers glucose
Type 2 diabetes as an adjunct to diet (label)|-|Not given by EMS|-
Type 1 diabetes; diabetic ketoacidosis; hypersensitivity to sulfonylureas|Kidney or liver impairment; older adults; G6PD deficiency
Hypoglycemia.|Special warning (sulfonylurea class): increased risk of cardiovascular mortality (UGDP study, which used tolbutamide).|Many protein-binding and CYP2C9 interactions.
1-2 g/day PO, single or divided doses; range 0.25-3 g/day (label)|Not established|Not applicable|3 g/day|Daily to divided|Not applicable|Use caution|Use caution
PO|-|-|-|-|Tablets|-|-|-|-|-|-|With meals
About 1 hour|3-4 hours|6-12 hours|About 4.5-6.5 hours|Hepatic (CYP2C9) to inactive metabolites|Renal (metabolites)|High
Hypoglycemia, GI upset|Rash, mild disulfiram-like reaction with alcohol (less than chlorpropamide)|Severe hypoglycemia
Warfarin, sulfonamides, fluconazole and other CYP2C9 inhibitors, salicylates, alcohol, beta-blockers|Other hypoglycemics|Skipped meals raise hypoglycemia risk|Hypoglycemia; flushing|-
-|-|-|-|-|-|Mental status|Before meals|A1C, liver function|Hypoglycemia signs
Avoid|Avoid|Not established|Lower doses|Use caution|Use caution
Overdose|Sweating, confusion, seizures|Hypoglycemia|IV dextrose; octreotide for recurrence|Octreotide (adjunct)|Dextrose
Not given by EMS.|An old short-acting sulfonylurea; lows are still possible.|Glucose.|Recheck glucose.|-|-|Alcohol, warfarin.|Tolbutamide was the drug in the UGDP study behind the cardiovascular-mortality warning on every sulfonylurea label.
Type 2 diabetes on an older regimen.|Long-term diabetes control.|Last dose, meals.|Hypoglycemia.|Hyperglycemia
An old, short-acting diabetes pill.|Tolbutamide is a short-acting first-generation sulfonylurea, the drug behind the class cardiovascular-mortality warning.|TOLBUTamide: TOtally Brief (short-acting).|Shortest-acting first-generation sulfonylurea.|UGDP study and the class cardiovascular warning.|Chlorpropamide|Chlorpropamide, Glipizide, Glimepiride|Octreotide
`);

DB.add("butalbital-acetaminophen-caffeine","Butalbital-Acetaminophen-Caffeine","HM AN NE",`
Butalbital, acetaminophen and caffeine|Fioricet; generic capsules and tablets (Esgic and others)|Fioricet|Analgesic combination (headache)|Barbiturate plus analgesic plus methylxanthine|Not federally controlled (exempt preparation); some states schedule it
A headache pill combining a barbiturate, acetaminophen and caffeine.|Relaxes and sedates, relieves pain and narrows blood vessels.|Tension (muscle contraction) headache.
Butalbital is a barbiturate that enhances GABA-A signaling (sedation, muscle relaxation); acetaminophen is a central analgesic; caffeine is an adenosine antagonist that constricts cerebral vessels and adds to analgesia.|GABA-A (butalbital); central COX (acetaminophen); adenosine receptors (caffeine)|Modulator; inhibitor; antagonist|Pain relief and sedation
Tension headache (muscle contraction headache) (label)|Migraine (not recommended by headache societies)|Not given by EMS|-
Hypersensitivity; porphyria|Liver disease, alcohol use, substance use disorder, depression, respiratory disease
Boxed warning: hepatotoxicity from acetaminophen (count all acetaminophen sources).|Boxed warning: hepatotoxicity (acetaminophen).|Habit-forming; frequent use causes medication-overuse headache and dependence; abrupt stopping after heavy use can cause barbiturate withdrawal seizures.
1-2 doses PO every 4 hours as needed (per product strength; see label), max 6 doses/day|Not established under 12|Not applicable|6 doses/day and no more than 4 g acetaminophen/day from all sources|Every 4 hours as needed|Not applicable|Use caution|Avoid in severe impairment
PO|-|-|-|-|Capsules, tablets, solution|-|-|-|-|-|-|Limit to a few days per month to avoid medication-overuse headache
30-60 minutes|1-2 hours|4-6 hours|Butalbital about 35 hours|Hepatic|Renal|Low to moderate
Drowsiness, dizziness, nausea|Dependence, medication-overuse headache|Hepatotoxicity, respiratory depression in overdose, withdrawal seizures
Alcohol, opioids, benzodiazepines and other CNS depressants; other acetaminophen products; MAO inhibitors|CNS depressants|-|Additive sedation and liver toxicity|With opioids: respiratory depression
-|-|-|-|-|Respiratory status in overdose|Sedation|-|LFTs with heavy use|Headache days per month
Use only if clearly needed; neonatal withdrawal with late-pregnancy use|Avoid (sedation in infant)|Not established|Avoid (Beers: barbiturates)|Use caution|Avoid in severe impairment
Overdose|Sedation, respiratory depression; acetaminophen liver injury after 24-72 h|Mixed barbiturate and acetaminophen overdose|Supportive care; acetaminophen level and N-acetylcysteine per nomogram|N-acetylcysteine (acetaminophen)|None for butalbital
Not given by EMS.|A barbiturate headache pill: think acetaminophen overdose and barbiturate withdrawal seizures.|-|-|-|Missing hidden acetaminophen.|Opioids, alcohol, benzodiazepines.|Butalbital products cause medication-overuse headache and are not recommended for migraine.
Chronic or frequent headaches.|Tension headaches.|How many doses per week, alcohol, other acetaminophen.|Acetaminophen toxicity; sedation with other depressants.|Withdrawal seizures and rebound headache after heavy use
A headache pill with a sedative, Tylenol and caffeine.|Fioricet (butalbital-acetaminophen-caffeine) treats tension headache but carries acetaminophen hepatotoxicity, dependence and medication-overuse headache risks.|Fioricet: Fio for FIve-oh butalbital plus Tylenol and coffee.|Boxed warning: acetaminophen hepatotoxicity.|Heavy users can seize if stopped abruptly (barbiturate withdrawal).|Fiorinal (butalbital with aspirin)|Acetaminophen, Aspirin-Acetaminophen-Caffeine, Phenobarbital|N-acetylcysteine
`);

DB.add("aspirin-acetaminophen-caffeine","Aspirin-Acetaminophen-Caffeine","HM AN",`
Acetaminophen, aspirin and caffeine|Excedrin Migraine, Excedrin Extra Strength; generics|Excedrin|Analgesic combination (OTC)|NSAID (salicylate) plus analgesic plus methylxanthine|Not controlled (OTC)
An over-the-counter headache and migraine pill.|Three pain relievers that work better together.|Migraine (Excedrin Migraine) and headache and minor aches (Excedrin Extra Strength).
Aspirin irreversibly inhibits COX-1 and COX-2; acetaminophen inhibits central prostaglandin synthesis; caffeine is an adenosine antagonist that adds to analgesia and absorption.|COX-1, COX-2, adenosine receptors|Inhibitor; antagonist|Pain relief
Treatment of migraine; headache and minor aches (OTC labels)|-|Not given by EMS|-
Aspirin allergy or NSAID-induced asthma; children and teens with viral illness (Reye syndrome)|Bleeding disorders, peptic ulcer, kidney disease, liver disease, anticoagulant use, heavy alcohol use
Liver warning (acetaminophen) and stomach bleeding warning (aspirin) on the Drug Facts label.|-|Reye syndrome warning for children and teens. Frequent use causes medication-overuse headache. Caffeine can cause insomnia and palpitations.
Excedrin Migraine (adults 18 and older): 2 caplets with water once; do not take more than 2 caplets in 24 hours (OTC label)|Not recommended for migraine under 18 unless directed by a doctor|Not applicable|Per the specific product label|Per label|Not applicable|Avoid in significant kidney disease|Avoid in liver disease
PO|-|-|-|-|Caplets, tablets, geltabs|-|-|-|-|-|-|Take with water; count acetaminophen from all products
30-60 minutes|1-2 hours|4-6 hours|-|Hepatic|Renal|Variable
Nausea, stomach upset, nervousness|GI bleeding, ulcers, liver injury in overdose|Salicylate and acetaminophen poisoning in overdose
Anticoagulants and antiplatelets (bleeding), other NSAIDs, other acetaminophen products, alcohol, SSRIs (bleeding)|Anticoagulants, NSAIDs|Limit other caffeine|Increases GI bleeding and liver risk|Warfarin plus aspirin: bleeding
-|Palpitations|-|-|-|Rapid breathing in salicylate toxicity|-|-|-|Headache days per month
Avoid aspirin in the third trimester|Avoid regular use|Reye syndrome risk in children and teens|Higher GI bleeding risk|Avoid|Avoid
Overdose|Tinnitus, vomiting, rapid breathing (salicylate); delayed liver injury (acetaminophen)|Mixed salicylate and acetaminophen poisoning|Salicylate and acetaminophen levels; N-acetylcysteine; urine alkalinization or hemodialysis for salicylate|N-acetylcysteine (acetaminophen)|Sodium bicarbonate (salicylate)
Not given by EMS.|An OTC migraine pill that hides two overdose drugs: check both acetaminophen and salicylate.|-|-|-|Missing the aspirin in an overdose history.|Anticoagulants.|One OTC product, two separate poisonings: order both acetaminophen and salicylate levels.
Headaches or migraine.|OTC headache relief.|How many tablets, other pain relievers, bleeding.|GI bleeding, salicylate or acetaminophen toxicity.|Rebound headache after frequent use
An OTC migraine pill with aspirin, Tylenol and caffeine.|Excedrin (acetaminophen-aspirin-caffeine) is an OTC migraine and headache combination with liver, bleeding and Reye syndrome warnings.|Excedrin = Extra three: A-A-C (aspirin, acetaminophen, caffeine).|Migraine dose: 2 caplets once per 24 hours.|Overdose needs both acetaminophen and salicylate levels.|Butalbital-Acetaminophen-Caffeine (Fioricet)|Butalbital-Acetaminophen-Caffeine, Sumatriptan, Ibuprofen|N-acetylcysteine
`);

DB.add("acetaminophen-diphenhydramine","Acetaminophen-Diphenhydramine","HM TX",`
Acetaminophen and diphenhydramine|Tylenol PM; store-brand nighttime pain relievers|Tylenol PM|Analgesic plus sedating antihistamine (OTC)|Analgesic plus first-generation H1 antihistamine|Not controlled (OTC)
An over-the-counter nighttime pain reliever and sleep aid.|Relieves pain and causes drowsiness.|Occasional sleeplessness with minor aches and pains.
Acetaminophen inhibits central prostaglandin synthesis; diphenhydramine blocks H1 receptors (sedation) and muscarinic receptors (anticholinergic effects).|Central COX (acetaminophen); H1 and muscarinic receptors (diphenhydramine)|Inhibitor; antagonist|Pain relief and sedation
Nighttime minor aches and pains with sleeplessness (OTC label)|-|Not given by EMS|-
Children under 12; use with other diphenhydramine products, including topical|Liver disease, heavy alcohol use, glaucoma, enlarged prostate, breathing problems, older adults
Liver warning (acetaminophen) on the Drug Facts label.|-|Anticholinergic: confusion and falls in older adults, urinary retention. Not for more than 2 weeks for sleep.
Adults and children 12 and older: 2 caplets at bedtime; do not take more than 2 caplets in 24 hours (OTC label; usual caplet is acetaminophen 500 mg and diphenhydramine 25 mg)|Do not use under 12|Not applicable|2 caplets/24 h|Once at bedtime|Not applicable|Use caution|Avoid in liver disease
PO|-|-|-|-|Caplets, gelcaps|-|-|-|-|-|-|Count acetaminophen from all products
30-60 minutes|1-2 hours|4-8 hours|-|Hepatic|Renal|Variable
Drowsiness, dry mouth|Confusion, urinary retention, next-day impairment|Liver failure (acetaminophen); seizures and arrhythmias in large diphenhydramine overdose
Alcohol and other sedatives, other acetaminophen products, other anticholinergics|CNS depressants, anticholinergics|-|Additive sedation and liver toxicity|With other anticholinergics: delirium
-|Tachycardia in overdose|QRS widening in large diphenhydramine overdose|-|-|-|Sedation, delirium|-|-|-
Ask a health professional|Avoid|Do not use under 12|Avoid (Beers: first-generation antihistamines)|Use caution|Avoid
Overdose (often intentional)|Anticholinergic toxidrome early, then delayed liver injury|Mixed anticholinergic and acetaminophen poisoning|Acetaminophen level and N-acetylcysteine; benzodiazepines for agitation or seizures; sodium bicarbonate for wide QRS|N-acetylcysteine (acetaminophen)|Physostigmine (anticholinergic delirium, specialist use)
Not given by EMS.|A common bedside-table overdose: the early picture is anticholinergic, the dangerous part (liver) comes later.|-|-|-|Missing the acetaminophen in a 'sleeping pill' overdose.|Alcohol, other sedatives.|Any 'PM' pain reliever overdose needs a 4-hour acetaminophen level.
Trouble sleeping with pain.|Nighttime OTC use.|Number taken, other products, alcohol.|Acetaminophen toxicity, delirium in older adults.|No withdrawal effect
A Tylenol plus Benadryl pill for sleep.|Tylenol PM (acetaminophen-diphenhydramine) is an OTC nighttime analgesic whose overdose is mixed anticholinergic and acetaminophen poisoning.|PM = Pain plus Moon (sleep).|Max 2 caplets in 24 hours; not under 12.|Overdose: anticholinergic first, liver injury later.|Diphenhydramine|Acetaminophen, Diphenhydramine, Doxylamine|N-acetylcysteine
`);

DB.add("tetrahydrozoline","Tetrahydrozoline","HM PE TX",`
Tetrahydrozoline hydrochloride (ophthalmic 0.05%)|Visine Original; generics|Visine|Ophthalmic decongestant (OTC)|Imidazoline alpha-adrenergic agonist|Not controlled (OTC)
OTC 'get the red out' eye drops.|Narrows blood vessels in the eye to reduce redness.|Relief of eye redness from minor irritation.
Stimulates alpha-adrenergic receptors on conjunctival vessels causing vasoconstriction; when swallowed, it is absorbed and acts as a central alpha-2 agonist (like clonidine).|Alpha-1 and alpha-2 adrenergic receptors|Agonist|Less eye redness; when ingested: CNS depression, bradycardia, hypotension
Relief of redness of the eye due to minor eye irritation (OTC label)|-|Not given by EMS|-
Narrow-angle glaucoma; swallowing (keep away from children)|Heart disease, high blood pressure, enlarged prostate, thyroid disease
Ingestion by a child can cause serious toxicity; keep out of reach of children.|-|Rebound redness with overuse; stop and see a clinician for eye pain, vision change, or redness lasting more than 72 hours.
1-2 drops in the affected eye(s) up to 4 times daily (OTC label)|Ask a doctor under 6|Not applicable|4 times daily|Up to 4 times daily|Not applicable|-|-
Ophthalmic|-|-|-|-|-|-|-|Ophthalmic drops|-|-|-|Remove contact lenses before use
Minutes|-|Up to 4-8 hours|-|-|-|-
Brief stinging, rebound redness|Pupil dilation (rare)|Toxicity if swallowed
MAO inhibitors (if ingested), other sympathomimetics|-|-|-|-
Initial hypertension then hypotension after ingestion|Bradycardia after ingestion|In ingestion|In ingestion|-|Respiratory depression in ingestion|Lethargy, coma (ingestion)|Possible hypothermia|-|Pupils (miosis), temperature
Ask a health professional|Ask a health professional|Ask a doctor under 6|-|-|-
A few mL swallowed by a small child can be toxic|Drowsiness, small pupils, slow heart rate, low blood pressure, low temperature, slow breathing|Clonidine-like toxidrome in a child who drank eye drops|Supportive care: airway, atropine for symptomatic bradycardia, fluids; observation; contact Poison Control|None specific|None specific (naloxone response inconsistent)
Not given by EMS.|A sleepy child with small pupils and a slow pulse after getting into eye drops looks like an opioid overdose but is an imidazoline (clonidine-like) poisoning.|Glucose, airway, heart rate.|Heart rate, BP, breathing.|-|Assuming eye drops are harmless if swallowed.|-|Imidazolines (tetrahydrozoline, naphazoline, oxymetazoline) cause clonidine-like toxicity when swallowed.
Eye redness.|OTC eye drops.|Any ingestion by a child.|Pediatric ingestion toxicity.|Rebound redness
Red-eye drops that are dangerous to swallow.|Tetrahydrozoline (Visine) is an OTC imidazoline eye decongestant whose ingestion causes clonidine-like CNS depression, bradycardia and hypotension.|VISINE in a child's mouth = CLONIDINE in a bottle.|Ingestion: bradycardia, miosis, CNS depression.|Clonidine-like toxidrome; support and call Poison Control.|Naphazoline|Naphazoline, Oxymetazoline, Clonidine|None
`);

DB.add("naphazoline","Naphazoline","HM PE TX",`
Naphazoline hydrochloride (ophthalmic)|Clear Eyes Redness Relief; Naphcon-A and Opcon-A (with pheniramine); generics|Clear Eyes|Ophthalmic decongestant (OTC)|Imidazoline alpha-adrenergic agonist|Not controlled (OTC)
OTC redness-relief eye drops, alone or with an antihistamine.|Narrows blood vessels in the eye to reduce redness.|Relief of eye redness, and with pheniramine, itching from allergies.
Stimulates alpha-adrenergic receptors on conjunctival vessels causing vasoconstriction; when swallowed, it acts as a central alpha-2 agonist.|Alpha-1 and alpha-2 adrenergic receptors|Agonist|Less eye redness; when ingested: CNS depression, bradycardia
Relief of redness of the eye due to minor eye irritation; with pheniramine, itching and redness from allergens (OTC labels)|-|Not given by EMS|-
Narrow-angle glaucoma; swallowing (keep away from children)|Heart disease, high blood pressure, enlarged prostate, thyroid disease
Ingestion by a child can cause serious toxicity.|-|Rebound redness with overuse; stop for eye pain, vision change, or redness lasting more than 72 hours.
1-2 drops in the affected eye(s) up to 4 times daily (OTC label)|Ask a doctor under 6|Not applicable|4 times daily|Up to 4 times daily|Not applicable|-|-
Ophthalmic|-|-|-|-|-|-|-|Ophthalmic drops|-|-|-|Remove contact lenses before use
Minutes|-|Several hours|-|-|-|-
Stinging, rebound redness|Pupil dilation|Toxicity if swallowed
MAO inhibitors (if ingested), other sympathomimetics|-|-|-|-
Changes after ingestion|Bradycardia after ingestion|In ingestion|In ingestion|-|Respiratory depression in ingestion|Lethargy, coma (ingestion)|-|-|Pupils, temperature
Ask a health professional|Ask a health professional|Ask a doctor under 6|-|-|-
Small volumes swallowed by a child|Drowsiness, small pupils, bradycardia, hypotension, hypothermia|Clonidine-like toxidrome|Supportive care; atropine for symptomatic bradycardia; contact Poison Control|None specific|None specific
Not given by EMS.|Same ingestion danger as Visine: an imidazoline.|Glucose, airway, heart rate.|Heart rate, BP, breathing.|-|-|-|Naphcon-A contains naphazoline plus the antihistamine pheniramine.
Eye redness or allergies.|OTC eye drops.|Any ingestion by a child.|Pediatric ingestion toxicity.|Rebound redness
Redness-relief eye drops.|Naphazoline is an OTC imidazoline eye decongestant (Clear Eyes, Naphcon-A) that is toxic if swallowed by children.|NAPHazoline makes kids NAP (CNS depression) if swallowed.|Imidazoline: clonidine-like when ingested.|Pediatric ingestion: bradycardia, miosis, lethargy.|Tetrahydrozoline|Tetrahydrozoline, Oxymetazoline, Olopatadine|None
`);

DB.add("sodium-phosphate-enema","Sodium Phosphates Enema","HM PE",`
Monobasic and dibasic sodium phosphate (rectal enema)|Fleet Enema (adult and pediatric); store-brand saline enemas|Fleet enema|Saline (osmotic) laxative; bowel cleansing (OTC)|Hyperosmotic phosphate salt|Not controlled (OTC)
An OTC squeeze-bottle enema.|Draws water into the rectum to trigger a bowel movement within minutes.|Occasional constipation and bowel cleansing before procedures.
Poorly absorbed phosphate salts draw water into the colon osmotically, distending the rectum and stimulating evacuation; some phosphate and sodium are absorbed, more with retention or bowel disease.|Not receptor-based|Not applicable|Bowel movement in 1-5 minutes
Relief of occasional constipation (OTC label)|Bowel cleansing before procedures|Not given by EMS|-
Children under 2 years; more than one enema in 24 hours; bowel obstruction or perforation|Kidney disease, heart failure, dehydration, electrolyte disorders, older adults, use of diuretics, ACE inhibitors, ARBs or NSAIDs
Exceeding the labeled dose (more than one in 24 hours, or a retained enema) can cause severe dehydration, hyperphosphatemia, hypocalcemia and kidney injury.|-|FDA safety communication: serious harm and deaths with more than one dose in 24 hours or with the adult product in young children.
Adults and children 12 and older: 1 adult enema (single bottle) rectally once; do not use more than once in 24 hours (OTC label)|Children 2-11 years: pediatric enema per label; do not use under 2 years|Not applicable|1 enema in 24 hours|Do not repeat within 24 hours|Not applicable|Avoid in kidney disease|-
Rectal|-|-|-|-|-|-|-|Rectal|-|Lubricated tip, gentle insertion|-|Left side with knee bent; stop if resistance is felt; expect results in 1-5 minutes
1-5 minutes|-|-|-|-|Rectal evacuation; absorbed phosphate renally excreted|-
Cramping, rectal irritation|Dehydration, electrolyte disturbances|Hyperphosphatemia with hypocalcemia and tetany, acute phosphate nephropathy, rectal perforation
Diuretics, ACE inhibitors, ARBs, NSAIDs (kidney injury risk); other phosphate products|-|-|-|-
-|-|QT changes with hypocalcemia|-|-|-|Confusion, seizures (electrolytes)|-|Phosphate, calcium, sodium, potassium, creatinine if retained or repeated|Results within 30 minutes; retention
Ask a health professional|Ask a health professional|Not under 2; pediatric product for 2-11|Higher risk; use caution|Avoid|-
More than one dose, retained enema, or adult enema in a small child|Weakness, tetany, seizures, arrhythmias, kidney injury|Hyperphosphatemia, hypocalcemia, hypernatremia, dehydration|Electrolyte correction; calcium for symptomatic hypocalcemia; hemodialysis in severe cases|None|None
Not given by EMS.|A retained phosphate enema in a small child or frail adult can cause tetany and arrhythmias from low calcium.|Calcium-related symptoms, hydration.|Rhythm, mental status.|-|Repeating it the same day.|Diuretics, ACE inhibitors.|If the enema is not expelled, call a clinician: absorbed phosphate drops calcium.
Constipation.|OTC bowel relief or procedure prep.|How many enemas, retained or not.|Electrolyte emergencies.|None
A salty squeeze-bottle enema.|Sodium phosphate (Fleet) enemas work in minutes but can cause dangerous hyperphosphatemia and hypocalcemia if repeated, retained, or used in young children.|Fleet: Fast, but only once a day.|Not under 2; once in 24 hours.|Phosphate up, calcium down.|Bisacodyl|Bisacodyl, Docusate, Polyethylene Glycol|Calcium (for hypocalcemia)
`);

DB.add("carbamide-peroxide","Carbamide Peroxide","HM",`
Carbamide peroxide 6.5% (otic)|Debrox; Murine Ear Wax Removal; generics|Debrox|Cerumenolytic (OTC)|Urea hydrogen peroxide|Not controlled (OTC)
OTC ear drops that soften earwax.|Releases oxygen that foams and loosens wax.|Occasional earwax buildup.
Releases hydrogen peroxide and oxygen in the ear canal; the foaming action softens, loosens and helps remove cerumen.|Not receptor-based|Not applicable|Softened earwax
Occasional use as an aid to soften, loosen and remove excessive earwax (OTC label)|-|Not given by EMS|-
Ear drainage or discharge, ear pain, irritation or rash, dizziness, ear injury or perforated eardrum, ear tubes, recent ear surgery|-
Do not use with a perforated eardrum or ear tubes.|-|Stop and see a clinician for ear pain, dizziness or symptoms lasting more than 4 days.
Adults and children 12 and older: 5-10 drops in the ear twice daily for up to 4 days (OTC label)|Under 12: ask a doctor|Not applicable|Twice daily up to 4 days|Twice daily|Not applicable|-|-
Otic|-|-|-|-|-|-|-|Otic drops|-|-|-|Tilt head, keep drops in for several minutes; may flush gently with warm water bulb syringe
Minutes (foaming)|-|-|-|-|-|-
Fizzing, temporary fullness|Ear irritation|-
None significant|-|-|-|-
-|-|-|-|-|-|Dizziness|-|-|Hearing, ear pain
Ask a health professional|Ask a health professional|Under 12: ask a doctor|-|-|-
Not expected with ear use|Irritation if swallowed|-|Rinse; supportive|None|None
Not given by EMS.|OTC earwax drops.|-|-|-|Using with ear tubes or a perforated eardrum.|-|Fizzing is expected; pain or dizziness is not.
Earwax buildup.|OTC ear care.|Ear tubes, perforation.|-|None
Fizzy ear drops for earwax.|Carbamide peroxide (Debrox) is an OTC cerumenolytic used twice daily for up to 4 days, not with a perforated eardrum or ear tubes.|Debrox: DE-wax by bubbles.|Up to 4 days; not with ear tubes.|Avoid with perforated eardrum.|Hydrogen peroxide|Docusate, Mineral Oil, Ofloxacin Otic|None
`);

DB.add("fluoride","Fluoride (Sodium Fluoride)","HM PE",`
Sodium fluoride (oral supplements, varnish, high-fluoride toothpaste)|Luride and other fluoride drops and chewables; fluoride varnish (5% sodium fluoride); PreviDent 5000 (1.1% toothpaste)|Fluoride|Dental caries preventive agent|Fluoride ion|Not controlled
Fluoride given as drops, chewable tablets, varnish or prescription toothpaste.|Strengthens tooth enamel so it resists acid and decay.|Prevention of dental caries (cavities), especially in children whose water is low in fluoride.
Fluoride is incorporated into enamel as fluorapatite, which resists acid dissolution, promotes remineralization and inhibits bacterial metabolism.|Tooth enamel (hydroxyapatite)|Not receptor-based|Fewer cavities; excess causes dental fluorosis
Prevention of dental caries (label); varnish applied in primary care and dental offices|Root caries in adults (high-fluoride toothpaste)|Not given by EMS|-
Oral supplements when drinking water fluoride is already adequate (0.6 ppm or more)|Under 6 months for oral supplements
Too much fluoride in early childhood causes dental fluorosis (white spots or mottling).|-|Supplement dose depends on the child's age and the fluoride level of the drinking water.
Prescription toothpaste per label|Oral supplement (water fluoride below 0.3 ppm): 6 months-3 years 0.25 mg/day; 3-6 years 0.5 mg/day; 6-16 years 1 mg/day (ADA/AAPD schedule; lower doses for water 0.3-0.6 ppm)|Not applicable|Per schedule|Daily|Not applicable|-|-
PO, topical (dental)|-|-|-|-|Drops, chewable tablets|-|-|Varnish painted on teeth; toothpaste|-|-|-|Chewable tablets are chewed and swished before swallowing
-|-|-|-|-|Renal|-
Dental fluorosis (with excess)|Stomach upset with ingestion|Acute fluoride poisoning (large ingestions)
Calcium, magnesium and aluminum products bind fluoride (separate dosing)|-|Milk reduces absorption|-|-
-|-|QT changes in severe poisoning|-|-|-|-|-|Calcium and magnesium in severe poisoning|Teeth (fluorosis)
Ask a dentist or clinician|Ask a dentist or clinician|Dosed by age and water fluoride|-|Reduce in severe impairment|-
Large ingestion of tablets, varnish or toothpaste by a child (probable toxic dose about 5 mg/kg fluoride)|Vomiting, abdominal pain, drooling; in severe cases hypocalcemia, hyperkalemia, arrhythmias|Acute fluoride poisoning|Give milk or calcium to bind fluoride; calcium and magnesium replacement; cardiac monitoring; contact Poison Control|Calcium (binds fluoride)|Calcium
Not given by EMS.|A child who ate a large amount of fluoride tablets or gel can develop low calcium and arrhythmias.|Amount ingested, child's weight.|Rhythm, symptoms.|-|Assuming toothpaste ingestions are always harmless (most small ones are).|-|Probable toxic dose of fluoride is about 5 mg/kg.
Children's cavity prevention.|Low-fluoride water or high caries risk.|Amount swallowed in an ingestion.|Ingestion toxicity.|More cavities
Fluoride makes teeth stronger.|Fluoride supplements, varnish and high-fluoride toothpaste prevent caries; excess causes fluorosis and large ingestions cause hypocalcemia.|Fluoride: FORTIFY enamel.|Probable toxic dose about 5 mg/kg.|Supplement dose depends on age and water fluoride level.|Fluorouracil (name)|Calcium Carbonate|Calcium
`);

DB.add("calcium-citrate","Calcium Citrate","HM",`
Calcium citrate|Citracal; generics|Citracal|Calcium supplement (OTC)|Calcium salt (about 21% elemental calcium)|Not controlled (OTC)
A calcium supplement that is absorbed well even without food.|Supplies calcium for bones and body functions.|Calcium supplementation for osteoporosis prevention and low dietary calcium.
Provides calcium ion; absorption does not depend on stomach acid, unlike calcium carbonate.|Not receptor-based|Not applicable|Raises calcium intake
Dietary calcium supplementation (supplement facts)|Calcium supplement with PPIs, H2 blockers, achlorhydria or after gastric bypass|Not given by EMS|-
Hypercalcemia|Kidney stones history, sarcoidosis, kidney disease
Too much calcium from supplements can cause constipation, kidney stones and hypercalcemia.|-|Absorbed best in doses of 500-600 mg elemental calcium or less at a time.
Dose by elemental calcium to meet daily needs (diet plus supplement); no more than about 500-600 mg elemental per dose|Per pediatric needs|Not applicable|Do not exceed the upper limit of total calcium intake|Divided doses|Not applicable|Use caution|-
PO|-|-|-|-|Tablets, chewables, gummies|-|-|-|-|-|-|Can be taken with or without food
-|-|-|-|-|Renal and fecal|-
Constipation, bloating|Kidney stones, hypercalcemia|Milk-alkali-type hypercalcemia with very large intakes
Levothyroxine, tetracyclines, fluoroquinolones, bisphosphonates, iron (separate by several hours); thiazides (raise calcium)|-|-|-|-
-|-|-|-|-|-|-|-|Calcium, vitamin D level|-
Compatible|Compatible|Per pediatric needs|Common use|Use caution|-
Very large intake|Nausea, constipation, confusion|Hypercalcemia|Stop supplements; hydration|None|None
Not given by EMS.|A calcium pill that can block absorption of thyroid pills and some antibiotics.|-|-|-|Taking it with levothyroxine.|-|Calcium citrate does not need stomach acid, so it is preferred with PPIs and after gastric bypass.
Osteoporosis prevention or low calcium intake.|Bone health.|Timing with thyroid or antibiotic pills.|Hypercalcemia (rare).|None
A calcium pill that does not need food.|Calcium citrate (21% elemental calcium) is absorbed without stomach acid, making it the calcium choice with PPIs or after bariatric surgery.|CITRATE works without aCID.|About 21% elemental calcium (carbonate is 40%).|Preferred with PPIs or achlorhydria.|Calcium carbonate|Calcium Carbonate, Calcium Acetate, Cholecalciferol|None
`);

DB.add("salicylic-acid-topical","Salicylic Acid Topical","HM",`
Salicylic acid (topical)|Acne washes and pads (0.5%-2%); Compound W and Dr. Scholl's wart removers (17% liquid, 40% plasters); scalp and psoriasis products|Salicylic acid|Keratolytic; acne agent (OTC)|Beta hydroxy acid|Not controlled (OTC)
A skin-peeling acid in acne washes and wart removers.|Loosens and sheds dead skin cells and unclogs pores.|Acne (low strength) and common warts and calluses (high strength).
Dissolves the intercellular bonds between keratinocytes (keratolysis), promoting shedding of the stratum corneum and clearing plugged follicles.|Not receptor-based|Not applicable|Skin peeling
Acne (0.5%-2%); common and plantar warts (17%-40%); corns and calluses (OTC labels)|Psoriasis and seborrheic dermatitis scale|Not given by EMS|-
Wart removers: diabetes or poor circulation; on irritated, infected or reddened skin; on moles, birthmarks, warts with hair, genital warts, or face|Large areas in young children; aspirin allergy
Wart removers can cause ulcers in people with diabetes or poor circulation.|-|Salicylate absorption from large areas or occlusion can cause salicylism, especially in children.
Acne: apply a thin layer 1-3 times daily (OTC label); warts: apply once or twice daily for up to 12 weeks (OTC label)|Per product label|Not applicable|Per product|Per product|Not applicable|-|-
Topical|-|-|-|-|-|-|-|Topical|-|-|-|Wart: soak, dry, apply only to the wart, protect surrounding skin
-|-|-|-|-|-|-
Dryness, peeling, stinging|Skin irritation, ulceration with wart products|Salicylate toxicity with extensive use
Other topical acne drugs (more irritation)|-|-|-|-
-|-|-|-|-|Rapid breathing in salicylism|-|-|-|Skin
Low-strength products generally acceptable; avoid extensive use|Avoid application to the breast|Avoid large areas in young children|-|-|-
Extensive application or ingestion|Tinnitus, nausea, rapid breathing|Salicylism|Remove product; salicylate level; supportive care|Sodium bicarbonate (salicylate toxicity)|None
Not given by EMS.|OTC skin product; large-area use can cause salicylate toxicity.|-|-|-|Using wart remover in diabetes or poor circulation.|-|Salicylic acid is a beta hydroxy acid that unclogs pores; the same drug at 17%-40% removes warts.
Acne, warts.|OTC skin care.|-|-|None
An acid that peels skin for acne and warts.|Salicylic acid is an OTC keratolytic for acne (0.5%-2%) and warts (17%-40%), avoided on warts in diabetes or poor circulation.|SALICYLIC = SLOUGHS skin.|Wart removers: not in diabetes or poor circulation.|Large-area use can cause salicylism.|Benzoyl peroxide|Benzoyl Peroxide, Adapalene|None
`);

DB.add("pyrethrins-piperonyl-butoxide","Pyrethrins-Piperonyl Butoxide","HM PE",`
Pyrethrins 0.33% and piperonyl butoxide 4% (topical)|Rid; A-200; generics|Rid|Pediculicide (OTC)|Pyrethrins (sodium channel neurotoxin to lice) plus synergist|Not controlled (OTC)
An OTC lice shampoo.|Paralyzes and kills lice.|Head, body and pubic lice.
Pyrethrins (from chrysanthemum flowers) keep insect nerve sodium channels open, paralyzing lice; piperonyl butoxide blocks the insect enzymes that break pyrethrins down. Not reliably ovicidal.|Insect voltage-gated sodium channels|Neurotoxin to insects|Kills live lice
Head lice, pubic (crab) lice and body lice (OTC label)|-|Not given by EMS|-
Ragweed or chrysanthemum allergy (ask a doctor); near the eyes or inside the nose, mouth or vagina|Children under 2 years (ask a doctor)
Resistance is common in some areas.|-|Retreat in 7-10 days to kill newly hatched lice; comb out nits.
Apply to dry hair and scalp until wet, leave on 10 minutes, then rinse; repeat in 7-10 days (OTC label)|Children 2 and older per label|Not applicable|Per label|Repeat in 7-10 days|Not applicable|-|-
Topical|-|-|-|-|-|-|-|Topical shampoo|-|-|-|Use a nit comb; wash bedding and clothing in hot water
-|-|-|-|-|-|-
Itching, redness of scalp|Allergic reactions|-
None significant|-|-|-|-
-|-|-|-|-|Wheezing in sensitive people|-|-|-|Live lice after treatment
Ask a health professional|Ask a health professional|Not under 2 without advice|-|-|-
Ingestion|Nausea, vomiting|Low toxicity|Supportive care; contact Poison Control|None|None
Not given by EMS.|OTC lice shampoo.|-|-|-|Not repeating in 7-10 days.|-|Pyrethrins are not reliably ovicidal: treat twice.
Head lice.|OTC lice treatment.|-|-|None
A lice shampoo from flower extracts.|Pyrethrins with piperonyl butoxide (Rid) is an OTC first-line lice treatment that is repeated in 7-10 days because it does not kill all eggs.|RID the lice, then REPEAT.|Leave on 10 minutes; repeat in 7-10 days.|Avoid with ragweed or chrysanthemum allergy.|Permethrin|Permethrin, Malathion, Ivermectin Topical, Spinosad|None
`);

DB.add("lindane","Lindane","HM PE TX",`
Lindane (gamma benzene hexachloride) 1% shampoo and lotion|Generic lindane shampoo and lotion (Kwell, brand discontinued)|Lindane|Pediculicide and scabicide (second line)|Organochlorine; GABA-A antagonist in insects and humans|Not controlled
An older lice and scabies treatment now reserved for second-line use.|Overstimulates the nervous system of lice and mites, killing them.|Lice or scabies only when safer treatments have failed or cannot be used.
Blocks GABA-A chloride channels in arthropod nerves, causing paralysis and death; absorbed through human skin it can cause CNS excitation and seizures.|GABA-A chloride channel|Antagonist|Kills lice and mites; human neurotoxicity
Second-line treatment of head lice (shampoo) and scabies (lotion) in patients who cannot tolerate or have failed first-line therapy (label)|-|Not given by EMS|-
Premature infants; uncontrolled seizure disorders; crusted (Norwegian) scabies and conditions that increase absorption (atopic dermatitis, psoriasis, broken skin)|Infants, children, older adults, people weighing under 110 lb (50 kg), HIV, seizure history, drugs that lower seizure threshold
Boxed warning: serious neurologic adverse reactions including seizures and deaths, even with a single correct application.|Boxed warning: neurotoxicity (seizures and death); second-line only; use one application only; do not retreat.|Use only the amount needed; one application; do not cover with occlusive dressings.
Single application: shampoo left on 4 minutes then rinsed (lice); lotion thin layer neck to toes, washed off after 8-12 hours (scabies) (label)|Caution in children and people under 110 lb|Not applicable|1 application only|Do not repeat|Not applicable|-|-
Topical|-|-|-|-|-|-|-|Topical|-|-|-|Do not use right after a bath; wear gloves to apply; supervise application
-|-|-|-|Hepatic|Renal|-
Itching, skin irritation|Dizziness, headache|Seizures, death
Drugs that lower seizure threshold (antidepressants, antipsychotics, isoniazid, meperidine, theophylline, cyclosporine)|Seizure-threshold-lowering drugs|-|-|-
-|-|-|-|-|-|Seizures|-|-|Neurologic status
Use only if clearly needed|Interrupt breastfeeding for 24 hours|Caution; avoid in premature infants|Caution|-|-
Excess application or ingestion|Vomiting, tremor, seizures|Organochlorine CNS toxicity|Benzodiazepines for seizures; remove from skin; supportive care|None|None
Not given by EMS.|A lice or scabies product that can cause seizures, especially in small children or with repeated use.|-|-|-|Reapplying because itching persists.|Seizure-threshold-lowering drugs.|Itching after scabies treatment can last weeks; it is not a reason to reapply lindane.
Lice or scabies.|Second-line treatment.|How much was applied and when.|Seizures.|None
An old lice and scabies product that can cause seizures.|Lindane is a second-line organochlorine pediculicide and scabicide with a boxed warning for seizures and death; use one application only.|LINDANE: LAST-line, ONE time.|Boxed warning: neurotoxicity, seizures.|Contraindicated in premature infants and uncontrolled seizures.|Permethrin|Permethrin, Malathion, Ivermectin|None
`);

DB.add("mafenide","Mafenide","ED ICU TR",`
Mafenide acetate (topical cream 85 mg/g and solution)|Sulfamylon|Sulfamylon|Topical antimicrobial (burns)|Sulfonamide-type (methylated sulfonamide) antibacterial; carbonic anhydrase inhibitor|Not controlled
A burn cream that penetrates thick burn scab (eschar).|Kills bacteria in deep burns, including Pseudomonas.|Adjunct for second- and third-degree burns, especially deep or infected burns and burns over cartilage (ears).
Inhibits bacterial folate synthesis-related pathways and has broad gram-negative activity including Pseudomonas; diffuses through eschar; it and its metabolite inhibit carbonic anhydrase.|Bacterial targets; carbonic anhydrase (human)|Inhibitor|Controls burn wound bacteria; can cause metabolic acidosis
Adjunctive therapy of second- and third-degree burns (cream); solution for meshed autografts (label)|Burns of the ear (penetrates cartilage)|Not given by EMS|-
Hypersensitivity to mafenide|Sulfonamide allergy (cross-sensitivity possible); kidney impairment; lung disease (acidosis)
Metabolic acidosis (carbonic anhydrase inhibition), usually compensated by hyperventilation.|-|Painful burning on application. Monitor acid-base status in large burns or kidney or lung disease.
Cream: apply 1-2 times daily to a thickness of about 1/16 inch over the cleansed burn (label)|Per label|Not applicable|-|Once or twice daily|Not applicable|Use caution|-
Topical|-|-|-|-|-|-|-|Topical cream or solution|-|-|-|Sterile gloves; keep burn covered with cream at all times
-|-|-|-|Metabolized (carbonic anhydrase-inhibiting metabolite)|Renal|-
Pain or burning on application|Rash, metabolic acidosis|Severe hypersensitivity, acidosis with respiratory compromise
-|-|-|-|-
-|-|-|-|-|Hyperventilation (compensation)|-|-|Blood gases, electrolytes (chloride)|Wound appearance, pain
Use only if clearly needed|-|Per label|-|Use caution|-
Large burn area|Hyperventilation, acidosis|Metabolic acidosis|Stop or reduce use; supportive care|None|None
Not given by EMS.|A burn-unit cream that hurts and can cause metabolic acidosis.|-|-|-|-|-|Mafenide penetrates eschar and cartilage but stings and causes metabolic acidosis; silver sulfadiazine does not penetrate as well and can cause leukopenia.
Recent serious burn.|Burn wound care.|Burn size, pain control.|Metabolic acidosis.|None
A strong burn cream that soaks through scabs.|Mafenide (Sulfamylon) is a topical burn antimicrobial that penetrates eschar and cartilage but causes pain and metabolic acidosis.|MAFENIDE = MAKES acid (carbonic anhydrase inhibition).|Penetrates eschar and ear cartilage.|Metabolic acidosis from carbonic anhydrase inhibition.|Silver sulfadiazine|Silver Sulfadiazine, Bacitracin|None
`);

DB.add("pivmecillinam","Pivmecillinam","HM",`
Pivmecillinam hydrochloride|Pivya|Pivya|Antibiotic|Penicillin-class (amidinopenicillin) prodrug of mecillinam|Not controlled
An oral penicillin-type antibiotic for bladder infections.|Kills gram-negative urinary bacteria such as E. coli.|Uncomplicated urinary tract infection (cystitis) in adult women.
Prodrug hydrolyzed to mecillinam, which binds penicillin-binding protein 2 (PBP2) of gram-negative bacteria, disrupting cell wall synthesis.|Penicillin-binding protein 2|Inhibitor|Bactericidal against E. coli, Proteus mirabilis, Klebsiella pneumoniae
Uncomplicated UTI in adult women caused by susceptible E. coli, Proteus mirabilis or Klebsiella pneumoniae (label)|-|Not given by EMS|-
Serious hypersensitivity to beta-lactams; primary or secondary carnitine deficiency; porphyria|Infections other than uncomplicated cystitis
Hypersensitivity reactions including anaphylaxis.|-|Pivalate in the prodrug lowers carnitine, more with long or repeated courses. Clostridioides difficile-associated diarrhea possible.
185 mg PO three times daily for 3-7 days (label)|Not established|Not applicable|555 mg/day|Three times daily|Not applicable|See label|-
PO|-|-|-|-|Tablets|-|-|-|-|Swallow whole|-|Take with a full glass of water while sitting or standing
Hours|About 1-1.5 h (mecillinam)|-|About 1 h (mecillinam)|Hydrolyzed to mecillinam and pivalate|Renal|Low
Nausea, diarrhea|Hypersensitivity, C. difficile diarrhea|Anaphylaxis
Valproate (pivalate lowers carnitine), probenecid, methotrexate|Other carnitine-depleting drugs|-|-|-
-|-|-|-|-|-|-|-|-|UTI symptoms resolving
Use only if clearly needed|Ask a health professional|Not established|-|See label|-
Limited data|GI upset|-|Supportive care|None|None
Not given by EMS.|A newer US option for simple bladder infections, long used in Europe.|-|-|-|-|Valproate (carnitine).|Pivmecillinam's pivalate can deplete carnitine; avoid in carnitine deficiency.
Bladder infection.|Short course for uncomplicated cystitis.|Penicillin allergy.|Allergic reaction.|Incomplete treatment
A penicillin-type pill for simple UTIs.|Pivmecillinam (Pivya) is an oral PBP2-targeting penicillin prodrug for uncomplicated cystitis in women, 185 mg three times daily for 3-7 days.|PIVmecillinam: PIVot to the bladder (PBP2).|Contraindicated in carnitine deficiency and porphyria.|PBP2 target; gram-negative uropathogens.|Penicillin V (name)|Nitrofurantoin, Fosfomycin, Trimethoprim-Sulfamethoxazole|None
`);

DB.add("ciprofloxacin-dexamethasone-otic","Ciprofloxacin-Dexamethasone Otic","HM PE",`
Ciprofloxacin 0.3% and dexamethasone 0.1% otic suspension|Ciprodex|Ciprodex|Otic antibiotic plus corticosteroid|Fluoroquinolone plus glucocorticoid|Not controlled
Ear drops that combine an antibiotic and a steroid.|Kills ear bacteria and calms swelling.|Swimmer's ear (acute otitis externa) and ear infections draining through ear tubes.
Ciprofloxacin inhibits bacterial DNA gyrase and topoisomerase IV (covers Pseudomonas and Staphylococcus aureus); dexamethasone reduces inflammation and swelling of the ear canal.|DNA gyrase, topoisomerase IV; glucocorticoid receptor|Inhibitor; agonist|Clears infection; less pain and swelling
Acute otitis externa (age 6 months and older); acute otitis media with tympanostomy tubes (age 6 months and older) (label)|-|Not given by EMS|-
Viral infections of the external ear canal (herpes simplex, varicella); hypersensitivity to quinolones|Fungal ear infection (otomycosis)
Not for injection or for use in the eye.|-|Prolonged use can lead to fungal overgrowth. Stop if a rash or allergic reaction occurs.
4 drops into the affected ear twice daily for 7 days (label)|Same, age 6 months and older (label)|Not applicable|Twice daily for 7 days|Twice daily|Not applicable|-|-
Otic|-|-|-|-|-|-|-|Otic drops|-|Shake well; warm the bottle in the hands to avoid dizziness|-|Lie with affected ear up for 60 seconds; for tubes, pump the tragus 5 times
Days of symptom improvement|-|-|-|-|-|-
Ear discomfort, itching|Fungal superinfection|Hypersensitivity
None significant (topical)|-|-|-|-
-|-|-|-|-|-|Dizziness with cold drops|-|-|Ear pain, drainage
Ask a health professional|Ask a health professional|6 months and older|-|-|-
Not expected with ear use|-|-|Supportive|None|None
Not given by EMS.|Common prescription ear drops; safe with ear tubes.|-|-|-|-|-|Quinolone otic drops are preferred when the eardrum is not intact because they are not ototoxic.
Ear infection or ear tubes.|Swimmer's ear or tube drainage.|-|-|None
Ear drops with an antibiotic and steroid.|Ciprodex (ciprofloxacin-dexamethasone otic) treats acute otitis externa and otorrhea through ear tubes, 4 drops twice daily for 7 days.|CIPRO-DEX: CIPRO kills, DEX calms.|Safe with ear tubes (non-ototoxic).|4 drops twice daily for 7 days.|Ciprofloxacin ophthalmic|Ofloxacin Otic, Neomycin-Polymyxin-Hydrocortisone Otic|None
`);

DB.add("ofloxacin-otic","Ofloxacin Otic","HM PE",`
Ofloxacin 0.3% otic solution|Floxin Otic (brand discontinued); generics|Ofloxacin ear drops|Otic antibiotic|Fluoroquinolone|Not controlled
Antibiotic ear drops.|Kills bacteria in the ear canal or middle ear.|Swimmer's ear, and middle-ear infections that drain through a perforated eardrum or ear tubes.
Inhibits bacterial DNA gyrase and topoisomerase IV; active against Pseudomonas aeruginosa and Staphylococcus aureus.|DNA gyrase, topoisomerase IV|Inhibitor|Clears ear infection
Otitis externa (age 6 months and older); chronic suppurative otitis media with perforated eardrum (age 12 and older); acute otitis media with tympanostomy tubes (age 1-12) (label)|-|Not given by EMS|-
Hypersensitivity to quinolones|Fungal ear infection
Not for injection or for use in the eye.|-|Prolonged use can lead to fungal overgrowth.
Otitis externa age 13 and older: 10 drops into the affected ear once daily for 7 days (label)|Otitis externa age 6 months to 13 years: 5 drops once daily for 7 days; AOM with tubes age 1-12: 5 drops twice daily for 10 days (label)|Not applicable|Per indication|Once or twice daily|Not applicable|-|-
Otic|-|-|-|-|-|-|-|Otic drops|-|Warm the bottle in the hands to avoid dizziness|-|Lie with affected ear up for 5 minutes; pump the tragus for middle-ear indications
Days of symptom improvement|-|-|-|-|-|-
Ear itching, taste changes|Fungal superinfection|Hypersensitivity
None significant (topical)|-|-|-|-
-|-|-|-|-|-|Dizziness with cold drops|-|-|Ear pain, drainage
Ask a health professional|Ask a health professional|Per indication age limits|-|-|-
Not expected with ear use|-|-|Supportive|None|None
Not given by EMS.|Antibiotic ear drops safe with a perforated eardrum.|-|-|-|-|-|Fluoroquinolone otic drops are the choice when the eardrum is not intact.
Ear infection.|Swimmer's ear or draining ear.|-|-|None
Antibiotic ear drops that are safe with a hole in the eardrum.|Ofloxacin otic is a fluoroquinolone ear drop for otitis externa, chronic suppurative otitis media and tube otorrhea.|OFLOX for OTitis.|Non-ototoxic: safe with perforation or tubes.|Otitis externa: once daily for 7 days.|Ofloxacin ophthalmic|Ciprofloxacin-Dexamethasone Otic, Neomycin-Polymyxin-Hydrocortisone Otic|None
`);

DB.add("neomycin-polymyxin-hydrocortisone-otic","Neomycin-Polymyxin-Hydrocortisone Otic","HM PE",`
Neomycin sulfate, polymyxin B sulfate and hydrocortisone otic suspension or solution|Cortisporin Otic (brand discontinued); generics|Cortisporin otic|Otic antibiotic plus corticosteroid|Aminoglycoside plus polymyxin plus glucocorticoid|Not controlled
Ear drops with two antibiotics and a steroid.|Kills ear-canal bacteria and reduces swelling and itching.|Bacterial infection of the outer ear canal (otitis externa).
Neomycin binds the bacterial 30S ribosome; polymyxin B disrupts gram-negative cell membranes (including Pseudomonas); hydrocortisone reduces inflammation.|30S ribosome; bacterial cell membrane; glucocorticoid receptor|Inhibitor; disruptor; agonist|Clears infection; less swelling and itching
Superficial bacterial infections of the external auditory canal (label)|Infected mastoidectomy cavities (label)|Not given by EMS|-
Hypersensitivity to any component; viral infections of the ear canal (herpes simplex, varicella)|Perforated eardrum or ear tubes (ototoxicity risk); neomycin allergy
Neomycin is ototoxic if it reaches the middle ear: avoid with a perforated eardrum or ear tubes.|-|Neomycin causes allergic contact dermatitis in some people (worsening itch and redness). Use no longer than 10 days.
Adults: 4 drops into the affected ear 3-4 times daily (label)|Children: 3 drops 3-4 times daily (label)|Not applicable|10 days|3-4 times daily|Not applicable|-|-
Otic|-|-|-|-|-|-|-|Otic drops|-|Shake suspension; warm the bottle in the hands|-|Lie with affected ear up for about 5 minutes
Days of symptom improvement|-|-|-|-|-|-
Stinging, itching|Allergic contact dermatitis (neomycin), fungal overgrowth|Ototoxicity if the eardrum is not intact
None significant (topical)|-|-|-|-
-|-|-|-|-|-|Hearing loss or dizziness|-|-|Ear pain, rash
Ask a health professional|Ask a health professional|Per label|-|-|-
Not expected with ear use|-|-|Supportive|None|None
Not given by EMS.|Older combination ear drops; not for a perforated eardrum.|-|-|-|Using it with ear tubes or a perforated eardrum.|-|With a non-intact eardrum choose a fluoroquinolone otic drop instead.
Swimmer's ear.|Outer ear infection.|Ear tubes, perforation.|-|None
Older antibiotic-steroid ear drops.|Neomycin-polymyxin-hydrocortisone otic treats otitis externa but is avoided with a non-intact eardrum because neomycin is ototoxic.|NEO = NO holes (no perforation).|Ototoxic if it reaches the middle ear.|Neomycin contact allergy.|Neomycin-Polymyxin-Bacitracin (Neosporin)|Ciprofloxacin-Dexamethasone Otic, Ofloxacin Otic|None
`);

DB.add("ferrous-gluconate","Ferrous Gluconate","HM OB PE",`
Ferrous gluconate|Fergon; generics (324-325 mg tablets)|Ferrous gluconate|Iron supplement (OTC)|Iron salt (about 12% elemental iron)|Not controlled (OTC)
An iron pill with less elemental iron per tablet than ferrous sulfate.|Supplies iron to make hemoglobin.|Iron deficiency and iron deficiency anemia.
Ferrous iron is absorbed in the duodenum and used for hemoglobin, myoglobin and enzyme synthesis.|Not receptor-based|Not applicable|Restores iron stores and hemoglobin
Iron deficiency and iron supplementation (supplement and drug facts)|-|Not given by EMS|-
Hemochromatosis and iron overload; hemolytic anemias not caused by iron deficiency|Peptic ulcer, inflammatory bowel disease, repeated transfusions
Accidental iron overdose is a leading cause of fatal poisoning in children under 6 (required label warning).|-|Dose by elemental iron: a 324 mg tablet supplies about 38 mg elemental iron.
Dose by elemental iron per clinician; for deficiency often 1 tablet once daily or every other day|Weight-based elemental iron per clinician|Elemental iron mg/kg per clinician|Per clinician|Daily or every other day|Not applicable|-|-
PO|-|-|-|-|Tablets|-|-|-|-|-|-|Best absorbed on an empty stomach; vitamin C helps; separate from antacids and calcium
-|-|-|-|-|Mostly fecal (unabsorbed); small losses|-
Constipation, dark stools, nausea|GI upset|Iron poisoning in overdose
Levothyroxine, tetracyclines, fluoroquinolones, bisphosphonates (separate dosing); antacids, PPIs, calcium (lower absorption)|-|Tea, coffee, dairy reduce absorption|-|-
-|-|-|-|-|-|-|-|CBC, ferritin, iron studies|Stool color expected to darken
Common use|Compatible|Childproof storage|-|-|-
Elemental iron about 20 mg/kg or more may cause GI symptoms; about 60 mg/kg or more can be serious|Vomiting, diarrhea, GI bleeding, then shock, acidosis and liver failure|Iron poisoning in stages|Supportive care; deferoxamine for severe toxicity; contact Poison Control|Deferoxamine|Deferoxamine
Not given by EMS.|Count elemental iron, not tablet weight, in a child's ingestion.|Number of tablets, product, child's weight.|Vomiting, perfusion, mental status.|-|Using tablet weight instead of elemental iron in toxicity math.|-|Elemental iron: gluconate about 12%, sulfate about 20%, fumarate about 33%.
Iron deficiency or pregnancy.|Anemia treatment or prevention.|Pediatric access to pills.|Pediatric iron poisoning.|None
An iron pill with about 38 mg iron per tablet.|Ferrous gluconate is an iron salt (about 12% elemental iron) for iron deficiency; overdose risk is calculated from elemental iron.|GLUconate = Gentle, Low iron (12%).|324 mg tablet = about 38 mg elemental iron.|Deferoxamine is the antidote for severe iron poisoning.|Ferrous sulfate|Ferrous Sulfate, Ferrous Fumarate|Deferoxamine
`);

DB.add("ferrous-fumarate","Ferrous Fumarate","HM OB PE",`
Ferrous fumarate|Ferretts, Hemocyte; generics (324-325 mg tablets); many prenatal vitamins|Ferrous fumarate|Iron supplement (OTC)|Iron salt (about 33% elemental iron)|Not controlled (OTC)
An iron pill with more elemental iron per tablet than ferrous sulfate.|Supplies iron to make hemoglobin.|Iron deficiency and iron deficiency anemia.
Ferrous iron is absorbed in the duodenum and used for hemoglobin, myoglobin and enzyme synthesis.|Not receptor-based|Not applicable|Restores iron stores and hemoglobin
Iron deficiency and iron supplementation (supplement and drug facts)|-|Not given by EMS|-
Hemochromatosis and iron overload; hemolytic anemias not caused by iron deficiency|Peptic ulcer, inflammatory bowel disease, repeated transfusions
Accidental iron overdose is a leading cause of fatal poisoning in children under 6 (required label warning).|-|Dose by elemental iron: a 324-325 mg tablet supplies about 106 mg elemental iron.
Dose by elemental iron per clinician; for deficiency often 1 tablet once daily or every other day|Weight-based elemental iron per clinician|Elemental iron mg/kg per clinician|Per clinician|Daily or every other day|Not applicable|-|-
PO|-|-|-|-|Tablets|-|-|-|-|-|-|Best absorbed on an empty stomach; vitamin C helps; separate from antacids and calcium
-|-|-|-|-|Mostly fecal (unabsorbed); small losses|-
Constipation, dark stools, nausea|GI upset|Iron poisoning in overdose
Levothyroxine, tetracyclines, fluoroquinolones, bisphosphonates (separate dosing); antacids, PPIs, calcium (lower absorption)|-|Tea, coffee, dairy reduce absorption|-|-
-|-|-|-|-|-|-|-|CBC, ferritin, iron studies|Stool color expected to darken
Common use|Compatible|Childproof storage|-|-|-
Elemental iron about 20 mg/kg or more may cause GI symptoms; about 60 mg/kg or more can be serious|Vomiting, diarrhea, GI bleeding, then shock, acidosis and liver failure|Iron poisoning in stages|Supportive care; deferoxamine for severe toxicity; contact Poison Control|Deferoxamine|Deferoxamine
Not given by EMS.|Fumarate tablets carry the most elemental iron per tablet: fewer tablets reach a toxic dose.|Number of tablets, product, child's weight.|Vomiting, perfusion, mental status.|-|Using tablet weight instead of elemental iron in toxicity math.|-|Elemental iron: fumarate about 33%, sulfate about 20%, gluconate about 12%.
Iron deficiency or pregnancy.|Anemia treatment or prevention.|Pediatric access to pills.|Pediatric iron poisoning.|None
An iron pill with about 106 mg iron per tablet.|Ferrous fumarate is the iron salt with the most elemental iron (about 33%); overdose risk is calculated from elemental iron.|FUMarate = FULL of iron (33%).|324-325 mg tablet = about 106 mg elemental iron.|Deferoxamine is the antidote for severe iron poisoning.|Ferrous sulfate|Ferrous Sulfate, Ferrous Gluconate|Deferoxamine
`);

DB.add("demeclocycline","Demeclocycline","HM",`
Demeclocycline hydrochloride|Declomycin (brand discontinued); generics|Demeclocycline|Antibiotic; used off-label for SIADH|Tetracycline-class antibiotic|Not controlled
A tetracycline antibiotic best known for treating chronic low sodium from SIADH.|Kills bacteria; makes the kidney ignore antidiuretic hormone.|Labeled for bacterial infections; used off-label for chronic hyponatremia from SIADH.
Binds the bacterial 30S ribosome, blocking protein synthesis; separately interferes with ADH (vasopressin) action in the collecting duct, causing a nephrogenic diabetes insipidus effect that raises serum sodium.|Bacterial 30S ribosome; collecting duct ADH signaling|Inhibitor|Free-water loss raising sodium; antibacterial effect
Infections caused by susceptible organisms (label)|Chronic SIADH with hyponatremia (off-label)|Not given by EMS|SIADH
Hypersensitivity to tetracyclines|Children under 8 and pregnancy (tooth discoloration); kidney or liver disease, cirrhosis (kidney injury)
Photosensitivity is more frequent than with other tetracyclines.|-|Nephrotoxicity, especially in cirrhosis or heart failure. Onset of sodium effect takes days. Separate from calcium, iron, antacids.
Antibacterial: 150 mg PO four times daily or 300 mg twice daily (label)|Over 8 years: weight-based per label|Not applicable|See label|Divided doses|Not applicable|Use caution; avoid in significant impairment|Use caution
PO|-|-|-|-|Tablets|-|-|-|-|-|-|Take with water on an empty stomach; separate from dairy, calcium, iron, antacids
Hours (antibacterial); days (sodium effect)|3-6 hours|-|About 10-17 hours|Hepatic (minor)|Renal and fecal|About 40-90%
Photosensitivity, GI upset|Nephrogenic diabetes insipidus effect, kidney injury|Severe kidney injury in cirrhosis
Calcium, magnesium, aluminum, iron, zinc products (lower absorption); warfarin; isotretinoin|-|Dairy lowers absorption|-|-
-|-|-|-|-|-|-|-|Sodium, creatinine, BUN|Urine output, thirst, sun exposure
Avoid (teeth and bone)|Avoid|Avoid under 8|Kidney function|Use caution|Use caution
Overdose|GI upset; kidney injury|-|Supportive care|None|None
Not given by EMS.|An antibiotic used in some patients to keep sodium up in chronic SIADH.|-|-|-|-|Antacids, iron.|Demeclocycline treats SIADH by causing a nephrogenic DI effect.
Chronic low sodium (SIADH) or infection.|Long-term sodium control.|Sodium level, kidney function.|Kidney injury, dehydration.|Sodium may fall again
A tetracycline that raises low sodium.|Demeclocycline is a tetracycline antibiotic used off-label for chronic SIADH because it blocks ADH effect at the kidney.|DEMEClocycline DEMOLISHES ADH effect.|Causes nephrogenic DI.|Photosensitivity; avoid under 8 and in pregnancy.|Doxycycline|Doxycycline, Tolvaptan, Tetracycline|None
`);

DB.add("mineral-oil","Mineral Oil (Laxative)","HM PE",`
Mineral oil (oral and rectal)|Generic mineral oil USP; Fleet Mineral Oil Enema|Mineral oil|Lubricant laxative (OTC)|Petroleum-derived lubricant|Not controlled (OTC)
An oily OTC laxative taken by mouth or as an enema.|Coats stool so it slides out more easily.|Occasional constipation.
Coats the stool and intestinal wall, reducing water absorption from stool and easing passage; not absorbed in meaningful amounts.|Not receptor-based|Not applicable|Softer stool, easier passage
Relief of occasional constipation (OTC label)|Fecal impaction (enema)|Not given by EMS|-
Children under 6 years (oral); bedridden people, swallowing problems, infants and older adults at aspiration risk; nausea, vomiting or abdominal pain|Pregnancy; use with docusate (stool softeners)
Aspiration of oral mineral oil can cause lipoid pneumonia.|-|Long-term use can lower absorption of vitamins A, D, E and K. Do not take at bedtime lying down.
Oral adults and children 12 and older: 15-45 mL once daily (OTC label)|Oral children 6-11: 5-15 mL once daily (OTC label)|Not applicable|45 mL/day (adult oral)|Once daily|Not applicable|-|-
PO, rectal|-|-|-|-|Liquid|-|-|Rectal enema|-|-|-|Take oral doses upright, not at bedtime; separate from meals and vitamins
6-8 hours (oral); 2-15 minutes (enema)|-|-|-|Not absorbed|Fecal|Not applicable
Oily leakage from the rectum, cramping|Fat-soluble vitamin deficiency with long use|Lipoid pneumonia after aspiration
Docusate (increases mineral oil absorption); fat-soluble vitamins (lower absorption)|Stool softeners|Take apart from meals|-|-
-|-|-|-|-|Cough, fever, infiltrate after aspiration|-|-|-|Bowel movements
Avoid prolonged use|Ask a health professional|Not under 6 (oral)|Aspiration risk|-|-
Aspiration rather than overdose|Cough, shortness of breath, fever|Lipoid pneumonia|Supportive respiratory care|None|None
Not given by EMS.|A laxative that causes pneumonia if inhaled, a risk in frail older adults and small children.|-|-|-|Giving it to a child or older adult who chokes or lies flat.|Docusate.|Lipoid pneumonia is the key danger of oral mineral oil.
Constipation.|OTC bowel relief.|Swallowing problems.|Aspiration pneumonia.|None
An oily laxative that greases the stool.|Mineral oil is an OTC lubricant laxative; aspiration can cause lipoid pneumonia, and long use lowers fat-soluble vitamins.|Mineral OIL: OIL in the lungs is the danger.|Not under 6 years by mouth.|Lipoid pneumonia from aspiration.|Docusate|Docusate, Polyethylene Glycol, Bisacodyl|None
`);

/* ---------- bindings: the same fields the existing cards use ---------- */
(function () {
  /* drug groups (BugDex lists, Learn/Practice scopes, the topic tree and the Practice "Drug class" keywords all read g.ids) */
  var GR = {
    "Seizure / Antiepileptic": ["pentobarbital"],
    "ICU Sedation / Analgesia": ["pentobarbital"],
    "IV Fluids & Electrolytes": ["sodium-acetate"],
    "Antivirals / HIV / Hepatitis": ["molnupiravir", "emtricitabine-tenofovir-alafenamide"],
    "Antivirals": ["molnupiravir", "rimantadine"],
    "Diabetes": ["insulin-aspart-protamine-aspart", "insulin-lispro-protamine-lispro", "chlorpropamide", "tolbutamide"],
    "Analgesics / Pain": ["butalbital-acetaminophen-caffeine", "aspirin-acetaminophen-caffeine"],
    "Migraine": ["butalbital-acetaminophen-caffeine", "aspirin-acetaminophen-caffeine"],
    "Sleep": ["acetaminophen-diphenhydramine"],
    "Ophthalmology (Eye Drops & Injections)": ["tetrahydrozoline", "naphazoline"],
    "GI": ["sodium-phosphate-enema", "mineral-oil"],
    "Vitamins & Supplements": ["fluoride", "calcium-citrate", "ferrous-gluconate", "ferrous-fumarate"],
    "Dermatology": ["salicylic-acid-topical", "mafenide"],
    "Antiparasitics / Antimalarials": ["pyrethrins-piperonyl-butoxide", "lindane"],
    "Antibiotics": ["pivmecillinam", "ciprofloxacin-dexamethasone-otic", "ofloxacin-otic", "neomycin-polymyxin-hydrocortisone-otic", "demeclocycline"],
    "Blood / Hematology": ["ferrous-gluconate", "ferrous-fumarate"],
    "Renal / Electrolyte": ["demeclocycline"],
    "Over-the-Counter Remedies": ["aspirin-acetaminophen-caffeine", "acetaminophen-diphenhydramine", "tetrahydrozoline", "naphazoline", "sodium-phosphate-enema",
      "carbamide-peroxide", "calcium-citrate", "salicylic-acid-topical", "pyrethrins-piperonyl-butoxide", "mineral-oil"]
  };
  (DB.GROUPS || []).forEach(function (g) {
    var add = GR[g.name]; if (!add) return;
    g.ids = g.ids || [];
    add.forEach(function (id) { if (g.ids.indexOf(id) < 0) { g.ids.push(id); g.list = (g.list ? g.list + "," : "") + id; } });
  });
  /* board-only first-generation sulfonylureas: medical-school scope, left out of the core nursing list like other MEDIDS drugs */
  DB.MEDIDS = DB.MEDIDS || [];
  ["chlorpropamide", "tolbutamide"].forEach(function (id) { if (DB.MEDIDS.indexOf(id) < 0) DB.MEDIDS.push(id); });
  DB._nskip = null; DB._ncache = {};
})();

/* patient education | nursing considerations | citations (same loader as data.js) */
DB.addExt(`
pentobarbital|Your loved one is in a medicine-induced deep sleep to stop seizures or protect the brain; the team watches breathing, blood pressure and brain waves continuously.|Give IV no faster than 50 mg/min through a large, secure line; airway secured and vasopressor ready; continuous EEG, arterial BP and temperature; watch for ileus and infection; check for extravasation.|FDA prescribing information (DailyMed): Nembutal Sodium (pentobarbital sodium injection);;Neurocritical Care Society Guideline for the Evaluation and Management of Status Epilepticus;;Brain Trauma Foundation Guidelines for the Management of Severe Traumatic Brain Injury
sodium-acetate|This is a salt added to your IV fluid or nutrition to balance sodium and acid in the blood.|Never give undiluted; verify mEq/mL strength and total sodium in the bag; monitor sodium, bicarbonate, potassium and fluid status.|FDA prescribing information (DailyMed): Sodium Acetate Injection, USP;;A.S.P.E.N. Safe Practices for Parenteral Nutrition
molnupiravir|Take 4 capsules every 12 hours for 5 days and finish the course; start within 5 days of symptoms. Do not use if pregnant; use effective birth control during treatment and after as directed. Not for anyone under 18.|Confirm symptom onset within 5 days, age 18 or older, pregnancy status; counsel on contraception; few drug interactions; monitor for worsening symptoms.|FDA Emergency Use Authorization Fact Sheet for Healthcare Providers: Lagevrio (molnupiravir);;IDSA Guidelines on the Treatment and Management of Patients with COVID-19
rimantadine|This flu medicine is rarely used now because most flu viruses are resistant to it. It does not work against influenza B.|Check seizure history, kidney and liver function; reduce dose in older nursing home residents; note current CDC guidance against adamantane use.|FDA prescribing information (DailyMed): Flumadine (rimantadine hydrochloride);;CDC Influenza Antiviral Medications: Summary for Clinicians
emtricitabine-tenofovir-alafenamide|Take one tablet every day; missed doses lower protection or allow HIV to resist treatment. Get HIV tests every 3 months on PrEP. Do not stop on your own if you have hepatitis B.|Confirm HIV-negative before PrEP and every 3 months; HBV serology; creatinine and urine protein; STI screening; adherence counseling; check for interacting rifamycins and anticonvulsants.|FDA prescribing information (DailyMed): Descovy (emtricitabine and tenofovir alafenamide);;CDC Preexposure Prophylaxis for the Prevention of HIV Infection in the United States: Clinical Practice Guideline;;DHHS Guidelines for the Use of Antiretroviral Agents in Adults and Adolescents with HIV
insulin-aspart-protamine-aspart|Roll the pen until the insulin is evenly cloudy; inject within 15 minutes before a meal and always eat afterward. Carry fast sugar for lows.|Confirm meal tray before giving; check glucose before meals and at bedtime; never IV; never use in a pump; teach resuspension and site rotation.|FDA prescribing information (DailyMed): NovoLog Mix 70/30;;American Diabetes Association Standards of Care in Diabetes
insulin-lispro-protamine-lispro|Roll the pen until the insulin is evenly cloudy; inject within 15 minutes before a meal and always eat afterward. Know whether you use 75/25 or 50/50.|Verify the 75/25 or 50/50 product; confirm meal; check glucose before meals and at bedtime; never IV or in a pump.|FDA prescribing information (DailyMed): Humalog Mix 75/25 and Humalog Mix 50/50;;American Diabetes Association Standards of Care in Diabetes
chlorpropamide|Take with breakfast; do not skip meals; avoid alcohol, which can cause flushing and low sugar. Low sugar from this medicine can come back for days.|Monitor glucose and sodium; prolonged hypoglycemia needs extended observation; avoid in older adults and kidney disease.|FDA drug labeling: chlorpropamide tablets, USP;;American Diabetes Association Standards of Care in Diabetes;;American Geriatrics Society Beers Criteria
tolbutamide|Take as directed with meals; carry fast sugar; tell every prescriber you take it because many drugs interact.|Monitor glucose; review CYP2C9 and protein-binding interactions (warfarin, fluconazole, sulfonamides).|FDA prescribing information (DailyMed): tolbutamide tablets;;American Diabetes Association Standards of Care in Diabetes
butalbital-acetaminophen-caffeine|Use only for occasional headaches; daily or frequent use causes rebound headaches and dependence. Do not drink alcohol or take other acetaminophen products.|Count total daily acetaminophen; screen for medication-overuse headache and sedative use; do not stop abruptly after heavy use (seizure risk).|FDA prescribing information (DailyMed): butalbital, acetaminophen and caffeine;;American Headache Society Consensus Statement on integrating new migraine treatments into clinical practice
aspirin-acetaminophen-caffeine|Adults: 2 caplets for a migraine, no more than 2 in 24 hours. Do not give to children or teens with flu or chickenpox. Avoid other acetaminophen or aspirin products.|Check for anticoagulants, ulcers, kidney or liver disease; overdose needs both acetaminophen and salicylate levels.|FDA OTC Drug Facts label (DailyMed): Excedrin Migraine;;American Headache Society Evidence Assessment of Migraine Pharmacotherapies (acute treatment)
acetaminophen-diphenhydramine|Take only at bedtime and not more than 2 caplets in 24 hours; do not combine with other acetaminophen, sleep aids or alcohol. Older adults may get confused or fall.|Avoid in older adults (anticholinergic burden); count acetaminophen; overdose needs a 4-hour acetaminophen level.|FDA OTC Drug Facts label (DailyMed): Tylenol PM;;American Geriatrics Society Beers Criteria
tetrahydrozoline|Use only in the eyes, no more than 4 times a day, and not for more than 3 days without advice. Keep the bottle locked away from children: swallowing it is dangerous.|For pediatric ingestion: monitor heart rate, BP, breathing and mental status; contact Poison Control.|FDA OTC Drug Facts label (DailyMed): Visine (tetrahydrozoline);;AAPCC / Poison Control;;Goldfrank's Toxicologic Emergencies, 11th ed.
naphazoline|Use only in the eyes and not for more than 3 days without advice. Keep away from children: swallowing it is dangerous.|For pediatric ingestion: monitor heart rate, BP, breathing and mental status; contact Poison Control.|FDA OTC Drug Facts label (DailyMed): naphazoline ophthalmic;;AAPCC / Poison Control;;Goldfrank's Toxicologic Emergencies, 11th ed.
sodium-phosphate-enema|Use one enema only in 24 hours. Do not use in children under 2. Call a clinician if it does not come out.|Screen kidney function, dehydration and interacting drugs; report a retained enema; watch for signs of low calcium.|FDA OTC Drug Facts label (DailyMed): Fleet Enema;;FDA Drug Safety Communication: over-the-counter sodium phosphate laxatives
carbamide-peroxide|Use 5-10 drops twice a day for no more than 4 days. Do not use if you have ear tubes, ear pain, drainage or a hole in the eardrum.|Screen for perforation or tubes; expect fizzing; refer for pain, dizziness or no improvement.|FDA OTC Drug Facts label (DailyMed): Debrox (carbamide peroxide);;AAO-HNSF Clinical Practice Guideline: Earwax (Cerumen Impaction)
fluoride|Give the exact dose for your child's age; keep tablets and gels out of reach. Ask whether your water already has fluoride.|Check local water fluoride before supplements; varnish per primary care protocol; for ingestions estimate mg/kg fluoride.|FDA prescribing information (DailyMed): sodium fluoride;;USPSTF Recommendation: Prevention of Dental Caries in Children Younger Than 5 Years;;American Academy of Pediatric Dentistry fluoride guidance
calcium-citrate|Take up to about 500-600 mg of elemental calcium at a time; it can be taken without food. Take it several hours apart from thyroid medicine and some antibiotics.|Separate from levothyroxine, tetracyclines, fluoroquinolones and iron; review total calcium and vitamin D intake.|NIH Office of Dietary Supplements: Calcium Fact Sheet for Health Professionals;;Bone Health and Osteoporosis Foundation Clinician's Guide to Prevention and Treatment of Osteoporosis
salicylic-acid-topical|Start with once a day for acne to limit dryness. Do not use wart removers if you have diabetes or poor circulation.|Screen for diabetes and peripheral vascular disease before wart products; avoid large-area use in children.|FDA OTC Drug Facts label (DailyMed): salicylic acid topical;;American Academy of Dermatology Guidelines of Care for the Management of Acne Vulgaris
pyrethrins-piperonyl-butoxide|Apply to dry hair, leave 10 minutes, rinse, comb out nits, and repeat in 7-10 days. Wash bedding and hats in hot water.|Ask about ragweed or chrysanthemum allergy; teach second treatment; resistance is common.|FDA OTC Drug Facts label (DailyMed): Rid (pyrethrins and piperonyl butoxide);;American Academy of Pediatrics Clinical Report: Head Lice;;CDC Head Lice: Treatment
lindane|Use only once, exactly as directed; never reapply even if itching continues. Wash it off on time.|Second-line only; one application; caution in children and people under 110 lb; screen for seizure history and seizure-threshold drugs.|FDA prescribing information (DailyMed): lindane shampoo and lotion (boxed warning);;FDA Public Health Advisory: Safety of Topical Lindane Products;;CDC Scabies and Lice Treatment guidance
mafenide|This burn cream can sting; the team gives pain medicine before dressing changes.|Premedicate for pain; apply about 1/16 inch and keep wound covered; monitor blood gases and chloride for metabolic acidosis; ask about sulfa allergy.|FDA prescribing information (DailyMed): Sulfamylon (mafenide acetate);;Sabiston Textbook of Surgery (burns)
pivmecillinam|Take 1 tablet three times a day with a full glass of water for the number of days prescribed; finish the course.|Check beta-lactam allergy; screen for carnitine deficiency or porphyria; watch for diarrhea.|FDA prescribing information (DailyMed): Pivya (pivmecillinam);;IDSA International Clinical Practice Guidelines for Acute Uncomplicated Cystitis and Pyelonephritis in Women
ciprofloxacin-dexamethasone-otic|Warm the bottle in your hands, shake, put 4 drops in the ear twice a day for 7 days, and lie with the ear up for a minute.|Teach administration (tragal pumping with tubes); reassess if no improvement in a few days.|FDA prescribing information (DailyMed): Ciprodex (ciprofloxacin and dexamethasone otic);;AAO-HNSF Clinical Practice Guideline: Acute Otitis Externa;;AAO-HNSF Clinical Practice Guideline: Tympanostomy Tubes in Children
ofloxacin-otic|Warm the bottle in your hands, use the drops as directed, and lie with the ear up for 5 minutes.|Teach administration; dose differs by indication and age; reassess if no improvement.|FDA prescribing information (DailyMed): ofloxacin otic solution 0.3%;;AAO-HNSF Clinical Practice Guideline: Acute Otitis Externa
neomycin-polymyxin-hydrocortisone-otic|Use the drops as directed for no more than 10 days; stop and call if itching or redness gets worse.|Confirm the eardrum is intact and no ear tubes; watch for neomycin contact allergy.|FDA prescribing information (DailyMed): neomycin, polymyxin B sulfates and hydrocortisone otic;;AAO-HNSF Clinical Practice Guideline: Acute Otitis Externa
ferrous-gluconate|Take on an empty stomach if you can, with vitamin C; stools will turn dark. Keep iron locked away from children.|Separate from calcium, antacids, levothyroxine and some antibiotics; monitor CBC and ferritin; in ingestions calculate elemental iron.|NIH Office of Dietary Supplements: Iron Fact Sheet for Health Professionals;;FDA iron-containing products accidental overdose warning (21 CFR 101.17);;Goldfrank's Toxicologic Emergencies, 11th ed.
ferrous-fumarate|Take on an empty stomach if you can, with vitamin C; stools will turn dark. Keep iron locked away from children.|Separate from calcium, antacids, levothyroxine and some antibiotics; monitor CBC and ferritin; in ingestions calculate elemental iron.|NIH Office of Dietary Supplements: Iron Fact Sheet for Health Professionals;;FDA iron-containing products accidental overdose warning (21 CFR 101.17);;Goldfrank's Toxicologic Emergencies, 11th ed.
demeclocycline|Take with water on an empty stomach, away from dairy, calcium and iron; avoid sun and use sunscreen.|Monitor sodium, creatinine and urine output; avoid in cirrhosis; separate from polyvalent cations.|FDA prescribing information (DailyMed): demeclocycline hydrochloride tablets;;Diagnosis, Evaluation, and Treatment of Hyponatremia: Expert Panel Recommendations;;European Clinical Practice Guideline on Diagnosis and Treatment of Hyponatraemia
mineral-oil|Take sitting up and not at bedtime; do not give to children under 6 or anyone who has trouble swallowing.|Screen for aspiration risk and dysphagia; avoid with docusate; long use lowers fat-soluble vitamins.|FDA OTC Drug Facts label (DailyMed): mineral oil;;NASPGHAN/ESPGHAN Evaluation and Treatment of Functional Constipation in Infants and Children
`);

/* route wording: rl = nursing summary, rh = hold/notify, ml = physician summary, mp = physician pearl (same shape as data2.js) */
Object.assign(DB.RW, {
  "pentobarbital": { rl: "Given IV in the ICU for refractory seizures or intracranial pressure; secured airway, arterial line and EEG monitoring are expected.", rh: "Notify the provider for hypotension, loss of EEG goal, extravasation, or temperature below goal.", ml: "Short-acting barbiturate GABA-A modulator used to EEG burst suppression for refractory status epilepticus or refractory ICP.", mp: "Coma doses abolish brain-stem reflexes; brain death cannot be assessed until the drug clears." },
  "sodium-acetate": { rl: "Added to IV fluids or parenteral nutrition as a sodium and bicarbonate source; never given undiluted.", rh: "Notify the provider for rising sodium, alkalosis, or fluid overload.", ml: "Sodium salt whose acetate is metabolized to bicarbonate 1:1; used in PN and fluids for metabolic acidosis.", mp: "Acetate replaces bicarbonate in PN because bicarbonate is incompatible in PN admixtures." },
  "molnupiravir": { rl: "Oral 5-day COVID-19 antiviral for high-risk adults started within 5 days of symptoms.", rh: "Hold and notify the provider if the patient is pregnant, under 18, or now needs hospital care.", ml: "Nucleoside analog prodrug causing SARS-CoV-2 lethal mutagenesis; EUA only, used when nirmatrelvir-ritonavir or remdesivir is not appropriate.", mp: "Few drug interactions, but excluded in pregnancy and under 18; contraception counseling required." },
  "rimantadine": { rl: "Older influenza A antiviral, rarely used because of resistance.", rh: "Notify the provider for seizures, confusion, or worsening flu symptoms.", ml: "Adamantane M2 channel blocker for influenza A only; CDC recommends against use due to resistance.", mp: "No activity against influenza B; less CNS toxicity than amantadine." },
  "emtricitabine-tenofovir-alafenamide": { rl: "Daily HIV treatment backbone or PrEP; confirm adherence and recent HIV testing.", rh: "Notify the provider for a positive HIV test on PrEP, hepatitis B flare symptoms, or rising creatinine.", ml: "FTC/TAF NRTI backbone for HIV treatment and PrEP (not labeled for receptive vaginal exposure).", mp: "Boxed warnings: HBV flare on stopping and resistance if PrEP is used during undiagnosed HIV." },
  "insulin-aspart-protamine-aspart": { rl: "Premixed 70/30 analog insulin given within 15 minutes before meals; confirm the meal first.", rh: "Hold and notify the provider if glucose is low, the patient is NPO, or not eating.", ml: "Premixed aspart protamine/aspart 70/30 for twice-daily basal-prandial coverage.", mp: "Cloudy suspension: resuspend; never IV or in a pump." },
  "insulin-lispro-protamine-lispro": { rl: "Premixed lispro insulin (75/25 or 50/50) given within 15 minutes before meals; confirm the meal first.", rh: "Hold and notify the provider if glucose is low, the patient is NPO, or not eating.", ml: "Premixed lispro protamine/lispro for twice-daily basal-prandial coverage.", mp: "Verify 75/25 versus 50/50; never IV or in a pump." },
  "chlorpropamide": { rl: "Old long-acting sulfonylurea; check glucose and sodium.", rh: "Hold and notify the provider for hypoglycemia, NPO status, or low sodium.", ml: "First-generation sulfonylurea with a long half-life, SIADH-like hyponatremia and disulfiram-like reaction.", mp: "Hypoglycemia can last days: prolonged observation and octreotide for recurrence." },
  "tolbutamide": { rl: "Old short-acting sulfonylurea; check glucose before meals.", rh: "Hold and notify the provider for hypoglycemia or NPO status.", ml: "Short-acting first-generation sulfonylurea metabolized by CYP2C9.", mp: "The UGDP study drug behind the sulfonylurea class cardiovascular-mortality warning." },
  "butalbital-acetaminophen-caffeine": { rl: "Combination headache medicine; count all acetaminophen sources and watch sedation.", rh: "Hold and notify the provider for sedation, total acetaminophen near the daily limit, or frequent daily use.", ml: "Barbiturate-acetaminophen-caffeine combination for tension headache; not recommended for migraine.", mp: "Medication-overuse headache and barbiturate withdrawal seizures with heavy use." },
  "aspirin-acetaminophen-caffeine": { rl: "OTC migraine and headache combination with aspirin and acetaminophen.", rh: "Hold and notify the provider for anticoagulant use, GI bleeding, or pediatric viral illness.", ml: "Acetaminophen-aspirin-caffeine OTC migraine therapy.", mp: "Overdose requires both acetaminophen and salicylate levels." },
  "acetaminophen-diphenhydramine": { rl: "OTC nighttime pain reliever with a sedating antihistamine.", rh: "Hold and notify the provider for confusion in older adults or total acetaminophen near the daily limit.", ml: "Acetaminophen plus diphenhydramine; Beers Criteria list first-generation antihistamines to avoid in older adults.", mp: "Overdose: early anticholinergic toxidrome, later acetaminophen hepatotoxicity." },
  "tetrahydrozoline": { rl: "OTC eye redness drop; toxic if swallowed by a child.", rh: "Notify the provider and Poison Control for any ingestion.", ml: "Imidazoline alpha agonist decongestant; ingestion causes clonidine-like toxicity.", mp: "Bradycardia, miosis and CNS depression in a child: consider imidazoline eye-drop ingestion." },
  "naphazoline": { rl: "OTC eye redness drop (alone or with pheniramine); toxic if swallowed.", rh: "Notify the provider and Poison Control for any ingestion.", ml: "Imidazoline alpha agonist decongestant; ingestion causes clonidine-like toxicity.", mp: "Same pediatric ingestion danger as tetrahydrozoline." },
  "sodium-phosphate-enema": { rl: "OTC phosphate enema; one dose in 24 hours only.", rh: "Hold and notify the provider for kidney disease, dehydration, a retained enema, or a child under 2.", ml: "Hyperosmotic sodium phosphate enema.", mp: "Retained or repeated doses cause hyperphosphatemia, hypocalcemia and acute kidney injury." },
  "carbamide-peroxide": { rl: "OTC cerumenolytic drops for up to 4 days.", rh: "Hold and notify the provider for ear pain, drainage, tubes, or perforation.", ml: "Urea hydrogen peroxide cerumenolytic.", mp: "Contraindicated with a non-intact eardrum." },
  "fluoride": { rl: "Fluoride supplement or varnish for caries prevention.", rh: "Notify the provider if the water supply already contains adequate fluoride or for a large ingestion.", ml: "Fluoride for caries prevention dosed by age and water fluoride; varnish in primary care.", mp: "Probable toxic dose about 5 mg/kg fluoride: hypocalcemia and arrhythmia risk." },
  "calcium-citrate": { rl: "Calcium supplement that can be taken with or without food.", rh: "Hold and notify the provider for high calcium or kidney stones.", ml: "Calcium salt (21% elemental) absorbed independently of gastric acid.", mp: "Preferred with PPIs, achlorhydria and after gastric bypass; separate from levothyroxine." },
  "salicylic-acid-topical": { rl: "OTC keratolytic for acne and warts.", rh: "Hold and notify the provider for diabetes or poor circulation with wart products, or skin breakdown.", ml: "Beta hydroxy acid keratolytic.", mp: "Large-area application in children can cause salicylism." },
  "pyrethrins-piperonyl-butoxide": { rl: "OTC lice shampoo; repeat in 7-10 days.", rh: "Notify the provider for ragweed allergy, live lice after two treatments, or a child under 2.", ml: "Pyrethrins with piperonyl butoxide synergist; not reliably ovicidal.", mp: "Resistance is common; second treatment needed." },
  "lindane": { rl: "Second-line lice or scabies treatment; single application only.", rh: "Hold and notify the provider for seizure history, low body weight, broken skin, or a request to reapply.", ml: "Organochlorine GABA-A antagonist; boxed warning for neurotoxicity.", mp: "Persistent itch after scabies treatment is not treatment failure; never retreat with lindane." },
  "mafenide": { rl: "Topical burn antimicrobial applied once or twice daily; painful on application.", rh: "Notify the provider for rapid breathing, metabolic acidosis, or rash.", ml: "Topical sulfonamide-type antimicrobial that penetrates eschar; carbonic anhydrase inhibition causes metabolic acidosis.", mp: "Choose it for deep burns and ear cartilage; expect pain and monitor acid-base status." },
  "pivmecillinam": { rl: "Oral antibiotic for uncomplicated cystitis, three times daily.", rh: "Hold and notify the provider for beta-lactam allergy, carnitine deficiency, or severe diarrhea.", ml: "Mecillinam prodrug targeting PBP2 of gram-negative uropathogens.", mp: "Pivalate lowers carnitine; contraindicated in carnitine deficiency and porphyria." },
  "ciprofloxacin-dexamethasone-otic": { rl: "Antibiotic-steroid ear drops for 7 days.", rh: "Notify the provider for worsening pain, rash, or no improvement.", ml: "Ciprofloxacin-dexamethasone otic for otitis externa and tube otorrhea.", mp: "Non-ototoxic: appropriate with tympanostomy tubes." },
  "ofloxacin-otic": { rl: "Antibiotic ear drops; dose depends on indication.", rh: "Notify the provider for worsening pain or no improvement.", ml: "Fluoroquinolone otic for otitis externa, CSOM with perforation, and tube otorrhea.", mp: "Safe with a perforated eardrum." },
  "neomycin-polymyxin-hydrocortisone-otic": { rl: "Antibiotic-steroid ear drops for otitis externa up to 10 days.", rh: "Hold and notify the provider for ear tubes, perforation, or worsening rash.", ml: "Neomycin-polymyxin-hydrocortisone otic for otitis externa.", mp: "Avoid with a non-intact eardrum (ototoxic); neomycin contact allergy." },
  "ferrous-gluconate": { rl: "Oral iron supplement; expect dark stools.", rh: "Hold and notify the provider for GI bleeding signs or an accidental ingestion.", ml: "Iron salt with about 12% elemental iron.", mp: "Toxicity is calculated from elemental iron per kg." },
  "ferrous-fumarate": { rl: "Oral iron supplement; expect dark stools.", rh: "Hold and notify the provider for GI bleeding signs or an accidental ingestion.", ml: "Iron salt with about 33% elemental iron.", mp: "Highest elemental iron per tablet of the common iron salts." },
  "demeclocycline": { rl: "Tetracycline used for chronic SIADH; separate from dairy and minerals.", rh: "Hold and notify the provider for rising creatinine, high sodium, or severe sunburn.", ml: "Tetracycline that induces nephrogenic DI; off-label for chronic SIADH.", mp: "Nephrotoxic in cirrhosis; slow onset over days." },
  "mineral-oil": { rl: "Lubricant laxative; give upright and not at bedtime.", rh: "Hold and notify the provider for swallowing problems, aspiration risk, or a child under 6.", ml: "Lubricant laxative not absorbed systemically.", mp: "Aspiration causes lipoid pneumonia." }
});

/* EMS "On a call" lines (descriptive education only, same style as data2.js) */
Object.assign(DB.CALL, {
  "pentobarbital": "Pentobarbital is an ICU barbiturate for refractory status epilepticus or high intracranial pressure. On an interfacility transfer, expect an intubated patient on pressors with a suppressed neuro exam.",
  "sodium-acetate": "Sodium acetate is an IV fluid or PN additive. A running bag on transfer contributes sodium and bicarbonate.",
  "molnupiravir": "Molnupiravir suggests recent COVID-19 in a high-risk adult. Worsening breathing despite it means progression, not a drug effect.",
  "rimantadine": "Rimantadine is an old influenza A pill rarely used now. In someone with epilepsy, seizures are a known risk.",
  "emtricitabine-tenofovir-alafenamide": "Descovy suggests HIV treatment or HIV prevention (PrEP). Ask about hepatitis B: stopping it can trigger a hepatitis flare.",
  "insulin-aspart-protamine-aspart": "A premixed insulin taken before meals. Hypoglycemia after the shot with a skipped meal is the classic call.",
  "insulin-lispro-protamine-lispro": "A premixed insulin taken before meals. Hypoglycemia after the shot with a skipped meal is the classic call.",
  "chlorpropamide": "Chlorpropamide is a long-acting sulfonylurea. Low sugar can come back for a day or more after dextrose.",
  "tolbutamide": "Tolbutamide is an older sulfonylurea. Low sugar is the risk, especially with skipped meals.",
  "butalbital-acetaminophen-caffeine": "Fioricet means frequent headaches. In an overdose, think acetaminophen plus barbiturate; in heavy users who stop, withdrawal seizures.",
  "aspirin-acetaminophen-caffeine": "Excedrin contains both aspirin and acetaminophen. In an overdose history, both poisonings matter.",
  "acetaminophen-diphenhydramine": "Tylenol PM overdose starts anticholinergic (hot, dry, confused, tachycardic) and hides delayed acetaminophen liver injury.",
  "tetrahydrozoline": "A child who drank eye drops can look opioid-like: sleepy, small pupils, slow pulse. Bring the bottle.",
  "naphazoline": "A child who drank redness-relief eye drops can be sleepy with a slow pulse and small pupils. Bring the bottle.",
  "sodium-phosphate-enema": "A retained or repeated phosphate enema in a small child or frail adult can cause low calcium with tetany or arrhythmia.",
  "carbamide-peroxide": "Carbamide peroxide is an OTC earwax drop with little emergency significance.",
  "fluoride": "A child who swallowed many fluoride tablets or gel can vomit and, in large amounts, develop low calcium and arrhythmias. Bring the container.",
  "calcium-citrate": "Calcium citrate is a common supplement; very large use can raise calcium.",
  "salicylic-acid-topical": "Salicylic acid is a skin product; extensive use on a child can cause salicylate toxicity.",
  "pyrethrins-piperonyl-butoxide": "Rid is an OTC lice shampoo with low toxicity; wheezing can occur in people with ragweed allergy.",
  "lindane": "Lindane is a lice or scabies treatment that can cause seizures, especially in small children or after reapplication.",
  "mafenide": "Mafenide is a burn-unit cream. A burn patient on it who is breathing fast may have metabolic acidosis.",
  "pivmecillinam": "Pivmecillinam suggests a recent bladder infection.",
  "ciprofloxacin-dexamethasone-otic": "Ciprodex suggests an ear infection or ear tubes.",
  "ofloxacin-otic": "Ofloxacin ear drops suggest an ear infection.",
  "neomycin-polymyxin-hydrocortisone-otic": "Cortisporin ear drops suggest an outer ear infection.",
  "ferrous-gluconate": "Iron pills in a house with small children: any ingestion needs the tablet count and the elemental iron per tablet.",
  "ferrous-fumarate": "Iron pills in a house with small children: fumarate tablets carry the most elemental iron, so fewer tablets are dangerous.",
  "demeclocycline": "Demeclocycline at home suggests chronic SIADH with low sodium.",
  "mineral-oil": "Mineral oil in a frail or bedbound patient with new cough and fever suggests aspiration (lipoid pneumonia)."
});

/* pronunciation (same loader; "-" where the Spanish fields are not written, as on other cards) */
DB.addEs(`
pentobarbital|pen-toe-BAR-bih-tal|-|-|-|-|-|-|-|-
sodium-acetate|SO-dee-um AS-eh-tate|-|-|-|-|-|-|-|-
molnupiravir|mol-noo-PIR-a-veer|-|-|-|-|-|-|-|-
rimantadine|rih-MAN-ta-deen|-|-|-|-|-|-|-|-
emtricitabine-tenofovir-alafenamide|em-try-SIT-a-been teh-NOF-oh-veer al-a-FEN-a-mide|-|-|-|-|-|-|-|-
insulin-aspart-protamine-aspart|IN-suh-lin AS-part PRO-ta-meen|-|-|-|-|-|-|-|-
insulin-lispro-protamine-lispro|IN-suh-lin LYE-sproe PRO-ta-meen|-|-|-|-|-|-|-|-
chlorpropamide|klor-PROE-pa-mide|-|-|-|-|-|-|-|-
tolbutamide|tole-BYOO-ta-mide|-|-|-|-|-|-|-|-
butalbital-acetaminophen-caffeine|byoo-TAL-bih-tal a-seet-a-MIN-oh-fen ka-FEEN|-|-|-|-|-|-|-|-
aspirin-acetaminophen-caffeine|AS-pir-in a-seet-a-MIN-oh-fen ka-FEEN|-|-|-|-|-|-|-|-
acetaminophen-diphenhydramine|a-seet-a-MIN-oh-fen dye-fen-HYE-dra-meen|-|-|-|-|-|-|-|-
tetrahydrozoline|tet-ra-hye-DROZ-oh-leen|-|-|-|-|-|-|-|-
naphazoline|naf-AZ-oh-leen|-|-|-|-|-|-|-|-
sodium-phosphate-enema|SO-dee-um FOS-fate EN-eh-ma|-|-|-|-|-|-|-|-
carbamide-peroxide|KAR-ba-mide per-OX-ide|-|-|-|-|-|-|-|-
fluoride|FLOOR-ide|-|-|-|-|-|-|-|-
calcium-citrate|KAL-see-um SIH-trate|-|-|-|-|-|-|-|-
salicylic-acid-topical|sal-ih-SIL-ik AS-id|-|-|-|-|-|-|-|-
pyrethrins-piperonyl-butoxide|pye-REE-thrinz pih-PER-oh-nil byoo-TOX-ide|-|-|-|-|-|-|-|-
lindane|LIN-dane|-|-|-|-|-|-|-|-
mafenide|MA-feh-nide|-|-|-|-|-|-|-|-
pivmecillinam|piv-meh-SIL-ih-nam|-|-|-|-|-|-|-|-
ciprofloxacin-dexamethasone-otic|sip-roe-FLOX-a-sin dex-a-METH-a-sone|-|-|-|-|-|-|-|-
ofloxacin-otic|oh-FLOX-a-sin|-|-|-|-|-|-|-|-
neomycin-polymyxin-hydrocortisone-otic|nee-oh-MYE-sin pol-ee-MIX-in hye-droe-KOR-ti-sone|-|-|-|-|-|-|-|-
ferrous-gluconate|FER-us GLOO-koe-nate|-|-|-|-|-|-|-|-
ferrous-fumarate|FER-us FYOO-ma-rate|-|-|-|-|-|-|-|-
demeclocycline|dem-eh-kloe-SYE-kleen|-|-|-|-|-|-|-|-
mineral-oil|MIN-er-al oyl|-|-|-|-|-|-|-|-
`);

/* Sources contract: short strings naming real published references only */
DB.SRC_BY_ID = DB.SRC_BY_ID || {};
(function () {
  var S = {
    "pentobarbital": ["FDA prescribing information (DailyMed)", "Neurocritical Care Society Guideline for the Evaluation and Management of Status Epilepticus", "Brain Trauma Foundation Guidelines for the Management of Severe Traumatic Brain Injury"],
    "sodium-acetate": ["FDA prescribing information (DailyMed)", "A.S.P.E.N. Safe Practices for Parenteral Nutrition"],
    "molnupiravir": ["FDA Emergency Use Authorization Fact Sheet for Healthcare Providers (Lagevrio)", "IDSA Guidelines on the Treatment and Management of Patients with COVID-19"],
    "rimantadine": ["FDA prescribing information (DailyMed)", "CDC Influenza Antiviral Medications: Summary for Clinicians"],
    "emtricitabine-tenofovir-alafenamide": ["FDA prescribing information (DailyMed)", "CDC Preexposure Prophylaxis for the Prevention of HIV Infection in the United States: Clinical Practice Guideline", "DHHS Guidelines for the Use of Antiretroviral Agents in Adults and Adolescents with HIV"],
    "insulin-aspart-protamine-aspart": ["FDA prescribing information (DailyMed)", "American Diabetes Association Standards of Care in Diabetes"],
    "insulin-lispro-protamine-lispro": ["FDA prescribing information (DailyMed)", "American Diabetes Association Standards of Care in Diabetes"],
    "chlorpropamide": ["FDA drug labeling (chlorpropamide tablets, USP)", "American Diabetes Association Standards of Care in Diabetes", "American Geriatrics Society Beers Criteria"],
    "tolbutamide": ["FDA prescribing information (DailyMed)", "American Diabetes Association Standards of Care in Diabetes"],
    "butalbital-acetaminophen-caffeine": ["FDA prescribing information (DailyMed)", "American Headache Society Consensus Statement on integrating new migraine treatments into clinical practice"],
    "aspirin-acetaminophen-caffeine": ["FDA OTC Drug Facts label (DailyMed)", "American Headache Society Evidence Assessment of Migraine Pharmacotherapies (acute treatment)"],
    "acetaminophen-diphenhydramine": ["FDA OTC Drug Facts label (DailyMed)", "American Geriatrics Society Beers Criteria"],
    "tetrahydrozoline": ["FDA OTC Drug Facts label (DailyMed)", "AAPCC / Poison Control", "Goldfrank's Toxicologic Emergencies, 11th ed."],
    "naphazoline": ["FDA OTC Drug Facts label (DailyMed)", "AAPCC / Poison Control", "Goldfrank's Toxicologic Emergencies, 11th ed."],
    "sodium-phosphate-enema": ["FDA OTC Drug Facts label (DailyMed)", "FDA Drug Safety Communication: over-the-counter sodium phosphate laxatives"],
    "carbamide-peroxide": ["FDA OTC Drug Facts label (DailyMed)", "AAO-HNSF Clinical Practice Guideline: Earwax (Cerumen Impaction)"],
    "fluoride": ["FDA prescribing information (DailyMed)", "USPSTF Recommendation: Prevention of Dental Caries in Children Younger Than 5 Years", "American Academy of Pediatric Dentistry fluoride guidance"],
    "calcium-citrate": ["NIH Office of Dietary Supplements: Calcium Fact Sheet for Health Professionals", "Bone Health and Osteoporosis Foundation Clinician's Guide to Prevention and Treatment of Osteoporosis"],
    "salicylic-acid-topical": ["FDA OTC Drug Facts label (DailyMed)", "American Academy of Dermatology Guidelines of Care for the Management of Acne Vulgaris"],
    "pyrethrins-piperonyl-butoxide": ["FDA OTC Drug Facts label (DailyMed)", "American Academy of Pediatrics Clinical Report: Head Lice", "CDC"],
    "lindane": ["FDA prescribing information (DailyMed)", "FDA Public Health Advisory: Safety of Topical Lindane Products", "CDC"],
    "mafenide": ["FDA prescribing information (DailyMed)", "Sabiston Textbook of Surgery"],
    "pivmecillinam": ["FDA prescribing information (DailyMed)", "IDSA International Clinical Practice Guidelines for Acute Uncomplicated Cystitis and Pyelonephritis in Women"],
    "ciprofloxacin-dexamethasone-otic": ["FDA prescribing information (DailyMed)", "AAO-HNSF Clinical Practice Guideline: Acute Otitis Externa", "AAO-HNSF Clinical Practice Guideline: Tympanostomy Tubes in Children"],
    "ofloxacin-otic": ["FDA prescribing information (DailyMed)", "AAO-HNSF Clinical Practice Guideline: Acute Otitis Externa"],
    "neomycin-polymyxin-hydrocortisone-otic": ["FDA prescribing information (DailyMed)", "AAO-HNSF Clinical Practice Guideline: Acute Otitis Externa"],
    "ferrous-gluconate": ["FDA OTC Drug Facts label (DailyMed)", "NIH Office of Dietary Supplements: Iron Fact Sheet for Health Professionals", "Goldfrank's Toxicologic Emergencies, 11th ed."],
    "ferrous-fumarate": ["FDA OTC Drug Facts label (DailyMed)", "NIH Office of Dietary Supplements: Iron Fact Sheet for Health Professionals", "Goldfrank's Toxicologic Emergencies, 11th ed."],
    "demeclocycline": ["FDA prescribing information (DailyMed)", "Diagnosis, Evaluation, and Treatment of Hyponatremia: Expert Panel Recommendations", "European Clinical Practice Guideline on Diagnosis and Treatment of Hyponatraemia"],
    "mineral-oil": ["FDA OTC Drug Facts label (DailyMed)", "NASPGHAN/ESPGHAN Evaluation and Treatment of Functional Constipation in Infants and Children"]
  };
  Object.keys(S).forEach(function (id) { DB.SRC_BY_ID[id] = S[id]; });
})();
/* label lines (Dec 3 2026): no DailyMed set ids on file for these cards, so the drug page links a DailyMed search (sq), the FDA EUA page (eua) or the NIH dietary supplement fact sheets (sup) instead of saying there is no label. Real set ids can replace these later. */
DB.LABEL = DB.LABEL || {}; (function (o) { for (var k in o) if (!DB.LABEL[k]) DB.LABEL[k] = o[k]; })({"pentobarbital":{"sq":"pentobarbital"},"sodium-acetate":{"sq":"sodium acetate injection"},"rimantadine":{"sq":"rimantadine"},"emtricitabine-tenofovir-alafenamide":{"sq":"emtricitabine tenofovir alafenamide"},"insulin-aspart-protamine-aspart":{"sq":"insulin aspart protamine insulin aspart"},"insulin-lispro-protamine-lispro":{"sq":"insulin lispro protamine insulin lispro"},"chlorpropamide":{"sq":"chlorpropamide"},"tolbutamide":{"sq":"tolbutamide"},"butalbital-acetaminophen-caffeine":{"sq":"butalbital acetaminophen caffeine"},"aspirin-acetaminophen-caffeine":{"sq":"aspirin acetaminophen caffeine"},"acetaminophen-diphenhydramine":{"sq":"acetaminophen diphenhydramine"},"tetrahydrozoline":{"sq":"tetrahydrozoline"},"naphazoline":{"sq":"naphazoline"},"sodium-phosphate-enema":{"sq":"sodium phosphate enema"},"carbamide-peroxide":{"sq":"carbamide peroxide"},"fluoride":{"sq":"sodium fluoride"},"salicylic-acid-topical":{"sq":"salicylic acid topical"},"pyrethrins-piperonyl-butoxide":{"sq":"pyrethrins piperonyl butoxide"},"lindane":{"sq":"lindane"},"mafenide":{"sq":"mafenide"},"pivmecillinam":{"sq":"pivmecillinam"},"ciprofloxacin-dexamethasone-otic":{"sq":"ciprofloxacin dexamethasone otic"},"ofloxacin-otic":{"sq":"ofloxacin otic"},"neomycin-polymyxin-hydrocortisone-otic":{"sq":"neomycin polymyxin hydrocortisone otic"},"demeclocycline":{"sq":"demeclocycline"},"mineral-oil":{"sq":"mineral oil"},"molnupiravir":{"eua":1},"calcium-citrate":{"sup":1},"ferrous-gluconate":{"sup":1},"ferrous-fumarate":{"sup":1}});
