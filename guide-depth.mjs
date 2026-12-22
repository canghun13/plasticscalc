// Worked examples, checklists, mistakes and FAQs for the fifteen short field guides.
// Every number below is reproduced by the linked PlasticsCalc calculator with the
// stated inputs; illustrative inputs are labelled as such and are not defaults.
// Inserted by guide-pages.mjs between <!-- guide-depth --> markers.
const t=(slug,text)=>`<a href="/tools/injection-molding/${slug}.html">${text}</a>`;

export const guideDepth={
'machine-sizing-workflow':`
<h2>Worked example: one mold, six machine checks</h2>
<p>Illustrative mold: two identical cavities, each with a 120 × 80 mm projection, a 45 g part and a 12 g cold runner with a 12 cm² projection. The pressure and density values are labelled estimates, not recommendations.</p>
<ol>
<li><strong>Projected area.</strong> 2 × 96 cm² + 12 cm² = 204 cm², or 31.62 in² (${t('projected-area','Projected Area')}).</li>
<li><strong>Clamp force.</strong> 31.62 in² × 4,000 psi estimated cavity pressure × 1.1 safety factor ÷ 2,000 = 69.6 US tons (${t('clamp-tonnage','Clamp Tonnage')}). A press rated well above 70 US tons passes this screen; a 60-ton press does not, whatever its other data says.</li>
<li><strong>Shot volume.</strong> 2 × 45 g + 12 g = 102 g molded shot. With a documented melt density of 0.95 g/cm³ the melt volume is 107.4 cm³ (${t('shot-volume','Shot Volume')}).</li>
<li><strong>Injection-unit use.</strong> Against a usable injection volume of 150 cm³ the shot uses 71.6% (${t('injection-unit-utilization','Injection Unit Utilization')}). Compare that with the range your machine maker or process standard accepts.</li>
<li><strong>Screw stroke.</strong> On a 35 mm screw, 107.4 cm³ needs an ideal forward stroke of 111.6 mm before cushion (${t('screw-stroke','Screw Stroke')}).</li>
<li><strong>Physical fit.</strong> A 500 × 450 mm mold occupies 71.4% of a 700 × 700 mm platen. Tie-bar clearance and mold-height range are separate checks (${t('platen-fit','Platen Fit')}, ${t('tie-bar-clearance','Tie-Bar Clearance')}, ${t('mold-height-fit','Mold Height')}).</li>
</ol>
<p>The press is only a candidate when <em>every</em> line passes. A larger clamp does not fix a too-small injection unit, and a large injection unit does not fix a mold that will not pass between the tie bars.</p>
<h2>Machine record to collect before you calculate</h2>
<ul>
<li>Rated clamp force and its unit (US tons, metric tonnes or kN).</li>
<li>Screw diameter, maximum stroke and the maker's usable injection volume, with the material that rating refers to.</li>
<li>Platen size, horizontal and vertical tie-bar distance, minimum and maximum mold height, and opening stroke or maximum daylight.</li>
<li>Ejector pattern, locating-ring size, nozzle radius and mold-weight limit.</li>
</ul>
<h2>Common sizing mistakes</h2>
<ul>
<li>Using the part footprint instead of the full projected area including the runner.</li>
<li>Treating a shot-weight rating measured with polystyrene as if it applied to every resin.</li>
<li>Entering hydraulic or nozzle pressure where the calculation needs cavity pressure.</li>
<li>Checking platen size but not tie-bar clearance or mold height.</li>
</ul>
<h2>FAQ</h2>
<h3>Which check usually decides the machine?</h3>
<p>It depends on the part. Large, flat parts tend to be limited by clamp force and platen size; small, thick parts by shot volume, residence time or cooling. That is why every check is run from the same mold record.</p>
<h3>Can I use a tons-per-square-inch rule instead of cavity pressure?</h3>
<p>Only as a labelled early quote. A rule of thumb cannot reflect flow length, wall thickness or grade viscosity, so record it as an estimate and replace it with a justified cavity pressure before committing to a press.</p>`,

'runner-and-sprue-material-implications':`
<h2>Worked example: how much of the shot is feed system?</h2>
<p>Illustrative cold-runner mold with two 45 g cavities:</p>
<ul>
<li>Runner: 6 mm round, 800 mm total length = 22.62 cm³ (${t('runner-volume','Runner Volume')}).</li>
<li>Sprue: 12 mm and 6 mm end diameters, 70 mm long = 4.62 cm³ (${t('sprue-volume','Sprue Volume')}).</li>
<li>Feed system: 27.24 cm³ × 1.05 g/cm³ solid density = 28.6 g per shot (${t('runner-weight','Runner Weight')}).</li>
</ul>
<p>The shot is 90 g of parts plus 28.6 g of feed system, so 24.1% of every shot is runner and sprue. Allocated per part, each part carries 14.3 g of feed-system material. Whether that material is reground, sold or scrapped changes the ${t('material-cost','material cost per part')} far more than a small change in resin price.</p>
<h2>Cold runner or hot runner: what changes in the calculation</h2>
<ul>
<li><strong>Material.</strong> A cold runner adds mass to every shot; a hot runner keeps that material molten in the manifold, so the ejected shot is mostly parts.</li>
<li><strong>Shot size.</strong> The injection unit must still deliver the cold-runner mass. With a hot runner the manifold volume is not ejected, but it is part of the melt held at temperature.</li>
<li><strong>Residence and color changes.</strong> Melt held in a hot manifold has a longer and less uniform heat history; purge volume and color-change time need to be planned.</li>
<li><strong>Cost and control.</strong> Hot runners add tooling cost, temperature-control zones and maintenance; cold runners add material handling and, if reground, a regrind policy.</li>
</ul>
<h2>What to record</h2>
<ol>
<li>Runner layout drawing, diameters and lengths, including cold wells and gates.</li>
<li>Weighed runner mass from a stable process, compared with the calculated value.</li>
<li>The runner policy: reground at an approved percentage, sold, or scrapped.</li>
<li>For hot runners, manifold volume and nozzle count from the hot-runner supplier.</li>
</ol>
<h2>FAQ</h2>
<h3>Why weigh the runner if I can calculate it?</h3>
<p>Calculated volume uses ideal geometry. A weighed runner includes gates, cold wells and real dimensions, so it is the better number for material cost once the mold exists.</p>
<h3>Does a hot runner always lower material cost?</h3>
<p>It removes cold-runner material from the shot, but the decision also includes tooling cost, energy for heated zones, color-change purge and maintenance. Compare them over the planned production volume.</p>`,

'material-usage-for-molding-production':`
<h2>Worked example: from part demand to bags of resin</h2>
<p>Illustrative order: 100,000 good parts, a 45 g part, a 12 g runner shared by two cavities and 3% unrecovered loss, bought in 25 kg bags.</p>
<ol>
<li><strong>Allocated mass per part.</strong> 45 g + 12 g ÷ 2 = 51 g if the runner is not recovered.</li>
<li><strong>Material for good parts.</strong> 100,000 × 51 g = 5,100 kg.</li>
<li><strong>Add unrecovered loss.</strong> 5,100 kg × 1.03 = 5,253 kg, or 210.1 bags, so 211 bags (${t('resin-purchase-quantity','Resin Purchase Quantity')}).</li>
<li><strong>Compare the runner policy.</strong> If every runner is reground and reused, the allocated mass falls toward 45 g and the order to about 4,635 kg (186 bags), but only within an approved ${t('regrind-blend','regrind percentage')}.</li>
<li><strong>Add setup material separately.</strong> Start-up purge and first-off rejects depend on the number of setups, not on part count. Record them as their own line, for example 5 setups × an agreed purge mass.</li>
</ol>
<p>The difference between 186 and 211 bags comes entirely from the runner and loss policy, which is why those assumptions must be written next to the result.</p>
<h2>Checklist</h2>
<ul>
<li>Weighed part mass from a stable process, not only CAD volume × density.</li>
<li>Runner mass per shot and the cavity count that shares it.</li>
<li>Scrap rate from the same part and process window (${t('scrap-rate','Scrap Rate')}).</li>
<li>Regrind allowance approved for this grade and customer.</li>
<li>Colorant or additive let-down, if it is bought separately (${t('masterbatch-dosage','Masterbatch Dosage')}).</li>
<li>Package size and minimum order quantity.</li>
</ul>
<h2>FAQ</h2>
<h3>Should scrap be added on top of runner waste?</h3>
<p>Yes, but as separate lines. Runner mass is predictable per shot; scrap depends on process stability. Mixing them makes it impossible to see which one changed.</p>
<h3>Why does the calculator ask for good-part demand?</h3>
<p>Because the customer orders good parts. Gross shots, rejects and setup material are derived from it, never the other way round.</p>`,

'scrap-and-regrind-planning':`
<h2>Worked example 1: combine runs by counts, not by percentages</h2>
<p>Run A produced 5,000 parts with 250 scrapped (5.0%). Run B produced 15,000 parts with 150 scrapped (1.0%). The simple average of the two percentages is 3.0%, but the combined scrap rate is 400 ÷ 20,000 = <strong>2.0%</strong>. The ${t('scrap-rate','Scrap Rate')} calculator combines runs this way.</p>
<h2>Worked example 2: a regrind batch</h2>
<p>For a 500 kg batch at an approved 20% regrind share, weigh 100 kg of regrind and 400 kg of virgin resin (${t('regrind-blend','Regrind Blend')}). The percentage is a share of the finished blend; 20% of the blend is a 1:4 regrind-to-virgin ratio, not 20 kg of regrind per 100 kg of virgin.</p>
<h2>How heat history builds up in a closed loop</h2>
<p>If runners and rejects are continuously reground and fed back at a constant share <em>r</em>, and the blend is well mixed, the share of the blend that has already been molded at least <em>n</em> times settles at <em>r</em><sup>n</sup>. At 20% regrind:</p>
<ul>
<li>20% of the blend has been molded at least once before,</li>
<li>4% at least twice before,</li>
<li>0.8% at least three times before.</li>
</ul>
<p>This is why a supplier's regrind limit matters even when the percentage looks small: some material sees repeated heat history. Property loss per pass depends on the grade and drying, so only trials and supplier data show what is acceptable.</p>
<h2>Regrind control checklist</h2>
<ul>
<li>Keep regrind segregated by grade, color and lot.</li>
<li>Dry hygroscopic regrind like virgin resin; regrind can pick up moisture faster because of its surface area.</li>
<li>Screen fines and contamination before blending.</li>
<li>Record the blend share on the lot record so a quality problem can be traced.</li>
<li>Check customer and regulatory specifications; some parts allow no regrind at all.</li>
</ul>
<h2>FAQ</h2>
<h3>Is regrind the same as scrap?</h3>
<p>No. Scrap is a quality result; regrind is a material stream. A rejected part can become regrind, but the scrap rate still counts it as a loss of good output.</p>`,

'mold-fit-checks':`
<h2>Worked example: three fit checks on one press</h2>
<ol>
<li><strong>Platen.</strong> A 750 × 650 mm mold on a 700 × 800 mm platen fails as entered (107.1% of the width) but fits rotated 90°, using 93.75% (${t('platen-fit','Platen Fit')}). Rotation is only valid if the ejector pattern, water connections and locating ring still line up.</li>
<li><strong>Tie bars.</strong> An 800 × 700 mm mold envelope through a 900 × 800 mm tie-bar opening leaves 100 mm limiting clearance (${t('tie-bar-clearance','Tie-Bar Clearance')}). Use the envelope including clamps, water fittings and hot-runner connectors, and the direction the mold is loaded from.</li>
<li><strong>Mold height.</strong> A 450 mm mold on a press accepting 300–600 mm has a 150 mm margin to both limits (${t('mold-height-fit','Mold Height Compatibility')}).</li>
</ol>
<h2>Checks the calculators do not cover</h2>
<ul>
<li><strong>Opening stroke.</strong> The mold must open far enough to eject and remove the part and runner. Depending on the clamp design, the limit is a fixed opening stroke or the maximum daylight minus mold height; use the maker's definition.</li>
<li><strong>Weight.</strong> Mold weight against the moving-platen and crane limits.</li>
<li><strong>Interfaces.</strong> Locating-ring diameter, nozzle radius and orifice, ejector rod pattern, clamping slots or magnetic platens, core-pull and hot-runner connections.</li>
<li><strong>Access.</strong> Robot or conveyor path, safety guards and space for water and electrical hoses.</li>
</ul>
<h2>FAQ</h2>
<h3>Why are platen size and tie-bar clearance different numbers?</h3>
<p>The platen is the mounting surface; the tie bars pass through its corners. A mold can fit on the platen face and still be too wide to pass between the tie bars when it is loaded.</p>
<h3>Where do the machine numbers come from?</h3>
<p>From the maker's data sheet for the exact machine configuration. Options such as larger platens or extended mold height change them.</p>`,

'solid-vs-melt-density':`
<h2>Worked example: the same 180 g shot, two volumes</h2>
<ul>
<li>With a solid density of 1.05 g/cm³: 180 ÷ 1.05 = 171.4 cm³ — the volume of the cooled parts and runner.</li>
<li>With a melt density of 0.95 g/cm³: 180 ÷ 0.95 = 189.5 cm³ — the volume the screw has to meter (${t('shot-volume','Shot Volume')}).</li>
</ul>
<p>Using the solid value for the barrel check would understate the required melt volume by 18.0 cm³, about 10.5%. The densities here are illustrative; the size of the gap differs by polymer, and is typically larger for semi-crystalline grades.</p>
<h2>Which density belongs in which calculator</h2>
<ul>
<li>${t('resin-weight','Resin Weight')}, ${t('runner-weight','Runner Weight')}, ${t('material-cost','Material Cost')}: solid density, because they describe cooled parts and purchased material.</li>
<li>${t('shot-volume','Shot Volume')}, ${t('screw-stroke','Screw Stroke')}, ${t('injection-unit-utilization','Injection Unit Utilization')}: melt density at the processing condition, because they describe molten material in the barrel.</li>
</ul>
<h2>Converting a polystyrene shot-weight rating</h2>
<p>Many machines state shot capacity in grams of polystyrene. For another resin, scale the rating by the ratio of the two melt densities at comparable conditions, or better, convert the rating to a volume using the PS basis the maker documents. Never compare grams of PS directly with grams of another material.</p>
<h2>Where the values come from</h2>
<ul>
<li>Solid density: grade data sheet, usually tested to ISO 1183, or a weighed part of known volume.</li>
<li>Melt density: supplier processing data, a pvT data set, or simulation material files at a stated temperature.</li>
<li>Filled grades: glass or mineral fillers raise density; use the exact grade, not the base polymer.</li>
</ul>
<h2>FAQ</h2>
<h3>Why is melt density lower?</h3>
<p>Polymers expand when heated and, in semi-crystalline grades, lose their crystalline packing when molten. The same mass therefore takes more volume in the barrel than in the finished part.</p>`,

'resin-datasheets-for-calculations':`
<h2>Map each data-sheet value to a calculation</h2>
<ul>
<li><strong>Density</strong> (often ISO 1183) → ${t('resin-weight','Resin Weight')}, ${t('runner-weight','Runner Weight')}. Solid state at room temperature.</li>
<li><strong>Molding shrinkage</strong> (often ISO 294-4, parallel and normal to flow) → ${t('mold-shrinkage','Mold Shrinkage')}. Note the direction and test thickness; fiber-filled grades can differ strongly between directions.</li>
<li><strong>Melt volume-flow rate / melt flow rate</strong> (ISO 1133) → a ranking of flowability between grades, not a viscosity at molding shear rates.</li>
<li><strong>Thermal conductivity, specific heat and density</strong> → thermal diffusivity for ${t('cooling-time','Cooling Time')}.</li>
<li><strong>Recommended melt and mold temperatures, drying conditions</strong> → inputs for cooling time, and the process sheet.</li>
<li><strong>Regrind guidance</strong> → the limit used in ${t('regrind-blend','Regrind Blend')}.</li>
</ul>
<h2>Worked example: thermal diffusivity from data-sheet values</h2>
<p>Thermal diffusivity is rarely listed directly. Calculate it as α = k ÷ (ρ × c<sub>p</sub>). With illustrative values k = 0.20 W/m·K, ρ = 1,050 kg/m³ and c<sub>p</sub> = 2,000 J/kg·K:</p>
<p class="formula">α = 0.20 ÷ (1,050 × 2,000) = 9.5 × 10⁻⁸ m²/s = 0.095 mm²/s</p>
<p>All three properties change with temperature. Use values for the same temperature range, and record which one you used, because cooling time scales directly with 1/α.</p>
<h2>Read the conditions, not just the number</h2>
<ul>
<li><strong>Dry or conditioned.</strong> Polyamides are often listed both ways; moisture changes stiffness and dimensions.</li>
<li><strong>Test specimen and thickness.</strong> Shrinkage measured on a 2 mm plaque may not match a 4 mm wall.</li>
<li><strong>Typical value or specification.</strong> Most sheets give typical values, not guaranteed limits.</li>
<li><strong>Color and additives.</strong> Pigments and flame retardants can change density and shrinkage.</li>
</ul>
<h2>FAQ</h2>
<h3>Can I use a generic value for "PP" or "ABS"?</h3>
<p>Only for a first, labelled estimate. Grades within one polymer family differ in density, shrinkage and flow, so replace generic values with the specified grade before a decision.</p>`,

'calculator-common-mistakes':`
<h2>Eight mistakes and their size</h2>
<ol>
<li><strong>Averaging scrap percentages.</strong> Runs of 5,000 parts at 5% and 15,000 parts at 1% average to 3%, but the real combined rate is 2.0% (${t('scrap-rate','Scrap Rate')}).</li>
<li><strong>Solid density in a barrel check.</strong> A 180 g shot is 171.4 cm³ at 1.05 g/cm³ but 189.5 cm³ at a 0.95 g/cm³ melt density: a 10.5% understatement (${t('shot-volume','Shot Volume')}).</li>
<li><strong>Forgetting the runner in projected area.</strong> Two 96 cm² cavities are 192 cm²; with a 12 cm² runner the total is 204 cm², 6.25% more clamp force (${t('projected-area','Projected Area')}).</li>
<li><strong>Machine pressure as cavity pressure.</strong> Hydraulic or injection pressure on the controller is not the pressure acting on the projected area; it can overstate clamp force several times.</li>
<li><strong>Theoretical rate as delivered output.</strong> 30 s and 4 cavities give 480 parts/hour in theory; at 90% uptime and 3% scrap an 8-hour shift delivers 3,352 good parts, not 3,840 (${t('parts-per-hour','Parts Per Hour')}, ${t('parts-per-shift','Parts Per Shift')}).</li>
<li><strong>Charging the whole runner to every part.</strong> A 12 g runner shared by two cavities adds 6 g per part, not 12 g (${t('material-cost','Material Cost')}).</li>
<li><strong>Mixing units.</strong> Clamp Tonnage expects in² and psi; entering cm² and bar without conversion gives a meaningless result.</li>
<li><strong>Different time windows.</strong> Scrap from one month and output from another cannot be combined into one yield.</li>
</ol>
<h2>A quick self-check before you share a result</h2>
<ul>
<li>Can someone else reproduce it from the inputs you wrote down?</li>
<li>Is every density, pressure and time value labelled as measured, specified or estimated?</li>
<li>Do all inputs describe the same part, mold, machine and time period?</li>
<li>Is the result in the unit the next calculator expects?</li>
</ul>
<h2>FAQ</h2>
<h3>Why does the calculator reject a blank field instead of using zero?</h3>
<p>Because a blank is missing information, not a measured zero. Type 0 where zero is a real value, such as a zero runner on a hot-runner mold.</p>`,

'cycle-time-workflow':`
<h2>Worked example: build a cycle and test an improvement</h2>
<ol>
<li><strong>Record the stages.</strong> Fill 2.5 s + pack/hold 5 s + cooling 18 s + open, eject and close 5 s = 30.5 s; cooling is 59% of the cycle (${t('cycle-time','Cycle Time')}).</li>
<li><strong>Check screw recovery.</strong> A 180 cm³ shot at a measured 24 cm³/s plasticizing rate needs 7.5 s (${t('screw-recovery-time','Screw Recovery Time')}). It runs during the 18 s cooling time, so it does not extend the cycle. If recovery were longer than cooling, recovery would set the cycle.</li>
<li><strong>Compare cooling with a model.</strong> A 3 mm wall with α = 0.12 mm²/s, 240 °C melt, 60 °C mold and 95 °C ejection temperature gives about 14.3 s (${t('cooling-time','Cooling Time')}). With α = 0.08 mm²/s, the effective value Covestro uses for ABS, the same wall needs about 21.4 s. The recorded 18 s sits between the two, so the model alone cannot say whether it is too long; use grade data and a controlled trial.</li>
<li><strong>Value the change.</strong> With 4 cavities, 30.5 s gives 472 parts/hour; 27.5 s would give 524 parts/hour, 10.9% more (${t('parts-per-hour','Parts Per Hour')}), if dimensions, warpage and ejection still pass.</li>
</ol>
<h2>Why wall thickness dominates cooling</h2>
<p>In the flat-wall model, cooling time scales with the square of wall thickness. With the same inputs as above, a 2.5 mm wall needs about 9.9 s, 3 mm about 14.3 s and 4 mm about 25.4 s. Reducing the thickest section is usually worth more than any other cooling change.</p>
<h2>What sets the cycle on the shop floor</h2>
<ul>
<li>Cooling until the part can be ejected without distortion.</li>
<li>Screw recovery, if it is longer than cooling.</li>
<li>Mold movements, core pulls and robot take-out.</li>
<li>Downstream steps such as inserts, labelling or packing.</li>
</ul>
<h2>FAQ</h2>
<h3>Should I estimate cycle time from the cooling model alone?</h3>
<p>No. The model covers one stage. Use it to compare designs and to judge whether a recorded cooling time is plausible, then validate on the mold.</p>`,

'turbulent-flow-in-injection-mold-cooling':`
<h2>Worked example: what Reynolds number does a circuit reach?</h2>
<ul>
<li>8 mm channel, 8 L/min water at about 20 °C: velocity 2.65 m/s, Re ≈ 21,100 (${t('cooling-reynolds','Reynolds Number')}).</li>
<li>Same channel at 3 L/min: Re ≈ 7,900.</li>
<li>Flow needed for Re 6,000: 2.27 L/min in an 8 mm channel, 2.84 L/min in 10 mm and 3.41 L/min in 12 mm (${t('required-cooling-flow','Required Flow')}).</li>
</ul>
<p>For a fixed Reynolds number the required flow rises in proportion to the channel diameter, so a larger channel needs more flow, not less, to stay turbulent.</p>
<h2>Temperature and coolant change the answer</h2>
<p>Water viscosity is about 1.00 mPa·s at 20 °C and about 1.31 mPa·s at 10 °C. At the same 8 L/min, the 8 mm channel drops from Re ≈ 21,100 to about 16,200 when the water is 10 °C — 23% lower. Glycol mixtures raise viscosity further, so take density, viscosity and specific heat from the coolant supplier's tables, such as the <a href="https://www.dow.com/documents/117/117-01682-01-a-guide-to-glycols.pdf?iframe=true">Dow glycol guide</a>.</p>
<h2>Turbulence is necessary, not sufficient</h2>
<ul>
<li>Once flow is turbulent, more flow brings smaller gains while pressure drop and pump energy keep rising.</li>
<li>Scale, blocked baffles and kinked hoses reduce real flow; measure it at each circuit.</li>
<li>Re describes the water side. Steel thickness, channel position and the part wall still decide how fast the part cools.</li>
</ul>
<h2>FAQ</h2>
<h3>Which diameter do I use for baffles and bubblers?</h3>
<p>Use the hydraulic diameter of the narrowest flow path (4 × area ÷ wetted perimeter), not the drilled hole size.</p>`,

'series-vs-parallel-mold-cooling-circuits':`
<h2>Worked example: one pump, four channels</h2>
<p>Illustrative case: 12 L/min of water available, four 8 mm channels and 12 kW to remove, shared equally.</p>
<ul>
<li><strong>Series.</strong> All 12 L/min passes every channel: Re ≈ 31,700. The water warms by 14.4 °C from the first channel to the last (${t('cooling-water-rise','Water Temperature Rise')}), so the last channel works with water about 14 °C warmer than the first.</li>
<li><strong>Parallel, evenly split.</strong> Each branch gets 3 L/min: Re ≈ 7,900, and each branch warms by the same 14.4 °C for its 3 kW. Every branch starts at the supply temperature, so the mold is cooled more evenly.</li>
<li><strong>Parallel, unevenly split.</strong> Branches with lower resistance take more flow. A branch that drops well below its share can fall into transitional flow and run hotter. That is what ${t('cooling-circuit-balance','Circuit Balance')} screens for.</li>
</ul>
<h2>Trade-offs</h2>
<ul>
<li>Series: one flow to verify and high velocity, but higher pressure drop and a temperature gradient along the circuit.</li>
<li>Parallel: uniform supply temperature and lower pressure drop, but flow split depends on each branch's resistance and needs flow indicators or regulators per branch.</li>
<li>Either way, keep the temperature rise across a circuit small compared with the mold temperature tolerance the part needs.</li>
</ul>
<h2>What to measure</h2>
<ol>
<li>Flow in each branch, not only at the manifold.</li>
<li>Supply and return temperature per branch at steady state.</li>
<li>Pressure at the manifold, to compare with the pump or temperature-controller curve.</li>
</ol>
<h2>FAQ</h2>
<h3>Is series always worse?</h3>
<p>No. For small molds and short circuits, series can be simpler and give strong turbulence. The temperature rise along the circuit is what decides whether it is acceptable.</p>`,

'mold-cooling-measurement-and-validation-checklist':`
<h2>Worked example: turn two readings into a heat-removal number</h2>
<p>A circuit measured at 8 L/min with water rising 2.0 °C from supply to return removes about 1.11 kW (8 ÷ 60,000 m³/s × 998 kg/m³ × 4.18 kJ/kg·K × 2.0 K). Compare the sum of all circuits with the estimate from ${t('mold-heat-removal','Mold Heat Removal')}: 120 g every 30 s at 450 kJ/kg is 1.8 kW. A large difference points to a measurement, flow or heat-load assumption to check, not automatically to a defect.</p>
<h2>Instrument resolution matters</h2>
<p>A thermometer accurate to ±0.5 °C on a 2.0 °C rise gives a heat-removal uncertainty of about ±25%. Use matched sensors on supply and return, swap them to check for offset, or read the rise over a longer circuit or lower flow where the difference is larger.</p>
<h2>Step-by-step checklist</h2>
<ol>
<li>Identify every circuit on the mold drawing and label hoses at the manifold.</li>
<li>Run until mold temperature is stable; record cycle time and production state.</li>
<li>Measure flow per circuit with a flow meter or regulator, not from pump rating.</li>
<li>Measure supply and return temperature per circuit with calibrated sensors.</li>
<li>Note coolant type and concentration; use its density, viscosity and specific heat.</li>
<li>Calculate Re and heat removal for each circuit (${t('cooling-circuit-balance','Circuit Balance')}).</li>
<li>Compare circuits against each other and against the previous record for this mold.</li>
<li>Repeat after maintenance, descaling or a process change, and keep the record with the mold.</li>
</ol>
<h2>FAQ</h2>
<h3>How often should circuits be measured?</h3>
<p>At mold qualification, after maintenance, and whenever cycle time, dimensions or surface quality drift. A dated baseline makes later changes visible.</p>`,
'scientific-molding-validation-workflow':`
<h2>Worked example: one study sequence with the PlasticsCalc tools</h2>
<ol>
<li><strong>Viscosity curve.</strong> Fill times of 2, 1.5 and 1 s at plastic pressures of 75, 90 and 125 MPa give relative viscosity indices of 150, 135 and 125 MPa·s. The curve is still falling at 1 s, so the flatter region is at or beyond the fastest tested speed (${t('molding-viscosity-curve','Relative Viscosity Curve')}).</li>
<li><strong>Cavity balance.</strong> Four cavities at 10.1, 9.9, 10.0 and 10.0 g, filled only (no hold), give a max-to-min imbalance of 2.0% (${t('cavity-weight-balance','Cavity Weight Balance')}).</li>
<li><strong>Pressure drop.</strong> Cumulative pressures of 15, 45, 78 and 110 MPa (air shot, through runner, through gate, fill-only part) put the largest single step, 33 MPa, at the gate (${t('pressure-drop-study','Pressure Drop Study')}).</li>
<li><strong>Gate seal.</strong> Part weights of 10.00, 10.50, 10.68, 10.70 and 10.71 g at 0-4 s hold change by less than 0.2% from 3 s onward, so 3 s is the first screened plateau (${t('gate-seal-study','Gate Seal Study')}).</li>
<li><strong>Repeatability.</strong> Five consecutive shots of 10.02, 10.01, 10.03, 10.00 and 10.02 g have a mean of 10.016 g, a sample standard deviation of 0.0114 g and a CV of 0.11% (${t('shot-weight-repeatability','Shot Weight Repeatability')}).</li>
</ol>
<p>Each number answers one question. None of them is a release criterion on its own; the approved protocol, dimensions and functional checks decide.</p>
<h2>Order matters</h2>
<ul>
<li>Fix the fill speed first, because balance and pressure results change with it.</li>
<li>Study balance and pressure drop with fill only, so hold pressure does not hide differences.</li>
<li>Run the gate-seal study at the chosen fill speed and hold pressure.</li>
<li>Measure repeatability last, on the settled process, in production order.</li>
</ul>
<h2>Record for every study</h2>
<ul>
<li>Machine, mold, material lot, drying record and the time the process had to stabilize.</li>
<li>Which value was changed and which were held constant.</li>
<li>Whether pressure is plastic (melt) pressure or hydraulic pressure, and the intensification ratio used.</li>
<li>Scale resolution and whether the runner was included in weights.</li>
</ul>
<h2>FAQ</h2>
<h3>Why use relative viscosity instead of real viscosity?</h3>
<p>Pressure × fill time is proportional to viscosity for one mold and material, which is enough to find where viscosity stops changing quickly. It is not comparable between molds or with data-sheet viscosity.</p>`,

'cavity-balance-and-shot-weight-measurement':`
<h2>Worked example: balance and repeatability from the same scale</h2>
<p><strong>Balance.</strong> Four cavities from one fill-only shot weigh 10.1, 9.9, 10.0 and 10.0 g. The mean is 10.0 g, the spread 0.2 g and the max-to-min imbalance 2.0% (${t('cavity-weight-balance','Cavity Weight Balance')}). Cavity 1 is 1% heavy and cavity 2 is 1% light.</p>
<p><strong>Repeatability.</strong> Five consecutive full shots weigh 10.02, 10.01, 10.03, 10.00 and 10.02 g: range 0.03 g, sample standard deviation 0.0114 g and CV 0.11% (${t('shot-weight-repeatability','Shot Weight Repeatability')}).</p>
<h2>Is the scale good enough?</h2>
<p>The scale must resolve differences much smaller than the spread you want to see. A 0.01 g scale shows the 0.2 g cavity spread above in 20 steps, which is usable. The same scale shows the 0.03 g repeatability range in only 3 steps, so a 0.001 g scale is the better choice for repeatability on parts of this size.</p>
<h2>Measurement procedure</h2>
<ol>
<li>Let the process stabilize and note the cycle count when sampling starts.</li>
<li>For balance, switch to fill only (no hold) at the chosen fill speed, so the hold phase does not pack out the light cavities.</li>
<li>Keep parts separated by cavity number, cut runners off the same way every time, and weigh after the same cooling interval.</li>
<li>Weigh several shots per cavity, not one, and use the cavity means.</li>
<li>For repeatability, weigh consecutive shots in production order at the normal process.</li>
</ol>
<h2>Reading the results</h2>
<ul>
<li>A cavity that is light in every shot points to the mold or runner layout.</li>
<li>Cavities that swap places from shot to shot point to process variation, not layout.</li>
<li>A rising or falling trend in repeatability data points to temperature drift or material change; look at the sequence, not only the CV.</li>
</ul>
<h2>FAQ</h2>
<h3>What imbalance is acceptable?</h3>
<p>There is no universal limit. Your validation protocol or customer requirement sets it, usually together with dimensional results from the same cavities.</p>`,

'gate-seal-and-pressure-drop-study-setup':`
<h2>Worked example: gate seal</h2>
<p>Hold time is increased in 1 s steps while everything else stays fixed. Part weights are 10.00, 10.50, 10.68, 10.70 and 10.71 g at 0, 1, 2, 3 and 4 s. The step changes are 5.0%, 1.7%, 0.19% and 0.09%. With a 0.2% threshold met on two consecutive steps, the first screened plateau is at 3 s (${t('gate-seal-study','Gate Seal Study')}). Many molders then add a small margin to the hold time; record the margin you chose and why.</p>
<h2>Worked example: pressure drop</h2>
<p>Peak plastic pressure is recorded for an air shot, then for short shots that end in the runner, after the gate and at the end of fill: 15, 45, 78 and 110 MPa. The steps are 15 MPa at the nozzle, 30 MPa through sprue and runner, 33 MPa through the gate and 32 MPa to fill the part (${t('pressure-drop-study','Pressure Drop Study')}). The gate is the largest single loss, so gate size is the first place to look if the process is pressure-limited.</p>
<h2>Setup checklist</h2>
<ul>
<li>Use the fill speed chosen from the viscosity curve and keep it fixed.</li>
<li>Read plastic pressure, or convert hydraulic pressure with the machine's intensification ratio, and state which one you recorded.</li>
<li>For gate seal, weigh parts without the runner, and keep cooling time long enough that the part is not still packing at ejection.</li>
<li>For pressure drop, make the short shots by reducing shot size or transfer position, not by lowering fill speed.</li>
<li>Repeat each step on several shots and use the mean.</li>
</ul>
<h2>Compare the total with the machine</h2>
<p>If the fill-only pressure is close to the machine's maximum plastic pressure, the process has no margin left to respond to a viscosity change. Record the available pressure next to the study result.</p>
<h2>FAQ</h2>
<h3>Why does part weight stop rising?</h3>
<p>Once the gate freezes, no more melt can enter the cavity, so extra hold time adds no mass. The plateau marks that point for this gate, material and temperature.</p>`
};
