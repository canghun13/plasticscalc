import {readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';

// Writes <lastmod> for every sitemap URL from the date of the last commit that changed the page
// (today for a page with uncommitted changes). Run it after editing pages, before committing.
// Needs full git history; it stops on a shallow clone instead of writing wrong dates.
const git=(...a)=>execFileSync('git',a,{encoding:'utf8'}).trim();
if(git('rev-parse','--is-shallow-repository')==='true')throw Error('Shallow clone: run git fetch --unshallow first.');
const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul'}).format(new Date());
const dirty=new Set(git('status','--porcelain').split('\n').filter(Boolean).map(l=>l.replace(/^\s*\S+\s+/,'')));
const D='https://plasticscalc.com/';
const xml=readFileSync('sitemap.xml','utf8');
const next=xml.replace(/<url><loc>([^<]+)<\/loc>(?:<lastmod>[^<]*<\/lastmod>)?<\/url>/g,(all,url)=>{
 const rel=url.slice(D.length),file=rel===''||rel.endsWith('/')?`${rel}index.html`:rel;
 const date=dirty.has(file)?today:git('log','-1','--format=%cs','--',file);
 if(!/^\d{4}-\d\d-\d\d$/.test(date))throw Error(`No date for ${file}`);
 return `<url><loc>${url}</loc><lastmod>${date}</lastmod></url>`;
});
if(next!==xml)writeFileSync('sitemap.xml',next);
