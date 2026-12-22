import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {guideDepth} from './guide-depth.mjs';

// The fifteen formerly short guides carry exactly one depth block, and every guide
// uses the Home / Field guides breadcrumb.
const words=html=>html.replace(/<(script|style|header|footer|nav)[^>]*>[\s\S]*?<\/\1>/g,' ').replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length;
assert.equal(Object.keys(guideDepth).length,15);
for(const slug of Object.keys(guideDepth)){
 const html=readFileSync(`guides/${slug}.html`,'utf8');
 assert.equal(html.split('<!-- guide-depth -->').length,2,`${slug}: depth block count`);
 assert.ok(words(html)>=400,`${slug}: only ${words(html)} words`);
 assert.match(html,/<h2>FAQ<\/h2>/,`${slug}: FAQ`);
}
for(const name of readdirSync('guides').filter(n=>n.endsWith('.html')&&n!=='index.html')){
 const crumb=readFileSync(`guides/${name}`,'utf8').match(/<div class="wrap crumb">(.*?)<\/div>/)[1];
 assert.ok(crumb.startsWith('<a href="/">Home</a> / <a href="/guides/">Field guides</a> / '),`${name}: breadcrumb`);
}
console.log('guide-depth-tests: 15 guides deepened, all guide breadcrumbs PASS');
