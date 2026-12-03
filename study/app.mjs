import { bank, catalog, difficulties, formats, preview } from './bank.mjs';
import { filterOptions, selectionMarks } from './scoring.mjs';

const byId = (id) => document.getElementById(id);
const courseSelect = byId('study-course');
const topicSelect = byId('study-topic');
const levelSelect = byId('study-difficulty');
const formatSelect = byId('study-format');
const picker = byId('study-picker');
const attempt = byId('study-attempt');
const content = byId('study-content');
const start = byId('study-start');
let current;
let sectionIndex;
let responses;
const lastCases = new Map();

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(title, callback, className = 'button primary') {
  const node = element('button', title, className);
  node.type = 'button';
  node.addEventListener('click', callback);
  return node;
}

function selectOptions(select, entries, prior) {
  select.replaceChildren(...entries.map(([id, name]) => new Option(name, id)));
  if (entries.some(([id]) => id === prior)) select.value = prior;
}

function matches() {
  return bank.filter((item) => item.courseId === courseSelect.value && item.topicId === topicSelect.value &&
    item.difficulty === levelSelect.value && item.format === formatSelect.value);
}

function updateAvailability() {
  const count = matches().length;
  byId('study-availability').textContent = count > 0 ?
    count + (count === 1 ? ' case available.' : ' cases available.') + (preview ? ' This local preview includes revision-card examples.' : '') :
    'No case is available for these filters. Try another topic, difficulty or format.';
  start.disabled = count === 0;
}

function updateTopics() {
  const courseId = courseSelect.value;
  const topics = catalog[courseId].topics.map(({ id, label }) => [id, label]);
  const available = bank.find((item) => item.courseId === courseId &&
    item.difficulty === levelSelect.value && item.format === formatSelect.value);
  const preferred = topics.some(([id]) => id === topicSelect.value) ? topicSelect.value : available?.topicId;
  selectOptions(topicSelect, topics, preferred);
  byId('study-revision').href = './?course=' + encodeURIComponent(courseId);
  updateAvailability();
}

function begin() {
  const cases = matches();
  if (!cases.length) return;
  const key = [courseSelect.value, topicSelect.value, levelSelect.value, formatSelect.value].join('/');
  const index = ((lastCases.get(key) ?? -1) + 1) % cases.length;
  lastCases.set(key, index);
  current = cases[index];
  sectionIndex = 0;
  responses = new Map();
  picker.hidden = true;
  attempt.hidden = false;
  byId('attempt-title').textContent = current.title;
  renderSection();
}

function renderControl(question, field) {
  if (question.type === 'written') {
    const control = element('textarea');
    control.maxLength = 1500;
    control.setAttribute('aria-label', 'Your response');
    control.addEventListener('input', () => responses.set(question.id, control.value));
    field.append(element('p', 'Write a short response using the fictional case details. Compare it with the model answer after finishing.', 'study-help'), control);
    return;
  }
  const options = catalog[current.courseId][question.type].filter(({ id }) => question.choices.includes(id));
  const classes = [...new Set(options.flatMap(({ classes }) => classes))].sort((a, b) => a.localeCompare(b, 'en-AU'));
  const classSelect = element('select');
  classSelect.id = 'class-' + question.id;
  selectOptions(classSelect, [['', 'All therapeutic classes'], ...classes.map((name) => [name, name])]);
  const search = element('input');
  search.id = 'search-' + question.id;
  search.type = 'search';
  const tools = element('div', '', 'study-tools');
  const classLabel = element('label', 'Therapeutic class');
  classLabel.htmlFor = classSelect.id;
  const searchLabel = element('label', question.type === 'medicine' ? 'Search medicines' : 'Search physical processes');
  searchLabel.htmlFor = search.id;
  const classesField = element('div');
  const searchField = element('div');
  classesField.append(classLabel, classSelect);
  searchField.append(searchLabel, search);
  tools.append(classesField, searchField);
  const selected = new Set();
  const status = element('p', '', 'study-help');
  status.setAttribute('role', 'status');
  const list = element('div', '', 'study-choice-list');

  function updateSelection() {
    responses.set(question.id, [...selected]);
    status.textContent = selected.size
      ? 'Selected ' + selected.size + ' of ' + question.count + ' · ' + options.filter(({ id }) => selected.has(id)).map(({ label }) => label).join(', ')
      : 'Select ' + question.count + (question.count === 1 ? ' answer.' : ' answers.');
    for (const input of list.querySelectorAll('input')) {
      input.checked = selected.has(input.value);
      input.disabled = question.count > 1 && selected.size >= question.count && !input.checked;
    }
  }

  function renderOptions() {
    const view = filterOptions(options, classSelect.value, search.value);
    list.replaceChildren(...view.map((item) => {
      const label = element('label', '', 'study-choice');
      const input = element('input');
      input.type = question.count === 1 ? 'radio' : 'checkbox';
      input.name = question.id;
      input.value = item.id;
      input.addEventListener('change', () => {
        if (question.count === 1) selected.clear();
        if (input.checked) selected.add(item.id);
        else selected.delete(item.id);
        updateSelection();
      });
      label.append(input, element('span', item.label));
      return label;
    }));
    if (!view.length) list.append(element('p', 'No matching options. Change the search or class filter.'));
    updateSelection();
  }

  classSelect.addEventListener('change', renderOptions);
  search.addEventListener('input', renderOptions);
  field.append(tools, status, list, button('Clear selection', () => {
    selected.clear();
    updateSelection();
  }, 'button subtle'));
  renderOptions();
}

