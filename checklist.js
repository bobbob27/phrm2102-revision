'use strict';

const byId = (id) => document.getElementById(id);
const homePageTitle = document.title;
const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const alphabetically = (a, b) => a.title.localeCompare(b.title, 'en-AU');
const compactStudy = matchMedia('(max-width: 38rem)');
const storageKey = activeCourseId + '-revision-v1';
const maxProgressFileSize = 64 * 1024;
const categories = [
  'Therapeutic class', 'Mechanism of action', 'Indications', 'Therapeutic benefits',
  'Adverse effects', 'Contraindications and precautions', 'Drug interactions',
  'Monitoring', 'Class differences', 'Safety and counselling',
];
const masteredMask = (1 << categories.length) - 1;
const interactionCategory = categories.indexOf('Drug interactions');
const structuredAnswers = {
  4: {
    data: structuredSafety, classLabel: 'Shared class effects', priorityLabel: 'Priority adverse effects',
    moreLabel: 'More adverse effect notes', section: 'section 4.8',
  },
  5: {
    data: structuredSafety, classLabel: 'Shared class precautions', priorityLabel: 'Priority precautions',
    moreLabel: 'More precaution notes', section: 'sections 4.3 and 4.4',
  },
  7: {
    data: structuredPractice, classLabel: 'Shared class monitoring', priorityLabel: 'Priority monitoring',
    moreLabel: 'More monitoring notes',
  },
  9: {
    data: structuredPractice, classLabel: 'Shared class counselling', priorityLabel: 'Priority counselling',
    moreLabel: 'More counselling notes',
  },
};
const classEntries = new Map();
const medicines = new Map();
const checkboxes = new Map();
const aliases = {
  Bivalirudin: 'Angiomax',
  Danaparoid: 'Orgaran',
  Dexamethasone: 'Dexmethsone',
  Eltrombopag: 'Revolade',
  Ethambutol: 'Myambutol',
  Flucloxacillin: 'Flopen',
  'Inactivated influenza vaccine': 'Flucelvax influenza vaccination flu vaccine',
  'Intravenous immunoglobulin': 'IVIG IV Ig Privigen',
  Nitrofurantoin: 'Nitrodantin Macrodantin',
  Prednisolone: 'Panafcortelone Solone',
  Rituximab: 'MabThera Truxima rituxmab',
  Romiplostim: 'Nplate',
  'Sofosbuvir/velpatasvir': 'Epclusa',
  Trimethoprim: 'Alprim Triprim',
  'Umeclidinium/vilanterol': 'Anoro',
  Alteplase: 'Actilyse',
  Azithromycin: 'Zithromax',
  Clarithromycin: 'Klacid',
  Fondaparinux: 'Arixtra',
  Tenecteplase: 'Metalyse',
  'Glyceryl trinitrate': 'GTN nitroglycerin',
  Hydrochlorothiazide: 'HCTZ',
  'Sodium valproate': 'valproic acid',
  'Nicotine patch': 'NRT',
  'Nicotine gum': 'NRT',
  'Nicotine lozenge': 'NRT',
};

function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function searchText(text) {
  return text.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

function matches(query, text) {
  const prepared = searchText(text);
  return searchText(query).split(' ').every((word) => prepared.includes(word));
}

const areas = activeCourse.areas.map((area) => {
  const entries = new Set();
  const groups = area.groups.map(([category, ...names]) => {
    const id = 'class-' + slug(category);
    const entry = classEntries.get(id) || { id, title: category, type: 'class', medicineIds: new Set() };
    classEntries.set(id, entry);
    entries.add(entry);
    const drugs = names.map((title) => {
      const medicineId = slug(title);
      const medicine = medicines.get(medicineId) || {
        id: medicineId, title, type: 'medicine', classes: new Set(), areas: new Set(),
      };
      medicine.classes.add(entry);
      entry.medicineIds.add(medicineId);
      medicine.areas.add(area.id);
      medicines.set(medicineId, medicine);
      entries.add(medicine);
      return medicine;
    });
    return { entry, drugs };
  });
  return { ...area, groups, entries };
});
const sortedMedicines = [...medicines.values()].sort(alphabetically);
const sortedClasses = [...classEntries.values()].sort(alphabetically);
const courseState = activeCourseId === 'phrm2102' ? {} : { course: activeCourseId };
const freshState = () => ({ version: 1, ...courseState, classes: [], knowledge: {}, last: '' });
let state = freshState();
let storageAvailable = true;
let storageWarning = '';
let selectedMedicine;
let availableMedicines = sortedMedicines;
let answerDetails = [];
let compactMedicineOpen = false;

function parseProgress(text) {
  const data = JSON.parse(text);
  if ((data?.course ?? 'phrm2102') !== activeCourseId) {
    throw new Error('wrong-course');
  }
  if (data?.version !== 1 || !Array.isArray(data.classes) ||
      !data.knowledge || typeof data.knowledge !== 'object' || Array.isArray(data.knowledge) ||
      typeof data.last !== 'string' || !data.classes.every((id) => typeof id === 'string') ||
      !Object.values(data.knowledge).every((mask) => Number.isInteger(mask) && mask >= 0 && mask <= masteredMask)) {
    throw new Error('Unexpected progress format');
  }
  return {
    version: 1,
    ...courseState,
    classes: [...new Set(data.classes.filter((id) => classEntries.has(id)))],
    knowledge: Object.fromEntries(Object.entries(data.knowledge).filter(([id]) => medicines.has(id))),
    last: medicines.has(data.last) ? data.last : '',
  };
}

try {
  const saved = localStorage.getItem(storageKey);
  if (saved !== null) state = parseProgress(saved);
} catch (error) {
  storageAvailable = false;
  storageWarning = error.name === 'SecurityError'
    ? 'This browser limits local saving. Export progress before leaving.'
    : 'Could not read your saved progress. New changes stay in this tab until you import a backup or reset progress.';
}

function showStatus(message) {
  byId('status').hidden = false;
  byId('status').textContent = message;
}

function withProgressLock(task) {
  if (!navigator.locks) return Promise.resolve(task());
  let started = false;
  return navigator.locks.request(storageKey, () => {
    started = true;
    return task();
  }).catch((error) => {
    if (started) throw error;
    return task();
  });
}

function saveChange(change, replace = false) {
  return withProgressLock(() => {
    let next = state;
    let canSave = true;
    if (!replace && storageAvailable) {
      try {
        const saved = localStorage.getItem(storageKey);
        next = saved === null ? freshState() : parseProgress(saved);
      } catch {
        canSave = false;
        storageWarning = 'Could not read your saved progress. New changes stay in this tab until you import a backup or reset progress.';
      }
    } else if (!replace) {
      canSave = false;
    }
    state = change(next);
    if (canSave) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(state));
        storageWarning = '';
      } catch {
        canSave = false;
        storageWarning = 'This browser could not save progress. Export progress before leaving.';
      }
    }
    storageAvailable = canSave;
    updateStorageWarning();
    refreshProgress();
    return canSave;
  });
}

