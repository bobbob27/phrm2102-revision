'use strict';

const classOverview = 'class-overview';
const comparisonTopics = [8, 1, 2, 3, 4, 5, 6, 7, 9];
const defaultComparisonTopics = [8, 1, 2];
let compareTarget = '';

function comparisonProfile(medicine, therapeuticClass = [...medicine.classes][0]) {
  return {
    medicine,
    therapeuticClass,
    title: medicine?.title || therapeuticClass.title,
    classAnswers: activeClassNotes[therapeuticClass.title].split('|'),
    specific: activeMedicineNotes[medicine?.title] || {},
  };
}

function renderCompareChoices() {
  const picker = byId('compare-select');
  const query = byId('compare-search').value;
  const results = sortedMedicines.filter((medicine) =>
    medicine !== selectedMedicine && matches(query, medicine.title + ' ' + (aliases[medicine.title] || '')));
  const placeholder = new Option('Choose a medicine', '');
  placeholder.disabled = true;
  picker.replaceChildren(placeholder, ...results.map((medicine) => new Option(medicine.title, medicine.id)));
  picker.value = results.some((medicine) => medicine.id === compareTarget) ? compareTarget : '';
  picker.disabled = !results.length;
  byId('compare-submit').disabled = !picker.value || picker.value === compareTarget;
  byId('compare-search-status').textContent = results.length ? '' : 'No matching medicines. Try another name.';
}

function updateCompareAnchor() {
  const picker = byId('compare-picker');
  picker.hidden = !selectedMedicine;
  byId('show-compare').hidden = !selectedMedicine;
  if (selectedMedicine) {
    const primaryClass = [...selectedMedicine.classes][0];
    byId('compare-anchor').textContent = 'With ' + selectedMedicine.title;
    byId('compare-peer-title').textContent = 'Same class · ' + primaryClass.title;
    byId('compare-class').setAttribute('aria-label', 'Compare with class overview for ' + primaryClass.title);
    const peers = sortedMedicines.filter((medicine) => medicine !== selectedMedicine && medicine.classes.has(primaryClass));
    byId('compare-peers').replaceChildren(...peers.map((medicine) => {
      const button = node('button', 'compare-choice', medicine.title);
      button.type = 'button';
      button.dataset.medicine = medicine.id;
      button.setAttribute('aria-label', 'Compare with ' + medicine.title);
      return button;
    }));
    byId('compare-no-peers').hidden = peers.length > 0;
    byId('compare-search').value = '';
    if (compareTarget === selectedMedicine.id) compareTarget = '';
    byId('compare-all').open = Boolean(compareTarget && compareTarget !== classOverview &&
      !peers.some((medicine) => medicine.id === compareTarget));
    renderCompareChoices();
  }
  renderComparison();
}

function usesClassAnswer(profile, index) {
  if (!profile.medicine) return true;
  const name = profile.medicine.title;
  const individual = index === interactionCategory
    ? interactionNotesFor(profile.medicine, profile.therapeuticClass)
    : !activeCourse.classNotes?.[profile.therapeuticClass.title] && structuredAnswers[index]?.data.medicines?.[name]?.[index];
  return !profile.specific[index] && !individual?.replace && !individual?.priority?.length && !individual?.more?.length;
}

function appendClassAnswer(content, profile, index) {
  const className = profile.therapeuticClass.title;
  const format = structuredAnswers[index];
  const data = index === interactionCategory
    ? { priority: classInteractionNotes(className) }
    : !activeCourse.classNotes?.[className] && format?.data.classes?.[className]?.[index];
  if (data?.priority?.length) {
    content.append(noteList(data.priority, 'answer-list'));
  } else {
    content.append(answerWithProcessLinks(profile.classAnswers[index - 1], className, 'comparison', categories[index]));
  }
  appendMoreNotes(content, data?.more || [], format?.moreLabel || 'More class notes', 'answer-list');
}

function comparisonCell(profile, index) {
  const cell = node('div', 'comparison-cell');
  cell.append(node('p', 'comparison-cell-label', profile.medicine ? profile.title : profile.title + ' class overview'));
  const content = node('div', 'comparison-note answer-content');
  if (usesClassAnswer(profile, index)) {
    if (profile.medicine) content.append(node('p', 'note-type', 'Class note'));
    appendClassAnswer(content, profile, index);
  } else {
    appendMedicationAnswer(content, profile.medicine, profile.therapeuticClass, profile.classAnswers, profile.specific, index, 'comparison');
  }
  cell.append(content);
  return cell;
}

function comparisonRow(left, right, index, openTopics) {
  const row = node('details', 'comparison-topic');
  row.dataset.topic = index;
  row.open = openTopics.has(index);
  const heading = node('summary', '', categories[index]);
  const chevron = node('span', 'chevron');
  chevron.setAttribute('aria-hidden', 'true');
  heading.append(chevron);
  const columns = node('div', 'comparison-columns');
  if (left.therapeuticClass === right.therapeuticClass && usesClassAnswer(left, index) && usesClassAnswer(right, index)) {
    const shared = node('div', 'comparison-note comparison-shared answer-content');
    shared.append(node('p', 'note-type', 'Shared class note · ' + left.therapeuticClass.title));
    appendClassAnswer(shared, left, index);
    columns.append(shared);
  } else {
    columns.append(comparisonCell(left, index), comparisonCell(right, index));
  }
  row.append(heading, columns);
  return row;
}

