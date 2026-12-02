// After therapeutic class: mechanism | uses | benefits | adverse effects | precautions
// | interactions | monitoring | class differences | counselling.
const classNotes = {
  'ACE inhibitors': 'Inhibit angiotensin-converting enzyme, reducing conversion of angiotensin I to angiotensin II and slowing bradykinin breakdown. Lower angiotensin II means less vasoconstriction and aldosterone-driven sodium retention. In the kidney, reduced efferent arteriolar tone lowers glomerular pressure.|Hypertension, reduced-ejection-fraction heart failure and selected albuminuric kidney disease.|Reduce blood pressure and cardiac afterload. In appropriate settings they also reduce adverse cardiac remodelling or albuminuria.|Dry cough, hyperkalaemia, hypotension, creatinine rise and rare angioedema.|Pregnancy, prior ACE inhibitor–associated angioedema and significant bilateral renal artery stenosis are important exclusions.|Potassium-raising medicines increase hyperkalaemia risk. NSAIDs plus a diuretic increase acute kidney injury risk. Check the required separation from sacubitril/valsartan.|Blood pressure, serum creatinine and potassium, especially after starting or changing treatment.|Captopril is short-acting. Lisinopril is active as given, whereas many others are prodrugs.|Facial, lip or tongue swelling is urgent. A persistent dry cough is a recognised class effect.',
  'Angiotensin receptor blockers': 'Block angiotensin II signalling at AT₁ receptors on vascular smooth muscle and in the adrenal cortex. Less vasoconstriction and aldosterone release lower blood pressure and sodium retention. In the kidney, reduced efferent arteriolar tone lowers glomerular pressure.|Hypertension, selected albuminuric kidney disease and some heart failure regimens, depending on the agent.|Lower blood pressure and sometimes albuminuria without directly inhibiting bradykinin breakdown.|Dizziness, hyperkalaemia and rises in creatinine. Cough is less common than with ACE inhibitors.|Avoid in pregnancy. Significant renal artery stenosis and volume depletion require special attention.|Potassium-raising drugs, lithium and the NSAID–diuretic combination are important interaction risks.|Blood pressure, creatinine and potassium.|Compare indication-specific evidence. Losartan has a uricosuric effect, and valsartan is the ARB in sacubitril/valsartan.|Review potassium-containing salt substitutes and non-prescription NSAID use with a pharmacist.',
  'Beta blockers': 'Block beta-adrenoceptors. Cardiac β₁ blockade slows the sinus rate and atrioventricular (AV) conduction and decreases contractility, while kidney β₁ blockade reduces renin release. Agents with appreciable β₂ blockade also oppose adrenergic bronchodilation.|Selected uses include angina, rate control, hypertension and stable reduced-ejection-fraction heart failure. Indications depend on agent and formulation.|Reduce cardiac oxygen demand or slow AV nodal conduction. Evidence-based agents improve outcomes in stable HFrEF.|Bradycardia, fatigue, hypotension, dizziness and possible bronchospasm.|Consider severe bradycardia, conduction block and airway disease. Initiation in acute decompensated heart failure requires specialist assessment.|Verapamil, diltiazem, digoxin and other heart rate–slowing agents can increase bradycardia or AV block.|Heart rate, blood pressure, symptoms and heart failure status when relevant.|Compare beta₁ selectivity, alpha₁ blockade, lipophilicity and evidence for each heart failure formulation.|Abrupt withdrawal can cause rebound symptoms. Recognise dizziness and wheeze as counselling topics.',
  'Dihydropyridine calcium channel blockers': 'Block L-type calcium channels preferentially in arteriolar smooth muscle. Less calcium entry weakens contraction, dilating arterioles and lowering vascular resistance and cardiac afterload.|Hypertension and, for some agents, angina.|Lower vascular resistance and afterload. Arterial dilation can relieve angina symptoms.|Ankle oedema, flushing, headache, dizziness and palpitations.|Consider severe hypotension and formulation-specific precautions.|CYP3A4 inhibitors or inducers can change exposure. Grapefruit interactions depend on the drug.|Blood pressure, ankle swelling and symptom response.|Amlodipine has a long half-life. Modified-release nifedipine and felodipine formulations have different release profiles.|Ankle swelling may reflect precapillary vasodilation. Check formulation directions before crushing tablets.',
  'Non-dihydropyridine calcium channel blockers': 'Block L-type calcium channels in the heart and arterioles. Reduced calcium entry slows sinus and AV nodal activity and weakens myocardial contraction. Arteriolar relaxation also lowers vascular resistance.|Angina and selected supraventricular arrhythmias or AF rate control.|Slow ventricular response in AF and reduce myocardial oxygen demand.|Bradycardia, AV block, hypotension and oedema. Constipation is prominent with verapamil.|Conduction disease and heart failure with reduced ejection fraction are important precautions or exclusions.|Additive effects with beta blockers and other rate-slowing drugs. CYP3A4 and P-glycoprotein interactions matter.|Heart rate, blood pressure, conduction and symptom response.|Verapamil tends to have greater negative inotropic effects. Formulations and interaction profiles differ.|Review symptoms of symptomatic bradycardia and the instructions for modified-release formulations.',
  'Thiazide and thiazide-like diuretics': 'Inhibit the sodium–chloride cotransporter (NCC) in the distal convoluted tubule, reducing sodium reabsorption and increasing salt and water excretion. More sodium reaches the collecting duct, which can increase potassium loss.|Hypertension and selected cases of oedema.|Lower blood pressure through natriuresis and a longer-term reduction in vascular resistance.|Hyponatraemia, hypokalaemia, hyperuricaemia, volume depletion and sometimes higher glucose.|Assess baseline electrolytes, gout history, kidney function and dehydration risk.|Lithium toxicity risk rises. NSAIDs may blunt the effect. Other diuretics can increase electrolyte loss.|Blood pressure, sodium, potassium and creatinine.|Chlortalidone is longer acting than hydrochlorothiazide. Indapamide and chlortalidone are thiazide-like agents.|Review dizziness and symptoms of electrolyte disturbance such as weakness or confusion.',
  'Loop diuretics': 'Block the sodium–potassium–2 chloride cotransporter (NKCC2) in the thick ascending limb of the loop of Henle. This increases sodium excretion and weakens the medullary gradient that normally helps the kidney reclaim water, producing marked diuresis.|Congestion in heart failure and other oedematous states.|Produce substantial natriuresis and relieve congestion, breathlessness and oedema.|Volume depletion, low potassium or magnesium, low sodium and possible ototoxicity.|Assess existing volume depletion, electrolyte disturbance and kidney function.|NSAIDs may blunt the response. Aminoglycosides increase ototoxicity risk. Potassium loss can compound digoxin toxicity.|Weight and congestion, blood pressure, creatinine and electrolytes.|Bumetanide is more potent per milligram. Oral bioavailability is more variable for furosemide.|Discuss recognition of volume depletion and the role of weight monitoring in a heart failure plan.',
  'Mineralocorticoid receptor antagonists': 'Block aldosterone at intracellular mineralocorticoid receptors. In the distal nephron this reduces aldosterone-driven sodium reabsorption and potassium secretion. In the heart and vasculature, it limits signalling linked to fibrosis and remodelling.|Selected heart failure, resistant hypertension and aldosterone-related conditions, depending on agent.|Improve outcomes in eligible HFrEF and reduce aldosterone-mediated sodium retention.|Hyperkalaemia and impaired kidney function. Spironolactone can cause endocrine adverse effects.|Significant hyperkalaemia or renal impairment can preclude use. Consider the entire potassium-raising regimen.|ACE inhibitors, ARBs, potassium supplements and trimethoprim can increase hyperkalaemia risk. Strong CYP3A4 inhibitors interact with eplerenone.|Potassium, creatinine and blood pressure, particularly after changes.|Eplerenone is more selective for the mineralocorticoid receptor and causes fewer sex hormone–related effects.|Know that hyperkalaemia may be asymptomatic, so laboratory follow-up matters.',
  'Other potassium-sparing diuretics': 'Amiloride directly blocks epithelial sodium channels (ENaC) in the late distal nephron and collecting duct. Less sodium enters principal cells, reducing the electrical drive for potassium secretion and producing mild sodium loss while conserving potassium.|Often used with a potassium-wasting diuretic to help limit potassium loss.|Provides modest natriuresis while conserving potassium.|Hyperkalaemia, nausea and dizziness.|Avoid significant hyperkalaemia or severe impairment of renal potassium excretion.|Other potassium-sparing drugs, potassium supplements and some RAAS blockers increase hyperkalaemia risk.|Potassium, creatinine and blood pressure.|Amiloride blocks ENaC directly. Spironolactone and eplerenone act via mineralocorticoid receptors.|Review salt substitutes and other sources of supplemental potassium.',
  'Angiotensin receptor–neprilysin inhibitors': 'Sacubitril is converted to sacubitrilat, which inhibits neprilysin and increases natriuretic peptide signalling. Increased cyclic GMP (cGMP) promotes vasodilation and sodium excretion. Valsartan blocks AT₁ receptors, reducing angiotensin II–mediated vasoconstriction and aldosterone release.|Selected chronic heart failure, especially HFrEF.|Reduces vasoconstriction and neurohormonal stress and improves heart failure outcomes in eligible people.|Hypotension, hyperkalaemia, renal impairment and angioedema.|Pregnancy and a history of relevant angioedema are major cautions or exclusions. Assess blood pressure and electrolytes.|Combining with an ACE inhibitor risks angioedema. Switching from or to an ACE inhibitor requires a 36-hour washout. Review other RAAS blockers.|Blood pressure, potassium and renal function.|Combines two targets. An ARB alone does not inhibit neprilysin.|Recognise facial or tongue swelling as urgent and understand why the ACE inhibitor washout is necessary.',
  'SGLT2 inhibitors': 'Block sodium–glucose cotransporter 2 in the proximal tubule, decreasing glucose and sodium reabsorption and causing glucose loss in urine and osmotic diuresis. Increased sodium delivery downstream strengthens tubuloglomerular feedback and can lower pressure inside the glomerulus.|Product-specific uses include type 2 diabetes, heart failure and chronic kidney disease.|Lower glucose where filtration is sufficient and reduce selected heart failure and kidney outcomes through effects beyond glucose lowering.|Genital fungal infection, volume depletion and rare ketoacidosis, which can occur without marked hyperglycaemia.|Acute illness, reduced intake and surgery can increase ketosis risk. Check renal and indication-specific limits.|Diuretics may contribute to volume depletion. Hypoglycaemia risk comes mainly from concurrent insulin or sulfonylureas.|Renal function, volume status and symptoms of infection or ketosis.|Empagliflozin and dapagliflozin have different product-specific indications and renal labelling.|Review sick-day and perioperative instructions. Recall that a normal glucose value does not exclude ketoacidosis.',
  'Cardiac glycosides': 'Digoxin inhibits the Na⁺/K⁺-ATPase in cardiac muscle. Intracellular sodium rises, the sodium–calcium exchanger removes less calcium, and more calcium is available for contraction. Increased vagal tone also slows conduction through the AV node.|Selected AF rate control and symptomatic HFrEF situations.|Slows the ventricular response to AF and increases contractility.|Nausea, visual disturbance, confusion and a range of arrhythmias in toxicity.|Narrow therapeutic index. Renal impairment and low potassium or magnesium increase risk.|Several P-glycoprotein inhibitors, including verapamil and amiodarone, can raise exposure. Diuretic-related hypokalaemia increases sensitivity.|Heart rate, ECG when indicated, renal function and electrolytes. Interpret serum levels with sampling time in mind.|Unlike beta blockers, digoxin slows the AV node mostly via increased vagal tone. Its rate control can be less effective on exertion.|Nausea plus visual symptoms or an irregular pulse can suggest toxicity and requires assessment.',
  'Funny current inhibitors': 'Ivabradine inhibits the funny current (If) through hyperpolarisation-activated cyclic nucleotide-gated (HCN) channels in sinoatrial pacemaker cells. It slows spontaneous depolarisation between beats, lowering the sinus rate with little direct effect on contractile force.|Selected patients in sinus rhythm with chronic heart failure or stable angina, according to product criteria.|Reduces sinus rate and myocardial oxygen demand with little direct effect on contractility.|Bradycardia, luminous visual phenomena and atrial fibrillation.|Requires sinus rhythm for its intended effect. Assess bradycardia, conduction disorders and severe hypotension.|Strong CYP3A4 inhibitors, verapamil and diltiazem can substantially increase effects or exposure.|Resting heart rate, rhythm and visual symptoms.|Slows sinus automaticity without beta blockade. It does not control ventricular rate during AF.|Explain the possibility of transient brightness in the visual field and symptoms of bradycardia.',
  'Alpha-1 blockers': 'Prazosin blocks postsynaptic α₁-adrenoceptors on vascular smooth muscle, opposing noradrenaline-induced contraction. Arteriolar and venous dilation reduce vascular resistance and venous return.|Hypertension in selected settings. Other alpha₁ blockers are used for urinary symptoms depending on the product.|Relaxes arteries and veins, lowering blood pressure.|Orthostatic hypotension, dizziness and first-dose syncope.|Use extra care with postural symptoms, frailty or volume depletion.|Other antihypertensives and PDE5 inhibitors can add to hypotension.|Seated and standing blood pressure and falls symptoms.|Prazosin is shorter acting than several other alpha₁ blockers. Uroselectivity differs within the wider class.|First-dose postural hypotension is important to explain. Discuss precautions when standing.',
  'Direct vasodilators': 'Hydralazine directly relaxes arteriolar smooth muscle, reducing systemic vascular resistance and cardiac afterload. The precise molecular mechanism remains uncertain.|Selected hypertension settings and, with nitrates, some heart failure regimens.|Reduces afterload and can increase forward cardiac output.|Headache, reflex tachycardia, fluid retention and drug-induced lupus.|Assess tachycardia or ischaemia risk. Consider lupus-like symptoms with prolonged exposure.|Additive hypotension with other vasodilators. Rate-controlling drugs can blunt reflex tachycardia.|Blood pressure, pulse, oedema and symptoms of lupus-like illness.|Hydralazine acts mainly on arterioles. Nitrates are predominantly venodilators at usual antianginal exposures.|Review palpitations, dizziness, swelling and new joint pain or fever.',
  'Organic nitrates': 'Organic nitrates generate nitric oxide or a related active signal in vascular smooth muscle. This activates soluble guanylate cyclase, raising cyclic GMP (cGMP) and relaxing smooth muscle. Venodilation reduces preload and myocardial oxygen demand.|Short-acting formulations relieve acute angina. Longer-acting formulations reduce episode frequency.|Lower ventricular wall stress and oxygen demand and can relieve coronary spasm.|Headache, flushing, hypotension and reflex tachycardia. Sustained exposure can cause tolerance.|Avoid severe hypotension and combinations that excessively amplify cGMP signalling.|PDE5 inhibitors and riociguat can cause severe hypotension with nitrates.|Blood pressure, angina frequency and tolerance.|Sublingual glyceryl trinitrate has rapid onset. Isosorbide mononitrate is used for prevention.|Recall the difference between rescue and prevention formulations and review the action plan for persistent chest pain.',
  'Cyclo-oxygenase antiplatelets': 'Aspirin irreversibly inhibits platelet cyclo-oxygenase 1 (COX-1), reducing thromboxane A₂ production and platelet activation and aggregation. Platelets cannot replace the enzyme, so inhibition persists for the life of the affected platelets.|Selected acute coronary and secondary prevention settings. The routine role in primary prevention is limited by bleeding risk.|Reduces platelet activation and arterial thrombus formation.|Bleeding, dyspepsia, gastrointestinal ulceration and hypersensitivity or bronchospasm.|Consider active bleeding, aspirin hypersensitivity and GI risk.|Anticoagulants, other antiplatelets and NSAIDs can increase bleeding. Ibuprofen can interfere with aspirin’s platelet effect depending on timing.|Bleeding symptoms and tolerability. Platelet effect is not routinely measured.|Aspirin targets thromboxane formation. P2Y12 inhibitors target platelet ADP signalling.|Recall bleeding warning signs and why non-prescription NSAIDs should be reviewed.',
  'P2Y12 inhibitors': 'Inhibit the platelet ADP receptor P2Y12, reducing downstream activation of glycoprotein IIb/IIIa (integrin αIIbβ₃). Fewer fibrinogen bridges form between platelets, so aggregation decreases.|Acute coronary syndromes and prevention after coronary intervention. Clopidogrel has other secondary prevention uses.|Reduces arterial thrombotic events in appropriately selected patients.|Bleeding and bruising. Ticagrelor can also cause dyspnoea.|Active bleeding is an important exclusion. Prior stroke/TIA is important for prasugrel, and prior intracranial haemorrhage is important for ticagrelor.|Other antithrombotics increase bleeding. Check CYP2C19 effects with clopidogrel and CYP3A interactions with ticagrelor.|Bleeding, adherence and agent-specific intolerance.|Clopidogrel and prasugrel irreversibly inhibit the receptor after metabolic activation. Ticagrelor acts directly and reversibly.|Review bleeding risks and the need for clinical advice before interrupting therapy after stenting.',
  'Other antiplatelets': 'Dipyridamole inhibits cellular adenosine uptake and platelet phosphodiesterase activity. Increased adenosine signalling and cyclic nucleotides dampen platelet activation and aggregation.|Modified-release dipyridamole with aspirin is used in selected secondary prevention after non-cardioembolic ischaemic stroke or TIA.|Reduces platelet aggregation and recurrent arterial ischaemic events in selected patients.|Headache, dizziness, gastrointestinal effects and bleeding, especially with aspirin.|Consider bleeding risk for the combination and hypotension or coronary symptoms from vasodilation.|Potentiates adenosine. Additional antiplatelets, NSAIDs or anticoagulants increase bleeding risk.|Bleeding, headache and tolerability.|Unlike P2Y12 inhibitors, dipyridamole changes adenosine and cyclic nucleotide signalling. The aspirin combination adds COX-1 inhibition.|Check the specific formulation and discuss bleeding or persistent headache.',
  'Vitamin K antagonists': 'Warfarin inhibits vitamin K epoxide reductase (VKORC1) in the liver, limiting reduced vitamin K needed to activate clotting factors II, VII, IX and X and proteins C and S. The effect develops as previously made functional proteins are cleared.|Selected AF and venous thromboembolism. It remains important for mechanical heart valves.|Reduces thromboembolic risk where the intensity of anticoagulation is appropriately controlled.|Bleeding and, rarely, early skin necrosis.|Consider active bleeding and pregnancy. Pregnancy with a mechanical valve requires specialist planning.|Enzyme inhibitors or inducers, antibiotics, dietary vitamin K changes and other antithrombotics can change response or bleeding risk.|INR, bleeding and medication or dietary changes.|Unlike DOACs, warfarin requires routine INR monitoring, and its effect takes time as circulating factors turn over.|Consistent vitamin K intake and checking new medicines are central counselling points.',
  'Direct factor Xa inhibitors': 'Apixaban and rivaroxaban directly inhibit factor Xa, including Xa within the prothrombinase complex. This reduces conversion of prothrombin to thrombin and limits fibrin formation.|Selected non-valvular AF and venous thromboembolism indications. Prophylaxis indications are product-specific.|Reduce clot formation with a relatively predictable effect and without routine INR-guided dosing.|Bleeding, bruising and anaemia from blood loss.|Consider active bleeding and renal or hepatic impairment. Mechanical valves require a different anticoagulation approach.|Strong CYP3A4 or P-glycoprotein modulators and other drugs that increase bleeding need review.|Renal function, haemoglobin, bleeding and adherence. INR does not measure the therapeutic effect.|Apixaban and rivaroxaban differ in regimens, renal criteria and food requirements.|Recall formulation-specific missed-dose and food instructions from Product Information. Discuss signs of bleeding.',
  'Direct thrombin inhibitors': 'Esterases convert the prodrug dabigatran etexilate to dabigatran. Dabigatran directly and reversibly inhibits free and clot-bound thrombin (factor IIa), reducing conversion of fibrinogen to fibrin and thrombin-induced platelet activation.|Selected non-valvular AF, venous thromboembolism and surgical prophylaxis indications.|Reduces conversion of fibrinogen to fibrin and limits clot propagation.|Bleeding, dyspepsia and gastrointestinal symptoms.|Kidney function is particularly important. Active bleeding and mechanical valves are key exclusions.|P-glycoprotein inhibitors or inducers can alter exposure. Other antithrombotics raise bleeding risk.|Renal function, haemoglobin, adherence and bleeding. Routine INR monitoring is inappropriate.|Targets thrombin rather than factor Xa. Idarucizumab binds dabigatran for specific reversal.|Capsules should remain intact and have product-specific storage requirements.',
  'Heparins': 'Bind to and accelerate the action of antithrombin, which then inactivates coagulation factors. Unfractionated heparin has substantial anti-thrombin (IIa) and anti-Xa activity. The shorter chains in low-molecular-weight heparin give it proportionally greater anti-Xa activity.|Treatment or prophylaxis of venous thromboembolism and selected acute coronary settings.|Rapidly limits clot propagation through indirect anticoagulation.|Bleeding, injection-site effects and heparin-induced thrombocytopenia (HIT).|Active bleeding and a relevant HIT history. Renal accumulation matters more for enoxaparin.|Additive bleeding with anticoagulants, antiplatelets and NSAIDs. Neuraxial procedures need special timing.|Bleeding, haemoglobin and platelets as indicated. UFH infusions use protocol-based aPTT or anti-Xa monitoring.|UFH is shorter acting and more completely reversed by protamine. Enoxaparin has more predictable kinetics.|Counselling covers bleeding and safe injection technique where applicable.',
  'Class Ic antiarrhythmics': 'Flecainide blocks fast voltage-gated sodium channels in cardiac tissue. It slows the rapid depolarisation phase of the action potential and conduction through the atria, ventricles and His–Purkinje system, which can widen the QRS complex.|Rhythm control in selected AF or other supraventricular arrhythmias under clinical assessment.|Suppresses abnormal conduction and can help restore or maintain sinus rhythm.|Dizziness, visual symptoms, conduction slowing and proarrhythmia.|Avoid in established significant structural or ischaemic heart disease and consider conduction disease.|Other antiarrhythmics and some CYP2D6 inhibitors can increase conduction effects or exposure.|ECG, especially QRS duration, and renal function or levels when indicated.|A class Ic sodium-channel blocker, unlike potassium-channel–blocking class III agents. Atrial flutter with rapid 1:1 conduction is an important risk.|Review symptoms of a new arrhythmia and why ECG follow-up matters.',
  'Class III antiarrhythmics': 'Inhibit cardiac potassium currents, slowing repolarisation and lengthening the action potential and refractory period. This can interrupt re-entry and prolong the QT interval. Amiodarone and sotalol have additional channel or receptor effects.|Rhythm control for selected atrial or ventricular arrhythmias, depending on agent.|Increases refractory period and can help prevent arrhythmia recurrence.|Bradycardia and QT prolongation. Sotalol can cause torsades. Amiodarone can cause thyroid, lung, liver and ocular toxicity.|Assess QT, electrolytes, bradycardia and comorbidities. Renal impairment strongly affects sotalol exposure.|Other QT-prolonging medicines increase risk. Amiodarone can raise digoxin and warfarin effects.|ECG and electrolytes. Amiodarone needs thyroid, liver and pulmonary surveillance. Sotalol needs renal assessment.|Amiodarone has a very long half-life and broad organ toxicities. Sotalol combines class III and non-selective beta blockade.|Recall warning symptoms such as syncope or new breathlessness and the importance of follow-up.',
  'Statins': 'Competitively inhibit HMG-CoA reductase, reducing cholesterol synthesis in the liver. Hepatocytes respond by increasing surface LDL receptors, which clear more LDL particles from the blood.|LDL lowering and prevention of cardiovascular events in appropriately selected patients.|Reduce LDL cholesterol and the risk of atherosclerotic events.|Muscle symptoms and transaminase elevation. Rhabdomyolysis is rare.|Assess active liver disease, pregnancy context and pre-existing muscle risk.|CYP3A4 inhibitors affect simvastatin and atorvastatin more. Gemfibrozil and transporter inhibitors can increase muscle toxicity.|Lipid response, baseline liver assessment and CK when indicated by symptoms or risk.|Compare potency, elimination and interaction pathways. Pravastatin has little CYP metabolism.|Discuss unexplained muscle pain, weakness or dark urine and the need to check interacting medicines.',
  'Cholesterol absorption inhibitors': 'Ezetimibe inhibits the NPC1L1 sterol transporter at the small-intestinal brush border, reducing uptake of cholesterol from food and bile. Less cholesterol reaches the liver, which increases LDL receptor expression and clears more circulating LDL.|Hypercholesterolaemia, often added to statin therapy or used when a statin is unsuitable.|Lowers LDL through a mechanism complementary to statins.|Gastrointestinal symptoms and sometimes muscle symptoms or liver enzyme elevation, particularly with a statin.|Check hepatic impairment and the contraindications of co-administered agents.|Bile acid sequestrants reduce absorption. Review ciclosporin and fibrate interactions.|Lipid response and liver tests as indicated, especially with a statin.|Acts at intestinal absorption. Statins inhibit hepatic cholesterol synthesis.|Review how to separate administration from a bile acid sequestrant when prescribed together.',
  'PCSK9 monoclonal antibodies': 'Bind circulating PCSK9, limiting its ability to direct hepatic LDL receptors to lysosomes for degradation. More receptors recycle to the cell surface, increasing removal of LDL particles from the blood.|Selected patients with persistently elevated LDL, including some with familial hypercholesterolaemia or atherosclerotic disease.|Substantial LDL reduction and fewer cardiovascular events in relevant high-risk populations.|Injection-site reactions and possible hypersensitivity.|Review hypersensitivity history and product-specific criteria.|Few conventional CYP-mediated interactions because monoclonal antibodies are degraded as proteins.|LDL response, injection tolerance and adherence.|Evolocumab and alirocumab have different administration schedules and eligibility criteria. Inclisiran instead reduces PCSK9 synthesis via RNA interference.|Review storage, injection technique and product-specific handling.',
  'Fibrates': 'Activate the nuclear receptor PPARα, changing expression of genes involved in lipid handling. Increased lipoprotein lipase activity and lower apolipoprotein C-III increase clearance of triglyceride-rich particles, including VLDL.|Selected patients with significant hypertriglyceridaemia or mixed dyslipidaemia.|Reduce triglycerides more prominently than LDL.|Gastrointestinal symptoms, muscle toxicity, gallstones and creatinine rises with some agents.|Assess renal, hepatic and gallbladder disease.|Combining gemfibrozil with several statins markedly increases myopathy risk. Review warfarin.|Triglycerides, renal and liver function and muscle symptoms.|Fenofibrate usually has fewer statin interaction problems than gemfibrozil. Product-specific renal restrictions still matter.|Review muscle pain, dark urine and the role of monitoring.',
  'Bile acid sequestrants': 'Bind bile acids in the gut, reducing their reabsorption and increasing faecal loss. The liver uses cholesterol to make replacement bile acids and increases LDL receptor expression, removing more LDL from the blood.|Selected LDL lowering uses. Colestyramine is also used for some bile acid–related conditions.|Lowers LDL without systemic absorption.|Constipation, bloating, raised triglycerides and reduced absorption of some vitamins.|Consider bowel obstruction and significant hypertriglyceridaemia.|Can bind many oral medicines and fat-soluble vitamins. Administration separation is product-specific.|Lipids including triglycerides, bowel tolerance and vitamin status if indicated.|Colestyramine is a powder resin. Other resins differ in formulation and tolerability.|Review mixing directions and separation from other medicines.',
  'Lipid-modifying omega-3 fatty acids': 'Omega-3 fatty acids such as EPA and DHA can reduce hepatic production and secretion of triglyceride-rich VLDL. The relative contributions of reduced triglyceride synthesis, increased fatty acid oxidation and increased clearance are incompletely defined.|Selected product-specific approaches to elevated triglycerides.|Mainly lower triglycerides. Outcome effects depend on the formulation and population studied.|Fishy aftertaste and GI upset. High-dose products can have bleeding or AF considerations.|Check fish-related hypersensitivity and the evidence for the specific preparation.|Review drugs that increase bleeding risk, especially with concentrated prescription products.|Triglycerides, product tolerance and relevant bleeding or arrhythmia symptoms.|EPA-only and EPA/DHA preparations have different evidence. Dietary supplements are not interchangeable with prescription products.|Check the actual EPA/DHA content and formulation when discussing a product.',
  'Nicotinic acid': 'At lipid-modifying exposures, nicotinic acid reduces hepatic secretion of triglyceride-rich VLDL and raises HDL cholesterol. Several effects on fatty acid and lipoprotein handling are proposed, and the mechanism of each lipid change is incompletely defined.|A less commonly used lipid-modifying approach due to adverse effects and limited outcome benefit on top of modern therapy.|Changes several lipid fractions, although changes in HDL do not establish cardiovascular benefit.|Flushing, pruritus, liver toxicity, hyperglycaemia and hyperuricaemia.|Consider liver disease, diabetes and gout.|Drugs with hepatic or muscle toxicity may compound adverse effects.|Lipids, liver function, glucose and urate where indicated.|Nicotinic acid used at pharmacologic doses differs from nicotinamide used as vitamin replacement.|Formulations differ in flushing and liver risk. Avoid treating dietary supplement forms as interchangeable.',
  'NSAIDs': 'Inhibit cyclo-oxygenase (COX) enzymes, reducing prostaglandin synthesis. This reduces pain sensitisation and inflammation. In the kidney, reduced vasodilatory prostaglandins can limit afferent arteriolar dilation and reduce filtration when renal blood flow is already compromised.|Pain and inflammatory conditions. Their renal and cardiovascular effects are a revision focus.|Reduce pain and inflammation.|GI ulceration or bleeding, fluid retention, increased blood pressure and acute kidney injury.|Consider kidney disease, heart failure, prior GI bleeding and hypersensitivity.|ACE inhibitor or ARB plus diuretic plus NSAID increases acute kidney injury risk. Anticoagulants increase bleeding risk.|Renal function, blood pressure, oedema and GI symptoms where appropriate.|Relative COX selectivity, half-life and GI or cardiovascular risk vary.|Include over-the-counter NSAIDs and duplicate use when checking a medication history.',
  'Phosphate binders': 'Bind phosphate from food in the gastrointestinal lumen. The poorly absorbed complexes are lost in stool, reducing phosphate uptake and helping to lower serum phosphate.|Hyperphosphataemia in selected people with advanced chronic kidney disease.|Reduces phosphate burden as part of managing CKD mineral and bone disorder.|GI symptoms, and hypercalcaemia with calcium-based binders.|Consider bowel obstruction and serum calcium when selecting a binder.|May reduce absorption of other oral drugs. Check drug-specific separation guidance.|Serum phosphate and calcium, with PTH as part of broader CKD assessment.|Calcium carbonate adds a calcium load. Sevelamer is a non-calcium polymer.|Timing with dietary phosphate matters. Review instructions for meals and other medicines.',
  'Iron replacement': 'Supplies iron for haem, the oxygen-binding part of haemoglobin. Absorbed or released iron is carried by transferrin to sites such as the bone marrow for red cell production, or stored in ferritin.|Confirmed iron deficiency, with or without anaemia depending on context.|Supports erythropoiesis and improves haemoglobin when iron deficiency is the limiting factor.|Oral iron can cause GI effects and dark stools. IV iron can cause infusion reactions, with hypophosphataemia particularly relevant to ferric carboxymaltose.|Establish deficiency and investigate its cause. Avoid unnecessary iron in iron overload.|Oral iron can bind tetracyclines, quinolones and levothyroxine. Food or antacids can affect absorption.|Haemoglobin, ferritin and transferrin saturation. Consider phosphate in relevant IV courses.|Ferrous sulfate is oral. Ferric carboxymaltose is intravenous and has different monitoring needs.|Different iron salts contain different amounts of elemental iron. Explain route-specific adverse effects.',
  'Vitamin B12 replacement': 'Replenishes cobalamin, a cofactor for methionine synthase and methylmalonyl-CoA mutase. Restoring these reactions supports folate-dependent DNA synthesis in developing blood cells and normal neurological function.|Vitamin B12 deficiency, including deficiency associated with pernicious anaemia.|Corrects megaloblastic haematopoiesis and helps prevent progression of neurological complications.|Injection-site discomfort and rare hypersensitivity with injectable products.|Assess neurological symptoms and the cause of deficiency. Pernicious anaemia reflects impaired intrinsic factor–dependent absorption.|Nitrous oxide inactivates B12. Long-term metformin or acid suppression can contribute to deficiency.|Blood count and neurological response. Cause and route influence follow-up.|Hydroxocobalamin is retained longer than cyanocobalamin after injection. Formulations and routes vary.|Recall why some causes require ongoing replacement even when laboratory measures recover.',
  'Folate replacement': 'Folic acid is converted to active tetrahydrofolate derivatives. They supply one-carbon units to make purines and thymidylate for DNA synthesis, restoring normal cell division in developing red blood cells when folate is deficient.|Folate deficiency and prevention of neural tube defects in a different clinical context.|Restores normal erythropoiesis in folate deficiency and supports early neural tube development.|Generally well tolerated. Correcting the anaemia of unrecognised B12 deficiency can obscure ongoing neurological injury.|Evaluate B12 deficiency when treating unexplained macrocytosis.|Review interactions and intended use with antifolates and some antiseizure medicines.|Blood count and the underlying cause of deficiency.|Folic acid is distinct from folinic acid, which bypasses certain folate pathway steps.|Recall why B12 assessment matters before attributing macrocytosis to folate deficiency alone.',
  'Erythropoiesis-stimulating agents': 'Activate erythropoietin receptors on erythroid progenitor cells in the bone marrow. Receptor signalling helps those cells survive, proliferate and mature into red blood cells.|Selected anaemia of chronic kidney disease and other indication-specific uses.|Raises haemoglobin and can reduce transfusion requirements.|Hypertension and thromboembolic or cardiovascular events. Pure red cell aplasia is rare.|Consider uncontrolled hypertension and causes of poor response, such as iron deficiency.|Concurrent management of iron stores affects response. Other prothrombotic factors increase overall risk.|Haemoglobin trend, blood pressure and iron status.|Darbepoetin generally has a longer half-life than epoetin alfa.|Explain why haemoglobin and blood pressure follow-up are needed even when symptoms improve.',
  'SV2A ligands': 'Levetiracetam binds synaptic vesicle protein 2A (SV2A) at presynaptic nerve endings. This is thought to regulate vesicle release and dampen excessive neuronal activity. How these changes produce the full antiseizure effect remains incompletely defined.|Focal seizures and selected generalised seizure types.|Reduces seizure frequency and has relatively few pharmacokinetic interactions.|Somnolence, dizziness, irritability and other mood or behavioural changes.|Check renal function and behavioural history. Seizure type and pregnancy require indication-specific evaluation.|Little clinically important CYP induction. Sedation may be additive with CNS depressants.|Seizure control, renal function and behavioural effects.|Levetiracetam differs from sodium-channel blockers and strong enzyme inducers such as carbamazepine.|Discuss new behavioural symptoms and the risk of abrupt antiseizure medicine withdrawal.',
  'Sodium channel–acting antiseizure medicines': 'Reduce the availability of neuronal voltage-gated sodium channels during repeated depolarisation. This limits sustained high-frequency firing and seizure spread. Additional actions differ between medicines.|Focal epilepsy and other drug-specific indications. Some agents can worsen particular generalised seizure types.|Reduce seizure frequency by limiting sustained neuronal firing.|Dizziness, diplopia, ataxia and rash. Some agents can cause severe cutaneous reactions.|Check seizure type, rash risk and pregnancy considerations. HLA-related risks are relevant to selected drugs and ancestries.|Carbamazepine and phenytoin induce enzymes. Valproate inhibits lamotrigine clearance.|Seizure control, rash and agent-specific laboratory or concentration monitoring.|Lamotrigine has limited enzyme induction. Carbamazepine autoinduces metabolism and phenytoin exhibits saturable kinetics.|Review what to do about a new rash and why abrupt changes can increase seizure risk.',
  'Antiseizure medicines with multiple targets': 'These medicines affect more than one pathway governing neuronal excitability. Valproate can enhance inhibitory GABA signalling and affect voltage-gated channels. Topiramate also reduces some glutamate receptor signalling and inhibits carbonic anhydrase.|Epilepsy indications depend on seizure type and agent. Both are also used in some non-epilepsy settings.|Provide seizure control across multiple seizure types for selected patients.|Adverse effects differ substantially. Compare valproate’s hepatic and weight effects with topiramate’s cognitive and metabolic effects.|Pregnancy risk is important for both, particularly valproate. Check agent-specific restrictions and warnings.|Other antiseizure medicines and some hormonal contraceptives can interact through agent-specific mechanisms.|Seizures, tolerability and drug-specific labs.|Valproate has prominent GABA-related effects. Topiramate also inhibits AMPA/kainate signalling and carbonic anhydrase.|Recall the importance of a preconception review and why medication changes require clinical supervision.',
  'Levodopa with a decarboxylase inhibitor': 'Levodopa crosses the blood–brain barrier and is converted to dopamine by aromatic L-amino acid decarboxylase. Carbidopa and benserazide inhibit this enzyme outside the brain, so more levodopa reaches the brain and less dopamine forms in peripheral tissues.|Motor symptoms of Parkinson’s disease.|Improves bradykinesia and rigidity and often improves tremor.|Nausea, postural hypotension, hallucinations, dyskinesia and wearing off.|Consider psychosis, orthostatic symptoms and the specific Product Information contraindications.|Dopamine antagonists oppose its effects. Iron and dietary amino acids can affect levodopa exposure or transport.|Motor response, on/off fluctuations, involuntary movements and neuropsychiatric symptoms.|Carbidopa and benserazide serve the same peripheral role. Formulation differences affect onset and duration.|Recall the importance of regular timing and the risk of abrupt interruption.',
  'Dopamine agonists': 'Stimulate dopamine receptors directly, mainly D₂-like receptors for common non-ergot agents. Stimulation in motor circuits of the basal ganglia partly compensates for reduced dopamine signalling in Parkinson disease.|Parkinson’s disease, alone or in combination depending on the agent and clinical context.|Improve motor symptoms and can reduce time spent in an off state.|Nausea, orthostatic hypotension, sleep attacks, hallucinations and impulse-control disorders.|Consider cognitive impairment, psychosis, fall risk and severe daytime sleepiness.|Dopamine receptor antagonists may reduce the therapeutic effect. Sedating medicines can add to somnolence.|Motor response, blood pressure, sleepiness and impulse control.|Pramipexole is oral and largely renally cleared. Rotigotine is transdermal.|Review sudden sleepiness and new compulsive behaviours with patients and carers.',
  'MAO-B inhibitors': 'Inhibit monoamine oxidase B in the brain, slowing the breakdown of dopamine. This prolongs dopamine signalling, including signalling from dopamine formed from levodopa.|Parkinson’s disease motor symptoms, including add-on use for wearing off.|Extends central dopaminergic activity and can reduce off time.|Nausea, orthostatic symptoms, insomnia or dyskinesia with levodopa.|Check serotonergic medicine combinations and product-specific washouts.|Review serotonergic agents, certain opioids and other MAO inhibitors for serious interactions.|Motor response, dyskinesia, blood pressure and signs of interaction.|Selegiline has amphetamine-related metabolites. Rasagiline does not and has relevant CYP1A2 interactions.|Check non-prescription cough and cold medicines and new prescriptions for interactions.',
  'COMT inhibitors': 'Entacapone inhibits catechol-O-methyltransferase (COMT) mainly outside the brain. This reduces peripheral conversion of levodopa to 3-O-methyldopa, extending the time levodopa is available for conversion to dopamine in the brain.|As an adjunct to levodopa for end-of-dose wearing off in Parkinson’s disease.|Prolongs on time and reduces predictable wearing off.|Diarrhoea, intensified dyskinesia or nausea and orange-brown urine.|Review hepatic considerations and existing dopaminergic adverse effects.|Changes the effect of levodopa. Review catecholamine medicines and MAO inhibitor combinations.|Off time, dyskinesia, diarrhoea and orthostatic symptoms.|Entacapone acts predominantly peripherally and is taken with levodopa doses. Other COMT inhibitors differ in duration and safety requirements.|Explain harmless urine discolouration and the purpose of pairing it with levodopa.',
  'Cholinesterase inhibitors': 'Inhibit acetylcholinesterase, slowing acetylcholine breakdown and increasing its availability at cholinergic synapses in the brain. Rivastigmine also inhibits butyrylcholinesterase.|Symptomatic treatment of Alzheimer disease and selected other dementia indications, depending on the product.|Can produce modest symptomatic benefit in cognition or everyday function.|Nausea, diarrhoea, weight loss, bradycardia and syncope.|Consider conduction disease, low body weight and risk of GI complications.|Anticholinergics oppose the effect. Other rate-slowing medications can compound bradycardia.|Cognition and function, weight, pulse and tolerability.|Rivastigmine has a patch formulation. Donepezil and galantamine differ in metabolism and formulations.|Discuss realistic treatment goals and how to recognise dizziness, low pulse or weight loss.',
  'NMDA receptor antagonists': 'Memantine is a voltage-dependent, uncompetitive blocker of open NMDA receptor channels. It limits prolonged calcium entry during excessive glutamate signalling while allowing much of the brief physiological signalling to continue.|Symptomatic treatment of selected moderate to severe Alzheimer disease.|May offer modest benefits in cognition or daily function.|Dizziness, headache, constipation and confusion.|Consider renal impairment and factors that alter urinary clearance.|Other NMDA antagonists, including amantadine, can increase CNS adverse effects.|Function, cognition, tolerability and renal function.|Acts on glutamate signalling. Cholinesterase inhibitors increase synaptic acetylcholine instead.|Review balance or confusion changes and set realistic expectations with carers.',
  'Nicotine replacement therapy': 'Nicotine stimulates nicotinic acetylcholine receptors, including receptors in brain pathways involved in dependence. Replacement products provide nicotine without tobacco combustion, easing withdrawal. Release rate differs between a patch and short-acting oral products.|Support for smoking cessation in an appropriate cessation plan.|Reduces cravings and withdrawal. A patch provides steady exposure and faster-acting forms address breakthrough cravings.|Local irritation, nausea, hiccups or sleep disturbance depending on formulation.|Review product-specific precautions and circumstances such as pregnancy or recent cardiovascular events.|Stopping smoke exposure changes CYP1A2 induction. Nicotine replacement itself does not reproduce that smoke-related induction.|Cravings, tobacco use, product tolerance and medicines affected by smoking changes.|Patches provide background control. Gum and lozenges have faster onset and technique-specific use.|Know the correct technique for each product and that changes in smoking can affect medicines such as clozapine and olanzapine.',
  'Nicotinic receptor partial agonists': 'Varenicline binds with high affinity to central α₄β₂ nicotinic acetylcholine receptors and partially activates them, easing withdrawal. While bound, it competes with inhaled nicotine and reduces the rewarding dopamine response to smoking.|Support for smoking cessation.|Reduces withdrawal and makes smoking less rewarding.|Nausea, vivid dreams, insomnia and headache.|Assess kidney function and significant new mood or behavioural symptoms.|Few CYP interactions. Changes in smoking can alter exposure to other drugs independently of varenicline.|Quit progress, tolerability, mood and renal function where relevant.|Acts at nicotinic receptors. Bupropion affects catecholamine reuptake and NRT supplies nicotine.|Recall how to recognise and discuss significant mood changes and common GI effects.',
  'Other smoking cessation medicines': 'Bupropion inhibits neuronal reuptake of noradrenaline and dopamine. It also shows antagonism at some nicotinic acetylcholine receptors in experimental studies. Which actions account for its clinical smoking-cessation effect is incompletely understood.|Smoking cessation support in selected patients.|Reduces craving and withdrawal symptoms.|Insomnia, dry mouth and a dose-related seizure risk.|Seizure disorders, certain eating disorders and abrupt withdrawal from alcohol or sedatives are key exclusions.|Inhibits CYP2D6. Review MAO inhibitors and medicines that lower seizure threshold.|Quit progress, mood, blood pressure and sleep.|Unlike varenicline, bupropion has significant CYP2D6 inhibition and seizure-threshold considerations.|Know why duplicate bupropion products and factors that lower seizure threshold matter.',
  'GLP-1 receptor agonists': 'Activate glucagon-like peptide-1 (GLP-1) receptors. In pancreatic islets this increases insulin release and reduces glucagon when glucose is elevated. Signalling involved in appetite increases satiety, and slower gastric emptying can reduce the speed of nutrient delivery.|Selected type 2 diabetes and chronic weight management uses, depending on the registered product.|Improve glycaemia or reduce weight in approved settings through effects on glucose and appetite.|Nausea, vomiting, diarrhoea or constipation. Gallbladder effects, pancreatitis warnings and dehydration are important topics.|Review product-specific pregnancy guidance, severe GI disease, pancreatitis history and planned anaesthesia.|Insulin or sulfonylureas can increase hypoglycaemia risk. Delayed gastric emptying can affect some oral medicines.|Tolerability, hydration and glucose where relevant. Monitor according to the treatment indication.|Liraglutide and semaglutide differ in duration, formulations and product indications. Check current Australian registration.|Recognise severe persistent abdominal pain as a warning sign and disclose use before anaesthesia.',
  'Opioid antagonist and NDRI combinations': 'Bupropion inhibits dopamine and noradrenaline reuptake, and naltrexone blocks opioid receptors. One proposed mechanism is that bupropion activates hypothalamic appetite-regulating POMC neurons while naltrexone blocks opioid feedback on them. The full mechanism in humans remains uncertain.|Chronic weight management in selected adults under the product indication.|Can reduce appetite or food reward signalling as part of a structured plan.|Nausea, constipation, headache, insomnia and increases in pulse or blood pressure. Seizure risk is important.|Includes important exclusions for opioid use, uncontrolled hypertension, seizure disorders and some eating disorders.|Naltrexone blocks opioid effects and can precipitate withdrawal. Bupropion inhibits CYP2D6 and interacts with other seizure-threshold–lowering agents.|Blood pressure, pulse, response, mood and adverse effects.|Acts centrally, unlike orlistat’s peripheral mechanism. It also has the distinct issue of opioid blockade.|Review opioid-containing medicines and why combining different bupropion products is unsafe.',
  'Gastrointestinal lipase inhibitors': 'Orlistat inhibits gastric and pancreatic lipases in the gut lumen. Less dietary triglyceride is broken down into absorbable fatty acids and monoglycerides, so more fat remains unabsorbed.|Selected chronic weight management settings under product-specific criteria.|Reduces energy absorbed from dietary fat.|Oily stools, urgency, flatulence and reduced absorption of fat-soluble vitamins.|Consider chronic malabsorption, cholestasis and a history of oxalate-related kidney problems.|Review ciclosporin, levothyroxine and warfarin. Vitamin supplementation and separation may be relevant.|GI effects, response and nutrient or interacting drug monitoring where appropriate.|Acts in the gut with little systemic absorption, unlike centrally acting agents.|Discuss the connection between higher-fat meals and GI effects and review vitamin timing where applicable.',
  'Sympathomimetic appetite suppressants': 'Phentermine is a sympathomimetic that affects central noradrenaline and dopamine signalling. Appetite suppression is thought to involve the hypothalamus, and the full mechanism of its effect on weight remains uncertain.|A short-term adjunct for selected patients under its Australian indication.|Reduces appetite through stimulant signalling.|Insomnia, dry mouth, tachycardia, raised blood pressure and anxiety.|Assess cardiovascular disease, uncontrolled hypertension and product-specific restrictions.|MAO inhibitors and other stimulants can cause dangerous additive effects.|Blood pressure, pulse, sleep, tolerability and response.|Has stimulant properties unlike orlistat or GLP-1 receptor agonists.|Recall why it is time-limited and why palpitations and insomnia are relevant counselling topics.',
  'Emollients': 'Occlusive ingredients form a film on the stratum corneum, reducing water loss. Humectants hold water in this outer layer, while lipid ingredients can support the skin barrier. The balance of these actions depends on the formulation.|Dry skin and barrier support in inflammatory skin conditions such as eczema.|Improves hydration and may reduce itching and fissuring.|Local irritation, allergy to ingredients and folliculitis with some occlusive products.|Check product ingredients, affected site and degree of occlusion.|Layering with other topical products can affect spread or absorption. Check product-specific directions.|Skin hydration, irritation and flare control.|Ointments tend to be more occlusive than creams or lotions and differ in acceptability by site.|Fabric contaminated with emollient residue can catch fire more readily. Review application technique and fire precautions.',
  'Topical corticosteroids': 'Enter skin cells and activate intracellular glucocorticoid receptors, changing the transcription of inflammatory genes. Reduced inflammatory mediator activity helps relieve local redness, swelling and itch.|Steroid-responsive inflammatory dermatoses including eczema, depending on site and potency.|Reduces inflammation, erythema and itching.|Skin thinning, striae and local irritation. Systemic absorption rises with strong products, large areas or occlusion.|Assess suspected infection, thin skin sites, potency, area and duration. Some rashes worsen with steroid use.|Occlusion and concurrent topical products can increase exposure. Systemic interactions are uncommon with appropriate limited use.|Clinical response, area treated and local skin effects.|Hydrocortisone is generally mild. Mometasone furoate is more potent. Vehicle and site influence exposure.|Know the appropriate application site, duration and amount, such as the fingertip-unit concept.',
  'Topical antifungals': 'Azoles such as clotrimazole inhibit fungal sterol 14α-demethylase. Terbinafine inhibits squalene epoxidase earlier in the pathway. Both reduce ergosterol availability and disrupt fungal membrane function.|Superficial fungal skin infections. Choice depends on organism, site and formulation.|Reduces fungal growth and supports resolution of infection.|Local burning, irritation or dermatitis.|Uncertain diagnosis, scalp or nail involvement and poorly responsive disease may require assessment or a different formulation.|Major systemic interactions are uncommon with topical use. Oral formulations have different interaction profiles.|Response, irritation and recurrence.|Clotrimazole is an azole with activity against a range of fungi. Terbinafine is an allylamine with strong activity against dermatophytes.|Recall infection-site instructions and why completing the intended course matters.',
  'Topical acne treatments': 'Benzoyl peroxide generates reactive oxygen species that reduce Cutibacterium acnes. Adapalene activates retinoic acid receptors, helping normalise follicular keratinisation and reduce inflammation. They act on different contributors to acne.|Acne vulgaris, with single or combination treatment depending on lesion type and severity.|Reduces inflammatory lesions or comedones through complementary mechanisms.|Dryness, stinging, erythema and peeling. Benzoyl peroxide can bleach fabrics.|Review skin irritation, eye contact and pregnancy precautions for topical retinoids.|Other irritating topical products can add to dermatitis. Formulation-specific directions matter when combining agents.|Clinical response over weeks and skin tolerability.|Benzoyl peroxide targets bacteria without antibiotic resistance selection. Adapalene targets comedone formation and inflammation.|Recall strategies for managing irritation and counselling on skin sensitivity and fabric bleaching.',
};

