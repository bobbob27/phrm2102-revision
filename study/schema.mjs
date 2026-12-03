import { Validator } from '@cfworker/json-schema';
import { id, list, object, oneOf, text, validateShape } from './infra.mjs';
import { studySelection } from './catalog.mjs';

export const difficulties = { introductory: 'Introductory', intermediate: 'Intermediate', advanced: 'Advanced' };
export const formats = { selection: 'Selection only', written: 'Short answer only', mixed: 'Mixed' };
const marks = { type: 'integer', minimum: 1, maximum: 5 };
const commonQuestion = { id, prompt: text(550), marks, sources: list(id, 8) };
const selectedQuestion = object({
  ...commonQuestion, type: oneOf('medicine', 'process'),
  count: { type: 'integer', minimum: 1, maximum: 4 },
  choices: list(id, 18, 2),
  accepted: list(list(id, 4, 1), 12, 1),
  explanation: text(850),
});
const writtenQuestion = object({
  ...commonQuestion, type: oneOf('written'),
  modelAnswer: text(1200),
  points: list(object({ description: text(420), marks }), 5, 1),
});
const content = {
  title: text(110),
  sections: list(object({
    scenario: text(1400),
    questions: list({ oneOf: [selectedQuestion, writtenQuestion] }, 5, 1),
  }), 3, 1),
};
export const modelSchema = object(content);
const caseSchema = object({
  schemaVersion: { const: 1 },
  id,
  revision: { type: 'integer', minimum: 1, maximum: 1000000 },
  courseId: id, topicId: id, difficulty: oneOf(...Object.keys(difficulties)), format: oneOf(...Object.keys(formats)),
  kind: oneOf('draft', 'preview'),
  generation: { anyOf: [object({ authorId: text(160), runId: text(200) }), { type: 'null' }] },
  ...content,
});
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
  const questions = value.sections.flatMap(({ questions }) => questions);
  if ((value.kind === 'draft') !== Boolean(value.generation)) throw new Error('Drafts require generation provenance.');
  const level = questionLimits[value.difficulty];
  if (questions.length < level.minimum || questions.length > level.maximum || value.sections.length < level.sections) {
    throw new Error('Question count or follow-up does not match the selected difficulty.');
  }
  const written = questions.filter(({ type }) => type === 'written').length;
  const actualFormat = written === questions.length ? 'written' : written ? 'mixed' : 'selection';
  if (new Set(questions.map(({ id }) => id)).size !== questions.length || actualFormat !== value.format) {
    throw new Error('Use unique question IDs and match the selected question format.');
  }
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
    const pool = new Map(course[question.type].map((item) => [item.id, item]));
    const accepted = question.accepted.map((set) => [...set].sort().join(' '));
    if (question.choices.length <= question.count || question.choices.some((id) => !pool.has(id)) ||
        new Set(accepted).size !== accepted.length ||
        question.accepted.some((set) => set.length !== question.count ||
          set.some((id) => !question.choices.includes(id) || !pool.get(id).classes.some((name) => topic.classes.includes(name))))) {
      throw new Error('Invalid options or accepted selections for ' + question.id);
    }
  }
  return value;
}
