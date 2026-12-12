import { bank, catalog, difficulties, formats, preview } from './bank.mjs';
import { paperCount, questionOptions, selectionMarks, takePaper } from './scoring.mjs';

const byId = (id) => document.getElementById(id);
const courseSelect = byId('study-course');
const topicSelect = byId('study-topic');
const levelSelect = byId('study-difficulty');
const formatSelect = byId('study-format');
const caseSelect = byId('study-case');
const picker = byId('study-picker');
const attempt = byId('study-attempt');
const content = byId('study-content');
const start = byId('study-start');
const revisionLink = byId('study-revision');
let current;
let currentSource;
let sectionIndex;
let responses;
let guideShown = false;
const lastPapers = new Map();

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

function safeRevisionOrigin(path) {
  if (typeof path !== 'string' || !path.startsWith('/')) return null;
  const root = new URL('./', location.href);
  try {
    const url = new URL(path, root);
    if (url.origin !== root.origin || url.username || url.password ||
        (url.pathname !== root.pathname && url.pathname !== root.pathname + 'index.html')) return null;
    const course = url.searchParams.get('course') || 'phrm2102';
    if (!Object.hasOwn(catalog, course) || [...url.searchParams.keys()].some((key) => key !== 'course')) return null;
    const route = url.hash.slice(1).split('?')[0];
    const validRoute = ['', 'courses', 'checklist', 'medications', 'processes'].includes(route) ||
      catalog[course].topics.some(({ id }) => id === route) ||
      catalog[course].medicine.some(({ id }) => route === 'medicine/' + id) ||
      Object.values(catalog).some((entry) => entry.process.some(({ id }) => route === 'processes/' + id));
    return validRoute ? url.pathname + url.search + url.hash : null;
  } catch {
    return null;
  }
}

function caseOrigin() {
  const address = new URL(location.href);
  const ticket = address.searchParams.get('return-ticket');
  if (!ticket) return safeRevisionOrigin(history.state?.revisionOrigin);
  address.searchParams.delete('return-ticket');
  let path = null;
  try {
    const pending = JSON.parse(sessionStorage.getItem('pharm-case-origin'));
    sessionStorage.removeItem('pharm-case-origin');
    // Only the exact same-tab launch can use browser Back to restore its entry.
    if (ticket === pending?.ticket) path = safeRevisionOrigin(pending.path);
  } catch {
    // The case page falls back to the selected course.
  }
  history.replaceState({ ...history.state, revisionOrigin: path }, '', address);
  return path;
}

const revisionOrigin = caseOrigin();
revisionLink.addEventListener('click', (event) => {
  if (!revisionOrigin || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || history.length < 2) return;
  event.preventDefault();
  history.back();
});

function matches() {
  return topicCases().filter((item) => item.difficulty === levelSelect.value &&
    (!formatSelect.value || item.format === formatSelect.value));
}

function updateAvailability() {
  const matching = matches();
  const count = matching.length;
  const prior = bank.find(({ id }) => id === caseSelect.value);
  const sameFamily = prior?.familyId && matching.find(({ familyId }) => familyId === prior.familyId);
  selectOptions(caseSelect, matching.map(({ id, title, format }) =>
    [id, formatSelect.value ? title : title + ' · ' + formats[format]]), sameFamily?.id || caseSelect.value);
  caseSelect.disabled = !count;
  byId('study-availability').textContent = count > 0 ?
    count + (count === 1 ? ' case available.' : ' cases available.') + (preview ? ' This local preview includes revision-card examples.' : '') :
    'No case is available for these filters. Try another topic, difficulty or format.';
  byId('study-format-help').textContent = count ? ({
    '': 'Browse every case at this level. Each case lists its question format.',
    selection: 'Answer fixed choices or find a medicine by name in the catalogue.',
    written: 'Write brief responses and mark them against the guide.',
    mixed: 'Use selection or medicine lookup alongside written responses.',
  })[formatSelect.value] : '';
  byId('study-level-help').textContent = count ? ({
    introductory: 'Introductory · 2–3 questions about the first scenario.',
    intermediate: 'Intermediate · 3–4 questions with a follow-up.',
    advanced: 'Advanced · 4–5 questions, including follow-up reasoning.',
  })[levelSelect.value] : '';
  start.disabled = count === 0;
}