// Keys use the checkbox category order, starting with therapeutic class at 0.
const medicineNotes = {
  Bisoprolol: {
    1: 'Preferentially blocks β₁-adrenoceptors, slowing sinus rate and AV nodal conduction and reducing myocardial contractility and renal renin release. β₁ selectivity decreases as exposure rises.',
    3: 'Reduces sympathetic stress and myocardial oxygen demand. In stable HFrEF, bisoprolol is one of the beta blockers with evidence for improved survival.',
    8: 'Bisoprolol is relatively beta₁-selective. Carvedilol blocks beta₁, beta₂ and alpha₁ receptors.',
  },
  Carvedilol: {
    1: 'Blocks cardiac β₁ receptors, slowing heart rate and reducing contractility, and β₂ receptors, opposing adrenergic bronchodilation. It also blocks vascular α₁ receptors, producing vasodilation and lowering afterload.',
    3: 'Reduces sympathetic stress and vascular resistance. Carvedilol has evidence for improved survival in stable HFrEF.',
    8: 'The additional alpha₁ blockade helps explain postural hypotension. Beta₂ blockade gives it greater bronchospasm potential than a relatively beta₁-selective drug.',
  },
  Metoprolol: {
    1: 'Preferentially blocks β₁-adrenoceptors, reducing sinus rate, AV nodal conduction, contractility and renin release. Its β₁ selectivity is relative and can decrease at higher exposure.',
    3: 'Slowing the heart can reduce angina or help control ventricular rate. The extended-release succinate formulation has outcome evidence in stable HFrEF.',
    8: 'Metoprolol succinate extended release is the formulation with established HFrEF outcome evidence. Immediate-release tartrate has a different release profile.',
  },
  Atenolol: {
    1: 'Preferentially blocks β₁-adrenoceptors in the heart and kidney, reducing sinus rate, AV conduction, contractility and renin release. Its β₁ selectivity is relative and can decrease at higher exposure.',
    2: 'Used for hypertension, angina and some arrhythmias. For HFrEF, look for beta blockers with specific clinical outcome evidence.',
    3: 'Reduces myocardial oxygen demand in angina and lowers blood pressure. Kidney clearance helps explain why impaired renal function can increase exposure.',
    8: 'Relatively beta₁-selective and largely eliminated by the kidney. Its evidence and uses differ from the beta blockers used to improve HFrEF outcomes.',
  },
  Propranolol: {
    1: 'Blocks both β₁- and β₂-adrenoceptors. Cardiac β₁ blockade slows heart rate and conduction and reduces contractility. β₂ blockade opposes bronchodilation and can dampen adrenergic tremor.',
    2: 'Uses include selected cardiac conditions, essential tremor, migraine prevention and symptom control in thyrotoxicosis. It is not one of the beta blockers with established survival benefit in HFrEF.',
    3: 'Reduces adrenergic symptoms such as tachycardia and tremor. In angina it lowers myocardial oxygen demand.',
    5: 'Bronchial asthma and a history of bronchospasm are important exclusions. Also consider severe bradycardia, conduction disease and decompensated heart failure.',
    8: 'Unlike relatively beta₁-selective agents, propranolol blocks beta₂ receptors prominently. It is lipophilic and also used in selected non-cardiac indications.',
  },
  Nebivolol: {
    1: 'Preferentially blocks β₁-adrenoceptors, reducing cardiac adrenergic stimulation. It also promotes nitric oxide–mediated vasodilation, lowering vascular resistance.',
    8: 'Nebivolol adds nitric oxide–mediated vasodilation. Carvedilol adds vasodilation through alpha₁ blockade. Australian heart failure guidance includes nebivolol among the evidence-based beta blockers in selected settings.',
  },
  Ramipril: { 8: 'An ester prodrug converted to ramiprilat. Like other ACE inhibitors, it affects bradykinin, unlike an ARB.' },
  Perindopril: { 8: 'A prodrug converted to perindoprilat. Different salts can have different labelled strengths.' },
  Lisinopril: { 8: 'Lisinopril is active as administered and is eliminated mainly unchanged by the kidney.' },
  Enalapril: { 8: 'Enalapril is converted to enalaprilat. The active metabolite accounts for most ACE inhibition.' },
  Captopril: { 8: 'Captopril is short-acting, already active as administered and has a sulfhydryl group. Taste disturbance is a distinctive adverse effect.' },
  Candesartan: {
    2: 'Used for hypertension and selected patients with heart failure and reduced left ventricular systolic function.',
    8: 'Candesartan cilexetil is a prodrug. It is converted to the active candesartan during absorption and has specific outcome evidence in HFrEF.',
  },
  Irbesartan: {
    2: 'Used for hypertension and to delay kidney disease progression in selected people with hypertension, type 2 diabetes and albuminuria or proteinuria.',
    3: 'AT₁ blockade lowers blood pressure and reduces pressure in the glomerulus. Clinical trials in diabetic kidney disease showed slower progression in the studied populations.',
    8: 'Irbesartan is active as administered. Its diabetic kidney disease evidence is distinct from candesartan’s heart failure evidence.',
  },
  Valsartan: {
    8: 'Valsartan is the AT₁ blocker in sacubitril/valsartan. In that combination, sacubitril adds inhibition of neprilysin.',
  },
  Telmisartan: {
    2: 'Used for hypertension and to reduce cardiovascular morbidity and mortality in selected high-risk adults who meet the Australian product criteria.',
    8: 'Telmisartan has a long half-life and is eliminated predominantly via faeces. Losartan has a shorter parent-drug half-life and an active metabolite.',
  },
  Losartan: {
    2: 'Used for hypertension. The Australian Cozaar information also describes selected uses in hypertensive left ventricular hypertrophy and type 2 diabetic kidney disease with proteinuria.',
    8: 'Losartan has an active metabolite and a uricosuric effect. Lowering urate is a distinguishing feature within the class.',
  },
  Amlodipine: {
    8: 'Amlodipine has a naturally long half-life and gradual onset. Nifedipine and felodipine use modified-release products to achieve a longer effect.',
  },
  Nifedipine: {
    8: 'Extended-release nifedipine has a different onset and delivery pattern from immediate-release formulations. Its main effect is arterial vasodilation, while verapamil has greater effects on AV conduction.',
  },
  Felodipine: {
    8: 'Felodipine is strongly selective for vascular smooth muscle. The extended-release formulation smooths exposure, while amlodipine has a naturally long half-life.',
  },
  Hydrochlorothiazide: {
    8: 'A conventional thiazide that blocks NCC. Chlortalidone is a longer-acting thiazide-like medicine that targets the same transporter.',
  },
  Indapamide: {
    8: 'A thiazide-like medicine mainly used for blood pressure lowering. Standard and sustained-release products have different release profiles.',
  },
  Chlortalidone: {
    8: 'Longer acting than hydrochlorothiazide. Its prolonged diuretic and blood pressure effects make electrolyte and volume changes worth comparing.',
  },
  Furosemide: {
    8: 'Oral absorption is more variable than for bumetanide. Furosemide is available in oral and injectable forms, which have different onsets.',
  },
  Bumetanide: {
    8: 'More potent per milligram than furosemide, with generally more predictable oral absorption. Potency differs from maximum achievable diuretic effect.',
  },
  Spironolactone: {
    1: 'Blocks aldosterone at mineralocorticoid receptors in the distal nephron, decreasing sodium reabsorption and potassium secretion. It also interacts with androgen and progesterone receptors, helping explain some endocrine effects.',
    4: 'Hyperkalaemia and impaired kidney function are important. Off-target sex hormone effects can include gynaecomastia, breast tenderness and menstrual changes.',
    8: 'Less receptor-selective than eplerenone, which explains its greater tendency to cause endocrine adverse effects.',
  },
  Eplerenone: {
    1: 'Selectively blocks aldosterone at mineralocorticoid receptors, reducing distal-nephron sodium reabsorption and potassium secretion and opposing aldosterone-mediated remodelling. It has less affinity for sex-steroid receptors than spironolactone.',
    6: 'Metabolised by CYP3A4. Strong CYP3A4 inhibitors can greatly increase exposure. Other potassium-raising drugs can compound hyperkalaemia.',
    8: 'More mineralocorticoid receptor–selective than spironolactone, with fewer sex hormone–related adverse effects.',
  },
  Verapamil: {
    1: 'Blocks L-type calcium channels, with pronounced effects in AV nodal cells and myocardium. Reduced calcium entry slows AV conduction and decreases contractility. It also relaxes arteriolar smooth muscle.',
    4: 'Constipation, bradycardia, AV block and hypotension are notable. Negative inotropy can worsen systolic heart failure.',
    6: 'Can raise digoxin exposure via P-glycoprotein inhibition. Combining with beta blockers adds AV nodal and myocardial depression.',
    8: 'Verapamil strongly slows AV nodal conduction and decreases contractility. Constipation is particularly characteristic when comparing it with diltiazem.',
  },
  Diltiazem: {
    1: 'Blocks L-type calcium channels in the heart and arteriolar smooth muscle. This slows AV nodal conduction, decreases myocardial contractility and relaxes arterioles.',
    8: 'Diltiazem slows the AV node as well as dilating arteries. This distinguishes it from dihydropyridines such as amlodipine. Compare oral and IV indications, which depend on the formulation.',
  },
  Empagliflozin: {
    8: 'Empagliflozin and dapagliflozin share the SGLT2 target. Their Australian kidney indications, entry criteria in key trials and renal labelling differ.',
  },
  Dapagliflozin: {
    8: 'The DAPA-CKD trial showed benefit in its study population with chronic kidney disease, including people with and without diabetes. Compare the Australian kidney indication and renal criteria with empagliflozin.',
  },
  'Glyceryl trinitrate': {
    2: 'Sublingual formulations provide rapid relief of an acute angina episode. Other glyceryl trinitrate formulations can serve different purposes.',
    8: 'Sublingual glyceryl trinitrate acts much faster than oral isosorbide mononitrate and is used for rapid relief.',
  },
  'Isosorbide mononitrate': {
    2: 'Prevention of angina episodes. Its oral formulations are intended for prophylaxis.',
    8: 'An orally active longer-acting nitrate for prevention. Sublingual glyceryl trinitrate has a faster onset for acute relief.',
  },
  Clopidogrel: {
    1: 'CYP enzymes, including CYP2C19, help convert clopidogrel to an active metabolite. It irreversibly inhibits platelet ADP receptors (P2Y12), reducing activation of glycoprotein IIb/IIIa and platelet aggregation.',
    6: 'Some CYP2C19 inhibitors, including omeprazole and esomeprazole, can reduce formation of the active metabolite. Concurrent antithrombotics increase bleeding.',
    8: 'Depends on metabolic activation, so CYP2C19 genetics and inhibitors can affect response. Ticagrelor acts directly and reversibly at the same receptor.',
  },
  Ticagrelor: {
    1: 'Directly and reversibly inhibits platelet ADP receptors (P2Y12), reducing activation of glycoprotein IIb/IIIa and platelet aggregation. The parent drug is active.',
    4: 'Bleeding and dyspnoea are important. Compare the frequency of dyspnoea with clopidogrel.',
    6: 'CYP3A inhibitors or inducers can alter exposure substantially. Other antithrombotics increase bleeding.',
    8: 'Acts directly and reversibly at P2Y12. Clopidogrel is an irreversible prodrug. Breathlessness is a distinguishing adverse effect of ticagrelor.',
  },
  Prasugrel: {
    1: 'Is converted to an active metabolite that irreversibly inhibits platelet ADP receptors (P2Y12). This reduces activation of glycoprotein IIb/IIIa and platelet aggregation.',
    2: 'Used with aspirin to reduce atherothrombotic events in selected people with acute coronary syndrome undergoing PCI.',
    5: 'Active bleeding and prior stroke or TIA are important exclusions. Older age and low body weight increase bleeding concern.',
    8: 'Both prasugrel and clopidogrel require activation and bind irreversibly. Prior stroke or TIA is a particularly important exclusion for prasugrel.',
  },
  Dipyridamole: {
    8: 'Dipyridamole inhibits adenosine uptake. The fixed combination with aspirin adds irreversible platelet COX-1 inhibition.',
  },
  'Aspirin/dipyridamole': {
    1: 'Aspirin irreversibly inhibits platelet COX-1, reducing thromboxane A₂. Dipyridamole inhibits adenosine uptake and platelet phosphodiesterase activity, increasing inhibitory cyclic nucleotide signalling. Both effects reduce platelet aggregation through different pathways.',
    8: 'Combines two antiplatelet mechanisms in one product for selected secondary stroke prevention. Formulation matters when comparing it with dipyridamole alone.',
  },
  Rivaroxaban: {
    7: 'Monitor bleeding, haemoglobin and kidney function. Use creatinine clearance calculated by Cockcroft–Gault where the Product Information specifies CrCl. INR is not used to titrate rivaroxaban.',
    8: 'Rivaroxaban’s higher-strength tablets have a food requirement that does not apply to apixaban. Their schedules and renal criteria also differ.',
    9: 'The 15 mg and 20 mg tablet strengths are taken with food to improve absorption. Check the Product Information for strength- and indication-specific instructions.',
  },
  Apixaban: {
    7: 'Monitor bleeding, haemoglobin, renal function and adherence. Apply the renal and other criteria for the specific indication. Routine INR does not measure apixaban’s effect.',
    8: 'Apixaban does not have the higher-strength food requirement of rivaroxaban. Apixaban dose-reduction criteria depend on the indication.',
  },
  Dabigatran: {
    8: 'Dabigatran inhibits thrombin directly, while apixaban and rivaroxaban inhibit factor Xa. It is more dependent on kidney clearance and has a specific reversal agent, idarucizumab.',
  },
  Enoxaparin: {
    1: 'Binds antithrombin and accelerates inhibition of factor Xa. It also enhances thrombin inhibition, but fewer low-molecular-weight chains are long enough to bridge antithrombin and thrombin, so anti-Xa activity predominates.',
    7: 'Review kidney function, bleeding, haemoglobin and platelets as indicated. Routine anti-Xa monitoring is generally unnecessary but may be considered in particular settings.',
    8: 'Compared with unfractionated heparin, enoxaparin has more predictable subcutaneous effects and greater dependence on kidney clearance. Protamine provides only partial reversal of its anti-Xa activity.',
  },
  'Unfractionated heparin': {
    1: 'Binds antithrombin and accelerates inhibition of factor Xa. Its longer chains can also bridge antithrombin and thrombin (factor IIa), enabling substantial inhibition of both enzymes.',
    7: 'Therapeutic IV infusions are usually adjusted using a local aPTT or anti-Xa protocol. Platelet follow-up depends on HIT risk.',
    8: 'Unfractionated heparin is shorter acting, is easier to titrate as an IV infusion and is more completely reversed by protamine than enoxaparin.',
  },
  Digoxin: {
    3: 'Vagal effects slow the ventricular response in selected patients with AF. In HFrEF, digoxin can help symptoms and reduce some hospitalisations. Its role differs from treatments with a proven survival benefit.',
  },
  Flecainide: {
    3: 'Fast sodium-channel blockade slows conduction and can restore or maintain sinus rhythm in selected people with AF. This is a rhythm-control benefit.',
  },
  Amiodarone: {
    1: 'Blocks several cardiac ion currents and has antiadrenergic effects. Potassium-current inhibition prolongs repolarisation and refractoriness. Sodium- and calcium-channel blockade and reduced adrenergic signalling also slow impulse formation or conduction.',
    4: 'Bradycardia and QT prolongation occur, with additional thyroid dysfunction, pulmonary toxicity, liver effects, photosensitivity and corneal deposits.',
    7: 'Monitor ECG and thyroid and liver function. New cough or breathlessness can suggest pulmonary toxicity.',
  },
  Sotalol: {
    1: 'Combines non-selective β-adrenoceptor blockade with inhibition of a repolarising cardiac potassium current. Beta blockade slows heart rate and AV conduction, while potassium-current inhibition prolongs the action potential, refractory period and QT interval.',
    4: 'Bradycardia, dizziness, hypotension and bronchospasm can occur. QT prolongation can lead to torsades de pointes, especially with impaired clearance or low potassium or magnesium.',
    5: 'Review baseline QT, potassium, magnesium and kidney function. Non-selective beta blockade also makes bronchospasm and some conduction disorders important exclusions.',
    7: 'Monitor QTc, heart rate, renal function and potassium or magnesium. Impaired renal clearance increases proarrhythmic risk.',
    8: 'Sotalol adds non-selective beta blockade and depends heavily on renal clearance. Amiodarone acts on several channel types, persists much longer and has distinct organ toxicities.',
  },
  Pravastatin: {
    8: 'Pravastatin undergoes little CYP metabolism and is less potent for LDL lowering at standard doses than high-intensity atorvastatin or rosuvastatin.',
  },
  Atorvastatin: {
    8: 'A potent LDL-lowering statin metabolised mainly through CYP3A4. Pravastatin has fewer CYP3A4 interactions.',
  },
  Rosuvastatin: {
    8: 'Can produce substantial LDL reduction. Transporter interactions and renal function are more relevant to exposure than CYP3A4 metabolism.',
  },
  Simvastatin: {
    8: 'An ester prodrug with substantial CYP3A4 interaction potential. Compare it with pravastatin, which has little CYP metabolism.',
  },
  Ezetimibe: {
    3: 'Reduces LDL by limiting intestinal cholesterol uptake. This complements a statin’s effect on hepatic cholesterol synthesis.',
  },
  Fenofibrate: {
    8: 'Converted to fenofibric acid. Compared with gemfibrozil, it generally has fewer pharmacokinetic interactions with statins, although muscle toxicity and renal considerations still matter.',
  },
  Gemfibrozil: {
    8: 'Gemfibrozil has more substantial interactions with several statins than fenofibrate and can greatly increase repaglinide exposure.',
  },
  'Omega-3 fish oil': {
    3: 'The main lipid effect is lowering triglycerides. LDL lowering is the principal effect to compare with statins, ezetimibe and PCSK9-targeting treatment.',
  },
  'Ferric carboxymaltose': {
    1: 'An intravenous iron–carbohydrate complex that bypasses intestinal absorption. After processing, released iron can bind transferrin for delivery to bone marrow or enter iron stores.',
    2: 'Intravenous replacement for confirmed iron deficiency when oral iron is ineffective, unsuitable or a rapid replenishment of iron is clinically needed.',
    4: 'Infusion reactions and hypophosphataemia are important. Persistent or repeated hypophosphataemia can rarely lead to bone complications.',
    7: 'Monitor iron response and consider serum phosphate in patients with risk factors or repeated high-dose courses.',
    8: 'Bypasses the need for intestinal absorption. Compare intravenous infusion reactions and risk of hypophosphataemia with the mainly gastrointestinal effects of oral ferrous sulfate.',
  },
  'Ferrous sulfate': {
    1: 'Provides ferrous iron for absorption in the upper small intestine. Absorbed iron enters circulation on transferrin, which delivers it to the bone marrow for haemoglobin synthesis.',
    4: 'Nausea, constipation, abdominal discomfort and dark stools are common with oral iron. An iron overdose can be serious, especially in children.',
    7: 'Follow the haemoglobin response and iron stores as appropriate. A poor response can reflect impaired absorption, ongoing loss or a different cause of anaemia.',
    8: 'Oral iron salts have different elemental iron content. Absorption and gastrointestinal tolerance are key differences from intravenous iron.',
  },
  Hydroxocobalamin: {
    8: 'After intramuscular administration, hydroxocobalamin is retained for longer than cyanocobalamin. The cause of deficiency helps determine the appropriate replacement route.',
  },
  Cyanocobalamin: {
    8: 'Available in oral preparations and some injectable formulations. Intramuscular hydroxocobalamin generally gives more prolonged B12 levels.',
  },
  'Epoetin alfa': {
    8: 'A recombinant form of erythropoietin. Darbepoetin alfa has extra carbohydrate chains that extend its duration of action.',
  },
  'Darbepoetin alfa': {
    8: 'Additional glycosylation extends its half-life compared with epoetin alfa, allowing longer intervals between administrations in appropriate settings.',
  },
  Carbamazepine: {
    1: 'Preferentially inhibits inactivated neuronal voltage-gated sodium channels and slows their return to an available state. This limits sustained high-frequency firing and spread of seizure activity.',
    2: 'Used for focal seizures and other product-specific indications such as trigeminal neuralgia. Absence and myoclonic seizures can respond differently and may worsen.',
    4: 'Dizziness, diplopia, ataxia and hyponatraemia. Serious rash and rare blood dyscrasias are important.',
    6: 'Induces multiple enzymes and autoinduces its own metabolism. This can lower exposure to hormonal contraceptives and some anticoagulants.',
    7: 'Follow seizure control, sodium, blood count and liver function as indicated. Check drug concentrations when clinically relevant.',
    8: 'Carbamazepine has substantial enzyme induction and autoinduction. Levetiracetam acts at SV2A with far fewer pharmacokinetic interactions.',
  },
  Lamotrigine: {
    1: 'Inhibits neuronal voltage-gated sodium channels and can reduce release of excitatory transmitters such as glutamate. These actions are thought to limit repetitive firing and seizure spread.',
    2: 'Used for selected focal and generalised seizure disorders. Some products also cover prevention of mood episodes in bipolar disorder.',
    4: 'Rash can rarely progress to Stevens–Johnson syndrome or toxic epidermal necrolysis. Risk rises with rapid escalation or coadministration of valproate.',
    6: 'Valproate reduces lamotrigine clearance. Some oestrogen-containing contraceptives increase clearance.',
    8: 'Lamotrigine has less enzyme-inducing activity than carbamazepine or phenytoin. Valproate markedly slows its clearance, which makes rash risk a key comparison.',
  },
  Phenytoin: {
    1: 'Preferentially inhibits voltage-gated sodium channels during repeated neuronal firing, limiting sustained high-frequency action potentials and spread of seizure activity.',
    4: 'Nystagmus, ataxia, gingival overgrowth, rash and long-term bone effects are important examples.',
    8: 'Its metabolism is saturable, so small dose changes can produce disproportionate concentration changes. Protein binding affects interpretation of total levels.',
  },
  'Sodium valproate': {
    1: 'Its antiseizure mechanism is incompletely understood. Proposed contributors include enhanced inhibitory GABA signalling and reduced repetitive firing through effects on voltage-gated sodium channels.',
    2: 'Used for multiple seizure types. Reproductive risks and the Australian product restrictions are central to its use.',
    4: 'Tremor, weight gain, thrombocytopenia and GI effects can occur. Serious hepatotoxicity and pancreatitis are key risks.',
    5: 'Has major fetal malformation and neurodevelopmental risks. Pregnancy-related use is subject to strict product-specific restrictions and specialist review.',
    6: 'Can markedly reduce lamotrigine clearance. Carbapenem antibiotics can sharply reduce valproate concentrations.',
    7: 'Follow seizure control, liver function and blood counts as indicated. Reproductive safety review is essential where relevant.',
    8: 'A broad-spectrum antiseizure medicine with substantial reproductive risk and several enzyme-inhibiting interactions. Carbamazepine and phenytoin instead induce important drug-metabolising enzymes.',
  },
  Topiramate: {
    1: 'Reduces repetitive firing through voltage-gated sodium-channel effects. It also enhances some GABA-A receptor responses, dampens excitatory AMPA/kainate receptor signalling and weakly inhibits carbonic anhydrase.',
    4: 'Cognitive slowing, paraesthesia, kidney stones and metabolic acidosis are important. Acute visual symptoms can signal rare angle-closure glaucoma.',
    5: 'Pregnancy restrictions are indication-specific. Review the current Product Information, renal function and history of kidney stones.',
    7: 'Monitor seizure or migraine response as relevant, cognitive effects, renal status and bicarbonate when indicated.',
    8: 'Topiramate inhibits carbonic anhydrase, helping explain paraesthesia, acidosis and renal stones. Valproate’s safety profile instead has greater emphasis on liver injury, weight gain and thrombocytopenia.',
  },
  'Levodopa/carbidopa': {
    8: 'Carbidopa and benserazide both inhibit peripheral levodopa conversion. Differences between available oral formulations matter because release profile affects onset and wearing off.',
  },
  'Levodopa/benserazide': {
    8: 'Uses the same peripheral inhibition strategy as levodopa/carbidopa. Dispersible and controlled-release preparations have different onset and duration.',
  },
  Pramipexole: {
    1: 'Directly activates D₂-like dopamine receptors, with preferential affinity for D₃ receptors. This stimulates dopamine pathways in basal ganglia motor circuits.',
    8: 'An oral dopamine agonist eliminated largely by the kidney. Rotigotine provides dopamine agonist activity through a transdermal patch.',
  },
  Rotigotine: {
    1: 'Directly activates dopamine receptors. Stimulation of D₃, D₂ and D₁ receptors in the striatum is thought to contribute to its effects on movement in Parkinson disease.',
    4: 'In addition to dopamine-agonist effects such as sleepiness and orthostatic symptoms, a patch can cause local skin reactions.',
    8: 'The transdermal patch provides continuous delivery. Oral pramipexole has different absorption and greater dependence on renal clearance.',
    9: 'Recall patch rotation and why external heat matters. The Neupro patch has an aluminium-containing backing and must be removed before MRI or cardioversion.',
  },
  Rasagiline: {
    8: 'Rasagiline is largely metabolised via CYP1A2 and has an aminoindan metabolite. Selegiline instead produces amphetamine-related metabolites.',
  },
  Selegiline: {
    8: 'An MAO-B inhibitor with amphetamine-related metabolites. Rasagiline shares the target but has a different metabolite and interaction profile.',
  },
  Donepezil: {
    1: 'Reversibly inhibits acetylcholinesterase, slowing breakdown of acetylcholine and increasing cholinergic signalling in the brain.',
    8: 'Donepezil is primarily an acetylcholinesterase inhibitor. Rivastigmine also inhibits butyrylcholinesterase and has a transdermal option.',
  },
  Rivastigmine: {
    1: 'Inhibits both acetylcholinesterase and butyrylcholinesterase, slowing acetylcholine breakdown and increasing cholinergic signalling in the brain.',
    8: 'Available in oral and transdermal forms. Patch use makes single-patch application and skin checks especially important.',
  },
  'Nicotine patch': {
    1: 'Nicotine delivered gradually through the skin stimulates nicotinic acetylcholine receptors. Relatively steady delivery helps ease background withdrawal symptoms.',
    8: 'Delivers nicotine steadily through the skin for background withdrawal. Gum and lozenges act through the mouth and can address breakthrough cravings.',
  },
  'Nicotine gum': {
    1: 'Nicotine released from the gum is absorbed across the lining of the mouth and stimulates nicotinic acetylcholine receptors. Its shorter-acting delivery helps ease episodes of craving.',
    8: 'Uses a chew-and-park technique so nicotine is absorbed through the lining of the mouth. A patch provides steadier background delivery.',
  },
  'Nicotine lozenge': {
    1: 'As the lozenge dissolves, nicotine is absorbed across the lining of the mouth and stimulates nicotinic acetylcholine receptors. Its shorter-acting delivery helps ease episodes of craving.',
    8: 'Dissolves gradually in the mouth and uses buccal absorption. Gum also uses buccal absorption but has a different technique.',
  },
  Liraglutide: {
    8: 'A shorter-acting injectable GLP-1 receptor agonist than injectable semaglutide. Weight management and diabetes indications belong to specific products.',
  },
  Semaglutide: {
    8: 'Long-acting GLP-1 receptor agonist available in oral and injectable products. The administration requirements and approved indications depend on the formulation.',
  },
  Hydrocortisone: {
    8: 'The plain topical hydrocortisone products represented here are mild corticosteroids. Mometasone furoate is more potent. Drug, vehicle and application site all affect exposure.',
  },
  'Mometasone furoate': {
    8: 'A more potent topical corticosteroid than plain hydrocortisone. The vehicle and skin site help determine suitability and local exposure.',
  },
  Clotrimazole: {
    1: 'Inhibits fungal lanosterol 14α-demethylase, reducing ergosterol synthesis and allowing abnormal sterols to build up. These changes disrupt fungal cell membrane function.',
    8: 'An azole with activity against a range of fungi, including some yeasts. Terbinafine targets a different step in ergosterol synthesis and has strong dermatophyte activity.',
  },
  Terbinafine: {
    1: 'Inhibits fungal squalene epoxidase, an early enzyme in the ergosterol pathway. Ergosterol depletion and intracellular squalene accumulation impair fungal cells.',
    8: 'Topical terbinafine has strong activity against dermatophytes. Clotrimazole is an azole with wider use for some yeast infections. Oral terbinafine has a different safety and interaction profile.',
  },
  Adapalene: {
    1: 'Activates nuclear retinoic acid receptors in skin cells and changes gene expression. This normalises follicular keratinisation, limits microcomedone formation and reduces inflammation.',
    8: 'Targets comedone formation and inflammation. Benzoyl peroxide acts through oxidation and can complement adapalene in a combination product.',
  },
  'Benzoyl peroxide': {
    1: 'Generates reactive oxygen species that damage Cutibacterium acnes and reduce the bacterial burden in acne. It also has a mild comedolytic effect.',
    8: 'Acts as an oxidising antibacterial, which helps distinguish it from adapalene’s effect on follicular keratinisation. Fabric bleaching is characteristic.',
    9: 'Can dry the skin and bleach clothing or towels. Review application instructions and avoid sensitive skin sites such as the eyes.',
  },
  Meloxicam: {
    1: 'Preferentially inhibits COX-2 relative to COX-1, reducing inflammatory prostaglandin production. It can still reduce prostaglandin-mediated support of kidney blood flow.',
  },
  'Calcium carbonate': {
    1: 'Dissolved calcium binds dietary phosphate in the gut, forming poorly absorbed calcium phosphate salts. This lowers phosphate uptake and can also contribute absorbable calcium.',
  },
  Sevelamer: {
    1: 'A polymer that remains in the gut. Its protonated amine groups bind phosphate from food, reducing phosphate absorption without adding a calcium load.',
  },
  Galantamine: {
    1: 'Competitively and reversibly inhibits acetylcholinesterase, allowing more acetylcholine to remain available at cholinergic synapses.',
  },
  'Paraffin-based emollients': {
    1: 'Paraffin-based ingredients form an occlusive film on the outer layer of the skin, slowing water loss and helping rehydrate the stratum corneum.',
  },
};

