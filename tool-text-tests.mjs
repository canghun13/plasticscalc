import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {toolText,toolExtra} from './tool-text-pages.mjs';

// No calculator page may fall back to the shared boilerplate sentences.
const generic=['Read the field guides</a> &middot; <a href="/tools/injection-molding/">Return to injection molding tools','This first release uses the displayed engineering units','Use controlled records, CAD, measured production data, the exact resin data sheet','This result is a first-pass screen for','Check the unit basis and whether all quantities describe the same'];
let pages=0;
for(const dir of ['tools/injection-molding','tools/extrusion','tools/film-testing'])for(const name of readdirSync(dir).filter(n=>n.endsWith('.html'))){
 const html=readFileSync(`${dir}/${name}`,'utf8');pages++;
 for(const g of generic)assert.ok(!html.includes(g),`${dir}/${name}: generic text "${g}"`);
}
for(const [slug,x]of Object.entries(toolText)){
 const html=readFileSync(`tools/injection-molding/${slug}.html`,'utf8');
 for(const v of Object.values(x))assert.ok(html.includes(`<p>${v}</p>`),`${slug}: tool text missing`);
}
for(const [slug,e]of Object.entries(toolExtra)){const html=readFileSync(`tools/injection-molding/${slug}.html`,'utf8');assert.ok(html.includes(`<h3>${e.faq[0]}</h3>`),`${slug}: FAQ`);assert.equal(html.split(`<h3>${e.faq[0]}</h3>`).length,2,`${slug}: FAQ duplicated`);}
console.log(`tool-text-tests: ${Object.keys(toolText).length} pages rewritten, ${pages} tool pages free of boilerplate PASS`);