function casePreferences() {
  try {
    return JSON.parse(sessionStorage.getItem('pharm-case-filters-' + courseSelect.value)) || {};
  } catch {
    return {};
  }
}

function rememberCasePreferences() {
  try {
    sessionStorage.setItem('pharm-case-filters-' + courseSelect.value, JSON.stringify({
      difficulty: levelSelect.value, format: formatSelect.value,
    }));
  } catch {
    // The picker still keeps both selections during this visit.
  }
}

function updateTopics(preferred = topicSelect.value) {
  const courseId = courseSelect.value;
  const stocked = new Set(bank.filter((item) => item.courseId === courseId).map(({ topicId }) => topicId));
  const topics = catalog[courseId].topics.filter(({ id }) => stocked.has(id)).map(({ id, label }) => [id, label]);
  selectOptions(topicSelect, topics, preferred);
  topicSelect.disabled = !topics.length;
  revisionLink.href = revisionOrigin || './?course=' + encodeURIComponent(courseId);
  const saved = casePreferences();
  updateLevels(saved.difficulty, saved.format);
}

function topicCases() {
  return bank.filter(({ courseId, topicId }) => courseId === courseSelect.value && topicId === topicSelect.value);
}

function updateLevels(preferred = levelSelect.value || 'introductory', preferredFormat = formatSelect.value) {
  const options = new Set(topicCases().map(({ difficulty }) => difficulty));
  selectOptions(levelSelect, Object.entries(difficulties).filter(([id]) => options.has(id)), preferred);
  levelSelect.disabled = !options.size;
  updateFormats(preferredFormat);
}

function updateFormats(preferred = formatSelect.value) {
  const options = new Set(topicCases().filter(({ difficulty }) => difficulty === levelSelect.value).map(({ format }) => format));
  const available = Object.entries(formats).filter(([id]) => options.has(id));
  selectOptions(formatSelect, [['', 'All formats'], ...available], preferred);
  formatSelect.disabled = !options.size;
  updateAvailability();
}

function begin() {
  const selected = matches().find(({ id }) => id === caseSelect.value);
  if (!selected) return;
  currentSource = selected;
  const key = 'pharm-study-paper-' + selected.id + '-' + selected.revision;
  let previous = lastPapers.get(key) ?? -1;
  try {
    const saved = localStorage.getItem(key);
    if (saved !== null && /^[0-3]$/.test(saved)) previous = Number(saved);
  } catch {
    // In-memory rotation is available when browser storage is blocked.
  }
  const index = (previous + 1) % paperCount(selected);
  lastPapers.set(key, index);
  try {
    localStorage.setItem(key, String(index));
  } catch {
    // No student answers are persisted.
  }
  current = takePaper(selected, index);
  sectionIndex = 0;
  responses = new Map();
  guideShown = false;
  picker.hidden = true;
  attempt.hidden = false;
  byId('attempt-title').textContent = current.title;
  renderSection();
}

