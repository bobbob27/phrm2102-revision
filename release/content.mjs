import { readFileSync } from 'node:fs';
import { posix } from 'node:path';
import { slug } from '../study/catalog.mjs';
import { allQuestions } from '../study/scoring.mjs';
import { fingerprint } from '../study/infra.mjs';

export const root = new URL('../', import.meta.url);
export const readProject = (path) => readFileSync(new URL(path, root), 'utf8');
const part = (name) => encodeURIComponent(name);
const siteOrigin = 'https://pharmafterclass.com';
const elements = (html, tag) => [...html.matchAll(new RegExp('<' + tag + '\\b[^>]*>', 'gi'))].map(([match]) => match);
function attribute(tag, name) {
  const match = new RegExp('\\s' + name + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s>]+))', 'i').exec(tag);
  return match && (match[1] ?? match[2] ?? match[3]).replaceAll('&amp;', '&');
}

export function staticReferences(assets, read = readProject, revision) {
  const pages = assets.filter((path) => path.endsWith('.html'));
  const documents = new Map(pages.map((page) => [page, read(page)]));
  const anchors = new Map([...documents].map(([page, html]) => [
    page, new Set(elements(html, '[a-z][\\w:-]*').flatMap((tag) => [attribute(tag, 'id'), ...(tag.startsWith('<a ') ? [attribute(tag, 'name')] : [])]).filter(Boolean)),
  ]));
  const external = {};
  for (const [page, html] of documents) {
    for (const tag of elements(html, '(?:a|link|script|img|source)')) {
      for (const attr of ['href', 'src']) {
        const raw = attribute(tag, attr);
        if (raw === null) continue;
        const url = new URL(raw, siteOrigin + '/' + page);
        if (url.origin !== siteOrigin) {
          if (url.protocol === 'https:' || url.protocol === 'http:') external['page/' + page + '/' + part(url.href)] = { url: url.href };
          else if (!['mailto:', 'tel:'].includes(url.protocol)) throw new Error('Unsupported link protocol in ' + page + ': ' + raw);
          continue;
        }
        const path = posix.normalize(decodeURIComponent(url.pathname)).replace(/^\//, '') || 'index.html';
        if (!assets.includes(path)) throw new Error('Broken internal link in ' + page + ': ' + raw);
        if (revision && url.searchParams.has('course') && !Object.hasOwn(revision.courses, url.searchParams.get('course'))) {
          throw new Error('Broken internal course in ' + page + ': ' + raw);
        }
        if (url.hash && !anchors.get(path)?.has(decodeURIComponent(url.hash.slice(1))) &&
            !(revision && path === 'index.html' && validRevisionRoute(url, revision))) {
          throw new Error('Broken internal anchor in ' + page + ': ' + raw);
        }
      }
    }
  }
  return external;
}

function validRevisionRoute(url, { courses, processes }) {
  const [fragment, query] = url.hash.slice(1).split('?');
  if (fragment === 'courses') return true;
  const params = new URLSearchParams(query);
  const course = courses[url.searchParams.get('course') || 'phrm2102'];
  if (fragment.startsWith('processes/')) {
    const process = processes.find(({ id }) => fragment === 'processes/' + id);
    return Boolean(process && (!params.has('class') || Object.keys(process.contexts).some((name) => slug(name) === params.get('class'))));
  }
  if (!fragment.startsWith('medicine/')) return course.areas.some(({ id }) => fragment === id);
  return course.areas.some(({ id, groups }) => (!params.has('topic') || params.get('topic') === id) &&
    groups.some(([name, ...medicines]) => (!params.has('class') || params.get('class') === 'class-' + slug(name)) &&
      medicines.some((medicine) => fragment === 'medicine/' + slug(medicine))));
}

export function releaseContent(data, cases, assets, read = readProject) {
  const claims = {};
  const links = staticReferences(assets, read, data);
  const unreferencedCaseSources = [];
  // Map keys and author-assigned case/process IDs identify a claim across builds.
  // Positional data such as steps and rubric points uses one-based positions.
  function add(group, field, value) {
    if (!(group in claims)) claims[group] = {};
    if (field in claims[group]) throw new Error('Duplicate public claim ID: ' + group + ':' + field);
    claims[group][field] = value;
  }
  function fields(group, field, value) {
    if (Array.isArray(value)) {
      value.forEach((entry, index) => fields(group, field + '/' + (index + 1), entry));
    } else if (value && typeof value === 'object') {
      for (const [key, entry] of Object.entries(value)) fields(group, field + '/' + part(key), entry);
    } else {
      add(group, field, value);
    }
  }
  function notes(prefix, entries = {}) {
    for (const [name, value] of Object.entries(entries)) {
      const group = prefix + '/' + part(name);
      if (typeof value === 'string') fields(group, 'answer', value.split('|'));
      else fields(group, 'answer', value);
    }
  }
  function references(key, value) {
    if (Array.isArray(value) && value.length === 2 && typeof value[0] === 'string' && typeof value[1] === 'string') {
      links[key] = { label: value[0], url: value[1] };
    } else if (value && typeof value === 'object') {
      for (const [name, entry] of Object.entries(value)) references(key + '/' + part(name), entry);
    } else if (typeof value === 'string') {
      links[key] = { url: value };
    }
  }

  notes('class', data.classNotes);
  notes('medicine', data.medicineNotes);
  notes('interaction/class', data.classInteractions);
  notes('interaction/medicine', data.medicineInteractions);
  for (const [category, { classes, medicines, references: sources }] of Object.entries({ safety: data.structuredSafety, practice: data.structuredPractice })) {
    notes(category + '/class', classes);
    notes(category + '/medicine', medicines);
    references(category, sources);
  }
  for (const [key, value] of Object.entries({
    general: data.generalReference, area: data.areaReferences, medicine: data.medicineReferences, formulation: data.medicineFormulationReferences,
    medicineFinder: Object.fromEntries(Object.entries(data.australianProductPages).map(([name, page]) =>
      [name, /^https?:\/\//i.test(page) ? page : 'https://www.safetyandquality.gov.au/medicine-finder/' + page])),
  })) references(key, value);

  for (const [id, course] of Object.entries(data.courses)) {
    const prefix = 'course/' + part(id);
    notes(prefix + '/class', course.classNotes);
    notes(prefix + '/medicine', course.medicineNotes);
    notes(prefix + '/interaction', course.interactions);
    const primaryClasses = new Map();
    for (const area of course.areas) {
      const group = prefix + '/topic/' + part(area.id);
      add(group, 'label', area.title);
      if (area.focus) add(group, 'focus', area.focus);
      for (const [name, ...medicines] of area.groups) {
        for (const medicine of medicines) {
          add(group, 'class/' + part(name) + '/' + part(medicine), true);
          if (!primaryClasses.has(medicine)) primaryClasses.set(medicine, name);
        }
      }
    }
    for (const [medicine, name] of primaryClasses) add(prefix + '/card/' + part(medicine), 'primary-class', name);
    for (const key of ['profile', 'areaReferences', 'medicineReferences', 'practiceReferences']) references(prefix + '/' + key, course[key]);
  }

  for (const process of data.processes) {
    const { id, source, stepSources, contextSources, related, ...facts } = process;
    const group = 'process/' + part(id);
    fields(group, 'content', facts);
    references(group, { source, stepSources, contextSources });
    for (const target of related || []) {
      if (!data.processes.some(({ id }) => id === target)) throw new Error('Broken related process: ' + id + ' → ' + target);
    }
  }
  for (const item of cases) {
    if (item.kind !== 'validated') throw new Error('Unreleased case in public case bank: ' + item.id);
    const { id, kind, revision, schemaVersion, sections, evidence, ...overview } = item;
    const group = 'case/' + part(id);
    fields(group, 'overview', overview);
    sections.forEach(({ scenario, questions, alternatives = [] }, index) => {
      add(group, 'scenario/' + (index + 1), scenario);
      // Preserve which questions and alternatives appear in each scenario.
      add(group, 'paper-order/' + (index + 1), [questions, ...alternatives].map((paper) => paper.map(({ id }) => id)));
    });
    const questions = allQuestions(item);
    for (const { id, ...question } of questions) fields(group, 'question/' + part(id), question);
    const usedSources = new Set(questions.flatMap(({ sources }) => sources));
    for (const { id, url, ...source } of evidence) {
      if (!usedSources.has(id)) unreferencedCaseSources.push({ group, sourceId: id });
      links[group + '/evidence/' + part(id)] = url ? { label: source.title, url } : undefined;
      fields(group, 'evidence/' + part(id), source);
    }
  }

  // Changes to shared scoring can change every accepted answer or score.
  add('logic/case-scoring', 'implementation', read('study/scoring.mjs').replaceAll('\r\n', '\n'));
  return { claims, links: Object.fromEntries(Object.entries(links).filter(([, reference]) => reference)), unreferencedCaseSources };
}

export const valueHash = (value) => fingerprint(JSON.stringify(value));
export const baselineHashes = (snapshot) => ({
  schemaVersion: 1,
  claims: Object.fromEntries(Object.entries(snapshot.claims).map(([group, fields]) => [
    group, Object.fromEntries(Object.entries(fields).map(([field, value]) => [field, valueHash(value)])),
  ])),
  links: Object.fromEntries(Object.entries(snapshot.links).map(([id, link]) => [id, valueHash(link)])),
});
