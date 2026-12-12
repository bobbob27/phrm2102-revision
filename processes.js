'use strict';

const processEntries = new Map(processNotes.map((process) => [process.id, process]));
const processesByClass = new Map();
const activeProcessClasses = new Set(activeCourse.areas.flatMap((area) => area.groups.map(([name]) => name)));
const processOrigins = new Map();
let nextProcessOrigin = 0;
let activeProcessOrigin;

for (const process of processNotes) {
  for (const className of Object.keys(process.contexts)) {
    if (!processesByClass.has(className)) processesByClass.set(className, []);
    processesByClass.get(className).push(process);
  }
}

function processHref(process, className) {
  return '#processes/' + process.id + (className ? '?class=' + slug(className) : '');
}

function processLink(process, text = process.name, className, returnLabel) {
  const link = node('a', '', text);
  link.href = processHref(process, className);
  if (returnLabel) link.dataset.processReturn = returnLabel;
  return link;
}

function contextualProcessList(processes, className, returnLabel) {
  const links = node('ul', 'process-links');
  for (const process of processes) {
    const item = node('li');
    item.append(processLink(process, process.name, className, returnLabel));
    links.append(item);
  }
  return links;
}

function appendClassProcesses(list, className) {
  const processes = processesByClass.get(className);
  if (!processes?.length) return;

  const row = node('li', 'class-processes');
  row.append(node('span', 'note-type', 'Physical processes'),
    contextualProcessList(processes, className, className));
  list.append(row);
}

