// Each pair identifies what to check or discuss, then explains why it matters.
function practicePair(monitoring, counselling) {
  return { 7: { priority: monitoring }, 9: { priority: counselling } };
}

const structuredPractice = {
  classes: {
    'Fibrinolytics (thrombolytics)': practicePair(
      [
        ['Bleeding and blood pressure', 'Hospital staff monitor blood pressure, puncture sites and signs of internal bleeding.'],
        ['Response to reperfusion', 'After stroke, follow neurological status and repeat imaging according to the protocol. After coronary thrombolysis, assess ECG changes, rhythm and symptoms.'],
      ],
      [
        ['What to report immediately', 'A sudden severe headache, new neurological symptoms, unexplained bleeding or swelling of the tongue should be reported immediately to the treating team.'],
        ['Why the medicine history matters', 'Tell the treating team about recent anticoagulants, antiplatelets and procedures. The emergency team decides when medicines can be restarted.'],
      ],
    ),
    'ACE inhibitors': practicePair(
      [
        ['Creatinine and potassium', 'Check at baseline and again after starting or changing therapy. A change can reflect reduced filtration, hyperkalaemia or volume depletion.'],
        ['Blood pressure and symptoms', 'Assess the response and ask about postural dizziness, persistent cough or swelling.'],
      ],
      [
        ['Angioedema', 'Swelling of the face, lips or tongue, or difficulty breathing, requires emergency assessment.'],
        ['Cough and medicine checks', 'Discuss a persistent dry cough. Check non-prescription NSAIDs, potassium supplements and salt substitutes with a pharmacist.'],
      ],
    ),
    'Angiotensin receptor blockers': practicePair(
      [
        ['Creatinine and potassium', 'Check at baseline and after starting or changing therapy to detect deterioration in kidney function or hyperkalaemia.'],
        ['Blood pressure and symptoms', 'Check response and postural symptoms, especially during volume depletion.'],
      ],
      [
        ['Potassium and pain medicines', 'Check before using potassium supplements, potassium salt substitutes or non-prescription NSAIDs.'],
        ['Pregnancy or illness', 'Pregnancy or planning pregnancy requires prompt review. Vomiting, diarrhoea or poor intake can warrant advice about the medicine.'],
      ],
    ),
    'Beta blockers': practicePair(
      [
        ['Heart rate and blood pressure', 'Follow pulse, blood pressure and symptoms after initiation or treatment changes. An ECG can help assess possible conduction problems.'],
        ['Treatment response', 'Assess the intended response, such as fewer angina episodes or improved rate control. In heart failure, also assess congestion and worsening breathlessness.'],
      ],
      [
        ['Routine use and withdrawal', 'Abrupt withdrawal can provoke rebound symptoms. Have treatment changes reviewed by the prescriber.'],
        ['Dizziness and breathing', 'Report marked dizziness, wheeze or worsening breathlessness. For people using glucose-lowering medicines, explain that a racing pulse can be less noticeable during hypoglycaemia.'],
      ],
    ),
    'Dihydropyridine calcium channel blockers': practicePair(
      [
        ['Blood pressure and symptoms', 'Check blood pressure and symptoms of hypotension. In angina, compare episode frequency and severity with baseline.'],
        ['Ankle oedema', 'Check for new bilateral ankle swelling. Arteriolar vasodilation can cause dependent oedema even without systemic fluid retention.'],
      ],
      [
        ['Swelling or dizziness', 'Discuss persistent ankle swelling or light-headedness. New breathlessness or rapidly worsening swelling needs a separate assessment.'],
        ['Formulation', 'Check whether the tablets are modified-release before splitting, chewing or crushing.'],
      ],
    ),
    'Non-dihydropyridine calcium channel blockers': practicePair(
      [
        ['Pulse, pressure and ECG', 'Check pulse and blood pressure. Assess conduction with ECG where indicated, particularly with other rate-slowing medicines.'],
        ['Response and tolerance', 'Follow angina or ventricular rate response and review dizziness, constipation or worsening heart failure symptoms.'],
      ],
      [
        ['Possible slow heart rate', 'Discuss marked dizziness, fainting or an unusually slow pulse, particularly with another rate-slowing medicine.'],
        ['Formulation', 'Check modified-release directions before changing formulation or altering a tablet.'],
      ],
    ),
    'Thiazide and thiazide-like diuretics': practicePair(
      [
        ['Sodium, potassium and creatinine', 'Check at baseline and after changes. Sodium and potassium may fall, and volume depletion can affect kidney function.'],
        ['Blood pressure and symptoms', 'Assess response and postural dizziness. Review urate or glucose when relevant to gout or diabetes.'],
      ],
      [
        ['Fluid and electrolyte loss', 'Persistent dizziness, weakness, cramps or confusion can indicate excessive fluid or electrolyte loss and warrant review.'],
        ['Other medicines', 'Check before adding non-prescription NSAIDs, particularly if an ACE inhibitor or ARB is already used.'],
      ],
    ),
    'Loop diuretics': practicePair(
      [
        ['Fluid status and blood pressure', 'Use weight trends, breathlessness and oedema to assess congestion. Low blood pressure or rapid weight loss can signal excessive diuresis.'],
        ['Kidney function and electrolytes', 'Follow creatinine, sodium and potassium. Magnesium is also relevant when losses or arrhythmia are suspected.'],
      ],
      [
        ['Weight and symptoms', 'Use the agreed heart failure action plan for weight changes, increasing swelling or breathlessness.'],
        ['Dehydration symptoms', 'Marked thirst, dizziness, weakness or reduced intake warrant review. Ask before adding NSAIDs.'],
      ],
    ),
    'Mineralocorticoid receptor antagonists': practicePair(
      [
        ['Potassium and kidney function', 'Check before treatment, after starting or changing therapy, and periodically. Hyperkalaemia can develop without obvious symptoms.'],
        ['Blood pressure and tolerability', 'Review blood pressure and adverse effects alongside any heart failure or blood pressure response.'],
      ],
      [
        ['Keep blood tests', 'Potassium and renal checks detect harm that symptoms alone can miss.'],
        ['Potassium-containing products', 'Check salt substitutes, supplements and new medicines before use.'],
      ],
    ),
    'Other potassium-sparing diuretics': practicePair(
      [
        ['Potassium and creatinine', 'Check at baseline and after changes. Potassium can rise even when combined with a potassium-wasting diuretic.'],
        ['Fluid status and blood pressure', 'Check diuretic response and symptoms of volume depletion or low blood pressure.'],
      ],
      [
        ['Potassium and medicine checks', 'Review supplements, salt substitutes and non-prescription pain medicines with a pharmacist.'],
        ['Follow-up', 'Explain why blood tests are important even if potassium changes cause no symptoms.'],
      ],
    ),
    'Angiotensin receptor–neprilysin inhibitors': practicePair(
      [
        ['Blood pressure and volume status', 'Check tolerability and heart failure symptoms when starting or adjusting treatment.'],
        ['Potassium and creatinine', 'Check before and after treatment changes to identify hyperkalaemia or impaired kidney function.'],
      ],
      [
        ['ACE inhibitor transition', 'Check the medication list and the confirmed prescriber-led switch plan. Overlap with an ACE inhibitor increases angioedema risk.'],
        ['Angioedema and dizziness', 'Face or tongue swelling or breathing difficulty requires emergency assessment. Persistent light-headedness should be reviewed.'],
      ],
    ),
    'SGLT2 inhibitors': practicePair(
      [
        ['Kidney function and volume status', 'Assess renal function and signs of volume loss, especially with diuretics or poor intake.'],
        ['Glucose and ketones', 'For diabetes, follow glycaemic response. Suspected ketoacidosis requires ketone assessment even when glucose is near normal.'],
      ],
      [
        ['Possible ketoacidosis', 'Nausea, abdominal pain, rapid breathing or unusual tiredness can signal ketoacidosis even with near-normal glucose and need urgent assessment.'],
        ['Illness and procedures', 'Know the agreed sick-day and procedure plan. Tell the treating team about SGLT2 inhibitor use before planned surgery or fasting.'],
        ['Genital symptoms', 'Ask about irritation, itching or discharge, which may indicate a genital fungal infection.'],
      ],
    ),
    'Cardiac glycosides': practicePair(
      [
        ['Pulse, ECG and symptoms', 'Assess ventricular rate and possible arrhythmia. Nausea or visual changes alongside rate changes can suggest toxicity.'],
        ['Renal function and electrolytes', 'Kidney impairment can raise digoxin exposure. Low potassium or magnesium increases cardiac sensitivity.'],
        ['Serum digoxin if indicated', 'Check when toxicity, adherence, accumulation or a significant interaction is suspected. Interpret the result against the time since the last dose.'],
      ],
      [
        ['Toxicity signs', 'New nausea with vision changes, confusion, palpitations or a very slow pulse warrants prompt assessment.'],
        ['Medicine changes', 'Check new prescriptions and non-prescription medicines. Dehydration or a change in kidney function can also increase toxicity risk.'],
      ],
    ),
    'Funny current inhibitors': practicePair(
      [
        ['Resting pulse and rhythm', 'Serial heart rate measurements assess effect. Assess for new irregular pulse or atrial fibrillation, especially if palpitations or symptoms develop.'],
        ['Clinical response', 'Follow angina or heart failure symptoms and check for dizziness, fatigue or visual disturbance.'],
      ],
      [
        ['Visual brightness', 'Transient flashes or brightness can occur. Discuss safety during sudden light changes, including night driving where applicable.'],
        ['Slow or irregular heartbeat', 'Discuss faintness, a markedly slow pulse or new palpitations. Check interacting medicines before adding them.'],
      ],
    ),
    'Alpha-1 blockers': practicePair(
      [
        ['Sitting and standing blood pressure', 'Check postural responses and dizziness, particularly after starting or changing treatment.'],
        ['Falls and faintness', 'Ask about falls, near-fainting or fainting to assess tolerance.'],
      ],
      [
        ['Postural symptoms', 'Stand slowly and sit or lie down if faint. Explain why symptoms can be more marked after starting or changing therapy.'],
        ['Other vasodilators', 'Check other blood pressure-lowering medicines and alcohol-related dizziness.'],
      ],
    ),
    'Direct vasodilators': practicePair(
      [
        ['Blood pressure, pulse and fluid status', 'Follow blood pressure response and monitor for reflex tachycardia or fluid retention.'],
        ['Long-term safety', 'Review unexplained fever, joint pain or rash. Longer-term hydralazine treatment may require blood tests under the product guidance.'],
      ],
      [
        ['Palpitations, swelling or dizziness', 'Discuss troublesome symptoms or rapidly increasing swelling, which can affect safe use.'],
        ['Lupus-like symptoms', 'New persistent joint pain, fever or rash during hydralazine use warrants medical review.'],
      ],
    ),
    'Organic nitrates': practicePair(
      [
        ['Angina pattern', 'Check frequency, severity, triggers and use of rapid-acting relief. A changing pattern may require urgent reassessment.'],
        ['Blood pressure and symptoms', 'Review dizziness, orthostatic symptoms and headaches. Assess tolerance if preventive benefit declines.'],
      ],
      [
        ['Emergency chest pain plan', 'Know the prescribed angina action plan and when it calls for emergency help, particularly for severe, worsening or persistent pain.'],
        ['Interactions and dizziness', 'Sildenafil, tadalafil and other PDE5 inhibitors, and riociguat, can combine with nitrates to cause severe hypotension. Check these medicines with the care team.'],
      ],
    ),
    'Cyclo-oxygenase antiplatelets': practicePair(
      [
        ['Bleeding and tolerability', 'Ask about bruising, persistent gastrointestinal symptoms and possible blood loss. Check haemoglobin when bleeding or anaemia is suspected.'],
        ['Reason for therapy', 'Review current indication and concurrent antithrombotics. Platelet function testing is rarely needed for routine low-dose aspirin follow-up.'],
      ],
      [
        ['Bleeding warning signs', 'Black tarry stool, vomiting blood or persistent heavy bleeding warrants urgent assessment.'],
        ['Duplicate products', 'Check non-prescription products for aspirin or NSAIDs. Tell procedure providers about antiplatelet use and follow their plan for any interruption.'],
      ],
    ),
    'P2Y12 inhibitors': practicePair(
      [
        ['Bleeding and full blood count if indicated', 'Review bruising or bleeding and investigate falling haemoglobin or unexplained symptoms when appropriate.'],
        ['Adherence and treatment plan', 'Confirm use and intended duration, particularly after coronary stenting. Routine platelet function testing is rarely needed.'],
      ],
      [
        ['After a coronary stent', 'Missed doses or unplanned interruption can increase thrombosis risk. Confirm the plan before surgery or dental work.'],
        ['Serious bleeding', 'Persistent heavy bleeding or blood in vomit or stool warrants urgent assessment. Check before adding non-prescription NSAIDs.'],
      ],
    ),
    'Other antiplatelets': practicePair(
      [
        ['Bleeding and tolerability', 'Assess bruising, signs of blood loss, dizziness or headache. Check haemoglobin when bleeding is suspected.'],
        ['Formulation and adherence', 'Confirm whether the medicine already contains aspirin to detect unintended duplication.'],
      ],
      [
        ['Combination products', 'Identify both components before adding pain or cold products containing aspirin or other NSAIDs.'],
        ['Bleeding and persistent headache', 'Review troublesome headache or dizziness. Heavy bleeding or black tarry stool warrants urgent assessment.'],
      ],
    ),
    'Vitamin K antagonists': practicePair(
      [
        ['INR against the indication-specific target', 'Check regularly and more often after significant medicine, diet or health changes. INR guides assessment of warfarin effect.'],
        ['Evidence of bleeding or thrombosis', 'Assess symptoms, adherence and factor in current medicines, illness and changes in vitamin K intake when interpreting INR.'],
      ],
      [
        ['INR and consistency', 'Keep INR appointments. Maintain a reasonably consistent intake of vitamin K-containing foods and discuss major changes rather than avoiding these foods entirely.'],
        ['Bleeding, injuries and other medicines', 'Serious bleeding or significant head injury requires urgent assessment. Check new prescriptions, non-prescription medicines and supplements first.'],
      ],
    ),
    'Direct factor Xa inhibitors': practicePair(
      [
        ['Kidney function, full blood count and liver function', 'Review baseline and periodic results, and when health changes. Apply the renal assessment specified in the Australian Product Information for the indication.'],
        ['Bleeding, adherence and interactions', 'Ask about symptoms and missed doses. INR does not measure the routine anticoagulant effect of these medicines.'],
      ],
      [
        ['Daily use and procedures', 'Confirm the product-specific missed-dose instructions. Tell the treating team before surgery or dental procedures so they can plan any interruption.'],
        ['Serious bleeding or head injury', 'Urgent assessment is needed for signs such as heavy bleeding, blood in vomit or black tarry stool, or after significant head injury. Check new NSAID or antiplatelet use.'],
      ],
    ),
    'Direct thrombin inhibitors': practicePair(
      [
        ['Renal function and full blood count', 'Dabigatran depends heavily on renal clearance. Review at baseline and periodically, especially during illness or possible renal deterioration.'],
        ['Bleeding and adherence', 'Review symptoms and interacting medicines. INR is unsuitable for routine assessment of dabigatran effect.'],
      ],
      [
        ['Capsule and storage', 'Keep the capsules in the original blister or bottle as directed and swallow them whole. Opening the capsule increases drug exposure.'],
        ['Urgent bleeding symptoms', 'Heavy bleeding, blood in vomit or black tarry stool, and significant head injury require urgent assessment. Tell procedure providers about dabigatran use.'],
      ],
    ),
    Heparins: practicePair(
      [
        ['Bleeding and blood count', 'Follow signs of bleeding and haemoglobin. A platelet fall or new thrombosis can signal heparin-induced thrombocytopenia.'],
        ['Kidney function', 'Renal handling matters particularly for enoxaparin, which can accumulate when clearance falls.'],
      ],
      [
        ['Bleeding and procedures', 'Check symptoms of abnormal bleeding and tell the treating team before invasive or spinal procedures.'],
        ['Unexpected clot or platelet change', 'Recall why suspected heparin-induced thrombocytopenia needs prompt review even though the platelet count falls.'],
      ],
    ),
    'Class Ic antiarrhythmics': practicePair(
      [
        ['ECG and rhythm', 'Check for maintenance of sinus rhythm, using ambulatory ECG when appropriate for intermittent symptoms. Follow PR and QRS intervals because QRS widening can indicate excessive sodium-channel blockade.'],
        ['Kidney function and electrolytes', 'Renal impairment can raise flecainide exposure. Consider drug levels with impaired clearance, interactions or suspected toxicity.'],
      ],
      [
        ['New arrhythmia symptoms', 'Fainting, a new fast heartbeat or worsening chest symptoms needs prompt assessment.'],
        ['Follow-up', 'Explain the importance of ECG review and why changes to interacting medicines need checking.'],
      ],
    ),
    'Class III antiarrhythmics': practicePair(
      [
        ['ECG and heart rate', 'Follow rhythm, bradycardia and QT interval. QT prolongation can increase the risk of a ventricular arrhythmia.'],
        ['Electrolytes', 'Check potassium and magnesium, particularly with diuretics, vomiting or other causes of depletion.'],
      ],
      [
        ['Fainting or marked palpitations', 'These may signal proarrhythmia and need urgent assessment.'],
        ['Medicine changes', 'Check new QT-prolonging or rate-slowing medicines and keep medicine-specific follow-up appointments.'],
      ],
    ),
    Statins: practicePair(
      [
        ['Lipids and adherence', 'Compare LDL cholesterol with baseline after treatment changes. Review adherence and tolerability before interpreting the response.'],
        ['Liver and muscle safety', 'Check baseline liver enzymes. Creatine kinase (CK) helps assess suspected muscle injury when clinically indicated, rather than as a routine test for everybody.'],
      ],
      [
        ['Muscle symptoms', 'Unexplained pain or weakness warrants review. Severe weakness, pain with dark urine or feeling very unwell needs prompt assessment.'],
        ['Medicine changes', 'Ask before adding interacting medicines, especially certain antibiotics or antifungals. Interaction risk differs between statins.'],
      ],
    ),
    'Cholesterol absorption inhibitors': practicePair(
      [
        ['LDL cholesterol', 'Compare with baseline after treatment changes and check adherence.'],
        ['Liver and muscle symptoms', 'Follow applicable statin guidance when used together. Investigate unexplained muscle symptoms or signs of liver injury.'],
      ],
      [
        ['Separate from bile acid sequestrants', 'Binding in the gut can reduce absorption. Check the product-specific timing plan.'],
        ['Muscle symptoms', 'Discuss new muscle pain, especially when a statin is also used.'],
      ],
    ),
    'PCSK9 monoclonal antibodies': practicePair(
      [
        ['LDL cholesterol and adherence', 'Confirm the LDL response and review whether injection schedules or device problems affect it.'],
        ['Injection and allergy symptoms', 'Assess local reactions and any signs of hypersensitivity.'],
      ],
      [
        ['Device and storage', 'Check the product’s instructions for refrigeration, permitted time out of the fridge, injection technique and sharps disposal.'],
        ['Allergy warning signs', 'Face or throat swelling and difficulty breathing require emergency assessment.'],
      ],
    ),
    Fibrates: practicePair(
      [
        ['Triglycerides and renal function', 'Check lipid response and review kidney function. Fenofibrate can raise creatinine in some people.'],
        ['Muscle and liver symptoms', 'Review liver tests as indicated and assess unexplained muscle pain, particularly alongside a statin. CK is useful when injury is suspected.'],
      ],
      [
        ['Muscle symptoms', 'Unexplained muscle pain, weakness or dark urine warrants review, especially if another lipid-lowering medicine is used.'],
        ['Other medicines', 'Check statins and warfarin with a pharmacist. The risks differ between fibrates.'],
      ],
    ),
    'Bile acid sequestrants': practicePair(
      [
        ['Lipid response, including triglycerides', 'LDL may fall, but triglycerides can rise. Check baseline and response.'],
        ['Constipation and nutrient risk', 'Ask about bowel tolerance and assess fat-soluble vitamin risk when long-term use or poor intake makes it relevant.'],
      ],
      [
        ['Mixing and separation', 'Use the product’s directions to mix the powder and separate it from interacting medicines.'],
        ['Bowel effects', 'Discuss persistent constipation or troublesome abdominal symptoms.'],
      ],
    ),
    'Lipid-modifying omega-3 fatty acids': practicePair(
      [
        ['Triglycerides and formulation', 'Check the response to the actual preparation. EPA and DHA content and effect can vary between products.'],
        ['Bleeding and rhythm symptoms', 'Review unusual bruising with antithrombotics. New persistent palpitations warrant review.'],
      ],
      [
        ['Check the formulation', 'Confirm the amount of EPA or DHA and whether it is an approved prescription or other product. Similar names do not imply equivalent evidence.'],
        ['Check interacting medicines', 'Mention anticoagulants, antiplatelets and new bleeding to the treating team.'],
      ],
    ),
    'Nicotinic acid': practicePair(
      [
        ['Lipids and liver tests', 'Review the lipid response and liver safety for pharmacological-dose products. Formulation and exposure influence hepatotoxicity.'],
        ['Glucose and urate', 'These may rise, so consider risk and symptoms in people with diabetes or gout.'],
      ],
      [
        ['Flushing and product choice', 'Flushing is common. Check the formulation before substituting niacin products, as tolerability and safety can differ.'],
        ['Possible liver injury', 'Persistent nausea, dark urine or jaundice warrants prompt medical review.'],
      ],
    ),
    NSAIDs: practicePair(
      [
        ['Kidney function, blood pressure and fluid status', 'Assess according to risk and duration. Renal impairment and fluid retention are especially relevant with an ACE inhibitor or ARB plus a diuretic.'],
        ['Pain relief and bleeding', 'Review whether ongoing use helps and check for gastrointestinal symptoms or blood loss. Route matters when assessing systemic exposure.'],
      ],
      [
        ['Avoid duplicate NSAID products', 'Check pain and cold medicines for hidden duplicates. Ask a pharmacist before adding an NSAID to a diuretic plus an ACE inhibitor or ARB.'],
        ['Serious symptoms', 'Black tarry stool or blood in vomit needs urgent assessment. Worsening swelling, reduced urine or dehydration also needs review.'],
      ],
    ),
    'Phosphate binders': practicePair(
      [
        ['Phosphate and calcium', 'Review trends together because the calcium load differs by binder. Parathyroid hormone may inform the wider kidney mineral-bone assessment.'],
        ['Medicine schedule and gut tolerance', 'Check whether administration coincides with meals, and review constipation or affected oral medicines.'],
      ],
      [
        ['Meal timing', 'The binder needs to be present with food to bind dietary phosphate. Follow the product’s instructions and the care team’s plan.'],
        ['Other oral medicines', 'Check timing with a pharmacist because absorption can change. Report persistent constipation or severe abdominal symptoms.'],
      ],
    ),
    'Iron replacement': practicePair(
      [
        ['Haemoglobin and iron stores', 'Track response with haemoglobin, ferritin and transferrin saturation as appropriate. Investigate the cause of deficiency and a poor treatment response.'],
        ['Route-specific tolerance', 'Assess gastrointestinal symptoms with oral iron and infusion reactions with intravenous iron.'],
      ],
      [
        ['Oral and intravenous products differ', 'Discuss route-specific expected effects and follow-up. Keep iron products away from children.'],
        ['Follow through on the cause', 'Replacement corrects the deficiency but does not explain its cause, such as blood loss or malabsorption. Ongoing review matters.'],
      ],
    ),
    'Vitamin B12 replacement': practicePair(
      [
        ['Blood count and response', 'Follow improvement in anaemia and review the underlying cause, which determines whether replacement is ongoing.'],
        ['Neurological symptoms', 'Check changes in numbness, gait or cognition where relevant. Neurological recovery can lag behind blood count improvement.'],
      ],
      [
        ['Continue the agreed plan', 'An irreversible absorption problem can require ongoing replacement even after symptoms or blood counts improve.'],
        ['Neurological symptoms', 'Discuss persistent or worsening numbness, unsteadiness or memory changes promptly.'],
      ],
    ),
    'Folate replacement': practicePair(
      [
        ['Blood count and cause', 'Follow haematological response and investigate why folate is low.'],
        ['Vitamin B12 status', 'In unexplained macrocytosis, evaluate B12 deficiency. Blood count improvement with folate can conceal ongoing B12-related neurological harm.'],
      ],
      [
        ['Clarify the purpose', 'Folic acid for folate deficiency, pregnancy planning and methotrexate support can follow different plans. Check the intended schedule.'],
        ['Neurological symptoms', 'Worsening numbness or gait changes warrant review even if the anaemia improves.'],
      ],
    ),
    'Erythropoiesis-stimulating agents': practicePair(
      [
        ['Haemoglobin trend and iron stores', 'Check haemoglobin response and rate of rise. Iron deficiency can blunt the response.'],
        ['Blood pressure and thrombosis', 'Monitor blood pressure and review symptoms of thrombosis or excessive haemoglobin response.'],
      ],
      [
        ['Blood tests and blood pressure', 'Explain why reviews are needed even when tiredness improves. Treatment goals are individual.'],
        ['Urgent symptoms', 'New chest pain, breathlessness, one-sided leg swelling or sudden neurological symptoms warrant urgent assessment.'],
      ],
    ),
    'SV2A ligands': practicePair(
      [
        ['Seizure control and renal function', 'Review seizure frequency and kidney function. Levetiracetam exposure can increase as renal clearance declines.'],
        ['Mood and behaviour', 'Ask about irritability, aggression, significant mood change or daytime sleepiness.'],
      ],
      [
        ['Mood or behaviour changes', 'Discuss substantial new irritability, mood change or behavioural symptoms promptly with the care team.'],
        ['Continuity and alertness', 'Abrupt withdrawal can worsen seizures. Discuss sleepiness and activities that require alertness, including driving rules where applicable.'],
      ],
    ),
    'Sodium channel–acting antiseizure medicines': practicePair(
      [
        ['Seizures and tolerability', 'Review frequency, adherence, dizziness, coordination and rash. Laboratory tests depend on the medicine.'],
        ['Changes in medicines or circumstances', 'Review interactions, formulation changes and pregnancy where applicable. Therapeutic drug monitoring depends on the drug and clinical question.'],
      ],
      [
        ['Rash or mucosal symptoms', 'New rash needs prompt review. Blistering, mouth sores, fever with rash or widespread peeling needs urgent assessment.'],
        ['Prevent missed treatment', 'Unplanned changes or withdrawal can worsen seizures. Ask about changes in other medicines, prescribed products or pregnancy plans.'],
      ],
    ),
    'Antiseizure medicines with multiple targets': practicePair(
      [
        ['Seizures and tolerability', 'Review seizure frequency, adherence, functional impact and the adverse effects most relevant to the specific medicine.'],
        ['Pregnancy safety', 'Check that specialist review and product-specific pregnancy precautions are in place where relevant.'],
      ],
      [
        ['Pregnancy and planning', 'Seek specialist review promptly for pregnancy or pregnancy planning. Abruptly stopping an antiseizure medicine can lead to harm.'],
        ['Change checks', 'Review new prescriptions and non-prescription products for interactions and follow the agreed seizure plan.'],
      ],
    ),
    'Levodopa with a decarboxylase inhibitor': practicePair(
      [
        ['Motor function and wearing off', 'Document when benefit starts and ends and whether dyskinesia occurs, in relation to medicine timing.'],
        ['Blood pressure and neuropsychiatric effects', 'Check for postural symptoms, hallucinations and sleepiness.'],
      ],
      [
        ['Keep a consistent schedule', 'Timing and formulation can affect motor control. Abrupt interruption can cause severe deterioration, so flag a planned hospital stay or fasting early.'],
        ['Food, iron and symptoms', 'Discuss concerns about protein or iron timing with a pharmacist. Take reports of wearing off, involuntary movements or hallucinations seriously.'],
      ],
    ),
    'Dopamine agonists': practicePair(
      [
        ['Motor control and orthostatic symptoms', 'Review motor benefit or off time and measure postural blood pressure when symptoms suggest hypotension.'],
        ['Alertness, cognition and impulse control', 'Ask the person or carer about daytime sleepiness, hallucinations and new compulsive behaviours.'],
      ],
      [
        ['Sudden sleepiness', 'Recognise sleep attacks and discuss driving or other safety-sensitive activities.'],
        ['Behaviour changes', 'Explain why new compulsive spending, gambling or other unusual behaviours warrant prompt review. Discuss medicine changes rather than stopping suddenly.'],
      ],
    ),
    'MAO-B inhibitors': practicePair(
      [
        ['Off time and dopaminergic effects', 'Review motor benefit and monitor dyskinesia, hallucinations, sleep or postural symptoms.'],
        ['Medicine changes', 'Check serotonergic medicines, opioids and cough or cold treatments because interaction risks vary by product.'],
      ],
      [
        ['Check new medicines', 'Ask a pharmacist about decongestants, cough medicines, antidepressants and opioids before use. Some combinations are unsafe.'],
        ['Serious interaction symptoms', 'Fever with agitation, confusion, sweating or muscle stiffness after a medicine change warrants urgent assessment.'],
      ],
    ),
    'COMT inhibitors': practicePair(
      [
        ['Wearing off and dyskinesia', 'Track levodopa response and involuntary movements. Extending levodopa exposure can increase both benefit and dyskinesia.'],
        ['Bowel effects and blood pressure', 'Review persistent diarrhoea, weight loss or postural symptoms.'],
      ],
      [
        ['Taken with levodopa', 'Recall why entacapone is taken alongside levodopa and why the agreed schedule matters.'],
        ['Expected and unexpected changes', 'Reddish-brown urine can be harmless. Persistent diarrhoea, dizziness or new involuntary movements warrant review.'],
      ],
    ),
    'Cholinesterase inhibitors': practicePair(
      [
        ['Function and cognition', 'Compare daily function and cognition with baseline and review goals with the person and carer.'],
        ['Pulse, falls and weight', 'Look for slow pulse, fainting, gastrointestinal symptoms and weight loss. Consider ECG when clinically indicated.'],
      ],
      [
        ['Realistic goals', 'Discuss changes in day-to-day function and include a carer in follow-up when appropriate.'],
        ['Fainting, appetite and weight', 'Ask about dizziness, falls, nausea and weight loss. Fainting or marked breathing or alertness changes warrant prompt review.'],
      ],
    ),
    'NMDA receptor antagonists': practicePair(
      [
        ['Cognition and daily function', 'Compare with baseline and review goals with the person and carer.'],
        ['Renal function and tolerance', 'Renal impairment can raise memantine exposure. Check for new dizziness, confusion or constipation.'],
      ],
      [
        ['Balance and confusion', 'Discuss new falls, dizziness or changes in behaviour or thinking with the care team.'],
        ['Check cough and other medicines', 'Some products, such as those containing dextromethorphan, can amplify NMDA-antagonist effects. Ask before adding them.'],
      ],
    ),
    'Nicotine replacement therapy': practicePair(
      [
        ['Cravings, progress and tolerance', 'Review withdrawal symptoms, use of tobacco or other nicotine products, and formulation-specific effects such as irritation.'],
        ['Medicines affected by smoke exposure', 'A change in tobacco smoking can raise concentrations of medicines such as clozapine or olanzapine even with nicotine replacement.'],
      ],
      [
        ['Support and safety', 'Discuss the cessation plan, formulation technique and how to recognise excess nicotine symptoms such as nausea, dizziness or palpitations.'],
        ['Tell the care team about changes in smoking', 'Combustion products in tobacco smoke affect metabolism. Nicotine replacement does not maintain that effect.'],
      ],
    ),
    'Nicotinic receptor partial agonists': practicePair(
      [
        ['Quit progress and tolerance', 'Review tobacco use, cravings, nausea, sleep and unusual behavioural changes.'],
        ['Renal function', 'Assess kidney function if impairment is suspected, because it influences varenicline exposure.'],
      ],
      [
        ['Expected and urgent symptoms', 'Nausea or vivid dreams can occur. Significant new mood or behavioural changes need prompt review.'],
        ['Check other medicines', 'Tell the care team about changing smoke exposure if a medicine such as clozapine or olanzapine is also used.'],
      ],
    ),
    'Other smoking cessation medicines': practicePair(
      [
        ['Quit progress and tolerability', 'Review cravings and tobacco use, sleep, mood and medicine adherence.'],
        ['Blood pressure', 'Review blood pressure, especially with other therapies that can raise it.'],
      ],
      [
        ['Check duplicate ingredients', 'Medicines with bupropion may be marketed for different purposes. Unplanned duplication or interacting medicines can increase seizure risk.'],
        ['Sleep, mood or seizure symptoms', 'Discuss troublesome insomnia or significant mood changes. A seizure requires urgent assessment.'],
      ],
    ),
    'GLP-1 receptor agonists': practicePair(
      [
        ['Treatment response', 'Follow the measure relevant to the indication, such as HbA1c for diabetes, alongside tolerability and overall health goals.'],
        ['Hydration and glucose safety', 'Persistent vomiting or diarrhoea can cause dehydration and kidney problems. Hypoglycaemia risk rises with insulin or a sulfonylurea.'],
      ],
      [
        ['Anaesthesia and deep sedation', 'Tell the procedure team about use because delayed gastric emptying can increase the risk of aspirating stomach contents.'],
        ['Red flags', 'Persistent severe abdominal pain, with or without vomiting, needs urgent assessment. Sudden vision loss also needs urgent assessment.'],
        ['Formulation', 'Check the exact product and device directions. Different formulations have different administration instructions.'],
      ],
    ),
    'Opioid antagonist and NDRI combinations': practicePair(
      [
        ['Blood pressure and pulse', 'Assess before and during treatment because bupropion can raise both.'],
        ['Tolerance and review of benefit', 'Review nausea, sleep, mood and whether the treatment is meeting clinical goals.'],
      ],
      [
        ['Opioid medicines', 'Tell the care team before a procedure or if an opioid is being considered. Naltrexone can block analgesia or trigger withdrawal in someone who is opioid-dependent.'],
        ['Duplicate bupropion and warning signs', 'Check product ingredients and medicines that lower seizure threshold. A seizure requires urgent assessment.'],
      ],
    ),
    'Gastrointestinal lipase inhibitors': practicePair(
      [
        ['Gastrointestinal tolerance and response', 'Review stool changes and tolerability alongside the clinical goal.'],
        ['Nutrients and interacting medicines', 'Assess fat-soluble vitamin status or follow interacting therapies when appropriate, such as INR with warfarin.'],
      ],
      [
        ['Gastrointestinal effects', 'Oily stool and urgency can follow fat malabsorption. Persistent or severe gastrointestinal symptoms need assessment.'],
        ['Check interacting products', 'Review vitamin supplementation and medicine timing with a pharmacist, particularly for warfarin, levothyroxine or ciclosporin.'],
      ],
    ),
    'Sympathomimetic appetite suppressants': practicePair(
      [
        ['Blood pressure and pulse', 'Monitor stimulant effects before and during treatment, and reassess palpitations or elevated pressure.'],
        ['Tolerability and review plan', 'Ask about sleep, anxiety and clinical response during the planned short course.'],
      ],
      [
        ['Safety review', 'Discuss new palpitations, chest pain, breathlessness or fainting. New chest pain or serious shortness of breath warrants urgent assessment.'],
        ['Avoid stimulant combinations', 'Check other stimulant products or decongestants with a pharmacist. Use only as part of the supervised plan.'],
      ],
    ),
    Emollients: practicePair(
      [
        ['Skin barrier and flare control', 'Review dryness, itching, cracks and tolerance. Increasing pain, spreading redness or oozing can suggest infection.'],
      ],
      [
        ['Product application', 'Check practical application and how to layer with other topical products. Ointments, creams and lotions feel and behave differently.'],
        ['Fire safety', 'Emollient residue on clothing or bedding can increase flammability. Keep treated fabrics away from flames and other ignition sources.'],
      ],
    ),
    'Topical corticosteroids': practicePair(
      [
        ['Local response and skin changes', 'Review redness and itching, and check for thinning or worsening symptoms with prolonged, potent or large-area use.'],
        ['Site, duration and potency', 'Review skin area, age, occlusion and product strength. These affect exposure and risk.'],
      ],
      [
        ['Strength and application site', 'Check the prescribed site, product strength, amount and duration. The face, folds and eyelids can be especially sensitive.'],
        ['Review worsening symptoms', 'Spreading, painful or oozing lesions can indicate infection or another diagnosis and warrant review.'],
      ],
    ),
    'Topical antifungals': practicePair(
      [
        ['Local response and irritation', 'Check improvement at the treated site and assess redness, stinging or contact dermatitis.'],
        ['Investigate a poor response', 'Consider inconsistent use, reinfection or an alternative diagnosis. Scalp or nail infection needs a different assessment.'],
      ],
      [
        ['Match product and route to the site', 'Check the labelled duration, application area and route. Skin products differ from oral and vaginal formulations.'],
        ['Follow-up', 'Seek review for spreading infection, significant irritation or lack of improvement after appropriate use.'],
      ],
    ),
    'Topical acne treatments': practicePair(
      [
        ['Lesions, tolerance and response over time', 'Review progress over weeks and check irritation that may prevent consistent use.'],
        ['Referral considerations', 'Assess painful nodules, scarring or distress, which can indicate a need for escalation.'],
      ],
      [
        ['Manage local irritation', 'Discuss the product directions and avoid applying multiple irritating products without checking with a pharmacist. Protect sensitive areas such as eyes and lips.'],
        ['Set expectations', 'Benefit takes time. Severe irritation, scarring or worsening painful lesions warrants review.'],
      ],
    ),
  },
  medicines: {
    Fondaparinux: {
      7: { priority: [
        ['Renal function and blood counts', 'Review renal function because clearance is mainly renal. Consider haemoglobin, platelet counts and signs of overt or occult bleeding.'],
        ['Choosing the right test', 'INR and aPTT do not reliably quantify the effect. If specialist testing is needed, use an anti-Xa assay calibrated for fondaparinux.'],
      ] },
      9: { priority: [
        ['Bleeding and medicine checks', 'Recall why unexpected bleeding, black stools and significant unexplained bruising matter, and why a pharmacist should check over-the-counter pain medicines.'],
        ['Procedures and injections', 'Recall why to tell clinicians about anticoagulant use before procedures. If home injections are prescribed, teaching and sharps disposal are part of counselling.'],
      ] },
    },
    Propranolol: {
      9: { priority: [['Wheeze and bronchodilator response', 'Because propranolol also blocks beta₂ receptors, it can worsen bronchospasm and blunt the effect of some inhaled reliever medicines. New wheeze warrants prompt review.']] },
    },
    Nifedipine: {
      9: { priority: [['Extended-release tablets', 'Confirm the exact product and its directions. Some osmotic-release tablets leave an empty shell in the stool, which is expected.']] },
    },
    Verapamil: {
      7: { priority: [['Constipation and conduction', 'Ask about troublesome constipation and review ECG if symptoms or interacting rate-slowing medicines raise concern about heart block.']] },
    },
    Spironolactone: {
      9: { priority: [['Hormone-related effects', 'Breast tenderness, enlargement or menstrual changes can occur. Discuss these rather than assuming they are part of heart failure.']] },
    },
    'Glyceryl trinitrate': {
      9: { priority: [['Identify the rapid-acting product', 'Distinguish sublingual tablets or spray used for rapid relief from a preventive patch. Check the product’s technique, expiry and storage instructions.']] },
    },
    'Isosorbide mononitrate': {
      9: { priority: [['Prevention and rapid relief serve different roles', 'This is a preventive nitrate. Follow the separate rapid-relief and emergency action plan for acute chest pain.']] },
    },
    Ticagrelor: {
      7: { priority: [['New breathlessness', 'Ticagrelor can cause dyspnoea. Assess severity and consider cardiac or pulmonary causes before attributing it to the medicine.']] },
    },
    Warfarin: {
      7: { more: [['Unexpected INR change', 'Review missed doses, antibiotics or other medicine changes, altered diet, alcohol and acute illness when interpreting an unexpected result.']] },
    },
    Apixaban: {
      7: { priority: [['Indication-specific renal review', 'The rules for atrial fibrillation and venous thromboembolism differ. In atrial fibrillation, serum creatinine, body weight and age may need to be considered together.']] },
    },
    Rivaroxaban: {
      7: { priority: [['Creatinine clearance', 'Australian guidance uses Cockcroft–Gault creatinine clearance when applying renal criteria to rivaroxaban. Creatinine alone can miss changes in clearance.']] },
      9: { priority: [['Food and tablet strength', 'The Australian Product Information specifies that the 15 mg and 20 mg tablets are taken with food to support absorption. Check the dispensed strength.']] },
    },
    Dabigatran: {
      7: { more: [['Specialist coagulation tests', 'An emergency can require a calibrated dabigatran assay or other appropriate testing. Time since the last dose and kidney function affect interpretation.']] },
    },
    'Unfractionated heparin': {
      7: { priority: [['Therapeutic IV infusion', 'Check aPTT or heparin-calibrated anti-Xa according to the local protocol. These tests serve a different purpose from the platelet count used to assess HIT.']] },
    },
    Enoxaparin: {
      7: { priority: [['Anti-Xa only in selected cases', 'Routine level monitoring is usually unnecessary. Specialist teams may consider it in renal impairment, extremes of body weight or other high-risk settings.']] },
      9: { priority: [['Subcutaneous injection when prescribed', 'Where home treatment is planned, check the supplied syringe instructions, injection teaching and sharps disposal. Report unusually large or painful bruises.']] },
    },
    Amiodarone: {
      7: { priority: [
        ['Thyroid and liver tests', 'Check at baseline and periodically. Thyroid effects can arise after the medicine is stopped because it persists in tissues.'],
        ['Pulmonary symptoms', 'A new cough or unexplained breathlessness warrants assessment for lung toxicity. Baseline and follow-up lung assessment are guided by the clinical plan and Product Information.'],
      ] },
      9: { priority: [['New breathing or vision problems', 'A persistent new cough, worsening breathlessness or new significant vision problems warrants prompt medical review. Sun protection matters because photosensitivity can occur.']] },
    },
    Sotalol: {
      7: { priority: [
        ['Renal function and QTc', 'Check renal function and QTc before and during treatment changes. Reduced renal clearance can raise sotalol exposure and increase torsades risk.'],
        ['Heart rate, potassium and magnesium', 'Bradycardia and low potassium or magnesium further increase torsades risk.'],
      ], replace: true },
    },
    Fenofibrate: {
      7: { priority: [['Creatinine response', 'A rise in creatinine can occur during therapy. Check the renal trend and product-specific recommendations before interpreting a result.']] },
    },
    'Ferric carboxymaltose': {
      7: { priority: [
        ['Infusion reaction observation', 'Monitor during and after administration because serious hypersensitivity can occur. Follow the infusion service protocol.'],
        ['Phosphate in higher-risk or repeat treatment', 'Assess risk factors and check phosphate as indicated, especially with repeat treatment or prolonged exposure.'],
      ] },
      9: { priority: [['Delayed low phosphate symptoms', 'New or persistent fatigue, muscle weakness or bone pain after treatment can reflect hypophosphataemia and warrants follow-up.']] },
    },
    'Ferrous sulfate': {
      7: { priority: [['Poor response to oral iron', 'Check adherence, gastrointestinal intolerance, interacting medicines, impaired absorption and ongoing blood loss.']] },
      9: { priority: [
        ['Oral absorption and tolerability', 'Review gastrointestinal effects and possible spacing from interacting medicines, such as levothyroxine or certain antibiotics.'],
        ['Dark stools versus bleeding', 'Oral iron can darken stools. A sticky tar-like stool or bleeding symptoms such as faintness still warrant assessment.'],
      ] },
    },
    Carbamazepine: {
      7: { priority: [
        ['Full blood count, liver function and sodium', 'Review baseline and follow-up testing as indicated to detect blood abnormalities, hepatic injury or hyponatraemia.'],
        ['Levels when they answer a clinical question', 'Consider drug levels for suspected toxicity, poor control, adherence concerns or significant interactions. Autoinduction and changes to other medicines can shift exposure.'],
      ] },
      9: { priority: [['Blood or liver warning signs', 'Fever with sore throat or unexplained bruising warrants prompt assessment. Discuss jaundice, significant new rash or blistering urgently.']] },
    },
    Lamotrigine: {
      9: { priority: [
        ['New rash', 'Contact the care team promptly, particularly early in therapy or after a dose change. Fever, blistering, mouth sores or extensive skin involvement needs urgent assessment.'],
        ['Restarting after an interruption', 'The safe restart can require a different titration plan. Contact the prescriber or pharmacist before restarting after several missed doses.'],
      ], replace: true },
    },
    Phenytoin: {
      7: { priority: [
        ['Phenytoin concentrations when indicated', 'Small dose changes can cause disproportionately large concentration shifts. Interpret total levels with albumin and renal function, and consider free levels when binding is altered.'],
        ['Toxicity clues', 'Nystagmus, unsteadiness, slurred speech or marked sleepiness can signal excess exposure.'],
      ] },
      9: { priority: [['Formulation consistency and oral health', 'Check formulation changes with a pharmacist. Gum enlargement can occur, so discuss dental care and report troublesome changes.']] },
    },
    'Sodium valproate': {
      7: { priority: [
        ['Liver tests and blood count', 'Check hepatic function and platelets as indicated, particularly early in treatment, and investigate unexplained bruising or symptoms of liver injury.'],
        ['Unexplained lethargy or confusion', 'Consider hyperammonaemia when there is an unexplained change in alertness, especially with topiramate. Testing is guided by symptoms.'],
      ] },
      9: { priority: [['Possible pancreatitis or liver injury', 'Severe persistent abdominal pain, vomiting, jaundice or unusual lethargy needs urgent assessment. Discuss reproductive safety with the treating specialist.']] },
    },
    Topiramate: {
      7: { priority: [
        ['Bicarbonate and kidney risk', 'Consider serum bicarbonate when risk factors or symptoms such as unexplained fatigue or rapid breathing suggest metabolic acidosis. Assess kidney function and stone risk.'],
        ['Cognition and tolerability', 'Ask about word-finding difficulty, concentration or mood changes that affect daily function.'],
      ] },
      9: { priority: [['Sudden visual symptoms', 'New blurred vision or eye pain needs urgent assessment because acute angle closure can occur. Discuss pregnancy or pregnancy planning promptly with the specialist.']] },
    },
    Rotigotine: {
      9: { priority: [
        ['Patch and external heat', 'Check patch site rotation and removal of the old patch. Keep the patch away from external heat and review persistent or spreading skin reactions.'],
        ['MRI or cardioversion', 'Tell the procedure team about the patch. Its aluminium-containing backing can cause burns, so removal is required before MRI or cardioversion.'],
      ] },
    },
    Rivastigmine: {
      9: { priority: [['Patch formulations', 'Confirm the old patch is removed before applying a new one. Site rotation and the correct patch strength matter. Patch stacking can cause overdose.']] },
    },
    Donepezil: {
      7: { priority: [['Heart rhythm risk', 'Consider ECG for people with relevant conduction or QT risks, interacting medicines or symptoms such as fainting.']] },
    },
    'Nicotine patch': {
      9: { priority: [['Patch handling', 'Check the labelled wearing period, site rotation and safe disposal. Used patches still contain nicotine and should be kept away from children and pets.']] },
    },
    'Nicotine gum': {
      9: { priority: [['Gum technique', 'Check product-specific chew-and-park instructions. Rapid chewing can increase swallowed nicotine and stomach symptoms.']] },
    },
    'Nicotine lozenge': {
      9: { priority: [['Lozenge technique', 'Check the label for slow dissolution in the mouth and food or drink restrictions. Chewing or swallowing it whole changes absorption.']] },
    },
    Semaglutide: {
      7: { priority: [['Pre-existing diabetic retinopathy', 'Ensure appropriate eye follow-up where relevant. Rapid glucose improvement can temporarily worsen retinopathy in some people with diabetes.']] },
    },
    'Calcium carbonate': {
      7: { priority: [['Calcium load', 'This binder contains calcium. Interpret serum calcium alongside phosphate and other calcium or vitamin D products.']] },
    },
    Sevelamer: {
      9: { priority: [['Formulation and swallowing', 'Check the exact formulation and discuss swallowing difficulty, persistent constipation or severe abdominal symptoms.']] },
    },
    Adapalene: {
      9: { priority: [['Pregnancy and sun exposure', 'Pregnancy or pregnancy planning warrants product-specific review for this topical retinoid. Follow the product advice on avoiding excessive sun exposure.']] },
    },
    'Benzoyl peroxide': {
      9: { priority: [['Bleaching', 'Warn about contact with hair or dyed fabrics. This effect is separate from skin irritation.']] },
    },
  },
  references: {
    Prednisolone: ['Australia and New Zealand consensus on autoimmune haemolytic anaemia', 'https://pubmed.ncbi.nlm.nih.gov/43000214/'],
    Rituximab: ['Australia and New Zealand adult ITP consensus', 'https://www.mja.com.au/journal/2022/216/1/consensus-guidelines-management-adult-immune-thrombocytopenia-australia-and-new'],
    Fondaparinux: ['Queensland Health specialist HIT guideline', 'https://www.health.qld.gov.au/__data/assets/pdf_file/0035/1178486/hit-guideline.pdf'],
    Bivalirudin: ['Australian and New Zealand HIT consensus', 'https://www.mja.com.au/journal/2019/210/11/diagnosis-and-management-heparin-induced-thrombocytopenia-consensus-statement'],
    Tenecteplase: ['Australian Product Information for Metalyse (myocardial infarction presentation)', 'https://www.tga.gov.au/resources/artg/75013'],
    'Sacubitril/valsartan': ['Australian Product Information for Entresto', 'https://www.safetyandquality.gov.au/medicine-finder/entresto'],
    Empagliflozin: ['TGA safety update on SGLT2 inhibitors and ketoacidosis', 'https://www.tga.gov.au/safety/safety-monitoring-and-information/safety-alerts/sodium-glucose-co-transporter-2-inhibitors'],
    Dapagliflozin: ['TGA safety update on SGLT2 inhibitors and ketoacidosis', 'https://www.tga.gov.au/safety/safety-monitoring-and-information/safety-alerts/sodium-glucose-co-transporter-2-inhibitors'],
    Digoxin: ['Australian Product Information for Sigmaxin', 'https://www.safetyandquality.gov.au/medicine-finder/sigmaxin-tablets'],
    Ivabradine: ['TGA product entry and Product Information for Coralan', 'https://www.tga.gov.au/resources/artg/107297'],
    'Glyceryl trinitrate': ['Australian Product Information for Nitrolingual', 'https://www.safetyandquality.gov.au/medicine-finder/nitrolingual-pumpspray'],
    Warfarin: ['Queensland Health community warfarin guideline', 'https://www.health.qld.gov.au/__data/assets/pdf_file/0023/1326236/warfarin-revised-community-guideline.pdf'],
    Apixaban: ['Australian Product Information for Eliquis', 'https://www.safetyandquality.gov.au/medicine-finder/eliquis'],
    Rivaroxaban: ['Australian Product Information for Xarelto', 'https://www.safetyandquality.gov.au/medicine-finder/xarelto'],
    Dabigatran: ['Australian Product Information for Pradaxa', 'https://www.safetyandquality.gov.au/medicine-finder/pradaxa'],
    'Unfractionated heparin': ['Queensland Health anticoagulant monitoring guideline', 'https://www.health.qld.gov.au/__data/assets/pdf_file/0015/1152213/statewide-anticoagulant-guideline.pdf'],
    Enoxaparin: ['Queensland Health anticoagulant monitoring guideline', 'https://www.health.qld.gov.au/__data/assets/pdf_file/0015/1152213/statewide-anticoagulant-guideline.pdf'],
    Flecainide: ['TGA product entry and Product Information for flecainide', 'https://www.tga.gov.au/resources/artg/232474'],
    Amiodarone: ['Australian Product Information for amiodarone', 'https://www.safetyandquality.gov.au/medicine-finder/amiodarone-sandoz'],
    Sotalol: ['Australian Product Information for sotalol', 'https://www.safetyandquality.gov.au/medicine-finder/apx-sotalol'],
    'Ferric carboxymaltose': ['TGA safety update on ferric carboxymaltose and low phosphate', 'https://www.tga.gov.au/news/safety-updates/ferric-carboxymaltose-and-low-blood-phosphorous'],
    'Epoetin alfa': ['Australian Product Information for Eprex', 'https://innovativemedicine.jnj.com/australia/download/eprex-pi.pdf'],
    Carbamazepine: ['Australian Product Information for Tegretol', 'https://www.safetyandquality.gov.au/medicine-finder/tegretol'],
    Lamotrigine: ['Australian Product Information for Lamictal', 'https://www.safetyandquality.gov.au/medicine-finder/lamictal'],
    Phenytoin: ['Australian Product Information for Dilantin', 'https://www.safetyandquality.gov.au/medicine-finder/dilantin'],
    'Sodium valproate': ['Australian Product Information for Epilim', 'https://www.safetyandquality.gov.au/medicine-finder/epilim'],
    Topiramate: ['Australian Product Information for Topamax', 'https://innovativemedicine.jnj.com/australia/download/topamax-pi.pdf'],
    Rotigotine: ['Australian product documents for Neupro', 'https://ucbaustralia.com.au/product/neupro'],
    Rivastigmine: ['TGA product entry and Product Information for Exelon patch', 'https://www.tga.gov.au/resources/artg/133428'],
    Donepezil: ['TGA safety update on donepezil and cardiac conduction', 'https://www.tga.gov.au/news/safety-updates/donepezil-and-cardiac-conduction-disorders'],
    'Nicotine patch': ['Queensland Health nicotine withdrawal guidance', 'https://www.health.qld.gov.au/__data/assets/pdf_file/0033/1427766/smoking-pathway-interactive.pdf'],
    'Nicotine gum': ['Queensland Health nicotine withdrawal guidance', 'https://www.health.qld.gov.au/__data/assets/pdf_file/0033/1427766/smoking-pathway-interactive.pdf'],
    'Nicotine lozenge': ['Queensland Health nicotine withdrawal guidance', 'https://www.health.qld.gov.au/__data/assets/pdf_file/0033/1427766/smoking-pathway-interactive.pdf'],
    Liraglutide: ['TGA safety update on GLP-1 medicines and anaesthesia', 'https://www.tga.gov.au/news/safety-updates/medicines-containing-glp-1-and-dual-gipglp-1-receptor-agonists'],
    Semaglutide: ['Australian Product Information for Wegovy', 'https://www.safetyandquality.gov.au/medicine-finder/wegovy-tablet'],
    Adapalene: ['Australian Product Information for Differin', 'https://www.galderma.com/au/sites/default/files/DifferinGel_AU_PI.pdf'],
    'Benzoyl peroxide': ['Australian Product Information for Epiduo combination gel', 'https://www.safetyandquality.gov.au/medicine-finder/epiduo'],
  },
};
