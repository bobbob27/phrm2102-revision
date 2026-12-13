import { readFileSync } from 'node:fs';
import { describe, expect, test } from 'vitest';
import { releaseContent, baselineHashes, staticReferences, valueHash } from '../release/content.mjs';
import { checkChangeRecord, productionAssets, releaseFailures, releaseRecords, reviewDigest } from '../release/gate.mjs';
import { pageIdentity, verifyDestination } from '../release/external.mjs';
import { lastPagesDeployment } from '../release/deployment.mjs';
import { readPublishedCases, studyAssets } from '../study/build.mjs';
import { createStudyCatalog } from '../study/catalog.mjs';
import { readRevisionData } from '../study/infra.mjs';

const date = '2026-12-12';
const group = 'medicine/Example';
const claimId = group + ':answer/1';
const site = 'https://www.tga.gov.au/resources/artg/';
const linkId = 'medicine/Example';
const old = { claims: { [group]: { 'answer/1': 'existing study statement' } }, links: { [linkId]: { label: 'Example', url: site + '10' } } };
const baseline = baselineHashes(old);
const register = () => ({ schemaVersion: 2, sources: {}, claims: {}, links: {} });
const source = () => ({
  authority: 'TGA', sponsor: 'Example sponsor', title: 'Example ARTG listing', url: site + '20',
  edition: null, locator: '§5.1 of the linked PI', checkedOn: date, applicability: 'australian',
  indication: 'Example indication', product: 'Example', formulation: 'Example tablets', type: 'artg',
  restrictions: 'Direct link only',
  verification: { finalUrl: site + '20', title: 'Example 10 mg tablets', format: 'html', checkedBy: 'Example verifier' },
});
const evidence = () => [{ sourceId: 'example-artg', locator: '§5.1, page 3', relationship: 'mechanism' }];
const changes = () => ({ ...structuredClone(old), claims: { [group]: { 'answer/1': 'updated study statement' } } });

describe('release evidence and independent review', () => {
  test('the legacy entry passes, and a new assertion or removed assertion requires evidence', () => {
    expect(releaseFailures(old, baseline, register(), date)).toEqual([]);
    expect(releaseFailures(changes(), baseline, register(), date)).toContain('Missing claim-level evidence: ' + claimId);
    expect(releaseFailures({ ...old, claims: { [group]: {} } }, baseline, register(), date)).toContain('Missing claim-level evidence: ' + claimId);
  });

  test('blocks an unknown source ID, incomplete source metadata and orphan references', () => {
    const entries = register();
    entries.claims[claimId] = { evidence: evidence() };
    expect(releaseFailures(changes(), baseline, entries, date).join('\n')).toMatch(/Invalid or missing source ID/);
    entries.sources['example-artg'] = { ...source(), formulation: null };
    expect(releaseFailures(changes(), baseline, entries, date).join('\n')).toMatch(/Product, formulation and sponsor required/);
    entries.sources['extra-source'] = source();
    expect(releaseFailures(changes(), baseline, entries, date)).toContain('Orphaned source ID: extra-source');
  });

  test('releases independently reviewed evidence and rejects self-review or edited evidence', () => {
    const snapshot = changes();
    const entries = register();
    entries.sources['example-artg'] = source();
    const cites = evidence();
    const sha256 = reviewDigest(claimId, snapshot.claims[group]['answer/1'], cites, entries.sources);
    entries.claims[claimId] = { evidence: cites };
    expect(releaseFailures(snapshot, baseline, entries, date)).toContain('Missing independent evidence review for claim: ' + claimId);
    const review = { authorId: 'test-author', reviewerId: ' Test-AUTHOR ', date, reviewRecord: 'test-record', sha256 };
    entries.claims[claimId].review = review;
    expect(releaseFailures(snapshot, baseline, entries, date)).toContain('Missing independent evidence review for claim: ' + claimId);
    review.reviewerId = 'test-reviewer';
    review.date = '2026-12-11';
    expect(releaseFailures(snapshot, baseline, entries, date)).toContain('Missing independent evidence review for claim: ' + claimId);
    review.date = date;
    expect(releaseFailures(snapshot, baseline, entries, date)).toEqual([]);
    snapshot.claims[group]['answer/1'] += ' edited';
    expect(releaseFailures(snapshot, baseline, entries, date)).toContain('Independent review no longer matches the exact claim and evidence: ' + claimId);
    snapshot.claims[group]['answer/1'] = 'updated study statement';
    cites[0].locator = 'different page';
    expect(releaseFailures(snapshot, baseline, entries, date)).toContain('Independent review no longer matches the exact claim and evidence: ' + claimId);
  });

  test('a new clinical mapping cannot use only official course scope', () => {
    const entries = register();
    entries.sources['example-artg'] = { ...source(), type: 'course', applicability: 'course-scope' };
    entries.claims[claimId] = { evidence: [{ ...evidence()[0], relationship: 'course-scope' }] };
    expect(releaseFailures(changes(), baseline, entries, date)).toContain('Clinical claim requires evidence beyond course scope: ' + claimId);
  });

  test('verified reference-only repair does not require a claim review', () => {
    const snapshot = structuredClone(old);
    snapshot.links[linkId].url = site + '20';
    const entries = register();
    expect(releaseFailures(snapshot, baseline, entries, date)).toContain('Changed destination or label requires exact link verification: ' + linkId);
    entries.sources['example-artg'] = source();
    entries.links[linkId] = { sourceId: 'example-artg', decision: 'same-evidence', sha256: valueHash(snapshot.links[linkId]) };
    expect(releaseFailures(snapshot, baseline, entries, date)).toEqual([]);
    entries.links[linkId].decision = 'clinical';
    expect(releaseFailures(snapshot, baseline, entries, date)).toContain('Clinical source change requires linked claim review: ' + linkId);
    expect(releaseFailures({ ...old, links: {} }, baseline, register(), date)).toContain('Removed source requires a verified replacement: ' + linkId);
  });
});

