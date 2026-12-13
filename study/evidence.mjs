import { Validator } from '@cfworker/json-schema';
import { checkNames, date, fingerprint, id, list, object, oneOf, parseRecord, text, validDate, validateShape } from './infra.mjs';
import { validateStudyCase } from './schema.mjs';
import { allQuestions, paperCount, questionOptions, takePaper } from './scoring.mjs';

const australianHosts = [
  'tga.gov.au', 'health.gov.au', 'safetyandquality.gov.au', 'healthdirect.gov.au',
  'tg.org.au', 'amh.net.au', 'psa.org.au', 'racgp.org.au', 'health.qld.gov.au',
  'heartfoundation.org.au', 'mja.com.au', 'cvdcheck.org.au', 'kidney.org.au', 'lifeblood.com.au',
  'asthmahandbook.org.au', 'copdx.org.au', 'hepcguidelines.org.au', 'rch.org.au', 'health.nsw.gov.au', 'qld.gov.au', 'medsinfo.com.au',
  'parkinsons.org.au', 'allergy.org.au', 'ctsurg.com.au', 'ranzcog.edu.au', 'health.vic.gov.au', 'digitalhealth.gov.au',
];
const version = { const: 1 };
const hash = { type: 'string', pattern: '^[a-f0-9]{64}$' };
const url = { type: 'string', maxLength: 2048, pattern: '^https://' };
const source = object({
  id, type: oneOf('course', 'clinical'), title: text(250), edition: text(160), locator: text(350),
  url: { anyOf: [url, { type: 'null' }] }, verifiedOn: date, notes: text(1800),
});
const evidenceSchema = object({
  schemaVersion: version, courseId: id, topicId: id, checkedBy: text(160),
  courseExpectation: text(700), clinicalPractice: text(700),
  sources: list(source, 12, 2),
});
const identity = {
  schemaVersion: version, caseSha256: hash, evidenceSha256: hash,
  verifierId: text(160), runId: text(200),
};
export const blindSchema = object({
  ...identity,
  answers: list(object({ questionId: id, choices: list(list(id, 4, 1), 12), reasoning: text(850) }), 32),
});
const result = object({ verdict: oneOf('pass', 'fail', 'not-applicable'), reasoning: text(1000) });
const rubricReview = object({
  reviewerId: text(160), runId: text(200), score: { type: 'number', minimum: 9, maximum: 10 }, reasoning: text(1200),
});
export const reportSchema = object({
  ...identity, model: text(160), reviewedOn: date, blind: blindSchema,
  checks: object(Object.fromEntries(checkNames.map((name) => [name, result]))),
  findings: list(object({ target: text(160), detail: text(1000) }), 30),
  reviewedQuestions: list(id, 32, 2),
  quality: object({ clinical: rubricReview, questions: rubricReview }),
});
reportSchema.required = reportSchema.required.filter((key) => key !== 'quality');

const evidenceValidator = new Validator(evidenceSchema, '7', false);
const blindValidator = new Validator(blindSchema, '7', false);
const reportValidator = new Validator(reportSchema, '7', false);
const optionalChecks = new Set(['indications', 'contraindications', 'interactions']);
const normalise = (value) => value.trim().toLowerCase();
const brisbaneDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Australia/Brisbane', year: 'numeric', month: '2-digit', day: '2-digit',
});
export const today = () => brisbaneDate.format(new Date());