function renderSection() {
  const section = current.sections[sectionIndex];
  const before = current.sections.slice(0, sectionIndex).reduce((total, item) => total + item.questions.length, 0);
  const layout = element('div', '', 'study-layout');
  const story = element('aside', '', 'study-card study-panel study-scenario');
  const heading = element('h3', sectionIndex ? 'Follow-up ' + sectionIndex : 'Scenario');
  heading.tabIndex = -1;
  story.append(heading);
  for (const step of current.sections.slice(0, sectionIndex + 1)) story.append(element('p', step.scenario));
  if (current.kind === 'preview') story.append(element('p', 'Local revision-card example', 'study-help'));
  const panel = element('div', '', 'study-card study-panel');
  section.questions.forEach((question, index) => {
    const field = element('fieldset', '', 'study-question');
    field.append(element('legend', 'Q' + (before + index + 1) + '. ' + question.prompt + ' (' + question.marks + (question.marks === 1 ? ' mark)' : ' marks)')));
    renderControl(question, field);
    panel.append(field);
  });
  const final = sectionIndex === current.sections.length - 1;
  panel.append(button(final ? 'Show marking guide' : 'Continue to follow-up', () => {
    if (final) renderGuide();
    else {
      sectionIndex += 1;
      renderSection();
    }
  }));
  layout.append(story, panel);
  content.replaceChildren(layout);
  heading.focus();
}

function renderReferences(group, ids) {
  if (!current.evidence || !ids.length) return;
  const references = element('ul', '', 'study-ref');
  for (const id of ids) {
    const source = current.evidence.find((item) => item.id === id);
    const row = element('li', source.type === 'course' ? 'Course · ' : 'Australian clinical reference · ');
    const label = element(source.url ? 'a' : 'span', source.title);
    if (source.url) label.href = source.url;
    row.append(label, document.createTextNode(' · ' + source.edition + ' · ' + source.locator));
    references.append(row);
  }
  group.append(references);
}

function renderGuide() {
  const questions = current.sections.flatMap(({ questions }) => questions);
  const selections = questions.filter(({ type }) => type !== 'written');
  const written = questions.filter(({ type }) => type === 'written');
  const marks = (list) => list.reduce((total, question) => total + question.marks, 0);
  const autoMarks = selections.reduce((total, question) => total + selectionMarks(question, responses.get(question.id)), 0);
  const panel = element('section', '', 'study-card study-panel study-results');
  const title = element('h3', 'Marking guide');
  title.tabIndex = -1;
  panel.append(title);
  if (selections.length) panel.append(element('p', 'Selection score · ' + autoMarks + ' of ' + marks(selections) + ' marks'));
  const self = element('p');
  let selfMarked = 0;
  const update = () => { self.textContent = 'Short answers self-marked · ' + selfMarked + ' of ' + marks(written) + ' marks'; };
  if (written.length) {
    update();
    self.setAttribute('role', 'status');
    panel.append(self, element('p', 'Tick any marking points your response covered using equivalent wording.', 'study-help'));
  }
  if (current.courseExpectation) {
    panel.append(element('h4', 'Course expectation'), element('p', current.courseExpectation),
      element('h4', 'Broader Australian clinical practice'), element('p', current.clinicalPractice));
  }
  questions.forEach((question, index) => {
    const group = element('section');
    group.append(element('h4', 'Q' + (index + 1) + '. ' + question.prompt));
    const response = responses.get(question.id);
    if (question.type === 'written') {
      group.append(element('p', 'Your response · ' + (response?.trim() || 'Unanswered')),
        element('p', 'Model answer · ' + question.modelAnswer));
      const marking = element('div', '', 'study-marking');
      for (const point of question.points) {
        const label = element('label');
        const check = element('input');
        check.type = 'checkbox';
        check.addEventListener('change', () => {
          selfMarked += check.checked ? point.marks : -point.marks;
          update();
        });
        label.append(check, element('span', point.description + ' (' + point.marks + (point.marks === 1 ? ' mark)' : ' marks)')));
        marking.append(label);
      }
      group.append(marking);
    } else {
      const names = new Map(catalog[current.courseId][question.type].map(({ id, label }) => [id, label]));
      const selected = (response || []).map((id) => names.get(id)).join(', ');
      const awarded = selectionMarks(question, response);
      group.append(element('p', 'Your selection · ' + (selected || 'Unanswered')),
        element('p', 'Mark · ' + awarded + ' of ' + question.marks),
        element('p', 'Accepted answers · ' + question.accepted.map((set) => set.map((id) => names.get(id)).join(' + ')).join(' or ')),
        element('p', question.explanation));
    }
    renderReferences(group, question.sources);
    panel.append(group);
  });
  const actions = element('div', '', 'study-actions');
  actions.append(button(matches().length > 1 ? 'Try another case' : 'Practise this case again', begin),
    button('Change filters', exit, 'button subtle'));
  panel.append(actions);
  content.replaceChildren(panel);
  title.focus();
}

function exit() {
  attempt.hidden = true;
  picker.hidden = false;
  content.replaceChildren();
  responses = null;
  byId('picker-title').focus();
}

const courseParam = new URLSearchParams(location.search).get('course');
selectOptions(courseSelect, Object.entries(catalog).map(([id, course]) => [id, course.code]), courseParam);
selectOptions(levelSelect, Object.entries(difficulties), 'introductory');
selectOptions(formatSelect, Object.entries(formats), 'mixed');
updateTopics();
courseSelect.addEventListener('change', updateTopics);
for (const select of [topicSelect, levelSelect, formatSelect]) select.addEventListener('change', updateAvailability);
start.addEventListener('click', begin);
byId('study-exit').addEventListener('click', exit);
byId('study-load').hidden = true;
picker.hidden = false;
