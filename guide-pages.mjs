import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {guideDepth} from './guide-depth.mjs';

// Guide finalizer, idempotent:
// 1. inserts the worked-example/checklist/FAQ block from guide-depth.mjs into the
//    twelve short guides, before their closing boundary/related-tools section;
// 2. gives every guide the same breadcrumb: Home / Field guides / <guide>;
// 3. removes calculator scripts from guides (they have no calculator; site.js stays).
// Called at the end of every generator that writes guide pages.
const START='<!-- guide-depth -->',END='<!-- /guide-depth -->';
const anchors=['<h2>Validation boundary</h2>','<h2>Related tools</h2>'];

export function applyGuides(){
 for(const [slug,html]of Object.entries(guideDepth)){
  const path=`guides/${slug}.html`;
  let page=readFileSync(path,'utf8');
  const s=page.indexOf(START);
  if(s>=0)page=page.slice(0,s)+page.slice(page.indexOf(END)+END.length);
  const anchor=anchors.find(a=>page.split(a).length===2);
  if(!anchor)throw Error(`${path}: no single insertion anchor`);
  page=page.replace(anchor,`${START}${html.trim()}${END}${anchor}`);
  writeFileSync(path,page);
 }
 {const hub=readFileSync('guides/index.html','utf8'),lean=hub.replace(/<script defer src="\/assets\/js\/(?!site\.js)[^"]+"><\/script>/g,'');if(lean!==hub&&!lean.includes('data-calculator'))writeFileSync('guides/index.html',lean);}
 for(const name of readdirSync('guides')){
  if(!name.endsWith('.html')||name==='index.html')continue;
  const path=`guides/${name}`,page=readFileSync(path,'utf8');
  const next=page.replace(/<div class="wrap crumb">(.*?)<\/div>/,(all,inner)=>{
   const current=inner.split(' / ').at(-1);
   if(!current||current.includes('<a '))throw Error(`${path}: unexpected breadcrumb`);
   return `<div class="wrap crumb"><a href="/">Home</a> / <a href="/guides/">Field guides</a> / ${current}</div>`;
  });
  // Guides contain no calculator: keep site.js (menu, consent) and drop calculator scripts.
  const lean=next.replace(/<script defer src="\/assets\/js\/(?!site\.js)[^"]+"><\/script>/g,'');
  if(lean.includes('data-calculator'))throw Error(`${path}: guide unexpectedly contains a calculator`);
  if(lean!==page)writeFileSync(path,lean);
 }
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)applyGuides();
