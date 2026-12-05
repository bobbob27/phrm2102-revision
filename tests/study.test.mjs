import { spawnSync } from 'node:child_process';
import { readFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { checkNames, fingerprint } from '../study/infra.mjs';
import { buildStudy, studyBank } from '../study/build.mjs';
import { createStudyCatalog } from '../study/catalog.mjs';
import { validateStudyCase } from '../study/schema.mjs';
import { studyRecord, validatedStudy } from '../study/evidence.mjs';
import { generateStudyDraft } from '../study/generate.mjs';
import { previewCases } from '../study/preview-cases.mjs';
import { allQuestions, paperCount, questionOptions, selectionMarks, takePaper } from '../study/scoring.mjs';

const catalog = createStudyCatalog();
const cases = previewCases(catalog);
const preview = cases.find(({ courseId, topicId, difficulty, format }) =>
  courseId === 'phrm2102' && topicId === 'hypertension-heart-failure' && difficulty === 'introductory' && format === 'mixed');
const draft = {
  ...structuredClone(preview), id: 'synthetic-case-test', kind: 'draft',
  generation: { authorId: 'test-author', runId: 'author-run' },
};
for (const [index, set] of [draft.sections[0].questions, ...draft.sections[0].alternatives].entries()) {
  const [selection, , lookup] = set;
  set[0] = { id: selection.id, type: 'choice', count: 1, marks: 1, accepted: [['a']],
    prompt: 'Choose the first test label for set ' + (index + 1) + '.',
    options: [{ id: 'a', label: index === 0 ? 'Alpha' : 'Delta' }, { id: 'b', label: 'Beta' }, { id: 'c', label: 'Gamma' }],
    explanation: 'Synthetic review fixture.' };
  lookup.prompt = 'Look up the synthetic reference in set ' + (index + 1) + '.';
}
for (const question of allQuestions(draft)) question.sources = ['course-source', 'clinical-source'];

const evidence = {
  schemaVersion: 1, courseId: draft.courseId, topicId: draft.topicId, checkedBy: 'independent-source-checker',
  courseExpectation: 'Synthetic workshop expectation', clinicalPractice: 'Synthetic scope for software testing',
  sources: [
    { id: 'course-source', type: 'course', title: 'Test course reference', edition: '2026 test edition', locator: 'Test section',
      url: null, verifiedOn: '2026-01-01', notes: 'Synthetic private note.' },
    { id: 'clinical-source', type: 'clinical', title: 'Test clinical reference', edition: '2026 test edition', locator: 'Test section',
      url: 'https://www.tga.gov.au/test-only', verifiedOn: '2026-01-01', notes: 'Synthetic private note.' },
  ],
};
const bytes = (object) => Buffer.from(JSON.stringify(object));
const record = studyRecord(bytes(draft), bytes(evidence), catalog, '2026-01-03');

function makeReport(recordUnderTest = record) {
  const record = recordUnderTest;
  const { caseSha256, evidenceSha256 } = record;
  const identity = { schemaVersion: 1, caseSha256, evidenceSha256, verifierId: 'test-verifier', runId: 'test-review-run' };
  return {
    ...identity, model: 'test-model', reviewedOn: '2026-01-02',
    blind: { ...identity, answers: record.questions.filter(({ type }) => type !== 'written').map((question) => ({
      questionId: question.id, choices: structuredClone(question.accepted), reasoning: 'Synthetic reasoning',
    })) },
    checks: Object.fromEntries(checkNames.map((name) => [name, { verdict: 'pass', reasoning: 'Synthetic review' }])),
    reviewedQuestions: record.questions.map(({ id }) => id),
    findings: [],
    quality: {
      clinical: { reviewerId: 'test-clinical-reviewer', runId: 'test-clinical-run', score: 9, reasoning: 'Synthetic clinical review.' },
      questions: { reviewerId: 'test-question-reviewer', runId: 'test-question-run', score: 9, reasoning: 'Synthetic question review.' },
    },
  };
}

test('each format is validated against the actual question types and exercise difficulty', () => {
  for (const item of cases) expect(validateStudyCase(item, catalog)).toBe(item);
  const formats = new Set(cases.map(({ format }) => format));
  expect([...formats].sort()).toEqual(['mixed', 'selection', 'written']);
  expect(() => validateStudyCase({ ...preview, format: 'written' }, catalog)).toThrow(/question format/);
  expect(() => validateStudyCase({ ...preview, difficulty: 'advanced' }, catalog)).toThrow(/difficulty/);
  expect(() => validateStudyCase({ ...preview, topicId: 'asthma-and-copd' }, catalog)).toThrow(/selected course/);
});

test('fixed choices are authored lists and lookup questions use the full course catalogue', () => {
  const course = catalog.phrm2102;
  const set = { type: 'medicine', choices: ['ramipril', 'candesartan'] };
  expect(questionOptions(set, course).map(({ id }) => id)).toEqual(['candesartan', 'ramipril']);
  expect(questionOptions({ type: 'medicine-lookup' }, course)).toBe(course.medicine);
  expect(paperCount(preview)).toBe(2);
  expect(allQuestions(takePaper(preview, 0)).map(({ id }) => id)).not.toEqual(allQuestions(takePaper(preview, 1)).map(({ id }) => id));
});

test('retry papers stay aligned across follow-ups and receive equal marks', () => {
  const caseData = {
    sections: [
      { scenario: 'Initial scenario', questions: [{ id: 'first-a' }], alternatives: [[{ id: 'first-b' }]] },
      { scenario: 'Later finding', questions: [{ id: 'later-a' }], alternatives: [[{ id: 'later-b' }]] },
    ],
  };
  expect(paperCount(caseData)).toBe(2);
  expect(allQuestions(takePaper(caseData, 1)).map(({ id }) => id)).toEqual(['first-b', 'later-b']);
  expect(allQuestions(takePaper(caseData, 2)).map(({ id }) => id)).toEqual(['first-a', 'later-a']);
  const uneven = structuredClone(preview);
  uneven.sections[0].alternatives[0][0].marks += 1;
  expect(() => validateStudyCase(uneven, catalog)).toThrow(/same total marks/);
});

test('selection marking accepts complete alternative sets in either order and rejects partial answers', () => {
  const question = { type: 'medicine', marks: 2, count: 2, accepted: [['first', 'second'], ['first', 'alternative']] };
  expect(selectionMarks(question, ['alternative', 'first'])).toBe(2);
  expect(selectionMarks(question, ['second', 'first'])).toBe(2);
  expect(selectionMarks(question, ['first'])).toBe(0);
  expect(selectionMarks(question, ['first', 'first'])).toBe(0);
  expect(selectionMarks(question, ['other', 'first'])).toBe(0);
  expect(selectionMarks({ type: 'written', marks: 2 }, ['first', 'second'])).toBe(0);
});

test('review rejects stale evidence, reviewer self-approval and unresolved disagreements', () => {
  const passed = validatedStudy(record, makeReport(), '2026-01-03');
  expect(passed.kind).toBe('validated');
  expect(passed.generation).toBeUndefined();
  expect(passed.evidence[0].notes).toBeUndefined();
  const findings = makeReport();
  findings.findings.push({ target: 'Q1', detail: 'Alternative response remains under review.' });
  expect(() => validatedStudy(record, findings, '2026-01-03')).toThrow(/Resolve all AI review/);
  const stale = makeReport();
  stale.evidenceSha256 = '0'.repeat(64);
  expect(() => validatedStudy(record, stale, '2026-01-03')).toThrow(/different case or evidence/);
  const sameRun = makeReport();
  sameRun.runId = sameRun.blind.runId = draft.generation.runId;
  expect(() => validatedStudy(record, sameRun, '2026-01-03')).toThrow(/separate from case generation/);
  const disagreement = makeReport();
  disagreement.blind.answers[0].choices = [];
  expect(() => validatedStudy(record, disagreement, '2026-01-03')).toThrow(/acceptable answers/);
  const lacksScores = makeReport();
  delete lacksScores.quality;
  expect(() => validatedStudy(record, lacksScores, '2026-01-03')).toThrow(/9\/10/);
  const lowScore = makeReport();
  lowScore.quality.questions.score = 8.9;
  expect(() => validatedStudy(record, lowScore, '2026-01-03')).toThrow(/schema/);
  const written = structuredClone(draft);
  written.sections[0].questions.find(({ type }) => type === 'written').points[0].marks = 2;
  expect(() => studyRecord(bytes(written), bytes(evidence), catalog)).toThrow(/Written marking points/);
});

test('release rejects answers exposed in another item or spelled out for a medicine lookup', () => {
  function verify(alter) {
    const changed = structuredClone(draft);
    alter(changed.sections[0], changed);
    const changedRecord = studyRecord(bytes(changed), bytes(evidence), catalog, '2026-01-03');
    return validatedStudy(changedRecord, makeReport(changedRecord), '2026-01-03');
  }
  expect(() => verify(({ questions }) => {
    questions[0].options[1].label = questions[1].modelAnswer;
  })).toThrow(/exposes an answer/);
  expect(() => verify(({ questions }, caseData) => {
    const key = questions[2].accepted[0][0];
    caseData.title = catalog.phrm2102.medicine.find(({ id }) => id === key).label + ' revision';
  })).toThrow(/names the answer/);
  expect(() => verify(({ questions, alternatives }) => {
    alternatives[0][2].prompt = questions[2].prompt;
  })).toThrow(/repeat a question/);
  expect(() => verify(({ questions, alternatives }) => {
    alternatives[0][1].modelAnswer = questions[1].modelAnswer;
  })).toThrow(/repeat an exact/);
});

test('release requires exact case, evidence and report bytes and excludes fixtures from Pages', () => {
  const caseBytes = bytes(draft);
  const evidenceBytes = bytes(evidence);
  const reportBytes = bytes(makeReport());
  const manifest = [{ id: draft.id, revision: draft.revision, caseSha256: fingerprint(caseBytes),
    evidenceSha256: fingerprint(evidenceBytes), reportSha256: fingerprint(reportBytes) }];
  expect(studyBank(manifest, () => ({ caseBytes, evidenceBytes, reportBytes }), catalog)[0].kind).toBe('validated');
  expect(() => studyBank(manifest, () => ({ caseBytes, evidenceBytes, reportBytes: Buffer.concat([reportBytes, Buffer.from(' ')]) }), catalog)).toThrow(/hashes/);
  const root = mkdtempSync(join(tmpdir(), 'pharm-study-build-'));
  try {
    const release = buildStudy({ destination: join(root, 'release') });
    const local = buildStudy({ preview: true, destination: join(root, 'preview') });
    expect(() => readFileSync(join(release, 'consultation.html'))).toThrow();
    expect(() => readFileSync(join(release, 'study/validated-manifest.json'))).toThrow();
    expect(readFileSync(join(release, 'study/bank.mjs'), 'utf8')).not.toContain(preview.id);
    expect(readFileSync(join(local, 'study/bank.mjs'), 'utf8')).toContain(preview.id);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('review CLI keeps the key blind, reveals it for critique and issues release hashes after validation', () => {
  const root = mkdtempSync(join(tmpdir(), 'pharm-study-review-'));
  const report = makeReport();
  try {
    const paths = [draft, evidence, report.blind, report].map((data, index) => {
      const path = join(root, index + '.json');
      writeFileSync(path, bytes(data));
      return path;
    });
    const run = (command, ...files) => {
      const result = spawnSync(process.execPath, ['study/review.mjs', command, ...files], { encoding: 'utf8' });
      expect(result.status, result.stderr).toBe(0);
      return JSON.parse(result.stdout);
    };
    const blind = run('prepare', ...paths.slice(0, 2));
    expect(blind.phase).toBe('blind');
    expect(JSON.stringify(blind.caseData)).not.toMatch(/modelAnswer|accepted|points/);
    const critique = run('critique', ...paths.slice(0, 3));
    expect(critique.caseData.sections).toEqual(draft.sections);
    expect(critique.blind).toEqual(report.blind);
    const release = run('check', paths[0], paths[1], paths[3]);
    expect(release).toMatchObject({ caseSha256: record.caseSha256, evidenceSha256: record.evidenceSha256, reportSha256: fingerprint(bytes(report)) });
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('the operator generator constrains the request to course, topic, difficulty, format and checked references', async () => {
  const answer = { title: draft.title, sections: draft.sections };
  const request = vi.fn(async () => Response.json({ success: true, result: { response: JSON.stringify(answer) } }));
  const output = await generateStudyDraft({
    courseId: draft.courseId, topicId: draft.topicId, difficulty: draft.difficulty, format: 'mixed',
    evidence, catalog, accountId: '0'.repeat(32), token: 'test-only', request,
  });
  expect(output.kind).toBe('draft');
  expect(output.format).toBe('mixed');
  const [url, options] = request.mock.calls[0];
  expect(url).toContain('https://api.cloudflare.com/client/v4/accounts/');
  expect(options.headers.Authorization).toBe('Bearer test-only');
  const input = JSON.parse(options.body);
  expect(JSON.parse(input.messages[1].content)).toMatchObject({ course: 'PHRM2102', format: 'mixed', difficulty: 'introductory' });
  expect(input.response_format).toEqual({ type: 'json_object' });
  expect(input.messages[0].content).toContain('Required JSON schema');
});

test.each([
  ['missing data', async () => Response.json({ success: true, result: {} }), /invalid draft/],
  ['malformed output', async () => Response.json({ success: true, result: { response: '{' } }), /invalid draft/],
  ['network error', async () => { throw new Error('private error'); }, /could not be reached/],
  ['rate limit', async () => new Response('', { status: 429 }), /rate limited/],
  ['provider request error', async () => Response.json({ errors: [{ code: 3003, message: 'Private content' }] }, { status: 400 }), /HTTP 400 \(Cloudflare code 3003\)/],
  ['deadline', async (_url, { signal }) => {
    await new Promise((_, reject) => signal.addEventListener('abort', reject, { once: true }));
  }, /timed out/],
])('the operator generator handles %s', async (_label, request, error) => {
  await expect(generateStudyDraft({
    courseId: draft.courseId, topicId: draft.topicId, difficulty: draft.difficulty, format: 'mixed',
    evidence, catalog, accountId: '0'.repeat(32), token: 'test-only', request, timeoutMs: 20,
  })).rejects.toThrow(error);
});
