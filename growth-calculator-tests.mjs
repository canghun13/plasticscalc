import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import vm from 'node:vm';

const file='assets/js/growth-calculators.js',src=readFileSync(file,'utf8');
const c={document:{addEventListener(){}},Intl};vm.createContext(c);vm.runInContext(`${src}\n;globalThis.G={growthMath,growthTools,growthClamp}`,c);
const {growthMath:M,growthTools:T}=c.G,near=(a,b,name,tol=1e-6)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),`${name}: ${a} != ${b}`);

// Literal expectations worked out separately from the implementation.
let r=M.purge({count:10,rate:120,resinPrice:2,minA:30,resA:5,cmpA:0,priceA:0,minB:15,resB:1,cmpB:2,priceB:10});
near(r.costA,70,'purge A');near(r.costB,52,'purge B');near(r.annual,180,'purge year');near(r.breakEven,19,'purge break-even');
near(M.purge({count:10,rate:120,resinPrice:2,minA:30,resA:5,cmpA:0,priceA:0,minB:15,resB:1,cmpB:2,priceB:19}).saving,0,'break-even price gives zero saving');
const part={part:100,runner:20,runnerUse:'lost',cavities:2,price:2,cycle:36,rate:50,uptime:100,labor:20,operators:1,scrap:0,secondary:.1,tool:10000,volume:100000,margin:20};
r=M.part(part);near(r.material,.22,'material');near(r.machine,.25,'machine');near(r.labor,.1,'labor');near(r.tooling,.1,'tooling');near(r.cost,.77,'cost');near(r.price,.9625,'price');near(r.utilization,90.9090909,'utilization');
near(M.part({...part,runnerUse:'reused'}).material,.2,'runner reused');near(M.part({...part,scrap:50}).cost,.57*2+.2,'scrap doubles molded cost');
near(M.part({...part,cycle:37}).cost-r.cost,r.secondOfCycle,'value of one second');
r=M.extrusion({mass:500,speed:10,length:6000,scrap:0,price:2,rate:50,labor:10,setup:1,sec:.5,power:.1});
near(r.material,1,'ext material');near(r.energy,.025,'ext energy');near(r.line,.1,'ext line');near(r.setup,.01,'ext setup');near(r.perKg,2.27,'ext per kg');near(r.output,300,'ext kg/h');
r=M.gate({shape:'rect',volume:6,fill:1,gates:1,a:1,b:6,limit:24000});near(r.shear,6000,'rect gate');near(r.minimum,.5,'rect minimum');near(r.fastest,.25,'fastest');
r=M.gate({shape:'round',volume:Math.PI,fill:1,gates:2,a:2,limit:6250});near(r.shear,2000,'round gate');near(r.minimum,1.3679808,'round minimum');
r=M.transfer({shot:10,massUnit:'oz',density:1,unit:'in',screwA:1,screwB:2,cushion:.25,speed:4});
near(r.grams,283.49523125,'oz');near(r.strokeA/25.4,22.02683,'1 in screw stroke',1e-5);near(r.strokeB*4,r.strokeA,'area ratio');near(r.speedB,25.4,'flow match');near(r.positionB-r.strokeB,6.35,'cushion');
r=M.mold({unit:'in',length:10,width:10,height:10,material:'7.85',solid:100,moving:60,crane:200});near(r.kg,128.638402,'mold kg',1e-6);near(r.moving,77.18304,'moving',1e-5);
near(M.mold({unit:'mm',length:254,width:254,height:254,material:'7.85',solid:100,moving:60,crane:200}).kg,r.kg,'mm = in');
r=M.hotRunner({mode:'known',known:100,shot:50,density:1,cycle:30,barrel:200});near(r.shots,2,'shots');near(r.total,3,'residence');
near(M.hotRunner({mode:'geometry',manifoldD:20,manifoldL:1000,drops:0,dropD:1,dropL:1,shot:50,density:1,cycle:30,barrel:0}).melt,314.159265,'channel volume');
r=M.clamp({area:100,areaUnit:'in2',pressure:4000,pressureUnit:'psi',safety:1.1});near(r.tons,220,'US tons');near(r.kn,1957.217,'kN',1e-5);
near(M.clamp({area:645.16,areaUnit:'cm2',pressure:275.790291727,pressureUnit:'bar',safety:1.1}).tons,220,'metric = imperial');

// Real DOM: blanks, bad values, unit conversion, hidden fields and Reset. jsdom is not a site dependency.
let JSDOM;try{({JSDOM}=createRequire(resolve(process.env.JSDOM_DIR||'../tooling','package.json'))('jsdom'))}catch{console.log('growth-calculator-tests: arithmetic PASS; DOM part SKIPPED (jsdom not found)');process.exit(0)}
const mount=(id,extra='')=>{const w=new JSDOM(`<div data-calculator="${id}"${extra}></div>`,{runScripts:'outside-only'}).window;w.eval(src);w.document.dispatchEvent(new w.Event('DOMContentLoaded'));return w};
const tick=()=>new Promise(f=>setTimeout(f,0));let cases=0;
for(const [id,extra,tool]of [...Object.entries(T).map(([k,t])=>[k,'',t]),['clamp-tonnage',' data-clamp-workflow="units"',c.G.growthClamp]]){
 const w=mount(id,extra),d=w.document,f=d.querySelector('form'),num=()=>d.querySelector('.number').textContent,err=d.querySelector('.form-error');
 const submit=()=>f.dispatchEvent(new w.Event('submit',{cancelable:true})),initial=num();
 assert.ok(err.hidden&&!/Check|NaN|Infinity/.test(d.querySelector('.calc-result-panel').textContent),`${id}: default`);
 for(const input of f.querySelectorAll('input'))if(!input.disabled){const old=input.value;
  for(const bad of ['','-1',...((tool.zero||[]).includes(input.name)?[]:['0'])]){input.value=bad;submit();assert.ok(!err.hidden&&num()==='Check inputs'&&input.getAttribute('aria-invalid')==='true',`${id}/${input.name}: "${bad}" accepted`);assert.equal(d.querySelector('.growth-summary').children.length,0);cases++}
  if((tool.zero||[]).includes(input.name)){input.value='0';submit();assert.ok(err.hidden,`${id}/${input.name}: valid zero rejected`);cases++}
  input.value=old}
 for(const k of Object.keys(tool.convert||{})){submit();const select=f.elements.namedItem(k),was=num(),old=select.value;for(const option of [...select.options].map(o=>o.value).reverse().concat(old)){select.value=option;select.dispatchEvent(new w.Event('change',{bubbles:true}));assert.equal(num(),was,`${id}/${k}: conversion to ${option} changed the result`);cases++}}
 for(const select of f.querySelectorAll('select'))for(const o of [...select.options]){select.value=o.value;select.dispatchEvent(new w.Event('change',{bubbles:true}));assert.ok(err.hidden,`${id}/${select.name}=${o.value}`);cases++}
 f.reset();await tick();assert.equal(num(),initial,`${id}: reset`);
}
console.log(`growth-calculator-tests: 8 calculators, ${cases} DOM cases PASS`);