function knowledge(medicine) {
  return state.knowledge[medicine.id] || 0;
}

function isMastered(entry) {
  return entry.type === 'class' ? state.classes.includes(entry.id) : knowledge(entry) === masteredMask;
}

function setKnowledge(medicine, revise) {
  return saveChange((progress) => {
    const mask = revise(progress.knowledge[medicine.id] || 0);
    if (mask) progress.knowledge[medicine.id] = mask;
    else delete progress.knowledge[medicine.id];
    return progress;
  });
}

function makeCheck(entry) {
  const input = node('input', 'mastery');
  input.type = 'checkbox';
  input.setAttribute('aria-label', 'Master ' + entry.title);
  if (!checkboxes.has(entry)) checkboxes.set(entry, []);
  checkboxes.get(entry).push(input);
  input.addEventListener('change', () => {
    const checked = input.checked;
    if (entry.type === 'medicine') {
      setKnowledge(entry, () => checked ? masteredMask : 0);
    } else {
      saveChange((progress) => {
        progress.classes = progress.classes.filter((id) => id !== entry.id);
        if (checked) progress.classes.push(entry.id);
        return progress;
      });
    }
  });
  return input;
}

function openGroup(group, opened) {
  group.medicineList.hidden = !opened;
  group.button.setAttribute('aria-expanded', String(opened));
}

for (const [index, area] of areas.entries()) {
  area.element = node('details', 'area');
  area.element.id = area.id;
  area.element.open = index === 0;
  const heading = node('summary', 'area-heading');
  const areaTitle = node('span', 'area-title', area.title);
  if (area.supplementary) areaTitle.append(node('span', 'scope-tag', 'Supplementary'));
  area.count = node('span', 'area-count');
  heading.append(areaTitle, area.count, node('span', 'chevron'));
  area.element.append(heading, node('p', 'area-focus', area.focus));

  const groupList = node('div', 'groups');
  for (const [groupIndex, group] of area.groups.entries()) {
    group.element = node('div', 'group');
    const row = node('div', 'group-heading');
    group.check = makeCheck(group.entry);
    group.button = node('button', 'group-toggle');
    group.button.type = 'button';
    group.count = node('span', 'group-count');
    group.button.append(node('span', 'group-name', group.entry.title), group.count, node('span', 'chevron'));
    row.append(group.check, group.button);
    group.medicineList = node('ul', 'medicine-list');
    group.medicineList.id = area.id + '-' + group.entry.id;
    group.button.setAttribute('aria-controls', group.medicineList.id);
    group.rows = group.drugs.map((medicine) => {
      const item = node('li', 'medicine-row');
      const link = node('a', '', medicine.title);
      link.href = medicineHref(medicine, area.id, group.entry.id);
      link.addEventListener('click', (event) => {
        if (!isPlainClick(event)) return;
        event.preventDefault();
        if (location.hash !== link.hash) {
          saveRevisionContext(link);
          history.pushState({ checklistReturn: location.hash || '#checklist' }, '', link.hash);
        }
        applyRoute(true);
      });
      item.append(makeCheck(medicine), link);
      group.medicineList.append(item);
      return { medicine, item };
    });
    appendClassProcesses(group.medicineList, group.entry.title);
    group.button.addEventListener('click', () => openGroup(group, group.medicineList.hidden));
    openGroup(group, index === 0 && groupIndex === 0);
    group.element.append(row, group.medicineList);
    groupList.append(group.element);
  }
  area.element.append(groupList);
  byId('areas').append(area.element);
  area.element.addEventListener('toggle', refreshExpandLabel);

  for (const id of ['desktop-areas', 'mobile-areas']) {
    const item = node('li');
    const link = node('a', '', area.title);
    link.href = '#' + area.id;
    link.addEventListener('click', () => {
      document.querySelector('.mobile-nav').open = false;
      if (area.element.hidden) {
        byId('search').value = '';
        byId('filter').value = 'all';
        applyFilters();
      }
      area.element.open = true;
      if (location.hash === link.hash) area.element.scrollIntoView();
    });
    item.append(link);
    byId(id).append(item);
  }
}

function visibleAreas() {
  return areas.filter((area) => !area.element.hidden);
}

function allExpanded(area) {
  return area.element.open && area.groups.every((group) =>
    group.element.hidden || group.button.disabled || !group.medicineList.hidden);
}

