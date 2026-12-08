import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const context={Intl,document:{addEventListener(){}}};
vm.createContext(context);
const js=readFileSync('assets/js/calculators.js','utf8');
vm.runInContext(js+'\nglobalThis.calc=calculateProjectedArea;',context);
const cases=[
  [{groups:[{area:96,count:2},{area:42,count:1}],runner:12},[246,234,12,192,42]],
  [{groups:[{area:1.5,count:4},{area:2.25,count:2}],runner:0},[10.5,10.5,0,6,4.5]],
  [{units:'imperial',groups:[{area:5,count:2},{area:3,count:1}],runner:2},[96.774,83.8708,12.9032,64.516,19.3548]],
  [{groups:[{area:42,count:3}],runner:10},[136,126,10,126]],
  [{groups:Array.from({length:20},()=>({area:2,count:3})),runner:2},[122,120,2,...Array(20).fill(6)]],
];
for(const [input,expected] of cases){
  const r=context.calc({method:'family',...input});
  [r.value,r.metrics.cavitiesArea,r.metrics.runnerArea,...r.groups].forEach((n,i)=>assert.ok(Math.abs(n-expected[i])<1e-9));
  assert.ok(Math.abs(r.metrics.squareInches*6.4516-r.value)<1e-9);
  assert.equal(r.metrics.perCavity,null);
  assert.equal(r.groups.length,input.groups.length);
}
const base={method:'family',runner:0,groups:[{area:10,count:1}]};
const invalid=[{groups:[]},{groups:null},{groups:Array(21).fill({area:2,count:1})},{groups:[null]},{groups:[{area:0,count:1}]},{groups:[{area:-1,count:1}]},{groups:[{area:Infinity,count:1}]},{groups:[{area:1,count:0}]},{groups:[{area:1,count:1.5}]},{groups:[{area:1,count:9007199254740992}]},{groups:[{area:1e308,count:5}]},{groups:[{area:1e308,count:1},{area:1e308,count:1}]},{runner:-1},{units:'unknown'}];
for(const change of invalid)assert.throws(()=>context.calc({...base,...change}));
const page=readFileSync('tools/injection-molding/projected-area.html','utf8');
assert.match(page,/246 cm²/);
assert.match(page,/area record, not a pressure-balance or machine-selection result/);
assert.match(js,/Mixed CAD cavity groups<\/option>/);
assert.equal(context.calc({length:120,width:80,cavities:2,runner:12}).value,204);
console.log(JSON.stringify({status:'passed',arithmetic:cases.length,invalid:invalid.length,legacyDefault:204}));
