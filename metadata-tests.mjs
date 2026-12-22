import assert from 'node:assert/strict';
import {readFileSync,readdirSync,statSync} from 'node:fs';
import {join} from 'node:path';
import {metaDescriptions} from './metadata-pages.mjs';

// Every listed calculator serves its search description in both description tags,
// and no indexable page falls back to a description shorter than 70 characters.
for(const [path,desc]of Object.entries(metaDescriptions)){
 const html=readFileSync(path,'utf8');
 assert.ok(html.includes(`<meta name="description" content="${desc}">`),`${path}: meta description`);
 assert.ok(html.includes(`<meta property="og:description" content="${desc}">`),`${path}: og:description`);
}
const pages=[];
const walk=dir=>{for(const name of readdirSync(dir)){if(name.startsWith('.')||name==='node_modules')continue;const p=join(dir,name);if(statSync(p).isDirectory())walk(p);else if(name.endsWith('.html')&&p!=='404.html')pages.push(p)}};
walk('.');
const seen=new Map();
for(const p of pages){
 const d=readFileSync(p,'utf8').match(/<meta name="description" content="([^"]*)">/)?.[1];
 assert.ok(d&&d.length>=70,`${p}: description shorter than 70 characters`);
 assert.ok(!seen.has(d),`${p}: duplicate description of ${seen.get(d)}`);seen.set(d,p);
}
console.log(`metadata-tests: ${Object.keys(metaDescriptions).length} rewritten, ${pages.length} pages checked PASS`);
