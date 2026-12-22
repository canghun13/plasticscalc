// Costing, changeover, tooling and press-transfer calculators (added 2026-12-22).
// Field: [key,label,default,unit,options?]. Tool result: {v,u,d,rows:[[label,text]],digits?,prefix?}.
const gNum=(n,digits=2)=>new Intl.NumberFormat('en-US',{maximumFractionDigits:digits}).format(n);
const gMoney=n=>`${n<0?'−':''}$${new Intl.NumberFormat('en-US',Math.abs(n)>=100?{maximumFractionDigits:0}:Math.abs(n)>=1?{minimumFractionDigits:2,maximumFractionDigits:2}:{minimumFractionDigits:2,maximumFractionDigits:4}).format(Math.abs(n))}`;
const gMass=[['g','g'],['oz','oz']],gLength=[['mm','mm'],['in','in']];
const gToMm=(value,unit)=>unit==='in'?value*25.4:value;
const gBothLengths=mm=>`${gNum(mm)} mm (${gNum(mm/25.4,3)} in)`;
const growthMath={
 purge(v){
  const one=(minutes,compound,price,resin)=>({downtime:minutes/60*v.rate,compound:compound*price,resin:resin*v.resinPrice});
  const sum=x=>x.downtime+x.compound+x.resin,a=one(v.minA,v.cmpA,v.priceA,v.resA),b=one(v.minB,v.cmpB,v.priceB,v.resB),costA=sum(a),costB=sum(b);
  return{a,b,costA,costB,saving:costA-costB,annual:(costA-costB)*v.count,hours:(v.minA-v.minB)/60*v.count,breakEven:v.cmpB>0?(costA-b.downtime-b.resin)/v.cmpB:null};
 },
 part(v,volume=v.volume){
  const yieldShare=1-v.scrap/100,runnerPerPart=v.runnerUse==='lost'?v.runner/v.cavities:0,hours=v.cycle/3600/v.cavities/(v.uptime/100);
  const material=(v.part+runnerPerPart)/1000*v.price,machine=hours*v.rate,labor=hours*v.labor*v.operators,molded=material+machine+labor,scrapCost=molded/yieldShare-molded;
  const tooling=v.tool/volume,cost=molded+scrapCost+v.secondary+tooling;
  return{material,machine,labor,scrapCost,secondary:v.secondary,tooling,cost,price:cost/(1-v.margin/100),secondOfCycle:(v.rate+v.labor*v.operators)/3600/v.cavities/(v.uptime/100)/yieldShare,utilization:v.part*v.cavities/(v.part*v.cavities+v.runner)*100};
 },
 extrusion(v){
  const yieldShare=1-v.scrap/100,kg=v.mass/1000,gross=kg/yieldShare,hourly=v.rate+v.labor,runHours=v.length/(v.speed*60)/yieldShare;
  const material=gross*v.price,energy=gross*v.sec*v.power,line=runHours*hourly/v.length,setup=v.setup*hourly/v.length,cost=material+energy+line+setup;
  return{material,energy,line,setup,cost,perKg:cost/kg,total:cost*v.length,runHours,resin:gross*v.length,output:kg*v.speed*60};
 },
 gate(v){
  const q=v.volume*1000/v.fill/v.gates,shear=v.shape==='round'?32*q/(Math.PI*v.a**3):6*q/(v.b*v.a**2);
  const minimum=v.shape==='round'?Math.cbrt(32*q/(Math.PI*v.limit)):Math.sqrt(6*q/(v.b*v.limit));
  return{q,shear,share:shear/v.limit*100,minimum,fastest:v.fill*shear/v.limit};
 },
 transfer(v){
  const grams=v.massUnit==='oz'?v.shot*28.349523125:v.shot,volume=grams/v.density,a=gToMm(v.screwA,v.unit),b=gToMm(v.screwB,v.unit),area=d=>Math.PI*d*d/4;
  const strokeA=volume*1000/area(a),strokeB=volume*1000/area(b),cushion=gToMm(v.cushion,v.unit),speedA=gToMm(v.speed,v.unit);
  return{grams,volume,strokeA,strokeB,positionA:strokeA+cushion,positionB:strokeB+cushion,flow:area(a)*speedA/1000,speedB:speedA*a*a/(b*b),diameters:strokeB/b,ratio:a*a/(b*b)};
 },
 mold(v){
  const cm3=gToMm(v.length,v.unit)*gToMm(v.width,v.unit)*gToMm(v.height,v.unit)/1000,kg=cm3*Number(v.material)/1000*v.solid/100;
  return{cm3,kg,lb:kg*2.2046226218,moving:kg*v.moving/100,fixed:kg*(1-v.moving/100),capacity:kg/v.crane*100};
 },
 hotRunner(v){
  const channel=(d,l)=>Math.PI*d*d/4*l/1000,melt=v.mode==='known'?v.known:channel(v.manifoldD,v.manifoldL)+v.drops*channel(v.dropD,v.dropL),shot=v.shot/v.density;
  const shots=melt/shot,seconds=shots*v.cycle,barrelSeconds=v.barrel/shot*v.cycle;
  return{melt,shot,shots,seconds,barrelSeconds,total:(seconds+barrelSeconds)/60};
 },
 clamp(v){
  const cm2=v.areaUnit==='in2'?v.area*6.4516:v.area,mpa=v.pressureUnit==='psi'?v.pressure*.006894757293168:v.pressureUnit==='bar'?v.pressure/10:v.pressure,kn=cm2*mpa/10*v.safety;
  return{cm2,mpa,kn,tonnes:kn/9.80665,tons:kn/8.896443230521,bare:kn/v.safety};
 }
};
const growthTools={
 'injection-molding-purge-cost':{n:'Injection Molding Purge Cost',result:'Yearly difference, method A − method B',i:[
  ['count','Color or material changes per year',150,'changes'],['rate','Press and labor cost while not molding',85,'$/h'],['resinPrice','Production resin price',2.5,'$/kg'],
  ['minA','Method A: last good to first good part',60,'min'],['resA','Method A: resin and scrap parts used',12,'kg'],['cmpA','Method A: purging compound used',0,'kg'],['priceA','Method A: compound price',0,'$/kg'],
  ['minB','Method B: last good to first good part',25,'min'],['resB','Method B: resin and scrap parts used',3,'kg'],['cmpB','Method B: purging compound used',2,'kg'],['priceB','Method B: compound price',9,'$/kg']],
  zero:['minA','resA','cmpA','priceA','minB','resB','cmpB','priceB'],
  c:v=>{const r=growthMath.purge(v);return{v:r.annual,prefix:'$',u:'per year',d:r.saving>0?'Method B costs less with these inputs.':r.saving<0?'Method A costs less with these inputs.':'Both methods cost the same with these inputs.',rows:[['Method A, cost per change',gMoney(r.costA)],['of which downtime',gMoney(r.a.downtime)],['Method B, cost per change',gMoney(r.costB)],['of which downtime',gMoney(r.b.downtime)],['Press hours freed per year',gNum(r.hours,1)],['Compound B price at break-even',r.breakEven===null?'No compound entered':r.breakEven<0?'None: B costs more even if free':`${gMoney(r.breakEven)}/kg`]]}}},
 'injection-molding-part-cost':{n:'Injection Molding Part Cost',result:'Cost per good part, tooling included',i:[
  ['part','Part weight',45,'g'],['runner','Cold runner and sprue per shot',12,'g; 0 for a full hot runner'],['runnerUse','What happens to the runner','lost','Policy for this part',[['lost','Scrapped or sold'],['reused','Reground and reused']]],['cavities','Cavities',2,'whole cavities'],
  ['price','Resin price',2.4,'$/kg'],['cycle','Cycle time',30,'s'],['rate','Machine-hour rate',60,'$/h, without operator'],['uptime','Planned uptime',90,'%'],['labor','Operator rate',30,'$/h'],['operators','Operators per press',.5,'people; 0.5 = one per two presses'],
  ['scrap','Scrap rate',3,'%'],['secondary','Secondary work and packing',.05,'$ per good part'],['tool','Tooling and lifetime mold maintenance',95000,'$'],['volume','Good parts over the mold program',500000,'parts'],['margin','Target margin on price',15,'%']],
  zero:['runner','labor','operators','scrap','secondary','tool','margin'],below100:['scrap','margin'],max100:['uptime'],
  c:v=>{const r=growthMath.part(v),at=f=>gMoney(growthMath.part(v,v.volume*f).cost);return{v:r.cost,prefix:'$',digits:4,u:'per good part',d:`Selling price at a ${gNum(v.margin)}% margin: ${gMoney(r.price)}.`,rows:[['Material',gMoney(r.material)],['Machine time',gMoney(r.machine)],['Operator',gMoney(r.labor)],['Scrap loss',gMoney(r.scrapCost)],['Secondary and packing',gMoney(r.secondary)],['Tooling share',gMoney(r.tooling)],['One second of cycle is worth',gMoney(r.secondOfCycle)],['Material utilization (part ÷ shot)',`${gNum(r.utilization,1)}%`],[`Cost at ${gNum(v.volume/10,0)} parts`,at(.1)],[`Cost at ${gNum(v.volume*2,0)} parts`,at(2)]]}}},
 'extrusion-cost-per-meter':{n:'Plastic Extrusion Cost Per Meter',result:'Manufacturing cost per good meter',i:[
  ['mass','Finished product weight',114,'g/m'],['speed','Line speed',18,'m/min'],['length','Good length ordered',10000,'m'],['scrap','Startup, trim and reject scrap',5,'% of gross output'],['price','Compound price',1.6,'$/kg'],
  ['rate','Line rate',70,'$/h, without operator'],['labor','Operator cost on this line',25,'$/h'],['setup','Setup and changeover',2,'h per order'],['sec','Line energy use',.35,'kWh per gross kg'],['power','Electricity price',.12,'$/kWh']],
  zero:['scrap','labor','setup','sec','power'],below100:['scrap'],
  c:v=>{const r=growthMath.extrusion(v);return{v:r.cost,prefix:'$',digits:4,u:'per meter',d:`${gMoney(r.perKg)} per finished kg. Whole order: ${gMoney(r.total)}.`,rows:[['Material',`${gMoney(r.material)}/m`],['Line and operator while running',`${gMoney(r.line)}/m`],['Setup share',`${gMoney(r.setup)}/m`],['Energy',`${gMoney(r.energy)}/m`],['Cost per foot',gMoney(r.cost*.3048)],['Running time',`${gNum(r.runHours,1)} h`],['Compound to buy',`${gNum(r.resin,0)} kg`],['Net line output',`${gNum(r.output,1)} kg/h`]]}}},
 'gate-size-shear-rate':{n:'Injection Mold Gate Size',result:'Apparent shear rate in the gate',i:[
  ['shape','Gate shape','rect','Edge, tab and fan gates are rectangular; sub and pin gates are round',[['rect','Rectangular'],['round','Round']]],['volume','Part volume filled per cavity',20,'cm³'],['fill','Fill time',1,'s'],['gates','Gates per cavity',1,'whole gates'],
  ['a','Gate thickness',1.5,'mm; smallest dimension'],['b','Gate width',4,'mm'],['limit','Shear-rate limit for the grade',50000,'1/s, from the resin supplier']],
  show:v=>v.shape==='round'?['shape','volume','fill','gates','a','limit']:null,labels:v=>({a:v.shape==='round'?'Gate diameter':'Gate thickness'}),whole:['gates'],
  check:v=>v.shape==='rect'&&v.b<v.a?['Gate width must be at least the gate thickness.',['b']]:null,
  c:v=>{const r=growthMath.gate(v),round=v.shape==='round';return{v:r.shear,digits:0,u:'1/s',d:r.shear<=v.limit?`${gNum(r.share,0)}% of the entered limit.`:`Above the entered limit by a factor of ${gNum(r.shear/v.limit)}. Enlarge the gate, add gates or fill more slowly.`,rows:[['Flow through each gate',`${gNum(r.q/1000)} cm³/s`],[round?'Smallest diameter at the limit':'Smallest thickness at the limit',`${gNum(r.minimum)} mm`],['Fastest fill at the limit',`${gNum(r.fastest,3)} s`],['Share of the limit used',`${gNum(r.share,1)}%`]]}}},
 'shot-size-press-transfer':{n:'Shot Size and Press Transfer',result:'Shot stroke on press B',i:[
  ['shot','Complete shot weight',400,'parts + cold runner, in the unit below'],['massUnit','Weight unit','g','Changing it converts the weight',gMass],['density','Melt density',.95,'g/cm³ at processing temperature'],['unit','Length unit','mm','Changing it converts the lengths',gLength],
  ['screwA','Press A screw diameter',60,'length unit; current press'],['screwB','Press B screw diameter',70,'length unit; new press'],['cushion','Cushion',6,'length unit'],['speed','Injection speed on press A',50,'length unit per second']],
  zero:['cushion','speed'],convert:{massUnit:[['shot'],{g:1,oz:28.349523125}],unit:[['screwA','screwB','cushion','speed'],{mm:1,in:25.4}]},
  c:v=>{const r=growthMath.transfer(v);return{v:r.strokeB,u:`mm (${gNum(r.strokeB/25.4,3)} in)`,d:`Shot: ${gNum(r.grams)} g = ${gNum(r.grams/28.349523125)} oz = ${gNum(r.volume)} cm³ of melt.`,rows:[['Shot stroke on press A',gBothLengths(r.strokeA)],['Shot position A with cushion',gBothLengths(r.positionA)],['Shot position B with cushion',gBothLengths(r.positionB)],['Injection speed on B, same flow',`${gNum(r.speedB)} mm/s (${gNum(r.speedB/25.4,3)} in/s)`],['Volumetric flow',`${gNum(r.flow)} cm³/s`],['Stroke B in screw diameters',`${gNum(r.diameters)} D`]]}}},
 'injection-mold-weight':{n:'Injection Mold Weight',result:'Estimated mold weight',i:[
  ['unit','Length unit','mm','Changing it converts the sizes',gLength],['length','Mold length',500,'length unit'],['width','Mold width',450,'length unit'],['height','Mold height (shut height)',400,'length unit'],['material','Main mold material','7.85','Density used, g/cm³',[['7.85','Steel: 7.85'],['2.81','Aluminum 7075: 2.81'],['2.7','Aluminum 6061: 2.70']]],
  ['solid','Solid share of the block',90,'%; 100 = no pockets or ejector space'],['moving','Weight on the moving half',55,'%'],['crane','Crane or hoist rated load',2000,'kg']],
  convert:{unit:[['length','width','height'],{mm:1,in:25.4}]},max100:['solid'],below100:['moving'],
  c:v=>{const r=growthMath.mold(v);return{v:r.kg,digits:1,u:`kg (${gNum(r.lb,0)} lb)`,d:r.capacity>100?'Heavier than the entered crane rating. Do not lift it with that crane.':`Uses ${gNum(r.capacity,0)}% of the entered crane rating, before slings, chains and lift bars.`,rows:[['Outside block volume',`${gNum(r.cm3/1000,1)} liters`],['Moving half',`${gNum(r.moving,0)} kg (${gNum(r.moving*2.2046226218,0)} lb)`],['Fixed half',`${gNum(r.fixed,0)} kg (${gNum(r.fixed*2.2046226218,0)} lb)`],['If the block were fully solid',`${gNum(r.kg/v.solid*100,0)} kg`]]}}},
 'hot-runner-residence-time':{n:'Hot Runner Residence Time',result:'Average melt time, barrel + hot runner',i:[
  ['mode','Hot runner melt volume','geometry','From the supplier drawing or channel sizes',[['geometry','Calculate from channels'],['known','I know the volume']]],['known','Hot runner melt volume',160,'cm³, manifold and nozzles'],
  ['manifoldD','Manifold channel diameter',14,'mm'],['manifoldL','Total manifold channel length',800,'mm, all branches'],['drops','Number of nozzles',4,'whole nozzles'],['dropD','Nozzle bore diameter',10,'mm'],['dropL','Nozzle bore length',100,'mm'],
  ['shot','Shot weight',60,'g'],['density','Melt density',.95,'g/cm³'],['cycle','Cycle time',20,'s'],['barrel','Melt volume held in the barrel',250,'cm³; 0 for the hot runner alone'],['limit','Residence limit from the resin supplier',8,'min']],
  zero:['barrel'],whole:['drops'],show:v=>v.mode==='known'?['mode','known','shot','density','cycle','barrel','limit']:['mode','manifoldD','manifoldL','drops','dropD','dropL','shot','density','cycle','barrel','limit'],
  c:v=>{const r=growthMath.hotRunner(v);return{v:r.total,u:'min',d:r.total<=v.limit?`${gNum(r.total/v.limit*100,0)}% of the entered ${gNum(v.limit)} min limit.`:`Longer than the entered ${gNum(v.limit)} min limit.`,rows:[['Hot runner melt volume',`${gNum(r.melt,1)} cm³`],['Shot volume as melt',`${gNum(r.shot,1)} cm³`],['Hot runner content in shots',gNum(r.shots)],['Time in the hot runner',`${gNum(r.seconds,0)} s`],['Time in the barrel',`${gNum(r.barrelSeconds,0)} s`]]}}}
};
// Same calculator id as calculators.js; that file hands over when data-clamp-workflow="units".
const growthClamp={n:'Clamp Tonnage',result:'Required clamp force',i:[['area','Total projected area',100,'all cavities + runner'],['areaUnit','Area unit','in2','Changing it converts the area',[['in2','in²'],['cm2','cm²']]],['pressure','Average cavity pressure',4000,'in the unit below'],['pressureUnit','Pressure unit','psi','Changing it converts the pressure',[['psi','psi'],['bar','bar'],['mpa','MPa']]],['safety','Safety factor',1.1,'1.1 = 10% margin']],
 convert:{areaUnit:[['area'],{cm2:1,in2:6.4516}],pressureUnit:[['pressure'],{mpa:1,bar:.1,psi:.006894757293168}]},check:v=>v.safety<1?['The safety factor must be 1 or more.',['safety']]:null,
 c:v=>{const r=growthMath.clamp(v);return{v:r.tons,digits:1,u:'US tons',d:'Projected area × average cavity pressure × safety factor.',rows:[['Metric tonnes-force',gNum(r.tonnes,1)],['Kilonewtons',`${gNum(r.kn,0)} kN`],['Opening force without margin',`${gNum(r.bare,0)} kN`],['Area',`${gNum(r.cm2)} cm² = ${gNum(r.cm2/6.4516)} in²`],['Cavity pressure',`${gNum(r.mpa*10,1)} bar = ${gNum(r.mpa/.006894757293168,0)} psi`]]}}};

