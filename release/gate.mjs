import { readFileSync } from 'node:fs';
import { parseRecord, validDate } from '../study/infra.mjs';
import { valueHash } from './content.mjs';

const stableId = /^[a-z0-9]+(?:[-.][a-z0-9]+)*$/;
const sourceTypes = new Set(['pi', 'cmi', 'artg', 'guideline', 'regulator', 'primary-research', 'review', 'course', 'publisher']);
const applicability = new Set(['australian', 'international-context', 'course-scope']);
const relationships = new Set(['label', 'guideline', 'off-label', 'differing-source', 'mechanism', 'course-scope']);
const text = (value) => typeof value === 'string' && Boolean(value.trim());
const record = (value) => Boolean(value && typeof value === 'object' && !Array.isArray(value));
const has = (object, key) => Object.hasOwn(object, key);
const validPast = (date, today) => typeof date === 'string' && validDate(date) && date <= today;
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Brisbane' }).format(new Date());
const baselineIdentity = 'f368e0ce58c836a7ac33555c0a211ff7d79c4b6c0bacda51fe8e50b19293d9cc';

export function publicSourceUrl(value) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.port ||
      !/^[a-z0-9][a-z0-9.-]*\.[a-z]{2,}$/i.test(url.hostname)) {
    throw new Error('Expected a public HTTPS source URL: ' + value);
  }
  return url;
}

export function releaseRecords() {
  const read = (path) => parseRecord(readFileSync(new URL(path, import.meta.url)));
  const baseline = read('legacy-baseline.json');
  if (valueHash(baseline) !== baselineIdentity) throw new Error('The frozen legacy reference baseline has changed.');
  return { baseline, register: read('reference-register.json') };
}

function validateSource(id, source, on) {
  if (!stableId.test(id) || !record(source) ||
      !has(source, 'edition') || !(source.edition === null || text(source.edition)) ||
      !['sponsor', 'indication', 'product', 'formulation'].every((field) => has(source, field) && (source[field] === null || text(source[field]))) ||
      !['authority', 'title', 'locator', 'restrictions'].every((key) => text(source[key])) ||
      !sourceTypes.has(source.type) || !applicability.has(source.applicability) ||
      !validPast(source.checkedOn, on) || !record(source.verification) ||
      !['html', 'pdf'].includes(source.verification.format) ||
      !text(source.verification.title) || !text(source.verification.checkedBy)) {
    throw new Error('Incomplete or invalid source metadata: ' + id);
  }
  if (['pi', 'cmi', 'artg'].includes(source.type) && ![source.sponsor, source.product, source.formulation].every(text)) {
    throw new Error('Product, formulation and sponsor required for source: ' + id);
  }
  if ((source.type === 'course') !== (source.applicability === 'course-scope')) throw new Error('Invalid course scope classification: ' + id);
  publicSourceUrl(source.url);
  publicSourceUrl(source.verification.finalUrl);
}

export function reviewDigest(id, value, evidence, sources) {
  return valueHash([id, value, evidence.map((citation) => [citation, sources[citation.sourceId]])]);
}

function withdrawn(group, claims) {
  return /^(case|process)\//.test(group) && !has(claims, group);
}

