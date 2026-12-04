export function selectionMarks(question, selected) {
  if (question.type === 'written' || !Array.isArray(selected) ||
      selected.length !== question.count || new Set(selected).size !== selected.length) return 0;
  return question.accepted.some((set) => set.every((id) => selected.includes(id))) ? question.marks : 0;
}

export function questionOptions(question, course) {
  if (question.type === 'choice') return question.options;
  if (question.type === 'medicine-lookup') return course.medicine;
  return course[question.type].filter(({ id }) => question.choices.includes(id));
}

export function allQuestions(caseData) {
  return caseData.sections.flatMap(({ questions, alternatives = [] }) => [questions, ...alternatives].flat());
}

export function paperCount(caseData) {
  return Math.max(...caseData.sections.map(({ alternatives = [] }) => alternatives.length + 1));
}

export function takePaper(caseData, index) {
  const sections = caseData.sections.map(({ scenario, questions, alternatives = [] }) => {
    const sets = [questions, ...alternatives];
    const set = sets[index % sets.length];
    return { scenario, questions: set };
  });
  return { ...caseData, sections };
}