function renderControl(question, field) {
  if (question.type === 'written') {
    const control = element('textarea');
    control.maxLength = 1500;
    control.value = responses.get(question.id) || '';
    control.setAttribute('aria-label', 'Your response');
    control.addEventListener('input', () => responses.set(question.id, control.value));
    field.append(element('p', 'Write a short response using the fictional case details. Compare it with the model answer after finishing.', 'study-help'), control);
    return;
  }
  const options = questionOptions(question, catalog[current.courseId]);
  const lookup = question.type === 'medicine-lookup';
  const selected = new Set(responses.get(question.id) || []);
  const status = element('p', '', 'study-help');
  status.setAttribute('role', 'status');
  const list = element('div', '', 'study-choice-list');
  const searchStatus = element('p', '', 'study-help');
  searchStatus.setAttribute('role', 'status');
  const clear = button('Clear selection', () => {
    selected.clear();
    updateSelection();
    if (search) search.focus();
  }, 'button subtle');

  function updateSelection() {
    responses.set(question.id, [...selected]);
    status.textContent = selected.size
      ? 'Selected ' + selected.size + ' of ' + question.count + ' · ' + options.filter(({ id }) => selected.has(id)).map(({ label }) => label).join(', ')
      : lookup ? 'No medicine selected.' : 'Select ' + question.count + (question.count === 1 ? ' answer.' : ' answers.');
    clear.disabled = !selected.size;
    for (const input of list.querySelectorAll('input')) {
      input.checked = selected.has(input.value);
      input.disabled = question.count > 1 && selected.size >= question.count && !input.checked;
    }
  }

  function renderOptions(view) {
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
    updateSelection();
  }

  let search;
  if (lookup) {
    field.append(element('p', 'Medicine lookup', 'study-help'));
    const tools = element('div', '', 'study-lookup');
    search = element('input');
    search.type = 'search';
    search.id = 'search-' + question.id;
    const label = element('label', 'Search medicines');
    label.htmlFor = search.id;
    const classSelect = element('select');
    classSelect.id = 'class-' + question.id;
    const classLabel = element('label', 'Therapeutic class');
    classLabel.htmlFor = classSelect.id;
    const classes = [...new Set(options.flatMap(({ classes }) => classes))].sort((a, b) => a.localeCompare(b, 'en-AU'));
    selectOptions(classSelect, [['', 'All classes'], ...classes.map((name) => [name, name])]);
    tools.append(label, search, classLabel, classSelect, searchStatus);
    field.append(tools);
    const refresh = () => {
      const query = search.value.trim().toLowerCase();
      const chosenClass = classSelect.value;
      const results = query.length >= 2 ? options.filter(({ label, classes }) =>
        label.toLowerCase().includes(query) && (!chosenClass || classes.includes(chosenClass))) : [];
      searchStatus.textContent = query.length < 2 ? 'Enter at least two letters of the medicine’s name.' :
        results.length ? (results.length > 12 ? 'First 12 of ' + results.length + ' matches. Keep typing to narrow the list.' :
          results.length + (results.length === 1 ? ' match found.' : ' matches found.')) : 'No medicines match that search.';
      renderOptions(results.slice(0, 12));
    };
    search.addEventListener('input', refresh);
    classSelect.addEventListener('change', refresh);
    refresh();
  } else {
    field.append(element('p', 'Multiple choice', 'study-help'));
    renderOptions(options);
  }
  field.append(status, list, clear);
}

function renderSection(focusQuestion) {
  const section = current.sections[sectionIndex];
  const before = current.sections.slice(0, sectionIndex).reduce((total, item) => total + item.questions.length, 0);
  const layout = element('div', '', 'study-layout');
  const story = element('aside', '', 'study-card study-panel study-scenario');
  const heading = element('h3', sectionIndex ? 'Follow-up ' + sectionIndex : 'Scenario');
  heading.tabIndex = -1;
  story.append(heading);
  story.append(element('p', 'Section ' + (sectionIndex + 1) + ' of ' + current.sections.length, 'study-help'));
  for (const step of current.sections.slice(0, sectionIndex + 1)) story.append(element('p', step.scenario));
  if (current.kind === 'preview') story.append(element('p', 'Local revision-card example', 'study-help'));
  const panel = element('div', '', 'study-card study-panel');
  section.questions.forEach((question, index) => {
    const field = element('fieldset', '', 'study-question');
    field.id = 'question-' + question.id;
    field.tabIndex = -1;
    field.append(element('legend', 'Q' + (before + index + 1) + '. ' + question.prompt + ' (' + question.marks + (question.marks === 1 ? ' mark)' : ' marks)')));
    renderControl(question, field);
    panel.append(field);
  });
  const final = sectionIndex === current.sections.length - 1;
  const actions = element('div', '', 'study-actions');
  if (sectionIndex) actions.append(button('Previous section', () => {
    sectionIndex -= 1;
    renderSection();
  }, 'button subtle'));
  actions.append(button(final ? 'Review and mark' : 'Continue to follow-up', () => {
    if (final) renderAttemptReview();
    else {
      sectionIndex += 1;
      renderSection();
    }
  }));
  panel.append(actions);
  layout.append(story, panel);
  content.replaceChildren(layout);
  const focusTarget = focusQuestion && byId('question-' + focusQuestion);
  (focusTarget || heading).focus();
}