function refreshExpandLabel() {
  const visible = visibleAreas();
  byId('toggle-areas').disabled = !visible.length;
  byId('toggle-areas').textContent = visible.length && visible.every(allExpanded) ? 'Collapse all' : 'Expand all';
}

function applyFilters(expand = false) {
  const query = byId('search').value;
  const filter = byId('filter').value;
  const passes = (entry) => filter === 'all' || isMastered(entry) === (filter === 'done');
  for (const area of areas) {
    for (const group of area.groups) {
      const context = area.title + ' ' + group.entry.title;
      const classMatches = matches(query, context) && passes(group.entry);
      for (const { medicine, item } of group.rows) {
        item.hidden = !matches(query, context + ' ' + medicine.title + ' ' + (aliases[medicine.title] || '')) || !passes(medicine);
      }
      const visible = group.rows.filter(({ item }) => !item.hidden).length;
      group.count.textContent = visible + (visible === 1 ? ' medicine' : ' medicines');
      group.check.classList.toggle('filtered-out', !classMatches);
      group.element.hidden = !classMatches && visible === 0;
      group.button.disabled = visible === 0;
      if (visible === 0) openGroup(group, false);
      if (expand && visible > 0) openGroup(group, Boolean(query) || filter !== 'all');
    }
    area.element.hidden = area.groups.every((group) => group.element.hidden);
    if (expand && !area.element.hidden) area.element.open = Boolean(query) || filter !== 'all' || area === areas[0];
  }
  byId('empty').hidden = visibleAreas().length !== 0;
  refreshExpandLabel();
  if (!byId('class-layout').hidden) updateCaseStudyLink();
}

byId('toggle-areas').addEventListener('click', () => {
  const visible = visibleAreas();
  const opening = !visible.every(allExpanded);
  for (const area of visible) {
    area.element.open = opening;
    for (const group of area.groups) openGroup(group, opening && !group.button.disabled);
  }
  refreshExpandLabel();
});
for (const group of areas.flatMap((area) => area.groups)) {
  group.button.addEventListener('click', refreshExpandLabel);
}
byId('search').addEventListener('input', () => applyFilters(true));
byId('filter').addEventListener('change', () => applyFilters(true));

const tally = (entries) => [...entries].filter(isMastered).length;
const percentage = (done, total) => Math.round(100 * done / total);

function refreshProgress() {
  for (const [entry, inputs] of checkboxes) {
    const checked = isMastered(entry);
    for (const input of inputs) {
      input.checked = checked;
      input.indeterminate = entry.type === 'medicine' && !checked && knowledge(entry) > 0;
    }
  }
  const classCount = tally(classEntries.values());
  const medicineCount = tally(medicines.values());
  const partialCount = [...medicines.values()].filter((medicine) => knowledge(medicine) > 0 && !isMastered(medicine)).length;
  const total = classEntries.size + medicines.size;
  const done = classCount + medicineCount;
  byId('percentage').textContent = percentage(done, total) + '%';
  byId('overall-progress').max = total;
  byId('overall-progress').value = done;
  byId('progress-summary').textContent = [
    classCount + '/' + classEntries.size + ' classes',
    medicineCount + '/' + medicines.size + ' medicines',
    partialCount ? partialCount + ' in progress' : '',
  ].filter(Boolean).join(' · ');
  for (const area of areas) {
    const completed = tally(area.entries);
    area.count.textContent = completed + '/' + area.entries.size + ' · ' + percentage(completed, area.entries.size) + '%';
  }
  applyFilters();
  refreshStudyProgress();
}

function productReference(medicine) {
  const page = australianProductPages[medicine.title];
  const specific = activeMedicineReferences[medicine.title];
  if (specific) return specific;
  if (page) {
    return ['Australian Product Information', 'https://www.safetyandquality.gov.au/medicine-finder/' + page];
  }
  return generalReference;
}

function noteList(rows, className) {
  const list = node('ul', className);
  for (const [topic, explanation] of rows) {
    const item = node('li');
    item.append(node('strong', '', topic), node('p', '', explanation));
    list.append(item);
  }
  return list;
}

function appendMoreNotes(content, rows, title, listClass) {
  if (!rows.length) return;
  const extra = node('details', 'answer-extra');
  const heading = node('summary', '', title);
  heading.append(node('span', 'chevron'));
  extra.append(heading, noteList(rows, listClass));
  content.append(extra);
}

function appendAnswerSource(content, [label, href], help) {
  const source = node('p', 'answer-source');
  const link = node('a', '', label);
  setReferenceLink(link, href);
  source.append(link, help);
  content.append(source);
}

function isProductInformationReference([label]) {
  return /\b(?:PI|Product Information)\b/i.test(label);
}

function interactionNotesFor(medicine, primaryClass) {
  const name = medicine.title;
  return activeCourse.interactions?.[name] ??
    (activeCourse.medicineNotes?.[name]?.[interactionCategory] || activeCourse.classNotes?.[primaryClass.title]
      ? { priority: [], replace: true } : medicineInteractions[name] || {});
}

function classInteractionNotes(className) {
  return activeCourse.classNotes?.[className] ? [] : classInteractions[className] || [];
}

