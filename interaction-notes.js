// Priority pairs name the interacting medicines or products and explain the result.
// A medicine can add distinguishing pairs, replace a broad class list, or add context.
const classInteractions = {
  Heparinoids: [
    ['Anticoagulants, antiplatelets or thrombolytics', 'Overlapping effects on haemostasis can increase serious bleeding. The specialist team reviews any overlap.'],
    ['NSAIDs such as ibuprofen or diclofenac', 'Platelet and gastrointestinal effects can add to bleeding risk.'],
  ],
  'Parenteral direct thrombin inhibitors': [
    ['Heparins, oral anticoagulants and thrombolytics', 'Overlapping effects increase bleeding. Review recent exposure and any planned transition.'],
    ['Antiplatelets and NSAIDs', 'These can add to bleeding risk. Antiplatelets may form part of a planned PCI regimen.'],
  ],
  'Systemic glucocorticoids': [
    ['NSAIDs or aspirin', 'Combined use increases gastrointestinal ulceration and bleeding risk.'],
    ['Live vaccines and other immunosuppressants', 'Immunosuppressive steroid exposure can increase risks with live vaccines. Other immunosuppressants can add infection risk.'],
    ['Strong CYP3A inhibitors or inducers', 'Azole antifungals, ritonavir and rifampicin can change steroid exposure. The effect depends on the steroid and regimen.'],
    ['Insulin or other diabetes medicines', 'Steroid-induced hyperglycaemia can affect glycaemic control.'],
  ],
  'Anti-CD20 monoclonal antibodies': [
    ['Live vaccines', 'B-cell depletion may reduce vaccine responses. Live vaccines require specialist timing and safety review.'],
    ['Other immunosuppressants', 'Combined immune suppression can increase infection risk.'],
  ],
  'Intravenous immunoglobulins': [
    ['Measles- or varicella-containing live vaccines', 'Passively transferred antibodies can reduce the immune response. Follow the Australian Immunisation Handbook for vaccine timing.'],
    ['Nephrotoxic medicines', 'Review the combined kidney risk before IVIg, especially if renal impairment is already present.'],
  ],
  'Fibrinolytics (thrombolytics)': [
    ['Anticoagulants such as warfarin, a DOAC or heparin', 'Add to bleeding risk. Recent anticoagulant use is part of stroke thrombolysis eligibility assessment. Some cardiac protocols include anticoagulant therapy.'],
    ['Antiplatelets such as aspirin or clopidogrel, and NSAIDs', 'Reduced platelet function can increase bleeding. Timing and any intended combination are determined by the indication and protocol.'],
  ],
  'Synthetic indirect factor Xa inhibitors': [
    ['Other anticoagulants or thrombolytics', 'Overlapping anticoagulant or fibrinolytic effects add to bleeding risk. Any planned overlap or transition requires clinical oversight.'],
    ['Antiplatelets such as aspirin or clopidogrel', 'Reduced platelet function adds to anticoagulant bleeding risk even without a direct effect on fondaparinux concentrations.'],
    ['NSAIDs such as ibuprofen, naproxen or diclofenac', 'Add bleeding risk, particularly gastrointestinal bleeding. Recognise non-prescription NSAIDs when reviewing a medicine list.'],
  ],
  'ACE inhibitors': [
    ['Potassium supplements, salt substitutes, spironolactone, eplerenone, amiloride or trimethoprim', 'Add to the risk of hyperkalaemia.'],
    ['NSAIDs such as ibuprofen or diclofenac, especially with a diuretic', 'Can blunt blood pressure control. Adding an NSAID to an ACE inhibitor and a diuretic increases acute kidney injury risk.'],
    ['Sacubitril/valsartan', 'Overlap increases angioedema risk. Australian Product Information specifies a 36-hour separation in either direction.'],
    ['Lithium', 'Lithium levels can rise, leading to toxicity.'],
    ['ARBs or aliskiren', 'Dual blockade increases hypotension, hyperkalaemia and kidney injury. Some combinations are contraindicated depending on the product and patient factors.'],
  ],
  'Angiotensin receptor blockers': [
    ['Potassium supplements, salt substitutes, spironolactone, eplerenone, amiloride or trimethoprim', 'Add to the risk of hyperkalaemia.'],
    ['NSAIDs such as ibuprofen or diclofenac, especially with a diuretic', 'Can impair kidney function and blunt blood pressure control. The combination of all three drug groups increases acute kidney injury risk.'],
    ['Lithium', 'ARBs such as irbesartan can raise lithium levels, increasing the risk of toxicity.'],
    ['ACE inhibitors or aliskiren', 'Dual blockade increases hypotension, hyperkalaemia and kidney injury. Check restrictions in the relevant Australian Product Information.'],
  ],
  'Beta blockers': [
    ['Verapamil, diltiazem, digoxin or amiodarone', 'Additive slowing of the heart and AV conduction can cause symptomatic bradycardia or heart block.'],
    ['Insulin and sulfonylureas', 'Beta blockade can mask warning signs of hypoglycaemia, especially a fast pulse. Non-selective agents can also delay recovery.'],
    ['Clonidine', 'Both can slow the heart. Abrupt clonidine withdrawal during beta blockade can cause marked rebound hypertension.'],
  ],
  'Dihydropyridine calcium channel blockers': [
    ['Other antihypertensives or nitrates', 'Additive vasodilation can lower blood pressure and cause dizziness or fainting.'],
    ['CYP3A4 inhibitors (e.g. clarithromycin or itraconazole) and inducers (e.g. rifampicin or carbamazepine)', 'Inhibitors can raise exposure and cause hypotension. Inducers can reduce exposure and blood pressure control. The effect varies by medicine.'],
  ],
  'Non-dihydropyridine calcium channel blockers': [
    ['Beta blockers, digoxin or amiodarone', 'Additive AV nodal suppression can cause bradycardia or heart block.'],
    ['Ivabradine', 'Raises ivabradine exposure and adds to bradycardia. The combination is contraindicated.'],
    ['Simvastatin', 'CYP3A4 inhibition can increase statin exposure and muscle toxicity. Product-specific restrictions apply.'],
  ],
  'Thiazide and thiazide-like diuretics': [
    ['Lithium', 'Reabsorption of lithium can increase and lead to toxicity.'],
    ['NSAIDs, especially with an ACE inhibitor or ARB', 'Can weaken the diuretic effect. The three-way combination raises acute kidney injury risk.'],
    ['Digoxin or QT-prolonging medicines', 'Diuretic-induced low potassium or magnesium increases susceptibility to arrhythmias.'],
  ],
  'Loop diuretics': [
    ['NSAIDs, particularly with an ACE inhibitor or ARB', 'Can weaken diuresis and increase acute kidney injury risk.'],
    ['Digoxin', 'Diuretic-induced low potassium or magnesium increases susceptibility to digoxin-associated arrhythmias.'],
    ['Aminoglycosides (e.g. gentamicin)', 'Can add to the risk of hearing or balance toxicity.'],
    ['Lithium', 'Changes in fluid balance or renal handling can raise lithium levels, particularly during volume depletion.'],
  ],
  'Mineralocorticoid receptor antagonists': [
    ['Potassium supplements or salt substitutes, ACE inhibitors, ARBs, other potassium-sparing diuretics, or trimethoprim', 'Combine to raise potassium. Some combinations are intentional with monitoring, while others are restricted.'],
    ['NSAIDs such as ibuprofen', 'Can worsen renal function and add to hyperkalaemia risk.'],
  ],
  'Other potassium-sparing diuretics': [
    ['Potassium supplements, salt substitutes, spironolactone, eplerenone or trimethoprim', 'Add to the risk of potentially serious hyperkalaemia.'],
    ['ACE inhibitors, ARBs, ciclosporin or tacrolimus', 'Increase the risk of hyperkalaemia.'],
    ['NSAIDs and lithium', 'NSAIDs can weaken the diuretic response and raise renal risk. Diuretics can reduce lithium clearance.'],
  ],
  'Angiotensin receptor–neprilysin inhibitors': [
    ['ACE inhibitors', 'Overlap is contraindicated because of angioedema risk. Australian Product Information specifies a 36-hour separation in either direction.'],
    ['Other ARBs or aliskiren', 'Valsartan is already in the combination. Additional RAAS blockade increases hypotension, hyperkalaemia and renal risk. Aliskiren is contraindicated with it in type 2 diabetes.'],
    ['Potassium supplements, salt substitutes or potassium-sparing diuretics', 'Raise potassium further.'],
    ['NSAIDs and lithium', 'NSAIDs can worsen kidney function. Lithium toxicity is a concern with ARB-containing combinations.'],
  ],
  'SGLT2 inhibitors': [
    ['Insulin or sulfonylureas', 'Increase hypoglycaemia risk when used together. A marked reduction in insulin can instead increase ketoacidosis risk.'],
    ['Loop or thiazide diuretics', 'Additive diuresis can lead to dehydration or low blood pressure.'],
    ['Lithium', 'SGLT2 inhibitors can increase lithium excretion and lower serum lithium. A change in therapy can change lithium levels.'],
  ],
  'Cardiac glycosides': [
    ['Verapamil, amiodarone or quinidine', 'Can raise digoxin concentrations. Digoxin toxicity may cause nausea, visual changes or serious arrhythmias.'],
    ['Clarithromycin or erythromycin', 'Can raise digoxin exposure. The risk matters because digoxin has a narrow therapeutic range.'],
    ['Loop and thiazide diuretics', 'Low potassium or magnesium makes the heart more sensitive to digoxin, even at a concentration that might otherwise be tolerated.'],
    ['Beta blockers or other AV nodal blockers', 'Additive slowing can lead to bradycardia or heart block.'],
  ],
  'Funny current inhibitors': [
    ['Strong CYP3A4 inhibitors such as clarithromycin, itraconazole or ritonavir', 'Raise ivabradine exposure and increase bradycardia risk.'],
    ['Verapamil or diltiazem', 'Raise ivabradine exposure and slow the heart further. The combinations are contraindicated.'],
    ['QT-prolonging medicines or potassium-depleting diuretics', 'Bradycardia and low potassium can compound the risk of dangerous ventricular arrhythmias.'],
  ],
  'Alpha-1 blockers': [
    ['PDE5 inhibitors such as sildenafil or tadalafil', 'Additive vasodilation can lead to symptomatic hypotension.'],
    ['Other antihypertensives or diuretics', 'Additive blood pressure lowering can increase postural dizziness or fainting.'],
  ],
  'Direct vasodilators': [
    ['Other antihypertensives, vasodilators or alcohol', 'Can increase hypotension and dizziness.'],
    ['Beta blockers', 'Can blunt hydralazine-induced reflex tachycardia. This can be an intended combination, with blood pressure and pulse still relevant.'],
  ],
  'Organic nitrates': [
    ['PDE5 inhibitors such as sildenafil or tadalafil', 'The effects on cGMP combine and can cause profound hypotension. The combination is contraindicated.'],
    ['Riociguat', 'Excessive cGMP signalling can cause severe hypotension. The combination is contraindicated.'],
    ['Other vasodilators or alcohol', 'Additive vasodilation can cause dizziness or fainting.'],
  ],
  'Cyclo-oxygenase antiplatelets': [
    ['Anticoagulants, other antiplatelets, NSAIDs or SSRIs', 'Can increase bleeding. An NSAID or a corticosteroid adds gastrointestinal bleeding risk.'],
    ['Ibuprofen', 'Repeated or poorly timed use can reduce low-dose aspirin’s antiplatelet effect as well as increase bleeding.'],
    ['Methotrexate', 'Aspirin and other salicylates can increase methotrexate toxicity. Clinical importance depends on the doses and renal function.'],
  ],
  'P2Y12 inhibitors': [
    ['Anticoagulants, NSAIDs or additional antiplatelets', 'Increase bleeding. Low-dose aspirin may be an intentional part of dual therapy. Two P2Y12 inhibitors are generally alternatives rather than routine partners.'],
  ],
  'Other antiplatelets': [
    ['Adenosine', 'Dipyridamole blocks adenosine uptake and can markedly increase adenosine’s effects.'],
    ['Other antiplatelets, anticoagulants or NSAIDs', 'Increase bleeding, especially when the medicine already contains aspirin.'],
  ],
  'Vitamin K antagonists': [
    ['Clarithromycin, trimethoprim/sulfamethoxazole, metronidazole, fluconazole or amiodarone', 'Can increase INR and bleeding risk. Infection, diet changes and the specific drug can also affect INR.'],
    ['Rifampicin, carbamazepine or St John’s wort', 'Enzyme induction can reduce warfarin’s effect and lower INR, increasing clot risk.'],
    ['NSAIDs, aspirin, other antiplatelets, other anticoagulants or SSRIs', 'Add bleeding risk, sometimes without a corresponding rise in INR.'],
    ['Sudden changes in vitamin K intake or supplements', 'Can alter INR. Consistency matters when interpreting INR and warfarin response.'],
  ],
  'Direct factor Xa inhibitors': [
    ['Other anticoagulants, antiplatelets, SSRIs/SNRIs or NSAIDs such as diclofenac', 'Add bleeding risk, including gastrointestinal bleeding. Combining anticoagulants is generally avoided outside supervised circumstances such as switching agents.'],
    ['Strong CYP3A4 and P-glycoprotein inhibitors such as systemic ketoconazole, itraconazole or ritonavir', 'Can substantially raise exposure and bleeding risk. Australian Eliquis and Xarelto Product Information contraindicate combinations with these strong dual inhibitors.'],
    ['Strong inducers such as rifampicin, carbamazepine, phenytoin or St John’s wort', 'Can lower exposure and reduce protection against thrombosis. Wording and restrictions vary by indication and drug.'],
  ],
  'Direct thrombin inhibitors': [
    ['Systemic ketoconazole or itraconazole, ciclosporin, dronedarone, or glecaprevir/pibrentasvir', 'Inhibit P-glycoprotein and can markedly increase dabigatran exposure and bleeding risk. The Australian Pradaxa Product Information contraindicates these combinations.'],
    ['P-glycoprotein inducers such as rifampicin, carbamazepine or St John’s wort', 'Can lower dabigatran exposure and reduce clot protection.'],
    ['Other anticoagulants, antiplatelets, SSRIs/SNRIs or NSAIDs such as diclofenac', 'Add to bleeding risk.'],
    ['Oral verapamil or amiodarone', 'Can increase dabigatran exposure. Australian Pradaxa Product Information contraindicates starting oral verapamil and dabigatran together, and starting oral verapamil after major orthopaedic surgery in someone already taking dabigatran.'],
  ],
  'Heparins': [
    ['NSAIDs, antiplatelets, thrombolytics or other anticoagulants', 'Add bleeding risk. Some combinations are deliberately used with close supervision.'],
    ['Neuraxial anaesthesia or spinal procedures', 'Anticoagulation increases the risk of spinal or epidural haematoma. The timing depends on the product and regimen.'],
    ['ACE inhibitors, ARBs or other potassium-raising agents', 'Heparin can suppress aldosterone and add to hyperkalaemia risk, especially with longer exposure or reduced renal function.'],
  ],
  'Class Ic antiarrhythmics': [
    ['Amiodarone or CYP2D6 inhibitors such as paroxetine or fluoxetine', 'Can increase flecainide exposure and the risk of conduction slowing or proarrhythmia.'],
    ['Other sodium-channel blockers or antiarrhythmics', 'Can compound conduction slowing or cause proarrhythmia.'],
    ['Beta blockers, verapamil or diltiazem', 'Can add to bradycardia and myocardial depression. An AV nodal blocker may also have an intentional role in preventing rapid atrial flutter conduction.'],
  ],
  'Class III antiarrhythmics': [
    ['Other QT-prolonging medicines (e.g. macrolides, some antipsychotics or other antiarrhythmics)', 'Can increase the risk of torsades de pointes. The risk is particularly important with sotalol.'],
    ['Loop or thiazide diuretics', 'Low potassium or magnesium makes drug-related ventricular arrhythmias more likely.'],
    ['Beta blockers, verapamil, diltiazem or digoxin', 'Add to bradycardia and conduction block.'],
  ],
  'Statins': [
    ['Gemfibrozil and, to a lesser degree, other fibrates', 'Increase the risk of myopathy or rhabdomyolysis. Restrictions depend on the statin.'],
    ['Systemic fusidic acid', 'Combining with a statin can cause severe muscle injury or rhabdomyolysis. This is distinct from topical fusidic acid.'],
  ],
  'Cholesterol absorption inhibitors': [
    ['Colestyramine or other bile acid binders', 'Bind ezetimibe and reduce its absorption. Product Information gives the separation interval.'],
    ['Ciclosporin', 'Can increase ezetimibe exposure. Ciclosporin levels may also change.'],
    ['Warfarin', 'INR may rise in some patients. Starting or stopping a drug in a stable warfarin regimen can require additional INR monitoring.'],
    ['Fibrates', 'Can alter biliary cholesterol and increase gallstone concern. Check the evidence and recommendations for the specific fibrate.'],
  ],
  'PCSK9 monoclonal antibodies': [
    ['Background statins and ezetimibe', 'These are common intended combinations. Conventional CYP-mediated interactions are unlikely for these antibodies, which are broken down as proteins.'],
  ],
  Fibrates: [
    ['Statins', 'Increase the risk of myopathy and rhabdomyolysis, particularly with gemfibrozil.'],
    ['Warfarin or other vitamin K antagonists', 'Can enhance anticoagulation and raise INR and bleeding risk.'],
  ],
  'Bile acid sequestrants': [
    ['Levothyroxine, warfarin, digoxin or other susceptible oral drugs', 'Colestyramine can bind them in the gut and lower absorption. Product-specific separation matters.'],
    ['Fat-soluble vitamins A, D, E and K', 'Long-term use can reduce absorption. Vitamin K depletion can affect bleeding risk and complicate interpretation of warfarin response.'],
  ],
  'Lipid-modifying omega-3 fatty acids': [
    ['Anticoagulants or antiplatelets', 'Concentrated omega-3 products may add to bleeding risk. Evidence and the size of the risk vary by formulation.'],
  ],
  'Nicotinic acid': [
    ['Statins', 'Lipid-modifying doses of niacin can add to muscle toxicity risk.'],
    ['Other blood pressure medicines or alcohol', 'Can aggravate vasodilatory symptoms such as dizziness or hypotension. Alcohol may also worsen flushing.'],
  ],
  NSAIDs: [
    ['ACE inhibitor or ARB plus a diuretic', 'Adding an NSAID can reduce glomerular filtration and precipitate acute kidney injury. This is the triple whammy.'],
    ['Anticoagulants, antiplatelets, SSRIs or corticosteroids', 'Add bleeding risk, particularly gastrointestinal bleeding. Diclofenac plus apixaban is a key example.'],
    ['Lithium or methotrexate', 'NSAIDs can reduce renal clearance, increasing toxicity. The magnitude depends on the drug, dose and renal function.'],
    ['Other NSAIDs (including some non-prescription pain medicines)', 'Combining similar products adds gastrointestinal, kidney and cardiovascular harm with little added benefit.'],
  ],
  'Phosphate binders': [
    ['Oral medicines that bind to the product', 'A binder can reduce absorption in the gut. The relevant examples and timing depend on whether the binder is calcium carbonate or sevelamer.'],
  ],
  'Vitamin B12 replacement': [
    ['Nitrous oxide', 'Inactivates vitamin B12 and can cause functional deficiency or neurological problems. This can occur even if a serum B12 result appears normal.'],
    ['Metformin or long-term acid suppression', 'Can contribute to B12 deficiency or reduce absorption from food. This is distinct from directly interacting with injected replacement.'],
  ],
  'Folate replacement': [
    ['Methotrexate and other antifolates', 'Folate can alter tolerability and treatment effects. In low-dose inflammatory indications it is often deliberately co-prescribed. Folinic acid has a distinct rescue role.'],
    ['Phenytoin', 'Replacing folate can lower phenytoin concentrations in some patients, potentially weakening seizure control. Long-term antiseizure therapy can also reduce folate status.'],
  ],
  'Erythropoiesis-stimulating agents': [
    ['Iron therapy and factors affecting iron availability', 'Iron can be an intended companion treatment. Deficiency limits response. These biologics do not have typical CYP-mediated interactions.'],
  ],
  'SV2A ligands': [
    ['Alcohol or other sedating substances', 'May add to sleepiness and impaired alertness.'],
    ['Enzyme-metabolised medicines', 'Levetiracetam has few clinically important CYP interactions. It differs from carbamazepine and phenytoin in this respect.'],
  ],
  'Levodopa with a decarboxylase inhibitor': [
    ['Non-selective MAO inhibitors', 'Can cause a severe hypertensive reaction. Selective MAO-B inhibitors are sometimes deliberately combined with levodopa.'],
    ['Dopamine blockers such as metoclopramide, prochlorperazine or many antipsychotics', 'Can oppose levodopa’s effects and worsen parkinsonism.'],
    ['Iron supplements and high-protein meals', 'Iron can bind levodopa and reduce absorption. Dietary amino acids can compete with levodopa for transport, affecting some patients’ response.'],
    ['Antihypertensives', 'Can add to postural hypotension.'],
  ],
  'Dopamine agonists': [
    ['Metoclopramide or dopamine-blocking antipsychotics', 'Can oppose dopamine agonists and reduce their benefit.'],
    ['Alcohol, opioids, sedatives or other CNS depressants', 'Can add to sleepiness and impair alertness.'],
    ['Levodopa', 'Often an intended combination, but it can increase dyskinesia, hallucinations or orthostatic symptoms.'],
  ],
  'MAO-B inhibitors': [
    ['Pethidine and selected other opioids', 'Can produce serious CNS or serotonergic toxicity. Which additional opioids are restricted varies by product.'],
    ['Other MAO inhibitors, including linezolid', 'Combined MAO inhibition can cause severe hypertension or other serious reactions.'],
    ['SSRIs, SNRIs and other serotonergic medicines', 'Can increase serotonin toxicity risk. Check restrictions and washout periods in the Australian Product Information for the exact combination.'],
    ['Dextromethorphan or sympathomimetic decongestants', 'Can cause serious CNS reactions or excessive blood pressure effects. Check product-specific restrictions.'],
    ['Levodopa', 'May be an intended combination, but can intensify dyskinesia, hallucinations or hypotension.'],
  ],
  'COMT inhibitors': [
    ['Levodopa', 'Entacapone increases levodopa exposure. This intended interaction can also increase dyskinesia, nausea or postural hypotension.'],
    ['Catecholamines such as adrenaline or dobutamine', 'COMT inhibition can amplify cardiovascular effects and raise the risk of arrhythmias or blood pressure changes.'],
    ['Non-selective MAO inhibitors', 'Inhibition of complementary catecholamine breakdown pathways can cause serious reactions. Check product-specific restrictions.'],
    ['Warfarin', 'Entacapone can increase exposure to R-warfarin and modestly increase INR. Check INR when therapy changes as indicated.'],
  ],
  'Cholinesterase inhibitors': [
    ['Beta blockers, digoxin or non-dihydropyridine calcium channel blockers', 'Add to the risk of bradycardia, fainting or heart block.'],
    ['Anticholinergics such as oxybutynin', 'Can oppose cholinesterase inhibition and worsen cognitive or anticholinergic effects.'],
    ['Succinylcholine and related anaesthesia medicines', 'Cholinesterase inhibition can prolong some types of neuromuscular blockade.'],
  ],
  'NMDA receptor antagonists': [
    ['Other NMDA antagonists such as amantadine, ketamine or dextromethorphan', 'Can increase CNS adverse effects such as confusion or hallucinations.'],
    ['Sodium bicarbonate and other causes of alkaline urine', 'Can slow memantine elimination and increase exposure.'],
  ],
  'Nicotine replacement therapy': [
    ['A change in smoking while using medicines such as clozapine, olanzapine or theophylline', 'Stopping smoke exposure reduces CYP1A2 induction, which can raise these medicine levels. Nicotine replacement itself does not maintain that induction.'],
    ['Other nicotine products', 'A patch plus a short-acting product is sometimes intentional. Unintended duplicate or excessive exposure can cause nausea, dizziness or palpitations.'],
  ],
  'Nicotinic receptor partial agonists': [
    ['A change in smoking while using clozapine, olanzapine or theophylline', 'Stopping exposure to tobacco smoke can raise levels through reduced CYP1A2 induction. This is independent of varenicline.'],
    ['Alcohol or nicotine replacement', 'Altered alcohol tolerance or behaviour has been reported. Combined nicotine replacement can add adverse effects. Varenicline has few direct CYP interactions.'],
  ],
  'Other smoking cessation medicines': [
    ['MAO inhibitors or another bupropion-containing product', 'These combinations are contraindicated. MAO inhibition increases toxicity risk, and duplicate bupropion raises seizure risk.'],
    ['Medicines that lower the seizure threshold such as tramadol or some antipsychotics', 'Can increase seizure risk. Abrupt alcohol or sedative withdrawal also raises this risk.'],
    ['CYP2D6 substrates such as metoprolol, flecainide or some antidepressants', 'Bupropion inhibits CYP2D6 and can raise their levels. It can also reduce activation of some prodrugs, such as tamoxifen.'],
    ['Clozapine, olanzapine or theophylline when smoking changes', 'Stopping smoke exposure can raise their levels independently of bupropion’s own effects.'],
  ],
  'GLP-1 receptor agonists': [
    ['Insulin or sulfonylureas', 'Can increase the chance of hypoglycaemia when used together.'],
    ['Oral medicines that depend on timely absorption', 'Slower gastric emptying can affect absorption for some medicines. Check the exact GLP-1 formulation and the other medicine’s requirements.'],
    ['General anaesthesia or deep sedation', 'Delayed gastric emptying can leave stomach contents despite routine fasting, increasing aspiration risk. The anaesthesia team needs to know about use.'],
  ],
  'Opioid antagonist and NDRI combinations': [
    ['Opioids such as codeine, morphine, methadone or buprenorphine', 'Naltrexone blocks opioid effects and can precipitate withdrawal in someone who is opioid-dependent.'],
    ['MAO inhibitors or other medicines containing bupropion', 'These combinations are contraindicated. Duplicate bupropion also increases seizure risk.'],
    ['Medicines that lower seizure threshold, such as tramadol or some antipsychotics', 'Add to seizure risk.'],
    ['CYP2D6 substrates such as metoprolol, flecainide or some antidepressants', 'Bupropion can raise their levels. It can reduce activation of some CYP2D6-dependent prodrugs, such as tamoxifen.'],
  ],
  'Gastrointestinal lipase inhibitors': [
    ['Ciclosporin', 'Orlistat can reduce its absorption and reduce immunosuppression.'],
    ['Levothyroxine', 'Thyroid control can deteriorate. Product-specific separation and thyroid monitoring matter.'],
    ['Warfarin and fat-soluble vitamins', 'Less vitamin K absorption may increase INR and bleeding risk. Absorption of vitamins A, D and E may also fall.'],
    ['Antiseizure medicines such as valproate or lamotrigine', 'Reduced seizure control has been reported. Reduced absorption is a concern.'],
  ],
  'Sympathomimetic appetite suppressants': [
    ['MAO inhibitors', 'Using phentermine during or shortly after an MAO inhibitor can cause severe hypertension. This is contraindicated.'],
    ['Other stimulants or sympathomimetics such as pseudoephedrine', 'Can add to increases in blood pressure or heart rate.'],
    ['Other weight-management drugs or serotonergic antidepressants', 'Check product-specific restrictions. Combination safety is often unestablished, and some combinations increase adverse effects.'],
  ],
  Emollients: [
    ['Other topical medicines', 'Applying or mixing them together can spread the active medicine beyond its intended area or alter how it is absorbed. Check the product instructions.'],
  ],
  'Topical corticosteroids': [
    ['Occlusive dressings, emollient layering or other topical steroids', 'Occlusion, use over a large area or overlapping products can increase local effects and sometimes systemic absorption. Check directions for the formulation.'],
  ],
};

