import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';

// Real-DOM regression for the thermal, DFM and energy calculator families.
// Their forms use novalidate and Number('') is 0, so a blank field used to be
// calculated as zero (for example "0 °C predicted rise" with an empty heat load).
// Every visible number field left blank must now be rejected, with no stale
// result, while an explicit 0 keeps its previous meaning.
//
// Needs jsdom, which is not a site dependency. Install it outside the site, e.g.
//   npm i --prefix ../tooling jsdom   then   JSDOM_DIR=../tooling node blank-input-dom-tests.mjs
let JSDOM;
try{({JSDOM}=await import('jsdom'))}catch{
  try{({JSDOM}=createRequire(resolve(process.env.JSDOM_DIR||'../tooling','package.json'))('jsdom'))}catch{
    console.log('SKIP blank-input-dom-tests: jsdom not found (set JSDOM_DIR to a folder with jsdom installed).');process.exit(0);
  }
}

const families=[
  ['assets/js/dfm-calculators.js','dfmTools'],
  ['assets/js/energy-calculators.js','energyTools'],
  ['assets/js/thermal-calculators.js','thermalTools'],
];
const BLANK=/Fill in every field/;
const tick=()=>new Promise(resolve=>setTimeout(resolve,0));

function mount(file,id,registry){
  const dom=new JSDOM(`<!doctype html><div data-calculator="${id}"></div>`,{runScripts:'outside-only'});
  dom.window.eval(`${readFileSync(file,'utf8')}\n;window.__ids=Object.keys(${registry});`);
  dom.window.document.dispatchEvent(new dom.window.Event('DOMContentLoaded'));
  return dom.window;
}
const visibleNumbers=doc=>[...doc.querySelectorAll('input[type="number"]')].filter(input=>!input.disabled&&!input.closest('[hidden]'));
const resultText=doc=>doc.querySelector('.calc-result-panel').textContent;
const errorShown=doc=>{const e=doc.querySelector('.form-error');return !e.hidden&&e.textContent};

let tools=0,cases=0;
for(const [file,registry]of families){
  const ids=mount(file,'none',registry).__ids;
  assert.ok(ids.length>=4,`${registry}: registry not found`);
  for(const id of ids){
    const window=mount(file,id,registry),doc=window.document,form=doc.querySelector('form');
    assert.equal(errorShown(doc),false,`${id}: defaults rejected`);
    const defaultResult=resultText(doc);
    assert.doesNotMatch(defaultResult,/Check inputs/,`${id}: no default result`);
    const modes=[...doc.querySelectorAll('[name="heat-mode"]')];
    for(const mode of modes.length?modes:[null]){
      if(mode){mode.checked=true;mode.dispatchEvent(new window.Event('change',{bubbles:true}))}
      for(const input of visibleNumbers(doc)){
        const original=input.value;
        input.value='';
        form.dispatchEvent(new window.Event('submit',{cancelable:true}));
        assert.match(errorShown(doc)||'',BLANK,`${id}/${input.name||input.dataset.circuitKey}: blank accepted`);
        assert.match(resultText(doc),/Check inputs/,`${id}/${input.name}: stale result shown`);
        assert.doesNotMatch(resultText(doc),/\d+(\.\d+)? (°C|kW|Re|L\/min|%|mm|s|kWh)/,`${id}/${input.name}: stale numeric detail`);
        assert.equal(input.getAttribute('aria-invalid'),'true',`${id}/${input.name}: not marked invalid`);
        // Explicit zero is a value, not a blank: it must never get the blank message.
        input.value='0';
        form.dispatchEvent(new window.Event('submit',{cancelable:true}));
        assert.doesNotMatch(errorShown(doc)||'',BLANK,`${id}/${input.name}: explicit 0 treated as blank`);
        input.value=original;
        cases++;
      }
    }
    form.reset();await tick();
    assert.equal(errorShown(doc),false,`${id}: reset did not clear the error`);
    assert.equal(resultText(doc),defaultResult,`${id}: reset did not restore the default result`);
    tools++;
  }
}
assert.equal(tools,14,`expected 14 thermal, DFM and energy tools, got ${tools}`);
console.log(`blank-input-dom-tests: ${tools} tools, ${cases} blank-field cases PASS`);