function renderInteractions(content, medicine, primaryClass, fallback) {
  const { priority = [], more = [], replace = false } = interactionNotesFor(medicine, primaryClass);
  const shared = replace ? [] : classInteractionNotes(primaryClass.title);

  if (priority.length) {
    content.append(node('p', 'note-type', medicine.title), noteList(priority, 'interaction-list'));
  }
  if (shared.length) {
    const label = primaryClass.medicineIds.size > 1 ? 'Shared class interactions' : 'Priority interactions';
    content.append(node('p', 'note-type', label), noteList(shared, 'interaction-list'));
  }
  if (!priority.length && !shared.length) content.append(node('p', '', fallback));
  appendMoreNotes(content, more, 'More interaction notes', 'interaction-list');

  const reference = productReference(medicine);
  let help = '';
  if (reference[1] === generalReference[1]) {
    help = ' · Look up the product and check section 4.5 where available.';
  } else if (isProductInformationReference(reference)) {
    help = ' · See section 4.5 for the product’s interaction details.';
  }
  appendAnswerSource(content, reference, help);
}

function renderStructuredAnswer(content, medicine, primaryClass, index, fallback, hasSpecific) {
  const format = structuredAnswers[index];
  if (!format) return false;
  if (activeCourse.medicineNotes?.[medicine.title]?.[index] || activeCourse.classNotes?.[primaryClass.title]) return false;

  const { data, classLabel, priorityLabel, moreLabel, section } = format;
  const { priority = [], more = [], replace = false } = data.medicines?.[medicine.title]?.[index] || {};
  const shared = replace ? {} : (data.classes?.[primaryClass.title]?.[index] || {});
  const classPriority = shared.priority || [];
  const extra = [...more, ...(shared.more || [])];
  if (!priority.length && !classPriority.length && !extra.length) return false;

  if (priority.length) {
    content.append(node('p', 'note-type', medicine.title), noteList(priority, 'answer-list'));
  } else if (hasSpecific || !classPriority.length) {
    if (hasSpecific) content.append(node('p', 'note-type', medicine.title));
    content.append(node('p', 'answer-intro', fallback));
  }
  if (classPriority.length) {
    const label = primaryClass.medicineIds.size > 1 ? classLabel : priorityLabel;
    content.append(node('p', 'note-type', label), noteList(classPriority, 'answer-list'));
  }
  appendMoreNotes(content, extra, moreLabel, 'answer-list');

  const reference = data.references?.[medicine.title] || productReference(medicine);
  const general = reference[1] === generalReference[1];
  let help = general ? ' · Look up the specific product.' : '';
  if (section && general) {
    help = ' · Look up the product and check ' + section + ' where available.';
  } else if (section && isProductInformationReference(reference)) {
    help = ' · See ' + section + '.';
  }
  appendAnswerSource(content, reference, help);
  return true;
}

function appendMedicationAnswer(content, medicine, primaryClass, shared, specific, index, processOrigin = medicine.title) {
  const answer = index ? specific[index] || shared[index - 1] : primaryClass.title + '.';
  if (index === interactionCategory) {
    renderInteractions(content, medicine, primaryClass, answer);
  } else if (!renderStructuredAnswer(content, medicine, primaryClass, index, answer, Boolean(specific[index]))) {
    if (index && !specific[index] && primaryClass.medicineIds.size > 1) {
      content.append(node('span', 'note-type', 'Class note'));
    }
    content.append(answerWithProcessLinks(answer, primaryClass.title, processOrigin, categories[index]));
  }
}

function medicineReferencesFor(medicine) {
  return [
    productReference(medicine), structuredSafety.references?.[medicine.title],
    activeCourse.practiceReferences?.[medicine.title] || structuredPractice.references?.[medicine.title],
    ...(medicineFormulationReferences[medicine.title] || []),
    ...[...medicine.areas].map((id) => activeAreaReferences[id]),
  ].filter(Boolean);
}

function renderStudy(medicine) {
  selectedMedicine = medicine;
  byId('study-card').hidden = !medicine;
  byId('no-medicine').hidden = Boolean(medicine);
  if (!medicine) {
    updateCompareAnchor();
    return;
  }

  byId('medicine-title').textContent = medicine.title;
  const primaryClass = [...medicine.classes][0];
  const shared = activeClassNotes[primaryClass.title].split('|');
  const specific = activeMedicineNotes[medicine.title] || {};
  answerDetails = categories.map((title, index) => {
    const row = node('div', 'recall-row');
    const input = node('input', 'mastery');
    input.type = 'checkbox';
    input.setAttribute('aria-label', 'Master ' + title);
    input.addEventListener('change', () => {
      const bit = 1 << index;
      const checked = input.checked;
      setKnowledge(medicine, (current) => checked ? current | bit : current & ~bit);
    });
    const check = node('label', 'recall-check');
    check.append(input);
    const detail = node('details', 'answer');
    const summary = node('summary', '', title);
    summary.append(node('span', 'chevron'));
    const content = node('div', 'answer-content');
    appendMedicationAnswer(content, medicine, primaryClass, shared, specific, index);
    detail.append(summary, content);
    detail.addEventListener('toggle', refreshRevealLabel);
    row.append(check, detail);
    return { row, input, detail };
  });
  byId('study-answers').replaceChildren(...answerDetails.map(({ row }) => row));
  const references = new Map([generalReference, ...medicineReferencesFor(medicine)].map(([label, href]) => [href, label]));
  byId('medicine-sources').replaceChildren(...[...references].map(([href, label]) => {
    const item = node('li');
    const link = node('a', '', label);
    setReferenceLink(link, href);
    item.append(link);
    return item;
  }));
  document.querySelector('.study-sources').open = false;
  refreshRevealLabel();
  refreshStudyProgress();
  updateCompareAnchor();
}

function refreshRevealLabel() {
  byId('toggle-answers').textContent = answerDetails.every(({ detail }) => detail.open) ? 'Hide all' : 'Reveal all';
}