const generalReference = ['TGA Australian Product Information search',
  'https://www.tga.gov.au/how-we-regulate/labelling-and-packaging/medicines-and-biologicals/picmi-search-facility'];

const areaReferences = {
  'hypertension-heart-failure': ['Australian Prescriber: Diuretics in chronic heart failure',
    'https://australianprescriber.tg.org.au/articles/diuretics-in-the-management-of-chronic-heart-failure-when-and-how.html'],
  antithrombotics: ['Heart Foundation: Atrial fibrillation clinical guidelines',
    'https://www.heartfoundation.org.au/for-professionals/atrial-fibrillation-for-professionals'],
  arrhythmias: ['Heart Foundation: Atrial fibrillation clinical guidelines',
    'https://www.heartfoundation.org.au/for-professionals/atrial-fibrillation-for-professionals'],
  'renal-disease': ['Australian Prescriber: Choosing an NSAID',
    'https://australianprescriber.tg.org.au/articles/choosing-a-nonsteroidal-anti-inflammatory-drug-for-pain.html'],
  dementia: ['Australian Prescriber: Treating dementia',
    'https://australianprescriber.tg.org.au/articles/treating-dementia.html'],
  'weight-management': ['TGA: Australian public assessment report for semaglutide',
    'https://www.tga.gov.au/sites/default/files/2026-11/auspar-wegovy-261111.pdf'],
};

