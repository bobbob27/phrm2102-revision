// Category 4 is adverse effects. Category 5 is contraindications and precautions.
// Priority rows are visible on opening the answer and optional rows provide context.
const structuredSafety = {
  classes: {
    'Systemic glucocorticoids': {
      4: { priority: [['Glucose, sleep and mood', 'Hyperglycaemia, insomnia and mood changes can occur during treatment.'], ['Infection and cumulative effects', 'Systemic exposure can increase infection risk. Repeated or prolonged courses add bone and adrenal risks.']] },
      5: { priority: [['Clinical history and medicines', 'Review infection, diabetes, psychiatric history and other immunosuppressants.'], ['Course length and recent steroid exposure', 'Tapering and adrenal precautions depend on cumulative exposure and the specialist plan.']] },
    },
    'Anti-CD20 monoclonal antibodies': {
      4: { priority: [['Infusion reactions and serious infections', 'Rituximab can cause acute infusion reactions and can reactivate hepatitis B.'], ['Neurological symptoms', 'Progressive multifocal leukoencephalopathy is rare and serious. New neurological symptoms require prompt assessment.']] },
      5: { priority: [['Infection, HBV and vaccination review', 'Check significant active infection, screen for hepatitis B and review vaccine timing before IV treatment.']] },
    },
    'Intravenous immunoglobulins': {
      4: { priority: [['Infusion symptoms', 'Headache, fever and reactions during infusion can occur. Serious hypersensitivity is uncommon.'], ['Thrombosis, haemolysis and renal injury', 'Review patient and product factors that raise these risks. Aseptic meningitis is uncommon.']] },
      5: { priority: [['Previous reactions and underlying risks', 'Review serious immunoglobulin reactions, relevant IgA-related hypersensitivity, kidney function and thrombosis risk.']] },
    },
    'Thrombopoietin receptor agonists': {
      4: { priority: [['Thrombosis and platelet changes', 'Counts can rise too far during treatment or fall again after withdrawal.'], ['Product-specific effects', 'Eltrombopag can affect liver tests. Romiplostim can increase bone marrow reticulin.']] },
      5: { priority: [['Confirm indication and follow counts', 'Review the cause of thrombocytopenia and the patient’s underlying thrombotic and product-specific risks.']] },
    },
    Heparinoids: {
      4: { priority: [['Bleeding', 'Anticoagulant effects can persist with impaired kidney function.'], ['Hypersensitivity and antibody cross-reactivity', 'Rare cross-reactivity with HIT antibodies can occur and needs specialist assessment.']] },
    },
    'Parenteral direct thrombin inhibitors': {
      4: { priority: [['Bleeding', 'Check for access-site and internal bleeding, especially with concurrent antithrombotics.'], ['Acute stent thrombosis', 'A recognised concern after PCI in some settings.']] },
    },
    'Fibrinolytics (thrombolytics)': {
      4: { priority: [
        ['Major bleeding', 'Intracranial haemorrhage is the most serious concern. Internal bleeding and bleeding at puncture sites can also occur.'],
        ['Angioedema and hypersensitivity', 'Swelling of the tongue or airway requires immediate attention. The risk of angioedema is higher with ACE inhibitor use.'],
      ], more: [
        ['Reperfusion arrhythmias', 'Restoring coronary blood flow during treatment of myocardial infarction can be accompanied by arrhythmias.'],
      ] },
      5: { priority: [
        ['Bleeding or intracranial haemorrhage', 'Major active bleeding and known intracranial haemorrhage are key exclusions. Stroke thrombolysis requires brain imaging to exclude bleeding.'],
        ['High-risk history or current medicines', 'Recent major surgery or trauma, severe uncontrolled hypertension and anticoagulant exposure require indication-specific eligibility checks.'],
      ] },
    },
    'ACE inhibitors': {
      4: { priority: [
        ['Dry cough and dizziness', 'Reduced bradykinin breakdown contributes to cough. Blood pressure lowering can cause light-headedness.'],
        ['Hyperkalaemia and creatinine rise', 'Lower aldosterone raises potassium. Reduced pressure in the kidney’s filtering capillaries can raise creatinine or precipitate acute kidney injury in susceptible patients.'],
        ['Serious angioedema', 'Rare swelling of the tongue, lips or throat can threaten the airway. It can develop even after long-term use.'],
      ] },
      5: { priority: [
        ['Pregnancy and angioedema history', 'Avoid in pregnancy. Prior ACE inhibitor–associated angioedema or hereditary or idiopathic angioedema are contraindications in representative Australian Product Information.'],
        ['Overlap with sacubitril/valsartan', 'Contraindicated because of angioedema risk. Check the required separation in Drug interactions.'],
        ['Renal artery stenosis, low volume or high potassium', 'Bilateral stenosis or stenosis to a single functioning kidney raises acute kidney injury risk. Volume depletion increases hypotension risk. Check renal function and potassium.'],
      ] },
    },
    'Angiotensin receptor blockers': {
      4: { priority: [
        ['Dizziness and hypotension', 'The drop in blood pressure can be more pronounced with volume depletion.'],
        ['Hyperkalaemia and creatinine rise', 'Reduced aldosterone and changes in renal haemodynamics raise these risks, especially in people with kidney disease or other potassium-raising medicines.'],
        ['Uncommon angioedema', 'Facial or tongue swelling can occur. A dry cough is generally less frequent than with ACE inhibitors.'],
      ] },
      5: { priority: [
        ['Pregnancy', 'Avoid because renin–angiotensin system blockade can harm the fetus.'],
        ['Renal artery stenosis, high potassium or volume depletion', 'These situations increase the risk of kidney injury, hyperkalaemia or symptomatic hypotension. Check product-specific renal precautions.'],
      ] },
    },
    'Beta blockers': {
      4: { priority: [
        ['Fatigue, dizziness and slow pulse', 'Reduced sympathetic drive can produce bradycardia and hypotension. Also consider cool extremities and reduced exercise tolerance.'],
        ['Bronchospasm and hypoglycaemia awareness', 'Beta₂ blockade can worsen bronchospasm, especially with non-selective agents. Beta blockade can mask warning signs such as a fast pulse during hypoglycaemia.'],
        ['Serious conduction slowing', 'Marked bradycardia or AV block is more likely with underlying conduction disease or other rate-slowing medicines.'],
      ] },
      5: { priority: [
        ['Marked bradycardia, significant AV block or cardiogenic shock', 'These are typical exclusions. Australian Product Information specifies when a functioning pacemaker changes a conduction-related exclusion.'],
        ['Acute decompensated heart failure', 'Starting a beta blocker during acute instability can worsen low cardiac output. Distinguish this from evidence-based beta blockade for stable HFrEF.'],
        ['Asthma and hypoglycaemia risk', 'Airway restrictions depend on the medicine and severity. Non-selective agents pose greater bronchospasm risk. Diabetes medicines that can cause hypoglycaemia warrant extra caution.'],
      ] },
    },
    'Dihydropyridine calcium channel blockers': {
      4: { priority: [
        ['Ankle oedema', 'Precapillary arterial dilation increases hydrostatic pressure. This differs from oedema caused by overall fluid retention.'],
        ['Flushing, headache, dizziness and palpitations', 'Vasodilation lowers blood pressure and can trigger reflex tachycardia, especially with more rapid onset.'],
      ] },
      5: { priority: [
        ['Severe hypotension or haemodynamic instability', 'Further vasodilation can compromise perfusion. Check the medicine- and formulation-specific exclusions.'],
        ['Outflow obstruction and hepatic impairment', 'Significant aortic stenosis can make a sudden drop in blood pressure hazardous. Some products require extra care in hepatic impairment.'],
      ] },
    },
    'Non-dihydropyridine calcium channel blockers': {
      4: { priority: [
        ['Bradycardia and AV block', 'Cardiac calcium-channel blockade slows conduction. Other rate-slowing medicines increase the effect.'],
        ['Hypotension, oedema and dizziness', 'Negatively inotropic and vasodilating effects can contribute. Constipation is especially characteristic of verapamil.'],
        ['Worsening heart failure', 'Reduced myocardial contractility can worsen systolic heart failure.'],
      ] },
      5: { priority: [
        ['Significant conduction disease or severe hypotension', 'High-grade AV block or sick sinus syndrome without a functioning pacemaker are typical exclusions. Check the exact Product Information.'],
        ['Heart failure with reduced ejection fraction', 'Negative inotropic effects can worsen HFrEF. Also consider additive effects with beta blockers and other rate-slowing medicines.'],
      ] },
    },
    'Thiazide and thiazide-like diuretics': {
      4: { priority: [
        ['Low sodium, potassium or magnesium', 'Urinary electrolyte loss can contribute to confusion, weakness or arrhythmia.'],
        ['Volume depletion and postural dizziness', 'Natriuresis can cause dehydration or symptomatic hypotension.'],
        ['Raised urate and possible glucose effects', 'Hyperuricaemia can precipitate gout. Glucose may rise in susceptible people.'],
      ] },
      5: { priority: [
        ['Severe electrolyte disturbance or severe renal impairment', 'Check the agent-specific contraindications. Baseline sodium, potassium and renal function help assess suitability.'],
        ['Gout, diabetes and reduced fluid intake', 'These factors increase the chance of clinically important urate, glucose or volume effects.'],
      ] },
    },
    'Loop diuretics': {
      4: { priority: [
        ['Volume depletion and low blood pressure', 'Strong diuresis can cause dizziness, acute kidney injury or dehydration if fluid loss exceeds the intended effect.'],
        ['Low potassium, magnesium or sodium', 'Electrolyte loss can cause weakness and increase arrhythmia risk, especially with digoxin or QT-prolonging medicines.'],
        ['Hearing or balance effects', 'Ototoxicity risk is greater with high exposures, some intravenous administration circumstances and other ototoxic medicines.'],
      ] },
      5: { priority: [
        ['Severe dehydration or major electrolyte depletion', 'Correct major volume or electrolyte disturbances and check the product’s exclusions before use.'],
        ['Little or no urine output, renal impairment or low blood pressure', 'Clarify the cause and follow product-specific precautions. These problems alter the balance between relieving congestion and causing harm.'],
      ] },
    },
    'Mineralocorticoid receptor antagonists': {
      4: { priority: [
        ['Hyperkalaemia', 'Blocking aldosterone reduces potassium excretion. Severe cases can cause dangerous arrhythmias.'],
        ['Creatinine rise, hypotension or dizziness', 'Renal impairment and the combined effect of other heart failure medicines can increase the risk.'],
      ] },
      5: { priority: [
        ['High potassium and severe renal impairment', 'These can rule out treatment. Check Product Information criteria using the baseline potassium and renal function.'],
        ['Other potassium-raising medicines and supplements', 'Combination risks depend on the exact medicines. Some heart failure combinations require close monitoring, while some combinations are excluded.'],
      ] },
    },
    'Other potassium-sparing diuretics': {
      4: { priority: [
        ['Hyperkalaemia', 'Blocking epithelial sodium channels reduces potassium loss. Severe hyperkalaemia can cause weakness or arrhythmias.'],
        ['Nausea and dizziness', 'Gastrointestinal upset and blood pressure effects can occur.'],
      ] },
      5: { priority: [
        ['High potassium or significantly impaired renal potassium excretion', 'Hyperkalaemia can worsen substantially. Check product-specific renal and potassium exclusions.'],
        ['Other potassium-sparing drugs or potassium products', 'These raise the risk further. Potassium salt substitutes count as an added potassium source.'],
      ] },
    },
    'Angiotensin receptor–neprilysin inhibitors': {
      4: { priority: [
        ['Low blood pressure and dizziness', 'The vasodilating effects can produce symptomatic hypotension.'],
        ['Hyperkalaemia or renal impairment', 'The valsartan component alters potassium excretion and renal haemodynamics.'],
        ['Serious angioedema', 'Lip, tongue or throat swelling can threaten the airway. Risk rises if the medicine overlaps with an ACE inhibitor.'],
      ] },
      5: { priority: [
        ['ACE inhibitor overlap and relevant angioedema history', 'Concurrent ACE inhibition and a history of angioedema related to an ACE inhibitor or ARB are contraindications in the Australian Entresto Product Information.'],
        ['Pregnancy', 'Avoid because of fetal risk from renin–angiotensin system blockade.'],
        ['Low blood pressure, high potassium or renal impairment', 'Review baseline clinical status and laboratory values. For aliskiren and duplicate ARB restrictions, see Drug interactions.'],
      ] },
    },
    'SGLT2 inhibitors': {
      4: { priority: [
        ['Genital fungal infection', 'Urinary glucose promotes genital yeast infections. Increased urination and volume loss can also occur.'],
        ['Serious ketoacidosis', 'Can occur with near-normal glucose. Abdominal pain, vomiting or rapid breathing are important clues.'],
        ['Rare serious perineal infection', 'Pain, swelling or redness around the genital or perineal area with fever can signal Fournier gangrene.'],
      ] },
      5: { priority: [
        ['Acute illness, fasting, surgery or dehydration', 'These circumstances raise ketoacidosis risk. Check the clinical sick-day and perioperative plan.'],
        ['Type 1 diabetes or limited renal function', 'These drugs have no Australian indication for type 1 diabetes. Kidney function eligibility varies by drug and indication.'],
      ] },
    },
    'Cardiac glycosides': {
      4: { priority: [
        ['Early toxicity clues', 'Nausea, poor appetite, visual disturbance and confusion can indicate digoxin accumulation or increased sensitivity.'],
        ['Serious arrhythmias', 'Excess digoxin can produce bradycardia, AV block or ventricular arrhythmias.'],
      ] },
      5: { priority: [
        ['Ventricular fibrillation or atrial fibrillation with an accessory pathway', 'Digoxin can be hazardous in these settings. Significant AV block also needs review.'],
        ['Renal impairment or low potassium or magnesium', 'Impaired clearance or heightened myocardial sensitivity increases toxicity. The therapeutic range is narrow.'],
      ] },
    },
    'Funny current inhibitors': {
      4: { priority: [
        ['Slow pulse and dizziness', 'Slowing the sinus node can cause symptomatic bradycardia.'],
        ['Luminous visual phenomena', 'Transient flashes or brightness changes are a characteristic ivabradine effect.'],
        ['Atrial fibrillation', 'New irregular pulse or palpitations can indicate an arrhythmia and merit assessment.'],
      ] },
      5: { priority: [
        ['Low resting heart rate or significant conduction disease', 'Ivabradine requires sinus-node activity. Sick sinus syndrome, significant conduction block and some pacemaker situations are excluded.'],
        ['Severe hypotension, unstable angina or unstable heart failure', 'These are excluded in Australian Coralan Product Information. Also check pregnancy and rate-slowing or CYP3A4-inhibiting combinations.'],
      ] },
    },
    'Alpha-1 blockers': {
      4: { priority: [
        ['First-dose syncope and postural dizziness', 'Alpha₁ blockade dilates vessels and can abruptly lower standing blood pressure, particularly at initiation.'],
        ['Headache, fatigue and palpitations', 'These can accompany the vasodilating effect.'],
      ] },
      5: { priority: [
        ['Existing low blood pressure, frailty or volume loss', 'These circumstances increase the risk of fainting and falls. Also check other antihypertensives.'],
      ] },
    },
    'Direct vasodilators': {
      4: { priority: [
        ['Headache, palpitations and fluid retention', 'Arteriolar dilation can trigger reflex tachycardia and neurohormonal salt and water retention.'],
        ['Drug-induced lupus', 'New joint pain, fatigue or fever during prolonged hydralazine treatment can indicate a lupus-like reaction.'],
      ] },
      5: { priority: [
        ['Coronary disease or marked tachycardia', 'Reflex tachycardia can increase myocardial oxygen demand and aggravate ischaemia. Check the exact product restrictions.'],
        ['Low blood pressure or a history of lupus-like reactions', 'Review tolerability and the possibility of immune adverse effects.'],
      ] },
    },
    'Organic nitrates': {
      4: { priority: [
        ['Headache, flushing and postural dizziness', 'Vasodilation can cause a fall in blood pressure and reflex tachycardia.'],
        ['Serious hypotension or fainting', 'Most concerning with interacting vasodilators, low baseline blood pressure or reduced circulating volume.'],
        ['Tolerance', 'Sustained exposure to some nitrate regimens can reduce effectiveness over time.'],
      ] },
      5: { priority: [
        ['PDE5 inhibitors or riociguat', 'These combinations are contraindicated because profound hypotension can result.'],
        ['Severe hypotension, shock or states dependent on preload', 'Venodilation can compromise circulation. Product-specific exclusions include some forms of obstructive cardiac disease.'],
      ] },
    },
    'Cyclo-oxygenase antiplatelets': {
      4: { priority: [
        ['Dyspepsia and easier bruising', 'Aspirin affects gastric prostaglandins as well as platelet function.'],
        ['Gastrointestinal or intracranial bleeding', 'Ulceration and major bleeding are important, especially with other antithrombotics or a history of ulcer.'],
        ['Hypersensitivity or bronchospasm', 'Aspirin and related NSAIDs can trigger respiratory or allergic-type reactions in susceptible people.'],
      ] },
      5: { priority: [
        ['Active clinically significant bleeding or relevant hypersensitivity', 'These are important exclusions. A history of asthma or urticaria triggered by aspirin or similar NSAIDs is relevant.'],
        ['Prior ulcer, kidney disease or high bleeding risk', 'Review the indication, bleeding history and other therapies that affect haemostasis.'],
      ] },
    },
    'P2Y12 inhibitors': {
      4: { priority: [
        ['Bleeding and bruising', 'Reduced platelet aggregation makes bruising and prolonged bleeding more likely. Gastrointestinal or intracranial bleeding can be serious.'],
      ] },
      5: { priority: [
        ['Active pathological bleeding', 'A major contraindication across this class. Check product-specific restrictions for intracranial bleeding, stroke history and hepatic impairment.'],
        ['Planned procedures or high bleeding risk', 'Review concurrent antithrombotics and the procedural plan. Interruption after a recent coronary stent also carries a clotting risk.'],
      ] },
    },
    'Other antiplatelets': {
      4: { priority: [
        ['Headache, dizziness and gastrointestinal upset', 'Dipyridamole’s vasodilating effect contributes to headache and light-headedness.'],
        ['Bleeding', 'Risk is greater when dipyridamole is combined with aspirin or other medicines that impair haemostasis.'],
      ] },
      5: { priority: [
        ['Severe coronary disease or low blood pressure', 'Vasodilation can aggravate symptoms in susceptible people. Check the specific product’s cardiac warnings.'],
        ['Bleeding risk', 'Distinguish dipyridamole alone from an aspirin-containing product, which has additional bleeding and hypersensitivity restrictions.'],
      ] },
    },
    'Vitamin K antagonists': {
      4: { priority: [
        ['Bleeding and bruising', 'Major gastrointestinal or intracranial bleeding is possible. Changes in INR and other antithrombotics can increase risk.'],
        ['Rare skin necrosis', 'Can occur early in therapy. The initial fall in protein C is relevant to the mechanism.'],
      ] },
      5: { priority: [
        ['Active major bleeding or high-risk bleeding lesions', 'Anticoagulation can worsen haemorrhage. Consider other conditions and medicines that materially increase bleeding risk.'],
        ['Pregnancy', 'Warfarin has fetal risks and is generally avoided. Pregnant people with a mechanical valve require specialist assessment of maternal and fetal risks.'],
        ['INR monitoring and changing medicines', 'A reliable plan for INR follow-up is essential. New or stopped medicines, illness and dietary changes can alter anticoagulation.'],
      ] },
    },
    'Direct factor Xa inhibitors': {
      4: { priority: [
        ['Bruising, minor bleeding and anaemia', 'Blood loss may be visible or occult. Falling haemoglobin can be a clue.'],
        ['Major gastrointestinal or intracranial bleeding', 'The most important serious class risk. Concurrent antithrombotics or NSAIDs can add to bleeding risk.'],
      ] },
      5: { priority: [
        ['Active clinically significant bleeding or liver disease with coagulopathy', 'These are key contraindications. Review other bleeding conditions and interacting drugs.'],
        ['Renal function and indication', 'Renal restrictions vary by product and indication. Review the exact Australian Product Information rather than applying one class-wide threshold.'],
        ['Mechanical heart valves and neuraxial procedures', 'Mechanical valves require a different strategy. Spinal or epidural procedures can produce a serious haematoma and require specialist planning.'],
      ] },
    },
    'Direct thrombin inhibitors': {
      4: { priority: [
        ['Dyspepsia and gastrointestinal symptoms', 'Stomach discomfort is characteristic of dabigatran and can affect adherence.'],
        ['Bleeding', 'Gastrointestinal and intracranial bleeding can be serious. Reduced renal clearance increases exposure.'],
      ] },
      5: { priority: [
        ['Active clinically significant bleeding or severe renal impairment', 'These are key contraindications. Renal elimination is especially important for dabigatran.'],
        ['Mechanical prosthetic heart valves and selected P-gp inhibitors', 'Mechanical valves are an exclusion. Check contraindicated P-gp interactions and procedural restrictions in Australian Product Information.'],
      ] },
    },
    'Heparins': {
      4: { priority: [
        ['Bleeding and injection-site bruising', 'Serious internal or procedural bleeding can occur.'],
        ['Immune heparin-induced thrombocytopenia', 'HIT can cause both a falling platelet count and new thrombosis. Risk is generally higher with unfractionated heparin.'],
        ['Hyperkalaemia', 'Heparin can suppress aldosterone, especially with prolonged exposure and other potassium-raising factors.'],
      ] },
      5: { priority: [
        ['Active major bleeding or a relevant immune HIT history', 'Check current and historical HIT criteria for the exact heparin product.'],
        ['Spinal or epidural procedures', 'Anticoagulation can lead to neuraxial haematoma. Timing and restrictions depend on the agent and regimen.'],
      ] },
    },
    'Class Ic antiarrhythmics': {
      4: { priority: [
        ['Dizziness and visual disturbance', 'Blurred vision or light-headedness can occur as exposure increases.'],
        ['Conduction slowing and proarrhythmia', 'Flecainide can widen the QRS, cause AV block or trigger a dangerous rhythm. Rapid 1:1 atrial flutter conduction is another risk.'],
      ] },
      5: { priority: [
        ['Significant structural or ischaemic heart disease', 'Flecainide is generally avoided in these settings because of proarrhythmia risk.'],
        ['Conduction disease, renal impairment or electrolyte disturbance', 'These factors can increase conduction slowing, accumulation or arrhythmia risk. Check product-specific exclusions.'],
      ] },
    },
    'Class III antiarrhythmics': {
      4: { priority: [
        ['Bradycardia and QT prolongation', 'Both medicines can slow the heart and lengthen repolarisation, but their organ and rhythm risks differ.'],
      ] },
      5: { priority: [
        ['Slow pulse, conduction abnormalities or other rhythm risks', 'Review baseline rhythm, ECG and interacting medicines. See the medicine-specific rows for important distinctions.'],
      ] },
    },
    Statins: {
      4: { priority: [
        ['Muscle aches or weakness', 'Myalgia can occur with or without a raised creatine kinase. Alternative causes and interacting medicines matter.'],
        ['Rare rhabdomyolysis', 'Severe muscle pain, weakness or dark urine can indicate muscle breakdown with risk of kidney injury.'],
        ['Liver enzyme rises', 'Transaminases can rise. Symptomatic liver injury is uncommon.'],
      ] },
      5: { priority: [
        ['Active liver disease and pregnancy', 'Check the Australian Product Information. Active liver disease and pregnancy are contraindications in representative Australian statin labels.'],
        ['Myopathy risk and interacting medicines', 'Prior statin muscle toxicity, significant renal impairment and some interacting drugs can increase risk. Interaction restrictions vary by statin.'],
      ] },
    },
    'Cholesterol absorption inhibitors': {
      4: { priority: [
        ['Gastrointestinal symptoms', 'Abdominal discomfort or diarrhoea can occur.'],
        ['Muscle effects or raised liver enzymes', 'Also consider the companion statin when combined therapy is used. Severe muscle injury is rare.'],
      ] },
      5: { priority: [
        ['Moderate or severe hepatic impairment', 'Check ezetimibe Product Information. The medicine is generally unsuitable in these settings.'],
        ['Combination with a statin', 'The partner statin’s contraindications apply too, including relevant liver and pregnancy restrictions.'],
      ] },
    },
    'PCSK9 monoclonal antibodies': {
      4: { priority: [
        ['Local injection reactions', 'Pain, swelling or redness can occur. Cold-like symptoms have also been reported.'],
        ['Serious hypersensitivity', 'Generalised hives, facial swelling or breathing difficulty are concerning.'],
      ] },
      5: { priority: [
        ['Hypersensitivity to the medicine or an ingredient', 'Check the exact formulation and device components.'],
      ] },
    },
    Fibrates: {
      4: { priority: [
        ['Gastrointestinal symptoms and gallstones', 'Abdominal discomfort or diarrhoea can occur. Changes in bile composition can contribute to gallstones.'],
        ['Myopathy or rhabdomyolysis', 'The risk increases with renal impairment and some statin combinations, especially gemfibrozil.'],
      ] },
      5: { priority: [
        ['Severe renal or hepatic impairment and gallbladder disease', 'Check the product’s exclusions. Both clearance and gallstone risk matter.'],
        ['Statin combination', 'Check medicine-specific restrictions. Gemfibrozil has particularly important restrictions with some statins.'],
      ] },
    },
    'Bile acid sequestrants': {
      4: { priority: [
        ['Constipation, bloating and abdominal discomfort', 'These local gastrointestinal effects can limit tolerance.'],
        ['Raised triglycerides or reduced vitamin absorption', 'Follow triglycerides and consider fat-soluble vitamin deficiency with prolonged use.'],
      ] },
      5: { priority: [
        ['Complete biliary obstruction', 'Colestyramine can only bind bile acids that reach the gut. Complete obstruction is a contraindication.'],
        ['Significant constipation, obstruction risk or high triglycerides', 'Colestyramine can worsen constipation or raise triglycerides. Check for binding of other oral medicines.'],
      ] },
    },
    'Lipid-modifying omega-3 fatty acids': {
      4: { priority: [
        ['Fishy aftertaste, reflux or gastrointestinal upset', 'Formulation influences tolerability.'],
        ['Bleeding and atrial fibrillation in selected settings', 'Some high-dose prescription omega-3 products carry these concerns. The evidence and risk vary by formulation.'],
      ] },
      5: { priority: [
        ['Fish-related hypersensitivity and antithrombotic use', 'Check ingredients and the particular product’s precautions. Consider prior atrial fibrillation for concentrated products.'],
      ] },
    },
    'Nicotinic acid': {
      4: { priority: [
        ['Flushing and itching', 'Vasodilation can cause warmth, redness or light-headedness.'],
        ['Raised glucose and urate', 'Pharmacologic niacin can worsen glucose control or precipitate gout.'],
        ['Hepatotoxicity', 'Liver injury risk differs by formulation.'],
      ] },
      5: { priority: [
        ['Active liver disease', 'Check product-specific contraindications and formulation.'],
        ['Diabetes, gout or concurrent statin', 'These factors increase glucose, urate or muscle toxicity concerns.'],
      ] },
    },
    NSAIDs: {
      4: { priority: [
        ['Dyspepsia, ulceration and bleeding', 'Reduced protective prostaglandins can injure the upper gut. Serious bleeding can occur even without prior dyspepsia.'],
        ['Acute kidney injury and fluid retention', 'Reduced renal prostaglandins can impair kidney perfusion, raise blood pressure or worsen heart failure.'],
        ['Cardiovascular events and hypersensitivity', 'Consider thrombotic risk, particularly with some systemic NSAIDs. Susceptible people can develop bronchospasm or an allergic-type reaction.'],
      ] },
      5: { priority: [
        ['Active ulcer or bleeding, severe renal disease or NSAID hypersensitivity', 'These are typical exclusions for systemic NSAIDs. Check exact product labelling, including pregnancy restrictions.'],
        ['Heart failure, vascular disease, dehydration or older age', 'These factors increase renal, cardiovascular or gastrointestinal risk. Check for an ACE inhibitor or ARB plus a diuretic.'],
      ] },
    },
    'Phosphate binders': {
      4: { priority: [
        ['Constipation, nausea or other gastrointestinal symptoms', 'The precise effects vary by binder. Calcium salts can cause hypercalcaemia.'],
      ] },
      5: { priority: [
        ['Bowel function and serum calcium or phosphate', 'The medicine-specific exclusions depend on composition and the underlying gut and mineral profile.'],
      ] },
    },
    'Iron replacement': {
      4: { priority: [
        ['Route-specific effects', 'Oral products commonly cause gastrointestinal effects. Intravenous products carry infusion-related and hypersensitivity risks.'],
      ] },
      5: { priority: [
        ['Iron overload or an alternative cause of anaemia', 'Confirm iron deficiency before replacing iron. Check route-specific restrictions.'],
      ] },
    },
    'Vitamin B12 replacement': {
      4: { priority: [
        ['Local reaction with injection', 'Discomfort, redness or swelling can occur at the injection site.'],
        ['Rare hypersensitivity', 'A serious reaction is uncommon but can occur with parenteral cobalamin products.'],
      ] },
      5: { priority: [
        ['Cobalamin or ingredient hypersensitivity', 'Review past reactions and formulation before choosing a product.'],
        ['Neurological symptoms and impaired absorption', 'These affect urgency and route. Pernicious anaemia impairs intrinsic factor–dependent absorption.'],
      ] },
    },
    'Folate replacement': {
      4: { priority: [
        ['Usually well tolerated', 'Gastrointestinal upset or hypersensitivity is possible.'],
        ['Masked vitamin B12 deficiency', 'Folate may improve the blood count while B12-related neurological injury progresses.'],
      ] },
      5: { priority: [
        ['Unexplained macrocytosis or neurological symptoms', 'Assess for B12 deficiency before using folate alone. Treating the blood count can hide B12-related harm.'],
      ] },
    },
    'Erythropoiesis-stimulating agents': {
      4: { priority: [
        ['Hypertension', 'Blood pressure can rise during treatment.'],
        ['Thromboembolic and cardiovascular events', 'Rapid or excessive haemoglobin rise can increase vascular risk. Vascular access thrombosis can occur.'],
        ['Rare pure red cell aplasia', 'An unexplained loss of response with falling haemoglobin can signal an immune complication.'],
      ] },
      5: { priority: [
        ['Uncontrolled hypertension', 'A key contraindication. Review blood pressure before and during use.'],
        ['Poor response or thrombotic risk', 'Check iron availability and other causes of anaemia. Indication and prior thrombotic history affect suitability.'],
      ] },
    },
    'SV2A ligands': {
      4: { priority: [
        ['Sleepiness, dizziness and fatigue', 'These can impair alertness, particularly when starting treatment.'],
        ['Irritability, aggression and mood changes', 'Levetiracetam can cause clinically important behavioural changes. New severe depression or thoughts of self-harm are serious warning signs.'],
      ] },
      5: { priority: [
        ['Renal impairment', 'Levetiracetam is largely eliminated by the kidney. Impaired clearance increases exposure.'],
        ['Behavioural history and pregnancy planning', 'Review the medicine’s psychiatric effects and seizure-control needs. Pregnancy calls for an individual specialist assessment.'],
      ] },
    },
    'Sodium channel–acting antiseizure medicines': {
      4: { priority: [
        ['Dizziness, unsteadiness, double vision or drowsiness', 'These effects vary by agent and can become more pronounced with higher exposure.'],
        ['Serious skin reactions', 'Blistering, mouth or eye involvement, fever or systemic symptoms with a rash are warning signs. Risk factors vary by medicine.'],
      ] },
      5: { priority: [
        ['Seizure type and pregnancy', 'The medicine’s suitability depends on the epilepsy syndrome and preconception or pregnancy assessment. Some agents can aggravate certain generalised seizure types.'],
      ] },
    },
    'Antiseizure medicines with multiple targets': {
      4: { priority: [
        ['Medicine-specific adverse effects', 'Valproate and topiramate have distinct profiles. Review the priority warnings for the selected medicine.'],
      ] },
      5: { priority: [
        ['Pregnancy risk is product- and indication-specific', 'Both medicines have important fetal risks, with different restrictions. Check the medicine-specific contraindications.'],
      ] },
    },
    'Levodopa with a decarboxylase inhibitor': {
      4: { priority: [
        ['Nausea and postural dizziness', 'Peripheral dopaminergic effects can persist with a decarboxylase inhibitor.'],
        ['Dyskinesia and motor fluctuations', 'Involuntary movements and wearing off can emerge over time.'],
        ['Hallucinations and sleepiness', 'Centrally acting dopaminergic therapy can alter behaviour or alertness.'],
      ] },
      5: { priority: [
        ['Non-selective MAO inhibitors', 'This is a major interaction exclusion. Product Information details washouts and the distinction from selective MAO-B inhibitors.'],
        ['Psychosis, postural hypotension or narrow-angle glaucoma', 'Review the exact Product Information. These conditions can change safety substantially.'],
      ] },
    },
    'Dopamine agonists': {
      4: { priority: [
        ['Nausea, postural hypotension and hallucinations', 'Dopaminergic effects can also cause dizziness or falls.'],
        ['Sudden sleep and impulse-control problems', 'Excessive sleepiness or unplanned sleep episodes can be dangerous. New compulsive behaviours can occur.'],
      ] },
      5: { priority: [
        ['Psychosis, cognitive impairment or baseline sleepiness', 'These patients can be more vulnerable to hallucinations, falls and sudden sleep. Discuss relevant activities and check other sedating medicines.'],
        ['Stopping treatment', 'Abrupt withdrawal can cause substantial deterioration or a withdrawal syndrome. Changes require a reviewed plan.'],
      ] },
    },
    'MAO-B inhibitors': {
      4: { priority: [
        ['Nausea, dizziness or postural hypotension', 'Symptoms may reflect enhanced dopaminergic activity. Sleep disturbance varies by agent.'],
        ['Increased dyskinesia with levodopa', 'Enhanced dopamine signalling can worsen involuntary movements.'],
      ] },
      5: { priority: [
        ['Specific opioids, MAO inhibitors and other interacting drugs', 'Potential serious CNS or hypertensive reactions require product-specific exclusions and washout checks. See Drug interactions.'],
        ['Existing orthostasis, hallucinations or hepatic impairment', 'These can affect tolerability and exposure. Product restrictions differ between rasagiline and selegiline.'],
      ] },
    },
    'COMT inhibitors': {
      4: { priority: [
        ['More dyskinesia, nausea or postural dizziness', 'Entacapone extends levodopa exposure and can amplify its adverse effects.'],
        ['Diarrhoea and urine discolouration', 'Persistent diarrhoea merits review. Orange-brown urine is usually harmless.'],
      ] },
      5: { priority: [
        ['Hepatic impairment or a history of neuroleptic malignant syndrome or rhabdomyolysis', 'Check entacapone Product Information for these exclusions.'],
        ['Existing dyskinesia and non-selective MAO inhibition', 'Dopaminergic adverse effects can worsen. The non-selective MAO inhibitor interaction is important.'],
      ] },
    },
    'Cholinesterase inhibitors': {
      4: { priority: [
        ['Nausea, vomiting, diarrhoea and weight loss', 'Peripheral cholinergic effects can reduce appetite and cause dehydration if severe.'],
        ['Bradycardia, fainting or heart block', 'Increased vagal activity can slow the heart. Risk increases with existing conduction disease or rate-slowing therapy.'],
      ] },
      5: { priority: [
        ['Conduction disease, falls or low body weight', 'Review slow pulse, history of syncope, weight and concurrent rate-slowing medicines.'],
        ['Ulcer or gastrointestinal bleeding risk', 'Cholinergic effects can increase gastric acid secretion. Other medicines, including NSAIDs, can add to bleeding risk.'],
      ] },
    },
    'NMDA receptor antagonists': {
      4: { priority: [
        ['Dizziness, headache, confusion or constipation', 'These can affect function and may increase falls risk.'],
      ] },
      5: { priority: [
        ['Renal impairment or changes in urine pH', 'Reduced clearance can increase memantine exposure. Check relevant renal limits.'],
        ['Seizure history and interacting drugs', 'Assess clinical history and combined use with other NMDA antagonists.'],
      ] },
    },
    'Nicotine replacement therapy': {
      4: { priority: [
        ['Local irritation depends on formulation', 'Patches can irritate skin. Oral products can irritate the mouth or throat.'],
        ['Nausea, dizziness or palpitations', 'These can indicate excess nicotine exposure, especially with unintended duplication.'],
      ] },
      5: { priority: [
        ['Pregnancy or recent serious cardiovascular events', 'Check clinical context and product guidance. Supervised decisions consider the risks of continued smoking alongside formulation choice.'],
        ['Other nicotine exposure', 'Some planned combinations use a patch with a short-acting product. Unintended duplication increases nicotine adverse effects.'],
      ] },
    },
    'Nicotinic receptor partial agonists': {
      4: { priority: [
        ['Nausea, vivid dreams, headache and insomnia', 'These can affect adherence and are characteristic of varenicline treatment.'],
        ['Significant mood or behavioural changes', 'Prompt assessment is important if severe changes develop. Smoking withdrawal can also affect mood.'],
      ] },
      5: { priority: [
        ['Renal impairment', 'Varenicline depends strongly on kidney clearance. Review Product Information for severe impairment.'],
        ['History of seizures or major mood changes', 'Review individual risk and monitor significant changes during a quit attempt.'],
      ] },
    },
    'Other smoking cessation medicines': {
      4: { priority: [
        ['Insomnia, dry mouth and headache', 'These are characteristic adverse effects of bupropion. Blood pressure can also rise.'],
        ['Serious seizures', 'Risk is dose-related and rises with duplicate bupropion, factors that lower seizure threshold or abrupt sedative withdrawal.'],
      ] },
      5: { priority: [
        ['Seizure disorder, anorexia nervosa or bulimia', 'These are key exclusions. Also check sudden alcohol or sedative withdrawal.'],
        ['Other bupropion products or MAO inhibitors', 'Concurrent use is contraindicated. Review the interaction and washout sections of Product Information.'],
      ] },
    },
    'GLP-1 receptor agonists': {
      4: { priority: [
        ['Nausea, vomiting, diarrhoea or constipation', 'Gastrointestinal effects are common and can cause dehydration or worsen renal function if severe.'],
        ['Pancreatitis and gallbladder disease', 'Persistent severe abdominal pain needs assessment. Pancreatitis and gallbladder disease can produce overlapping symptoms.'],
        ['Hypoglycaemia with insulin or sulfonylureas', 'This risk rises particularly when combined with medicines that lower glucose independently.'],
        ['Rare sudden vision loss', 'Australian labelling warns of reported non-arteritic anterior ischaemic optic neuropathy (NAION). Sudden loss of all or part of vision needs urgent assessment.'],
      ] },
      5: { priority: [
        ['Pregnancy, severe gastrointestinal disorders or prior pancreatitis', 'Check product-specific restrictions. Delayed gastric emptying matters in people with gastroparesis.'],
        ['General anaesthesia or deep sedation', 'Delayed gastric emptying can leave residual stomach contents and increase aspiration risk. The procedural team needs this information.'],
      ] },
    },
    'Opioid antagonist and NDRI combinations': {
      4: { priority: [
        ['Nausea, constipation, headache and insomnia', 'Blood pressure or pulse can also rise because of the bupropion component.'],
        ['Seizure and opioid withdrawal risks', 'Bupropion can lower the seizure threshold. Naltrexone can precipitate withdrawal in an opioid-dependent person.'],
      ] },
      5: { priority: [
        ['Opioid dependence, opioid agonists for dependence or acute withdrawal', 'Naltrexone can block opioid effects and precipitate withdrawal. Review current and recent opioid exposure.'],
        ['Uncontrolled hypertension, seizures or certain eating disorders', 'These are key exclusions for naltrexone/bupropion. Check duplicate bupropion, MAO inhibitors and other Product Information restrictions.'],
      ] },
    },
    'Gastrointestinal lipase inhibitors': {
      4: { priority: [
        ['Oily stools, urgency, flatulence and leakage', 'Undigested dietary fat produces local effects, which can be more noticeable with higher-fat meals.'],
        ['Reduced fat-soluble vitamin absorption', 'Vitamins A, D, E and K may be affected. Vitamin K changes can alter warfarin response.'],
        ['Oxalate-related kidney problems', 'Increased oxalate absorption can contribute to kidney stones or, rarely, oxalate nephropathy.'],
      ] },
      5: { priority: [
        ['Chronic malabsorption or cholestasis', 'These are contraindications to orlistat.'],
        ['Oxalate-related kidney disease or interacting medicines', 'Review renal history and relevant interactions with warfarin, ciclosporin or levothyroxine.'],
      ] },
    },
    'Sympathomimetic appetite suppressants': {
      4: { priority: [
        ['Insomnia, nervousness, tremor and dry mouth', 'Central sympathomimetic stimulation accounts for much of the effect.'],
        ['Tachycardia, palpitations and increased blood pressure', 'Cardiovascular effects can be clinically important.'],
      ] },
      5: { priority: [
        ['Cardiovascular disease or moderate to severe hypertension', 'Approved Product Information lists important cardiovascular exclusions. Check the exact history.'],
        ['MAO inhibitors', 'Co-use is contraindicated because of serious cardiovascular reactions. Check the exact washout in Product Information.'],
        ['Hyperthyroidism, glaucoma or significant agitation', 'These are relevant product-specific exclusions.'],
      ] },
    },
    Emollients: {
      4: { priority: [
        ['Stinging or contact dermatitis', 'Excipients such as fragrances or preservatives can irritate sensitised skin. Occlusive products can contribute to folliculitis.'],
        ['Fire hazard', 'Emollient residue can cause clothes, bedding or dressings to ignite more readily. This is a practical safety risk.'],
      ] },
      5: { priority: [
        ['Ingredient allergy or irritated skin', 'Check the formulation and avoid known allergens. Product choice depends on the site and underlying condition.'],
      ] },
    },
    'Topical corticosteroids': {
      4: { priority: [
        ['Local irritation and skin thinning', 'Repeated use can cause atrophy, visible vessels or striae, especially at thin-skin sites or with higher-potency products.'],
        ['Worsening untreated infection', 'Suppressing inflammation can mask or aggravate some skin infections.'],
        ['Systemic or eye effects with selected exposure', 'Large areas, occlusion or prolonged use can increase absorption. Application near eyes requires extra care.'],
      ] },
      5: { priority: [
        ['Untreated infection and unsuitable rashes', 'Check the diagnosis first, because some fungal, bacterial or viral infections and conditions such as rosacea can worsen.'],
        ['Face, skin folds, young children and occlusion', 'Absorption and skin thinning are more likely. The appropriate potency, site and duration are product-specific.'],
      ] },
    },
    'Topical antifungals': {
      4: { priority: [
        ['Local irritation or contact dermatitis', 'Burning, redness or itching can occur at the application site.'],
      ] },
      5: { priority: [
        ['Ingredient hypersensitivity or uncertain diagnosis', 'Confirm the likely organism and site. Scalp or nail disease can require a different formulation or clinical assessment.'],
      ] },
    },
    'Topical acne treatments': {
      4: { priority: [
        ['Dryness, stinging, redness or peeling', 'This is more likely with irritating combinations or application to damaged skin.'],
      ] },
      5: { priority: [
        ['Broken, eczematous or sunburned skin and sensitive areas', 'Use near the eyes, lips or mucous membranes can increase irritation. Check product directions.'],
      ] },
    },
  },
  medicines: {
    Fondaparinux: {
      4: { priority: [
        ['Major bleeding', 'The key adverse effect. A fall in haemoglobin or blood pressure without a clear cause can signal occult bleeding.'],
        ['Local and blood effects', 'Bruising or injection-site reactions can occur. Anaemia and platelet-count changes are relevant safety findings.'],
      ] },
      5: { priority: [
        ['Major exclusions', 'Active major bleeding, severe renal impairment, acute bacterial endocarditis and hypersensitivity are listed in the Australian Product Information.'],
        ['Kidney clearance and bleeding risk', 'Reduced clearance prolongs exposure. Consider low body weight, concurrent antithrombotics and the clinical context.'],
        ['Spinal or epidural procedures', 'Neuraxial bleeding can cause serious harm. The procedural team needs to know about fondaparinux use.'],
      ] },
    },
    Captopril: {
      4: { priority: [['Taste disturbance', 'An altered sense of taste is a distinctive captopril adverse effect. Rash can also occur.']] },
    },
    Carvedilol: {
      4: { priority: [['Postural hypotension', 'Additional alpha₁ blockade can make standing dizziness more prominent.']] },
      5: { priority: [['Bronchial asthma and conditions with a bronchospastic component', 'These are contraindications in Australian carvedilol Product Information.']] },
    },
    Propranolol: {
      5: { priority: [['Asthma or history of bronchospasm', 'This is a key contraindication. Non-selective beta₂ blockade can both provoke bronchospasm and reduce response to beta₂ agonists.']] },
    },
    Hydrochlorothiazide: {
      4: { more: [['Photosensitivity and cumulative exposure', 'Australian Product Information includes a warning about an association between higher cumulative hydrochlorothiazide exposure and non-melanoma skin cancer.']] },
    },
    Spironolactone: {
      4: { priority: [['Endocrine adverse effects', 'Breast tenderness, gynaecomastia or menstrual changes reflect effects on other steroid receptors. These are less characteristic of eplerenone.']] },
      5: { priority: [['Addison disease', 'Adrenal insufficiency increases hyperkalaemia risk. Check the exact Australian spironolactone contraindications.']] },
    },
    Eplerenone: {
      5: { priority: [['Strong CYP3A4 inhibitors', 'Contraindicated because they can greatly increase eplerenone exposure and hyperkalaemia risk.']] },
    },
    Ticagrelor: {
      4: { priority: [['Shortness of breath', 'Dyspnoea is characteristic of ticagrelor. Consider other causes, especially when symptoms are new or worsening.']] },
      5: { priority: [['Previous intracranial haemorrhage', 'Australian ticagrelor Product Information includes this as a contraindication. Hepatic restrictions and strong CYP3A inhibitor combinations also matter.']] },
    },
    Clopidogrel: {
      4: { priority: [['Rare thrombotic thrombocytopenic purpura', 'Low platelets with haemolysis and possible fever, neurological or kidney findings need urgent assessment.']] },
    },
    Prasugrel: {
      5: { priority: [
        ['History of stroke or transient ischaemic attack', 'A key contraindication to prasugrel. This differs from clopidogrel’s role in selected cerebrovascular indications.'],
        ['Older age or low body weight', 'These factors can increase serious bleeding risk. Check the product restrictions.'],
      ] },
    },
    'Aspirin/dipyridamole': {
      5: { priority: [['Aspirin-related restrictions', 'Consider active bleeding, aspirin or NSAID hypersensitivity and prior aspirin-triggered bronchospasm.']] },
    },
    Enoxaparin: {
      5: { priority: [['Significant renal impairment', 'Reduced clearance can increase enoxaparin exposure and bleeding risk. Check product-specific renal criteria.']] },
    },
    Amiodarone: {
      4: { priority: [
        ['Pulmonary and hepatic toxicity', 'A new cough or breathlessness can be a sign of pneumonitis. Liver enzymes may rise, and clinically significant liver injury can occur.'],
        ['Thyroid dysfunction', 'Amiodarone can cause either hypothyroidism or hyperthyroidism. Effects can persist after treatment changes.'],
        ['Photosensitivity and eye effects', 'Corneal deposits are common, while new visual loss can indicate rarer optic toxicity.'],
      ] },
      5: { priority: [
        ['Relevant thyroid disease or significant conduction disease', 'Check exact Australian Product Information exclusions, including the role of a functioning pacemaker for some conduction problems.'],
        ['Lung, liver and pregnancy context', 'Review baseline lung and hepatic status. Pregnancy use is generally avoided except in exceptional specialist circumstances.'],
      ] },
    },
    Sotalol: {
      4: { priority: [
        ['Torsades de pointes', 'Longer ventricular repolarisation can cause dangerous arrhythmia, especially with renal accumulation or low potassium or magnesium.'],
        ['Bronchospasm, dizziness and hypotension', 'These are consistent with non-selective beta blockade.'],
      ] },
      5: { priority: [
        ['Prolonged QT, electrolyte disturbance or renal impairment', 'These increase proarrhythmia risk. Use the ECG, electrolytes and product-specific renal criteria.'],
        ['Bronchospastic disease or uncontrolled heart failure', 'These are contraindications in representative Australian Product Information.'],
      ] },
    },
    Fenofibrate: {
      4: { priority: [['Creatinine rise', 'A reversible increase can occur. Kidney function affects interpretation and suitability.']] },
    },
    'Calcium carbonate': {
      4: { replace: true, priority: [
        ['Constipation or bloating', 'These can occur even when the serum calcium is normal.'],
        ['Hypercalcaemia', 'Excess calcium can cause weakness or confusion. Other calcium and vitamin D products contribute.'],
      ] },
      5: { priority: [['Existing hypercalcaemia', 'Avoid additional calcium load in this setting. Review the calcium–phosphate balance and other calcium products.']], replace: true },
    },
    Sevelamer: {
      4: { replace: true, priority: [
        ['Nausea, vomiting, constipation or abdominal discomfort', 'Gastrointestinal effects can limit tolerability.'],
        ['Serious bowel injury', 'Obstruction, ulceration or perforation can occur. Severe persistent abdominal pain or worsening constipation merits assessment.'],
      ] },
      5: { replace: true, priority: [
        ['Bowel obstruction or low phosphate', 'These are contraindications in representative Australian sevelamer carbonate Product Information.'],
        ['Swallowing difficulties or major gastrointestinal motility problems', 'Review suitability and formulation. The exact precautions vary by product.'],
      ] },
    },
    'Ferrous sulfate': {
      4: { replace: true, priority: [
        ['Nausea, constipation and abdominal discomfort', 'Gastrointestinal effects are common with oral iron. Dark stools are also expected.'],
        ['Serious poisoning after overdose', 'Oral iron tablets can cause life-threatening toxicity, particularly in young children.'],
      ] },
    },
    'Ferric carboxymaltose': {
      4: { replace: true, priority: [
        ['Infusion reactions and extravasation', 'Nausea or local pain may occur. Leakage outside the vein can leave long-lasting skin staining.'],
        ['Serious hypersensitivity', 'Severe allergic reactions can occur even after a previously tolerated infusion.'],
        ['Low phosphate', 'Can present with persistent fatigue or weakness. Repeated or prolonged low phosphate can lead to osteomalacia.'],
      ] },
      5: { replace: true, priority: [
        ['Hypersensitivity, iron overload or anaemia unrelated to iron deficiency', 'These affect eligibility for intravenous iron. Review any previous reaction to parenteral iron.'],
        ['Low-phosphate risk', 'Repeated infusions and risk factors such as malabsorption or vitamin D deficiency warrant extra attention.'],
      ] },
    },
    Carbamazepine: {
      4: { replace: true, priority: [
        ['Dizziness, unsteadiness and double vision', 'These can become more pronounced when exposure rises.'],
        ['Hyponatraemia', 'Can cause headache, confusion or worsening seizures. Risk increases with other sodium-lowering factors.'],
        ['Severe rash or blood disorders', 'Stevens–Johnson syndrome, toxic epidermal necrolysis and serious blood dyscrasias are key warnings. Rash, fever or unusual infections need assessment.'],
      ] },
      5: { priority: [
        ['Relevant HLA-associated rash risk', 'HLA-B*15:02 and HLA-A*31:01 are associated with serious skin reactions. Australian Product Information explains when testing should be considered based on ancestry.'],
        ['Prior bone marrow depression or major conduction disease', 'Check carbamazepine’s specific exclusions and its numerous enzyme-related interactions.'],
      ] },
    },
    Lamotrigine: {
      4: { replace: true, priority: [
        ['Dizziness, headache or double vision', 'Central nervous system effects are possible.'],
        ['Serious rash', 'Stevens–Johnson syndrome, toxic epidermal necrolysis and hypersensitivity syndromes can occur. A new rash during therapy warrants prompt assessment.'],
      ] },
      5: { priority: [
        ['Valproate, rapid escalation or restarting after interruption', 'Higher exposure and unsuitable initiation can increase rash risk. A restart requires product-specific review.'],
      ] },
    },
    Phenytoin: {
      4: { replace: true, priority: [
        ['Nystagmus, unsteadiness or slurred speech', 'These are exposure-related toxicity clues.'],
        ['Gingival overgrowth and bone effects', 'These can emerge during long-term treatment.'],
        ['Serious rash and intravenous cardiovascular reactions', 'Severe skin reactions can occur. Intravenous phenytoin also has a specific risk of hypotension and arrhythmias.'],
      ] },
      5: { priority: [
        ['Nonlinear kinetics and low albumin', 'Small exposure changes can produce disproportionate concentration changes. Low albumin can raise the free fraction.'],
        ['Intravenous use and conduction disorders', 'Some significant conduction abnormalities are contraindications to intravenous phenytoin. Check route-specific labelling.'],
      ] },
    },
    'Sodium valproate': {
      4: { replace: true, priority: [
        ['Gastrointestinal symptoms, tremor and weight gain', 'Thrombocytopenia can contribute to bruising or bleeding.'],
        ['Serious hepatic injury or pancreatitis', 'Unexplained vomiting, persistent severe abdominal pain or jaundice need prompt assessment.'],
        ['Hyperammonaemia and encephalopathy', 'New drowsiness, vomiting or confusion can occur even without marked liver-test abnormalities.'],
      ] },
      5: { replace: true, priority: [
        ['Pregnancy and potential for pregnancy', 'Valproate has substantial risks of congenital malformations and neurodevelopmental harm. Australian restrictions depend on the indication and require specialist oversight and pregnancy-prevention safeguards where relevant.'],
        ['Hepatic dysfunction, urea-cycle disorders or specified POLG disorders', 'These are major contraindications. Risk is particularly important in young children and patients with certain metabolic conditions.'],
      ] },
    },
    Topiramate: {
      4: { replace: true, priority: [
        ['Tingling and cognitive slowing', 'Paresthesia, attention problems or word-finding difficulty can affect daily function.'],
        ['Metabolic acidosis, stones and reduced sweating', 'Carbonic anhydrase inhibition contributes to low bicarbonate and kidney stones. Reduced sweating heightens overheating risk, particularly in children.'],
        ['Acute eye pain or blurred vision', 'These can signal acute myopia and secondary angle-closure glaucoma.'],
      ] },
      5: { replace: true, priority: [
        ['Pregnancy restrictions', 'Australian Product Information contraindicates topiramate for migraine prevention during pregnancy. Epilepsy use in pregnancy is generally excluded unless suitable alternatives are unavailable.'],
        ['Kidney stones, renal impairment and acidosis risk', 'Review renal status, other carbonic anhydrase inhibitors and factors that predispose to acid–base disturbance.'],
        ['Pregnancy potential and contraceptive reliability', 'Review the Australian pregnancy precautions and interactions with hormonal contraceptives.'],
      ] },
    },
    Pramipexole: {
      5: { priority: [['Renal impairment', 'Pramipexole is mainly cleared by the kidneys. Reduced function can increase exposure.']] },
    },
    Rotigotine: {
      4: { priority: [['Patch-site reactions', 'Local redness, itching or irritation can occur. Widespread reaction needs assessment.']] },
      5: { priority: [['MRI and cardioversion', 'The rotigotine patch backing contains aluminium. It must be removed before these procedures to avoid burns.']] },
    },
    Donepezil: {
      4: { priority: [['Rare QT prolongation and torsades de pointes', 'Risk is higher with other QT-prolonging medicines, low potassium or magnesium, or marked bradycardia.']] },
    },
    'Nicotine patch': {
      4: { priority: [['Vivid dreams or disrupted sleep', 'Night-time nicotine exposure can contribute. Skin irritation is another patch-specific effect.']] },
    },
    'Nicotine gum': {
      4: { priority: [['Jaw discomfort and hiccups', 'Chewing technique and swallowing nicotine-rich saliva can affect tolerance.']] },
    },
    'Nicotine lozenge': {
      4: { priority: [['Mouth irritation and hiccups', 'Local symptoms, heartburn or nausea can occur with oral delivery.']] },
    },
    Semaglutide: {
      4: { priority: [['Diabetic retinopathy complications', 'In some people with diabetes and existing retinopathy, rapid improvement in glucose can temporarily worsen eye disease.']] },
    },
    'Benzoyl peroxide': {
      4: { priority: [['Bleaching of hair or fabric', 'This is an application-related effect specific to benzoyl peroxide.']] },
    },
    Adapalene: {
      5: { priority: [['Pregnancy or pregnancy planning', 'Adapalene is a topical retinoid. It is avoided in pregnancy and when planning pregnancy.']] },
    },
  },
  references: {
    Captopril: ['TGA product record for captopril', 'https://www.tga.gov.au/resources/artg/57370'],
    Enalapril: ['Australian Product Information for enalapril', 'https://www.safetyandquality.gov.au/medicine-finder/enalapril-sandoz'],
    Carvedilol: ['Australian Product Information for carvedilol', 'https://www.safetyandquality.gov.au/medicine-finder/carvidol'],
    Propranolol: ['Australian Product Information for propranolol', 'https://www.safetyandquality.gov.au/medicine-finder/inderal'],
    Hydrochlorothiazide: ['Australian Product Information for hydrochlorothiazide', 'https://www.safetyandquality.gov.au/medicine-finder/dithiazide'],
    Spironolactone: ['Australian Product Information for spironolactone', 'https://www.safetyandquality.gov.au/medicine-finder/aldactone'],
    Prazosin: ['Australian Product Information for prazosin', 'https://www.safetyandquality.gov.au/medicine-finder/minipress-tablets'],
    Prasugrel: ['TGA product record for prasugrel', 'https://www.tga.gov.au/resources/artg/314201'],
    Enoxaparin: ['Australian Product Information for enoxaparin', 'https://www.safetyandquality.gov.au/medicine-finder/clexane-and-clexane-forte'],
    'Unfractionated heparin': ['Australian Product Information for heparin sodium', 'https://www.safetyandquality.gov.au/medicine-finder/heparin-sodium-injection-pfizer'],
    Sotalol: ['Australian Product Information for sotalol', 'https://www.safetyandquality.gov.au/medicine-finder/apx-sotalol'],
    Fenofibrate: ['Australian Product Information for fenofibrate', 'https://www.safetyandquality.gov.au/medicine-finder/lipidil'],
    Colestyramine: ['Australian Product Information for colestyramine', 'https://www.safetyandquality.gov.au/medicine-finder/questran-lite'],
    Sevelamer: ['TGA product record for sevelamer carbonate', 'https://www.tga.gov.au/resources/artg/286648'],
    Memantine: ['Australian Product Information for memantine', 'https://www.safetyandquality.gov.au/medicine-finder/apo-memantine'],
    Liraglutide: ['TGA product record for liraglutide', 'https://www.tga.gov.au/resources/artg/225804'],
    Adapalene: ['Australian Product Information for adapalene', 'https://www.galderma.com/au/sites/default/files/DifferinGel_AU_PI.pdf'],
  },
};