function refreshStudyProgress() {
  if (!selectedMedicine) return;
  const mask = knowledge(selectedMedicine);
  let checkedCount = 0;
  for (const [index, { input }] of answerDetails.entries()) {
    input.checked = Boolean(mask & (1 << index));
    if (input.checked) checkedCount += 1;
  }
  byId('medicine-progress').textContent = checkedCount + '/' + categories.length + ' knowledge areas mastered';
  byId('knowledge-progress').value = checkedCount;
  byId('master-medicine').disabled = checkedCount === categories.length;
  const index = availableMedicines.indexOf(selectedMedicine);
  byId('previous-medicine').disabled = index <= 0;
  byId('next-medicine').disabled = index < 0 || index >= availableMedicines.length - 1;
  byId('next-unmastered').disabled = !availableMedicines.some((item) => item !== selectedMedicine && !isMastered(item));
}

updateMedicineClasses();
for (const area of areas) byId('medicine-topic').add(new Option(area.title, area.id));

function updateMedicineClasses(topic, preferred = byId('medicine-class').value) {
  const classes = topic ? sortedClasses.filter((entry) => topic.entries.has(entry)) : sortedClasses;
  const picker = byId('medicine-class');
  picker.replaceChildren(new Option('All classes', ''), ...classes.map(({ title, id }) => new Option(title, id)));
  picker.value = classes.some(({ id }) => id === preferred) ? preferred : '';
}

function medicineHref(medicine, topic, category) {
  const context = new URLSearchParams();
  if (topic) context.set('topic', topic);
  if (category) context.set('class', category);
  return '#medicine/' + medicine.id + (context.size ? '?' + context : '');
}

function currentMedicineHref(medicine) {
  return medicine ? medicineHref(medicine, byId('medicine-topic').value, byId('medicine-class').value) : '#medications';
}

function chooseMedicine(medicine, remember = true) {
  if (medicine && remember && state.last !== medicine.id) {
    saveChange((progress) => ({ ...progress, last: medicine.id }));
  }
  if (medicine) byId('medicine-select').value = medicine.id;
  if (selectedMedicine !== medicine) renderStudy(medicine);
  if (!byId('medications').hidden) updateShareLink(currentMedicineHref(medicine));
}

function filterMedicines(preferred, remember = true) {
  const query = byId('medicine-search').value;
  const exact = searchText(query);
  const category = classEntries.get(byId('medicine-class').value);
  const topic = areas.find(({ id }) => id === byId('medicine-topic').value);
  const topicMedicines = topic && new Set(topic.groups.filter(({ entry }) => !category || entry === category)
    .flatMap(({ drugs }) => drugs));
  const searchMatches = exact ? sortedMedicines.filter((medicine) =>
    matches(query, medicine.title + ' ' + (aliases[medicine.title] || '')))
    .sort((first, second) => Number(searchText(second.title) === exact) - Number(searchText(first.title) === exact)) : sortedMedicines;
  availableMedicines = searchMatches.filter((medicine) =>
    topicMedicines ? topicMedicines.has(medicine) : !category || medicine.classes.has(category));
  const picker = byId('medicine-select');
  picker.replaceChildren(...availableMedicines.map((item) => new Option(item.title, item.id)));
  picker.disabled = !availableMedicines.length;
  chooseMedicine(availableMedicines.includes(preferred) ? preferred : availableMedicines[0], remember);
  renderMedicineMatches(exact, searchMatches, topic, category);
  refreshStudyProgress();
  updateCaseStudyLink();
}

function renderMedicineMatches(query, allMatches, topic, category) {
  const showing = Boolean(query && availableMedicines.length);
  const limit = 6;
  byId('medicine-results').hidden = !showing;
  byId('medicine-search-status').textContent = query ? availableMedicines.length +
    (availableMedicines.length === 1 ? ' matching medicine' : ' matching medicines') : '';
  byId('medicine-more-matches').hidden = availableMedicines.length <= limit;
  byId('medicine-matches').replaceChildren(...(showing ? availableMedicines.slice(0, limit) : []).map((medicine) => {
    const item = node('li');
    const choice = node('button', 'compare-choice', medicine.title);
    choice.type = 'button';
    choice.addEventListener('click', () => moveToMedicine(medicine));
    item.append(choice);
    return item;
  }));
  const explanation = byId('medicine-filter-explanation');
  const filters = [topic?.title, category?.title].filter(Boolean);
  explanation.hidden = !(query && allMatches.length && !availableMedicines.length && filters.length);
  explanation.textContent = explanation.hidden ? '' : 'Matches for this search are outside ' + filters.join(' · ') + '.';
}

byId('medicine-select').addEventListener('change', () => selectMedicineForStudy(medicines.get(byId('medicine-select').value)));
byId('medicine-search').addEventListener('input', () => filterMedicines(selectedMedicine));
byId('medicine-class').addEventListener('change', () => filterMedicines(selectedMedicine));
byId('medicine-topic').addEventListener('change', ({ currentTarget }) => {
  updateMedicineClasses(areas.find(({ id }) => id === currentTarget.value));
  filterMedicines(selectedMedicine);
});
function clearMedicineFilters(keepSearch = false) {
  if (!keepSearch) byId('medicine-search').value = '';
  byId('medicine-topic').value = '';
  updateMedicineClasses(undefined, '');
}
byId('clear-medicine-filters').addEventListener('click', () => {
  clearMedicineFilters(!byId('medicine-filter-explanation').hidden);
  filterMedicines(medicines.get(state.last));
  if (compactStudy.matches) setCompactMedicinePicker(true);
  byId('medicine-search').focus();
});
byId('master-medicine').addEventListener('click', () => setKnowledge(selectedMedicine, () => masteredMask));
byId('toggle-answers').addEventListener('click', () => {
  const opening = !answerDetails.every(({ detail }) => detail.open);
  for (const { detail } of answerDetails) {
    detail.open = opening;
    if (!opening) {
      const extra = detail.querySelector('.answer-extra');
      if (extra) extra.open = false;
    }
  }
  refreshRevealLabel();
});
function selectMedicineForStudy(medicine) {
  if (!medicine) return;
  if (compareTarget) {
    closeComparison();
  }
  chooseMedicine(medicine);
}