test('the released manifest passes and a change to a real case rubric needs review', () => {
  const revision = readRevisionData();
  const bank = readPublishedCases(createStudyCatalog(revision));
  const { baseline: legacy, register: entries } = releaseRecords();
  const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
  expect(releaseFailures(releaseContent(revision, bank, studyAssets, read), legacy, entries)).toEqual([]);
  const question = bank[0].sections[0].questions[0];
  question.marks += 1;
  const id = 'case/' + bank[0].id + ':question/' + question.id + '/marks';
  expect(releaseFailures(releaseContent(revision, bank, studyAssets, read), legacy, entries)).toContain('Missing claim-level evidence: ' + id);
  bank[0].evidence.push({ ...bank[0].evidence[0], id: 'unused-example' });
  expect(releaseFailures(releaseContent(revision, bank, studyAssets, read), legacy, entries)).toContain(
    'New or changed case source is unreferenced: case/' + bank[0].id + '/unused-example');
});

test('reordering a shared medicine under two classes catches a changed default answer', () => {
  const revision = readRevisionData();
  revision.courses.phrm2102.areas = [{ id: 'test', title: 'Test topic', groups: [['One', 'Example medicine'], ['Two', 'Example medicine']] }];
  const snapshot = releaseContent(revision, [], []);
  revision.courses.phrm2102.areas[0].groups.reverse();
  expect(releaseFailures(releaseContent(revision, [], []), baselineHashes(snapshot), register(), date)).toEqual([
    'Missing claim-level evidence: course/phrm2102/card/Example%20medicine:primary-class',
  ]);
});

