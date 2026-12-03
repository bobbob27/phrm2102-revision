import { createReadStream, mkdtempSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { rm } from 'node:fs/promises';
import { studyAssets, studyBankAsset, buildStudy } from './build.mjs';

const preview = !process.argv.includes('--production');
const fixturesOnly = process.argv.includes('--fixtures');
const port = Number(process.env.STUDY_PREVIEW_PORT || (preview ? 4175 : 4176));
const root = mkdtempSync(join(tmpdir(), 'pharm-study-'));
const files = new Set([...studyAssets, studyBankAsset]);
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.xml': 'application/xml' };

try {
  buildStudy({ preview, fixturesOnly, destination: root });
} catch (error) {
  await rm(root, { recursive: true, force: true });
  throw error;
}
const server = createServer((request, response) => {
  const pathname = new URL(request.url, 'http://127.0.0.1').pathname;
  const file = pathname === '/' ? 'index.html' : pathname.slice(1);
  if ((request.method !== 'GET' && request.method !== 'HEAD') || !files.has(file)) {
    response.writeHead(404).end();
    return;
  }
  const path = join(root, file);
  response.writeHead(200, {
    'Content-Type': (mime[extname(path)] || 'text/plain') + '; charset=utf-8',
    'Content-Length': statSync(path).size,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  if (request.method === 'HEAD') response.end();
  else createReadStream(path).pipe(response);
});
server.on('error', async (error) => {
  await rm(root, { recursive: true, force: true });
  console.error(error.message);
  process.exitCode = 1;
});
server.listen(port, '127.0.0.1', () => console.log('Local URL http://127.0.0.1:' + port + '/case-studies.html'));
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => server.close(async () => {
    await rm(root, { recursive: true, force: true });
  }));
}