function mountGrowth(){
 const root=document.querySelector('[data-calculator]');if(!root)return;
 const id=root.dataset.calculator,tool=root.dataset.clampWorkflow==='units'&&id==='clamp-tonnage'?growthClamp:growthTools[id];if(!tool)return;
 const field=([k,l,d,u,o])=>`<div class="calc-field"><label for="${k}">${l}</label>${o?`<select id="${k}" name="${k}" aria-describedby="${k}-unit">${o.map(([value,text])=>`<option value="${value}"${value===d?' selected':''}>${text}</option>`).join('')}</select>`:`<input id="${k}" name="${k}" type="number" inputmode="decimal" step="any" min="0" required value="${d}" aria-describedby="${k}-unit">`}<span class="unit" id="${k}-unit">${u}</span></div>`;
 root.innerHTML=`<section class="calc-workstation" aria-label="${tool.n} calculator"><div class="panel calc-input-panel"><p class="workspace-label">Input parameters</p><h2>Calculate ${tool.n}</h2><form novalidate>${tool.i.map(field).join('')}<div class="calc-controls"><button type="submit">Calculate</button><button class="secondary" type="reset">Reset values</button></div><p class="form-error" role="alert" hidden></p></form></div><aside class="panel result calc-result-panel" aria-live="polite" aria-atomic="true"><p>${tool.result}</p><div class="number"></div><p class="detail"></p><dl class="growth-summary"></dl></aside></section>`;
 const form=root.querySelector('form'),error=root.querySelector('.form-error'),number=root.querySelector('.number'),detail=root.querySelector('.detail'),list=root.querySelector('.growth-summary'),at=k=>form.elements.namedItem(k),previous={};
 const remember=()=>{for(const k of Object.keys(tool.convert||{}))previous[k]=at(k).value};
 const sync=()=>{
  const v=Object.fromEntries(tool.i.map(([k])=>[k,at(k).value])),visible=tool.show&&tool.show(v);
  if(tool.show)for(const [k]of tool.i){const on=!visible||visible.includes(k);at(k).disabled=!on;at(k).closest('.calc-field').hidden=!on}
  if(tool.labels)for(const [k,text]of Object.entries(tool.labels(v)))form.querySelector(`label[for="${k}"]`).textContent=text;
 };
 const fail=(message,keys)=>{for(const k of keys)at(k).setAttribute('aria-invalid','true');error.hidden=false;error.textContent=message;number.textContent='Check inputs';detail.textContent='No result was calculated.';list.replaceChildren()};
 const calculate=()=>{
  const v={},blank=[],wrong=[];
  for(const [k,,d,,options]of tool.i){
   const control=at(k);control.setAttribute('aria-invalid','false');
   if(options){v[k]=control.value;continue}
   if(control.disabled){v[k]=d;continue}
   const raw=control.value.trim(),n=Number(raw);v[k]=n;
   if(raw==='')blank.push(k);
   else if(!Number.isFinite(n)||n<0||(n===0&&!(tool.zero||[]).includes(k))||((tool.below100||[]).includes(k)&&n>=100)||((tool.max100||[]).includes(k)&&n>100)||((k==='cavities'||(tool.whole||[]).includes(k))&&(!Number.isSafeInteger(n)||n<1)))wrong.push(k);
  }
  const name=k=>form.querySelector(`label[for="${k}"]`).textContent;
  if(blank.length)return fail(`Fill in every field. A blank entry is not treated as zero. Missing: ${blank.map(name).join(', ')}.`,blank);
  if(wrong.length)return fail(`Check the value for ${wrong.map(name).join(', ')}.`,wrong);
  const domain=tool.check&&tool.check(v);if(domain)return fail(...domain);
  const r=tool.c(v);
  if(!Number.isFinite(r.v))return fail('These inputs do not produce a finite result.',[]);
  error.hidden=true;number.textContent=`${r.v<0&&r.prefix?'−':''}${r.prefix||''}${gNum(r.prefix?Math.abs(r.v):r.v,r.digits??2)} ${r.u}`;detail.textContent=r.d;
  list.replaceChildren(...r.rows.map(([label,text])=>{const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=text;row.append(dt,dd);return row}));
 };
 form.addEventListener('change',event=>{
  const k=event.target.name,rule=tool.convert&&tool.convert[k];
  if(rule){const [keys,factor]=rule;for(const key of keys){const raw=at(key).value.trim();if(raw!==''&&Number.isFinite(Number(raw)))at(key).value=String(Number((Number(raw)*factor[previous[k]]/factor[at(k).value]).toPrecision(10)))}previous[k]=at(k).value}
  if(event.target.tagName==='SELECT'){sync();calculate()}
 });
 form.addEventListener('submit',event=>{event.preventDefault();calculate();form.querySelector('[aria-invalid="true"]')?.focus()});
 form.addEventListener('reset',()=>setTimeout(()=>{sync();remember();calculate()}));
 sync();remember();calculate();
}
document.addEventListener('DOMContentLoaded',mountGrowth);
