const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const html = read('index.html');
const scripts = [...html.matchAll(/<script src="([^"?]+)(?:\?[^"]+)?" defer>/g)].map(([, file]) => file);
const checklist = read('checklist.js');
const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const courseIds = ['phrm2102', 'phrm3101'];
const data = (id) => {
  const context = vm.createContext({ location: { search: '?course=' + id }, URLSearchParams });
  for (const file of scripts.slice(0, scripts.indexOf('processes.js'))) {
    vm.runInContext(read(file), context, { filename: file });
  }
  return context;
};

test('published assets and browser restrictions', () => {
  assert(scripts.includes('checklist.js') && scripts.includes('courses.js'));
  for (const file of scripts) new vm.Script(read(file), { filename: file });
  for (const [, file] of html.matchAll(/href="([^":?#]+\.css)(?:\?[^"]+)?"/g)) assert(read(file).trim());
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id);
  assert.equal(new Set(ids).size, ids.length, 'duplicate static HTML ID');
  for (const [, id] of (scripts.map(read).join('\n')).matchAll(/\bbyId\('([^']+)'\)/g)) {
    assert(ids.includes(id) || id === 'process-title', 'missing UI target ' + id);
  }
  assert.match(html, /default-src 'none'; script-src 'self'; style-src 'self'/);
  assert.match(html, /base-uri 'none'; form-action 'none'/);
  assert.match(html, /name="referrer" content="no-referrer"/);
  assert.doesNotMatch(scripts.map(read).join('\n'), /\b(innerHTML|outerHTML|insertAdjacentHTML|eval|XMLHttpRequest|WebSocket|sendBeacon|fetch)\s*[(=]/);
  const domain = 'https://' + read('CNAME').trim();
  assert(read('robots.txt').includes('Sitemap: ' + domain + '/sitemap.xml'));
  for (const suffix of ['/', ...courseIds.map((id) => '/?course=' + id)]) {
    assert(read('sitemap.xml').includes('<loc>' + domain + suffix + '</loc>'));
  }
});

test('both courses have consistent medicine notes, routes and references', () => {
  const classNames = new Set();
  const medicineKeys = new Map();
  for (const course of courseIds) {
    const context = data(course);
    const { areas, classes, medicines, references } = vm.runInContext(
      '({ areas: activeCourse.areas, classes: activeClassNotes, medicines: activeMedicineNotes, references: activeMedicineReferences })', context);
    const areaIds = new Set();
    const classKeys = new Map();
    for (const area of areas) {
      assert(!areaIds.has(area.id), 'duplicate area ' + area.id);
      areaIds.add(area.id);
      assert(area.title.trim() && area.groups.length, 'empty area ' + area.id);
      for (const [name, ...drugs] of area.groups) {
        assert(drugs.length && new Set(drugs).size === drugs.length, 'invalid medicines in ' + name);
        classNames.add(name);
        checkSlug(classKeys, name);
        const answers = classes[name]?.split('|');
        assert(answers?.length === 9 && answers.every((answer) => answer.trim()), 'incomplete notes for ' + name);
        for (const drug of drugs) {
          checkSlug(medicineKeys, drug);
          for (const text of Object.values(medicines[drug] || {})) assert(text.trim(), drug);
          if (references[drug]) checkSource(references[drug]);
        }
      }
    }
  }
  const cards = vm.runInContext('processNotes', data('phrm2102'));
  const ids = new Set(cards.map((card) => card.id));
  assert.equal(ids.size, cards.length, 'duplicate process ID');
  for (const card of cards) {
    assert.equal(slug(card.id), card.id);
    assert(card.name.trim() && card.definition.trim() && card.steps.length > 1, card.id);
    checkSource(card.source);
    for (const id of card.related || []) assert(ids.has(id), 'unknown related process ' + id);
    for (const [name, explanation] of Object.entries(card.contexts)) {
      assert(classNames.has(name), 'unknown process class ' + name);
      assert((explanation.note || explanation).trim(), 'empty process context in ' + card.id);
    }
  }
});

function checkSource([label, href]) {
  assert(label.trim() && new URL(href).protocol === 'https:', 'invalid reference ' + href);
}

function checkSlug(keys, name) {
  const key = slug(name);
  assert(key && (!keys.has(key) || keys.get(key) === name), 'ambiguous link for ' + name);
  keys.set(key, name);
}

function progressClient(course, disk, lock, readError) {
  const context = vm.createContext({
    activeCourseId: course,
    navigator: { locks: lock },
    localStorage: {
      getItem: (key) => {
        if (readError) throw Object.assign(new Error(), { name: 'SecurityError' });
        return disk.get(key) ?? null;
      },
      setItem: (key, value) => disk.set(key, value),
    },
    classEntries: new Set(['class-example']),
    medicines: new Set(['first', 'second']),
    sortedMedicines: [],
    masteredMask: 1023,
    refreshProgress() {},
    updateStorageWarning() {},
  });
  const storage = checklist.slice(checklist.indexOf('const courseState'), checklist.indexOf('function knowledge'));
  vm.runInContext("const storageKey = activeCourseId + '-revision-v1';\n" + storage, context);
  return (code) => vm.runInContext(code, context);
}

test('backups keep old progress and enforce course, format and bounds', () => {
  const disk = new Map();
  const first = progressClient('phrm2102', disk);
  const second = progressClient('phrm3101', disk);
  const legacy = "({version: 1, classes: ['class-example', 'removed'], knowledge: {first: 2, removed: 1}, last: 'first'})";
  assert.equal(first('parseProgress(JSON.stringify(' + legacy + ')).knowledge.first'), 2);
  assert.equal(first('parseProgress(JSON.stringify(' + legacy + ')).classes.length'), 1);
  assert.throws(() => second('parseProgress(JSON.stringify(' + legacy + '))'), /wrong-course/);
  assert.throws(() => first('parseProgress(JSON.stringify({...'+ legacy +", course: 'phrm3101'}))"), /wrong-course/);
  assert.throws(() => first('parseProgress(JSON.stringify({...'+ legacy +', knowledge: {first: 1024}}))'), /Unexpected progress format/);
  assert(checklist.indexOf('file.size > maxProgressFileSize') < checklist.indexOf('await file.text()'));
});

test('tabs merge progress edits, even before receiving storage events', async () => {
  let queued = Promise.resolve();
  const lock = { request(_key, task) { return queued = queued.then(task); } };
  const disk = new Map();
  const first = progressClient('phrm2102', disk, lock);
  const second = progressClient('phrm2102', disk, lock);
  await Promise.all([
    first('saveChange((s) => {s.knowledge.first = 1; return s;})'),
    second('saveChange((s) => {s.knowledge.first |= 2; s.knowledge.second = 4; return s;})'),
    first("saveChange((s) => ({...s, last: 'first'}))"),
  ]);
  const saved = JSON.parse(disk.get('phrm2102-revision-v1'));
  assert.deepEqual(saved.knowledge, { first: 3, second: 4 });
  assert.equal(saved.last, 'first');
});

test('temporary progress preserves unreadable stored data until explicit recovery', async () => {
  const key = 'phrm2102-revision-v1';
  const disk = new Map([[key, '{incomplete']]);
  const rejectLock = { request: () => Promise.reject(new Error('Unavailable')) };
  const client = progressClient('phrm2102', disk, rejectLock);
  assert.equal(await client('saveChange((s) => {s.knowledge.first = 1; return s;})'), false);
  assert.equal(client('state.knowledge.first'), 1);
  assert(client('storageWarning'));
  assert.equal(disk.get(key), '{incomplete');
  assert.equal(await client('saveChange(freshState, true)'), true);
  assert.equal(client('storageWarning'), '');
  assert.deepEqual(JSON.parse(disk.get(key)).knowledge, {});
  const blocked = progressClient('phrm2102', new Map(), undefined, true);
  assert.equal(await blocked('saveChange((s) => {s.knowledge.first = 1; return s;})'), false);
  assert.match(blocked('storageWarning'), /limits local saving/);
});