const medicineInteractions = {
  Eltrombopag: { priority: [
    ['Iron, calcium, magnesium, aluminium and other polyvalent cations', 'Chelation reduces eltrombopag absorption. The interaction applies to some antacids, supplements and calcium-rich food. Follow product-specific administration advice.'],
    ['Transporter substrates such as rosuvastatin', 'Eltrombopag can inhibit transporters and increase exposure. Review the exact medicine and toxicity risk.'],
  ], replace: true },
  Romiplostim: { priority: [
    ['Other medicines used to raise platelets', 'If continued together during a treatment change, monitor platelet counts to detect excessive rises.'],
  ], replace: true },
  Captopril: {
    more: [['Food', 'Food can reduce captopril absorption. Check formulation instructions.']],
  },
  Losartan: {
    more: [['Rifampicin or fluconazole', 'Can reduce exposure to losartan’s active metabolite through different mechanisms.']],
  },
  Telmisartan: {
    more: [['Digoxin', 'Telmisartan can raise digoxin levels. Consider the effect of starting or stopping telmisartan when interpreting a digoxin level.']],
  },
  Carvedilol: {
    priority: [['Digoxin', 'Carvedilol can also increase digoxin exposure. This adds to their shared heart rate–slowing effect.']],
  },
  Metoprolol: {
    priority: [['Strong CYP2D6 inhibitors such as paroxetine, fluoxetine or bupropion', 'Can raise metoprolol exposure and increase bradycardia or hypotension.']],
  },
  Propranolol: {
    priority: [['Salbutamol or similar beta₂ agonists', 'Non-selective beta blockade can blunt bronchodilation and aggravate bronchospasm.']],
    more: [['Rizatriptan', 'Propranolol increases rizatriptan exposure. Check product-specific directions.']],
  },
  Nebivolol: {
    priority: [['CYP2D6 inhibitors such as paroxetine and fluoxetine', 'Can increase nebivolol exposure and bradycardia risk.']],
  },
  Amlodipine: {
    priority: [['Simvastatin', 'Amlodipine can raise simvastatin exposure and muscle toxicity risk. Australian Product Information specifies a simvastatin dose limit for the combination.']],
  },
  Nifedipine: {
    priority: [['Grapefruit or grapefruit juice', 'Can raise nifedipine exposure and increase vasodilatory effects such as hypotension.']],
  },
  Felodipine: {
    priority: [['Grapefruit or grapefruit juice', 'Can substantially increase felodipine exposure and hypotension risk.']],
  },
  Verapamil: {
    priority: [['Digoxin or dabigatran', 'P-glycoprotein inhibition can increase their exposure. For digoxin this adds to bradycardia and toxicity risk. For dabigatran it adds to bleeding risk and is contraindicated in some situations.']],
  },
  Diltiazem: {
    more: [['Ciclosporin or tacrolimus', 'Can raise exposure to these immunosuppressants. Drug concentrations may need monitoring when diltiazem is changed.']],
  },
  Hydrochlorothiazide: {
    priority: [['Topiramate', 'Can raise topiramate exposure and increase potassium loss when used together.']],
  },
  Indapamide: {
    more: [['Stimulant laxatives or systemic corticosteroids', 'Can add to potassium loss, compounding arrhythmia risk.']],
  },
  Furosemide: {
    more: [['Cisplatin', 'Joint use can increase ototoxicity and kidney injury risk.']],
  },
  Eplerenone: {
    priority: [['Strong CYP3A4 inhibitors such as clarithromycin, itraconazole or ritonavir', 'Can substantially increase exposure and hyperkalaemia risk. Strong inhibitor combinations are contraindicated.']],
  },
  Spironolactone: {
    more: [['Digoxin', 'Can alter digoxin exposure or interfere with certain digoxin assays. Check the assay when interpreting an unexpected result.']],
  },
  'Sacubitril/valsartan': {
    more: [['Atorvastatin and some other statins', 'Sacubitril inhibits uptake transporters, which can raise statin exposure. The evidence and significance vary by statin.']],
  },
  Ivabradine: {
    more: [
      ['Grapefruit juice', 'Can increase ivabradine exposure through intestinal CYP3A4 inhibition.'],
      ['Rifampicin, phenytoin or St John’s wort', 'Enzyme induction can reduce exposure and effectiveness.'],
    ],
  },
  Clopidogrel: {
    priority: [
      ['Omeprazole or esomeprazole', 'CYP2C19 inhibition reduces activation of clopidogrel and can weaken its antiplatelet effect. The effect differs across proton-pump inhibitors.'],
      ['Repaglinide', 'Clopidogrel’s metabolite inhibits CYP2C8 and can raise repaglinide substantially, causing hypoglycaemia.'],
    ],
    more: [
      ['Strong CYP2C19 inducers such as rifampicin', 'Can enhance clopidogrel activation and increase bleeding.'],
    ],
  },
  Ticagrelor: {
    priority: [
      ['Strong CYP3A inhibitors such as clarithromycin, systemic ketoconazole or ritonavir', 'Increase ticagrelor exposure and bleeding risk. The Australian Product Information contraindicates strong inhibitors.'],
      ['Strong CYP3A inducers such as rifampicin, carbamazepine or phenytoin', 'Can reduce ticagrelor exposure and antiplatelet effect.'],
    ],
    more: [
      ['Simvastatin, lovastatin or rosuvastatin', 'Can raise statin exposure and muscle toxicity. The interaction mechanism and restriction vary by statin.'],
      ['Digoxin or opioid agonists', 'Ticagrelor can raise digoxin exposure. Opioids can delay absorption and onset of oral antiplatelet action.'],
    ],
  },
  Prasugrel: {
    more: [['Opioid agonists such as morphine', 'Can delay absorption and onset of action of oral P2Y12 inhibitors.']],
  },
  'Aspirin/dipyridamole': {
    priority: [['Ibuprofen', 'Can interfere with low-dose aspirin’s platelet effect depending on timing and adds gastrointestinal bleeding risk.']],
  },
  Warfarin: {
    more: [
      ['Repeated use of paracetamol', 'Regular use over several days can increase INR in some patients. Effect depends on dose, duration and other factors.'],
      ['Starting or stopping an interacting medicine', 'The same medicine can alter INR in opposite directions when added and withdrawn. Bleeding risk also depends on platelet effects and underlying illness.'],
    ],
  },
  Apixaban: {
    more: [['How Australian labelling handles strong dual inducers', 'Co-use is not recommended during DVT or PE treatment. Other indications have different precautions.']],
  },
  Rivaroxaban: {
    more: [['Renal impairment plus moderate inhibition', 'With reduced renal function, some CYP3A4 or P-glycoprotein inhibitors can further raise rivaroxaban exposure. Product-specific restrictions apply.']],
  },
  Amiodarone: {
    priority: [
      ['Warfarin or digoxin', 'Can raise INR and bleeding risk with warfarin, and raise digoxin exposure and toxicity risk. Amiodarone’s long half-life can prolong interactions after stopping.'],
      ['Sofosbuvir-containing hepatitis C regimens', 'Combining with amiodarone has been associated with severe symptomatic bradycardia or heart block.'],
    ],
    more: [['Simvastatin or selected other statins', 'Can raise statin exposure and myopathy risk. Restrictions vary by the statin.']],
  },
  Sotalol: {
    more: [['Aluminium- or magnesium-containing antacids', 'Can reduce sotalol absorption if taken together. Check the product instructions for timing.']],
  },
  Atorvastatin: {
    priority: [['Clarithromycin, systemic azole antifungals, selected antivirals or ciclosporin', 'Can raise atorvastatin exposure and myopathy risk through CYP3A4 or transporter effects. Restrictions vary by product.']],
    more: [['Grapefruit in large amounts', 'Can increase atorvastatin exposure. The interaction is more prominent with some other statins, including simvastatin.']],
  },
  Pravastatin: {
    priority: [['Ciclosporin', 'Can raise pravastatin exposure despite little CYP3A4 metabolism. Transporter effects increase the risk of muscle injury.']],
  },
  Rosuvastatin: {
    priority: [['Ciclosporin, selected antivirals or ticagrelor', 'Transporter inhibition can raise exposure and increase myopathy risk. Restrictions vary by the interacting medicine.']],
    more: [['Aluminium- or magnesium-containing antacids', 'Can reduce rosuvastatin exposure if taken together.']],
  },
  Simvastatin: {
    priority: [
      ['Strong CYP3A4 inhibitors such as clarithromycin, itraconazole or ritonavir', 'Can greatly raise exposure and cause severe myopathy or rhabdomyolysis. These combinations are contraindicated.'],
      ['Ciclosporin, verapamil, diltiazem, amiodarone or amlodipine', 'Increase muscle toxicity risk. Some combinations are contraindicated and others have a simvastatin dose limit.'],
      ['Grapefruit juice', 'Can increase simvastatin concentrations by inhibiting intestinal CYP3A4. The Australian Product Information advises avoiding it.'],
    ],
  },
  Gemfibrozil: {
    priority: [['Repaglinide', 'Gemfibrozil can greatly increase repaglinide exposure, risking prolonged hypoglycaemia. This combination is contraindicated.']],
  },
  'Calcium carbonate': {
    replace: true,
    priority: [
      ['Levothyroxine, tetracyclines, fluoroquinolones or oral bisphosphonates', 'Calcium can reduce oral absorption and effectiveness. Timing depends on the interacting product.'],
      ['Vitamin D, other calcium products or thiazide diuretics', 'Can increase hypercalcaemia risk, especially with kidney disease or high calcium exposure.'],
    ],
  },
  Sevelamer: {
    replace: true,
    priority: [
      ['Ciprofloxacin or levothyroxine', 'Sevelamer can reduce absorption. Treatment response and product-specific separation matter.'],
      ['Ciclosporin, tacrolimus or mycophenolate', 'Exposure can fall. Drug-level or clinical monitoring can be relevant when starting or stopping sevelamer.'],
    ],
  },
  'Ferrous sulfate': {
    priority: [
      ['Tetracyclines, fluoroquinolones, levothyroxine or levodopa', 'Oral iron can bind these medicines and reduce absorption. The separation interval depends on both products.'],
      ['Calcium, antacids or acid-suppressing medicines', 'Can reduce iron absorption. Formulation, timing and gastric acidity can affect response.'],
    ],
  },
  'Ferric carboxymaltose': {
    priority: [['Oral iron', 'Concurrent use can reduce oral iron absorption. The Ferinject Product Information specifies a delay before starting oral iron after intravenous treatment. Oral iron chelation interactions do not apply directly to intravenous ferric carboxymaltose.']],
  },
  Carbamazepine: {
    priority: [
      ['Clarithromycin, erythromycin, some systemic azoles or grapefruit', 'Inhibition of metabolism can raise carbamazepine exposure and cause toxicity, including dizziness, double vision or ataxia.'],
      ['Hormonal contraceptives, apixaban or rivaroxaban, and other susceptible drugs', 'Enzyme and transporter induction can lower exposure and lead to contraceptive failure or loss of anticoagulant protection. Warfarin may also lose effect.'],
      ['MAO inhibitors', 'Combining can cause serious toxicity. The Product Information specifies a washout after an MAO inhibitor.'],
    ],
    more: [
      ['Valproate', 'Can raise exposure to the active carbamazepine epoxide metabolite even when the parent drug concentration is unchanged.'],
      ['Rifampicin or phenytoin', 'Can lower carbamazepine levels. Starting, stopping or switching enzyme modifiers may change seizure or toxicity risk.'],
    ],
  },
  Lamotrigine: {
    priority: [
      ['Valproate', 'Slows lamotrigine clearance, raising exposure and the risk of serious rash.'],
      ['Oestrogen-containing contraceptives', 'Can lower lamotrigine levels during active treatment. Levels can rise during a hormone-free interval or after stopping.'],
      ['Carbamazepine, phenytoin, phenobarbital or rifampicin', 'Can accelerate clearance, lowering lamotrigine exposure and potentially weakening seizure control.'],
    ],
  },
  Phenytoin: {
    priority: [
      ['Fluconazole or other inhibitors of phenytoin metabolism', 'Can raise phenytoin concentrations and cause ataxia, nystagmus or confusion.'],
      ['Hormonal contraceptives, some direct oral anticoagulants or other enzyme substrates', 'Phenytoin’s enzyme induction can lower concentrations and lead to treatment failure. The warfarin interaction can vary over time.'],
      ['Enteral feeds or some antacids', 'Can reduce absorption and contribute to poor seizure control.'],
      ['Valproate', 'Can alter protein binding and metabolism. The free phenytoin concentration can rise even if total phenytoin does not.'],
    ],
  },
  'Sodium valproate': {
    priority: [
      ['Carbapenem antibiotics such as meropenem', 'Can sharply lower valproate exposure and lead to loss of seizure control.'],
      ['Lamotrigine', 'Valproate slows its clearance, raising exposure and the risk of serious skin reactions.'],
      ['Topiramate', 'Combination can cause hyperammonaemia or encephalopathy, sometimes without liver failure.'],
    ],
    more: [['Phenytoin, carbamazepine or aspirin', 'Can change free drug or active metabolite concentrations. Interpretation depends on the combination and protein binding.']],
  },
  Topiramate: {
    priority: [
      ['Valproate', 'Can increase the risk of hyperammonaemia, encephalopathy or hypothermia.'],
      ['Systemic hormonal contraceptives', 'May reduce contraceptive effectiveness. Check the formulation and Australian Product Information. This matters because topiramate can harm a fetus.'],
      ['Hydrochlorothiazide', 'Can raise topiramate levels and further lower potassium.'],
      ['Acetazolamide or other carbonic anhydrase inhibitors', 'Can add to metabolic acidosis or kidney stone risk.'],
      ['Carbamazepine or phenytoin', 'Can lower topiramate levels and reduce seizure control. Topiramate can also raise phenytoin levels in some patients.'],
    ],
  },
  Pramipexole: {
    more: [['Cimetidine', 'Can reduce pramipexole renal clearance and increase exposure.']],
  },
  Rasagiline: {
    priority: [['Ciprofloxacin or another strong CYP1A2 inhibitor', 'Can raise rasagiline exposure. Check the specific Australian Product Information for limits.']],
  },
  Selegiline: {
    more: [['Tyramine', 'MAO-B selectivity depends on formulation and exposure. The risk of a hypertensive response rises when selectivity is lost.']],
  },
  Donepezil: {
    priority: [['QT-prolonging medicines such as amiodarone or citalopram', 'Can compound QT prolongation and risk of torsades de pointes. Bradycardia adds to this risk.']],
    more: [['CYP3A4 or CYP2D6 inhibitors', 'Some can raise donepezil exposure. Strong enzyme inducers can have the opposite effect.']],
  },
  Galantamine: {
    more: [['Strong CYP3A4 or CYP2D6 inhibitors such as ketoconazole or paroxetine', 'Can increase galantamine exposure and cholinergic adverse effects.']],
  },
  'Nicotine gum': {
    more: [['Acidic drinks such as coffee, juice or soft drink', 'Can reduce absorption through the mouth around use. This is distinct from smoke-related CYP1A2 effects.']],
  },
  'Nicotine lozenge': {
    more: [['Acidic drinks such as coffee, juice or soft drink', 'Can reduce absorption through the mouth around use. This is distinct from smoke-related CYP1A2 effects.']],
  },
  Semaglutide: {
    more: [['Levothyroxine and oral semaglutide', 'Oral semaglutide can increase thyroxine exposure. The studied interaction relates to the oral formulation and does not establish the same effect for injections.']],
  },
  Clotrimazole: {
    priority: [['For topical use on skin', 'Major systemic drug interactions are uncommon with ordinary use on intact skin. Mouth and vaginal formulations have different precautions.']],
  },
  Terbinafine: {
    priority: [['For topical use on skin', 'Major systemic interactions are uncommon because little terbinafine is absorbed. The CYP2D6 inhibition seen with oral terbinafine is a different situation.']],
  },
  'Benzoyl peroxide': {
    priority: [
      ['Other irritating topicals, including many retinoids or exfoliants', 'Can add redness, dryness and peeling. Some combinations, such as formulated adapalene/benzoyl peroxide, are intentionally used.'],
      ['Some topical tretinoin formulations', 'Benzoyl peroxide can oxidise tretinoin and reduce its effectiveness. Compatibility depends on the formulation.'],
    ],
  },
  Adapalene: {
    priority: [
      ['Other irritating topicals, including exfoliants or additional retinoids', 'Can add dryness, redness or peeling. Formulated adapalene/benzoyl peroxide products are an intentional combination.'],
    ],
  },
};