export function validateEvidence(evidence, courseId, topicId, on = today()) {
  validateShape(evidenceValidator, evidence, 'Study evidence');
  if (evidence.courseId !== courseId || evidence.topicId !== topicId) {
    throw new Error('Choose verified evidence for the selected course and topic.');
  }
  const ids = new Set(evidence.sources.map(({ id }) => id));
  const categories = new Set(evidence.sources.map(({ type }) => type));
  if (ids.size !== evidence.sources.length || categories.size !== 2) throw new Error('Supply distinct course and Australian clinical references.');
  for (const item of evidence.sources) {
    if (!validDate(item.verifiedOn) || item.verifiedOn > on) throw new Error('Invalid source verification date: ' + item.id);
    if (item.type === 'course' && item.url === null) continue;
    if (!item.url) throw new Error('Australian clinical references require an original source URL.');
    const page = new URL(item.url);
    const allowed = item.type === 'clinical' ? australianHosts.some((host) => page.hostname === host || page.hostname.endsWith('.' + host)) :
      page.hostname === 'course-profiles.uq.edu.au' && page.pathname.startsWith('/course-profiles/' + courseId.toUpperCase() + '-') && !page.search;
    if (page.protocol !== 'https:' || page.username || page.password || page.port || !allowed) {
      throw new Error('Unsupported or private source URL: ' + item.id);
    }
  }
  return evidence;
}

export function studyRecord(caseBytes, evidenceBytes, catalog, on = today()) {
  const caseData = parseRecord(caseBytes);
  const evidence = validateEvidence(parseRecord(evidenceBytes), caseData?.courseId, caseData?.topicId, on);
  validateStudyCase(caseData, catalog, evidence.sources.map(({ id }) => id));
  if (caseData.kind !== 'draft') throw new Error('Preview examples are excluded from the validated case bank.');
  if (normalise(evidence.checkedBy) === normalise(caseData.generation.authorId)) {
    throw new Error('Source verification must be separate from case generation.');
  }
  const sources = new Map(evidence.sources.map((item) => [item.id, item]));
  const questions = allQuestions(caseData);
  for (const question of questions) {
    if (new Set(question.sources.map((id) => sources.get(id).type)).size !== 2) {
      throw new Error('Each marking guide needs course and clinical evidence: ' + question.id);
    }
  }
  return { caseData, evidence, questions, course: catalog[caseData.courseId],
    caseSha256: fingerprint(caseBytes), evidenceSha256: fingerprint(evidenceBytes) };
}

function checkIdentity(record, review) {
  if (record.caseSha256 !== review.caseSha256 || record.evidenceSha256 !== review.evidenceSha256) {
    throw new Error('Review is for different case or evidence bytes.');
  }
}

export function validateBlind(record, blind) {
  validateShape(blindValidator, blind, 'Blind study assessment');
  checkIdentity(record, blind);
  if (normalise(blind.verifierId) === normalise(record.caseData.generation.authorId) ||
      normalise(blind.runId) === normalise(record.caseData.generation.runId)) {
    throw new Error('Use a verification run separate from case generation.');
  }
  const selections = record.questions.filter(({ type }) => type !== 'written');
  const entries = new Map(blind.answers.map((entry) => [entry.questionId, entry]));
  if (entries.size !== blind.answers.length || entries.size !== selections.length) throw new Error('Blind review must cover all selection questions.');
  for (const question of selections) {
    const answers = entries.get(question.id);
    const possible = new Set(questionOptions(question, record.course).map(({ id }) => id));
    if (!answers || answers.choices.some((set) => set.length !== question.count || set.some((id) => !possible.has(id)))) {
      throw new Error('Invalid blind choices for ' + question.id);
    }
  }
  return entries;
}

const answerSet = (sets) => sets.map((set) => [...set].sort().join(' ')).sort().join('|');

const comparable = (value) => value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

