import { readFileSync } from 'node:fs';
import { createStudyCatalog } from './catalog.mjs';
import { blindSchema, checkPaperIndependence, reportSchema, studyRecord, validateBlind, validatedStudy } from './evidence.mjs';
import { paperCount } from './scoring.mjs';
import { fingerprint, parseRecord } from './infra.mjs';

const [command, caseFile, evidenceFile, resultFile, ...extra] = process.argv.slice(2);
const print = (value) => console.log(JSON.stringify(value, null, 2));
try {
  if (!caseFile || !evidenceFile || extra.length ||
      !((command === 'prepare' && !resultFile) || (['critique', 'check'].includes(command) && resultFile))) {
    throw new Error('Usage: node study/review.mjs prepare CASE EVIDENCE | critique CASE EVIDENCE BLIND | check CASE EVIDENCE REPORT');
  }
  const caseBytes = readFileSync(caseFile);
  const evidenceBytes = readFileSync(evidenceFile);
  const catalog = createStudyCatalog();
  const record = studyRecord(caseBytes, evidenceBytes, catalog);
  const { caseData, evidence, caseSha256, evidenceSha256 } = record;
  if (command === 'prepare' && (caseData.familyId || paperCount(caseData) > 1)) {
    checkPaperIndependence(caseData, record.course);
  }
  const metadata = { caseSha256, evidenceSha256, evidence, catalog: catalog[caseData.courseId] };
  if (command === 'prepare') {
    const hideKey = ({ id, type, prompt, marks, count, choices, options }) => ({ id, type, prompt, marks, count, choices, options });
    print({
      phase: 'blind',
      instructions: 'Use a fresh independent AI context. Derive every acceptable option set based on the case and verified sources. Refer to the provided choice IDs, and include the actual verifier ID and run ID. Return JSON only.',
      ...metadata,
      caseData: { ...caseData, sections: caseData.sections.map(({ scenario, questions, alternatives }) => ({
        scenario, questions: questions.map(hideKey), alternatives: alternatives?.map((set) => set.map(hideKey)),
      })) },
      schema: blindSchema,
    });
  } else if (command === 'critique') {
    const blind = parseRecord(readFileSync(resultFile));
    validateBlind(record, blind);
    print({
      phase: 'critique',
      instructions: 'Continue the same independent verifier run and retain the blind answers. Verify the clinical content, primary sources, reasonable alternatives and every marking point. Assess referral and escalation for the scenario. If escalation is not indicated, explain why in the referral check. Only indications, contraindications and interactions can be marked not-applicable. Flag cues, implausible distractors, repetition, and prompts whose answer could be inferred without the relevant scenario. Report every unresolved finding. For a rotating case, include the actual two independent reviews, one clinical and one on question quality, only once each scored at least 9/10. Preserve both reviewers’ identities and runs. Never invent a score. Return JSON only.',
      ...metadata, caseData, blind, schema: reportSchema,
    });
  } else {
    const reportBytes = readFileSync(resultFile);
    validatedStudy(record, parseRecord(reportBytes));
    print({ id: caseData.id, revision: caseData.revision, caseSha256, evidenceSha256, reportSha256: fingerprint(reportBytes) });
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