function moveToMedicine(medicine) {
  if (!medicine) return;
  setCompactMedicinePicker(false);
  selectMedicineForStudy(medicine);
  focusRevisionHeading('medicine-title');
}
byId('previous-medicine').addEventListener('click', () => moveToMedicine(availableMedicines[availableMedicines.indexOf(selectedMedicine) - 1]));
byId('next-medicine').addEventListener('click', () => moveToMedicine(availableMedicines[availableMedicines.indexOf(selectedMedicine) + 1]));
byId('next-unmastered').addEventListener('click', () => {
  const index = availableMedicines.indexOf(selectedMedicine);
  const remaining = [...availableMedicines.slice(index + 1), ...availableMedicines.slice(0, index)];
  const next = remaining.find((medicine) => !isMastered(medicine));
  moveToMedicine(next);
});

function isPlainClick(event) {
  return !event.defaultPrevented && event.button === 0 &&
    !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

function saveRevisionContext(trigger) {
  const container = trigger.closest('[id]');
  const links = container === trigger ? [] : [...container.querySelectorAll('a')];
  const view = {
    scroll: scrollY,
    focus: { id: container.id, link: links.indexOf(trigger) },
    checklist: {
      search: byId('search').value,
      progress: byId('filter').value,
      areas: areas.filter((area) => area.element.open).map((area) => area.id),
      groups: areas.flatMap((area) => area.groups.filter((group) => !group.medicineList.hidden)
        .map((group) => group.medicineList.id)),
      guide: document.querySelector('.study-guide').open,
    },
    processSearch: byId('process-search').value,
    processOpen: [...byId('process-card').querySelectorAll('details')].map((detail) => detail.open),
  };
  if (!byId('medications').hidden) {
    view.medicine = {
      id: selectedMedicine?.id,
      search: byId('medicine-search').value,
      topic: byId('medicine-topic').value,
      category: byId('medicine-class').value,
      compare: compareTarget,
      picker: byId('compare-picker').open,
      medicinePicker: compactMedicineOpen,
      compareAll: byId('compare-all').open,
      compareSearch: byId('compare-search').value,
      studyOpen: [...byId('study-card').querySelectorAll('details')].map((detail) => detail.open),
      comparisonOpen: [...byId('comparison-card').querySelectorAll('details')].map((detail) => detail.open),
    };
  }
  history.replaceState({ ...history.state, revisionView: view }, '');
}

function restoreChecklist(view) {
  const saved = view.checklist;
  byId('search').value = saved.search;
  byId('filter').value = saved.progress;
  document.querySelector('.study-guide').open = saved.guide;
  applyFilters();
  for (const area of areas) {
    area.element.open = saved.areas.includes(area.id);
    for (const group of area.groups) {
      openGroup(group, !group.button.disabled && saved.groups.includes(group.medicineList.id));
    }
  }
  refreshExpandLabel();
  byId('process-search').value = view.processSearch;
  renderProcessLibrary();
}

function restoreDisclosures(container, open) {
  for (const [index, detail] of container.querySelectorAll('details').entries()) {
    detail.open = Boolean(open[index]);
  }
}

function restoreRevisionPosition(view, fallback) {
  requestAnimationFrame(() => {
    const container = byId(view.focus.id);
    const origin = view.focus.link < 0 ? container : container?.querySelectorAll('a')[view.focus.link];
    if (origin?.getClientRects().length) origin.focus({ preventScroll: true });
    if (!origin || document.activeElement !== origin) byId(fallback)?.focus({ preventScroll: true });
    window.scrollTo(0, view.scroll);
  });
}

function applyRoute(focus = false, view) {
  const path = location.hash.slice(1);
  const home = !path ? !hasRequestedCourse : path === 'courses';
  byId('course-home').hidden = !home;
  byId('course-workspace').hidden = home;
  byId('all-courses').hidden = home;
  byId('course-progress-options').hidden = home;
  byId('course-profile').hidden = home;
  byId('course-profile-separator').hidden = home;
  document.title = home ? homePageTitle : activeCourse.code + ' | Pharm After Class';
  if (home) {
    updateShareLink('', true);
    byId('skip-to-content').hash = 'courses-title';
    if (view) restoreRevisionPosition(view, 'courses-title');
    else if (focus) focusProcessDestination(byId('courses-title'));
    return;
  }
  const medicationView = path === 'medications' || path.startsWith('medicine/');
  const processView = isProcessRoute(path);
  byId('class-layout').hidden = medicationView || processView;
  byId('medications').hidden = !medicationView;
  byId('processes').hidden = !processView;
  if (!medicationView) updateCaseStudyLink();
  byId('class-view').setAttribute('aria-current', medicationView || processView ? 'false' : 'page');
  byId('medicine-view').setAttribute('aria-current', medicationView ? 'page' : 'false');
  byId('process-view').setAttribute('aria-current', processView ? 'page' : 'false');
  if (view) restoreChecklist(view);
  if (processView) {
    const heading = renderProcessRoute(path, focus, Boolean(view));
    byId('skip-to-content').hash = heading;
    updateShareLink(heading === 'process-title' ? location.hash : '#processes');
    if (view) {
      restoreDisclosures(byId('process-card'), view.processOpen);
      restoreRevisionPosition(view, heading);
    }
    return;
  }
  updateShareLink(medicationView && selectedMedicine ? currentMedicineHref(selectedMedicine) : location.hash);
  byId('skip-to-content').hash = medicationView ? currentMedicineHeading() : 'checklist-title';
  if (!medicationView) {
    if (view) {
      restoreRevisionPosition(view, 'checklist-title');
      return;
    }
    const area = areas.find((item) => item.id === path);
    if (area && !area.element.hidden) {
      area.element.open = true;
      focusProcessDestination(area.element.querySelector('summary'));
    } else if (focus) focusProcessDestination(byId('checklist-title'));
    return;
  }
  const medicineLink = path.startsWith('medicine/');
  const [medicineId, context] = path.slice('medicine/'.length).split('?');
  const linked = medicineLink ? medicines.get(medicineId) : undefined;
  byId('missing-medicine').hidden = !medicineLink || Boolean(linked);
  const checklistReturn = history.state?.checklistReturn;
  const backToChecklist = byId('back-to-checklist');
  backToChecklist.hidden = !checklistReturn;
  backToChecklist.hash = checklistReturn || '#checklist';
  if (view?.medicine) {
    const saved = view.medicine;
    byId('medicine-search').value = saved.search;
    byId('medicine-topic').value = saved.topic;
    updateMedicineClasses(areas.find(({ id }) => id === saved.topic), saved.category);
    compareTarget = saved.compare;
    filterMedicines(medicines.get(saved.id), false);
    updateCompareAnchor();
    if (saved.compareSearch !== undefined) {
      byId('compare-search').value = saved.compareSearch;
      byId('compare-all').open = saved.compareAll;
      renderCompareChoices();
    }
    setCompactMedicinePicker(Boolean(saved.medicinePicker));
    byId('compare-picker').open = saved.picker;
    const studyCard = byId('study-card');
    restoreDisclosures(studyCard, saved.studyOpen || saved.open || []);
    restoreDisclosures(byId('comparison-card'), saved.comparisonOpen ||
      saved.open?.slice(studyCard.querySelectorAll('details').length) || []);
    restoreRevisionPosition(view, currentMedicineHeading());
    return;
  }
  if (medicineLink) {
    clearMedicineFilters();
    const filters = new URLSearchParams(context);
    const topic = areas.find(({ id, entries }) => id === filters.get('topic') && entries.has(linked));
    const category = classEntries.get(filters.get('class'));
    if (topic) byId('medicine-topic').value = topic.id;
    const hasMatchingClass = linked?.classes.has(category) && (!topic || topic.groups.some(({ entry, drugs }) =>
      entry === category && drugs.includes(linked)));
    updateMedicineClasses(topic, hasMatchingClass ? category.id : '');
    if (compareTarget) {
      compareTarget = '';
      renderCompareChoices();
      renderComparison();
    }
  }
  const fallback = medicines.get(state.last) || medicines.get('bisoprolol');
  filterMedicines(linked || selectedMedicine || fallback);
  if (medicineLink) {
    restoreDisclosures(byId('study-card'), []);
    refreshRevealLabel();
  }
  if (linked && (focus || compactStudy.matches)) focusRevisionHeading(currentMedicineHeading());
  else if (focus) focusProcessDestination(byId(currentMedicineHeading()));
}

window.addEventListener('hashchange', () => applyRoute(true, history.state?.revisionView));
window.addEventListener('pageshow', (event) => {
  if (event.persisted && history.state?.revisionView) applyRoute(false, history.state.revisionView);
});
byId('back-to-checklist').addEventListener('click', (event) => {
  if (!isPlainClick(event) || !history.state?.checklistReturn) return;
  event.preventDefault();
  history.back();
});
function currentMedicineHeading() {
  if (!byId('comparison-card').hidden) return 'comparison-title';
  if (!byId('study-card').hidden) return 'medicine-title';
  return compactStudy.matches ? 'change-medicine' : 'medications-title';
}

function setCompactMedicinePicker(open) {
  compactMedicineOpen = open;
  byId('medicine-picker').hidden = compactStudy.matches && !open;
  const button = byId('change-medicine');
  button.setAttribute('aria-expanded', String(open));
  button.textContent = open ? 'Hide medicine picker' : 'Change medicine';
}

function placeMedicinePickers() {
  const medicine = byId('medicine-picker');
  const comparison = byId('compare-picker');
  if (compactStudy.matches) byId('compact-medicine-panels').append(medicine, comparison);
  else byId('revision-sidebar').append(comparison, medicine);
  setCompactMedicinePicker(compactMedicineOpen);
}

byId('change-medicine').addEventListener('click', () => {
  setCompactMedicinePicker(!compactMedicineOpen);
  if (compactMedicineOpen) {
    byId('compare-picker').open = false;
    byId('medicine-search').focus();
  }
});
byId('show-compare').addEventListener('click', () => {
  const picker = byId('compare-picker');
  if (!picker.open) setCompactMedicinePicker(false);
  picker.open = !picker.open;
});
byId('compare-picker').addEventListener('toggle', updateCompareToggle);
byId('revision-main').addEventListener('keydown', (event) => {
  if (!compactStudy.matches || event.key !== 'Escape' || event.defaultPrevented) return;
  const medicine = byId('medicine-picker');
  const comparison = byId('compare-picker');
  if (compactMedicineOpen && (medicine.contains(event.target) || event.target === byId('change-medicine'))) {
    event.preventDefault();
    setCompactMedicinePicker(false);
    byId('change-medicine').focus();
  } else if (comparison.open && (comparison.contains(event.target) || event.target === byId('show-compare'))) {
    event.preventDefault();
    comparison.open = false;
    byId('show-compare').focus();
  }
});
compactStudy.addEventListener('change', placeMedicinePickers);
byId('skip-to-content').addEventListener('click', (event) => {
  event.preventDefault();
  focusProcessDestination(byId(event.currentTarget.hash.slice(1)));
});

const shareButton = byId('share');
let shareAddress;
let shareLabel;
let shareFeedback;
let shareRequest = 0;

function updateShareLink(hash, home = false) {
  const url = new URL(location.href);
  url.search = '';
  if (!home) url.searchParams.set('course', activeCourseId);
  url.hash = hash;
  shareButton.hidden = location.protocol === 'file:' || hash.startsWith('#processes/');
  if (url.href === shareAddress) return;

  shareAddress = url.href;
  shareLabel = hash.startsWith('#processes/') ? 'Copy process link'
    : hash.startsWith('#medicine/') ? 'Copy medicine link' : 'Copy link';
  shareRequest++;
  clearTimeout(shareFeedback);
  shareButton.textContent = shareLabel;
}

shareButton.hidden = location.protocol === 'file:';
async function copyShareLink(button) {
  const request = ++shareRequest;
  const label = button === shareButton ? shareLabel : 'Copy process link';
  clearTimeout(shareFeedback);
  let message = 'Link copied';
  try {
    await navigator.clipboard.writeText(shareAddress);
  } catch {
    message = 'Copy the browser address';
  }
  if (request !== shareRequest) return;
  button.textContent = message;
  shareFeedback = setTimeout(() => { button.textContent = label; }, 3000);
}
shareButton.addEventListener('click', () => copyShareLink(shareButton));

byId('export').addEventListener('click', () => withProgressLock(() => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const link = node('a');
  const address = URL.createObjectURL(blob);
  link.href = address;
  link.download = activeCourseId + '-progress.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(address), 1000);
}));

