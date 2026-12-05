import { difficulties, formats, validateStudyCase } from './schema.mjs';

function referenceQuestions(type, course, topic, multi) {
  const pool = course[type];
  const scoped = pool.filter((item) => item.classes.some((name) => topic.classes.includes(name)));
  return topic.classes.flatMap((group, index) => {
    const answers = scoped.filter((item) => item.classes.includes(group));
    const distractors = [...scoped, ...pool.filter((item) => !scoped.includes(item))]
      .filter((item) => !item.classes.includes(group)).slice(0, 6);
    if (!answers.length || !distractors.length) return [];
    const count = multi && answers.length >= 2 ? 2 : 1;
    const shown = answers.slice(0, count === 2 ? 3 : 6);
    const accepted = count === 1 ? shown.map(({ id }) => [id]) :
      shown.flatMap((first, i) => shown.slice(i + 1).map((second) => [first.id, second.id]));
    const label = type === 'medicine' ? 'medicine' : 'physical process card';
    return [{
      id: type + '-' + index, type, count, marks: count, sources: [],
      prompt: 'Select ' + (count === 1 ? 'a ' + label : 'two ' + label + 's') + ' listed with ' + group + ' in the revision cards.',
      choices: [...shown, ...distractors.slice(0, 8 - shown.length)].sort((a, b) => a.label.localeCompare(b.label, 'en-AU')).map(({ id }) => id),
      accepted,
      explanation: 'All credited selections are listed with ' + group + ' in the course revision cards.',
    }];
  });
}

const writtenQuestions = [
  ['Explain how you would check whether a medicine belongs to the therapeutic class named in a question.',
    'Look up the exact medicine in the selected course and compare its listed class with the class in the question.'],
  ['Explain why naming a drug class is insufficient when a question asks for an individual medicine.',
    'A therapeutic class groups several medicines. An individual name specifies which medicine the answer refers to.'],
  ['Explain one advantage of checking a process card alongside a medicine card during revision.',
    'A process card traces what happens in the body. A medicine card can show where a medicine acts in the sequence.'],
  ['How would you check that a class association is relevant to the course you are revising?',
    'Open the revision checklist for the selected course and confirm the association within the relevant topic or class.'],
].map(([prompt, answer], index) => ({
  id: 'written-' + index, type: 'written', marks: 1, sources: [], prompt, modelAnswer: answer,
  points: [{ description: answer, marks: 1 }],
}));

export function previewCases(catalog) {
  const cases = [];
  for (const [courseId, course] of Object.entries(catalog)) {
    for (const topic of course.topics) {
      for (const difficulty of Object.keys(difficulties)) {
        const advanced = difficulty === 'advanced';
        const medicines = referenceQuestions('medicine', course, topic, advanced);
        const processes = referenceQuestions('process', course, topic, advanced);
        const selections = [medicines[0], processes[0], ...medicines.slice(1), ...processes.slice(1)].filter(Boolean);
        const lookup = medicines[0] && {
          id: 'preview-medicine-lookup', type: 'medicine-lookup', count: 1, marks: 1, sources: [],
          prompt: 'Practise the catalogue control by searching for ' +
            course.medicine.find(({ id }) => id === medicines[0].accepted[0][0]).label + '.',
          accepted: [medicines[0].accepted[0].slice(0, 1)],
          explanation: 'This example practises finding a named medicine in the course catalogue.',
        };
        for (const format of Object.keys(formats)) {
          const count = difficulty === 'introductory' ? 2 : advanced ? 4 : 3;
          const mixed = [selections[0], writtenQuestions[0], lookup, ...selections.slice(1, 2), ...writtenQuestions.slice(1)];
          const source = format === 'selection' ? selections : format === 'written' ? writtenQuestions : mixed;
          const questions = source.filter(Boolean).slice(0, format === 'mixed' && count === 2 && processes[0] ? 3 : count);
          if (questions.length < count || (format === 'mixed' && !selections.length)) continue;
          const sections = [{
            scenario: 'In a fictional revision workshop, Morgan is preparing a case discussion on ' + topic.label +
              '. The tutor asks the group to check the names and class links in the course revision cards.',
            questions: count === 2 ? questions : questions.slice(0, 2),
          }];
          if (count === 2 && format === 'mixed' && questions.length === 3 && medicines[1]) {
            sections[0].alternatives = [[medicines[1], writtenQuestions[1], {
              ...lookup, id: 'preview-lookup-repeat',
              prompt: 'Locate this catalogue entry: ' + course.medicine.find(({ id }) => id === lookup.accepted[0][0]).label + '.',
            }]];
          }
          if (count > 2) sections.push({
            scenario: 'At the next workshop, Morgan is asked to explain how the group checked the revision material.',
            questions: questions.slice(2),
          });
          cases.push(validateStudyCase({
            schemaVersion: 1, id: ['preview', courseId, topic.id, difficulty, format].join('-'), revision: 1,
            courseId, topicId: topic.id, difficulty, format, kind: 'preview', generation: null,
            title: topic.label + ' revision workshop', sections,
          }, catalog));
        }
      }
    }
  }
  return cases;
}