test('rejects broken internal paths and anchors and private production assets', () => {
  const assets = ['index.html', 'case-studies.html', 'study/app.mjs'];
  const read = (link) => (path) => path === 'index.html' ? '<a href="' + link + '">case</a>' : '<h1 id="case">Cases</h1>';
  expect(() => staticReferences(assets, read('./case-studies.html#case'))).not.toThrow();
  expect(() => staticReferences(assets, read('./case-studies.html#missing'))).toThrow(/Broken internal anchor/);
  expect(() => staticReferences(assets, read('unpublished.html'))).toThrow(/Broken internal link/);
  const revision = readRevisionData();
  expect(() => staticReferences(assets, read('./?course=phrm2102#medicine/ramipril?topic=renal-disease&amp;class=class-ace-inhibitors'), revision)).not.toThrow();
  expect(() => staticReferences(assets, read('./?course=phrm3101#medicine/ramipril'), revision)).toThrow(/Broken internal anchor/);
  expect(() => staticReferences(assets, read('./?course=phrm3101#processes/bacterial-folate-synthesis?class=antibacterial-folate-antagonists'), revision)).not.toThrow();
  expect(() => productionAssets(assets)).not.toThrow();
  expect(() => productionAssets([...assets, 'study/drafts/case.json'])).toThrow(/private|draft/i);
  expect(() => productionAssets([...assets, 'preview-questions.js'])).toThrow(/draft|unexpected/i);
  expect(() => releaseContent(readRevisionData(), [{ id: 'test-case', kind: 'preview' }], studyAssets)).toThrow(/Unreleased case/);
});

test('the release record requires an actual risk classification and decisions', () => {
  const template = readFileSync(new URL('../.github/pull_request_template.md', import.meta.url), 'utf8');
  expect(() => checkChangeRecord(template)).toThrow(/risk lane/);
  expect(() => checkChangeRecord(template.replace('[ ] Mechanical', '[x] Mechanical'))).toThrow(/Affected surfaces/);
  const filled = template.replace('[ ] Mechanical', '[x] Mechanical').replace(/<!--[^]*?-->/g, 'Filled in by the test.');
  expect(() => checkChangeRecord(filled)).not.toThrow();
});

describe('destination verification', () => {
  const html = (title, status = 200, heading = '') => ({
    status, bytes: Buffer.from(`<title>${title}</title><h1>${heading}</h1>`), headers: { 'content-type': 'text/html' },
  });

  test('treats HTTP 200 errors and title mismatch as defects, challenges and throttles as unconfirmed', () => {
    expect(pageIdentity(html('Publisher', 200, 'Page not found')).status).toBe('broken');
    expect(pageIdentity(html('Correct medicine', 200), { title: 'Wrong medicine' }).status).toBe('mismatch');
    expect(pageIdentity(html('Verify you are human', 203)).status).toBe('unconfirmed');
    expect(pageIdentity(html('Publisher', 403)).status).toBe('unconfirmed');
    expect(pageIdentity(html('Publisher', 429)).status).toBe('unconfirmed');
  });

  test('checks redirect destination and title without fetching an insecure hop', async () => {
    const follow = async (url) => url.pathname === '/old'
      ? { status: 302, headers: { location: '/new' } }
      : html('Example 10 mg tablets');
    const link = 'https://www.tga.gov.au/old';
    const expected = { format: 'html', finalUrl: 'https://www.tga.gov.au/new', title: 'Example 10 mg' };
    expect((await verifyDestination(link, expected, follow)).status).toBe('reachable');
    expect((await verifyDestination(link, { ...expected, finalUrl: link }, follow)).status).toBe('mismatch');
    const visit = [];
    const redirect = async (url) => {
      visit.push(url.href);
      return { status: 302, headers: { location: 'http://127.0.0.1/draft' } };
    };
    expect((await verifyDestination(link, expected, redirect)).status).toBe('mismatch');
    expect(visit).toEqual([link]);
  });
});

test('production checks use the latest successful Pages deployment even after failed or queued attempts', async () => {
  const sha = '73d0ac380e676a2e0c42e9dfa5143d8375aeeda7';
  const requests = [];
  const result = await lastPagesDeployment('example/repo', async (path) => {
    requests.push(path);
    if (path.includes('/9/statuses')) return [{ state: 'failure' }];
    if (path.includes('/8/statuses')) return [{ state: 'queued' }];
    if (path.includes('/7/statuses')) return [{ state: 'success' }];
    return [{ id: 9, sha: '9'.repeat(40) }, { id: 8, sha: '8'.repeat(40) }, { id: 7, sha }];
  });
  expect(result).toBe(sha);
  expect(requests).toHaveLength(4);
});