function renderAttemptReview() {
  const panel = element('section', '', 'study-card study-panel');
  const heading = element('h3', 'Review your attempt');
  heading.tabIndex = -1;
  const questions = current.sections.flatMap(({ questions }, section) => questions.map((question) => ({ question, section })));
  const incomplete = questions.flatMap(({ question, section }, index) => {
    const response = responses.get(question.id);
    const done = question.type === 'written' ? Boolean(response?.trim()) : response?.length === question.count;
    return done ? [] : [{ id: question.id, section, number: index + 1 }];
  });
  panel.append(heading, element('p', incomplete.length ?
    'Unanswered or incomplete · ' + incomplete.map(({ number }) => 'Q' + number).join(', ') + '.' :
    'All questions have a response. You can return to your answers or open the marking guide.'));
  if (incomplete.length) {
    const shortcuts = element('div', '', 'study-question-links');
    for (const { id, section, number } of incomplete) {
      shortcuts.append(button('Go to question ' + number, () => {
        sectionIndex = section;
        renderSection(id);
      }, 'button subtle'));
    }
    panel.append(shortcuts);
  }
  const actions = element('div', '', 'study-actions');
  actions.append(button('Return to answers', () => renderSection(), 'button subtle'), button('Show marking guide', renderGuide));
  panel.append(actions);
  content.replaceChildren(panel);
  heading.focus();
}

function renderReferences(group, ids) {
  if (!current.evidence || !ids.length) return;
  const references = element('ul', '', 'study-ref');
  for (const id of ids) {
    const source = current.evidence.find((item) => item.id === id);
    const row = element('li', source.type === 'course' ? 'Course · ' : 'Australian clinical reference · ');
    const label = element(source.url ? 'a' : 'span', source.title);
    if (source.url) setReferenceLink(label, source.url);
    row.append(label, document.createTextNode(' · ' + source.edition + ' · ' + source.locator));
    references.append(row);
  }
  group.append(references);
}

function renderGuide() {
  guideShown = true;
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
      const names = new Map(questionOptions(question, catalog[current.courseId]).map(({ id, label }) => [id, label]));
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
  actions.append(button(paperCount(currentSource) > 1 ? 'New questions on this case' : 'Practise this case again', begin),
    button('Change filters', exit, 'button subtle'));
  panel.append(actions);
  content.replaceChildren(panel);
  title.focus();
}

function requestExit() {
  const hasAnswers = responses && [...responses.values()].some((answer) =>
    Array.isArray(answer) ? answer.length > 0 : answer.trim().length > 0);
  if (!guideShown && hasAnswers) {
    byId('study-discard').showModal();
    return;
  }
  exit();
}

function exit() {
  attempt.hidden = true;
  picker.hidden = false;
  content.replaceChildren();
  responses = null;
  byId('picker-title').focus();
}

const params = new URLSearchParams(location.search);
selectOptions(courseSelect, Object.entries(catalog).map(([id, course]) => [id, course.code]), params.get('course'));
selectOptions(levelSelect, Object.entries(difficulties), 'introductory');
updateTopics(params.get('topic'));
courseSelect.addEventListener('change', () => updateTopics());
topicSelect.addEventListener('change', () => updateLevels());
levelSelect.addEventListener('change', () => {
  updateFormats();
  rememberCasePreferences();
});
formatSelect.addEventListener('change', () => {
  updateAvailability();
  rememberCasePreferences();
});
start.addEventListener('click', begin);
byId('study-exit').addEventListener('click', requestExit);
byId('study-keep').addEventListener('click', () => byId('study-discard').close());
byId('study-discard-confirm').addEventListener('click', () => {
  byId('study-discard').close();
  exit();
});
byId('study-load').hidden = true;
picker.hidden = false;