byId('import').addEventListener('click', () => byId('import-file').click());
byId('show-progress-options').addEventListener('click', () => {
  const options = byId('course-progress-options');
  options.open = true;
  focusProcessDestination(options.querySelector('summary'));
});
byId('import-file').addEventListener('change', async (event) => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  if (file.size > maxProgressFileSize) {
    showStatus('This file is too large to be a checklist export. Choose your checklist’s progress file.');
    return;
  }
  try {
    const imported = parseProgress(await file.text());
    if (!confirm('Replace your current progress with this export?')) return;
    if (await saveChange(() => imported, true)) showStatus('Progress imported.');
  } catch (error) {
    showStatus(error.message === 'wrong-course'
      ? 'This backup is for a different course. Choose a ' + activeCourse.code + ' progress file.'
      : 'Could not import this file. Choose a JSON progress export from this checklist.');
  }
});

byId('reset').addEventListener('click', async () => {
  if (!confirm('Clear all mastery checks on this browser?')) return;
  if (await saveChange(freshState, true)) showStatus('Progress reset.');
});

window.addEventListener('storage', (event) => {
  if (!storageAvailable || event.storageArea !== localStorage || (event.key !== storageKey && event.key !== null)) return;
  try {
    const saved = localStorage.getItem(storageKey);
    state = saved === null ? freshState() : parseProgress(saved);
    refreshProgress();
  } catch {
    // Keep the current state if another tab wrote an unreadable value.
  }
});