const australianProductPages = {
  Perindopril: 'coversyl',
  Irbesartan: 'avapro-tablets',
  Diltiazem: 'cardizem',
  'Sacubitril/valsartan': 'entresto',
  Empagliflozin: 'jardiance',
  Dapagliflozin: 'forxiga',
  Digoxin: 'sigmaxin-tablets',
  Ivabradine: 'coralan',
  Clopidogrel: 'plavix',
  Ticagrelor: 'bricalor',
  Warfarin: 'marevan',
  Apixaban: 'eliquis',
  Rivaroxaban: 'xarelto',
  Dabigatran: 'pradaxa',
  Amiodarone: 'amiodarone-sandoz',
  Atorvastatin: 'lipitor-tablets',
  Rosuvastatin: 'crestor',
  Simvastatin: 'zocor',
  'Ferric carboxymaltose': 'ferinject',
  Carbamazepine: 'tegretol',
  Lamotrigine: 'lamictal',
  Phenytoin: 'dilantin',
  'Sodium valproate': 'epilim',
  Topiramate: 'apo-topiramate',
  'Levodopa/carbidopa': 'sinemet-cr-20050',
  'Levodopa/benserazide': 'madopar',
  Rotigotine: 'neupro',
  Rasagiline: 'alziras',
  Donepezil: 'apo-donepezil',
  Varenicline: 'pharmacor-varenicline',
  Bupropion: 'zyban-sr-tablets',
  Semaglutide: 'wegovy-tablet',
  'Naltrexone/bupropion': 'contrave',
  Orlistat: 'xenical',
  Phentermine: 'phentodur',
};
