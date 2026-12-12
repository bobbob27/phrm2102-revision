import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { fingerprint, parseRecord, readRevisionData, revisionAssets, stageStudyAssets } from './infra.mjs';
import { createStudyCatalog } from './catalog.mjs';
import { studyRecord, validatedStudy } from './evidence.mjs';
import { difficulties, formats } from './schema.mjs';
import { previewCases } from './preview-cases.mjs';
import { releaseContent } from '../release/content.mjs';
import { checkProductionRelease, productionAssets } from '../release/gate.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
export const studyAssets = [
  ...revisionAssets,
  'case-studies.html', 'study/study.css', 'study/app.mjs', 'study/scoring.mjs',
];
export const studyBankAsset = 'study/bank.mjs';

export function studyBank(manifest, records, catalog) {
  if (!Array.isArray(manifest)) throw new Error('Expected a case study manifest array.');
  const seen = new Set();
  return manifest.map((entry) => {
    if (!entry || Object.keys(entry).sort().join(' ') !== 'caseSha256 evidenceSha256 id reportSha256 revision' ||
        typeof entry.id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id) || entry.id.length > 80 ||
        !Number.isInteger(entry.revision) || seen.has(entry.id) ||
        ![entry.caseSha256, entry.evidenceSha256, entry.reportSha256].every((hash) => typeof hash === 'string' && /^[a-f0-9]{64}$/.test(hash))) {
      throw new Error('Invalid or duplicate case study release entry.');
    }
    seen.add(entry.id);
    const { caseBytes, evidenceBytes, reportBytes } = records(entry.id);
    if (fingerprint(caseBytes) !== entry.caseSha256 || fingerprint(evidenceBytes) !== entry.evidenceSha256 ||
        fingerprint(reportBytes) !== entry.reportSha256) throw new Error('Case study release hashes do not match: ' + entry.id);
    const record = studyRecord(caseBytes, evidenceBytes, catalog);
    if (record.caseData.id !== entry.id || record.caseData.revision !== entry.revision) throw new Error('Case study identity does not match.');
    return validatedStudy(record, parseRecord(reportBytes));
  });
}

export function readPublishedCases(catalog) {
  const read = (path) => readFileSync(new URL(path, import.meta.url));
  return studyBank(parseRecord(read('./validated-manifest.json')), (id) => ({
    caseBytes: read('./validated/' + id + '/case.json'),
    evidenceBytes: read('./validated/' + id + '/evidence.json'),
    reportBytes: read('./validated/' + id + '/report.json'),
  }), catalog);
}

export function buildStudy({ preview = false, fixturesOnly = false, destination = join(root, preview ? '.study-preview' : '_site') } = {}) {
  const revision = readRevisionData();
  const catalog = createStudyCatalog(revision);
  const published = readPublishedCases(catalog);
  if (!preview) {
    productionAssets([...studyAssets, studyBankAsset]);
    checkProductionRelease(releaseContent(revision, published, studyAssets));
  }
  const bank = preview ? [...(fixturesOnly ? [] : published), ...previewCases(catalog)] : published;
  const data = { bank, catalog, difficulties, formats, preview };
  return stageStudyAssets(destination, studyAssets, {
    [studyBankAsset]: Object.entries(data).map(([name, value]) => 'export const ' + name + ' = ' + JSON.stringify(value) + ';').join('\n') + '\n',
  });
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const args = process.argv.slice(2);
  if (args.length > 1 || (args.length && args[0] !== '--preview')) throw new Error('Usage: node study/build.mjs [--preview]');
  console.log('Built ' + buildStudy({ preview: args[0] === '--preview' }));
}