function answerWithProcessLinks(text, className, returnLabel, heading = 'Mechanism of action') {
  const paragraph = node('p');
  const processes = processesByClass.get(className)?.filter((process) =>
    (process.contexts[className].answer || 'Mechanism of action') === heading);
  if (!processes?.length) {
    paragraph.textContent = text;
    return paragraph;
  }

  const terms = new Map();
  for (const process of processes) {
    for (const term of [process.name, ...process.aliases]) terms.set(term.toLowerCase(), process);
  }

  const alternatives = [...terms.keys()]
    .sort((first, second) => second.length - first.length)
    .map((term) => term.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&'));
  const pattern = new RegExp('(?<![\\p{L}\\p{N}])(?:' + alternatives.join('|') + ')(?![\\p{L}\\p{N}])', 'giu');
  const linked = new Set();
  let end = 0;
  for (const match of text.matchAll(pattern)) {
    const word = match[0];
    const process = terms.get(word.toLowerCase());
    if (!process || linked.has(process.id)) continue;
    const link = processLink(process, word, className, returnLabel);
    link.className = 'process-term';
    paragraph.append(text.slice(end, match.index), link);
    linked.add(process.id);
    end = match.index + word.length;
  }
  paragraph.append(text.slice(end));
  if (linked.size || heading !== 'Mechanism of action') return paragraph;

  const answer = node('div', 'mechanism-processes');
  answer.append(paragraph, node('p', 'note-type', 'Related processes'),
    contextualProcessList(processes, className, returnLabel));
  return answer;
}

function processSearchText(text) {
  return text.normalize('NFKC').replace(/β/gi, 'beta').replace(/α/gi, 'alpha')
    .replace(/(\p{L})(\d)/gu, '$1 $2');
}

function renderProcessLibrary() {
  const search = processSearchText(byId('process-search').value.trim());
  const classContext = [...processesByClass.keys()]
    .find((name) => searchText(processSearchText(name)) === searchText(search));
  const groups = new Map();
  let count = 0;
  for (const process of processNotes) {
    const contextNames = Object.keys(process.contexts);
    if (!search && !contextNames.some((name) => activeProcessClasses.has(name))) continue;
    const searchable = [
      process.name, process.area, ...process.aliases, ...contextNames,
    ].join(' ');
    const matched = classContext ? Object.hasOwn(process.contexts, classContext)
      : matches(search, processSearchText(searchable));
    if (!matched) continue;
    if (!groups.has(process.area)) groups.set(process.area, []);
    groups.get(process.area).push(process);
    count++;
  }
  byId('process-groups').replaceChildren(...Array.from(groups, ([area, entries]) => {
    const group = node('section', 'process-group');
    const list = node('ul');
    for (const process of entries) {
      const item = node('li');
      item.append(processLink(process, process.name, classContext));
      list.append(item);
    }
    group.append(node('h3', '', area), list);
    return group;
  }));
  const status = byId('process-status');
  status.classList.toggle('empty', count === 0);
  status.textContent = count ? (search ? count + (count === 1 ? ' process found' : ' processes found') : '')
    : 'No matching processes. Try a term, abbreviation or medicine class.';
}

function processSection(heading, content, className = '') {
  const section = node('section', className);
  section.append(node('h3', '', heading), content);
  return section;
}

function appendProcessSource(container, [label, href]) {
  const link = node('a', '', label);
  setReferenceLink(link, href);
  container.append(link);
}

function renderProcessCard(process, classSlug, canReturn) {
  const card = byId('process-card');
  const actions = node('div', 'process-actions');
  if (canReturn) {
    const back = node('button', 'button subtle', 'Back to ' + activeProcessOrigin.label);
    back.type = 'button';
    back.addEventListener('click', () => history.go(-history.state.phrmProcess.depth));
    actions.append(back);
  }
  const browse = node('a', 'button process-browse', 'Browse processes');
  browse.href = '#processes';
  actions.append(browse);
  if (location.protocol !== 'file:') {
    const copy = node('button', 'button subtle', 'Copy process link');
    copy.type = 'button';
    copy.addEventListener('click', () => copyShareLink(copy));
    actions.append(copy);
  }

  const title = node('h2', '', process.name);
  title.id = 'process-title';
  title.tabIndex = -1;
  const heading = node('div', 'process-heading');
  heading.append(title, actions);
  card.replaceChildren(heading, node('p', 'process-definition', process.definition));

  const className = Object.keys(process.contexts).find((name) => slug(name) === classSlug);
  if (className) {
    const context = process.contexts[className];
    const section = processSection('With ' + className, node('p', '', context.note ?? context), 'process-context');
    const source = process.contextSources?.[className];
    if (source) appendProcessSource(section, source);
    card.append(section);
  }

  const steps = node('ol', 'process-steps');
  for (const [index, step] of process.steps.entries()) {
    const item = node('li', '', step);
    const source = process.stepSources?.[index];
    if (source) {
      const citation = node('p', 'answer-source');
      appendProcessSource(citation, source);
      item.append(citation);
    }
    steps.append(item);
  }
  card.append(processSection('How it works', steps));

  const others = Object.entries(process.contexts).filter(([name]) => name !== className);
  if (others.length) {
    const details = node('details', 'answer-extra process-more');
    const summary = node('summary', '', className ? 'Other medicine classes' : 'Where medicines act');
    const chevron = node('span', 'chevron');
    chevron.setAttribute('aria-hidden', 'true');
    summary.append(chevron);
    const notes = noteList(others.map(([name, context]) => [name, context.note ?? context]), 'answer-list');
    for (const [index, [name]] of others.entries()) {
      const source = process.contextSources?.[name];
      if (source) appendProcessSource(notes.children[index], source);
    }
    details.append(summary, notes);
    card.append(details);
  }

  const related = (process.related || []).map((id) => processEntries.get(id)).filter(Boolean);
  if (related.length) {
    const list = node('ul', 'process-links');
    for (const entry of related) {
      const item = node('li');
      const context = Object.keys(entry.contexts).find((name) => slug(name) === classSlug);
      item.append(processLink(entry, entry.name, context));
      list.append(item);
    }
    card.append(processSection('Related processes', list, 'process-related'));
  }

  const sources = node('details', 'footer-details study-sources');
  const reference = node('p');
  appendProcessSource(reference, process.source);
  sources.append(node('summary', '', 'Reference'), reference);
  card.append(sources);
}

function isProcessRoute(path) {
  return path === 'processes' || path.startsWith('processes/');
}

function focusProcessDestination(element, block = 'start', scrollTarget = element) {
  requestAnimationFrame(() => {
    if (!element.isConnected || element.closest('[hidden]')) return;
    element.focus({ preventScroll: true });
    scrollTarget.scrollIntoView({ block });
  });
}

function renderProcessRoute(path, focus) {
  const [id, query] = path.slice('processes/'.length).split('?');
  const process = processEntries.get(id);
  const route = history.state?.phrmProcess;
  activeProcessOrigin = processOrigins.get(route?.id);
  byId('process-library').hidden = Boolean(process);
  byId('process-card').hidden = !process;
  if (process) {
    renderProcessCard(process, new URLSearchParams(query).get('class'), Boolean(activeProcessOrigin));
    focusProcessDestination(byId('process-title'), 'start', byId('process-card'));
    return 'process-title';
  } else if (focus) {
    focusProcessDestination(byId('process-library-title'));
  }
  return 'process-library-title';
}

function leaveProcessView() {
  const origin = activeProcessOrigin;
  activeProcessOrigin = undefined;
  return origin?.hash === location.hash && origin.link.isConnected ? origin.link : null;
}

function bindProcessControls() {
  renderProcessLibrary();
  byId('process-search').addEventListener('input', renderProcessLibrary);
  document.querySelector('main').addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link?.hash.startsWith('#processes') || event.defaultPrevented ||
        event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    if (link.hash === location.hash) return;
    const label = link.dataset.processReturn;
    let route = history.state?.phrmProcess;
    if (label) {
      const id = ++nextProcessOrigin;
      processOrigins.set(id, { hash: location.hash, link, label });
      if (processOrigins.size > 100) processOrigins.delete(processOrigins.keys().next().value);
      route = { id, depth: 0 };
    }
    const phrmProcess = route && processOrigins.has(route.id) ? { id: route.id, depth: route.depth + 1 } : null;
    history.pushState({ phrmProcess }, '', link.hash);
    applyRoute(true);
  });
}