const medicineReferences = {
  Atenolol: ['Australian Product Information for atenolol',
    'https://www.safetyandquality.gov.au/medicine-finder/apx-atenolol'],
  Candesartan: ['Australian Product Information for candesartan',
    'https://www.safetyandquality.gov.au/medicine-finder/atacand'],
  Telmisartan: ['Australian Product Information for telmisartan',
    'https://www.safetyandquality.gov.au/medicine-finder/micardis'],
  Losartan: ['Australian Product Information for losartan',
    'https://www.safetyandquality.gov.au/medicine-finder/cozaar'],
  Felodipine: ['Australian Product Information for felodipine',
    'https://www.safetyandquality.gov.au/medicine-finder/felodur-er'],
  Eplerenone: ['TGA product record for eplerenone',
    'https://www.tga.gov.au/resources/artg/100162'],
  Enoxaparin: ['Australian Product Information for enoxaparin',
    'https://www.safetyandquality.gov.au/medicine-finder/clexane-and-clexane-forte'],
  Flecainide: ['Australian Product Information for flecainide',
    'https://www.safetyandquality.gov.au/medicine-finder/flecainide-sandoz-tablets'],
  Fenofibrate: ['Australian Product Information for fenofibrate',
    'https://www.safetyandquality.gov.au/medicine-finder/lipidil'],
  Hydroxocobalamin: ['Australian Product Information for hydroxocobalamin',
    'https://www.safetyandquality.gov.au/medicine-finder/hydroxo-b12-injection'],
  Levetiracetam: ['Australian Commission on Safety and Quality in Health Care: Levetiracetam PI',
    'https://www.safetyandquality.gov.au/medicine-finder/levetiracetam-sz'],
  Hydrocortisone: ['Australian Product Information for topical hydrocortisone',
    'https://www.safetyandquality.gov.au/medicine-finder/dermaid-cream'],
};