export function releaseFailures({ claims, links, unreferencedCaseSources = [] }, baseline, register, on = today()) {
  if (!record(register) || register.schemaVersion !== 1 || !['sources', 'claims', 'links', 'reviewers'].every((key) => record(register[key]))) {
    throw new Error('Invalid reference register schema.');
  }
  const failures = [];
  const usedSources = new Set();
  const checkedClaims = new Set();
  const checkedLinks = new Set();
  const available = new Set();
  const { sources, claims: reviews, links: verifications, reviewers } = register;
  const qualified = new Set();

  for (const { group, sourceId } of unreferencedCaseSources) {
    const prefix = 'evidence/' + encodeURIComponent(sourceId) + '/';
    const original = baseline.claims[group] || {};
    const evidenceChanged = Object.entries(claims[group]).some(([field, value]) => field.startsWith(prefix) && original[field] !== valueHash(value));
    const wasReferenced = Object.entries(original).some(([field, hash]) => field.startsWith('question/') && field.includes('/sources/') && hash === valueHash(sourceId));
    const linkId = group + '/' + prefix.slice(0, -1);
    const linkChanged = baseline.links[linkId] !== (links[linkId] && valueHash(links[linkId]));
    if (evidenceChanged || wasReferenced || linkChanged) failures.push('New or changed case source is unreferenced: ' + group + '/' + sourceId);
  }

  for (const [id, reviewer] of Object.entries(reviewers)) {
    if (!stableId.test(id) || !record(reviewer) || reviewer.role !== 'Australian registered pharmacist' ||
        ![reviewer.name, reviewer.registrationRecord, reviewer.verifiedBy].every(text) ||
        !validPast(reviewer.verifiedOn, on) ||
        !(reviewer.validThrough === null || (typeof reviewer.validThrough === 'string' && validDate(reviewer.validThrough) && reviewer.validThrough >= reviewer.verifiedOn))) {
      failures.push('Incomplete pharmacist credential record: ' + id);
    } else {
      qualified.add(id);
    }
  }

  for (const [id, source] of Object.entries(sources)) {
    try {
      validateSource(id, source, on);
      available.add(id);
    } catch (error) {
      failures.push(error.message);
    }
  }

  for (const group of new Set([...Object.keys(claims), ...Object.keys(baseline.claims)])) {
    if (withdrawn(group, claims)) continue;
    const fields = has(claims, group) ? claims[group] : {};
    const original = has(baseline.claims, group) ? baseline.claims[group] : {};
    for (const field of new Set([...Object.keys(fields), ...Object.keys(original)])) {
      const id = group + ':' + field;
      const value = has(fields, field) ? fields[field] : null;
      if (has(original, field) && original[field] === valueHash(value) && !has(reviews, id)) continue;
      checkedClaims.add(id);
      const claim = has(reviews, id) && reviews[id];
      if (!record(claim) || !Array.isArray(claim.evidence) || !claim.evidence.length) {
        failures.push('Missing claim-level evidence: ' + id);
        continue;
      }
      let validEvidence = true;
      for (const citation of claim.evidence) {
        if (!record(citation) || !available.has(citation.sourceId) || !text(citation.locator) || !relationships.has(citation.relationship)) {
          failures.push('Invalid or missing source ID, exact locator or relationship for claim: ' + id);
          validEvidence = false;
        } else {
          usedSources.add(citation.sourceId);
        }
      }
      if (!validEvidence) continue;
      if (!claim.evidence.some(({ sourceId }) => sources[sourceId].type !== 'course')) {
        failures.push('Clinical claim requires evidence beyond course scope: ' + id);
        continue;
      }
      const review = claim.review;
      const reviewer = record(review) && qualified.has(review.reviewerId) && reviewers[review.reviewerId];
      if (!reviewer || !text(review.reviewRecord) || !validPast(review.date, on) || review.date < reviewer.verifiedOn ||
          (reviewer.validThrough && review.date > reviewer.validThrough) || claim.evidence.some(({ sourceId }) => sources[sourceId].checkedOn > review.date)) {
        failures.push('Missing recorded Australian pharmacist review for claim: ' + id);
      } else if (review.sha256 !== reviewDigest(id, value, claim.evidence, sources)) {
        failures.push('Pharmacist review no longer matches the exact claim and evidence: ' + id);
      }
    }
  }

  for (const [id, link] of Object.entries(links)) {
    if (baseline.links[id] === valueHash(link) && !has(verifications, id)) continue;
    checkedLinks.add(id);
    const entry = has(verifications, id) && verifications[id];
    if (!record(entry) || !available.has(entry.sourceId) || sources[entry.sourceId].url !== link.url ||
        entry.sha256 !== valueHash(link) || !['same-evidence', 'clinical'].includes(entry.decision)) {
      failures.push('Changed destination or label requires exact link verification: ' + id);
      continue;
    }
    usedSources.add(entry.sourceId);
    if (entry.decision === 'clinical' && (!Array.isArray(entry.claimIds) || !entry.claimIds.length ||
        entry.claimIds.some((claimId) => !checkedClaims.has(claimId) ||
          !reviews[claimId]?.evidence?.some?.(({ sourceId }) => sourceId === entry.sourceId)))) {
      failures.push('Clinical source change requires linked claim review: ' + id);
    }
  }

  for (const [id, previous] of Object.entries(baseline.links)) {
    if (has(links, id) || withdrawn(id.split('/').slice(0, 2).join('/'), claims) || id.startsWith('page/')) continue;
    checkedLinks.add(id);
    const entry = has(verifications, id) && verifications[id];
    const replacement = record(entry) && has(links, entry.replacementId) && links[entry.replacementId];
    if (!replacement || entry.decision !== 'same-evidence-replacement' || !available.has(entry.sourceId) ||
        sources[entry.sourceId].url !== replacement.url || entry.sha256 !== valueHash([previous, entry.replacementId, replacement])) {
      failures.push('Removed source requires a verified replacement: ' + id);
    } else {
      usedSources.add(entry.sourceId);
    }
  }

  for (const [kind, entries, referenced] of [
    ['source', sources, usedSources], ['claim', reviews, checkedClaims], ['link', verifications, checkedLinks],
  ]) {
    for (const id of Object.keys(entries)) if (!referenced.has(id)) failures.push('Orphaned ' + kind + ' ID: ' + id);
  }
  return failures;
}

export function checkProductionRelease(snapshot) {
  const { baseline, register } = releaseRecords();
  const failures = releaseFailures(snapshot, baseline, register);
  if (failures.length) {
    const shown = failures.slice(0, 30);
    if (shown.length < failures.length) shown.push('… ' + (failures.length - shown.length) + ' more violations');
    throw new Error('Reference release blocked (' + failures.length + '):\n' + shown.join('\n'));
  }
}

export function productionAssets(paths) {
  for (const path of paths) {
    if (!/^(?:CNAME|\.nojekyll|[a-z0-9_.-]+\.(?:html|css|js|xml|txt)|study\/(?:app\.mjs|scoring\.mjs|study\.css|bank\.mjs))$/i.test(path) ||
        /(?:^|[\/_.-])(?:private|drafts?|fixtures?|preview)(?:[\/_.-]|$)/i.test(path)) {
      throw new Error('Private, draft or unexpected asset in production output: ' + path);
    }
  }
}

export function checkChangeRecord(body) {
  const sections = new Map([...String(body ?? '').replace(/<!--[\s\S]*?-->/g, '').matchAll(/^## ([^\r\n]+)\s*\r?\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)]
    .map(([, name, content]) => [name.trim(), content.trim()]));
  if (!/^- \[[xX]\] (?:Mechanical|Clinical|Rights-sensitive|Nonclinical)\b/m.test(sections.get('Risk lanes') || '')) {
    throw new Error('Select an applicable risk lane in the pull request.');
  }
  for (const name of ['Affected surfaces and content IDs', 'Sources changed', 'Clinical review decision', 'Rights decision', 'Verification', 'Rollback']) {
    if (!sections.get(name)) throw new Error('Complete the pull request section: ' + name);
  }
}