export function checkPaperIndependence(caseData, course) {
  const seenPrompts = new Set();
  const previousKeys = new Set();
  for (let index = 0; index < paperCount(caseData); index++) {
    const paper = takePaper(caseData, index);
    const questions = allQuestions(paper);
    const answers = new Map();
    const printedOptions = [];
    const paperKeys = new Set();
    for (const question of questions) {
      const prompt = comparable(question.prompt);
      if (seenPrompts.has(prompt)) throw new Error('Alternate papers repeat a question: ' + question.id);
      seenPrompts.add(prompt);
      if (question.type === 'written') {
        const answer = comparable(question.modelAnswer);
        answers.set(question.id, [answer]);
        paperKeys.add(answer);
      } else {
        const credited = new Set(question.accepted.flat());
        const options = questionOptions(question, course);
        answers.set(question.id, options.filter(({ id }) => credited.has(id)).map(({ label }) => comparable(label)));
        if (question.type !== 'medicine-lookup') {
          printedOptions.push([question.id, new Set(options.map(({ label }) => comparable(label)))]);
        }
        if (question.type === 'choice' && question.count === 1 && answers.get(question.id).length === 1) {
          paperKeys.add(answers.get(question.id)[0]);
        }
      }
    }
    for (const [optionQuestion, options] of printedOptions) {
      for (const [answerQuestion, labels] of answers) {
        if (optionQuestion !== answerQuestion && labels.some((label) => options.has(label))) {
          throw new Error('Question ' + optionQuestion + ' exposes an answer to ' + answerQuestion + ' in its options.');
        }
      }
    }
    const visible = [caseData.title, ...paper.sections.map(({ scenario }) => scenario), ...questions.map(({ prompt }) => prompt),
      ...printedOptions.flatMap(([, labels]) => [...labels])].map((value) => ' ' + comparable(value) + ' ');
    for (const question of questions.filter(({ type }) => type === 'medicine-lookup')) {
      if (answers.get(question.id).some((label) => visible.some((value) => value.includes(' ' + label + ' ')))) {
        throw new Error('The practice paper names the answer to medicine lookup ' + question.id + '.');
      }
    }
    if ([...paperKeys].some((key) => previousKeys.has(key))) {
      throw new Error('Alternate papers repeat an exact written or reasoning answer.');
    }
    for (const key of paperKeys) previousKeys.add(key);
  }
}

export function validatedStudy(record, report, on = today()) {
  validateShape(reportValidator, report, 'Independent study report');
  checkIdentity(record, report);
  if (report.runId !== report.blind.runId || report.verifierId !== report.blind.verifierId ||
      normalise(report.verifierId) === normalise(record.evidence.checkedBy)) {
    throw new Error('Use a separate verification run with a distinct reviewer.');
  }
  if (!validDate(report.reviewedOn) || report.reviewedOn > on ||
      record.evidence.sources.some(({ verifiedOn }) => verifiedOn > report.reviewedOn)) {
    throw new Error('Invalid independent review date.');
  }
  const blind = validateBlind(record, report.blind);
  if (record.caseData.familyId || paperCount(record.caseData) > 1) {
    if (!report.quality) throw new Error('Independent clinical and question-quality scores of at least 9/10 are required.');
    const { clinical, questions } = report.quality;
    const { authorId, runId } = record.caseData.generation;
    if (new Set([clinical.reviewerId, questions.reviewerId, authorId].map(normalise)).size !== 3 ||
        new Set([clinical.runId, questions.runId, runId].map(normalise)).size !== 3) {
      throw new Error('The clinical and question-quality reviews must be independent.');
    }
    checkPaperIndependence(record.caseData, record.course);
  }
  if (report.findings.length) throw new Error('Resolve all AI review findings before publishing.');
  if (record.questions.map(({ id }) => id).sort().join(' ') !== [...report.reviewedQuestions].sort().join(' ')) {
    throw new Error('Review every question and marking guide.');
  }
  for (const name of checkNames) {
    const { verdict } = report.checks[name];
    if (verdict !== 'pass' && !(verdict === 'not-applicable' && optionalChecks.has(name))) {
      throw new Error('AI verification failed: ' + name);
    }
  }
  for (const question of record.questions.filter(({ type }) => type !== 'written')) {
    if (answerSet(blind.get(question.id).choices) !== answerSet(question.accepted)) {
      throw new Error('Resolve different acceptable answers for ' + question.id);
    }
  }
  const { courseExpectation, clinicalPractice, sources } = record.evidence;
  const { generation, ...publicCase } = record.caseData;
  return {
    ...publicCase, kind: 'validated', courseExpectation, clinicalPractice,
    evidence: sources.map(({ id, type, title, edition, locator, url }) => ({ id, type, title, edition, locator, url })),
  };
}
