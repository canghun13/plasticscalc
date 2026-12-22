import {readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

// Search-result descriptions for calculator pages whose generated description was
// a short card label (45-69 characters). The card text on hub pages is unchanged;
// only <meta name="description"> and og:description are replaced. Idempotent.
// Called at the end of build-pages.mjs, phase3-pages.mjs and thermal-pages.mjs.
export const metaDescriptions={
 'tools/injection-molding/clamp-tonnage.html':'Calculate injection molding clamp force in US tons, metric tonnes and kN from projected area in in² or cm² and cavity pressure in psi, bar or MPa.',
 'tools/injection-molding/cavity-count.html':'Find the minimum number of mold cavities needed to meet annual part demand from cycle time, available machine hours and planned uptime.',
 'tools/injection-molding/cooling-time.html':'Estimate injection molding cooling time from wall thickness, thermal diffusivity, and melt, mold and ejection temperatures with the flat-wall equation.',
 'tools/injection-molding/cycle-time.html':'Add fill, pack/hold, cooling and mold open-eject-close times into a total injection molding cycle time and see what share of the cycle is cooling.',
 'tools/injection-molding/machine-utilization.html':'Calculate injection molding machine utilization from scheduled time, unplanned downtime and planned downtime, before speed and quality losses.',
 'tools/injection-molding/material-cost.html':'Estimate resin cost per molded part from part weight, runner weight shared across cavities, resin price per kg and unrecovered scrap.',
 'tools/injection-molding/mold-amortization.html':'Spread injection mold tooling cost and lifetime maintenance over the expected number of parts to get the tooling cost per part for a quote.',
 'tools/injection-molding/mold-heat-removal.html':'Estimate the average heat the mold cooling system must remove, from shot mass, cycle time and enthalpy reduction, in kW, BTU/h and refrigeration tons.',
 'tools/injection-molding/required-cooling-flow.html':'Calculate the coolant flow in L/min and GPM needed to reach a target Reynolds number in a mold cooling channel from diameter, density and viscosity.',
 'tools/injection-molding/resin-weight.html':'Calculate molded part and shot weight from part volume, resin density and cavity count, with guidance on choosing solid or melt density.',
 'tools/injection-molding/runner-weight.html':'Calculate cold-runner mass per shot from runner volume and resin density, for shot size, material cost and regrind planning.',
 'tools/injection-molding/scrap-adjusted-output.html':'Convert gross molded output and scrap rate into expected good parts, so production plans and quotes include yield loss.',
 'tools/injection-molding/scrap-rate.html':'Calculate scrap rate and yield from good and scrapped parts or total produced, combine several production runs correctly, and copy the record.',
 'tools/injection-molding/screw-stroke.html':'Convert a shot volume into the ideal screw-forward stroke for a given screw diameter, to see how much injection-unit stroke a shot needs.',
 'tools/injection-molding/shot-volume.html':'Convert injection molding shot weight to shot volume with melt density, to compare the shot with barrel or injection-unit capacity in cm3.',
 'tools/injection-molding/sprue-volume.html':'Calculate the volume of a tapered sprue from its length and two end diameters with the frustum formula, for shot and runner material estimates.'
};

const attr=text=>text.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
export function applyMetadata(){
 for(const [path,desc]of Object.entries(metaDescriptions)){
  if(desc.length<110||desc.length>160)throw Error(`${path}: description length ${desc.length}`);
  const html=readFileSync(path,'utf8');
  const next=html
   .replace(/<meta name="description" content="[^"]*">/,`<meta name="description" content="${attr(desc)}">`)
   .replace(/<meta property="og:description" content="[^"]*">/,`<meta property="og:description" content="${attr(desc)}">`);
  if(!next.includes(`<meta name="description" content="${attr(desc)}">`)||!next.includes(`<meta property="og:description" content="${attr(desc)}">`))throw Error(`${path}: description tags missing`);
  if(next!==html)writeFileSync(path,next);
 }
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)applyMetadata();
