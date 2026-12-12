import { createHash } from 'node:crypto';
import { copyFileSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const revisionData = [
  'topics.js', 'study-notes.js', 'interaction-notes.js', 'safety-notes.js',
  'practice-notes.js', 'process-notes.js', 'phrm3101-data.js', 'courses.js',
];
export const revisionAssets = [
  '.nojekyll', 'CNAME', 'index.html', 'styles.css', 'robots.txt', 'sitemap.xml',
  ...revisionData, 'references.js', 'processes.js', 'compare.js', 'checklist.js',
];

export function readRevisionData() {
  const context = vm.createContext({ location: { search: '' }, URLSearchParams });
  for (const file of revisionData) {
    vm.runInContext(readFileSync(join(root, file), 'utf8'), context, { filename: file });
  }
  return vm.runInContext(`({
    courses: courseCatalog, processes: processNotes, classNotes, medicineNotes,
    classInteractions, medicineInteractions, structuredSafety, structuredPractice,
    generalReference, areaReferences, medicineReferences, medicineFormulationReferences, australianProductPages,
  })`, context);
}

export function stageStudyAssets(destination, files, generated) {
  const allowed = new Set([...files, ...Object.keys(generated)]);
  mkdirSync(destination, { recursive: true });
  if (realpathSync(destination) !== resolve(destination)) throw new Error('Build output must be a real directory.');
  for (const entry of readdirSync(destination, { withFileTypes: true, recursive: true })) {
    const path = relative(destination, join(entry.parentPath, entry.name)).split(sep).join('/');
    const allowedFolder = entry.isDirectory() && [...allowed].some((file) => file.startsWith(path + '/'));
    if (!allowedFolder && (!entry.isFile() || !allowed.has(path))) throw new Error('Unexpected file in build output: ' + path);
  }
  for (const path of files) {
    const source = join(root, path);
    if (!lstatSync(source).isFile() || realpathSync(source) !== source) throw new Error('Expected a regular source asset: ' + path);
    const target = join(destination, path);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(source, target);
  }
  for (const [path, contents] of Object.entries(generated)) {
    const target = join(destination, path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, contents);
  }
  return destination;
}

export const id = { type: 'string', maxLength: 80, pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$' };
export const text = (maxLength) => ({ type: 'string', minLength: 1, maxLength, pattern: '\\S' });
export const oneOf = (...values) => ({ type: 'string', enum: values });
export const list = (items, maxItems, minItems = 0) => ({ type: 'array', minItems, maxItems, uniqueItems: true, items });
export const object = (properties) => ({ type: 'object', additionalProperties: false, required: Object.keys(properties), properties });
export const date = { type: 'string', pattern: '^\\d{4}-\\d{2}-\\d{2}$' };

export function validateShape(validator, value, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(label + ' schema is invalid.');
  const check = validator.validate(value);
  if (!check.valid) {
    const details = check.errors.slice(0, 4).map(({ instanceLocation, error }) => instanceLocation + ' ' + error);
    throw new Error(label + ' schema is invalid. ' + details.join('. '));
  }
}

export function validDate(value) {
  const parsed = new Date(value + 'T00:00:00Z');
  return Number.isFinite(+parsed) && parsed.toISOString().slice(0, 10) === value;
}

export const checkNames = [
  'clinicalAccuracy', 'indications', 'contraindications', 'interactions', 'referral',
  'therapeuticReasoning', 'alternatives', 'courseScope', 'references',
];

export function fingerprint(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

export function parseRecord(bytes) {
  const text = typeof bytes === 'string' ? bytes : new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  return JSON.parse(text);
}
