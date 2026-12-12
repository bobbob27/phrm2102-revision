import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createStudyCatalog } from '../study/catalog.mjs';
import { readPublishedCases, studyAssets } from '../study/build.mjs';
import { parseRecord, readRevisionData } from '../study/infra.mjs';
import { releaseContent, valueHash } from './content.mjs';
import { checkChangeRecord, checkProductionRelease, releaseRecords, reviewDigest } from './gate.mjs';
import { inspectLinks } from './external.mjs';
import { githubPagesBaseline } from './deployment.mjs';

const [command, argument, replacementId] = process.argv.slice(2);
const event = process.env.GITHUB_EVENT_PATH ? parseRecord(readFileSync(process.env.GITHUB_EVENT_PATH)) : null;
const revision = readRevisionData();
const published = readPublishedCases(createStudyCatalog(revision));
const snapshot = releaseContent(revision, published, studyAssets);
const { baseline, register } = releaseRecords();
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' });

function previousRegister(ref) {
  if (!ref || /^0{40}$/.test(ref)) return { sources: {}, links: {} };
  if (!/^(?:[0-9a-f]{40}|origin\/main)$/i.test(ref)) throw new Error('Expected the comparison commit, or origin/main.');
  git('rev-parse', '--verify', ref + '^{commit}');
  if (!git('ls-tree', '--name-only', ref, 'release/reference-register.json').trim()) return { sources: {}, links: {} };
  return parseRecord(git('show', ref + ':release/reference-register.json'));
}

function printReport(results, reportOnly) {
  for (const { source, status, detail, url } of results) console.log(status + ' | ' + source + ' | ' + (url === source ? '' : url + ' | ') + detail);
  const counts = Object.groupBy(results, ({ status }) => status);
  console.log((reportOnly ? 'Report-only sweep' : 'Changed external addresses') + ' · ' + new Date().toISOString() + ' · ' +
    ['reachable', 'unconfirmed', 'broken', 'mismatch'].map((key) => key + ' ' + (counts[key]?.length || 0)).join(', '));
  if (!reportOnly && (counts.broken?.length || counts.mismatch?.length)) process.exitCode = 1;
}

switch (command) {
  case undefined:
    checkProductionRelease(snapshot);
    console.log('Reference and clinical release gates passed for ' + Object.keys(snapshot.claims).length + ' content groups.');
    break;
  case 'pr':
    checkChangeRecord(event?.pull_request?.body);
    console.log('Pull request release record is complete.');
    break;
  case 'claim': {
    const [group, field] = argument.split(':');
    const value = snapshot.claims[group]?.[field];
    if (value === undefined && !baseline.claims[group]?.[field]) throw new Error('Unknown public claim ID.');
    const claim = register.claims[argument];
    console.log(JSON.stringify({
      id: argument, value: value ?? null,
      sha256: claim ? reviewDigest(argument, value ?? null, claim.evidence, register.sources) : null,
    }, null, 2));
    break;
  }
  case 'link': {
    const link = snapshot.links[argument];
    if (link) console.log(JSON.stringify({ id: argument, ...link, sha256: valueHash(link) }, null, 2));
    else if (baseline.links[argument] && snapshot.links[replacementId]) {
      const replacement = snapshot.links[replacementId];
      console.log(JSON.stringify({ id: argument, replacementId, ...replacement,
        sha256: valueHash([baseline.links[argument], replacementId, replacement]),
      }, null, 2));
    } else throw new Error('Unknown public link ID. For a removal, supply both the retired ID and its verified replacement ID.');
    break;
  }
  case 'changed': {
    const privatePaths = git('ls-files', '--', 'study/drafts/', 'docs/pharmacist-review-draft.md', 'docs/reference-audit-notes.md').trim();
    if (privatePaths) throw new Error('Private draft or internal note tracked in Git:\n' + privatePaths);
    checkProductionRelease(snapshot);
    const production = ['push', 'workflow_dispatch'].includes(process.env.GITHUB_EVENT_NAME);
    const base = argument || event?.pull_request?.base?.sha || (production ? await githubPagesBaseline() : 'origin/main');
    const before = previousRegister(base);
    const changedIds = new Set(Object.entries(register.sources).filter(([id, source]) =>
      valueHash(source) !== valueHash(before.sources[id] ?? null)).map(([id]) => id));
    for (const [id, link] of Object.entries(register.links)) {
      if (valueHash(link) !== valueHash(before.links[id] ?? null)) changedIds.add(link.sourceId);
    }
    if (!changedIds.size) {
      console.log('No changed external references to request.');
      break;
    }
    printReport(await inspectLinks([...changedIds].map((id) => register.sources[id])), false);
    break;
  }
  case 'sweep': {
    const sources = new Map(Object.values(snapshot.links).map(({ url }) => [url, { url }]));
    for (const source of Object.values(register.sources)) sources.set(source.url, source);
    printReport(await inspectLinks([...sources.values()]), true);
    break;
  }
  default:
    throw new Error('Usage: node release/check.mjs [pr | claim ID | link ID [REPLACEMENT] | changed [BASE] | sweep]');
}
