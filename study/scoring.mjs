export function selectionMarks(question, selected) {
  if (question.type === 'written' || !Array.isArray(selected) ||
      selected.length !== question.count || new Set(selected).size !== selected.length) return 0;
  return question.accepted.some((set) => set.every((id) => selected.includes(id))) ? question.marks : 0;
}

export function filterOptions(choices, therapeuticClass, search) {
  const query = search.trim().toLowerCase();
  return choices.filter(({ classes, label }) =>
    (!therapeuticClass || classes.includes(therapeuticClass)) && label.toLowerCase().includes(query));
}
