import { Validator } from '@cfworker/json-schema';
import { id, list, object, oneOf, text, validateShape } from './infra.mjs';
import { studySelection } from './catalog.mjs';
import { allQuestions, paperCount, questionOptions, takePaper } from './scoring.mjs';

export const difficulties = { introductory: 'Introductory', intermediate: 'Intermediate', advanced: 'Advanced' };
export const formats = { selection: 'Selection only', written: 'Short answer only', mixed: 'Mixed' };
const marks = { type: 'integer', minimum: 1, maximum: 5 };
const commonQuestion = { id, prompt: text(550), marks, sources: list(id, 8) };
const choiceFields = {
  ...commonQuestion,
  count: { type: 'integer', minimum: 1, maximum: 4 },
  accepted: list(list(id, 4, 1), 12, 1),
  explanation: text(850),
};
const selectedQuestion = object({
  ...choiceFields, type: oneOf('medicine', 'process'),
  choices: list(id, 8, 2),
});
const reasoningQuestion = object({
  ...choiceFields, type: oneOf('choice'), options: list(object({ id, label: text(280) }), 8, 3),
});
const lookupQuestion = object({
  ...choiceFields, type: oneOf('medicine-lookup'), count: { const: 1 },
});
const writtenQuestion = object({
  ...commonQuestion, type: oneOf('written'),
  modelAnswer: text(1200),
  points: list(object({ description: text(420), marks }), 5, 1),
});
const questionSet = list({ oneOf: [selectedQuestion, reasoningQuestion, lookupQuestion, writtenQuestion] }, 5, 1);
const section = object({ scenario: text(1400), questions: questionSet, alternatives: list(questionSet, 3) });
section.required = ['scenario', 'questions'];
const content = {
  title: text(110),
  sections: list(section, 3, 1),
};
export const modelSchema = object(content);
const caseSchema = object({
  schemaVersion: { const: 1 },
  id,
  familyId: id,
  revision: { type: 'integer', minimum: 1, maximum: 1000000 },
  courseId: id, topicId: id, difficulty: oneOf(...Object.keys(difficulties)), format: oneOf(...Object.keys(formats)),
  kind: oneOf('draft', 'preview'),
  generation: { anyOf: [object({ authorId: text(160), runId: text(200) }), { type: 'null' }] },
  ...content,
});
caseSchema.required = caseSchema.required.filter((key) => key !== 'familyId');
const modelValidator = new Validator(modelSchema, '7', false);
const caseValidator = new Validator(caseSchema, '7', false);
const questionLimits = {
  introductory: { minimum: 2, maximum: 3, sections: 1 },
  intermediate: { minimum: 3, maximum: 4, sections: 2 },
  advanced: { minimum: 4, maximum: 5, sections: 2 },
};

export function validateModelCase(value) {
  validateShape(modelValidator, value, 'Generated study content');
  return value;
}

export function validateStudyCase(value, catalog, sourceIds = []) {
  validateShape(caseValidator, value, 'Study case');
  const { course, topic } = studySelection(catalog, value.courseId, value.topicId);
  const questions = allQuestions(value);
  if ((value.kind === 'draft') !== Boolean(value.generation)) throw new Error('Drafts require generation provenance.');
  const level = questionLimits[value.difficulty];
  if (questions.length > 32 || value.sections.length < level.sections) {
    throw new Error('Question count or follow-up does not match the selected difficulty.');
  }
  if (new Set(questions.map(({ id }) => id)).size !== questions.length) throw new Error('Use unique question IDs.');
  const forms = paperCount(value);
  if (value.familyId && forms < 2) throw new Error('An authored case needs at least two question sets for retries.');
  if (forms > 1 && value.sections.some(({ alternatives = [] }) => alternatives.length + 1 !== forms)) {
    throw new Error('Every section needs the same number of linked question sets.');
  }
  const fingerprints = new Set();
  const totals = new Set();
  for (let index = 0; index < forms; index++) {
    const paper = allQuestions(takePaper(value, index));
    const written = paper.filter(({ type }) => type === 'written').length;
    const format = written === paper.length ? 'written' : written ? 'mixed' : 'selection';
    if (paper.length < level.minimum || paper.length > level.maximum) {
      throw new Error('Question count or follow-up does not match the selected difficulty.');
    }
    if (format !== value.format) throw new Error('Each paper must match the selected question format.');
    const stems = paper.map(({ prompt }) => prompt.trim().toLowerCase());
    if (new Set(stems).size !== stems.length) throw new Error('An attempt cannot repeat the same question.');
    const fingerprint = stems.sort().join('\n');
    if (fingerprints.has(fingerprint)) throw new Error('Every replay needs a different question set.');
    fingerprints.add(fingerprint);
    totals.add(paper.reduce((sum, question) => sum + question.marks, 0));
  }
  if (totals.size !== 1) throw new Error('Alternate papers must have the same total marks.');
  for (const question of questions) {
    if (value.kind === 'draft' && (!question.sources.length || question.sources.some((id) => !sourceIds.includes(id)))) {
      throw new Error('Missing or unknown references for ' + question.id);
    }
    if (question.type === 'written') {
      if (question.points.reduce((total, point) => total + point.marks, 0) !== question.marks) {
        throw new Error('Written marking points do not sum to ' + question.marks + ' for ' + question.id);
      }
      continue;
    }
    const options = questionOptions(question, course);
    const pool = new Map(options.map((item) => [item.id, item]));
    const shown = question.choices || options;
    const accepted = question.accepted.map((set) => [...set].sort().join(' '));
    if (shown.length <= question.count || pool.size !== shown.length ||
        new Set(accepted).size !== accepted.length ||
        question.accepted.some((set) => set.length !== question.count ||
          set.some((id) => !pool.has(id) || (question.type !== 'choice' &&
            !pool.get(id).classes.some((name) => topic.classes.includes(name)))))) {
      throw new Error('Invalid options or accepted selections for ' + question.id);
    }
  }
  return value;
}