function comparisonSubject(profile, label) {
  const subject = node('div', 'comparison-subject');
  subject.append(node('p', 'comparison-subject-label', label), node('h4', '', profile.title));
  if (profile.medicine) subject.append(node('p', 'comparison-class-name', profile.therapeuticClass.title));
  return subject;
}

function showCompareReferences(left, right, keepOpen) {
  const references = new Map();
  for (const profile of [left, right]) {
    if (!profile.medicine) continue;
    for (const [label, href] of medicineReferencesFor(profile.medicine)) {
      if (href !== generalReference[1]) references.set(href, label === 'Australian Product Information' ? profile.title + ' · ' + label : label);
    }
  }
  references.set(generalReference[1], generalReference[0]);
  byId('compare-reference-list').replaceChildren(...Array.from(references, ([href, label]) => {
    const item = node('li');
    const link = node('a', '', label);
    setReferenceLink(link, href);
    item.append(link);
    return item;
  }));
  byId('compare-sources').open = keepOpen;
}

function renderComparison() {
  const card = byId('comparison-card');
  const other = medicines.get(compareTarget);
  const active = Boolean(selectedMedicine && (compareTarget === classOverview || (other && other !== selectedMedicine)));
  const keepOpen = !card.hidden;
  card.hidden = !active;
  byId('study-card').hidden = !selectedMedicine || active;
  byId('compare-class').setAttribute('aria-pressed', String(active && compareTarget === classOverview));
  for (const button of byId('compare-peers').children) {
    button.setAttribute('aria-pressed', String(active && button.dataset.medicine === compareTarget));
  }
  updateCompareToggle();
  if (!byId('medications').hidden) byId('skip-to-content').hash = currentMedicineHeading();
  if (!active) return;

  const left = comparisonProfile(selectedMedicine);
  const right = other ? comparisonProfile(other) : comparisonProfile(null, left.therapeuticClass);
  const title = byId('comparison-title');
  title.textContent = other ? 'Compare medicines' : 'Compare with class';
  byId('compare-subjects').replaceChildren(
    comparisonSubject(left, 'Current medicine'),
    comparisonSubject(right, other ? 'Comparison medicine' : 'Class overview'),
  );
  const topics = byId('compare-topics');
  const open = keepOpen
    ? new Set(Array.from(topics.querySelectorAll('.comparison-topic[open]'), (row) => Number(row.dataset.topic)))
    : new Set(defaultComparisonTopics);
  topics.replaceChildren(...comparisonTopics.map((index) => comparisonRow(left, right, index, open)));
  showCompareReferences(left, right, keepOpen && byId('compare-sources').open);
}

function updateCompareToggle() {
  const open = byId('compare-picker').open;
  const button = byId('show-compare');
  button.setAttribute('aria-expanded', String(open));
  button.textContent = open ? 'Hide compare options' : byId('comparison-card').hidden ? 'Compare' : 'Compare options';
}

function focusRevisionHeading(id) {
  const heading = byId(id);
  heading.focus({ preventScroll: true });
  const target = compactStudy.matches && byId('revision-main').contains(heading) ? byId('revision-main') : heading;
  target.scrollIntoView({ block: compactStudy.matches ? 'start' : 'nearest' });
}

function chooseCompareTarget(target, fromAll = false) {
  if (!selectedMedicine || target === selectedMedicine.id || (target !== classOverview && !medicines.has(target))) return;
  compareTarget = target;
  if (!fromAll) {
    byId('compare-all').open = false;
    byId('compare-search').value = '';
  }
  renderCompareChoices();
  renderComparison();
  if (compactStudy.matches) byId('compare-picker').open = false;
  focusRevisionHeading('comparison-title');
}

function closeComparison() {
  compareTarget = '';
  byId('compare-picker').open = false;
  renderCompareChoices();
  renderComparison();
}

function bindCompareControls() {
  byId('compare-class').addEventListener('click', () => chooseCompareTarget(classOverview));
  byId('compare-peers').addEventListener('click', (event) => {
    const button = event.target.closest('[data-medicine]');
    if (button) chooseCompareTarget(button.dataset.medicine);
  });
  byId('compare-search').addEventListener('input', renderCompareChoices);
  byId('compare-select').addEventListener('change', (event) => {
    byId('compare-submit').disabled = !event.target.value || event.target.value === compareTarget;
  });
  byId('compare-submit').addEventListener('click', () => chooseCompareTarget(byId('compare-select').value, true));
  byId('compare-close').addEventListener('click', () => {
    closeComparison();
    focusRevisionHeading('medicine-title');
  });
}
