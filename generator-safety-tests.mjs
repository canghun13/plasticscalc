import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';

// The original full-site generator must refuse to run, and it must do so before writing anything.
const home=readFileSync('index.html');
const r=spawnSync(process.execPath,['build-pages.mjs'],{encoding:'utf8'});
assert.equal(r.status,1);assert.match(r.stderr,/blocked/);
assert.ok(home.equals(readFileSync('index.html')),'homepage changed');
// Owner-managed badge block after </footer> on the homepage (CRLF-normalized, as recorded in handover.md).
const suffix=home.toString('utf8').split('</footer>').at(-1).replace(/\r?\n/g,'\r\n');
assert.equal(createHash('sha256').update(suffix).digest('hex').toUpperCase(),'957B86CBECD60D6D2FE57A7F2D203007B274E7007CACB059A129E2FD854E1521','owner badge block changed');
// Sitemap: every URL carries a plausible lastmod.
const xml=readFileSync('sitemap.xml','utf8'),urls=xml.match(/<url>/g).length,dates=[...xml.matchAll(/<\/loc><lastmod>(\d{4}-\d\d-\d\d)<\/lastmod><\/url>/g)].map(m=>m[1]);
assert.equal(dates.length,urls);assert.ok(dates.every(d=>d>='2026-07-18'),'lastmod before launch');
console.log(`generator-safety-tests: build blocked, badge block intact, ${urls} lastmod dates PASS`);
