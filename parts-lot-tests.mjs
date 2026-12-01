import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const context={Intl,document:{addEventListener(){}}};
vm.createContext(context);
vm.runInContext(readFileSync('assets/js/calculators.js','utf8')+'\nglobalThis.lot=calculatePartsLot;globalThis.rate=tools["parts-per-hour"];',context);
const fixtures=[
  [[30,4,1001],[251,1004,3,7530]],
  [[30,4,1000],[250,1000,0,7500]],
  [[7.5,8,1],[1,8,7,7.5]],
  [[7.5,8,17],[3,24,7,22.5]],
  [[32,3,100],[34,102,2,1088]],
  [[0.25,1,3],[3,3,0,0.75]],
  [[1,2,9007199254740990],[4503599627370495,9007199254740990,0,4503599627370495]]
];
for(const [args,expected] of fixtures){
  const {shots,gross,extra,seconds}=context.lot(...args);
  assert.deepEqual([shots,gross,extra,seconds],expected);
  assert.ok(gross>=args[2]&&gross-args[1]<args[2]);
}
for(const args of [[0,4,1],[NaN,4,1],[30,0,1],[30,1.5,1],[30,4,0],[30,4,-2],[30,4,1.5],[30,4,9007199254740992],[30,4,9007199254740991],[1e308,1,2],[30,4,undefined]])assert.throws(()=>context.lot(...args),e=>e?.name==='RangeError');
assert.equal(context.rate.calc({cycle:30,cavities:4}).value,480);
const page=readFileSync('tools/injection-molding/parts-per-hour.html','utf8');
assert.match(page,/data-calculator="parts-per-hour" data-parts-workflow="lot"/);
assert.match(page,/1,001 parts.*251 cycles.*7,530 seconds/);
assert.match(page,/not a delivery or good-part forecast/);
console.log(JSON.stringify({status:'passed',arithmetic:fixtures.length,invalid:11,rateContract:true}));
