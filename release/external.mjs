import { lookup } from 'node:dns/promises';
import { get } from 'node:https';
import { BlockList } from 'node:net';
import { publicSourceUrl } from './gate.mjs';

class InvalidDestination extends Error {}

function addressOf(value, base) {
  try {
    return publicSourceUrl(new URL(value, base));
  } catch (error) {
    throw new InvalidDestination('Invalid or prohibited destination: ' + value, { cause: error });
  }
}

const nonPublic = new BlockList();
for (const [ip, length] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16],
  ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15],
  ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 3],
]) nonPublic.addSubnet(ip, length);

async function getPage(url) {
  // Resolve each hop and pin that request to the vetted public address.
  const { address } = await lookup(url.hostname, { family: 4 });
  if (nonPublic.check(address)) throw new InvalidDestination('Destination address is not public');
  return new Promise((resolve, reject) => {
    const request = get(url, {
      agent: false, family: 4, signal: AbortSignal.timeout(9000),
      headers: { 'user-agent': 'PharmAfterClass-ReferenceCheck/1.0', accept: 'text/html,application/pdf' },
      lookup: (_hostname, options, cb) => options.all ? cb(null, [{ address, family: 4 }]) : cb(null, address, 4),
    }, (response) => {
      const chunks = [];
      let length = 0;
      const finish = () => resolve({ status: response.statusCode, headers: response.headers, bytes: Buffer.concat(chunks) });
      response.on('data', (chunk) => {
        chunks.push(chunk);
        length += chunk.length;
        if (length >= 196608) {
          finish();
          response.destroy();
        }
      });
      response.once('end', finish);
      response.once('error', reject);
    });
    request.once('error', reject);
  });
}

const normal = (text) => text.replace(/&(?:amp|#38);/gi, '&').replace(/&(?:quot|#34);/gi, '"')
  .replace(/&(?:apos|#39);/gi, "'").replace(/&(?:nbsp|#160);/gi, ' ')
  .replace(/\s+/g, ' ').trim().toLowerCase();

export function pageIdentity({ status, headers, bytes }, expectation = {}) {
  const mime = headers['content-type'] || '';
  if ([401, 403, 408, 425, 429].includes(status) || status >= 500) return { status: 'unconfirmed', detail: 'HTTP ' + status };
  if (status < 200 || status >= 300) return { status: 'broken', detail: 'HTTP ' + status };
  if (bytes.subarray(0, 5).toString() === '%PDF-') {
    return expectation.format && expectation.format !== 'pdf' ? { status: 'mismatch', detail: 'Expected HTML, found PDF' } :
      { status: 'unconfirmed', format: 'pdf', detail: 'PDF reached. Verify the document title and section manually.' };
  }
  if (!/html/i.test(mime)) return { status: 'unconfirmed', detail: 'Unrecognised content type: ' + mime };
  const html = bytes.toString('utf8');
  const title = /<title\b[^>]*>([^]*?)<\/title\s*>/i.exec(html)?.[1]?.replace(/\s+/g, ' ').trim() || '';
  const heading = /<h1\b[^>]*>([^]*?)<\/h1\s*>/i.exec(html)?.[1]?.replace(/<[^>]*>/g, '').trim() || '';
  if (/captcha|verify (?:that )?you are human|checking your browser|browser (?:checking|verification)|just a moment|access denied|attention required|request blocked/i.test(title + ' ' + heading) ||
      (!title && /cf-challenge|challenge-platform|id=["']captcha/i.test(html))) {
    return { status: 'unconfirmed', detail: title || heading || 'Browser verification required' };
  }
  if (/\b(?:page (?:was )?not found|404|this page (?:does not exist|cannot be found)|unavailable|something went wrong)\b/i.test(title + ' ' + heading)) {
    return { status: 'broken', detail: title || heading };
  }
  if (!title) return { status: 'unconfirmed', detail: 'HTML title unavailable' };
  if (expectation.format === 'pdf' || (expectation.title && !normal(title).includes(normal(expectation.title)))) {
    return { status: 'mismatch', detail: title };
  }
  return { status: 'reachable', detail: title };
}

export async function verifyDestination(href, expectation = {}, request = getPage) {
  try {
    let url = addressOf(href);
    for (let hop = 0; hop <= 5; hop++) {
      const response = await request(url);
      if ([301, 302, 303, 307, 308].includes(response.status) && response.headers.location) {
        url = addressOf(response.headers.location, url);
        continue;
      }
      const finalUrl = new URL(url);
      finalUrl.hash = '';
      const result = pageIdentity(response, expectation);
      if (expectation.finalUrl && (result.format === 'pdf' || !['broken', 'unconfirmed'].includes(result.status))) {
        const expected = addressOf(expectation.finalUrl);
        expected.hash = '';
        if (expected.href !== finalUrl.href) return { status: 'mismatch', url: finalUrl.href, detail: 'Unexpected redirect destination' };
      }
      return { ...result, url: finalUrl.href };
    }
    return { status: 'broken', url: href, detail: 'Too many redirects' };
  } catch (error) {
    return { status: error instanceof InvalidDestination ? 'mismatch' : 'unconfirmed', url: href, detail: error.message };
  }
}

export async function inspectLinks(entries, verify = verifyDestination) {
  const results = [];
  for (let index = 0; index < entries.length; index += 10) {
    results.push(...await Promise.all(entries.slice(index, index + 10).map(async ({ url, verification }) => ({
      source: url, ...await verify(url, verification),
    }))));
  }
  return results;
}