placeMedicinePickers();
bindCompareControls();
bindProcessControls();
byId('course-code').textContent = activeCourse.code;
byId('page-title').textContent = activeCourse.name;
byId('course-profile').href = activeCourse.profile;
const caseStudyLink = byId('course-case-studies');
function updateCaseStudyLink() {
  const params = new URLSearchParams({ course: activeCourseId });
  const visible = byId('class-layout').hidden ? [] : visibleAreas();
  const routeTopic = location.hash.slice(1);
  const checklistTopic = areas.some(({ id }) => id === routeTopic) ? routeTopic : visible.length === 1 ? visible[0].id : '';
  const topic = !byId('medications').hidden ? byId('medicine-topic').value :
    !byId('processes').hidden ? history.state?.phrmProcess?.topic : checklistTopic;
  if (areas.some(({ id }) => id === topic)) params.set('topic', topic);
  caseStudyLink.href = 'case-studies.html?' + params;
}
for (const link of [caseStudyLink, document.querySelector('.sim-home-link a')]) {
  link.addEventListener('click', (event) => {
    if (!isPlainClick(event)) return;
    saveRevisionContext(link);
    const origin = new URL(location.href);
    origin.search = hasRequestedCourse ? '?course=' + activeCourseId : '';
    try {
      const ticket = crypto.randomUUID();
      sessionStorage.setItem('pharm-case-origin', JSON.stringify({
        path: origin.pathname + origin.search + origin.hash, ticket,
      }));
      const destination = new URL(link.href);
      destination.searchParams.set('return-ticket', ticket);
      event.preventDefault();
      location.assign(destination.href);
    } catch {
      // The case page still offers the course link when storage is unavailable.
    }
  });
}
if (activeCourseId === 'phrm3101') {
  byId('course-description').textContent = 'Revise selected medicines and physical processes from the public 2026 course topics.';
  byId('medicine-search').placeholder = 'e.g. amoxicillin';
  byId('compare-search').placeholder = 'e.g. salbutamol';
  byId('process-search').placeholder = 'Search terms or classes, e.g. bronchoconstriction';
}
refreshProgress();
applyRoute(false, history.state?.revisionView);
updateStorageWarning();

function updateStorageWarning() {
  const warning = byId('storage-warning');
  warning.textContent = storageWarning;
  warning.hidden = !storageWarning;
}
