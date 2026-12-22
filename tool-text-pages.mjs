import {readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

// Replaces the shared boilerplate paragraphs on calculator pages with text written
// for each tool: "Inputs and units" (28 pages), plus "What the result supports" and
// "Sanity check" on the 17 Phase 3 pages that still used the generic cards.
// Idempotent. The inputs paragraph always follows this file; the other cards
// replace only the exact generic sentences.
const SANITY='Check the unit basis and whether all quantities describe the same cavity, shot, machine, or production window before comparing values.';
const GENERIC_SUPPORTS=/<h2>What the result supports<\/h2><p>This result is a first-pass screen for [^<]* planning\. Use it to identify the next record or engineering check, not as a release decision\.<\/p>/;
const L=(slug,text)=>`<a href="/tools/injection-molding/${slug}.html">${text}</a>`;

export const toolText={
 // Core calculators: inputs only (their decision cards are already tool-specific).
 'clamp-tonnage':{inputs:'Total projected area in square inches for every cavity and the runner, estimated or measured cavity pressure in psi, and a safety factor (1.1 = 10% margin). Convert cm² with 1 in² = 6.4516 cm², or take the in² total from Projected Area. The 4,000 psi default is the low end of the 4,000–8,000 psi average cavity pressure quoted by <a href="https://www.ptonline.com/articles/is-there-a-more-accurate-means-to-calculate-tonnage">Plastics Technology</a>; use a higher value for thin walls, long flow or stiff resins.'},
 'shot-size':{inputs:'Weight of one molded part in g, the number of cavities filled each shot, the cold runner and sprue weight per shot in g (0 for a hot runner without cold sub-runners), and an optional planning allowance in % of the molded shot.'},
 'shot-volume':{inputs:'Complete shot weight in g (parts plus cold runner) and melt density in g/cm³ at the processing temperature. Use solid density only for cooled parts, not here.'},
 'cycle-time':{inputs:'Fill, pack/hold, cooling and mold open-eject-close times in seconds, taken from the machine cycle record or an estimate for each stage. Screw recovery is not entered because it normally runs during cooling.'},
 'cooling-time':{inputs:'Thickest wall in mm, thermal diffusivity in mm²/s (k ÷ (ρ × cp) from grade data), and melt, mold surface and ejection temperatures in °C. Melt must be hotter than ejection, and ejection hotter than mold. The 0.12 mm²/s default is an example, not grade data: the <a href="https://solutions.covestro.com/-/media/covestro/solution-center/whitepapers/process-variables---injection-molding.pdf">Covestro process-variables paper</a> uses an effective 0.08 mm²/s for ABS, which raises the default result from 14.28 s to 21.42 s.'},
 'cavity-count':{inputs:'Annual good-part demand, machine hours available per year for this part, cycle time in seconds and planned uptime in %. The result is rounded up to a whole cavity.'},
 'mold-shrinkage':{inputs:'Target part dimension in mm and linear shrinkage in % for the same flow direction and wall thickness, from the grade data sheet or trials. The result divides by (1 − shrinkage) because <a href="https://www.iso.org/standard/70413.html">ISO 294-4</a> states molding shrinkage as a percentage of the mold cavity dimension, not of the part.'},
 'resin-weight':{inputs:'Part volume in cm³ from CAD, solid density in g/cm³ from the exact grade, and the number of cavities. Runner mass is added separately with Runner Weight.'},
 'material-cost':{inputs:'Part weight in g, cold-runner weight per shot in g, cavities sharing that runner, resin price per kg in your currency, and unrecovered scrap in %. If every runner is reground and reused, enter 0 g to see the cost without runner loss.'},
 'machine-utilization':{inputs:'Scheduled time, unplanned downtime and planned downtime in minutes for the same shift, day or period.'},
 'mold-amortization':{inputs:'Tooling cost and expected lifetime maintenance cost in the same currency, and the number of parts the mold is expected to make over that life.'},
 // Phase 3 calculators: inputs, supports and sanity.
 'runner-weight':{inputs:'Runner volume in cm³ (from Runner Volume or CAD) and solid density in g/cm³ of the exact grade.',supports:'The cooled runner mass per shot, for shot size, material cost and regrind planning.',sanity:'The default 22.62 cm³ at 1.05 g/cm³ is 23.75 g. Weigh a runner from a stable process once the mold exists and compare.'},
 'sprue-volume':{inputs:'Large-end and small-end diameters and sprue length in mm, from the sprue-bushing drawing or CAD.',supports:'The sprue volume to add to runner volume when estimating the complete cold feed system.',sanity:'12 and 6 mm ends over 70 mm give about 4.62 cm³. A sprue is usually small compared with a long runner system; if it dominates, check the inputs.'},
 'screw-stroke':{inputs:'Shot volume in cm³ at melt density (from Shot Volume) and the screw diameter in mm from the machine data sheet.',supports:'The ideal forward screw travel needed to deliver the shot, before cushion, for comparison with the machine\'s maximum stroke.',sanity:'220 cm³ on a 50 mm screw needs about 112 mm. The same shot on a 40 mm screw needs about 175 mm, because stroke falls with the square of screw diameter.'},
 'injection-unit-utilization':{inputs:'Planned shot volume in cm³ at melt density and the usable injection volume in cm³ from the machine maker, stated for the same screw.',supports:'How much of the injection unit the shot uses, to compare candidate presses or screws.',sanity:'180 cm³ against 240 cm³ usable is 75%. Compare with the range your machine maker or process standard accepts.'},
 'residence-time':{inputs:'Melt mass held in the barrel in kg (from the maker or a documented estimate), the complete shot mass in g including runner, and cycle time in s.',supports:'An average time the melt spends in the barrel, to compare with the resin supplier\'s residence-time guidance.',sanity:'1.2 kg with a 180 g shot every 30 s gives 3.33 min. Halving the shot or doubling the cycle time doubles the residence time.'},
 'screw-recovery-time':{inputs:'Shot volume in cm³ and the plasticizing rate in cm³/s measured on this machine and material at the screw speed and back pressure you run.',supports:'Whether screw recovery fits inside the cooling time or would extend the cycle.',sanity:'180 cm³ at 24 cm³/s is 7.5 s. If the result is longer than the cooling time, recovery sets the cycle.'},
 'fill-time':{inputs:'Total volume filled during injection in cm³ (all cavities and runner) and the volumetric injection rate in cm³/s, from the machine settings or screw speed × screw area.',supports:'An average fill time for comparing injection speeds or checking a set fill time.',sanity:'96 cm³ at 40 cm³/s is 2.4 s. Real fill time also depends on transfer position and pressure limits.'},
 'platen-fit':{inputs:'Mold mounting width and height in mm, including clamp slots, and the machine\'s platen width and height in mm. The tool also tests the mold rotated 90°.',supports:'Whether the mold footprint fits on the platen and in which orientation, with the remaining margin.',sanity:'A 700 × 600 mm mold on an 800 × 700 mm platen uses 87.5%. Tie-bar clearance and mold height are separate checks.'},
 'tie-bar-clearance':{inputs:'Mold envelope width and height in mm, including fittings, and the clear horizontal and vertical distance between the tie bars in mm.',supports:'The smallest clearance the mold has to pass between the tie bars when it is loaded.',sanity:'An 800 × 700 mm mold through a 900 × 800 mm opening leaves 100 mm. A negative result means it does not pass in that orientation.'},
 'mold-height-fit':{inputs:'Closed mold height (shut height) in mm, and the machine\'s minimum and maximum mold height in mm from the data sheet.',supports:'Whether the mold height is inside the machine range and by how much.',sanity:'A 450 mm mold on a 300–600 mm press has 150 mm margin to both limits. Opening stroke for part removal is a separate check.'},
 'parts-per-shift':{inputs:'Available shift time in minutes, cycle time in s, active cavities, planned uptime in % and scrap rate in %.',supports:'Expected good parts for one shift, after planned uptime and scrap.',sanity:'480 min at 30 s with 4 cavities, 90% uptime and 3% scrap gives about 3,352 good parts, against 3,840 in theory.'},
 'oee-capacity':{inputs:'Scheduled time in minutes, ideal cycle time in s, cavities, and availability, performance and quality in % from the same period.',supports:'Good output implied by the three OEE factors, to compare with a plan or an actual count.',sanity:'480 min at 30 s, 4 cavities, 85% × 95% × 97% gives about 3,008 good parts. Overall OEE here is 78.3%.'},
 'scrap-adjusted-output':{inputs:'Gross molded parts and the scrap rate in % for the same part and period.',supports:'Expected good parts after scrap, for delivery planning.',sanity:'10,000 gross parts at 3% scrap is 9,700 good parts. To plan gross output for a good-part target, divide the target by (1 − scrap rate).'},
 'masterbatch-dosage':{inputs:'The calculation mode that matches how the supplier states dosage (% of total blend or % added to base resin), the batch mass, and either the supplier dosage or the masterbatch active content and target active content in %.',supports:'Weighed masterbatch and base-resin quantities for one batch, with both ratio conventions.',sanity:'2% of a 200 kg total blend is 4 kg masterbatch and 196 kg resin; 2% added to 200 kg base resin is 4 kg added for 204 kg total.'},
 'resin-purchase-quantity':{inputs:'Good-part demand, resin mass allocated to each part in g (part plus its share of runner), unrecovered loss in % and the package size in kg.',supports:'The virgin resin to order and the number of packages.',sanity:'100,000 parts at 52 g with 3% loss is 5,356 kg, or 215 bags of 25 kg. Add setup purge separately.'},
 'machine-cost-per-part':{inputs:'Machine-hour rate in your currency, cycle time in s, cavities and planned uptime in %.',supports:'The machine-time cost carried by one part, as one line of a quotation.',sanity:'$60/h at 30 s, 4 cavities and 90% uptime is about $0.139 per part. Labor, material and overhead are separate.'},
 'break-even-volume':{inputs:'Fixed tooling cost, selling price per part and variable cost per part, all in the same currency.',supports:'The number of parts at which contribution per part repays the fixed tooling cost.',sanity:'$80,000 with $3.20 price and $2.00 variable cost breaks even at about 66,667 parts. If price does not exceed variable cost, there is no break-even.'},
};


// Tool-specific FAQ entry and related links for the 17 Phase 3 pages.
export const toolExtra={
"runner-weight": {
"faq": [
"Should I use solid or melt density for runner weight?",
"Solid density. The runner is weighed and paid for as cooled material, so its mass uses the same density as the parts."
],
"related": "<a href=\"/tools/injection-molding/runner-volume.html\">Runner Volume</a> &middot; <a href=\"/tools/injection-molding/sprue-volume.html\">Sprue Volume</a> &middot; <a href=\"/tools/injection-molding/material-cost.html\">Material Cost</a> &middot; <a href=\"/guides/runner-and-sprue-material-implications.html\">Runner vs hot runner guide</a>"
},
"sprue-volume": {
"faq": [
"Is the sprue part of the shot?",
"Yes for a cold sprue: it fills on every cycle and is ejected with the runner. Add it to the runner volume when you check shot size."
],
"related": "<a href=\"/tools/injection-molding/runner-volume.html\">Runner Volume</a> &middot; <a href=\"/tools/injection-molding/runner-weight.html\">Runner Weight</a> &middot; <a href=\"/tools/injection-molding/shot-size.html\">Shot Size</a> &middot; <a href=\"/guides/runner-and-sprue-material-implications.html\">Runner vs hot runner guide</a>"
},
"screw-stroke": {
"faq": [
"Why is the cushion not included?",
"The result is the stroke that delivers the shot. The cushion is melt left in front of the screw at the end of injection; add it when you compare with the machine's maximum stroke."
],
"related": "<a href=\"/tools/injection-molding/shot-volume.html\">Shot Volume</a> &middot; <a href=\"/tools/injection-molding/injection-unit-utilization.html\">Injection Unit Utilization</a> &middot; <a href=\"/tools/injection-molding/residence-time.html\">Residence Time</a> &middot; <a href=\"/guides/machine-sizing-workflow.html\">Machine sizing guide</a>"
},
"injection-unit-utilization": {
"faq": [
"Why does the usable volume depend on the material?",
"Makers often rate shot capacity with a reference material. Convert it to a volume, or to your material with melt densities, before comparing."
],
"related": "<a href=\"/tools/injection-molding/shot-volume.html\">Shot Volume</a> &middot; <a href=\"/tools/injection-molding/screw-stroke.html\">Screw Stroke</a> &middot; <a href=\"/tools/injection-molding/residence-time.html\">Residence Time</a> &middot; <a href=\"/guides/solid-vs-melt-density.html\">Solid vs melt density guide</a>"
},
"residence-time": {
"faq": [
"Why does a small shot in a large barrel matter?",
"The melt stays hot for longer. Heat-sensitive grades can degrade, so compare the result with the resin supplier's residence-time guidance."
],
"related": "<a href=\"/tools/injection-molding/injection-unit-utilization.html\">Injection Unit Utilization</a> &middot; <a href=\"/tools/injection-molding/screw-recovery-time.html\">Screw Recovery Time</a> &middot; <a href=\"/tools/injection-molding/cycle-time.html\">Cycle Time</a> &middot; <a href=\"/guides/machine-sizing-workflow.html\">Machine sizing guide</a>"
},
"screw-recovery-time": {
"faq": [
"Where do I get the plasticizing rate?",
"Measure it: time screw recovery for a known shot volume at your screw speed and back pressure. Data-sheet rates are for a reference material and condition."
],
"related": "<a href=\"/tools/injection-molding/cycle-time.html\">Cycle Time</a> &middot; <a href=\"/tools/injection-molding/cooling-time.html\">Cooling Time</a> &middot; <a href=\"/tools/injection-molding/residence-time.html\">Residence Time</a> &middot; <a href=\"/guides/cycle-time-workflow.html\">Cycle time guide</a>"
},
"fill-time": {
"faq": [
"Should the runner volume be included?",
"Yes. The screw fills the runner and the cavities in the same injection stroke, so use the total volume filled."
],
"related": "<a href=\"/tools/injection-molding/shot-volume.html\">Shot Volume</a> &middot; <a href=\"/tools/injection-molding/molding-viscosity-curve.html\">Relative Viscosity Curve</a> &middot; <a href=\"/tools/injection-molding/cycle-time.html\">Cycle Time</a> &middot; <a href=\"/guides/scientific-molding-validation-workflow.html\">Process validation guide</a>"
},
"platen-fit": {
"faq": [
"Is fitting the platen enough to mount the mold?",
"No. The mold also has to pass the tie bars, sit within the mold-height range and match the ejector, locating ring and clamping pattern."
],
"related": "<a href=\"/tools/injection-molding/tie-bar-clearance.html\">Tie-Bar Clearance</a> &middot; <a href=\"/tools/injection-molding/mold-height-fit.html\">Mold Height</a> &middot; <a href=\"/tools/injection-molding/clamp-tonnage.html\">Clamp Tonnage</a> &middot; <a href=\"/guides/mold-fit-checks.html\">Mold fit checks guide</a>"
},
"tie-bar-clearance": {
"faq": [
"Which mold dimension do I enter?",
"The largest envelope that has to pass between the tie bars when the mold is loaded, including water fittings, clamps and connectors, in the loading direction."
],
"related": "<a href=\"/tools/injection-molding/platen-fit.html\">Platen Fit</a> &middot; <a href=\"/tools/injection-molding/mold-height-fit.html\">Mold Height</a> &middot; <a href=\"/tools/injection-molding/clamp-tonnage.html\">Clamp Tonnage</a> &middot; <a href=\"/guides/mold-fit-checks.html\">Mold fit checks guide</a>"
},
"mold-height-fit": {
"faq": [
"What about the opening stroke?",
"It is a separate check: the mold must open far enough to eject and remove the part and runner, within the machine's opening stroke or maximum daylight."
],
"related": "<a href=\"/tools/injection-molding/platen-fit.html\">Platen Fit</a> &middot; <a href=\"/tools/injection-molding/tie-bar-clearance.html\">Tie-Bar Clearance</a> &middot; <a href=\"/tools/injection-molding/clamp-tonnage.html\">Clamp Tonnage</a> &middot; <a href=\"/guides/mold-fit-checks.html\">Mold fit checks guide</a>"
},
"parts-per-shift": {
"faq": [
"How is this different from OEE Capacity?",
"Parts Per Shift uses one planned-uptime figure and a scrap rate. OEE Capacity splits losses into availability, performance and quality."
],
"related": "<a href=\"/tools/injection-molding/parts-per-hour.html\">Parts Per Hour</a> &middot; <a href=\"/tools/injection-molding/oee-capacity.html\">OEE Capacity</a> &middot; <a href=\"/tools/injection-molding/scrap-adjusted-output.html\">Scrap-Adjusted Output</a> &middot; <a href=\"/guides/cycle-time-workflow.html\">Cycle time guide</a>"
},
"oee-capacity": {
"faq": [
"Can I multiply OEE factors from different periods?",
"No. Availability, performance and quality must come from the same time window and the same ideal cycle, or the product has no meaning."
],
"related": "<a href=\"/tools/injection-molding/parts-per-shift.html\">Parts Per Shift</a> &middot; <a href=\"/tools/injection-molding/machine-utilization.html\">Machine Utilization</a> &middot; <a href=\"/tools/injection-molding/parts-per-hour.html\">Parts Per Hour</a> &middot; <a href=\"/guides/calculator-common-mistakes.html\">Common calculator mistakes</a>"
},
"scrap-adjusted-output": {
"faq": [
"How do I plan gross output for a good-part target?",
"Divide the target by (1 − scrap rate). For 9,700 good parts at 3% scrap, plan 10,000 gross parts."
],
"related": "<a href=\"/tools/injection-molding/scrap-rate.html\">Scrap Rate</a> &middot; <a href=\"/tools/injection-molding/parts-per-shift.html\">Parts Per Shift</a> &middot; <a href=\"/tools/injection-molding/resin-purchase-quantity.html\">Resin Purchase Quantity</a> &middot; <a href=\"/guides/scrap-and-regrind-planning.html\">Scrap and regrind guide</a>"
},
"masterbatch-dosage": {
"faq": [
"Why does the basis of the percentage matter?",
"2% of the total blend and 2% added to the base resin give different masterbatch amounts. Use the basis the supplier states."
],
"related": "<a href=\"/tools/injection-molding/regrind-blend.html\">Regrind Blend</a> &middot; <a href=\"/tools/injection-molding/resin-purchase-quantity.html\">Resin Purchase Quantity</a> &middot; <a href=\"/tools/injection-molding/material-cost.html\">Material Cost</a> &middot; <a href=\"/guides/material-usage-for-molding-production.html\">Material usage guide</a>"
},
"resin-purchase-quantity": {
"faq": [
"Should runner material be in the allocated mass?",
"Yes, unless the runner is reground and reused within an approved limit. Allocate each shot's runner across the cavities."
],
"related": "<a href=\"/tools/injection-molding/resin-weight.html\">Resin Weight</a> &middot; <a href=\"/tools/injection-molding/runner-weight.html\">Runner Weight</a> &middot; <a href=\"/tools/injection-molding/regrind-blend.html\">Regrind Blend</a> &middot; <a href=\"/guides/material-usage-for-molding-production.html\">Material usage guide</a>"
},
"machine-cost-per-part": {
"faq": [
"What should the machine-hour rate include?",
"Whatever your costing method assigns to machine time, typically depreciation, floor space, maintenance and energy. State which, so labor and overhead are not counted twice."
],
"related": "<a href=\"/tools/injection-molding/material-cost.html\">Material Cost</a> &middot; <a href=\"/tools/injection-molding/mold-amortization.html\">Mold Amortization</a> &middot; <a href=\"/tools/injection-molding/break-even-volume.html\">Break-Even Volume</a> &middot; <a href=\"/guides/injection-molding-cost-estimate.html\">Cost estimate guide</a>"
},
"break-even-volume": {
"faq": [
"What counts as variable cost per part?",
"Costs that rise with every part: material, machine time, labor and packaging. Tooling is the fixed cost being repaid."
],
"related": "<a href=\"/tools/injection-molding/mold-amortization.html\">Mold Amortization</a> &middot; <a href=\"/tools/injection-molding/machine-cost-per-part.html\">Machine Cost Per Part</a> &middot; <a href=\"/tools/injection-molding/material-cost.html\">Material Cost</a> &middot; <a href=\"/guides/injection-molding-cost-estimate.html\">Cost estimate guide</a>"
}
};
const GENERIC_RELATED='<p><a href="/guides/">Read the field guides</a> &middot; <a href="/tools/injection-molding/">Return to injection molding tools</a></p>';
export function applyToolText(){
 for(const [slug,x]of Object.entries(toolText)){
  const path=`tools/injection-molding/${slug}.html`;let html=readFileSync(path,'utf8');const before=html;
  html=html.replace(/<h2>Inputs and units<\/h2><p>[\s\S]*?<\/p>/,()=>`<h2>Inputs and units</h2><p>${x.inputs}</p>`);
  if(x.supports){
   html=html.replace(GENERIC_SUPPORTS,`<h2>What the result supports</h2><p>${x.supports}</p>`);
  html=html.replace(`<h2>Sanity check</h2><p>${SANITY}</p>`,`<h2>Sanity check</h2><p>${x.sanity}</p>`);
  }
  if(!html.includes(`<h2>Inputs and units</h2><p>${x.inputs}</p>`))throw Error(`${path}: inputs paragraph not found`);
  if(x.supports&&!html.includes(`<p>${x.supports}</p>`))throw Error(`${path}: supports paragraph not found`);
  if(x.sanity&&!html.includes(`<p>${x.sanity}</p>`))throw Error(`${path}: sanity paragraph not found`);
  const e=toolExtra[slug];
  if(e){
   const qa=`<h3>${e.faq[0]}</h3><p>${e.faq[1]}</p>`;
   if(!html.includes(qa))html=html.replace('<section class="bottom-block bottom-faq"><h2>FAQ</h2>',`<section class="bottom-block bottom-faq"><h2>FAQ</h2>${qa}`);
   html=html.replace(GENERIC_RELATED,`<p>${e.related} &middot; <a href="/guides/">All field guides</a></p>`);
   if(!html.includes(qa)||!html.includes(`<p>${e.related} &middot;`))throw Error(`${path}: FAQ or related links not applied`);
  }
  if(html!==before)writeFileSync(path,html);
 }
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)applyToolText();
