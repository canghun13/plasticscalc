# PlasticsCalc — Project Handover

## Latest state — 2026-12-22 (Claude, session 1)

Ownership changed: Claude now maintains the site from a chat session (owner instruction 2026-12-22). Work happens in small commits; this file is updated and pushed after each one.

### Fix 1 — Blank fields were calculated as zero in the thermal, DFM and energy families

- **Problem (reproduced on production before the fix):** Cooling Water Temperature Rise with Heat load and Inlet temperature left blank showed "0 °C predicted rise, Outlet 0.00 °C" as a normal result. The 2026-10-09 blank-input fix only covered the shared `calculators.js` handler; `thermal-calculators.js`, `dfm-calculators.js` and `energy-calculators.js` still converted `''` with `Number()` (= 0) and the forms use `novalidate`.
- **Fix:** each of the three files has a small `<family>Blank(scope)` helper that finds visible, enabled number inputs whose raw value is blank, marks them `aria-invalid`, focuses the first one and shows "Fill in every field. A blank entry is not treated as zero; type 0 where zero is a valid value." No result is shown. Explicit `0` keeps its previous meaning; no formula, default, range rule, HTML, CSS or layout changed. Applies to all 14 tools: 6 thermal (incl. Mold Heat Removal per mode and the multi-circuit Cooling Circuit Balance), 4 DFM, 4 energy.
- Also fixed in the simple thermal tools: an error used to leave the previous result's detail line visible (e.g. "Outlet 34.38 °C …" under "Check inputs"); the detail now reads "No result was calculated."
- **Tests:** new `blank-input-dom-tests.mjs` mounts every one of the 14 tools in a real DOM (jsdom), blanks each visible field in turn (82 cases), checks the error, the cleared result and `aria-invalid`, checks that explicit 0 is never treated as blank, and checks Reset. It failed on the old code and passes now. jsdom is **not** a site dependency: install it outside the repo (`npm i --prefix ../tooling jsdom`); the suite looks in `../tooling` or `$JSDOM_DIR` and prints SKIP if jsdom is missing. `cavity-input-tests.mjs` fake form got a `querySelectorAll(){return []}` stub so the real energy handler can run; no assertion changed.
- All 32 `*tests.mjs` suites, `verify.mjs` (102 HTML / 101 indexable / 101 sitemap / 0 issues), `node --check` on all JS/MJS and `git diff --check` pass.

- **Production check (2026-12-22):** after commit `b91e8af` deployed, live Cooling Water Rise with a blank Heat load showed the new message, "Check inputs" and "No result was calculated."; live Cooling Circuit Balance with a blank Circuit 2 inlet temperature showed "Check inputs", and Reset restored the default comparison (median 7 L/min, Re 18,493.95). Checked at 500 px (the narrowest width the cloud browser allows).

### Fix 2 — Search descriptions on 15 core calculators

- **Problem:** 15 calculator pages used their 45-69 character hub-card label as `<meta name="description">` (e.g. Scrap Rate "Calculate manufacturing scrap rate and yield.", Cycle Time "Calculate total cycle time and cooling share."). Scrap Rate is one of the highest-impression pages in GSC.
- **Fix:** new `metadata-pages.mjs` holds a 110-160 character description for each of the 15 pages (cavity count, cooling time, cycle time, machine utilization, material cost, mold amortization, mold heat removal, required cooling flow, resin weight, runner weight, scrap-adjusted output, scrap rate, screw stroke, shot volume, sprue volume) and rewrites only `meta description` and `og:description`. Hub-card text, titles, H1, URLs, canonicals and body are unchanged. `applyMetadata()` is idempotent and is called at the end of `phase3-pages.mjs` and `thermal-pages.mjs`, and in `build-pages.mjs` just before the Scrap finalizer (that finalizer only rewrites body content, and `scrap-rate-tests.mjs` requires it to stay last).
- **Titles left as they are, on purpose:** 15 titles are 66-74 characters only because of the " | PlasticsCalc" suffix; the descriptive part is under 60 characters, so truncation would cut the brand, not the meaning. Changing ranked titles carries more risk than benefit.
- New `metadata-tests.mjs`: the 15 pages serve the new text in both tags, and no indexable page has a description under 70 characters or a duplicate description.

## Latest weekly state — 2026-12-08

- **EXISTING-UPGRADE GO — Projected Area mixed CAD cavity groups.** Details: `research/weekly-growth-review-2026-12-08.md`. Start clean canonical main local/cached/actual `4622425906b5d63f76cdf329dafe99a3ce0b51dd`; ls-remote before fetch, 0/0, no pull. Inventory 102 public/101 indexable/63 tools unchanged; Film latest cluster, Projected Area latest existing upgrade. No new URL, cluster or sitemap change.
- Seven exact reports read-only. GSC Sep7–Dec6 **172 clicks/11,344 impressions/1.5162%/~20.71**; Nov30–Dec6 1,579/12/0.7600%/27.02 vs Nov23–29 1,211/10/0.8258%/30.06. Impressions +30.39%, clicks +20.00%, CTR −0.0658pp, position 3.04 better. Projected58/2882, Scrap9/1419, Parts8/1372, Shot8/386, Runner4/199 rolling; no causal claim. GA4 Nov10–Dec7 27 active/26 new/302 events, Google9 first-user/11 sessions, Bing6/9. Bing pages82 rows 1,828/115, queries860 rows 1,394/118; undated/non-additive.
- Coverage Sep14–Dec4 same eight discovered; two separate ZIP containers with identical Crawled chart/table/metadata, count **six once**. Six newly supplied, not proven WoW growth; July last-crawl dates. Six checked 200 + Googlebot UA, self-canonical/no noindex, in sitemap/internal links, source match; no reproducible index blocker and no actual URL Inspection. Wall Thickness status unconfirmed. Before 33 live resources source-matched. Priority A absent, Projected89 GO over Scrap69 and Parts67; no Priority C or quantified family-mold intent claim.
- One existing page; 1–20 mixed verified CAD groups, separate area/count/subtotal, runner added once. 96×2 + 42×1 + 12 = 246 cm². Unit conversion, stale clearing, add/remove/reset; existing rectangle/circle/CAD retained. No CAD upload, process/tonnage recommendation, global layout/headers/footer/robots/sitemap changes. Scoped styles and target finalizer, 31 suites/63 syntax/verifier PASS, 5 valid/14 invalid new fixtures; local 101 pages/338 states/36 groups.
- Production accepted at runtime `31490845d5f2f71d6c4388ab07ceb374339af266` ([Pages run 48012424518](https://github.com/canghun13/plasticscalc/actions/runs/48012424518)), shortening the native option label after the first live replay. All 33 served sources matched; production Edge 101 pages/238 states/36 interaction groups, zero monitored warnings/errors. Target six widths, 390/1024 px screenshots checked, six owner badges loaded. No sitemap resubmission for this upgrade.

## Latest weekly state — 2026-12-01

- **EXISTING-UPGRADE GO — Parts Per Hour theoretical target lot run time.** Details: `research/weekly-growth-review-2026-12-01.md`. Clean canonical main started local/cached/actual `4ae694412be7f8621407edfb7a221bb0ed0cee90`; ls-remote before fetch, 0/0, no pull. No new URL, calculator, cluster, sitemap update; 102 public/101 indexable/63 tools. Film latest cluster, Parts Per Hour latest growth upgrade.
- Five exact current exports read-only. GSC Aug29–Nov28 **166 clicks/10,192 impressions/1.6287%/~20.96**. Nov22–28 1,152/8/0.6944%/29.59 vs Nov15–21 898/17/1.8931%/18.85. +28.29% impressions, −52.94% clicks, −1.1987pp CTR, position 10.74 worse; no causal claim. Projected57/2675, Scrap9/1266, Parts7/1145, Shot8/339, Runner4/180 rolling.
- Coverage Sep4–Nov27 same eight discovered URLs; Wall Thickness still absent but index state unknown and no Crawled export. GA4 Nov3–30 19 active/18 new/194 events; Google7 first-user/8 sessions, Bing5/6. Bing page81rows 1,758/110, query837rows 1,350/113, undated and non-additive. Spreadsheet import and independent GSC period reconciliation passed.
- Live baseline previous Shot/Runner/Masterbatch preserved, no reproduced hard defect. Parts85 GO versus Projected73 and Scrap69 observe. Market has existing production-time calculator; no unique-gap or quantified target-lot-demand claim. Priority C not entered; historic exclusions retained.
- One existing page, shared JS targeted by page opt-in, generator and tests. Optional gross target rounded up to whole cycles, run time and surplus, no setup/stops/rejects. 1,001 @ 4 cavities/30s gives 251 cycles, 7,530s, 1,004 gross, surplus 3; blank retains 480/hour. No CSS/URLs/headers/footer/robots/sitemap changed. 30 suites/62 syntax/verifier PASS, new 7 arithmetic/11 invalid cases.
- Runtime `8381553dd4f51367cdcc46e7a46ded5ccd9a8561` / Pages 46556855453 success; 17 live resources including all five shared JS URL forms match. Local 101 pages/327 states/37 groups; live 101 pages/227 states/37 groups. Actual 390/1024 results inspected, contrast 4.6776, no monitored regressions, all six owner badges loaded and Decline/no analytics. Docs-only closure records acceptance, no runtime changes or temporary QA files committed.

## Latest weekly state — 2026-11-24

- **FIX — Shot Size molded mass versus allowance.** Details: `research/weekly-growth-review-2026-11-24.md`. Clean canonical `main` started local/cached/actual `88015f7cb2b2565522ead0e4506dee6cbeab68f9`, fetched after ls-remote, 0/0/no pull. No new tool, URL, cluster or sitemap change. Inventory 102 public/101 indexable/63 tools; Film latest cluster, Runner latest search-led upgrade.
- Five current reports read-only. GSC Aug22–Nov21 **163/9,432/1.7282%/approx20.95**. Nov15–21 898/17/1.8931%/18.85 vs Nov8–14 850/11/1.2941%/22.51, +5.65% impressions, +54.55% clicks, +0.5990pp CTR, 3.67 positions better. Independent aggregates reproduced; moving snapshot no causal inference. Projected54/2479/6.80, Scrap9/1138/10.41, Parts5/1042/7.42, Shot8/298/26.92, Runner4/167/9.26.
- Coverage Aug28–Nov16, **8 discovered URLs vs 9**; Wall Thickness Uniformity no longer in this issue table, not proven indexed. Crawled-not-indexed unknown. GA4 Oct27–Nov23 23active/20new/226events/64.74s; Google7first-user/9sessions, Bing4/4, ChatGPT2/2. Bing page80rows 1,579/99; keyword780rows 1,245/99; no period/non-additive. No organic WoW inference from GA4/Bing.
- Live390/1024 reproduced 211.2g shown as shot including allowance, and 180g with both runner/allowance zero contradicting page guidance. Shot Volume healthy 189.47cm³; Masterbatch hide fix preserved. Render 192g molded primary/211.2g planning secondary with 19.2g illustrative allowance. Machine cushion is residual melt, not ejected mass. Same inputs/defaults/legacy planning arithmetic; target JS opt-in display, narrow guide/hub alignment and idempotent finalizer. No CSS/global layout/headers/footer/sitemap changes; six owner links/images and original hash preserved.
- 29 suites / 61 syntax / verifier102/101/zero issues; six new independent fixtures. Local 101 indexable pages / 341 render states / 40 interaction groups. Runtime `985aa6158cce46c0af646e42a779b9890d65cce3` pushed, exact Pages run 45300583385 success, 16 actual resources/5 core JS URL forms source-matched. Production 101 indexable pages / 242 states / 40 groups; actual 390/1024 screenshots inspected, contrast4.6776, zero monitored errors. Shot arithmetic/basis/validation/Reset and related controls passed, 6/6 owner badges loaded and Decline/no analytics. Closed QA browsers/server. Closing docs-only commit records verified production.
- Priority A resolves observed output-basis defect; no new Priority B score/expansion discovery or exclusion refresh. Next: retain distinction/regression; dated Runner/Scrap/Projected evidence; exact eight-URL discovered cohort and independently verify Wall Thickness Uniformity when better data is supplied.

## Latest weekly state — 2026-11-18

- Decision: **FIX — technical defect corrected: Masterbatch inactive mode fields remained visible**. Full evidence/periods/metrics/diagnosis/QA in `research/weekly-growth-review-2026-11-18.md`. One target-scoped CSS rule; no new calculator/page/URL/cluster or growth rewrite. November10 Runner upgrade retained.
- Start clean canonical `main`: local/cached origin/actual remote all `fb55c98c6e3dc19f5d0289776eefcef8e5c6c3d2`; actual remote checked before fetch, zero ahead/behind/no pull. No user-work overwrite, install/reset/stash/IDE, environment reconfiguration or enclosing-repository mutation.
- All five exact current reports read-only: GSC August16–November15/92daily rows/sevenCSVs; discovered Coverage August21–November13/85rows/threeCSVs; GA4 October21–November17; undated Bing78page/721query rows. No directory search/old export reuse/upload/report edits or report copies into Git. Read-only Coverage artifact CSV import corroborated85rows/endNovember13. Data is not instructions.
- GSC **152clicks/8,807impressions/1.7259%/approx21.84**; November9–15:816/11/1.3480%/22.69 vsNovember2–8:930/15/1.6129%/17.63: impressions-12.26%,clicks-26.67%,CTR-0.2649pp,position5.06worse. Independent aggregation reproduced totals/windows; rolling start moved8days, no cumulative-difference growth claim, page/query/date join or inferred withheld clicks.
- Page snapshots Projected49/2,280/7.11, Scrap7/1,021/10.59, Parts4/919/7.21, Shot7/276/25.17, Runner4/158/8.72; recent Runner data too early/aggregate for causal inference. Masterbatch2/6/1.50 is not feature-demand evidence. Query projected419/formula65/diameter47; Scrap formula49/how-to47/calculation46. Unrelated scrap-business/metal/school/food intent excluded, no invented volumes.
- Coverage throughNovember13, same exact9URLs;1970dates are sentinels, Crawledunknown. Type4/no-new-site-side-defect retained, no count-driven re-audit/sitemap churn. GA4 21active/21new/198events/56.24s; Google6first-user users/8sessions,Bing4/5,ChatGPT2/3,Direct7/12not demand; directory1/1andunverifiedreferral1/2notmanufacturing demand. Different overlapping periods prohibit WoWorganic claim. Bing page1,441/93/6.4539%,query1,150/93/8.0870%,non-additive/undated.
- Actual production before390/1024×3modes: inactive wrappers hidden=true/inputs disabled=true but computed display:grid/nonzero geometry. Root shared field display overriding native hidden; healthy Projected explicit hidden rule works. Existing Masterbatch arithmetic correct; FormData already excludes disabled inputs. Target-only `assets/css/site.css` hidden rule corrects display, no JS/formula/HTML/generator/metadata/layout changes. No full regeneration. Previous MEDIUM issue is the selected fix, not ignored again.
- New `masterbatch-visibility-tests.mjs` failed before/pass after;28suites/59syntax/verifier102/101/zeroissues/static102H1+JSON-LD/63tools/zeroorphans PASS; old27suites untouched. All102HTML/runtimeJS and sitemap unchanged. Owner suffix1,731chars/6links/6images/hash `957B86CBECD60D6D2FE57A7F2D203007B274E7007CACB059A129E2FD854E1521` preserved.
- Local final Edge102pages/351viewport-state renders/39interaction groups PASS; target6widths/allother101pages3widths. Actual hidden/disabled/submitted fields/boxcontainment/fieldoverlap, three recipes, invalid/inactive fields, Reset/reload/keyboard/MENU, related controls/Runnerdefault/Cyclezero correction passed. Supplemental3validboundary-large scenarios, targetcontrast4.6776/unit6.0556/error6.6486, freshDecline/noanalytics,6loadedbadges; actual390and1024screenshots inspected. Console/resources/overflow/offscreen/invalidliterals0, monitored targetoverlap/clipping0; no fullsiteWCAG claim.
- Before19live resources source-match including9existingCSSqueries+unversionedCSS; HTTP/www→HTTPSapex/robots/sitemap/selfcanonical/Googlebot-UA200; not URLInspection. Runtime commit `008d0d86f36606a00bababf5bdb940370488cb20` pushed/main/local-origin-actual equal and clean; exact-SHA Pages run `44242534133` success, all19live resources including9CSSqueries+unversionedCSS200/HTTPSapex/source-match. Current max-age600 verified through actual matching, no CI-only claim or HTML cache-version churn.
- Actual production Edge **102pages/250viewport-state renders/39interaction groups PASS**: target6widths/other101pages390+1024, all mode visibility/disabled/submitted fields/recipes/validation/Reset/reload/keyboard/MENU/related controls. Supplemental3large-small-boundary valid cases, targetcontrast4.6776/unit6.0556/error6.6486, freshDecline/noanalytics and6loadedbadges passed. Console/resources/overflow/offscreen/invalidliterals0, monitored targetfieldoverlap/clipping0. Actual390active/1024total screenshots inspected. Previously recorded Masterbatch MEDIUM display issue corrected; no new regression reproduced. Browsers/owned server closed; temporary QA/metrics/screenshots not committed. Closing documentation commit records production acceptance; final exact-SHA deployment/source and local/origin/actual equality/clean state checked in completion report.
- Inventory **102public/101indexable-sitemap/63tools** unchanged. Latest implemented Film, latest targeted growth upgrade Runner. PriorityA pre-empts growth implementation; no current B score/SERP reassessment or C40-family discovery/fullfresh exclusions claimed. Prior implemented/HOLD/NO-GO boundaries remain; full refresh required before laterC.
- Next(max3): retain Masterbatch actual-visibility/submitted-field regression and arithmetic; dated Runner/Scrap/Projected follow-up without causality; exact Coveragecohort/Crawled export if supplied/full exclusions before laterC.

## Latest weekly state — 2026-11-10

- Decision: **EXISTING-UPGRADE GO — Runner Volume segment accounting**. Full current attachments/periods, aligned metrics, scored alternatives, current competitor/technical sources and QA: `research/weekly-growth-review-2026-11-10.md`. One existing URL, no new cluster/tool/page. Title/H1/slug/canonical retained; targeted description aligned to delivered full-round/trapezoid support.
- Start clean canonical `main`: local/cached origin/actual remote all `7be22f472b066e9717cd057394d84d47fb47e81d`; actual remote checked before fetch, zero ahead/behind, no pull/install/reset/IDE/user-work overwrite or enclosing-repository change.
- Five exact current attachments accessible/read-only: GSC August8–November7/92daily rows/seven CSVs; CoverageXLSX three sheets/chart85rows August14–November6/nine URLs; GA4 October13–November9; Bing page74/query622rows, internal dates absent. No directory search/report copying/old export reuse/upload. Spreadsheet import read-only, no workbook export/edit. Date serial25569 is1970sentinel, not a real crawl.
- GSC **145clicks/8,103impressions/1.7895%/approx22.43** weighted daily position. November1–7:907imp/16click/1.7641%/17.99 versus October25–31:901/19/2.1088%/14.95: impressions+0.67%, clicks-15.79%, CTR-0.3447pp, position3.03worse. Independent totals/windows verified. Different rolling start means prior134/7,404 is not weekly growth; no page/query/date joins or invented volumes.
- Page snapshots Projected45/2,077/7.55, Scrap7/897/9.98, Parts3/791/7.08, Shot7/256/25.53, Runner4/146/8.29. Runner written snapshots October23:2/115/7.63 andOctober29:2/128/8.04; small disclosed Runner calculation/diameter/length family14impressions does not prove segment-specific demand or page attribution. Projected388/formula65/diameter42, Scrap how-to43/calculation42/formula40. Unrelated business/metal/school intent excluded; no causal upgrade claim.
- Coverage now throughNovember6 (prior staleOctober23 limitation resolved), same nine URLs unchanged sinceSeptember5. Crawled count unknown, previous Type4/no-new-site-defect scheduling decision retained, no count-driven re-audit. GA4 18active/18new/187events/180.17s, Google5first-user users/7sessions, Bing2/2, ChatGPT4/5; Direct6/21excluded as demand. Directory1/2not engineering demand. Bing pages1,209imp/76click/6.2862%, query1,006/76/7.5547%, non-additive/undated; Runner22/6only small supplementary context. Overlapping GA4/undated Bing cannot establish weekly organic growth.
- Baseline26suites/verifier and actual Edge24pages/76states/42interaction groups passed, prior Cycle/contrast corrections retained, no PriorityA hard defect reproduced. Seven original live resources/source-match and HTTPSapex/robots/sitemap/canonical/Googlebot-UA normal; UA probe not URL Inspection. Existing-page rubric Runner86GO(28/24/17/9/8), Shot76OBSERVE, Projected71OBSERVE. PPI currently supplies a real free multi-section runner calculator: do not claim a unique market gap. Prior August20RunnerHOLD re-evaluated with new current page visibility plus a direct circular-only product gap; not renamed expansion.
- Runtime new `assets/js/runner-volume-calculator.js`, scoped `assets/css/runner-volume.css`, one opt-in Phase3 dispatch.1–20constant-section groups, round/trapezoid geometry, safe whole segment quantity, mm/in physical conversion, cm³/in³ totals/per-group output, stale clearing, validation, add/remove/renumber, Copy/fallback, Reset/reload/no persistence. Default22.62cm³ retained. Mixed example29.82cm³. Sprue/gates/wells/taper/junction corrections/hot-runner manifolds and mass/pressure/sizing recommendations excluded; compare ideal geometry with CAD.
- New target-only `runner-volume-pages.mjs`; build hook before existing last Scrap finalizer, safe `phase3-pages.mjs --only=runner-volume` hook, one existing HTML only. Both regeneration paths byte-idempotent; unsafe full-site generator not run. Header/fullfooter suffix unchanged; no sharedCSS/layout/menu/consent/sitemap/hub edit. Owner suffix1,731characters/six links/six images/hash `957B86CBECD60D6D2FE57A7F2D203007B274E7007CACB059A129E2FD854E1521` and href/src/order untouched, images loaded.
- New `runner-volume-tests.mjs`:12independent valid/87invalid/twophysical-equivalence/twoinactive-shape/Copy/page/loader/build/CSS checks. All27suites/verifier102/101/zeroissues,58syntax/static/whitespace checks PASS; old26suites untouched. QA found Copy's shared secondary transparent background; fixed only target explicit background before release. Scrap's last-finalizer assertion preserved unchanged by placing Runner before it.
- Local final stable **30pages/116viewport-state renders/36interaction groups PASS** at six target widths plus18Phase3/11cross-family controls at three widths; mixed geometry/conversion/add/remove/stale/errors/extremes/20groups/clipboard/Reset/reload/menu passed, sampled contrast minimum4.5127, warnings/errors/resources/overflow/overlap/clipping/off-screen/broken-images/invalid-literals0. Actual390mixed/1024screenshots inspected. Four related actual changed/blank/Reset controls and original live before-state included; production closure follows.
- Inventory unchanged **102public/101indexable-sitemap/63tools**. Latest implemented Film; latest targeted upgrade now Runner Volume. PriorityC/full refreshed exclusions/40-family discovery not executed or claimed; prior implemented/HOLD/NO-GO boundaries remain and require fresh synthesis before futureC.
- Deployment: runtime `014556bc074e4c673730fd59c8ad4af10e9a9c8f` pushed, local/origin/actual equal and clean. Exact-SHA Pages run `42735753876` success. Ten live resources200/HTTPS-apex/source-match, including both shared Phase3JS URLs/new target JS-CSS queries and untouched homepage/sharedCSS/siteJS/robots/sitemap. Queued/in-progress awaited; no CI-only pass.
- Actual production Edge **30pages/83viewport-state renders/35interaction groups PASS** at390/1024, including23target states. Same35localfunctional/control groups; local36includes one extra original before-state proof. Mixed29.82/per-group7.2, mm/in equivalence, actual clipboard, add/remove/renumber/stale/errors/extremes/20groups/Reset/reload/fallback/menu and four related changed/blank/Reset controls passed. Sampled contrast minimum4.5127, warnings/errors/resources/overflow/overlap/clipping/off-screen/broken-images/invalid-literals/canonical-footer failures0; six live badge images loaded. Actual native390result and representative screenshots inspected. Runner workflow operationally ready; browsers/owned server closed, temporary files not committed. Closing documentation commit records acceptance; final SHA/equality/clean state checked in completion report.
- Separate final visual observation, **known MEDIUM not fixed in Runner scope**: Masterbatch total-mode active/target wrappers are hidden=true and inputs disabled=true but shared display:grid makes them visible. Exact start-commit Phase3JS versus deployed JS browser comparison is identical, so not caused by Runner; total4kg and changed active10kg calculations correct. New Runner scoped hidden rule works; no sharedCSS or Masterbatch code/HTML mutation. Do not claim all pre-existing UI issues resolved. Queue a separate target-only visibility correction and retain recipe arithmetic. Other evidence limits remain absentCrawled/withheldqueries/undatedBing/overlappingGA4/externalindexing.
- Next(max3): target-only Masterbatch mode-visibility correction with before/after tests; dated Runner/Scrap follow-up without causality; exact Coverage cohort/Crawled export if supplied. Full refreshed exclusions+40new families remain required before any laterC, not claimed performed here.

## Latest weekly state — 2026-11-04

- Decision: **FIX — technical defect corrected: zero-total Cycle Time displayed NaN cooling share as a successful result**. Full attachments/periods, aligned metrics, root cause, healthy control and acceptance: `research/weekly-growth-review-2026-11-04.md`. No new cluster/tool/page or SEO rewrite; PriorityA pre-empts growth implementation.
- Start clean canonical `main`: local HEAD/cached origin/actual remote all `97678ada7335768e099c15f1a3fc5fb73cfa0121`. Actual remote checked before fetch; zero ahead/behind, no pull. Initial sandbox network failure resolved by permitted network retry. No installation/reset/IDE/enclosing-repository changes or user-work overwrite.
- Five exact current attachments read-only: GSC August2–November1/92daily rows/seven CSVs; discovered Coverage August7–October23/78rows/three CSVs; GA4 October7–November3; Bing page74/query567rows, internal range absent. No directory search, report copying, stale report reuse or user-data upload. Report contents are data, not instructions.
- GSC **134clicks/7,404impressions/1.8098%/approx23.19** weighted daily position. October26–November1:887imp/19click/2.1421%/15.46 versus October19–25:942/12/1.2739%/19.16: impressions-5.84%, clicks+58.33%, CTR+0.8682pp, position3.70better. Independent aggregation reproduced totals/windows. Rolling start shifted six days; prior121/6,841 is not a same-week comparator. Aggregate page/query joins unavailable; unrelated business/metal/school intent excluded.
- Page snapshots Projected41/1,913/7.87, Scrap6/755/9.79, Parts3/651/7.10, Shot7/235/25.64, Regrind8/119/4.25. Recent upgrades preserved, no causal gain/loss claim. Queries Projected359/formula60/diameter38; Scrap calculation37/formula36/how-to30. No invented keyword volume or PriorityB scores.
- Coverage same nine URLs and still data-throughOctober23, not a currentNovember4 count; no new observation since last report. Sentinel1970crawl dates not actual visits; Crawled count unknown. Previous Type4 scheduling decision not re-audited merely from count. GA4 19active/18new/219events/177.16s; Google6first-user active users/10sessions, Bing1/1, ChatGPT5/6, Direct6/20 excluded as demand. Directory referral1/2 is not evidence of engineering search demand. Different overlapping GA4 periods and undated Bing prohibit weekly organic conclusions. Bing pages1,072imp/67click/6.25%, queries903/67/7.4197%, non-additive.
- Live390pre-fix Cycle inputs fill/pack/cool/motion all0 returned `0 s/cycle` and `Cooling share: NaN%.`, no error. Healthy Parts zero-cycle control rejected/cleared all outputs. Root: generic finite/non-negative inputs accept zero stages, primary0 is finite, subordinate cooling fraction0/0 isNaN and bypasses primary-result guard. Actual before screenshot inspected. One Cycle-only domain condition rejects total<=0; valid individual zero stages, all formulas/rounding and existing error/Reset contracts preserved. No arbitrary positive-time floor, machine preset or additional field.
- Runtime only `assets/js/calculators.js`, one added condition. New `cycle-time-input-tests.mjs` failed before fix, then passed11literal valid/onepositive-subnormal/eightinvalid cases, stale clearing/Reset/healthy control. Existing25suites untouched. All26suites/verifier102/101/zeroissues,55syntax and independent static H1/OG/JSON-LD/orphan/owner audit PASS; no weakened assertion or full regeneration.
- Local existing Edge **24pages/142viewport-state renders/42interaction groups PASS**.14shared-registry pages six widths plus ten representative controls three widths and28target states. Actual zero-total/modified/one-positive-stage/small/large/blank/negative/exponent/overflow/Reset,12shared blank/reset workflows, Parts/Shot controls, Projected unit conversion, real Scrap clipboard, MENU and fresh consent/Decline/no analytics PASS. Sampled text minimum4.5127; warnings/errors/resources/overflow/overlap/clipping/off-screen/broken-images/invalid-literals0. Actual390error/1024default screenshots inspected. No Copy/Print added.
- Inventory unchanged **102public/101indexable-sitemap/63tools**. Latest implemented Film; latest targeted growth upgrade Scrap October23. Historic implemented/HOLD/NO-GO records read, but no fresh exclusion synthesis/40-family discovery or full current PriorityB SERP scoring claimed. Full refresh required before futureC; no automatic HOLD due low traffic.
- No HTML/CSS/generator/sitemap/registry/loader/title/H1/meta/canonical/URL/header/menu/layout/consent/footer/badge edit. Homepage suffix unchanged1,731characters/six links/six images/canonical CRLF SHA256 `957B86CBECD60D6D2FE57A7F2D203007B274E7007CACB059A129E2FD854E1521`; href/src/markup untouched, all six browser images loaded. Before-deploy ten served resources match original source, including all four current shared-JS URLs. HTTP/www→HTTPSapex,robots/sitemap/canonical/Googlebot-UA normal; UA probe not actual URL Inspection.
- Deployment: runtime commit `f7c866f2134d644fe4e6132e6aba299801847c94` pushed; local/origin/actual remote matched and clean. Exact-SHA Pages run `41751785160` success. An early post-push probe saw pre-deploy JS; accepted only after all ten served sources200/HTTPS-apex/source-match, including all four current shared-JS URLs. Existing max-age600 respected, no cache-version regeneration.
- Actual production Edge **24pages/76viewport-state renders/42interaction groups PASS** at390/1024. Cycle all-zero error/clear/noNaN, default30.5s/59.0%, modified20s/50%, individual zero stages/0%/100%share, small/large valid, blank/negative/exponent/sum overflow and Reset passed.12ordinary shared blank/reset controls, Parts/Shot, Projected imperial handoff, actual Scrap Copy, MENU and fresh consent/Decline/no analytics retained. Sampled contrast minimum4.5127; warnings/errors/resources/overflow/overlap/clipping/off-screen/broken-images/invalid-literals/canonical-footer failures0. Actual390error and representative desktop/mobile screenshots inspected; six live badge images loaded, markup/hash unchanged.
- Operationally ready; no remaining reproduced technical blocker in checked scope. StaleCoverage/absentCrawled/undatedBing/overlappingGA4/withheld queries and external index selection remain evidence limits, not a mandate to alter pages. Closing documentation commit records completed acceptance; final local/origin/remote SHA equality is checked in the completion report. Temporary builders/reports/screenshots not committed; QA browsers and owned local server closed at session completion. Runtime unchanged by closure.
- Next(max3): dated equal-length search/Scrap follow-up without causality; newerCoverage/Crawled export only when supplied or new actual failure; refreshed exclusion synthesis+40new families only ifA/B does not win.

## Latest weekly state — 2026-10-29

- Decision: **FIX — technical defect corrected: small button, Film keyboard-focus and Cooling Circuit result contrast**. Full attachments/periods, metrics, proof/controls, scope and acceptance: `research/weekly-growth-review-2026-10-29.md`. PriorityA pre-empts growth scoring/discovery; no new cluster/tool/page or SEO rewrite.
- Start clean canonical `main`: local/cached origin/actual remote all `ae0cfcb54f92ab2935eb6dec4b33236cfc701683`; actual remote checked before fetch, zero ahead/behind. No pull/install/reset/IDE, enclosing-repository changes or user-work overwrite.
- All five exact current attachments accessible/read-only: GSC July27–October26/92daily rows/seven CSVs; discovered Coverage August5–October23/80rows/three CSVs; GA4 October1–28; Bing page71/query511rows, internal date range absent. No directory search/report copying/old report reuse. Crawled-not-indexed unknown, not zero.
- GSC **121clicks/6,841impressions/1.7687%/approx24.38** weighted daily position. October20–26:965imp/14click/1.4508%/17.60 versus October13–19:922/18/1.9523%/19.11: impressions+4.66%, clicks-22.22%, CTR-0.5015pp, position1.51better. Rolling start moved six days; prior111/6,161 not a same-week comparator. Page/query joins unavailable; exclude unrelated scrap-business/metal/school intent.
- Current page snapshots: Projected38/1,747/8.43, Scrap5/637/9.79, Parts3/575/6.91, Regrind8/128/4.21, Shot7/219/26.82. Recent Scrap functionality retained; few post-upgrade days do not prove a causal gain/loss. GSC query Projected331/formula56/diameter36; Scrap calculation33/formula28/how-to23. No invented keyword volumes.
- Coverage same exact nine URLs, unchanged September5–October23; sentinel1970crawl dates not actual visits. No repeat Type4 audit. GA4 19active/19new/266events/187.16s; Google6first-user active users/9sessions, Bing2/2, ChatGPT5/10, Direct5/18 excluded as demand. Unverified boostdomainrating referral1/2 not promoted as genuine demand. Overlapping different rolling ranges prevent weekly organic inference. Bing page951imp/57click/5.9937%, query815/57/6.9939%, non-additive/undated; October23 daily overview is a different population, not a weekly comparator.
- Actual live before: shared Home CTA/Clamp Calculate/MENU12px white-on-orange3.4979:1; source CSS matched production. Healthy controls Scrap white-on-dark5.4886 and Film normal dark-on-orange4.5127. Circuit light-card paragraphs inherited outer dark-panel pale text, visibly unreadable1.1786:1; normal Cavity Weight result is the healthy dark-panel control. Film's five submit buttons were healthy normally but keyboard focus-visible made them white-on-orange3.4979; live focus/outline proof confirmed.
- Runtime only `assets/css/site.css`: shared default foreground to existing carbon4.6776; scoped circuit-card ink foreground14.7739; scoped Film submit focus dark hover surface5.4886. Orange normal background/border and native focus outline retained. No HTML/runtime JS/formula/threshold/URL/title/H1/meta/sitemap/generator change, no full regeneration. Header/menu layout/behavior, consent, footer/owner badges untouched; only defective MENU text inherits the corrected foreground.
- Added `button-contrast-tests.mjs` and `thermal-result-contrast-tests.mjs`; existing23suites unchanged. All25suites/verifier102/101/54syntax/static/whitespace checks PASS. Original CSS306renders provides geometry baseline/291low-button samples. Final local installed Edge102pages/618viewport-state renders/740hover-keyboard states/seven interaction groups PASS at six widths. Sampled text minimum4.5127, button states4.6776; baseline-comparable geometry identical, errors/resources/overflow/overlap/clipping/off-screen/broken-image/invalid-literal0.
- Supplemental circuit11states PASS (default six widths/flagged/add/remove/error/Reset), card text14.77 and sampled result minimum9.60; numeric output/card geometry exactly unchanged vs original CSS. Fresh consent/Decline/no analytics and actual Scrap clipboard passed. Actual390 button/result/flagged/Film-focused screenshots inspected. No Print workflow added. Temporary QA files/reports not committed.
- Inventory remains **102public/101indexable-sitemap/63tools**. Latest implemented Film; latest targeted growth upgrade Scrap October23. PriorityB scores/complete SERP gap work and PriorityC full exclusions/40-family discovery not claimed. Historical implemented/HOLD/NO-GO boundary remains and requires refresh before future expansion.
- Homepage suffix remains1,731characters/six links/six images/canonical CRLF SHA256 `957B86CBECD60D6D2FE57A7F2D203007B274E7007CACB059A129E2FD854E1521`; href/src/markup untouched. Deployed comparisons normalize LF/CRLF; all six badge images actually loaded in production. Current stylesheet query variants and max-age600 cache explicitly verified; no HTML regeneration/cache-version edit required.
- Deployment: runtime commit `b268c26757b2ddbdbfe5a3cde5eaee7f63ff77a5` pushed; local/origin/actual remote matched and clean. Exact-SHA Pages run `40818892763` success.18live resources200/HTTPS-apex/source-match, including unversioned CSS and all nine existing CSS query-version URLs, homepage/robots/sitemap/target-control HTML/unchanged JS. No CI-only acceptance claim.
- Production actual Edge102pages/210viewport-state renders/472hover-keyboard states/seven interaction groups PASS at390/1024. Sampled text minimum4.5127, button states4.6776; warnings/errors/resources/overflow/overlap/clipping/off-screen/broken-image/invalid-literal/canonical-footer/geometry failures0. Supplemental Circuit seven states PASS, card text14.77/result minimum9.60, same numerical text/card geometry; Film keyboard focus/native outline, consent/Decline/no analytics and real Scrap clipboard PASS. Actual390 production screenshots inspected.
- Operationally ready. October23 MEDIUM shared-button contrast resolved; new Circuit unreadable-result and Film focus defects also corrected. No remaining reproduced HIGH/MEDIUM contrast defect within checked states; no whole-site WCAG certification implied. Remaining evidence limits: absent Crawled export, aggregate-only page/query data, withheld queries, undated Bing, overlapping GA4 and external indexing. Documentation-only closing commit records acceptance; final SHA/equality in completion report, runtime unchanged. QA browsers/local server closed after acceptance.
- Next(max3): dated Scrap/search follow-up without rolling-window causality; exact Coverage cohort/Crawled export only when supplied or genuinely new failure; full exclusion refresh+40new families only if no higher-priority technical/existing action wins.

## Latest weekly state — 2026-10-23

- Decision: **EXISTING-UPGRADE GO — Scrap Rate count-basis and weighted run aggregation**. Full current attachments, comparable metrics, three scored candidates, external evidence/limits and QA: `research/weekly-growth-review-2026-10-23.md`. One existing workflow; no new cluster/URL/title/H1/meta/sitemap/global-layout change.
- Start clean `main`: local/cached origin/actual remote all `27f7b2d57f973e4d3d5702ca284f8fd16389398e`; actual remote checked before fetch, zero ahead/behind. No pull/install/reset/IDE or enclosing-repository changes.
- New current attachment message resolved earlier access failure: all five accessible/read-only. GSC seven CSVs July21–October20/92days; discovered Coverage August5–October16; GA4 September25–October22. Two dated SearchPerformanceOverview CSVs August12–October19/69days are byte-identical and deduplicated. Bing-style overview has no explicit platform label; no current Bing page/query export or Crawled export. No directory search or old export reuse.
- GSC **111clicks/6,161impressions/1.8017%/approx25.65** weighted daily position. October14–20:910imp/18click/1.9780%/19.09 versus October7–13:926/14/1.5119%/13.82: impressions-1.73%, clicks+28.57%, CTR+0.4661pp, position5.27worse. Rolling-start shift means prior90/5,100 is not a same-week comparator.
- Scrap5/553/9.23 versus prior3/418/9.08; six core calculation variants82impressions/zero disclosed clicks, including calculation26/19.19, formula22/27.32 and how-to19/31.16. Exclude scrap-metal/business queries, including one unrelated business click. Page/query join absent; do not assign page clicks to visible variants or claim batch-specific search volume. Projected35/1,518/9.16 and Parts3/491/6.76 retain completed upgrades. Existing-page rubric scores Scrap89GO/Projected71OBSERVE/Parts66OBSERVE, not predicted growth.
- Coverage same nine URLs, unchanged September5–October16; sentinel1970crawl dates not real visits, Crawled unknown. No repeated Type4 audit. GA4 15active/15new/232events/235.6s; Google7first-user users/10sessions, Bing2/2, ChatGPT4/8; Direct2/13 excluded as demand. Overlapping periods not weekly growth. Search overview42clicks/1,215impressions/3.4568%; recent3/237 versus8/271, impressions-12.55%, clicks-62.50%. No old undated Bing comparisons/referral carry-forward.
- Baseline22suites/verifier/static and live Scrap blank/Shot+Projected fractional-cavity controls passed; HTTP/apex/canonical/robots/sitemap/Googlebot-UA normal/source-match (UA probe is not URL Inspection). No HIGH defect reproduced. Existing orange default buttons on unchanged controls newly measured3.50:1, **MEDIUM known issue**, shared CSS confirmed production-identical. No blanket all-text contrast PASS: target corrected to>=4.5; untouched cross-site button styling explicitly queued, not hidden or globally redesigned.
- Target-only new `assets/js/scrap-rate-calculator.js`/`assets/css/scrap-rate.css`, opt-in one-line shared dispatcher, dedicated script load order, idempotent `scrap-rate-pages.mjs` imported last. Only target finalizer run; full generator not run. Supports good+scrap or total+scrap, population-preserving conversion,1–20 non-overlapping runs, weighted totals/per-run cards, Copy report, Reset and safe-count/denominator validation. No storage/upload/API, no unsafe quality benchmark or OEE/FPY equivalence when rework is separate.
- Local all23suites/12new literal fixtures/27invalid cases/verifier102/101/52syntax/idempotence/static/diff checks PASS. Installed Edge25pages/139viewport-state renders/36interaction groups, target six widths plus expanded core/cross-family controls. Actual conversion/weighted1.9%/clipboard/Reset/invalid/limits/20rows/menu passed; console/resources/overflow/overlap/clipping/broken images/invalid literals0. Target sampled contrast minimum5.49:1; actual390/1024 screenshots inspected. Pre-release copy-button dark-background issue fixed and full suite rerun. Existing control default buttons3.50 separately recorded. No prior assertions weakened.
- Supplemental five real-browser cases PASS: blank added run, remove-first renumber, combined count overflow, clipboard failure fallback and reload/no persistence. Total41interaction groups; the139render/36group main suite remains separately counted. Current primary rework guidance verified; older search-only aggregation excerpt not treated as a current-page quote. Official SAS pooled-proportion formula supports the arithmetic; no SPC/control-limit feature is implied.
- Inventory remains **102public/101indexable-sitemap/63tools**. Latest implemented Film cluster; latest targeted growth upgrade now Scrap Rate. PriorityC not entered, full historical exclusion refresh/40-family discovery **not claimed**. Prior implemented/HOLD/NO-GO boundaries remain; refresh required before future expansion.
- Homepage suffix1,731characters/six links/six images/hash `957B86CBECD60D6D2FE57A7F2D203007B274E7007CACB059A129E2FD854E1521` unchanged; protected href/src/markup never edited. Shared layout/header/menu/consent/footer/styles untouched. Live LF versus Windows CRLF makes raw hashes differ; normalized equality and canonical CRLF baseline hash unchanged, not a badge mutation.
- Deployment: runtime commit `b3af3ec3f34d7eb0eb8568ed190e935f83969646` pushed, local/origin/actual remote equal and clean. Exact-SHA Pages run `39890210447` success. Eight live sources200/HTTPS-apex/source-match after newline normalization; actual production Edge25pages/68viewport-state renders/36main+five supplemental interaction groups PASS at390/1024. Actual default/changed/conversion/weighted1.9%/Reset/clipboard/error/bounds/20rows/menu passed; contrast target>=5.49, warnings/errors/resource/overflow/overlap/clipping/off-screen controls/broken-image/invalid-literal0. Actual390input/result and1024 screenshots inspected. Footer/canonical and all six owner badges loaded/unchanged.
- Operationally ready for this workflow. Remaining HIGH none reproduced; **MEDIUM: untouched shared orange default buttons3.50:1**, not claimed fixed or contrast-compliant. Other evidence limits: no Crawled export/date-joined page/query tables, withheld queries, rolling reporting windows, overview platform label absent and external index selection. Documentation closing commit records completed acceptance; final SHA/equality appears in the completion report. Runtime files unchanged by closure.
- Next(max3): dated Scrap follow-up without causal claims; exact Coverage state plus queued shared button-contrast remediation (no global layout redesign); full exclusions+40new families only if no higher-priority action wins.

## Latest weekly state — 2026-10-15

- Decision: **FIX — technical defect corrected: seven calculators accepted fractional physical cavity counts**. Full source inventory, metrics, controls, root cause and acceptance: `research/weekly-growth-review-2026-10-15.md`. No new cluster or SEO upgrade.
- Start clean `main`: local HEAD/cached origin `285cf8e18da84d225b4b462dbe0417bb7a38d8b5`; actual remote checked before fetch `6feb98adbf168d006e99de17a6ff2209dca806bc`. Zero ahead/two behind; safe fast-forward to actual main before changes. October 9 blank-input/favicon fixes retained. No installation, environment reset or enclosing-repository changes.
- All five current reports accessible/read-only: Performance July17–October12 (seven CSVs/88 daily rows); discovered-not-indexed Coverage July24–October9 (three CSVs); GA4 September17–October14; Bing page64/keyword376 rows, periods absent. No directory search, old attachment reuse or report copying into repository. Crawled-not-indexed unknown.
- GSC **90 clicks/5,100 impressions/1.765% CTR/approx.27.26 weighted daily position**. October6–12 **895/12/1.341%/12.24** versus September29–October5 **770/17/2.208%/15.44**: impressions+16.23%, clicks-29.41%, CTR-0.867pp, position3.20 better. Prior aggregate79/4,357 throughOctober6 is not a same-week comparator.
- Page aggregate snapshots: Projected29/1,128/10.25 (prior25/809/11.79); Parts2/420/6.75 (1/335/6.73); Scrap3/418/9.08 (3/357/9.38); Shot6/166/28.16 (4/145/28.69). Projected diameter query17impressions/9.06 is a useful emergence signal, not proof of upgrade causality. No date-joined page/query export.
- Coverage **same nine URLs**, unchangedSeptember5–October9: Film hub+five tools, Fill Time, Rib Design, Wall Uniformity. 1970 crawl dates are sentinel/missing, not real visits. No Crawled export/real URL Inspection. Old Type4 audit not repeated.
- GA4 **25 active/24 new/276events/83.6s**, Google organic11first-user users/16sessions, Bing2/2, ChatGPT6/10, Twelve Tools1/1 and Yahoo1/1. Direct4/5 not claimed as demand. Overlapping rolling periods prevent weekly organic-growth inference. Bing page**641/39**, query577/39, undated/non-additive; site-query demand excluded.
- Actual pre-fix live `1.5 cavities` accepted with no error: Shot87.45g, Resin133.88g, Material0.13/part, Shift1,257.12parts, OEE1,127.92parts, Machine0.37/part, Energy0.505kWh/kg. Parts and Projected were healthy controls. Finite/non-negative guards and native step-any/novalidate failed to enforce a discrete count.
- Production code only in `assets/js/calculators.js`, `assets/js/phase3-calculators.js`, `assets/js/energy-calculators.js`: affected cavity inputs require positive safe integers, step/min1, visible whole-count basis and existing result-clearing/reset contracts. No arbitrary practical maximum, power-of-two rule, parseInt or rounding of input. Continuous fields/results and all formulas unchanged. No HTML/CSS/generator/sitemap/header/menu/consent/footer/badge change or full generation.
- New real-handler `cavity-input-tests.mjs` failed before fix, then passed eight handlers/64invalid/16literal/40valid-count cases, attributes/markers/reset and continuous0.5preservation. All22suites/verifier102/101/zeroissues and49JS/MJSsyntax checks PASS; no assertion weakened. Additional102H1/OG/JSON-LD/zero-orphan audit PASS.
- Local actual Edge QA **264 page-viewport/state renders/45pages**, three changed-handler families37tools×six widths plus eight controls×three and18invalid/large states;63interaction groups on seven affected+two control cavity tools. Normal/changed/one-cavity/recalculate/Reset, invalidfraction/zero/negative/unsafe/blank/overflow, valid128 and explicitzero runner/cushion PASS. Console/resource/overflow/overlap/clipping/broken-image/invalid-result failures0; reviewed contrast minimum6.06:1, actual390screenshots inspected. MENU regression PASS. Isolated QA context denies analytics consent.
- Inventory **102 public/101 indexable-sitemap/63tools** unchanged. Latest implemented Film cluster and targeted Projected growth upgrade unchanged. PriorityB scoring and PriorityC40-family discovery not claimed; previous implemented/HOLD/NO-GO boundaries remain, complete refresh required before future discovery.
- Homepage suffix unchanged1,731characters/six links/six images/hash `957B86CBECD60D6D2FE57A7F2D203007B274E7007CACB059A129E2FD854E1521`; protected href/src/markup never edited. Initial HTTP/robots/sitemap/canonical/Googlebot-UA probes normal; UA probe is not real Google URL Inspection.
- Deployment: runtime commit `702eee81a510793b0dc1d9e7ce55ac2b038d8ef8` pushed, local/origin/actual remote matched with clean status. Exact-SHA Pages run `38696275960` succeeded. Three changed JS files plus unchanged homepage/sitemap/robots200/source-match after LF/CRLF normalization. Actual production Edge **108 page-viewport/state renders/45pages/63interaction groups** PASS at390/1024, including nine cavity workflows' invalid/large states. Defaults/one cavity/recalculate/Reset, fractions/zero/negative/unsafe/blank/exponent overflow rejected, valid128 and zero runner/cushion preserved. Invalid output cleared, changed field markers/reset correct; existing controls retained.
- Production warnings/errors/resources/overflow/overlap/clipping/off-screen controls/broken images/invalid-result literals0; reviewed contrast minimum6.06:1 and actual390/1024screenshots inspected. MENU regression PASS; live badge suffix six links/six images all loaded and source/hash unchanged. No Copy/Print addition, no temporary evidence/report files committed. Remaining HIGH none reproduced; evidence limits remain absent Crawled export/undated Bing/overlapping GA4/withheld queries/external indexing. **Operationally ready.** Documentation-only closing commit records acceptance; its final SHA/equality is in the completion report, while this section records the verified runtime SHA.
- Next(max3): equal-length dated page/query follow-up; exact Coverage cohort/Crawled export when supplied; full refreshed exclusion set+40genuinely-new families only when higher-priority branches do not win.

## Latest weekly state — 2026-10-09

- Decision: **FIX — technical defect corrected: empty required numeric inputs were silently treated as zero; thermal pages also triggered a favicon 404**. Full attachment inventory, comparable metrics, triage, root cause and acceptance record: `research/weekly-growth-review-2026-10-09.md`. No new cluster/page or speculative SEO upgrade.
- Canonical remote `https://github.com/canghun13/plasticscalc`, clean `main`. Start local HEAD/cached `origin/main` `e70f5965c17d09dac2572946e43e1f69f0978193`; actual remote main `285cf8e18da84d225b4b462dbe0417bb7a38d8b5`. Fetch found zero ahead/three behind; safe fast-forward to the latter before implementation. The initially open empty Git directory was not used as source. No installation, environment reset, external IDE or other-site work.
- Current attachments all accessible: GSC Performance July17–October6 (seven internal CSVs); Discovered-not-indexed Coverage chart July24–October4 (three internal CSVs); GA4 September11–October8; Bing page/keyword CSVs, internal reporting range absent. Only exact current user-supplied files read, no directory search or stale report reuse. Crawled-not-indexed unknown, not zero.
- GSC **79 clicks/4,357 impressions/1.813% CTR/approximately 29.82 weighted position**. September30–October6 **783 impressions/12 clicks/1.533%/14.96** versus September23–29 **652/12/1.840%/12.87**: impressions +20.09%, clicks unchanged, CTR -0.308pp, position 2.09 worse. The written total is CSV-verified after correcting an initial manual-window sum. Aggregate page/query snapshots cannot prove weekly or causal upgrade movement.
- Projected Area 25/809/11.79 (prior21/644/12.98), Scrap Rate 3/357/9.38 (2/220/10.69), Parts Per Hour1/335/6.73 (1/188/6.62), Regrind6/135/4.65 (1/119/4.89). Projected/Parts/Regrind upgrades remain intact. Priority B upgrade scores/GO and Priority C 40-family discovery are not claimed because the actual Priority A defect takes precedence. Implemented clusters and historical exclusions remain; a full fresh exclusion set is still required before future discovery.
- Coverage discovered-not-indexed **nine**, unchanged September5–October4 in supplied chart: Film hub+five calculators, Fill Time, Rib Design, Wall Uniformity. `1970-01-01` crawl table values are missing/sentinel, not actual crawl dates. Prior missing Coverage limitation resolved for this state only; no Crawled export. September11 Type4/no-site-defect audit not redone merely due indexing count.
- GA4 active23/new22/events255/87.74 seconds engagement; Google organic ten first-user users/15 sessions, Bing two/two, ChatGPT six/ten, Twelve Tools one/one and Yahoo one/one. Direct/QA/unavailable not claimed as demand. GA4 rolling range differs from prior report, so no same-week growth inference. Bing page497 impressions/32 clicks, keyword462/32; not additive or a verified weekly trend because date range absent.
- Exact reproduction: live Scrap Rate blank Scrap parts returned `0 % scrap rate`, no error; live Material Cost blank Part weight returned `0.01 per part`, no error. Healthy Parts Per Hour blank Cycle time displayed error/cleared result. Root cause: generated shared form `novalidate`, `Number('')` becomes0, empty-string check applied only to Parts. One-condition shared JS fix now rejects blank/whitespace raw input while preserving explicit valid0, all existing formulas/domain limits and Reset/error/focus behavior. Twelve shared tools lacked blanket guard; all13 shared-handler tools retested; Projected dedicated handler unchanged.
- New `required-input-tests.mjs` failed pre-fix then passed:13 tools/42 blank-field cases/52 non-finite-negative cases/four literal zero/default arithmetic assertions. New `page-resource-tests.mjs` covers102 favicon declarations/resources and the thermal template. All21 suites (19 existing+two new), registry/UI63/63, verifier102/101/zeroissues, existing independent fixtures, consent/mobile-header/markup/content, JS/MJS syntax and diff whitespace checks pass. Additional H1/OG/JSON-LD audit102pages/zero orphan content pages PASS. No existing assertion weakened. Public inventory stays **102/101/63**, 23 guide/reference content pages plus Guides index, ten index/workflow hubs. Latest implemented Film cluster and targeted Projected upgrade unchanged.
- Second exact reproduction: fresh live Cooling/Thermal hub browser logs `/favicon.ico`404; ten thermal-cluster pages alone lack explicit icon. Added existing `/assets/icons/favicon.svg` tag to their heads and the generator template, no new asset. Each generated HTML diff verified to contain only that tag; body/footer identical. Full generator not run.
- Production files: one condition in `assets/js/calculators.js`, favicon tag in ten existing thermal HTML heads and `thermal-pages.mjs`, two regression suites, research review and handover. No CSS/sitemap/new-page change. Homepage suffix unchanged1,731characters/six links/six images/hash `957B86CBECD60D6D2FE57A7F2D203007B274E7007CACB059A129E2FD854E1521`, identical href/src; all six badges rendered. Global layout, header/menu, footer, consent and formulas untouched.
- Browser acceptance: existing Edge with bundled Playwright and local server; desktop browser helper had environment setup-refresh failure, no software installed. Initial102renders exposed favicon; final scope13shared+10thermal pages×six widths (1440/1280/1024/900/768/390), seven separate controls×three (1440/1024/390),159renders/30distinct pages;42 browser blank submissions plus changed/recalculated/reset/defaults, zero/100%/large/tiny/non-finite checks and menu states. Contrast minimum6.06:1. QA-only native number assignment warnings were replaced with actual keyboard input; async resize tests wait for media-query state. Completed deployment/production acceptance follows.
- Next(max3): equal-length dated Projected/Parts follow-up after recrawl; exact nine-URL Coverage cohort plus Crawled export if needed; fresh exclusions+40 genuinely-new families only if next week's technical/existing-upgrade branches do not win.
- Final local acceptance PASS:159renders/30pages,42blank submissions/65interaction groups; console warnings/errors0, failed resources0, overflow0, detected header/H1/input overlap0, clipping/off-screen controls0, invalid result literals0, broken images0. MENU regression PASS, contrast minimum6.06:1, homepage badges/hash unchanged.
- Implementation commit `109939a70e41a94ab3e5da1278a1070178b24d6c` pushed and local/origin/actual remote matched, clean. Exact-SHA Pages run `37892602140` completed success. Served shared JS, all ten changed HTMLs, homepage, sitemap and robots200/source-match PASS after line-ending normalization.
- Production Edge QA PASS:30pages×390/1024=60renders plus fresh390consent-state check;42blank submissions/65interaction groups, defaults/change/recalculate/Reset/explicit0/100%/small/large/non-finite rejection and mobile MENU states PASS. Console warnings/errors0, failed resources0, overflow/overlap/clipping/off-screen controls0, broken images0, invalid result literals0. Contrast minimum6.06:1, canonical/footer/units present, consent fits390and Decline works, live badges six links/six images allloaded/unchanged. Actual390screenshots inspected. All21 suites/verifier and48JS/MJS syntax checks PASS. No temporary files committed. Documentation-only closing commit records this completed acceptance; its final SHA/equality appears in the session report.
- Remaining HIGH none; MEDIUM technical/product blockers none reproduced. Evidence limitations remain: missing Crawled-state export, undated Bing, small/withheld search samples, overlapping GA4 periods and external crawl/index selection; no real Google URL Inspection claimed. **Operationally ready.**

## Latest weekly state — 2026-10-01

- Decision: **EXISTING-UPGRADE GO — Projected Area geometry and unit handoff workflow**. See `research/weekly-growth-review-2026-10-01.md` for report inventory, measured evidence, alternatives, sources and QA.
- Start local HEAD/cached `origin/main`: `f76b81b8eb0a2b45dbe45910896712b6c4f49938`; actual remote checked before fetch: `e70f5965c17d09dac2572946e43e1f69f0978193`. Clean tree, zero ahead/two behind; safe fast-forward to `e70f5965c17d09dac2572946e43e1f69f0978193` before implementation.
- Current-session attachments: two GSC Performance ZIPs (identical seven CSV contents, deduplicated), GA4 `보고서_개요.csv`, Bing PageTrafficReport and KeywordReport. All accessible. GSC Web range 2026-07-17–2026-09-28; GA4 2026-09-03–09-30; Bing export range absent. No current Coverage export: both indexing-state counts/movement unknown. Historical approximately 15 discovered/one crawled are not current counts.
- GSC 61 clicks/3,435 impressions/1.78% CTR/approximate weighted position 33.82. Sept22–28: 616 impressions/nine clicks/1.46%/13.44 versus Sept15–21: 493/11/2.23%/20.48. Impressions +24.95%, clicks -18.18%, CTR -0.77pp; position improves 7.04. Aggregate page/query exports cannot prove weekly movement.
- Projected Area 21 clicks/644 impressions/position 12.98 plus formula/calculation/molding query variants justified the strongest real utility upgrade. Scrap Rate HOLD (2/220/10.69; weaker unfilled intent); Parts Per Hour OBSERVE (1/188/6.62; upgraded Sept25). Scores 87/69/62 use the explicitly documented existing-page rubric, not expansion breadth gates.
- GA4 19 active/19 new/150 events; Google organic six first-user users/nine sessions; ChatGPT five/six, Yahoo one referral, Twelve Tools one directory. QA/direct/unavailable not counted as organic demand. Bing undated page aggregate 360 impressions/20 clicks; Projected Area 31/zero, Runner Volume 15/four. Google Runner Volume now 42 impressions and DFM Hub four: do not keep claiming no Google appearance. These are not Coverage status confirmations.
- Production scope: one existing target, same slug/title/H1/canonical; rectangle/circle/known CAD methods, physically converting metric/imperial inputs, cm² and in² totals, cavity/feed breakdown, robust validation/reset, CAD/whole-shot counting guidance and source links. Shared JS dispatch and CSS additions are target-scoped. `projected-area-pages.mjs` target-only finalizer imported last in `build-pages.mjs`; full generator not run. Sitemap/global layout/footer/badges unchanged.
- Current inventory remains **102 public / 101 indexable-sitemap / 63 tools**. Latest implemented cluster Film Testing; latest targeted upgrade Projected Area. Prior 2026-09-11 Type 4/no site defect indexing decision unchanged; no HIGH defect reproduced. MEDIUM: current Coverage absent and externally controlled search/crawl selection; query data now available for this session.
- Expansion considered but Priority B selected; no Priority C/40-family discovery executed or claimed. Implemented thermal, validation, energy, DFM, extrusion, film and targeted Masterbatch/Regrind/Parts exclusions remain; prior HOLD/NO-GO discovery boundaries remain in the historical log. A fresh complete exclusion set is required before future broad discovery.
- QA: all 19 suites, verifier 102/101/zero issues, JS syntax, target generation idempotence and diff check PASS. Independent Projected Area 8+14+2 cases and three format assertions. Browser 30 page-viewports (six target widths plus eight controls at three widths), geometry/units/recalculate/reset/validation/large values/menu/screenshots/bounds PASS. A QA-found extreme-number mobile overflow was fixed by target-only scientific formatting and wrap, then retested. Reviewed result/input/helper/error contrast minimum 6.06:1; warning/error console zero on localhost. Homepage suffix 1,731 characters/six links/six images and SHA-256 `957B86CBECD60D6D2FE57A7F2D203007B274E7007CACB059A129E2FD854E1521` unchanged.
- Final visual follow-up: short native select labels avoid truncation at 900 px; target-only `.projected-area-page .hero:after` removes decorative lead overlap. Six target widths were rechecked; shared layout unchanged. Final cache-bust `20261001-projection-2`.
- Deployment: workflow commit `05eff2dddbcbce11eeff5b114a172aa9ca6b0bd7`, final runtime commit `8e0eee7035697b1f72daf5b9fc5fee59da71dba4`, both pushed and remote-confirmed. Pages run `36801855364` succeeded for final runtime. Actual HTTPS target HTML matches; final version-2 CSS/JS/homepage match after LF/CRLF normalization. Real production 390/1024 px calculations (204 default, 169.07963 circle, physically identical imperial conversion, CAD 180), Reset and fractional-cavity validation PASS; canonical/footer/units present; overflow/broken images/invalid literals/console warnings/errors zero. Mobile MENU and Escape PASS; live homepage owner suffix six links/six images, no damage. Operationally ready. The following documentation-only closing commit records acceptance; final closing SHA appears in the session report, while the independently verified runtime SHA is recorded here.
- Exact next state: (1) equal-length Projected Area page/query follow-up after recrawl; (2) observe Parts Per Hour and first Film Testing Google signals; (3) use dated current Coverage if supplied, no old Type 4 re-audit without new defect.

> This file is the operational source of truth for continuing development.
> Any developer or AI coding agent must read this file before starting work and update it before ending a work session.

---

## 1. Project Identity

- Project name: **PlasticsCalc**
- Domain: `https://plasticscalc.com`
- Repository name: `plasticscalc`
- Primary site language: English
- Initial niche: **Plastic Injection Molding Tools**
- Long-term niche: **Plastics Processing Tools**
- Hosting target: GitHub Pages
- DNS / domain layer: Cloudflare
- Architecture: Static HTML / CSS / JavaScript
- Database: None
- User accounts: None
- Paid service / checkout: None

---

## 2. Core Strategy

PlasticsCalc will start as a focused injection-molding calculator site and later expand into broader plastics-processing categories.

Initial positioning:

> Practical, fast, free calculators and engineering references for injection molding and plastics processing.

The site should not become a generic calculator directory.

The priority is to build topical authority in a specialized manufacturing niche using:

- Practical calculators
- Engineering formulas
- Worked examples
- Material-specific references
- Process guides
- Strong internal linking
- Long-tail SEO pages

---

## 3. Initial Topic Priority

### Phase 1 — Injection Molding

Focus approximately 80% of early content and tools on injection molding.

Priority calculator groups:

#### Machine Sizing
- Clamp Tonnage Calculator
- Shot Size Calculator
- Shot Weight Calculator
- Shot Volume Calculator
- Injection Capacity Calculator
- Screw Volume Calculator
- Screw Stroke Calculator
- Projected Area Calculator
- Machine Utilization Calculator
- Injection Pressure Conversion Calculator

#### Process
- Injection Molding Cycle Time Calculator
- Cooling Time Calculator
- Fill Time Calculator
- Injection Time Calculator
- Holding Time Calculator
- Screw Recovery Time Calculator
- Residence Time Calculator
- Production Rate Calculator
- Parts Per Hour Calculator
- Parts Per Shift Calculator

#### Mold
- Cavity Count Calculator
- Runner Weight Calculator
- Runner Volume Calculator
- Sprue Volume Calculator
- Mold Shrinkage Calculator
- Draft Angle Calculator
- Cooling Channel Flow Calculator
- Cooling Water Requirement Calculator
- Mold Opening Stroke Calculator

#### Materials
- Resin Weight Calculator
- Volume-to-Weight Calculator
- Density Conversion Calculator
- Material Consumption Calculator
- Masterbatch Ratio Calculator
- Regrind Percentage Calculator
- Scrap Material Calculator
- Material Cost Calculator

#### Production
- OEE Calculator
- Yield Calculator
- Scrap Rate Calculator
- Downtime Calculator
- Machine Utilization Calculator
- Shift Production Calculator
- Annual Production Capacity Calculator
- Cycle Time Savings Calculator

#### Costing
- Injection Molding Part Cost Calculator
- Material Cost Per Part Calculator
- Machine Cost Per Part Calculator
- Labor Cost Calculator
- Energy Cost Per Part Calculator
- Mold Amortization Calculator
- Tooling Cost Per Part Calculator
- Break-even Quantity Calculator
- Scrap Cost Calculator

Do not create duplicate tools merely to inflate page count.

---

## 4. Long-Term Expansion

After injection molding has sufficient depth, expand in this order unless later research changes the priority:

1. Injection Molding
2. Plastic Materials
3. Extrusion
4. Blow Molding
5. Thermoforming
6. Production / Quality / Costing

The brand and URL structure should remain broad enough to support all of these categories.

---

## 5. Recommended Site Structure

```text
/
├─ index.html
├─ tools/
│  ├─ injection-molding/
│  ├─ extrusion/
│  ├─ blow-molding/
│  ├─ thermoforming/
│  ├─ materials/
│  └─ production/
├─ blog/
├─ assets/
│  ├─ css/
│  ├─ js/
│  └─ icons/
├─ partials/
│  ├─ header.html
│  └─ footer.html
├─ privacy.html
├─ robots.txt
├─ sitemap.xml
├─ llms.txt
├─ README.md
└─ handover.md
```

The exact structure may be adjusted during implementation, but URLs should remain simple, stable, and SEO-friendly.

---

## 6. Page Template Requirements

Every calculator page should ideally include:

1. Unique SEO title
2. Unique meta description
3. One clear H1
4. Short practical introduction
5. Calculator UI
6. Formula / calculation method
7. Input definitions and unit notes
8. Worked example
9. Result interpretation
10. Assumptions / limitations
11. FAQ
12. Related calculators
13. Relevant internal links
14. Disclaimer where appropriate

Calculator pages must provide useful content beyond the calculator UI itself.

---

## 7. Engineering Accuracy Rules

Accuracy is a critical project requirement.

Before publishing any calculator:

- Verify the formula using reputable engineering or manufacturer references.
- Confirm all unit conversions.
- Test normal, minimum, maximum, zero, and invalid inputs.
- Clearly state assumptions.
- Avoid pretending that simplified formulas replace machine-maker data, moldflow simulation, process validation, or professional engineering judgment.

Where appropriate, include wording similar to:

> Results are provided for estimating and educational purposes. Actual machine, mold, material, and process requirements may vary. Verify critical decisions using manufacturer data, validated process information, and qualified engineering review.

Do not copy proprietary tables or copyrighted reference content.

---

## 8. SEO Rules

### Required

- Static, crawlable HTML pages
- Unique titles and descriptions
- Clean canonical URLs
- Valid sitemap.xml
- Valid robots.txt
- llms.txt
- Internal links between related tools and articles
- Breadcrumbs where useful
- FAQ content only when genuinely useful
- Consistent headings
- Fast loading
- Mobile-friendly layout

### Avoid

- Mass-producing near-duplicate calculator pages
- Keyword stuffing
- Thin programmatic pages with only swapped material names
- Canonical changes without careful review
- JavaScript-only critical SEO content
- Broken internal links
- Orphan pages

Before making large SEO-wide changes, especially canonical or URL changes, record the reason in this file first.

---

## 9. Design Direction

The site should feel:

- Technical
- Clean
- Fast
- Professional
- Practical
- Trustworthy

Avoid unnecessary stock images.

Prefer:

- Simple icons
- Tables
- Formula blocks
- Input cards
- Result cards
- Technical diagrams only when they materially improve understanding

The project should remain usable without relying on image-heavy content.

---

## 10. Monetization Direction

Primary:

- Google AdSense after traffic and content quality are sufficient

Possible future secondary monetization:

- Relevant affiliate programs
- B2B software referrals
- Plastics-processing equipment / supplier partnerships
- Direct sponsorships

Do not compromise tool usefulness or trust for monetization.

Do not add intrusive ad placements during early development.

---

## 11. Development Workflow

At the start of every work session:

1. Read this entire `handover.md`.
2. Inspect repository status.
3. Review recent commits.
4. Confirm the current production/development state.
5. Continue from `NEXT ACTIONS`.

During work:

- Make logical, reviewable changes.
- Avoid unrelated refactors.
- Test changed calculators.
- Validate links and paths.
- Keep SEO metadata consistent.

At the end of every work session:

1. Update `CURRENT STATUS`.
2. Update `COMPLETED WORK`.
3. Update `OPEN ISSUES`.
4. Update `NEXT ACTIONS`.
5. Record important decisions.
6. Commit and push all intended changes.
7. Confirm the repository is left in a clear state.

---

## 12. CURRENT STATUS

### Project Status

- Domain selected: `plasticscalc.com`
- Project concept approved
- Repository planned: `plasticscalc`
- README prepared
- Handover document prepared
- Development has not yet been initialized in this handover baseline

### Initial Focus

Start with Plastic Injection Molding.

Do not immediately attempt hundreds of pages.

First establish:

- Core layout
- Reusable calculator architecture
- Navigation
- SEO page template
- 10–20 high-priority calculators
- Internal-link structure
- Accuracy-validation process

Then scale.

---

## 13. COMPLETED WORK

- [x] Niche research completed
- [x] Plastic Injection Molding / Plastics Processing selected
- [x] Domain selected: `plasticscalc.com`
- [x] Long-term expansion direction defined
- [x] Initial calculator categories defined
- [x] Repository name defined: `plasticscalc`
- [x] README.md baseline prepared
- [x] handover.md baseline prepared

---

## 14. NEXT ACTIONS

Recommended next sequence:

1. Create GitHub repository `plasticscalc`.
2. Initialize Git and project structure.
3. Add `README.md` and `handover.md`.
4. Create base HTML/CSS/JS architecture.
5. Create reusable header/footer partials.
6. Build homepage structure.
7. Define calculator-page reusable template.
8. Research and prioritize the first 20 calculators.
9. Verify formulas and trusted reference sources.
10. Implement the first 5 calculators.
11. Test desktop/mobile behavior.
12. Add robots.txt, sitemap.xml, llms.txt, and privacy page.
13. Configure GitHub Pages.
14. Connect `plasticscalc.com`.
15. Add Search Console and Analytics when deployment is live.

---

## 15. OPEN ISSUES

None yet.

Future issues should be recorded here with:

- Problem
- Affected files/pages
- Cause if known
- What has already been tried
- Recommended next step

---

## 16. IMPORTANT DECISIONS LOG

### Decision 001 — Niche

**Decision:** Build around Plastic Injection Molding first, but keep the brand broad enough for all plastics processing.

**Reason:** Injection molding has strong calculator depth, B2B commercial value, long-tail SEO potential, limited image dependency, and lower regulatory risk than drone/aviation niches.

### Decision 002 — Domain

**Decision:** Use `plasticscalc.com`.

**Reason:** Short, memorable, clearly related to plastics calculations, and broad enough for injection molding, extrusion, blow molding, thermoforming, materials, and production tools.

### Decision 003 — Architecture

**Decision:** Static HTML/CSS/JavaScript with GitHub Pages and no database.

**Reason:** Low maintenance, low hosting complexity, strong crawlability, easy deployment, and compatibility with the existing portfolio strategy.

### Decision 004 — Development Continuity

**Decision:** `handover.md` must be maintained continuously.

**Reason:** Development may move between sessions, devices, and AI coding agents. The repository itself must contain enough context to resume work safely.

---

## 17. SESSION LOG

Add new entries at the top.

### 2026-09-01 — Aggressive workflow discovery: Plastic Film & Flexible Packaging Test Data Reduction GO

#### Repository safety and baseline

- Actual repository: `C:\Users\song\Documents\ChatGPT\plasticscalc\canonical`; remote: `https://github.com/canghun13/plasticscalc.git`; branch: `main`.
- Start commit: `d7d9600fba14fb5ddae98ff694a480cce1405533`. Before work, local `HEAD`, `origin/main`, and `git ls-remote origin refs/heads/main` all matched this SHA and the working tree was clean.
- Pre-work inventory: 96 public HTML files, 95 indexable/self-canonical sitemap URLs, and 58 calculator pages/registry entries. No first-party GSC, GA4, or Bing export was present in the repository, so no traffic numbers were invented.
- Exclusion set applied before discovery: all implemented Mold Cooling/Thermal Control, Process Validation/Stability, Energy Measurement/Efficiency, Part Design/DFM, and Extrusion Setup/Line Balance decisions; the 39 recently reviewed families listed in the task (drying through shutdown/restart preservation); the nine existing-page upgrade ideas (runner-volume through masterbatch workflow); and all 50 previous extrusion, blow molding, thermoforming, recycling, pressure-decay, mold-RFQ, and mold-repair families. Film-production planning was excluded; laboratory reduction of measured film-test observations is a different user, workflow stage, input set, output, and next decision.

#### Broad discovery — 50 genuinely new workflow/search families

Abbreviations: `U/W` = target user and repeated workflow; `Q` = representative real query; `T` = likely tool types and independent depth; `O/S` = existing-site overlap and initial free-SERP state. Each row was counted by workflow/search intent, not by metric/US, forward/reverse, or presentation variants.

| # | Family | U/W | Q | T / depth / repeat reason | O/S | Verdict |
|---:|---|---|---|---|---|---|
| 1 | Thin-film tensile reduction | film QA; reduce each specimen/lot | `plastic film tensile strength calculator` | calculators for strength, elongation, section check, replicate summary; 4+; every lot/trial | none; standards/services dominate, interactive gap | GO |
| 2 | Film coefficient-of-friction QC | converting/packaging QA; reduce sled traces | `plastic film coefficient of friction calculator` | static/kinetic COF, trace interval, replicate comparator, direction record; 4+ | none; equipment vendors explain but do not cover workflow | GO |
| 3 | Flexible-package seal-strength normalization | packaging lab; normalize peel traces | `seal strength N 15 mm calculator` | peak/average normalization, width conversion, replicate/failure-mode comparator, window summary; 4+ | none; test-machine and standards pages dominate | GO |
| 4 | Film dart-impact group reduction | film lab; reduce each group series | `dart impact failure weight calculation plastic film` | successive-group, staircase, group validator, replicate/lot comparator; 4+ | none; method/equipment pages, little free interaction | GO |
| 5 | Film haze/transmittance reduction | optical QA; reduce instrument readings | `plastic film haze calculation T1 T2 T3 T4` | corrected haze, transmittance, reading validator, position summary; 4+ | none; formula/standard pages fragmented | GO |
| 6 | Bulk-plastic tensile specimen reduction | polymer lab; normalize tensile pulls | `plastic tensile stress elongation calculator` | stress/strain, modulus-window, yield/break, replicate summary; 4+ | adjacent to #1, not existing site; mixed generic calculators | HOLD |
| 7 | Plastic flexural-test reduction | polymer lab; process beam tests | `3 point bend flexural strength plastic calculator` | stress, strain, tangent modulus, span/specimen check; 4+ | none; generic beam tools miss plastics test basis | HOLD |
| 8 | Notched impact normalization | polymer QC; normalize Izod/Charpy breaks | `notched Izod impact strength calculator` | energy/width, residual ligament, notch check, replicate summary; 4+ | none; mostly services/equipment | HOLD |
| 9 | Melt-flow cutoff batch analysis | resin QC; weigh timed cuts | `melt flow index calculator cut weights` | MFR, MVR, density conversion, cut outlier/replicate review; 4+ | not extrusion output; isolated simple MFI tools exist | HOLD |
| 10 | Immersion density/specific-gravity QC | resin/part lab; reduce weighings | `ASTM D792 specific gravity calculator` | SG, density, liquid correction, replicate/bubble warning; 4+ | materials page only; service/quote SERP | GO |
| 11 | Ash/inorganic filler content | compound QC; reduce crucible masses | `plastic ash content calculator` | ash %, filler estimate, moisture/volatile split, replicate summary; 4+ | none; standards/services dominate | GO |
| 12 | DSC crystallinity reduction | polymer lab; integrate thermal results | `DSC percent crystallinity calculator` | single/multicomponent crystallinity, cold-crystallization correction, filler correction, replicate comparison; 4+ | none; one strong single calculator exists | GO |
| 13 | TGA staged mass-loss analysis | polymer lab; reduce temperature plateaus | `TGA mass loss calculation polymer filler` | moisture, polymer loss, residue, staged composition comparator; 4+ | none; analysis articles/software dominate | HOLD |
| 14 | Capillary-rheometer apparent flow reduction | rheology lab; reduce pressure/flow points | `capillary rheometer shear rate viscosity calculator` | apparent shear rate/stress/viscosity and corrections; 4+ | not molding viscosity curve; specialist software strong | HOLD |
| 15 | DMA viscoelastic reduction | materials lab; compare sweeps | `DMA storage loss modulus tan delta calculator` | tan delta, complex modulus, transition picker, normalized comparator; 4+ | none; instrument software dominates | HOLD |
| 16 | Vicat/HDT setup and result records | polymer QC; prepare load/geometry runs | `HDT load calculation specimen plastic` | stress/load, span geometry, temperature-rate schedule, replicate report; 4+ | not mold cooling; standards/services dominate | HOLD |
| 17 | Film tear-propagation normalization | film QA; reduce pendulum readings | `plastic film Elmendorf tear strength calculator` | force/thickness, direction comparison, pendulum-range check, replicate summary; 4+ | none; equipment pages dominate | HOLD |
| 18 | Accelerated thermal-aging planning | reliability lab; plan exposure equivalents | `polymer accelerated aging calculator Arrhenius` | equivalent time, acceleration factor, scenario comparator, schedule generator; 4+ | not post-mold conditioning; free single tools exist | GO |
| 19 | UV/weathering exposure-dose planning | polymer reliability; compare lamp cycles | `UV weathering exposure dose calculator plastic` | radiant dose, light/dark cycle, condensation share, schedule/coupon capacity; 4+ | none; equipment/articles, few planners | HOLD |
| 20 | Thermal-cycle chamber scheduling | reliability lab; size cycles and throughput | `thermal cycling chamber test time calculator` | cycle duration, ramp/dwell, total exposure, chamber capacity; 4+ | not mold thermal control; generic duration tools | HOLD |
| 21 | Chemical-immersion retention/uptake | polymer compatibility lab; weigh/measure coupons | `plastic chemical resistance weight change calculator` | mass/size change, property retention, surface-area normalization, replicate comparator; 4+ | none; lookup charts rather than reduction tools | GO |
| 22 | Environmental stress-crack load/time planning | polymer lab; set bent-strip/loading tests | `environmental stress cracking plastic test load calculator` | strain geometry, load/stress, failure-time survival, replicate summary; 4+ | none; standards/services dominate | HOLD |
| 23 | Polymer creep and time-temperature shift | design/reliability; normalize creep series | `plastic creep time temperature superposition calculator` | creep strain/compliance, shift factors, master-curve checks, scenario comparison; 4+ | none; CAE/research software strong | HOLD |
| 24 | OTR/WVTR test normalization | barrier lab; normalize measured transmission | `OTR WVTR calculator film area thickness` | rate, permeance, permeability, condition normalization, replicate summary; 4+ | none; several isolated calculators | GO |
| 25 | Multilayer barrier resistance | package engineer; combine layer properties | `multilayer film oxygen transmission rate calculator` | series resistance, layer contribution, sensitivity, target layer solver; 4+ | none; one vendor/Japanese calculator, limited interpretation | GO |
| 26 | Package oxygen/moisture ingress | package engineer; predict headspace/product exposure | `package oxygen ingress calculator OTR area` | steady ingress, initial headspace, shelf-life threshold, scenario comparator; 4+ | distinct from packaging handoff; spreadsheets/articles fragmented | GO |
| 27 | Desiccant sizing from measured barrier | package engineer; size moisture capacity | `desiccant amount calculator package WVTR` | ingress load, headspace load, capacity/derating, replacement interval; 4+ | none; vendor tools often product-specific | HOLD |
| 28 | Heat-seal window test-matrix analysis | flexible-packaging lab; map seal trials | `heat seal window calculator temperature dwell pressure` | matrix analyzer, threshold band, plateau selector, replicate comparator; 4+ | none; equipment/software and spreadsheets | GO |
| 29 | Shrink-film free-shrink/shrink-force QC | film lab; reduce directional specimens | `shrink film percent shrinkage calculator` | MD/TD shrink, force/stress, temperature comparator, lot summary; 4+ | not blown-film planning; simple percent calculators | HOLD |
| 30 | Film puncture/burst result normalization | packaging lab; normalize probe/burst data | `film puncture energy calculator` | peak force, energy, thickness/area normalization, replicate summary; 4+ | none; test-machine software dominates | HOLD |
| 31 | Plastic CNC trial feeds/speeds normalization | machinist; record each material/tool trial | `feeds and speeds calculator for plastics` | rpm, feed, chip load, MRR, heat-risk record; 4+ | none; strong generic machining calculators | GO |
| 32 | Vacuum hold-down workholding | plastics fabricator; size sheet hold force | `vacuum hold down force calculator sheet` | area/force, leakage margin, zone sizing, cut-release check; 4+ | none; generic vacuum calculators | HOLD |
| 33 | Machining thermal-expansion tolerance compensation | plastics machinist/inspector; compare temperatures | `plastic thermal expansion tolerance calculator` | dimensional shift, bilateral tolerance, soak scenario, inspection correction; 4+ | none; generic expansion calculators | HOLD |
| 34 | Plastic sheet cut/yield/kerf planning | fabricator; nest/cut repeated jobs | `plastic sheet cutting yield calculator kerf` | grid/nest yield, kerf, remnant, cost; 4+ | none; strong sheet optimizers often generic/SaaS | HOLD |
| 35 | Plastic stock weight planning | purchasing/fabrication; quote sheet/rod/tube | `plastic sheet rod tube weight calculator` | sheet/rod/tube weight, cut-list total, purchase pack; 4+ | materials weight adjacent; many free calculators | DROP |
| 36 | Acrylic/plastic line-bending geometry | sign/display shop; set bend line/heater | `acrylic line bending allowance calculator` | bend allowance/setback, heater position, developed length, multi-bend layout; 4+ | none; guides dominate, few tools | GO |
| 37 | Laser-cut plastics kerf/test-coupon planning | laser operator; calibrate new sheet/lot | `acrylic laser kerf compensation calculator` | kerf coupon, dimension offset, array generator, trial comparator; 4+ | none; machine-specific guidance | HOLD |
| 38 | Plastic drilling chip-load/peck planning | machinist; plan hole trial | `drilling acrylic plastic feed speed calculator` | rpm/feed/chip load, peck count, heat-clearance checklist; 4+ | none; machining sites cover most arithmetic | HOLD |
| 39 | Plastic tapping/thread-engagement planning | machinist/designer; set internal threads | `thread engagement calculator plastic tapped hole` | engagement, pilot diameter, torque screen, pullout estimate; 4+ | DFM adjacent but not molded feature screen; source/model risk | HOLD |
| 40 | Saw-cut tooth engagement and feed planning | plastics fabricator; select trial settings | `plastic sheet saw blade feed rate calculator` | tooth engagement, feed/tooth, cut time, heat-load record; 4+ | none; vendor articles, no coherent free cluster | HOLD |
| 41 | Plastic gloss measurement batch reduction | surface/film QA; summarize readings | `gloss measurement average uniformity calculator` | angle/replicate summary, range/CV, position map, lot comparator; 4+ | not molded color; generic statistics tools | HOLD |
| 42 | Surface-roughness profile reduction | machined/molded surface QA; summarize traces | `Ra Rq Rz calculator profile data` | Ra/Rq/Rz, cutoff segment, replicate comparator, CSV analyzer; 4+ | not defect mapping; metrology software strong | HOLD |
| 43 | Contact-angle/surface-energy reduction | bonding/printing lab; reduce droplets/liquids | `surface energy calculator contact angle Owens Wendt` | single-angle QC, two-liquid components, replicate/outlier, treatment comparator; 4+ | not plastic joining; scientific calculators fragmented | GO |
| 44 | Corona/plasma treatment energy dose | film converter; normalize power and web speed | `corona treatment watt density calculator` | W·min/m², electrode width/speed, lane allocation, scenario comparator; 4+ | not extrusion production balance; equipment vendors explain | GO |
| 45 | Plastic coating wet/dry thickness and coverage | coater; plan each batch/run | `wet film thickness dry film thickness solids calculator` | WFT/DFT, volume solids, area coverage, loss-adjusted quantity; 4+ | not molded marking; many generic coating calculators | HOLD |
| 46 | FDM extrusion/flow calibration | additive operator; calibrate printer/material | `3d printer flow calibration calculator` | wall measurement flow, E-steps ratio, line-width/volume, calibration log; 4+ | not industrial extrusion; strong free competitors | HOLD |
| 47 | Filament spool remaining/length planning | additive shop; plan jobs | `filament length weight remaining calculator` | length/mass, spool remainder, multi-job reserve, material/cost; 4+ | none; many free calculators | DROP |
| 48 | Print-farm capacity/job queue | additive-production lead; schedule jobs | `3d print farm capacity calculator` | machine-hours, batch allocation, failure/yield, due-date scenarios; 4+ | not molding scheduling; one capable free tool found | HOLD |
| 49 | Plastic pipe SDR/pressure design | piping engineer/installer; screen pipe geometry | `plastic pipe SDR pressure rating calculator` | SDR, wall/OD, hoop stress, derating, test pressure; 4+ | not tube extrusion drawdown; strong PPI/vendor tools | HOLD |
| 50 | Cellular-plastic apparent density/expansion | foam QA; reduce specimen and batch data | `foam apparent density expansion ratio calculator` | apparent/core density, expansion ratio, water uptake, compression recovery; 4+ | none; generic density tools/services | HOLD |

Broad outcome: 50/50 were outside the explicit reuse set. The first five are separate search families but combine naturally into one laboratory cluster; no production-film planning, extrusion balance, packaging-handoff, or existing injection-molding decision was relabeled.

#### Mid-list — strongest 12

| Rank | Candidate | Query variations and repeated intent | Independent tools | Actual/free competition and gap | Overlap / static feasibility |
|---:|---|---|---:|---|---|
| 1 | Film & flexible-packaging test data reduction | `film tensile strength calculator`, `film COF calculator`, `seal strength N/15 mm`, `T1 T2 T3 T4 haze`, `dart failure weight` | 5 strong | paid standards, labs, and equipment vendors; no reviewed free vendor-neutral five-test workflow | no overlap; simple deterministic JS |
| 2 | General polymer QC laboratory reduction | D792 density, MFI cut weights, ash %, flexural/impact normalization | 7+ | isolated calculators and quote funnels; still fragmented | no existing lab cluster; static, but broad method burden |
| 3 | Flexible-packaging barrier test & ingress planning | OTR/WVTR normalization, multilayer barrier, oxygen ingress, desiccant load | 5+ | Kitashikoku and simple WVTR tools cover slices | distinct from handoff; static with carefully bounded conditions |
| 4 | Polymer thermal-analysis reduction | DSC crystallinity, TGA loss, DMA modulus/tan delta, Vicat/HDT load | 5+ | ConductScience DSC tool plus instrument software | distinct from mold cooling; static arithmetic, method maintenance |
| 5 | Plastic CNC setup & workholding | plastics feeds/speeds, vacuum hold-down, CTE compensation, drilling/saw trials | 6+ | CNC Toolkit, EndMillCalc, generic vacuum/CTE tools are strong | new workflow; deterministic core but safe presets are empirical |
| 6 | Accelerated aging/environmental test planning | Arrhenius aging, UV dose, thermal cycles, chemical retention | 5+ | PackCalc covers aging; chamber vendors provide schedules | new; static scenarios, source-sensitive extrapolation |
| 7 | Plastic sheet fabrication planning | sheet yield, kerf, line bending, laser coupons, stock weight | 5+ | capable generic optimizers and weight calculators | new; static, but weak unified search identity |
| 8 | Polymer surface treatment/metrology | contact angle, surface energy, corona dose, gloss, roughness | 5+ | scientific calculators and equipment articles fragmented | new; static, needs clear instrument/method bounds |
| 9 | Additive-manufacturing production calibration | flow calibration, spool reserve, farm capacity, failure-adjusted scheduling | 5+ | mature free 3D-print tool ecosystem | new, static; weak SERP gap |
| 10 | Plastic pipe SDR/pressure screening | SDR, wall, hoop stress, derating, hydrotest planning | 5+ | PPI and pipe vendors offer authoritative tools | new; static, but competition/standards maintenance high |
| 11 | Cellular-plastic/foam physical-test reduction | apparent/core density, expansion, uptake, compression recovery | 4+ | services and generic formulas, few connected tools | new; static; demand map narrower |
| 12 | Optical/appearance test reduction | haze, transmittance, gloss, color-independent uniformity, surface maps | 4+ | instrument software and isolated formulas | molded-color exclusion respected; static, weaker coherence |

#### Deep-validation finalists, scoring, Gates, and why only one GO

Score components are Search/Long-tail (35), free-SERP gap (25), tool depth/repeat (20), commercial relevance (10), and static advantage (10).

| Finalist | Score | Component score | Core workflow / target user | Main query and meaningful long-tail intents | Competition and gap | Decision |
|---|---:|---|---|---|---|---|
| Film & flexible-packaging test data reduction | **87** | 30 / 22 / 18 / 7 / 10 | film, converter, and package labs reduce measured specimens/lots | `plastic film test calculator`; film tensile stress; film elongation; film COF; static vs kinetic COF; seal strength N/mm; seal strength N/15 mm; haze T1–T4; total transmittance; dart successive groups; dart 50% failure mass; film QC replicate comparison | ASTM pages are paid-method entry points; Fitco/COF Tester/Dart Drop Test are equipment or quote pages; no reviewed free five-test vendor-neutral workflow | **GO** |
| General polymer QC laboratory reduction | 84 | 31 / 17 / 18 / 8 / 10 | resin/part QC labs reduce routine property tests | `polymer test calculator`; D792 SG; density by immersion; melt-flow cut average; MFR/MVR; ash content; filler percentage; flexural strength; flexural modulus; Izod normalization; water absorption; chemical retention | Calculator Academy covers MFI; D792 and other SERPs are service funnels; tools remain fragmented, but the cluster spans too many apparatus/method identities | PASS gates, runner-up; higher maintenance and weaker single-workflow coherence |
| Flexible-packaging barrier test & ingress planning | 80 | 30 / 15 / 18 / 9 / 8 | package engineers connect measured barrier to package exposure | `package oxygen ingress calculator`; OTR normalization; WVTR normalization; permeance vs permeability; multilayer OTR; layer resistance; package area ingress; headspace oxygen; moisture ingress; desiccant sizing; shelf-life threshold; temperature/RH condition basis | Kitashikoku has a barrier calculator and Calculator Academy has WVTR; vendor models and spreadsheets cover slices | HOLD: deterministic accuracy gate fails for generalized condition conversion without validated material models |
| Polymer thermal-analysis data reduction | 75 | 24 / 19 / 16 / 7 / 9 | polymer labs reduce DSC/TGA/DMA/Vicat/HDT outputs | `polymer DSC calculator`; percent crystallinity; cold crystallization correction; filler correction; blend crystallinity; TGA mass loss; TGA residue/filler; DMA tan delta; complex modulus; glass-transition picker; HDT stress/load; Vicat load | ConductScience provides a usable DSC crystallinity calculator; instrument software dominates adjacent intents | HOLD: below aggressive score threshold; search identity and actionability are more instrument-specific |
| Plastic CNC setup & workholding | 72 | 34 / 7 / 17 / 8 / 6 | plastics machinists plan trials and workholding | `feeds speeds calculator plastics`; acrylic feed rate; chip load plastic; drilling plastic rpm; saw feed/tooth; vacuum hold force; sheet zone sizing; plastic CTE compensation; line-bend allowance; laser kerf offset; tapping engagement | CNC Toolkit and EndMillCalc provide strong generic calculation; many OEM/toolmaker charts exist | DROP: free gap weak and safe material/tool/machine presets are empirical, breaking deterministic-accuracy expectations |

Gate matrix (`P` pass, `F` fail). A Newness; B Demand; C independent depth; D SERP gap; E repeatability; F deterministic accuracy; G static feasibility; H distinctness; I coherence; J actionability; K maintenance; L independent-site reason.

| Finalist | A | B | C | D | E | F | G | H | I | J | K | L | Gate outcome |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|---|
| Film/flexible-packaging test reduction | P | P | P | P | P | P | P | P | P | P | P | P | all pass |
| General polymer QC lab reduction | P | P | P | P | P | P | P | P | P | P | P | P | all pass, but lower coherence/gap quality than winner |
| Packaging barrier/ingress | P | P | P | P | P | **F** | P | P | P | P | P | P | generalized environment/material conversion not reliably deterministic |
| Polymer thermal analysis | P | P | P | P | P | P | P | P | P | P | P | P | all pass, score only 75 |
| Plastic CNC setup/workholding | P | P | P | **F** | P | **F** | P | P | P | P | P | P | crowded calculators and empirical preset risk |

Independent-site reason:

- Film test reduction: one mobile, deterministic, vendor-neutral, no-login/no-upload bench for five separately searched lab reductions, with units, physical validation, interpretation, and method boundaries on every result.
- General polymer lab: useful spreadsheet replacement, but a visitor is less likely to treat density, melt flow, ash, flexure, and impact as one task session.
- Barrier/ingress: scenario recomputation is valuable, but material permeability and environmental conversion can invite false precision unless the user already owns validated data/models.
- Thermal analysis: transparent arithmetic is valuable, but users often already work inside instrument software and definitions vary by method and baseline treatment.
- CNC plastics: rapid scenario comparison is valuable, but existing machining calculators plus machine/tool/material documentation remain the safer setup source.

Pages actually opened during competition validation included [ASTM plastics standards](https://store.astm.org/products-services/standards-and-publications/standards/plastics-standards.html), [Fitco F88 testing page](https://www.fitcoindia.com/testing-solutions/astm-standards/astm-f88/), [COF Tester film application](https://www.coefficientoffrictiontester.co/applications/plastic-films), [Dart Drop Test equipment/method page](https://www.dartdroptest.com/impact-testing-machine/), [Calculator Academy MFI](https://calculator.academy/melt-flow-index-calculator/), [ConductScience DSC crystallinity](https://conductscience.com/tools/dsc-crystallinity-calculator), [Infinita Lab D792](https://infinitalab.com/services/astm-d792-plastic-density-specific-gravity-testing/), [Kitashikoku barrier calculator](https://www.kitashikoku-g.co.jp/products-services/calculator/barrier.html), [Calculator Academy WVTR](https://calculator.academy/water-vapor-transmission-rate-calculator/), [CNC Toolkit](https://www.cnctoolkit.com/), [EndMillCalc](https://endmillcalc.com/), [PackCalc accelerated aging](https://packcalc.com/tools/accelerated-aging-calculator), [PPI leak-test pressure calculator](https://www.plasticpipe.org/EnergyPipingSystems/EPSD-Leak-Test-Pressure-Calculator.aspx), and [MakerPrintTools print-farm capacity](https://makerprinttools.com/tools/production/print-farm-capacity-calculator/). Competitor calculations were not used as technical authority.

#### Selected cluster and final tool specification

Selected cluster: **Plastic Film & Flexible Packaging Test Data Reduction**, implemented as a hub plus five strong calculator pages. The tools reduce already measured data; they do not reproduce paid standards, select acceptance limits, or claim compliance.

| Tool / registry key | Type and target query | User question | Inputs | Deterministic logic | Outputs / next action | Repeat and independence |
|---|---|---|---|---|---|---|
| Plastic Film Tensile Strength & Elongation / `film-tensile-strength` | calculator; `plastic film tensile strength calculator` | what stress and elongation correspond to this specimen? | width mm, thickness µm, gauge mm, force N, extension mm | section = width × thickness; MPa = N/mm²; elongation = extension/gauge | MPa, %, section; compare valid same-basis replicates | every direction/lot; unique tensile specimen/decision |
| Plastic Film Coefficient of Friction / `film-coefficient-of-friction` | calculator; `plastic film coefficient of friction calculator` | what static/kinetic COF follows from sled forces? | sled g, peak N, sliding N | normal force = mass × 9.80665; force/normal | static and kinetic COF, normal force; review handling/surface pair | every surface/lot/treatment; unique friction trace |
| Flexible Package Seal Strength / `flexible-package-seal-strength` | calculator; `seal strength N 15 mm calculator` | what normalized peak/average strength follows from this peel? | width mm, peak N, average N | force/width and ×15 conversion; average cannot exceed peak | N/mm and N/15 mm; pair with failure mode | each seal condition/lot; unique peel normalization |
| Plastic Film Haze & Transmittance / `plastic-film-haze` | calculator; `film haze T1 T2 T3 T4 calculator` | what corrected haze/transmittance follows from readings? | T1–T4 same-scale readings | total = T2/T1; corrected diffuse = (T4−T3×total)/T1; haze = diffuse/total | haze %, total and diffuse transmittance; reject nonphysical readings | every position/lot; unique optical instrument reduction |
| Plastic Film Dart Impact Failure Weight / `dart-impact-failure-weight` | calculator/validator; `dart impact failure weight calculation` | what 50% mass follows from five successive groups? | lowest g, increment g, group size, five failure counts | whole/nondecreasing/bounded validation; `WF = WL − ΔW(S/100 − 0.5)` | estimated g, highest level, summed failure %; verify lab report | every group series; explicitly not staircase data |

Technical authorities and implementation boundaries:

- [ASTM D882](https://store.astm.org/d0882-18.html), [ASTM D1894](https://store.astm.org/standards/d1894), [ASTM F88/F88M](https://store.astm.org/f0088_f0088m-21.html), [ASTM D1003](https://store.astm.org/d1003-00.html), and [ASTM D1709](https://store.astm.org/d1709-16.html) anchor terminology and method identity. The current licensed edition and laboratory SOP govern specimens, apparatus, sequence, invalid tests, rounding, and reporting.
- No proprietary standard text or competitor JavaScript was copied. The pages publish only transparent arithmetic, input semantics, worked examples, interpretation, limitations, and verification guidance.
- Dart impact is intentionally the five-equal-group successive-group arithmetic screen. Staircase/up-and-down observations are rejected as unsupported by this page.

#### Implementation, URLs, and QA

- New URLs:
  - `https://plasticscalc.com/tools/film-testing/`
  - `https://plasticscalc.com/tools/film-testing/film-tensile-strength.html`
  - `https://plasticscalc.com/tools/film-testing/film-coefficient-of-friction.html`
  - `https://plasticscalc.com/tools/film-testing/flexible-package-seal-strength.html`
  - `https://plasticscalc.com/tools/film-testing/plastic-film-haze.html`
  - `https://plasticscalc.com/tools/film-testing/dart-impact-failure-weight.html`
- Added `assets/js/film-testing-calculators.js`, scoped generator `film-testing-pages.mjs`, and independent verification `film-testing-calculator-tests.mjs`. Internal discovery links were added only at marked insertions on Home, Tool Index, and Materials. Global navigation, desktop header, shared mobile menu logic, global layout CSS, footer, consent code, and owner badge markup were not modified.
- Every calculator page contains Formula and method, Inputs and units, Worked example, When to use it, How to interpret the result, Assumptions and limitations, Validation guidance, FAQ, Sources, canonical, OG, H1, and JSON-LD.
- Independent fixtures: 15 numerical fixtures (three per tool) plus three explicit invalid-state fixtures passed. Default worked examples are independently asserted against registry output.
- Full automated regression passed: calculator core (33), 63-page registry/page parity, calculator UI, consent, content value, DFM (12), energy (12), extrusion (18), film-testing (15+3), markup across 102 HTML files, masterbatch (7), mobile header across 102 files, pre-expansion audit, thermal (45), validation (32), validation contrast, all JS/MJS syntax, and `verify.mjs` (102 public, 101 indexable/sitemap, zero issues).
- Browser QA used the Codex in-app browser against the local HTTP build. New pages: 6 × 6 viewports (390, 768, 900, 1024, 1280, 1440) = 36. Existing regression: 12 pages × 3 viewports (390, 1024, 1440) = 36. Total = **72 page-viewports**. Existing sample: Home, Tool Index, Injection hub, Extrusion hub, Materials hub, four existing calculators, Masterbatch, About, and Contact.
- All 72 checks reported zero horizontal overflow, header/H1 overlap, main/footer overlap, calculator-panel overlap, clipped monitored text, off-viewport inputs/buttons, and broken images. Browser console warnings/errors: zero.
- Real calculator interaction: all five tools passed default, modified input/recalculate, Reset, invalid input, and boundary input, for 25 explicit states. Modified expected results were 50 MPa, 0.25 static COF, 7.2 N/15 mm, 10% haze, and 70 g. Boundary results stayed finite/valid; invalid inputs showed `Check inputs` and a visible alert.
- Six full-page 390px screenshots were opened and visually inspected. Long H1s/labels wrap, units remain adjacent and readable, buttons remain full-width/usable, the result panel follows inputs, method/decision/source blocks remain legible, and the footer is intact. A computed-contrast audit initially found 3.50:1 white text on the orange Calculate button; a film-page-scoped dark text fix raised the normal-state minimum to **4.51:1** without changing global CSS. Production interaction then exposed a 2.88:1 dark-text/dark-orange hover state; a scoped hover/focus rule restored light text and measured **5.49:1**. Final normal/hover monitored minimum is 4.51:1; other ratios are unit 6.06, source link 7.13, help/method 13.05, result detail 13.88, and label/result number 16.36.
- Shared-component preservation: homepage owner suffix remained 6 links/6 images/one `data-kittylaunch-badge`; its exact suffix SHA-256 before generation was `957B86CBECD60D6D2FE57A7F2D203007B274E7007CACB059A129E2FD854E1521` and remains unchanged. Fresh 390px navigation showed hidden menu → MENU open (`aria-expanded=true`) → Escape close. Consent remains intentionally suppressed on localhost and its separate regression suite passed.
- Post-work inventory: **102 public HTML**, **101 indexable/sitemap URLs**, **63 calculator pages/registry entries**.
- Quality risk: **HIGH — none introduced. MEDIUM —** current paid standard editions and each laboratory SOP must still control specimen validity, apparatus, method choice, significant figures, and conformance; the D1709 successive-group screen must not be used for staircase data; no first-party query/traffic export was available, so demand confidence is qualitative SERP/workflow evidence rather than claimed volume.
- Release and production verification: implementation commit `6be00c7efe76f5b2e4261fbdd912760c94eda1df` deployed successfully in Pages run [33456867101](https://github.com/canghun13/plasticscalc/actions/runs/33456867101). Production QA found and corrected the hover-only contrast issue in commit `34539d647e27d7eaf47a68f0bff24cca77cd4fd8`; Pages run [33457130744](https://github.com/canghun13/plasticscalc/actions/runs/33457130744) completed successfully. At the final code deployment, the live 390px hub showed all five tool links, intact mobile menu/footer/consent, zero overflow and broken images. Live Haze recalculated from 3.848% to 10%; live Dart recalculated 140→144 g and Reset restored 140 g. Final hover contrast was 5.49:1, and production console warnings/errors, overflow, overlap, clipping, and broken images were all zero. The post-deployment handover commit is documentation-only; production functionality is represented by `34539d6`.

### 2026-08-26 — Aggressive workflow discovery: Plastic Extrusion Setup & Line Balance GO

- Repository preparation: canonical clone `C:\Users\song\Documents\ChatGPT\plasticscalc\canonical`; remote `https://github.com/canghun13/plasticscalc`; branch `main`; clean start at `bf5e130202ee15ac89872482f0765c7753608944`. `git ls-remote origin refs/heads/main`, `git fetch origin main`, and safe `git pull --ff-only` confirmed local `HEAD = origin/main = remote main` before edits.
- Starting inventory: **89 public HTML**, **88 indexable/sitemap URLs**, **52 registered calculators/tools**. No GSC, GA4 landing-page, Bing, keyword, ranking, or traffic export was present, so no search-volume number or first-party performance claim was invented.
- Source-of-truth review: latest handover was read before discovery. The full generator remains unsafe for the owner-managed homepage directory-badge suffix and was not run. `extrusion-pages.mjs` is scoped to new pages, three exact contextual insertions, and sitemap additions; it does not regenerate owner-managed page suffixes.

#### Recent exclusion set

- Implemented clusters excluded: Mold Cooling & Thermal Control; Process Validation & Stability; Energy Measurement & Efficiency; Part Design & DFM Feature Screening.
- Existing/recently upgraded decisions excluded: Runner Volume/Weight, Sprue Volume, Clamp Tonnage, Cycle Time, Shot Size/Volume, OEE/production output, Residence Time (injection molding), Material Cost, Mold Amortization, Masterbatch Dosage, regrind blending, resin purchase planning, machine cost, and break-even volume.
- Recent discovery/HOLD/REJECT/NO-GO families excluded: Material Drying/Moisture; Pressure/Transfer/Intensification; Runner/Gate Flow; SPC/Process Capability; Venting/Air Trap; Screw/Barrel/NRV maintenance; Mold PM; Robot/EOAT; Purge/Changeover; Production Campaign Scheduling; Regrind/Granulator Operations; Material Conveying/Hopper Logistics; Insert Molding; Hydraulic Leakage; Mold Steel/Surface Capability; Prototype/Bridge Route; Dimensional Inspection/Conditioning; Plastic Joining; Resin Substitution; Molded Marking; Hot Runner Compatibility; Ejection Planning; Post-Mold Conditioning; Pneumatic Accessories; Packaging Handoff; Hot-Runner Electrical Diagnostics; Defect Troubleshooting; Setup Sheet/Change Handoff; Nozzle-Sprue Interface; Molded Color Measurement; Mold Transfer Documentation; Shift Handoff/Production Closeout; Utility Connection Readiness; In-Mold Sensor Selection; Cavity Defect Mapping; First Article Reporting; Material Lot Genealogy; Mold Handling/Lifting; Shutdown/Restart Handoff.

#### Broad discovery — 50 genuinely new workflow/search families

Notation: `user | workflow | representative query | likely tools | depth | duplicate risk | competition | first verdict`.

1. General extrusion line mass-flow balance — process engineer | reconcile extruder and take-off | `extrusion throughput line speed calculator` | calculator/analyzer | 6 | low | medium | advance.
2. Timed extruder output testing — technician | weigh stable discharge | `extruder output test kg per hour` | calculator/record checker | 4 | low | low-medium | advance.
3. Pipe extrusion mass-per-length planning — pipe producer | geometry to kg/m and kg/h | `pipe extrusion output line speed calculator` | calculator/planner | 5 | low | medium | advance.
4. Tube extrusion die drawdown — tooling/process engineer | die/tip to final tube | `tube extrusion drawdown ratio calculator` | calculator/comparator | 4 | low | medium-high | advance inside extrusion.
5. Profile extrusion section/output planning — profile producer | CAD area to output | `profile extrusion output calculator` | calculator/planner | 4 | low | medium | advance inside extrusion.
6. Sheet extrusion gauge/output balance — sheet producer | width/gauge/speed to mass flow | `sheet extrusion throughput calculator` | calculator/analyzer | 4 | low | high | advance inside extrusion.
7. Extruder screw peripheral-speed comparison — process engineer | normalize rpm across diameters | `extruder screw surface speed calculator` | calculator/comparator | 4 | low | low-medium | advance.
8. Extrusion system hold-up/residence exposure — process engineer | hold-up divided by stable flow | `extruder residence time calculator` | calculator/planner | 4 | medium (different process) | low-medium | advance.
9. Extrusion cooling-path layout — line designer | speed/time to trough path | `extrusion cooling tank length calculator` | planner/calculator | 4 | low | low-medium | advance.
10. Extrusion roll OD/length/weight — film converter | plan finished roll | `plastic film roll length diameter calculator` | calculator/planner | 5 | low | very high | reject saturation.
11. Extrusion gauge giveaway economics — production manager | compare target and actual gauge | `extrusion gauge variation material cost calculator` | analyzer/estimator | 4 | medium (cost) | medium | hold.
12. Coextrusion layer mass allocation — coex engineer | split layer percentages by mass/cost | `coextrusion layer ratio calculator` | calculator/comparator | 5 | low | medium-high | hold.
13. Screen-pack differential-pressure trend — operator | plan change from measured trend | `extrusion screen pack pressure change` | analyzer/planner | 3 | medium (pressure/changeover) | low | reject exclusion/weak static depth.
14. Strand pelletizer cut geometry/capacity — compounder | strand count/speed/pellet length | `strand pelletizer throughput calculator` | calculator/planner | 3 | low | low-medium | hold, depth short.
15. Blown-film BUR/layflat geometry — film operator | die/bubble/layflat relation | `blown film blow up ratio layflat calculator` | calculator/visualizer | 5 | low | high | mid-list.
16. Blown-film output/line-speed balance — film producer | gauge/layflat/speed/output | `blown film output calculator` | calculator/planner | 5 | low | high | mid-list.
17. Blown-film roll/reel planning — converter | footage/OD/weight | `blown film roll calculator` | calculator/planner | 4 | low | very high | combine then finalist review.
18. Blown-film coex layer recipe/cost — film engineer | layer split and blend | `multilayer blown film layer calculator` | planner/comparator | 5 | low | high | finalist review.
19. Cast-film chill-roll line balance — film producer | output/gauge/speed/chill width | `cast film line speed output calculator` | calculator/planner | 4 | low | medium-high | hold.
20. Wire/cable coating material usage — cable engineer | conductor/coating geometry to mass | `cable extrusion material consumption calculator` | calculator/estimator | 4 | low | medium | hold.
21. 3D-printer filament production drawdown — filament maker | die/filament diameter and speed | `filament extrusion drawdown calculator` | calculator/analyzer | 3 | low | noisy consumer SERP | reject search precision.
22. Twin-screw compounding scale comparison — compounder | specific output/SMEC/residence | `twin screw extrusion scale up calculator` | comparator/planner | 4 | low | medium | hold; torque/data complexity.
23. Pellet/strand cooling residence — compounder | bath length and strand speed | `strand pelletizing cooling length` | planner | 3 | low | low | merge with extrusion cooling.
24. Extrusion blow-molding parison/container mass — blow molder | parison length/profile to bottle mass | `blow molding parison weight calculator` | calculator/planner | 4 | low | medium | hold.
25. Extrusion blow-molding die/parison blow-up — blow molder | parison/mold geometry | `blow molding blow up ratio calculator` | calculator/checker | 4 | low | medium | hold.
26. Blow-molding air-volume/cycle capacity — production engineer | bottle volume/cavities/cycle/air | `blow molding compressed air consumption calculator` | calculator/planner | 4 | low | medium | hold; equipment-specific losses.
27. PET stretch-blow preform stretch ratios — package engineer | preform/bottle axial and hoop ratios | `PET stretch blow ratio calculator` | calculator/checker | 5 | low | high | mid-list.
28. PET bottle/preform weight planning — packaging buyer | bottle surface/wall to starting mass | `PET preform weight calculator` | calculator/estimator | 4 | low | high/vendor catalogue | mid-list.
29. Bottle leak-test line capacity — quality engineer | fill/stabilize/test/exhaust to stations | `bottle leak tester cycle time calculator` | planner | 3 | low | medium | merge with leak-test family.
30. Thermoforming draw-ratio screening — part designer | developed area/opening area | `thermoforming draw ratio calculator` | calculator/checker | 4 | low | high | mid-list.
31. Thermoforming sheet nesting/yield — estimator | cavities, pitch, edge trim, sheet usage | `thermoforming parts per sheet calculator` | planner/estimator | 5 | low | high/generic nesting | mid-list.
32. Thermoforming sheet mass and job cost — estimator | gauge/area/density/yield | `thermoforming sheet material cost calculator` | calculator/estimator | 5 | medium (material cost) | medium-high | mid-list.
33. Thermoforming heater dwell estimation — setup technician | material/thickness/heater condition | `thermoforming heating time calculator` | estimator | 3 | low | medium/vendor tool | finalist review but quality concern.
34. Thermoforming vacuum evacuation sizing — machine engineer | volume/pressure/time/flow | `thermoforming vacuum pump flow calculator` | calculator/planner | 4 | low | medium-high/generic vacuum | finalist review.
35. Thermoforming trim-scrap reconciliation — production manager | sheet input to good part/trim | `thermoforming trim scrap percentage calculator` | analyzer/estimator | 4 | medium (scrap) | low-medium | finalist review.
36. Rotational-molding powder charge/wall — rotomolder | surface area/density/wall to shot | `rotational molding shot weight calculator` | calculator | 3 | low | low-medium | mid-list.
37. Rotational-molding oven-arm capacity — planner | molds/arms/cycle to output | `rotational molding production capacity calculator` | planner | 3 | low | low | mid-list but empirical cycle.
38. Compression-molding charge weight — compression molder | cavity volume/density/loss | `compression molding charge weight calculator` | calculator | 3 | low | low | mid-list candidate, depth weak.
39. Compression press tonnage/pressure — process engineer | projected area × material pressure | `compression molding press tonnage calculator` | calculator/checker | 3 | medium (clamp) | low-medium | mid-list candidate, overlap risk.
40. Compression cure/output capacity — planner | cure/open/load steps to output | `compression molding cycle time calculator` | calculator/planner | 3 | medium (cycle/output) | low | reject depth/overlap.
41. Mechanical recycling delivered-to-dry mass balance — recycling operator | moisture/contamination/loss to flakes | `plastic recycling yield calculator` | calculator/analyzer | 6 | low | medium/vendor funnels | mid-list.
42. Recycling target-output feed procurement — buyer/planner | reverse from saleable output using measured yield | `plastic recycling input output calculator` | planner/estimator | 4 | low | medium | mid-list.
43. Recycling line stage bottleneck/capacity — plant engineer | stage capacities/utilization | `plastic recycling line capacity calculator` | analyzer/planner | 5 | low | medium/vendor selectors | mid-list.
44. Recycling cost per saleable kilogram — owner/estimator | feed, utilities, labor, yield | `plastic recycling cost per kg calculator` | estimator/comparator | 5 | medium (cost) | medium | mid-list.
45. Physical recycled-content batch formulation — compounder | virgin/recycled/additive masses | `recycled content batch calculator plastic` | calculator/planner | 5 | low | low-medium | mid-list.
46. Loss-adjusted recycled-content reconciliation — sustainability/production | input claim versus output after loss | `recycled content mass balance calculator` | analyzer/planner | 5 | low | medium/standards | mid-list.
47. Recycled-plastic chain-of-custody allocation — sustainability manager | credit/allocation ledger | `plastic mass balance allocation calculator` | planner/generator | 5 | low | low tools, high standards | mid-list.
48. Molded-part pressure-decay leak-test setup — quality engineer | part volume/leak rate/test time/decay | `plastic part pressure decay leak rate calculator` | calculator/planner | 3 | low | high OEM calculators | mid-list.
49. Injection mold RFQ normalization — sourcing engineer/tooling buyer | align revision/scope/steel/trials/terms | `compare injection mold quotes checklist tool` | checker/comparator/generator | 4 | medium (commercial) | medium/vendor checklists/SaaS | mid-list.
50. Mold repair-versus-replace economics — tooling manager | downtime/repair life/new tool/quality risk | `mold repair vs replace cost calculator` | comparator/estimator | 3 | medium (PM/tooling cost) | low | reject exclusion and non-deterministic risk.

#### Mid-list 10 — actual long-tail/SERP review

| Candidate | Representative real queries | Opened competition and coverage | Natural strong tools | Mid-list verdict |
|---|---|---|---:|---|
| Extrusion production setup & line balance | `extrusion throughput line speed calculator`; `extruder output test kg per hour`; `extruder screw surface speed calculator`; `extruder residence time calculator`; `extrusion cooling tank length calculator` | [GaugeAdvisor throughput](https://gaugeadvisor.com/tools-extrusion-throughput-line-speed-calculator/) covers geometry/output; [PlastikCity rpm](https://www.plastikcity.co.uk/knowledge-base/industry-calculators/optimum-screw-rpm-calculator) covers one speed relation; [extrucal](https://extrucal.readthedocs.io/en/latest/) is a Python package; free workflow remains fragmented | 6 | **Finalist / strongest gap** |
| Blown-film geometry & roll planning | `blown film blow up ratio layflat calculator`; `blown film output calculator`; `blown film roll diameter calculator`; `multilayer blown film calculator` | [PolyApp](https://polyapp.ca/) supplies seven packaging tools; [Techflow Film Calculator](https://www.techflowdesign.com/index.php/film-calculator/) covers BUR, drawdown, output, roll and multilayer cost in one tool | 5 | Finalist; strong demand, weak gap |
| Thermoforming sheet yield & forming setup | `thermoforming draw ratio calculator`; `thermoforming heating time calculator`; `thermoforming vacuum pump flow calculator`; `thermoforming trim scrap calculator` | [Mesoforming draw ratio](https://mesoforming.com/thermoforming-draw-ratio-calculator/), heating and vacuum tools cover key setup steps; generic nesting tools are abundant | 6 nominal | Finalist; deterministic-quality concern |
| Pipe/tube extrusion tooling & output | `pipe extrusion output line speed calculator`; `tube extrusion drawdown ratio calculator`; `profile extrusion output calculator`; `pipe cooling tank length` | [Rubicon hose calculator](https://www.rubicon-halle.de/en/service/calculator/hoses), [Guill drawdown visualizer](https://guill.com/resource/calculators/ddvis/), GaugeAdvisor | 5 | Strong but subsumed by broader extrusion finalist; not a separate finalist |
| Mechanical recycling line mass balance & economics | `plastic recycling yield calculator`; `PET washing line output calculator`; `plastic recycling cost per kg calculator`; `recycling line bottleneck capacity` | [Boxin recycling yield](https://www.boxinpm.com/solutions/industrial-plastic-recycling-output-calculator-pet-hdpe-film.html) and multiple 2026 vendor capacity/ROI funnels use vendor-assumed efficiencies | 6 | Finalist; feed variability and vendor coverage weaken gap |
| Recycled-content batch & chain-of-custody planning | `recycled content batch calculator plastic`; `recycled content mass balance calculator`; `mass balance allocation recycled plastic` | [CalcZero physical content](https://calczero.com/manufacturing/manufacturing-recycled-content-calculator.html); EPA ReCon focuses GHG; OECD/RecyClass describe changing accounting boundaries | 5 nominal | Finalist; certification/maintenance boundary |
| Rotational-molding charge & capacity | `rotational molding shot weight calculator`; `rotomolding wall thickness shot weight`; `rotational molding production capacity calculator` | [Discebo wall/charge calculator](https://discebo.com/uddannelser/plastmager/beregnere/rotationsstoebning-godstykkelse); ARM guidance; Solvay states cycle must be experimental | 2–3 | Reject: only charge arithmetic is strong |
| PET stretch-blow preform/bottle planning | `PET stretch ratio calculator`; `PET preform weight calculator`; `preform bottle compatibility calculator` | [Delta El Nile Preform Engineering](https://www.deltaelnile.com/en/preform-engineering.html) offers 11 tools, drawing upload, catalogue match, stretch and savings | 5 | Reject: a strong free/vendor workflow already dominates |
| Injection mold RFQ/quote normalization | `injection molding RFQ template`; `compare injection mold quotes`; `injection mold cost estimator free` | [Topworks RFQ template](https://www.plasticmoulds.net/injection-molding-rfq-template), [A-Mold 15-point comparison](https://www.a-mold.com/how-to-compare-injection-mold-quotes), MoldEngine/Jiga/Xometry quoting flows | 4 nominal | Reject: mostly checklist/generator; price logic needs proprietary data |
| Molded-part pressure-decay leak-test planning | `plastic part pressure decay leak rate calculator`; `bottle leak test cycle time`; `pressure decay reject level calculator` | [LeakMaster](https://www.leakmasterusa.com/tools/leak-rate-calculator), [Cincinnati Test Systems](https://www.cincinnati-test.com/leak-rate-calculator), COSMO and Uson already solve leak rate/time/volume | 2–3 | Reject: strong free substitutes and application-specific acceptance criteria |

External-demand signals included repeated query variants, supplier/OEM guides, association references, diverse calculator intent, and recurring practitioner questions. No monthly-search number is claimed. Primary evidence for the selected cluster includes [SPE output testing](https://extrusion.4spe.org/wp-content/uploads/2019/01/EH-V22-3-H.pdf), [SPE sheet-line flow rate](https://extrusion.4spe.org/wp-content/uploads/2019/01/Vol25-03-09-Estimating-flow-rate-of-a-continuous-sheet-line-SPE-Extrusion-Division-1-0-Wiki.pdf), [SPE line planning](https://extrusion.4spe.org/wp-content/uploads/2019/01/Vol22-03-01-Planning-the-Extrusion-Line-SPE-Extrusion-Division-1-0-Wiki.pdf), [Thermo Fisher residence-time work](https://documents.thermofisher.com/TFS-Assets/CAD/Application-Notes/LR71-e-Investigating-Process-Parameter-Mechanism.pdf), [DuPont Surlyn extrusion guide](https://www.nevicolor.it/produkte/polymer-suchen/dupont/surlyn/documenti/surlyn-extrusion-guide.pdf), and [Eastman tubing/profile extrusion guide](https://www.eastman.com/content/dam/eastman/corporate/en/literature/s/spmbs1431.pdf).

#### Finalists 5 — scoring and gates

| Finalist | Search /40 | Monetization /30 | Gap /20 | Repeatability /10 | Total | Decision |
|---|---:|---:|---:|---:|---:|---|
| **Extrusion production setup & line balance** | 36 | 25 | 17 | 8 | **86** | **GO** |
| Thermoforming sheet yield & forming setup | 33 | 24 | 14 | 8 | **79** | HOLD |
| Blown-film geometry & roll planning | 35 | 25 | 10 | 8 | **78** | REJECT/HOLD |
| Mechanical recycling line mass balance & economics | 31 | 27 | 13 | 7 | **78** | HOLD |
| Recycled-content batch & chain-of-custody planning | 33 | 26 | 11 | 7 | **77** | HOLD |

| Gate | Extrusion | Thermoforming | Blown film | Recycling line | Recycled content |
|---|---|---|---|---|---|
| A Genuine Newness | PASS | PASS | PASS | PASS | PASS |
| B Search Demand | PASS | PASS | PASS | PASS | PASS |
| C ≥4 independent tools | PASS (6) | PASS nominal (6) | PASS (5) | PASS (6) | PASS nominal (5) |
| D Competitive Gap | PASS — fragmented single-step tools | PASS, narrower | **FAIL — Techflow/PolyApp cover workflow** | **FAIL — fast-growing vendor calculators cover core yield/capacity** | PASS, but narrow |
| E Distinct from PlasticsCalc | PASS | PASS | PASS | PASS | PASS |
| F Deterministic Quality | PASS — measured/geometry inputs, no universal thresholds | **FAIL — heating/forming quality needs material/machine empirical models** | PASS for arithmetic | PASS only with measured user efficiencies | **FAIL — claim allocation depends on scheme/regulation** |
| G Static Feasibility | PASS | PASS | PASS | PASS | PASS |
| H Low Maintenance | PASS | PASS for geometry, weaker for presets | PASS | PASS if no presets | **FAIL — standards and policy evolve** |
| I Cluster Coherence | PASS | PASS | PASS | PASS | PASS |
| J Actionability | PASS | PASS | PASS | PASS | PASS |

- Why users visit PlasticsCalc for the GO: vendor-neutral, no login or CAD upload, mobile-ready immediate calculations, transparent formula and basis, and six sequential but independent decisions. GaugeAdvisor solves geometry-to-output; PlastikCity solves a speed relation; extrucal requires Python. None of those free substitutes connects an actual timed output measurement to net product demand, screw kinematics, hold-up exposure, tube tooling geometry, and cooling-space planning.
- Why 76–79 finalists did not receive an aggressive GO: each missed at least one hard gate. Thermoforming could only reach six pages by including empirical heating/vacuum/forming assumptions; blown film already has strong free workflow-wide substitutes; recycling-line core output/capacity tools are rapidly filled by vendor funnels and rely heavily on feed-specific trial data; recycled-content allocation crosses evolving certification and regulatory boundaries.

#### Selected technical specification and implementation

Selected cluster: **Plastic Extrusion Setup & Line Balance**. New pages are one natural hub plus six strong tools; no filler guide was created.

1. `extrusion-output-test` — Calculator; operator/process engineer; timed collected mass + interval + rpm; output = mass × 3,600/time and specific output = kg/h/rpm; outputs measured kg/h and normalized output; next decision is compare with line demand or investigate a documented change; repeated for stable output checks.
2. `extrusion-line-throughput` — Calculator/planner; line/process engineer; final net section + take-off speed + solid density; output = area × speed × density × 0.06; outputs required net kg/h and kg/m; next decision is equipment/downstream capacity and separately applied yield; independent because it predicts product demand rather than measuring extruder supply.
3. `extrusion-screw-surface-speed` — Calculator/comparator; process/scale-up engineer; screw OD + rpm; speed = πD × rpm; outputs m/min and rev/s; next decision is compare operating points with OEM, torque, temperature and specific-output evidence; independent kinematic comparison.
4. `extrusion-residence-time` — Calculator/planner; process/material engineer; measured total system hold-up + stable output; mean = hold-up/output × 60; outputs mean minutes and hold-up equivalents/hour; next decision is tracer study or material exposure review; explicitly not RTD/first-out/last-out.
5. `extrusion-drawdown-ratio` — Calculator; tube tooling/process engineer; die OD, tip OD, finished tube OD/ID; DDR = annular die area / annular product area; outputs ratio and both areas; next decision is material-specific tooling/trial review; no universal acceptable range.
6. `extrusion-cooling-length` — Planner/calculator; line designer/process engineer; take-off speed + trial/supplier-supported cooling time + usable straight path; path = speed × seconds/60; outputs required path and idealized pass count; next decision is add path, change validated cooling method, or reduce speed; tool does not invent cooling time.

- New files/pages: `tools/extrusion/index.html`; six `tools/extrusion/extrusion-*.html` tools; `assets/js/extrusion-calculators.js`; `extrusion-calculator-tests.mjs`; scoped `extrusion-pages.mjs`.
- Registry keys: `extrusion-output-test`, `extrusion-line-throughput`, `extrusion-screw-surface-speed`, `extrusion-residence-time`, `extrusion-drawdown-ratio`, `extrusion-cooling-length`.
- Internal links: one homepage section, one Tool Index section, one density-specific Materials Hub section, the new hub workflow map, and contextual cross-links among new tools. No mechanical Injection Molding Hub link was added because the process intent is distinct.
- SEO: unique titles/descriptions/canonicals/OG metadata/H1/breadcrumb/SoftwareApplication or WebPage JSON-LD plus seven sitemap URLs.
- Unsupported/limitations are explicit on every page: no equipment selection; no universal speed/drawdown/cooling/residence limit; no prediction of melt pressure, torque, shear, die swell, RTD, heat transfer, or product approval.

#### Verification and QA

- Independent fixtures: **18** total — three independently computed fixtures for each of six production calculations. Expected values are literal arithmetic in `extrusion-calculator-tests.mjs`; production functions do not generate expected values. Page/source/content contracts are also checked.
- All automated tests passed after implementation: `calculator-registry-tests.mjs` (58 pages/58 entries), `calculator-tests.mjs` (33), `calculator-ui-tests.mjs` (58), `consent-tests.mjs`, `content-value-tests.mjs`, DFM (12), Energy (12), Extrusion (18), markup (96 pages), Masterbatch (7), mobile header (96), pre-expansion audit, Thermal (45), Validation (32), contrast (14.77:1/13.76:1 table checks), new JS syntax, and `verify.mjs`.
- Final structural result: **96 public HTML**, **95 indexable/sitemap URLs**, **58 registered tools**; broken links 0; metadata/canonical/sitemap mismatch 0; malformed/anchor/duplicate-ID/encoding issues 0; registry/loader mismatch 0; JS syntax errors 0; default NaN/undefined/Infinity 0.
- Actual Browser QA: **78 page-viewports**. Every new page at 390/768/900/1024/1280/1440 = 42. Twelve existing representatives at 390/1024/1440 = 36: Homepage, Tool Index, Injection Molding Hub, Materials Hub, Cooling/Thermal Hub, Parts Per Hour, Material Cost, injection Residence Time, Process Validation Hub, Product Energy Intensity, Boss Design Checker, and Method/About.
- Responsive DOM/layout result: horizontal overflow 0; header/H1 overlap 0; detected clipped visible elements 0; footer and MENU present on every tested view. Seven full-page 390px screenshots were visually inspected; long H1s wrap cleanly, field labels/units remain attached, buttons are full-width and usable, result numbers are visible, cards and references remain readable, and footer content is not clipped.
- Actual interactions on all six tools: default, changed input, recalculate, Reset, blank, negative invalid, small positive boundary, and the drawdown contradictory geometry case. All produced the expected changed/restore/error/finite state; no NaN/undefined/Infinity appeared.
- Computed contrast at 390px: result number 16.36:1; result detail 13.88:1; input label 16.36:1; helper/unit text 6.06:1. All exceed 4.5:1 for normal text. Result number font size was 32px and visible.
- Mobile MENU cache-bypass QA: closed `aria-expanded=false`/nav hidden; click opens `aria-expanded=true`/grid nav; second click restores closed state. The analytics consent dialog rendered, Decline removed it, and the choice persisted on navigation. Homepage owner-managed suffix still has six badge images including exactly one KittyLaunch badge. Footer, badges, and consent logic were not removed or reordered.
- Console: zero warning/error entries on each of seven new pages. No new overlay, clipping, overflow, or result readability defect was found.
- HIGH: none. MEDIUM: no first-party GSC/GA4/Bing search/landing-page exports; extrusion search opportunity therefore rests on observable multi-query SERP and engineering evidence rather than measured traffic.
- Release: implementation commit `a9011bbf546547cb042e50a5d777e06a4973123f` was pushed to `main`; local HEAD, `origin/main`, and `git ls-remote origin refs/heads/main` matched. GitHub Pages run [32936212661](https://github.com/canghun13/plasticscalc/actions/runs/32936212661) completed successfully for that exact SHA.
- Production spot-check: cache-bypassed `https://plasticscalc.com/tools/extrusion/` and `https://plasticscalc.com/tools/extrusion/extrusion-drawdown-ratio.html` returned the new titles/H1s and expected `2.857 :1` default result at 1024px and 390px. Overflow and console warnings/errors were 0; footer and responsive MENU were present. A full-page production 390px screenshot was visually inspected and the result, inputs, source blocks, related workflow, consent, and footer were readable.
- Operating readiness: **yes**. The cluster is deployed and may remain in normal operation. The final documentation commit that contains this release record is the immediate successor to `a9011bb` and is verified against remote after push.

### 2026-08-24 — Existing Masterbatch Dosage growth upgrade: GO and shipped basis-aware recipe workflow

- Repository and baseline: canonical clone `C:\Users\song\Documents\ChatGPT\plasticscalc\canonical`, remote `https://github.com/canghun13/plasticscalc.git`, branch `main`. The actual remote was fetched and applied with `git pull --ff-only`; work began from clean commit `76326de0602008d5d0cf78909c7ad06c554beea2`. Baseline and final inventory remain **89 public HTML files, 88 indexable pages / 88 sitemap URLs, and 52 registered tools**.
- Data availability: as of **2026-08-24**, no GSC Performance/Coverage export, GA4 landing-page export, Bing export, keyword report, or page-traffic export was present in the repository, supplied attachments, or retained project files. No impressions, clicks, rankings, CTR, sessions, or conversion behavior were inferred. Phase 1 therefore required observable current-page risk plus external engineering/market evidence, not speculative traffic claims.
- Exclusions: the 2026-08-20 Runner Volume, Clamp Tonnage, Cycle Time, Shot Size, and OEE candidates were not reopened. All recent GO clusters and HOLD/REJECT/NO-GO families in this log were excluded. The four new existing-asset candidates were Residence Time, Masterbatch Dosage, Material Cost Per Part, and Mold Amortization.
- Phase 1 scoring (Search/Growth 35 + User Value 25 + Evidence Strength 20 + Existing Asset Leverage 10 + Implementation Efficiency 10):

  | Existing-page candidate | Growth | User | Evidence | Leverage | Efficiency | Total | Gate result |
  | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
  | **Masterbatch Dosage: explicit basis, active-content mode, and both LDR conventions** | 27 | 25 | 18 | 10 | 9 | **89** | **U-A–U-E PASS / GO** |
  | Residence Time: rated-shot/barrel-factor estimator and guidance | 28 | 22 | 14 | 10 | 8 | **82** | U-E FAIL / OBSERVE |
  | Material Cost Per Part: broader conversion-cost composition | 27 | 21 | 14 | 10 | 8 | **80** | U-E FAIL / OBSERVE |
  | Mold Amortization: maintenance timing and volume scenarios | 24 | 19 | 12 | 10 | 9 | **74** | U-E FAIL / OBSERVE |

- Hard gates for the selected upgrade: **U-A Evidence PASS** — the existing page itself warned that dosage may mean base resin or total blend while exposing only one base-resin formula; MOCOM requires exact dosage, compatible carrier and calibrated feeding, while Ampacet documents let-down ratios and concentration examples. **U-B User benefit PASS** — the change prevents a real recipe-definition error. **U-C Measurable PASS** — independent total-basis, base-basis, active-content and equivalent-definition fixtures are deterministic. **U-D Low regression risk PASS** — one registered calculator, its generated page, three existing hub cards, the scoped generator source and tests changed; URLs, count, CSS, global header/footer, badges, sitemap and loader did not. **U-E Better now than observe PASS** — unlike the other candidates, this was a reproduced mismatch between caution copy and executable behavior, so first-party traffic data was not needed to justify fixing it now.
- Current evidence reviewed: [MOCOM masterbatch guideline](https://www.mocom.eu/dam/jcr%3A9e0f2ef6-838d-4415-b660-d1247ea91f5b/MOCOM%20-%20Guideline%20Alcolor%20%26%20Alperform%20Masterbatches%20EN.pdf), [Ampacet let-down guidance](https://www.ampacet.com/faqs/designing-high-performance-pipe-compounds/), and the current [Allzone Masterbatch Let-Down Ratio Calculator](https://allzonetrading.ca/knowledge/polymer-plastics/tools/masterbatch-let-down-ratio-calculator). Competing Residence Time and cost calculators confirmed intent, but not a PlasticsCalc defect or a superior reason to modify those stable pages now.
- Phase 1 decision: **GO — Masterbatch Dosage & Let-Down Ratio Calculator, 89/100**. Phase 2 was not run, per the stop rule after a Phase 1 GO.
- Implementation: `assets/js/phase3-calculators.js` now supports (1) supplier dosage as percent of finished total blend, (2) supplier dosage added to base resin, and (3) target final active content from masterbatch active concentration. Every valid result reports masterbatch, base resin, total batch, total-blend percentage, base-addition percentage, total-to-masterbatch ratio, and base-to-masterbatch ratio. Mode-specific fields are hidden and disabled, the mass label follows the basis, reset restores the total-blend default, and blank/zero/out-of-range inputs produce field-specific accessible errors. The stable URL is unchanged.
- Content and generator: `phase3-pages.mjs` contains the three formulas, basis instruction, worked example, MOCOM/Ampacet sources, limitation, and a safe `--only=<tool>` generator mode so one Phase 3 page can be regenerated without rewriting hubs, guides, sitemap, or owner-managed suffixes. `tools/injection-molding/masterbatch-dosage.html` has unique matching title/H1/metadata and the documented 200 kg at 2% example. Existing Tool Index, Injection Molding hub and Materials hub cards were updated; no global CSS or shared footer/navigation markup changed.
- Independent fixtures: `masterbatch-dosage-tests.mjs` covers seven recipes across all three modes, decimals, equivalent total/base definitions, unit/detail contracts, mode visibility, formulas, worked example and sources. `calculator-tests.mjs` also contains production-registry regressions for all three modes.
- Final automated verification: all **15** test files passed after the last code change. `verify.mjs` reported 89 HTML, 88 indexable, 89 unique titles/canonicals, 88 sitemap URLs and zero issues; markup 89/89; mobile header 89/89; registry 52/52; calculator UI 52/52; legacy/Phase 3 registry 33; masterbatch fixtures 7; thermal 45; validation 32; validation contrast; energy 12; DFM 12; consent; content value; and pre-expansion audit. Changed JavaScript/generator files passed `node --check`; `git diff --check` passed.
- Real browser QA: the changed calculator passed **390, 768, 900, 1024, 1280, and 1440 px** at 900 px height with no horizontal overflow, clipping or hidden-field leakage; result contrast measured **16.36:1**. Total, base and active modes produced 15 kg, 4 kg/204 kg total, and 30 kg in changed-input tests; reset returned 4 kg; blank mass, 100% dosage and target equal to concentrate active content produced `Check inputs` plus the expected accessible field error. Mobile MENU open/close, consent display/dismiss, sources, formula, example, footer and labels were verified. Representative regression covered Home, Tool Index, Injection Molding hub, Materials hub, Regrind Blend, Resin Purchase Quantity, Material Cost, and Method at **390/1024/1440 px (24 page-viewports)** with zero failures; all three home checks retained exactly six primary tool cards.
- Remaining risk: **HIGH none**. **MEDIUM:** no first-party search/traffic export exists, so the growth score rests on durable intent and a proven usability/engineering defect rather than measured PlasticsCalc demand. Supplier terminology can still vary, which is why the UI requires an explicit basis and the page states that it does not select a dosage, approve compatibility, replace feeder calibration, or replace production trials. Operational readiness: ready for production after remote/deployment verification.

### 2026-08-20 — Existing-asset growth review: OBSERVE / NO-GO without first-party search evidence

- Repository and baseline: canonical clone `C:\Users\cangh\OneDrive\문서\plasticscalc-source`, remote `https://github.com/canghun13/plasticscalc`, clean `main` at start commit `917c8c3d27cabcb7b0fa6402c545471fb32751cf`. The session checked actual remote main with `git ls-remote`, fetched `origin/main`, and applied a safe `git pull --ff-only`; local `HEAD` and `origin/main` then matched. Baseline verification reported **89 public HTML files, 88 indexable pages / 88 sitemap URLs, and 52 registered tools**, with no metadata, canonical, internal-link, sitemap, registry, or loader issue.
- Data availability and date: as of **2026-08-20**, no Google Search Console Performance/Coverage export, GA4 landing-page export, Bing export, keyword report, or page-traffic export was present in the repository, current working directory, supplied attachments, or explicitly retained project files. The GA4 tracking ID in production code is not traffic evidence. No impressions, clicks, CTR, rank, sessions, or user behavior were inferred.
- Scope protection: the recent Mold Cooling & Thermal Control, Process Validation & Stability, Energy Measurement & Efficiency, and Part Design & DFM clusters were excluded. The 2026-08-20 new-workflow NO-GO candidates were not reopened. This review considered only established calculator assets and did not change titles, H1s, formulas, UI, CSS, internal links, registry, sitemap, or generated pages.
- Current SERP review opened the principal results rather than relying on result titles. Searches covered `injection molding runner volume calculator`, `injection molding clamp tonnage calculator`, `injection molding cycle time calculator`, `injection molding shot size calculator`, `plastic regrind percentage calculator`, `injection molding OEE calculator`, and exact-site variants for the inspected PlasticsCalc URLs. The general PlasticsCalc homepage appeared for a broad site query, but the inspected individual Runner Volume, Cycle Time, Clamp Tonnage, and Shot Size URLs were not surfaced as candidate-specific results in the reviewed result sets. This is a limited SERP observation, not an indexing diagnosis.
- Opened competitor evidence: [Pleasant Precision Runner Calculator](https://teamppi.com/runner-calculator/) supports multiple full-round and trapezoid segments plus sprue totals; [Calcimator Cycle Time Calculator](https://calcimator.com/calculators/manufacturing/cycle-time-molding) separates fill, pack, cooling, mold motion, ejection, and robot delay and reports cycles/hour and cycles/shift; [Mech Codex Clamp Tonnage](https://mechcodex.com/calculators/manufacturing/clamp-tonnage) exposes multiple sizing methods and machine screening; [MachiningCalc Shot Size](https://machiningcalc.com/en/shot-size) combines weight, melt volume, and throughput; and the [University of Tennessee MEP OEE Calculator](https://tmep.cis.tennessee.edu/oee-calculator) accepts raw shift evidence and exposes Availability, Performance, Quality, and the lowest driver. These pages demonstrate current tool intent and the possible utility gaps, but they do not establish that the corresponding PlasticsCalc page already has impressions or users.
- Shortlist and scoring (Search/Growth 35 + User Value 25 + Evidence Strength 20 + Existing Asset Leverage 10 + Implementation Efficiency 10):

  | Candidate existing-asset upgrade | Growth | User | Evidence | Leverage | Efficiency | Total |
  | --- | ---: | ---: | ---: | ---: | ---: | ---: |
  | Runner Volume: multiple circular/trapezoid segments and aggregate result | 28 | 23 | 11 | 10 | 7 | **79** |
  | Clamp Tonnage: improve press-screen result context without changing the established pressure formula | 29 | 21 | 10 | 10 | 8 | **78** |
  | Cycle Time: separate physical cycle events and expose non-overlapping output context | 27 | 22 | 10 | 10 | 8 | **77** |
  | Shot Size: connect complete-shot mass to melt-volume and injection-unit evidence more directly | 27 | 21 | 10 | 10 | 8 | **76** |
  | OEE Capacity: accept raw shift records and show A/P/Q loss-driver decomposition | 24 | 23 | 10 | 9 | 7 | **73** |

- Candidate evidence and risk:
  - **Runner Volume** has the clearest functional gap: PlasticsCalc explicitly calculates one circular runner diameter and one total length, while the opened competitor handles several runner sections, trapezoids, and a sprue total. The upgrade would be measurable through segment add/remove, profile formulas, aggregate volume, and unit tests. However, the result set does not prove that the existing page receives impressions, and implementing dynamic rows/profile modes would alter a stable Phase 3 calculator for a feature already supplied by a specialist competitor.
  - **Clamp Tonnage** has strong recurring calculator intent and recent shop-floor questions about projected area and pressure basis. PlasticsCalc already gives a cautious cavity-pressure calculation, links to projected area, and keeps fit checks separate. Competitors provide richer presets and press suggestions, but adopting generic material factors or universal utilization targets would weaken the current evidence boundary. With no page-level search data, the safer page is not clearly underperforming.
  - **Cycle Time** has clear calculator intent, and competitors expose additional events and throughput. PlasticsCalc already states the cycle-boundary problem and links to dedicated Cooling Time, Parts Per Hour, and Cavity Count tools. Adding plasticizing, robot, or delay fields without a proven landing query risks double-counting concurrent events and duplicating the existing workflow.
  - **Shot Size** is a repeated practical query and competitors combine shot mass, melt volume, barrel use, and throughput. PlasticsCalc deliberately separates Shot Size, Shot Volume, Injection Unit Utilization, Residence Time, and Resin Purchase Quantity so each input basis remains explicit. No first-party query family shows that users fail to follow that workflow, so collapsing those decisions now would be speculative.
  - **OEE Capacity** could provide more value by deriving A/P/Q from raw shift evidence rather than requiring precomputed percentages. The opened university tool confirms that user workflow, but the SERP is dominated by general manufacturing OEE tools, not injection-specific capacity pages, and there is no PlasticsCalc landing evidence. A dedicated raw-record redesign is larger than a low-risk content clarification.
- Hard Gates:

  | Candidate | A Evidence | B User benefit | C Measurable | D Low regression risk | E Better now than observe | Decision |
  | --- | --- | --- | --- | --- | --- | --- |
  | Runner Volume segments/profiles | PASS (SERP + observable page gap) | PASS | PASS | HOLD | **FAIL** | OBSERVE |
  | Clamp Tonnage decision support | PASS (SERP + observable competitor gap) | PASS | PASS | PASS | **FAIL** | OBSERVE |
  | Cycle Time event breakdown | PASS (SERP + observable result gap) | PASS | PASS | HOLD | **FAIL** | OBSERVE |
  | Shot Size workflow consolidation | PASS (SERP + observable workflow gap) | PASS | PASS | HOLD | **FAIL** | OBSERVE |
  | OEE raw-record decomposition | PASS (SERP + observable input gap) | PASS | PASS | HOLD | **FAIL** | OBSERVE |

- Final decision: **OBSERVE / NO-GO**. The highest candidate is Runner Volume multi-segment/profile support at **79/100**, below the approximate 80-point GO threshold. Its decisive failure is Gate E: without GSC/GA4 page-level evidence, no repeated PlasticsCalc query family, and no reproduced user-blocking defect, current SERP competition plus a possible feature gap is not enough to show that changing a correct stable tool is better now than observing. No score was rounded up.
- Next signals that can convert OBSERVE to GO: a GSC export showing repeated runner-volume/profile/segment queries or 10–30 position impressions to the existing Runner Volume URL; GA4 organic entrances followed by immediate exits or no related-tool continuation; user reports asking for trapezoid or multi-segment totals; or a reproducible calculator defect. For Clamp, Cycle, Shot, or OEE, require the same page-level query clustering or direct user evidence before changing stable formulas or workflow boundaries.
- Production changes: **0**. No production HTML, CSS, JavaScript, generator, calculator, formula, registry, loader, sitemap, metadata, navigation, analytics, footer, or owner-managed directory badge content changed. This handover entry is the only repository change for the session. Browser QA was not triggered because no production file or rendered component changed.
- Final automated checks: `verify.mjs` passed with 89 HTML / 88 indexable / 88 sitemap URLs and zero issues. All 13 existing test files passed: registry 52/52, legacy calculators 33, calculator UI 52 pages, consent, content value, DFM 12 cases, energy 12 cases, markup 89 pages, mobile header 89 pages, pre-expansion audit, thermal 45 cases, validation 32 cases, and validation contrast. Every repository JavaScript file passed `node --check`, and `git diff --check` passed.
- Remaining risk: **HIGH none**. **MEDIUM:** there is no first-party GSC/GA4 export to prioritize existing pages, and reviewed search results did not surface the inspected individual calculator URLs. These are evidence/observation gaps, not confirmed technical or indexing defects. PlasticsCalc remains operationally ready on the unchanged production baseline.

### 2026-08-20 — New-workflow discovery: NO-GO after hot-runner electrical diagnostic review

- Repository and baseline: canonical clone `C:\Users\song\Documents\ChatGPT\plasticscalc\canonical`, remote `https://github.com/canghun13/plasticscalc.git`, clean `main` at start commit `eaa5e178c90ad32327971549ecfeafc8edd0af4f` after `git ls-remote`, `git fetch origin main`, and a safe `git pull --ff-only`. Local `HEAD`, `origin/main`, and actual remote main matched before discovery. Baseline verification reported **89 public HTML files, 88 indexable pages / 88 sitemap URLs, and 52 registered tools**, with no metadata, canonical, link, or sitemap issue.
- Recent exclusion list was established before searching. Implemented clusters excluded: Mold Cooling & Thermal Control; Process Validation & Stability; Energy Measurement & Efficiency; Injection Molding Part Design & DFM Feature Screening. Previously reviewed families excluded in full: Material Drying/Moisture; Machine Pressure/Process Transfer/Intensification; Runner/Gate Flow; Process Capability/SPC; Mold Venting/Air Traps; Screw/Barrel/NRV Condition; Mold PM; Robot/EOAT; Purge/Changeover; Production Campaign Scheduling; Granulator/Regrind Operations; Material Conveying/Hopper Logistics; Insert Molding; Hydraulic Leakage Economics; Mold Steel/Surface Capability; Prototype/Bridge Route; Dimensional Inspection/Conditioning; Plastic Joining/Secondary Assembly; Resin Substitution; Molded Marking; Hot-Runner Compatibility; Ejection Planning; Post-Mold Conditioning; Pneumatic Accessory Planning; and Packaging Handoff. Alias candidates and workflows with the same user decision were not reconsidered.
- Broad discovery produced **13 genuinely different candidate families** from new shop-floor actions rather than recent formula neighbors:
  1. **Molding-defect symptom-to-next-check troubleshooting** — process technician; classify an observed short shot/flash/sink/burn pattern and choose the next controlled check; representative query `injection molding short shot troubleshooting tool`; Troubleshooter; potentially 5–8 defect-specific tools; low formula overlap but some validation/DFM/venting adjacency.
  2. **Hot-runner electrical commissioning and zone diagnostics** — tooling or qualified electrical technician; interpret de-energized heater/thermocouple measurements, verify zone mapping, and screen controller loading; `hot runner heater resistance thermocouple troubleshooting`; Checker/Analyzer/Planner; 4–5 possible tools; distinct from the previously rejected component-compatibility/selection workflow, but adjacent to general mold maintenance.
  3. **Nozzle-to-sprue interface setup** — setup technician; check radius, orifice, alignment evidence, and release-risk inputs before startup; `injection molding nozzle tip radius sprue bushing compatibility`; Compatibility checker; only 1–3 credible tools; overlaps existing runner/sprue and DFM context.
  4. **Approved setup-sheet and process-change handoff** — process technician/shift lead; capture the released machine/mold/material state and subsequent changes; `injection molding process setup sheet template`; local Generator/Comparator; 3–4 possible records; distinct from process validation math but could collapse into one document workflow.
  5. **Mold-transfer documentation package** — contract molder/tooling engineer; determine whether a received tool has the machine, process, quality, spare, and revision evidence needed for transfer; `injection mold transfer checklist setup sheet`; Checker/Generator; 2–4 possible artifacts; machine-fit pieces overlap existing fit calculators and the remainder is mostly document completeness.
  6. **Shift handoff and production-closeout record** — operator/shift lead; carry current output, downtime, deviations, material status, and unresolved actions to the next crew; `manufacturing shift handover production log`; local Generator; 2–3 possible reports; little calculator overlap but strongly generic and template-led.
  7. **Mold/cell utility-connection readiness** — setup technician; reconcile electrical, cooling, hydraulic, air, connector, and interference requirements before hookup; `injection molding cell utilities checklist`; Planner/Compatibility checker; 3–4 possible records; cooling, energy, conveying, and pneumatic portions overlap excluded or implemented workflows.
  8. **In-mold pressure/temperature sensor selection and placement** — mold designer/process engineer; choose direct/indirect/contactless sensing and a measurement location for the quality objective; `injection molding cavity pressure sensor placement`; Selector; 2–4 possible screens; distinct user decision, but geometry, FEA, and supplier product data are decisive.
  9. **Cavity-level defect mapping and inspection allocation** — quality technician; identify whether defect burden is concentrated by cavity and decide where to sample next; `multi cavity injection molding defect analysis`; Analyzer/Visualizer; 3–4 possible modes; overlaps cavity-balance, repeatability, scrap, and excluded SPC workflows.
  10. **First-article report generation** — quality technician; turn drawing-characteristic measurements into an initial approval record; `injection molding first article inspection report generator`; local Generator/Checker; 2–3 possible tools; the recent dimensional-inspection family is excluded and strong generic FAI tools already exist.
  11. **Material-lot genealogy and traceability record** — operator/quality technician; connect resin/masterbatch/regrind lots, machine, mold, cavity, time, and finished-part lot; `injection molding material lot traceability record`; local Generator/Completeness checker; 2–4 possible records; distinct from dosage math but depends on facility-specific identifiers and QMS retention rules.
  12. **Mold lifting and handling pre-plan** — tooling/setup technician; estimate sling loads, center-of-gravity effects, clearance, and required verification before moving a mold; `injection mold lifting sling angle calculator`; Planner/Visualizer; 3–4 generic rigging calculations; safety-critical and already served by stronger general rigging tools and site procedures.
  13. **Mold shutdown/restart and preservation handoff** — operator/setup technician; tailor a closeout/restart sequence to the resin, idle duration, hot runner, auxiliaries, and storage state; `injection molding machine shutdown startup checklist`; Planner/Generator; 2–3 credible tools; much of the workflow is vendor/material purging or excluded PM/post-mold conditioning.
- First filter removed mold transfer, shift handoff, utility readiness, sensor selection, cavity mapping, FAI, lot genealogy, lifting, and shutdown/restart from the shortlist. Their main limitations were static checklist output, fewer than four independent tools, recent-family overlap, proprietary geometry/product data, regulation/safety dependence, or much stronger generic software. Five candidates received full scoring (Monetization 40 / Search-Traffic 35 / Competition Gap 25): **Hot-Runner Electrical Commissioning & Diagnostics 79/100 (34/26/19); Molding-Defect Troubleshooting 78/100 (32/31/15); Setup Sheet & Process-Change Handoff 75/100 (32/27/16); Nozzle–Sprue Interface Setup 73/100 (31/25/17); Molded-Color & Appearance Measurement 71/100 (28/28/15)**.
- Hard Gate A–I results:

  | Candidate | A Demand | B 4 tools | C Distinct | D Gap | E Deterministic | F Static | G Maintain | H Coherent | I Actionable | Decision |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | Hot-runner electrical diagnostics | PASS | **FAIL** | PASS | HOLD | **FAIL** | HOLD | HOLD | PASS | PASS | REJECT |
  | Defect troubleshooting | PASS | PASS | PASS | **FAIL** | **FAIL** | PASS | HOLD | PASS | PASS | REJECT |
  | Setup/change handoff | PASS | **FAIL** | PASS | **FAIL** | PASS | PASS | PASS | PASS | PASS | REJECT |
  | Nozzle–sprue interface | PASS | **FAIL** | HOLD | PASS | HOLD | PASS | PASS | HOLD | PASS | REJECT |
  | Color/appearance measurement | PASS | **FAIL** | PASS | **FAIL** | PASS | PASS | PASS | HOLD | PASS | REJECT |

- **Hot-runner electrical demand, long-tail, depth, and failure:** queries included `hot runner heater resistance calculator`, `hot runner thermocouple continuity test`, `hot runner insulation resistance test`, `hot runner zone mapping test`, `hot runner controller load amps per zone`, `heater open short troubleshooting`, and `hot runner zone not reaching setpoint`. Current molding discussions ask about mismatched zone/thermocouple cables, cold-zone reading differences, additional zone loads, open heater circuits, and rising nozzle temperature. OEM evidence is strong: [Mold-Masters' manual](https://www.moldmasters.com/sites/default/files/2024-03/ENG%20HR%20UM.pdf) gives `R = V²/P`, directs comparison against the General Assembly drawing, gives its own 2.5–25 ohm thermocouple range, and requires one-zone-at-a-time response verification; [Mastip's installation procedure](https://mastip.com/media/4211/hot-runner-installation-procedure.pdf) gives a different 1–15 ohm thermocouple range, a supplier-specific 2 megaohm minimum using an insulation meter, and a below-50 °C zone-mapping procedure. Potential tools were heater expected-vs-measured resistance, controller zone/bank load, thermocouple continuity, insulation resistance, and zone-response mapping. After specification review, only resistance/load arithmetic was a robust standalone web tool. Continuity/insulation boundaries are supplier and assembly specific, the correct heater reading comes from each hot-half drawing, and the physical tests require de-energization, qualified personnel, meters, and OEM procedures. Splitting several range checks out of one commissioning record would inflate Tool count rather than create four independent decisions. Gate B and E therefore fail.
- Actual hot-runner competition was opened, not inferred from result titles. Fast Heat's [MoldXChecker manual](https://www.dme.net/wp-content/uploads/TechnicalGuides/MXC_Operators_Manual.pdf) shows dedicated hardware that directly tests heater/thermocouple resistance, opens, shorts, ground faults, and every zone; controller catalogs such as [DME hot-runner controls](https://www.dme.net/wp-content/uploads/PDFCatalogs/HotRunnerControlSystems.pdf) already detect little/no heat rise, pinched thermocouples, heater wiring, fuse, and zone-temperature faults. A generic free [heater-resistance calculator](https://calculator.academy/heater-resistance-calculator/) already supplies `R = V²/P` and `I = P/V`; DME publishes controller power worksheets. A vendor-neutral browser worksheet would be account-free, mobile, and useful for recording measurements, but it cannot replace the correct drawing limits, the measuring hardware, or the controller's live diagnosis. That is not a strong enough independent-visit reason for a four-tool cluster.
- **Defect-troubleshooting demand, long-tail, and competition:** queries covered `short shot troubleshooting before mold modification`, `injection molding flash at parting line causes`, `sink over boss process or design`, `burn mark venting or speed`, `black specks material degradation`, `cold slug/nozzle drool`, multi-cavity/localized/global symptoms, and startup versus stable-production defects. Recent forum threads repeat these problems and ask what to check next. However, BASF's opened [Injection Molding Troubleshooter](https://plastics-rubber.basf.com/asiapacific/en/performance_polymers/services/product_support_troubleshooting/injection_moulding_troubleshooter) supplies initial advice across weld lines, burning, black specks, sink, demolding, jetting, gloss, flash, cold slug and more, backed by material/design data and expert support. [MoldMind](https://moldmind.org/) advertises a free AI defect-analysis workflow across flash, warpage, sink, short shots, burn marks and flow lines, while i-Moulder and numerous OEM/material troubleshooting matrices cover similar scopes. Four defect pages are possible, but deterministic evidence-based priority changes with material grade, mold geometry, cavity location, machine limit, history, and direct observations. A static tool must either reproduce a crowded guide matrix or overstate root-cause confidence. Gate D and E fail.
- **Setup/change-handoff demand, long-tail, and competition:** queries included `injection molding process setup sheet`, `machine specific setup sheet`, `process change log`, `mold transfer setup sheet`, `shift process change handoff`, `approved molding condition record`, `resin lot setup traceability`, and `startup signoff template`. Community reports describe binders, missed night-shift changes, revision logs, and daily shift reports. The opened [MangoApps setup-sheet template](https://www.mangoapps.com/templates/forms/injection-molding-process-setup-sheet-2) already captures job/mold/machine, resin lot, barrel zones, pressure, speed, shot, hold, cooling, cycle, approval, operator verification, and notes. [RJG The Hub for Mold Transfer](https://rjginc.com/new-mold-transfer-application-on-the-hub/) adds asset databases, compatible-machine recommendations, universal and machine-specific setup sheets, automatic generation, revision history, analytics, and exports. Smartsheet/Jotform also provide free generic handoff forms. A private browser-local export is a reasonable convenience, but setup sheet, change log, shift handoff, and transfer package are one document-control suite rather than four strong independent tools; without server storage or revision control it is weaker than the alternatives. Gate B and D fail.
- **Nozzle–sprue interface demand, long-tail, and competition:** query variants included nozzle radius versus bushing radius, nozzle orifice smaller than sprue entry, cold-sprue sticking, nozzle drool/stringing, standardizing tip radii, hot-sprue versus cold-sprue interfaces, and setup after a tool transfer. Technical sources do not support four universal decisions: published guidance differs between equal radii and a nozzle radius 0.5–1.0 mm smaller than the bushing, while orifice, material, tip style, thermal behavior, contact condition, alignment, and machine/mold drawings remain application-specific. One useful radius/orifice screen could exist, but the other ideas become troubleshooting advice or overlap existing runner/sprue, DFM, and rejected hot-runner compatibility work. Gate B fails and C/E remain HOLD.
- **Color/appearance demand, long-tail, and competition:** queries included `plastic delta E calculator`, `CIEDE2000 molded part color tolerance`, `multi cavity mold color variation`, `master versus production Lab values`, `lot to lot color drift`, `delta L delta a delta b interpretation`, and instrument-versus-visual acceptance. SABIC explains delta-L/a/b and delta-E for production color control, and recent cavity-color discussions show real measurement disputes. But opened free tools such as [Aback Tools CIEDE2000](https://abacktools.com/tools/design/color-tools/color-difference-calculator) already run locally without signup, compute the full formula, show Lab breakdown, presets, interpretation and a visual comparison; 3NH and several other free calculators expose multiple Delta-E methods. For professional molded-part inspection, the spectrophotometer/quality software already carries illuminant, observer, geometry, tolerance, calibration, sample preparation and customer specification. Multi-cavity, lot, and drift views all reuse the same pairwise formula and belong in one analyzer mode, not four independent tools. Gate B and D fail.
- Independent-site Gate conclusion: every shortlist had a plausible convenience argument—vendor-neutral inputs, no account, local processing, mobile access, and visible limitations—but none retained a defensible reason to visit PlasticsCalc for **four** separate repeat decisions after full competitor and source review. The highest candidate remained below 80/100 and failed two hard gates. No score was rounded up and no adjacent recent candidate was renamed to manufacture a GO.
- Final decision: **NO-GO**. Highest candidate: Hot-Runner Electrical Commissioning & Diagnostics at 79/100. Decisive failures: fewer than four strong independent web-tool decisions after consolidation (Gate B) and inability to issue safe universal PASS/FAIL boundaries without the exact OEM/hot-half drawing, qualified electrical procedure, and physical diagnostic equipment (Gate E). Long-tail was decomposed through measurement, mapping, load, failure symptom, setup, controller, and comparison intent before rejection. Production changes are **0**: no HTML, CSS, JavaScript, generator, registry, loader, sitemap, navigation, calculator, guide, or existing content changed. Only this discovery handover entry is intended for commit. This discovery cycle is closed.

### 2026-08-14 — Injection Molding Part Design & DFM Feature Screening cluster

- Repository and baseline: `C:\Users\cangh\OneDrive\문서\plasticscalc-source`, canonical remote `https://github.com/canghun13/plasticscalc`, clean `main` at `ccd5a5ed51f478549e19964d31e3103c2e0b9a2e` after `git fetch origin main` and `git pull --ff-only`. Before discovery, local `HEAD`, `origin/main`, and `git ls-remote origin refs/heads/main` matched. Discovery date: 2026-08-14. Before work: 82 public HTML files, 81 indexable/sitemap URLs, and 48 registered calculators/tools.
- Exclusion source of truth: the recent handover records already implemented Mold Cooling/Thermal Control, Process Validation/Stability, and Energy Measurement/Efficiency, and already reviewed Material Drying/Moisture, Machine Pressure/Transfer, Runner/Gate Flow, Process Capability/SPC, Mold Venting/Air-Trap, Screw/Barrel/NRV, Mold PM, Robot/EOAT, Purge/Changeover, campaign scheduling, granulator/regrind operations, conveying/hopper logistics, insert molding, and hydraulic leakage. None was renamed or recycled.
- Broad discovery covered 12 distinct families: **(1) part-design/DFM feature screening, (2) dimensional tolerance/conditioning inspection planning, (3) mold-steel and surface-capability selection, (4) prototype/bridge manufacturing-route planning, (5) packaging/pack-out/pallet handoff, (6) plastic joining and secondary assembly, (7) resin substitution/application compatibility, (8) molded marking/text/date-code manufacturability, (9) hot-runner zone/setup compatibility, (10) ejection-feature planning, (11) post-mold conditioning/storage/transport handoff, and (12) compressed-air/pneumatic accessory planning**. Pack-out was removed early because PackCalc already exposes a broad free packaging-tool suite; resin substitution and hot-runner selection require proprietary grade/component data; marking and ejection did not yield four independent tools outside the selected DFM workflow; compressed-air planning overlaps the new energy boundary and qualified equipment sizing.
- Shortlist scores using monetization 40 / search-traffic 35 / competition gap 25: **Part Design & DFM Feature Screening 87/100 (36/32/19); Mold Steel & Surface Capability 76/100 (34/25/17); Prototype & Bridge Route Planning 74/100 (33/27/14); Dimensional Inspection & Conditioning 72/100 (30/28/14); Plastic Joining & Secondary Assembly 69/100 (31/23/15)**.
- Gate A-G: **Part Design & DFM: PASS/PASS/PASS/PASS/PASS/PASS/PASS**. **Mold Steel: FAIL/PASS/PASS/PASS/PASS/FAIL/FAIL** because one current free selector already maps material/volume/finish to common steels and a neutral implementation would need maintained supplier-grade equivalence data. **Prototype/Bridge: PASS/PASS/FAIL/PASS/PASS/FAIL/FAIL** because quantity, price and lead-time conclusions depend on live supplier quotes and competing digital-quote workflows. **Dimensional Inspection: PASS/HOLD/FAIL/PASS/PASS/FAIL/PASS** because customer/standard/material-conditioning rules are case-specific, tolerance tools already exist, and parts overlap existing shrinkage/validation decisions. **Plastic Joining: FAIL/PASS/FAIL/PASS/PASS/HOLD/PASS** because material compatibility, horn/fixture, amplitude, joint geometry and weld limits remain OEM/application-trial dependent and four defensible universal tools did not survive specification review.
- Search and demand evidence: DFM queries included `injection molding part design DFM wall thickness rib boss draft angle checker`, `injection molding rib thickness ratio`, `boss wall thickness injection molding`, `draft angle for textured injection molded parts`, `wall thickness uniformity checker`, and pre-tooling/appearance/ejection variants. Current Reddit and engineering discussions repeatedly ask how to review wall transitions, rib bases, boss proportions, draw direction and texture before steel is cut. Mold-steel long tails covered corrosive/abrasive resin, polish, volume, hardness and repairability; prototype/bridge queries covered 3D printing versus molding, 1,000-part runs, production material and lead time; inspection queries covered ISO 20457, conditioned dimensions, cavity sampling and tolerance capability; joining queries covered material compatibility, energy directors, amplitude, fixtures and weld trials.
- Competition opened and reviewed: [Control Plastics' multi-tab calculator](https://www.controlplastics.com/test.php) accepts only wall height, texture depth and minimum wall on its draft/texture/wall tab; [Vasar Odin](https://www.vasar.io/dfm-analysis) is a CAD-upload workflow with live draft, undercut and thin-wall detection while texture/material-aware rules and fillets are marked as coming; [Protolabs wall-thickness guidance](https://www.protolabs.com/resources/design-tips/improving-part-design-with-uniform-wall-thickness/) and its quote workflow provide strong DFM but are supplier/quote led; [MoldMinds tools](https://moldminds.com/tools) include material/texture draft, shrinkage, clamp and RFQ tools rather than a four-record neutral feature workflow. Mold-steel selector and supplier catalogs substantially cover that candidate; prototype-route results are dominated by quote providers; MoldMinds/Engelhardt tolerance tools and Branson/Dukane-style OEM joining guidance reduce the other gaps.
- Final discovery decision: **GO — Injection Molding Part Design & DFM Feature Screening**. The gap is not CAD analysis replacement. It is a neutral, account-free workflow that records measurements already available from CAD and supplier requirements, screens four different feature decisions, explains every rule, and hands flags to formal moldmaker review. Existing PlasticsCalc tools calculate press, shot, process, production, material or validation quantities; combining them does not answer these feature-design questions.
- Four independent tools: **Wall Thickness Uniformity Checker** (`wall-thickness-uniformity`, Checker) compares CAD extrema with a user-sourced project deviation; **Rib Design Checker** (`rib-design-checker`, Checker) evaluates thickness, height, clear spacing and base-radius ratios; **Boss Design Checker** (`boss-design-checker`, Checker) evaluates boss wall, fastener/insert-to-OD and base radius; **Draft and Texture Checker** (`draft-texture-checker`, Checker) compares actual draft with a source-bounded 0–101 mm depth reference and an entered texture/finish-supplier minimum. They answer different wall-basis, reinforcement, fastening and ejection/finish decisions and are repeated per part revision or feature, not forward/reverse variants.
- New pages (seven): hub `tools/injection-molding/injection-molding-part-design-dfm.html`; four checker pages `wall-thickness-uniformity.html`, `rib-design-checker.html`, `boss-design-checker.html`, and `draft-texture-checker.html`; guides `guides/injection-molding-dfm-measurement-workflow.html` and `guides/injection-molding-feature-validation.html`. `assets/js/dfm-calculators.js` contains the four registry keys; `dfm-pages.mjs` generates only this cluster and idempotently adds scoped links/sitemap entries. Contextual links were limited to Homepage, Tool Index, Injection Molding hub, Guides index, and Mold Shrinkage.
- Rules and sources: wall deviation is project-defined arithmetic rather than a fabricated universal tolerance. Rib references use published 40–60% wall thickness, a conservative 3× height review point, 2.5× clear spacing and 25–40% base radius. Boss references use 40–60% wall, approximately 2× fastener/insert OD and an absolute boss-to-wall transition radius of at least 0.2 mm. Draft uses the documented 1° through 50 mm and 3° over 50 through 101 mm depth screen, then takes the larger of that reference and the exact supplier-entered texture minimum. Primary technical references are the linked Protolabs wall, design-essentials, beginner and mouldability guides plus [Covestro strategic-radii guidance](https://solutions.covestro.com/-/media/covestro/solution-center/story/brochures/strategic-radii-in-structural-part-design.pdf) and [Covestro connecting-element guidance](https://solutions.covestro.com/-/media/covestro/solution-center/whitepapers/the-insertion-of-connecting-elements-using-ultrasound.pdf). Every page states that a passing screen is not defect prediction or tooling approval.
- Independent validation: `dfm-calculator-tests.mjs` independently recomputes 12 varied cases and checks wall within/outside classification, rib 4/4 and 0/4 boundaries, boss 3/3 and 0/3 boundaries, draft meet/negative-margin boundaries, four defaults, displayed formulas and worked examples through the registry contract. All passed. Browser interaction also confirmed very small finite values, blank, zero, negative, `NaN`, Infinity, greater-than-range, contradictory dimensions, review flags, changed values, recalculation and Reset for all four tools without `NaN`, `Infinity` or `undefined` output.
- Complete automatic release gate: 89 public HTML / 88 indexable / 88 sitemap URLs; broken internal links, malformed markup, duplicate IDs, missing/duplicate title or canonical, registry/page/loader mismatch and JavaScript syntax issues were 0. Legacy calculator regression 33, thermal 45, process-validation 32, energy 12, DFM 12, registry/default/worked-example 52/52, calculator UI 52/52, mobile header 89/89, validation contrast 14.77:1/13.76:1, consent, content-value, pre-expansion and `git diff --check` passed.
- Actual browser QA used a response-verified local PlasticsCalc server. The seven new pages rendered at 1440/1280/1024/768/390 = **35 page-viewports**. Eleven representative existing pages (Homepage, Tool Index, Injection Molding hub, Materials hub, Guides, Cooling/Thermal hub, Cooling Time, Clamp Tonnage, Mold Shrinkage, Projected Area, and Method) rendered at 1440/768/390 = **33 page-viewports**. Total 68. Console errors/warnings, horizontal overflow, H1/header overlap, visible clipping and broken images were 0. All canonical paths matched. The four mobile result screenshots were manually inspected; number contrast was 16.36:1 and detail contrast 13.88:1, with readable labels, units, buttons, formula and interpretation. Mobile MENU opened and closed with Escape. Consent settings reopened and declined normally. Homepage retained all six owner-managed directory badges at all three viewports.
- Protected UI and production state: no CSS, container, breakpoint, header, footer, consent, existing formula or existing calculator UI code changed. Existing-page additions occur before `</main>`; the suffix containing footer and the Homepage owner-managed post-footer badge block remains unchanged. After work: **89 public HTML files, 88 indexable/sitemap URLs, and 52 registered calculators/tools**. Remaining HIGH issues: none. Remaining MEDIUM issues: none. Operationally ready after final test, commit, push, remote-hash match and deployment propagation.

### 2026-08-11 — Injection Molding Energy Measurement & Efficiency cluster

- Repository and baseline: `C:\Users\song\Documents\ChatGPT\plasticscalc\canonical`, canonical remote `https://github.com/canghun13/plasticscalc`, clean `main` at `2838e23c92a7445e527cba6dc2ac6c98178e3ff1`. `HEAD`, `origin/main`, and `git ls-remote origin refs/heads/main` matched before work. Discovery date: 2026-08-11. Before work: 75 public HTML files, 74 indexable/sitemap URLs, 44 calculators, 19 guide/reference pages plus the Guides index, and six dedicated index/cluster hubs.
- Excluded as already reviewed or implemented: Material Drying / Moisture Control, Machine Pressure / Process Transfer / Intensification, Runner & Gate Flow Design, Process Capability / SPC, Mold Venting / Air-Trap Planning, Mold Cooling & Thermal Control, and Process Validation & Stability. Candidate overlap was judged by the user's actual workflow, not by shared variables.
- Broad candidate families examined across distinct roles, equipment, production stages, failure modes, and economics: **(1) Injection molding energy measurement and efficiency**, **(2) robot/EOAT and molding-cell automation**, **(3) purge and material/color changeover planning**, **(4) screw/barrel/non-return-valve condition**, **(5) mold preventive-maintenance planning**, **(6) finite-capacity production campaign and changeover scheduling**, **(7) granulator/regrind recovery operations**, **(8) central material conveying and hopper logistics**, **(9) insert-molding setup and automation planning**, and **(10) hydraulic leakage/oil-loss economics**. Purging depended heavily on material/vendor procedure; granulator and conveying ideas lacked four independent non-proprietary tools and converged on existing material/drying workflows; insert molding depended on geometry/simulation; hydraulic leakage was dominated by generic leak tools; finite scheduling required multi-resource data and was dominated by SaaS/ERP.
- Shortlist scores using the required model (monetization 40 / traffic-search 35 / competition gap 25): **Energy Measurement & Efficiency 85/100** (35/31/19); **Screw, Barrel & NRV Condition 81/100** (35/27/19); **Mold Preventive Maintenance Planning 80/100** (34/26/20); **Robot/EOAT Cell Planning 78/100** (36/28/14).
- Gate A-G: **Energy: PASS/PASS/PASS/PASS/PASS/PASS/PASS**. **Screw/Barrel/NRV: HOLD/PASS/HOLD/PASS/PASS/PASS/PASS** because clearance, wear-profile, and rate-loss ideas partly collapse into one inspection workflow and universal replacement limits are OEM/component-specific. **Mold PM: PASS/PASS/HOLD/PASS/PASS/PASS/PASS** because the planner tools are real but shot-count intervals and failure thresholds must be established per mold rather than inferred by a universal formula. **Robot/EOAT: PASS/PASS/HOLD/PASS/HOLD/FAIL/PASS** because actual reach, inertia, path time, and safety validation need OEM/integrator data while A3, Yushin, and AutomationCalculators already provide strong free ROI/cycle workflows.
- Energy demand and long-tail evidence: searches covered `injection molding kWh per part calculator`, `injection molding specific energy consumption kWh/kg`, `EUROMAP 60.2 product related energy consumption`, `injection molding idle shutdown break even`, `hydraulic vs electric injection molding energy calculator`, `injection molding startup maximum demand`, and `injection molding auxiliary equipment energy`. Repeated current forum questions ask how to calculate electricity per article and whether press-only power omits dryers, temperature control, robots, conveyors, and chillers. EUROMAP 60.2 defines a product-related five-block measurement boundary; EUROMAP 60.1 defines specific energy and idle power; NIST explicitly allocates cycle, setup, and calibration energy to a molded part; Plastics Engineering recommends measuring idle/startup/operating energy and staging starts to limit maximum demand.
- Energy competition review: PlastikCity's free molding calculator uses shot weight, cycle time, price, and annual hours to estimate technology-type annual costs; it does not accept a measured product run, separate EUROMAP-style blocks, allocate rejects/runners, or handle idle break-even, verified upgrade payback, or startup demand. Symestic provides a strong general machine energy/idle/CO2 calculator, but it is not molding-product normalization. NIST and EUROMAP provide methods rather than interactive production tools. The resulting gap is a neutral, source-led workflow built around measured molding records rather than generic machine-type factors.
- Screw/Barrel demand and competition: long tails covered radial clearance from barrel ID/screw OD, barrel ovality/taper profile, screw-recovery rate loss, non-return-valve leakage/cushion symptoms, and wear replacement economics. R. Dray already provides an injection-molding rate-loss calculator; SPI barrel-clearance guidance and several supplier inspection PDFs cover measurement, while recurrent forum questions confirm demand. The candidate was not selected because four independent tools could not be separated cleanly without repeating one clearance/profile relation or using OEM-specific limits.
- Mold PM demand and competition: long tails covered shot-count PM due dates, mold-life utilization, planned-vs-unplanned downtime cost, tool-room maintenance capacity, and maintenance backlog. ZetarMold and supplier guides explain shot-count schedules, ColdBlast provides a cleaning ROI workflow, and SetupLens/ERP products cover live PM planning. Search intent is real, but static arithmetic cannot determine a defensible maintenance interval without mold-specific history, OEM/toolmaker criteria, resin, actions, and observed condition.
- Robot/EOAT demand and competition: long tails covered molding robot ROI, EOAT payload, extraction-cycle window, machine-tending throughput, and 24/7 labor savings. A3 has a detailed 20-year ROI tool, Yushin provides molding-specific ROI workbooks, AutomationCalculators provides robot cycle/payload/reach tools, and Wittmann emphasizes payload, EOAT, path, and cycle-time selection. The free competition gap and static completion gate were not strong enough.
- Final discovery decision: **GO — Injection Molding Energy Measurement & Efficiency**. It is distinct from existing machine cost, material, cooling/thermal, production-output, and process-validation calculators because its user workflow begins with electrical meter boundaries and ends with normalized product energy, idle-state decisions, comparable upgrade economics, and facility startup demand. Existing tools cannot be combined to answer those four questions.
- New pages (seven): hub `tools/injection-molding/injection-molding-energy-efficiency.html`; calculators `product-energy-intensity.html`, `idle-shutdown-break-even.html`, `machine-energy-upgrade-payback.html`, and `startup-peak-demand.html`; guides `guides/injection-molding-energy-measurement.html` and `guides/injection-molding-energy-comparison.html`. Registry keys: `product-energy-intensity`, `idle-shutdown-break-even`, `machine-energy-upgrade-payback`, `startup-peak-demand` in `assets/js/energy-calculators.js`. Generator `energy-pages.mjs` creates only the new pages and idempotently appends scoped contextual links/sitemap URLs; it never regenerates the protected global page set.
- Contextual links were added only to Homepage, Tool Index, Injection Molding hub, Guides index, Machine Cost Per Part, and Mold Cooling & Thermal Control. A byte comparison against `HEAD` confirmed the complete suffix from `</main>` through footer and any owner-managed badge block was preserved for every modified existing HTML file. The Homepage retained all six owner-managed directory badge images at 1440, 768, and 390 px.
- Primary technical sources: [EUROMAP 60.2 — Determination of Product Related Energy Consumption](https://www.euromap.org/media/recommendations/60/2013/EU_60.2_Jan_2013.pdf); [EUROMAP 60.1 — Determination of Machine Related Energy Efficiency Class](https://www.euromap.org/media/recommendations/60/2013/EU_60.1_Jan_2013.pdf); [NIST — Characterizing Energy Consumption of the Injection Molding Process](https://www.nist.gov/publications/characterizing-energy-consumption-injection-molding-process); and [Plastics Engineering — Energy Management Systems: Injection Molding](https://www.plasticsengineering.org/2024/06/energy-management-systems-injection-molding-1-005491/). The production calculations use user-measured values; no competitor JavaScript or proprietary material/machine database was used.
- Independent formula validation: 12 varied arithmetic cases plus four default/registry worked-example checks passed. These independently recompute injected and saleable mass, SEC, per-good-part energy, average power, idle break-even/net saving, annual upgrade energy/payback/ten-year net, and concurrent/staged demand. Existing regressions also passed: legacy 33 calculators, thermal 45 cases, validation 32 cases, registry/default/worked examples 48/48, and validation table contrast 14.77:1 / 13.76:1.
- Complete automatic gate passed: 82 public HTML / 81 indexable / 81 sitemap URLs; broken internal links, malformed markup, duplicate IDs, missing/duplicate canonical/title, registry/loader mismatch, and JavaScript syntax issues were 0. Mobile header 82 pages, calculator UI 48 pages, consent, content-value, and pre-expansion tests passed.
- Actual browser QA: all seven new pages at 1440, 1280, 1024, 768, and 390 px (35 renders) plus nine representative existing pages at 1440, 768, and 390 px (27 renders), total **62 page-viewport renders**. The existing set covered Homepage, Tool Index, Injection Molding hub, Machine Cost Per Part, Cooling Time, Cavity Weight Balance, Cooling/Thermal hub, Process Validation/Stability hub, and Contact. Each new calculator passed initial/default, changed input/recalculation, Reset restoration, and invalid-input error states. A 9,090,909,091 kWh/kg long-result stress case remained readable at 390 px. Mobile validation table horizontal scroll was directly exercised; all 12 cells were readable and computed minimum table contrast was 13.76:1.
- Browser results: console errors/warnings 0; page horizontal overflow 0; header/H1 overlap 0; visible calculator-panel overlap 0; clipped H1/input/button/result elements 0; one H1 per page; results and long labels readable; new result contrast 16.36:1. Mobile MENU was hidden initially, opened with `aria-expanded=true`, and closed on Escape. Footer, six owner-managed Homepage badges, and Analytics preference dialog/Decline behavior passed. Desktop navigation and global container/spacing/typography/common calculator UI were not modified.
- After work: 82 public HTML files, 81 indexable/sitemap URLs, 48 calculators, 21 guide/reference pages plus the Guides index, and seven dedicated index/cluster hubs. Remaining HIGH issues: none. Remaining MEDIUM issues: none. Operationally ready after final commit, push, remote-hash synchronization, and deployment propagation.

### 2026-08-10 — Platen Fit orthogonal-rotation correction

- Repository and baseline: `C:\Users\song\Documents\ChatGPT\plasticscalc\canonical`, canonical remote `https://github.com/canghun13/plasticscalc`, clean `main` at `3d7f383928170f4053bd9c7e056dfa79b0157d3c` before work. The baseline matched `origin/main`. Current inventory remains 75 public HTML files, 44 calculators, 19 guide/reference pages plus the Guides index, and six dedicated index/cluster hubs.
- Audit scope: all public HTML/sitemap relationships, calculator registry and loaders, automatic test coverage, metadata/canonicals, internal-link indegree, current handover issues, live calculator behavior, mobile/header/consent behavior, content/query fit, and the protected post-footer directory-badge area. No repository GSC or GA4 export was present, so no traffic, impression, click, CTR, position, or landing-page claim was inferred. GA4 code presence is not analytics evidence.
- Baseline automatic audit passed before selection: 75 HTML / 74 indexable / 74 sitemap URLs; broken internal links, duplicate IDs, malformed markup, missing canonicals, duplicate titles/canonicals, registry/loader mismatch, and JavaScript syntax issues were 0. Registry/UI coverage was 44/44 calculators; legacy arithmetic 33 calculators, thermal arithmetic 45 cases, validation arithmetic 32 cases, validation contrast, mobile header, consent, content-value, and pre-expansion checks all passed.
- Current search review found no defensible query-volume data. Exact and intent searches exposed the PlasticsCalc machine-fit workflow but did not surface the Platen Fit URL as a strong result. Current machine-selection results and official manufacturer documents consistently treat platen width/height, tie-bar spacing, mold height, and other physical limits as distinct fit inputs; this supports the user need but is not a ranking forecast.
- Candidate scores using user/search impact 35, evidence strength 25, existing-asset reuse 15, long-term value 15, and implementation efficiency 10: **Platen Fit orthogonal-rotation correction 94/100** (34/25/14/12/9); **contextual links for near-orphan guides 82/100** (26/24/14/11/7); **resin-loss/scrap basis normalization 76/100** (28/13/13/13/9); **phase-3 query-intent/content refinement 71/100** (25/11/14/13/8); **full-build preservation of the owner-managed post-footer badge block 69/100** (12/25/10/14/8). The earlier second-cluster NO-GO was not recycled as a candidate.
- Selected one task only: **Platen Fit orthogonal-rotation correction**. The published page promised a check “including rotation,” but production JavaScript evaluated only `max(mold W / platen W, mold H / platen H)` in the entered orientation. Live production reproduction with a 750 × 650 mm mold and 700 × 800 mm platen returned 107.14% and “does not fit,” although the 90-degree orientation is 650 × 750 mm and fits at 93.75%. This was a decision-support defect, not a cosmetic rewrite.
- Implementation: `assets/js/phase3-calculators.js` now evaluates the entered and 90-degree orientations, selects the smaller limiting-side occupancy, reports the selected orientation and width/height margins, and rejects zero mold dimensions as invalid. `phase3-pages.mjs` and the generated Platen Fit page now show the two-orientation formula, retain the 87.5% default example, add the rotation-changing 93.75% example, state the orthogonal-envelope limits, and link directly to the existing mold-fit workflow. No URL, title, canonical, global CSS, shared layout, header, footer, consent code, or calculator count changed.
- Regression coverage: `calculator-tests.mjs` adds entered-orientation, rotated-orientation, and neither-orientation-fit cases, including result interpretation checks. The first run correctly failed because the replacement worked example omitted the registry-default 87.5% result; the page was corrected to retain that default contract and add rotation as a second example. The complete automatic gate then passed: verify 75/74/74 with zero issues; markup 75; mobile header 75; registry/UI 44/44; legacy calculators 33; thermal 45; validation 32; validation contrast 14.77:1/13.76:1; consent, content-value, and pre-expansion checks passed.
- Actual browser QA: production reproduced the faulty 107.14% entered-orientation result before the fix. Local QA verified initial 87.5% as-entered output, changed 750 × 650 / 700 × 800 input at 93.75% with `rotated 90°` and 50 mm margins, Reset restoration, and zero-dimension rejection. At 1440, 1280, 1024, 768, and 390 px, page horizontal overflow, header/H1 overlap, and clipped fields were all 0; H1, footer, result, and the responsive workstation remained present. Console errors/warnings were 0. Measured text contrast ranged from 13.88:1 to 16.36:1. Mobile MENU opened, exposed navigation, and closed on Escape. Desktop and mobile screenshots were visually inspected; result text, formula, inputs, worked examples, and workflow link were readable.
- Internal-link audit found no orphaned indexable page, but 13 indexable pages had at most two distinct incoming internal-link sources. The focused near-orphan guide-link candidate remains viable but was not bundled into this task because the instruction requires only one highest-value package.
- Remaining HIGH issues: none. Remaining MEDIUM issue: the current full generator sequence removes the owner-managed post-footer directory-badge block from generated pages. This session restored every incidental generator change byte-for-byte and left the protected block unchanged. Do not modify or regenerate that owner-managed area without explicit owner approval; treat a full regeneration as unsafe until an approved preservation mechanism exists.
- Modified production files: `assets/js/phase3-calculators.js`, `phase3-pages.mjs`, `tools/injection-molding/platen-fit.html`, `calculator-tests.mjs`, and this handover entry. Production readiness: yes after commit, push, remote-hash synchronization, and deployment propagation.

### 2026-08-08 — Second-cluster research gate: NO-GO

- Repository and baseline: `C:\Users\cangh\OneDrive\문서\plasticscalc-source`, canonical remote `https://github.com/canghun13/plasticscalc`, clean `main` at `83c657332f793b6463ddaa1950554f9271e24e89` after `fetch` and `pull --ff-only`. Current inventory is 75 public HTML files, 44 calculators, 19 guide/reference content pages plus the Guides index, and six dedicated index/cluster hubs (Tools, Injection Molding, Materials, Guides, Cooling/Thermal, and Process Validation/Stability).
- The latest site was re-inventoried rather than relying on the earlier candidate score. Existing coverage already spans mold/machine sizing, runner/sprue geometry and material accounting, production/cost, materials, Cooling/Thermal, and the first expansion cluster, Process Validation/Stability.
- **Material Drying & Moisture Control — 78/100** (monetization 34/40, search potential 30/35, competition gap 14/25). Demand evidence includes distinct drying-time, hopper sizing, throughput, dew-point and residual-moisture questions, plus a current shop-floor dryer-sizing discussion. Official Motan data exposes material-specific temperature, residence-time and bin-throughput tables and states that airflow, time, temperature and dew point must work together. The decisive gap failure is current competition: KunststoffWissen already provides a free material drying-time workflow with material lookup, storage adjustment, hopper sizing, residual-moisture validation and manufacturer sources. Exact values remain grade-, dryer-, initial-moisture-, airflow- and bin-geometry-dependent; the plausible tools collapse mainly to one supplier-data lookup plus repeated `throughput × time` arithmetic rather than four independent, reliably universal tools. HOLD.
- **Machine Pressure & Process Transfer — 72/100** (29/40, 27/35, 16/25). Autodesk and repeated practitioner questions confirm plastic-versus-hydraulic pressure and cross-machine transfer intent. However, Calculator Academy's current free calculator already combines pressure-derived intensification, hydraulic/plastic conversion, piston/screw-diameter ratio and machine-to-machine transfer in one four-mode tool. Those modes are variations of the same area/ratio relation, apply poorly to electric machines, overlap PlasticsCalc's machine and Process Validation pressure workflow, and do not justify a second cluster. REJECT.
- **Runner & Gate Flow Design — 69/100** (31/40, 26/35, 12/25). Gate-size, gate-shear and runner-pressure questions are real, and PlastikCity already offers a free material-aware round/rectangular gate shear calculator. Autodesk Moldflow's Runner Adviser covers runner/gate/sprue optimization, balance and pressure-drop workflow using part geometry and Cross-WLF material behavior. A static tool without verified rheology and 3D flow inputs would create false precision; simpler volume, weight and measured pressure-drop tasks already exist in PlasticsCalc. REJECT.
- **Process Capability & SPC — 68/100** (28/40, 29/35, 11/25). NIST supplies trustworthy Cp/Cpk formulas and current molding discussions show interest in control charts. Competition is saturated by strong free tools: cpkcalculator.org accepts raw or summary data, computes Cp/Cpk/Pp/Ppk, plots sequence/distribution and supplies focused guides; SPCEasy adds similar no-login analysis and reporting. The topic also overlaps Shot Weight Repeatability and Process Validation, while valid capability conclusions require a stable process, justified subgroups and customer specifications. REJECT.
- **Mold Venting & Air-Trap Planning — 52/100** (24/40, 20/35, 8/25). Forum questions show troubleshooting demand, but the intent is primarily placement and material-specific guidance rather than repeatable calculator use. Avient's vent dimensions are material-family guidance, while Autodesk's venting analysis requires 3D air-trap locations, compressible-flow analysis and simulation boundary conditions. Four independent, trustworthy static tools do not emerge without proprietary geometry/material inputs. REJECT.
- Main competitor pages opened and reviewed: [KunststoffWissen Plastic Drying Time Calculator](https://kunststoff-profi.de/en/market/calculators/plastic-drying-time/); [Calculator Academy Intensification Ratio Calculator](https://calculator.academy/intensification-ratio-calculator/); [PlastikCity Mould Gate Size Calculator](https://www.plastikcity.co.uk/knowledge-base/industry-calculators/mould-gate-size-calculator); Autodesk [Runner Adviser](https://help.autodesk.com/cloudhelp/2019/ENU/MoldflowAdviser-Analyses/files/GUID-9D49DC8F-1129-43F9-BFCA-694FBF59D726.htm) and [Venting Analysis](https://help.autodesk.com/cloudhelp/2027/ENU/MoldflowComm-CLC-Analyses/files/analysis-sequences/MFLO-VENTING-ANALYSIS-CPT.html); [cpkcalculator.org](https://cpkcalculator.org/); and [SPCEasy](https://spceasy.com/). Primary/reference evidence included official [Motan drying tables](https://www.motan.com/fileadmin/data/products/pdf/drying/luxor-a/en_LUXOR-A.pdf), [Autodesk intensification guidance](https://help.autodesk.com/cloudhelp/2023/ENU/MoldflowInsight-CLC-Processing-Cond/files/Injection-molding-machine/MoldflowInsight_CLC_Processing_Cond_Injection_molding_machine_Calculating_the_machine_html.html), [NIST capability formulas](https://www.itl.nist.gov/div898/handbook/ppc/section4/ppc46.htm), [Avient mold-venting guidance](https://www.avient.com/resource-center/knowledge-base/article/injection-molding-mold-design), and current industry/community questions.
- Final decision: **NO-GO**. The highest candidate is below the approximately 80/100 gate and fails the stricter core requirement of four independent, trustworthy tools with a defensible free-competition gap. No production HTML, CSS, JavaScript, sitemap, registry, loader, calculator, guide, or hub was added or changed. This expansion cycle is closed rather than forcing a marginal second cluster.

### 2026-08-08 — Process Validation result-table contrast regression fix

- QA baseline: `545e2899e927bed644cbffc094207b71b9c520d1` on `main`, synchronized with `origin/main`; repository path `C:\Users\cangh\OneDrive\문서\plasticscalc-source`.
- Symptom and cause: four Process Validation calculators rendered light result-table rows with the light foreground inherited from the dark `.calc-result-panel`. The table supplied a light background but no body-cell foreground, producing only 1.18:1 contrast. Header cells were unaffected because they already declared their own dark background and light text.
- Affected calculators: Relative Viscosity Curve, Cavity Weight Balance, Gate Seal Study, and Pressure Drop Study. Shot Weight Repeatability has no result table, but was included in the complete cluster regression QA and remained readable.
- Minimal fix: `assets/css/site.css` now sets `color:var(--ink)` only on `.validation-table tbody td`. No global color, spacing, width, header, footer, consent, or directory-badge rule changed. `validation-pages.mjs` advances only the five calculator pages to stylesheet release `20260808-validation-2`; the hub and guides remain on release `validation-1`. The five generated calculator HTML files contain that scoped cache update.
- Contrast evidence: body cells improved from 1.18:1 to 14.77:1 on white rows and 13.76:1 on alternating rows. Header cells measured 14.88:1; the dark result-panel foreground remained 13.88:1 and result numbers 16.36:1. `validation-contrast-tests.mjs` independently parses the production CSS variables, requires the scoped selector, and enforces at least 7:1 for both body-row backgrounds.
- Actual browser QA: all five calculators rendered at 1440, 1280, 1024, 768, and 390 px (25 page/viewport renders). All four tables retained their rows, values, headers, and intentional mobile wrapper scrolling; the Pressure Drop table was scrolled to its right edge to confirm the final incremental-drop column remained reachable and readable. Mobile screenshots were visually inspected. Counts: console errors 0, page horizontal overflow 0, H1/header overlap 0, control or content clipping 0, NaN/undefined/Infinity output 0.
- Existing-calculator regression: Clamp Tonnage, Material Cost, Mold Heat Removal, and Cooling Circuit Balance were rendered at 1440 and 390 px (8 page/viewport renders). All passed with no console error, page overflow, overlap, clipping, or invalid output; the existing mobile header behavior remained intact.
- Final automatic tests: contrast 2/2 backgrounds passed; validation arithmetic 32/32; registry 44/44; calculator UI 44/44; mobile header 75/75 pages; markup 75/75 pages; site verification 75 HTML / 74 indexable / 74 sitemap with zero issues; legacy calculators 33/33; thermal arithmetic 45/45; consent passed; content-value 44 calculators / 3 hubs passed; pre-expansion audit passed.
- Modified files: `assets/css/site.css`, `validation-pages.mjs`, the five Process Validation calculator HTML files, `validation-contrast-tests.mjs`, and this handover entry. Remaining HIGH issues: none. Remaining MEDIUM issues: none. Production readiness: yes, after commit/push and local/origin/remote hash synchronization.

### 2026-08-08 — Process Validation & Stability cluster

- Repository: `C:\Users\cangh\OneDrive\문서\plasticscalc-source`; start commit `7aa000eac7dd6de48069b300ea357544c6463c4f`. Before work: 66 public HTML pages, 39 calculators and 16 guide/reference pages. The tree was clean, `main` matched `origin/main`, and the Cooling/Thermal and mobile-header work was retained.
- Current-site gap review covered three candidates. Process Validation & Stability scored 86/100 (monetization 34/40, search potential 28/35, competition gap 24/25): recurring viscosity, cavity-balance, gate-seal, pressure-drop and repeatability questions were visible, while results were fragmented across training articles and proprietary cavity-balance software. Material Drying scored 82/100: strong equipment relevance and queries, but a current specialist competitor already supplies material lookup/drying-time and hopper-residence workflows, while dependable values remain grade/dryer specific. Machine Transfer & Pressure scored 77/100: clear pressure/flow intent, but a current high-ranking calculator already combines intensification, hydraulic/plastic conversion, diameter and transfer modes; electric-machine applicability and overlap reduced the gap.
- Selected one cluster only: **Injection Molding Process Validation & Stability**. Added nine pages: hub `process-validation-stability.html`; calculators `molding-viscosity-curve.html`, `cavity-weight-balance.html`, `gate-seal-study.html`, `pressure-drop-study.html`, and `shot-weight-repeatability.html`; guides `scientific-molding-validation-workflow.html`, `cavity-balance-and-shot-weight-measurement.html`, and `gate-seal-and-pressure-drop-study-setup.html`.
- Registry keys: `molding-viscosity-curve`, `cavity-weight-balance`, `gate-seal-study`, `pressure-drop-study`, `shot-weight-repeatability` in `assets/js/validation-calculators.js`. Every page loads the matching registry, supplies defaults, units, validation, Calculate/Reset, formula, worked example, assumptions, interpretation, workflow links and sources.
- Main calculations: relative shear-rate index `1/fill time`; relative-viscosity index `plastic pressure × fill time`; cavity imbalance `(max − min) / mean × 100`; gate-study interval change `(current − prior) / prior × 100` with two consecutive user-threshold intervals; incremental pressure drop `current cumulative − prior cumulative`; sample SD, range and `CV = sample SD / mean × 100`. Results are explicitly comparative screens, not universal acceptance, safety, capability or process-release decisions.
- Formula/method sources: PlasticsToday scientific-molding fill study; M. Holland pressure-loss study; BASF injection-molding problem guidance; NIST measures of scale and coefficient of variation; peer-reviewed multi-cavity filling-imbalance research; Hingtung cavity-balance procedure. Inputs must come from one controlled machine/mold/material state, with plastic-pressure basis, cavity/sample identity, scale resolution and conditioning interval preserved.
- Independent arithmetic verification: 32 cases passed across the five new calculators, including units, mean/sample SD/CV, max-to-min balance, plateau detection, incremental pressure stages, registry defaults and relative-index calculations. Boundary behavior rejects empty, non-finite, zero/negative where physically invalid, over-limit and mismatched series without NaN/Infinity output.
- Automated quality gate passed: 75/75 HTML markup and mobile-header checks; 74 indexable pages = 74 sitemap URLs; unique titles/canonicals 75; broken internal links, malformed markup, duplicate IDs, missing canonical, registry/script-loader mismatch and JS syntax errors all 0. Existing 33 calculator regression cases, 45 thermal cases, consent, value/content and pre-expansion audits passed. Registry/UI coverage is 44/44 calculators.
- Browser QA: all nine new pages at 1440/1280/1024/768/390 (45 renders), plus Homepage, Tools, Injection Molding, Materials, Field Guides, Cooling/Thermal, Clamp Tonnage, Cooling Time and Contact at 1440/768/390 (27 renders), total 72. All five new calculators passed default, changed input/recalculation, Reset, empty input and boundary invalid-input interaction. Mobile MENU toggle/Escape/outside close remained correct. Console errors/warnings 0; horizontal overflow 0; header/H1 overlap 0; clipping 0.
- After work: 75 public HTML pages, 44 calculators and 19 guide/reference pages. Changed only the new cluster, scoped validation CSS/JS, sitemap/contextual links, registry/UI/mobile count tests, new validation tests/generator and this handover. Desktop/mobile header behavior, existing calculator formulas/UI, footer, analytics consent and the footer-below owner-managed directory badge block were not modified. Remaining HIGH/MEDIUM issues: none. Operationally ready after final commit/push synchronization.

### 2026-08-01 Mobile header navigation

- Start commit: `7575b995c0f14411905eb1465b55892e1d65e40a`. Replaced only the mobile wrapping primary navigation with an initially closed MENU button and retained the desktop navigation, URLs, order, footer, consent UI, and owner-managed badge area.
- The existing 800px mobile breakpoint is used. MENU is a real accessible button with `aria-expanded` and `aria-controls`; it opens below the brand and closes on toggle, link choice, Escape, outside click, and desktop resize. The menu remains normal links if JavaScript is unavailable.
- Changed files: all 66 published HTML headers, `build-pages.mjs`, `phase3-pages.mjs`, `thermal-pages.mjs`, scoped header rules in `assets/css/site.css`, `assets/js/site.js`, `mobile-header-tests.mjs`, and this handover. Desktop header markup and rendering are unchanged; the footer-below owner-managed directory badge was not modified.
- Automated checks passed: `mobile-header-tests.mjs` (66/66 header markup, unique primary-navigation ID, unchanged link order/URLs and behavior hooks), JavaScript syntax, markup checks, sitemap/canonical verification, 33 legacy calculator arithmetic tests, 39 calculator registry/UI tests, 45 thermal tests, and consent tests.
- Browser QA passed at 1440, 1280, 1024, 768, and 390px for Homepage, Tools index, Injection Molding hub, Materials hub, Field Guides hub, Method, Contact, Clamp Tonnage Calculator, Mold Heat Removal Calculator, and Cooling Time Estimates guide (50 renders). At mobile widths MENU was closed by default; desktop kept the original horizontal navigation and hid MENU. Verified toggle, Escape, outside click, exact menu-link navigation/close, and desktop-to-mobile resize reset. The 390px screenshot was inspected.
- Browser findings: console errors 0; horizontal overflow 0; header/H1 overlap 0; H1 or menu-text clipping 0; no footer or owner-managed badge regression. No HIGH/MEDIUM issues remain; operationally ready after commit/push synchronization.

### 2026-08-01 Mold Heat Removal and Circuit Balance completion

- QA baseline: `53408d02706400dbbce50ff4337b1cb6a8eaa745`. Replaced the two previously missing interaction models without adding pages, calculators, presets, or global CSS changes. The owner-managed directory-badge area below the footer was not touched.
- Mold Heat Removal now has separate Enthalpy and Simplified specific-heat modes. Each mode displays only its relevant inputs, recalculates immediately on mode selection, reports its selected method with processed mass, kW, BTU/h and refrigeration tons, and restores the Enthalpy defaults on Reset. The simplified-method output states its constant-Cp and crystallization/phase-change limitations.
- Cooling Circuit Balance now starts with two circuits and supports additive multi-circuit comparison, middle/last deletion, a protected two-circuit minimum, editable circuit labels, Reset, per-circuit velocity/Re/regime/delta-T/heat-removal output, median-relative deviations, and potential-only imbalance wording with field-measurement and zone-load validation guidance.
- Automated validation: `thermal-calculator-tests.mjs` expanded to 45 thermal arithmetic/state cases (both Heat modes, hidden-input independence, default/add/remove/minimum/reset circuit states, varying circuit geometry/flow/delta-T, potential status, and finite result checks). `calculator-registry-tests.mjs`, `calculator-ui-tests.mjs`, `calculator-tests.mjs` (33), `markup-tests.mjs`, `verify.mjs`, `consent-tests.mjs`, JavaScript syntax validation, and `git diff --check` all passed.
- Browser QA on the local server: Mold Heat Removal and Cooling Circuit Balance rendered at 1440, 1280, 1024, 768, and 390 px (10 viewport checks); Cooling Time and Mold Cooling & Thermal Control hub rendered at 1440 and 390 px (4 checks). All had H1/footer, no horizontal overflow, and contained visible controls/results. The two locally served pages retain production canonical URLs by design, so local URL equality is not expected. Heat mode switching/reset and Balance add/add/delete-middle/minimum-protection/reset were executed in-browser at mobile width. Console errors, visible overlap, and visible clipping: 0. No HIGH or MEDIUM issue remains.

### 2026-08-01 — Mold Cooling browser QA completion

- QA baseline: `1122208b6cdd8be6964f246ae2111db3f4c810a2`. Browser-rendered the ten Mold Cooling & Thermal Control pages at 1440, 1280, 1024, 768 and 390 px (50 checks), and Cooling Time, Tools hub, Injection Molding hub and homepage at 1440, 768 and 390 px (12 checks).
- All checked pages had one H1, header/footer, correct self-canonical, no horizontal overflow, no header/H1 overlap and no clipped calculator input. No console errors were recorded. The owner-managed directory-badge area was not modified.
- Browser interaction check passed for all six new calculators: initial form/default result, changed input recalculation, negative-value rejection without NaN/Infinity, result unit/detail, and Reset restoration. Zero heat/load values remain valid physical zero-load cases; negative values are rejected. The present implementation has no separate Heat-Removal mode switch, Water-Rise measurement mode, or dynamic multi-circuit add/remove UI, so those requested conditional checks were not applicable to this committed scope.
- Re-ran thermal arithmetic, existing calculator, registry, UI, content, markup, metadata/link, consent and JavaScript syntax checks after QA. No blocking issue remains from this QA pass; no source/UI correction was needed.

### 2026-08-01 — Mold Cooling & Thermal Control cluster

- Started from `12b13e5` with 56 public HTML files, 33 calculators, and 13 guides. Added exactly 10 pages: hub `tools/injection-molding/mold-cooling-thermal-control.html`; six calculators (`cooling-reynolds`, `required-cooling-flow`, `mold-heat-removal`, `cooling-water-rise`, `injection-chiller-size`, `cooling-circuit-balance`); and three guides for turbulent flow, series/parallel circuits, and measurement validation.
- Added `assets/js/thermal-calculators.js` and extended registry verification for all 39 calculator pages. The six tools use Reynolds/flow rearrangement, mass-flow energy balance, coolant ΔT, single-base-load chiller sizing, and measured-circuit comparison. Chiller base load explicitly accepts one chosen estimate, never polymer and measured circuit loads added together.
- Default water inputs approximate 20°C water; glycol and other temperatures require supplier-verified manual density, viscosity and specific heat rather than unsupported extrapolation. SmartFlow is cited for the conditional 4,000–8,000 mold-cooling reference and diminishing benefit; Conair for plastics process load/chiller scope; Dow for glycol-property context.
- Independent regression coverage: 31 thermal arithmetic cases (five Reynolds, five required-flow, four heat-removal, five water-rise, four chiller, eight circuit-comparison cases) plus finite-default tests. Worked examples were corrected to match the shared result rounding.
- New pages link Cooling Time → heat removal → flow → Reynolds → water rise → chiller → circuit comparison → measurement validation. Cooling Time, Tools and Injection Molding hubs link back to the cluster. No global CSS, existing calculator formulas, header/footer, or owner-managed badge area changed.

### 2026-07-26 — Calculator registry and worked-example audit

- Reverified the actual `main` source and live browser behavior after a prior audit used a stale cached HTML response. All 33 Calculator pages have a matching `data-calculator` entry: 14 in `assets/js/calculators.js` and 19 in `assets/js/phase3-calculators.js`. Phase 3 pages load their second registry explicitly, so the reported 19 missing calculators were a false positive, not an implementation gap.
- Added `calculator-registry-tests.mjs`. It requires exactly 33 calculator pages and registry entries, rejects duplicate or orphaned IDs, verifies each page loads the owning registry script, smoke-tests every default calculation for a finite unit-bearing result, and checks that the worked example contains the same rounded default result.
- Corrected four worked-example mismatches discovered by that test: Break-Even Volume (66,666.67 parts), Sprue Volume (4.62 cm3), Parts Per Shift (3,352.32 good parts), and OEE Capacity (3,007.78 parts). Updated both `phase3-pages.mjs` and the generated Calculator HTML so later generation retains the correction.
- Browser smoke test against the current source: 33/33 calculators rendered one form with a finite default result and no console errors. Live production Runner Volume also rendered its Phase 3 form and the 22.62 cm³ default result, confirming the stale-response audit was not representative of the deployed page.
- Mandatory Quality Gate: [x] automated checks passed (content, markup, metadata/link, calculator, registry, calculator UI, consent, and JavaScript syntax); [x] all 33 calculator default forms smoke-tested in a browser; [x] five representative calculators checked at 390 px without overflow; [x] no console errors; [x] handover updated. Remaining blocking issue: none.

### 2026-07-22 — Phase 3 final audit and consolidation

- Audit scope: rechecked the Phase 3 sitemap, public-file inventory, commit history, 20 originally added calculators, nine added guides, hub linkage, calculator runtime, metadata, markup, and the owner-approved layout boundary. No new public page was added.
- Duplicate removed: `Injection Rate Calculator` was the direct algebraic inverse of `Fill Time Calculator` using the same two inputs. It did not have an independent input source, decision boundary, or workflow value. The URL was removed from the generator, runtime configuration, hub cards, filesystem, and sitemap; Fill Time now explicitly states that the same documented record yields average injection rate. Final total is **56 public HTML files, 55 indexable pages, 33 calculators, and 13 guides**.
- Calculator hardening: the Phase 3 shared runtime now rejects percentage values above 100, zero-valued divisor inputs (geometry, rate, time, capacity, package size, and relevant machine values), reversed mold-height range, and non-positive break-even contribution. Deliberately negative *results* for platen/tie-bar/mold-height fit remain visible as a clear no-fit signal; they are not silently clamped.
- Formula/duplicate result: runner/sprue geometry, mass/density, screw-stroke, unit utilization, residence/recovery/fill, machine-fit, output/OEE, blend/purchase, and cost/break-even formulas were checked against their stated unit basis and worked examples. No additional formula defect was found. Runner Weight remains distinct from Resin Weight because it applies a cold-runner mass/accounting boundary; the remaining production and cost tools retain distinct inputs or decisions.
- Guide/value result: the nine added guides retain independent questions (machine screening, runner system implications, material ordering, regrind, mold fit, density basis, datasheet selection, calculator misuse, and cycle workflow). They use source-linked validation boundaries rather than making material-property or CAE claims. No guide was removed or merged.
- Linking/SEO result: the Geometry → Projected Area → Clamp → Machine Fit; shot/injection-unit; cycle → capacity → cost; and material → regrind → cost paths are linked from hubs, tools, or guides. `verify.mjs` confirms 56 unique titles/canonicals, 55 sitemap URLs, self-canonicals, metadata, GA loader, and no broken local absolute links. Markup tests found no malformed anchors, duplicate IDs, or encoding artifacts.
- Rendered Quality Gate: desktop audit covered Homepage, all five hubs, eight new calculators, three existing calculators, three new guides, About, Contact, and Privacy; mobile audit covered the same representative categories. All sampled pages had no horizontal overflow, contained calculator fields/buttons, valid default finite results, header/footer, and one H1. Console error audit was empty. Global CSS/layout was not edited.
- Final readiness decision: **A. Injection Molding phase 1 is complete and ready for carefully sourced future expansion.** Remaining risks are not blocking defects: HIGH—no public author/reviewer identity can be claimed until the owner provides one; MEDIUM—future material data must stay exact-grade/condition sourced; LOW—continue production/analytics feedback review. Next recommended phase is source-first Materials depth, then Extrusion only after a similarly documented calculator/guide brief.

### 2026-07-22 — Phase 3 Injection Molding depth expansion

- Scope: expanded the public site from 28 HTML files / 14 calculators / 4 guides to 57 HTML files / 34 calculators / 13 guides (56 indexable URLs; 404 remains noindex). The approved global container, width, spacing, panel, grid, flex, responsive, and calculator-layout CSS was not changed. The owner’s locked reference-layout rule remains controlling.
- Research and selection: reviewed current official Autodesk Moldflow runner/sprue documentation, BASF cooling and grade-processing/regrind guidance, ENGEL machine-data and tie-bar/platen examples, and ARBURG cycle-time material. Chosen tools answer separate shop-floor questions rather than creating unit-swapped copies: runner/sprue geometry; screw stroke, injection-unit utilization, residence, recovery, fill and rate; platen/tie-bar/mold-height fit; shift/OEE/scrap-adjusted output; regrind/masterbatch/purchase planning; machine allocation and commercial break-even. Each page names its source type and explicitly retains the machine/mold/material/trial validation boundary.
- New calculators: Runner Volume, Runner Weight, Sprue Volume, Screw Stroke, Injection Unit Utilization, Residence Time, Screw Recovery Time, Fill Time, Injection Rate, Platen Fit, Tie-Bar Clearance, Mold Height Compatibility, Parts Per Shift, OEE Capacity, Scrap-Adjusted Output, Regrind Blend, Masterbatch Dosage, Resin Purchase Quantity, Machine Cost Per Part, and Break-Even Volume. `assets/js/phase3-calculators.js` owns their isolated calculator configuration; existing `calculators.js` and its 14-tool contract remain intact.
- New guides: machine sizing workflow; runner vs hot-runner implications; production material usage; scrap and regrind planning; platen/tie-bar/mold-fit checks; solid vs melt density; resin-datasheet interpretation; calculator common mistakes; and cycle-time workflow. These are linked into the new calculator/hub workflows and do not assert generic material properties or CAE results.
- Build and linking: added `phase3-pages.mjs` before asset refresh in the static build. It writes crawlable self-canonical pages, adds unique metadata/structured data, updates Homepage, Tools, Injection Molding, Materials, and Guides hubs by content insertion only, and removes then rewrites Phase 3 sitemap URLs on every build so duplicate sitemap entries cannot accumulate.
- Verification: `verify.mjs` reports 57 HTML pages, 56 indexable pages, 57 unique titles/canonicals, 56 sitemap URLs, and no issues. Markup, content-value, pre-expansion, legacy and Phase 3 calculator math, calculator UI, consent, JavaScript syntax, and diff checks passed. Browser rendering verified finite default outputs, field wrappers, one H1, no console errors, and no horizontal overflow across all 20 new calculator pages; desktop and 390px mobile samples covered runner volume, screw stroke, platen fit, parts per shift, regrind blend, and break-even volume. Mobile fields were contained at 345px.
- Remaining risk / next priority: no page converts a simplified check into a machine-selection, mold-release, supplier-qualification, or simulation claim. Before any later process-family expansion, add only individually sourced topics and consider publishing truthful author/reviewer information if it becomes available; do not add generic resin-property tables or further calculator variants merely to increase page count.
- Production verification after commit `5f474ea`: cache-bypassed `https://plasticscalc.com/tools/injection-molding/runner-volume.html` served its self-canonical, loaded `phase3-calculators.js`, rendered the default 22.62 cm³ result, had one H1, and had no desktop horizontal overflow.

### 2026-07-18 — Materials content-width hierarchy correction

- Scope: corrected the Materials hub’s inconsistent desktop width hierarchy without changing calculator DOM, formulas, JavaScript behavior, URLs, SEO metadata, or the established industrial engineering-reference visual direction. The same shared width-system principles remain in effect for the other hubs, guides, legal pages, and calculator reference areas.
- Root cause: the previous Materials restructuring rule in `enrich-layout.mjs` only matched a following `section.wrap.section.wash`. The current generated workflow already used `section.wrap.section.material-data-workflow`, so the rule silently did not match. The upper cards, density heading/paragraph, table, and follow-up notes consequently remained one generic `.wrap section`, while the workflow alone had the narrower reference measure. This caused readable prose to inherit the wide table area and created the visible mismatch.
- Structural repair: the generated Materials source now has explicit content-type regions: `.materials-page-shell` (1120px page/data shell), `.materials-tool-cards` (760px task-card measure), `.materials-readable-copy` (720px heading and explanatory copy), `.materials-table-area` (1120px technical table measure), `.materials-reference-notes` (720px source/limitation/link copy), and `.material-data-workflow` with a matching 1120px shell and 720px header/copy measure. They share a left alignment inside the page shell but no longer force prose, tables, cards, and workflow content into one width.
- CSS system: added named `--measure-cards`, `--measure-readable`, and `--measure-data` tokens instead of changing the site-wide `.wrap` width. Desktop cards are two columns only inside their bounded card region; at 760px and below they become one column. Table data retains its required wide working area, while general paragraphs deliberately cannot inherit the table line length. Existing hub workflow, calculator reference/workstation, guide, and legal measures were retained so this is a targeted width-system repair rather than a visual redesign.
- Regression coverage: `pre-expansion-audit-tests.mjs` now requires all five Materials width-region classes and fails if the obsolete single-width `.materials-workbench` structure returns. `refresh-assets.mjs` advances the generated stylesheet query to `20260718-width-1` so the deployed CSS is not masked by cache.
- Local rendered verification: at 1280px, the page shell/table/workflow measured 1120px, cards 760px, and density/workflow explanatory copy plus table notes 720px; all began on the same x-position and no horizontal overflow occurred. The desktop screenshot specifically confirmed the density heading and paragraph use a readable line length above the full-width reference table, followed by the aligned workflow. At 390px, cards collapse to one 345px column, the readable/table/workflow regions are each 345px, and there is no horizontal overflow.
- Mandatory Quality Gate: [x] automated checks passed (`pre-expansion-audit-tests.mjs`, `content-value-tests.mjs`, `markup-tests.mjs`, `verify.mjs`, `calculator-tests.mjs`, `calculator-ui-tests.mjs`, `consent-tests.mjs`, JavaScript syntax, and `git diff --check`); [x] representative pages visually checked; [x] five structurally different calculators visually checked; [x] desktop checked; [x] mobile checked; [x] no new broken layout; [x] no calculator regression; [x] handover updated.
- Production verification after commit `8290bf4`: `plasticscalc.com/tools/materials/` served stylesheet release `20260718-width-1`. At 1280px, the deployed shell/table/workflow were 1120px, cards were 760px, and readable heading/paragraph/note/workflow copy were 720px with the same left alignment and no horizontal overflow. At 390px, cards were one column and readable/table/workflow regions were 345px with no horizontal overflow. The deployed desktop screenshot confirmed the intended hierarchy: readable density context above the wider technical table, then an aligned workflow rather than an unrelated narrow panel.

### 2026-07-18 — Pre-Expansion Quality & Value Audit

- Scope audited: all 28 public HTML files (27 indexable sitemap pages plus the noindex 404): homepage; Tools, Injection Molding, Materials, and Guides hubs; all 14 calculators; all four guides; About/Method; Contact; Privacy; and Disclaimer. The audit combined generated-source review, page-purpose and value review, production rendering before changes, local rendering after changes, automated checks, and current official Google documentation. No new URL or calculator was created.
- Content inventory and audit outcome: the 14 calculator pages each retain a distinct formula/example plus tool-specific input-source, next-decision, sanity-check, and limitation content; the four guides each answer a distinct problem and retain source links rather than receiving mechanically repeated FAQ or filler additions. The actual low-value/template risk was concentrated in six navigational/editorial surfaces: the homepage's generic final strip, the Tools and Injection hub's shallow four-card decision blocks, the Materials hub's shallow state cards, the short Guides directory, and About's incomplete published method. The Guides hub was retained as a necessary directory because its reference protocol and four distinct guide destinations serve an independent navigation purpose; no artificial expansion was added.
- Horizontal/layout finding: a single 1320px shared measure was applied too broadly. At wide desktop widths, short decision content and explanatory panels could become overly long; meanwhile calculator reference, material data, guide, and legal content need different readable measures. The shared CSS now uses a 1260px general measure, 1120px reference/workstation measure, and 780px explanatory measure. Hub workflows, Materials, homepage evidence, calculator reference/decision areas, guides, and legal reading layouts now opt into the relevant measure instead of receiving one global rectangle.
- Content-driven UI remediation: replaced the Tools and Injection Molding hubs' repeated short four-column card blocks with compact evidence-led workflow rows: documented starting evidence on the left and linked next calculation/cross-check on the right. The Tools route now explicitly connects part/geometry, injection unit, thermal/output, capacity/quality, and material/cost; the Injection route distinguishes mold opening/clamp, complete shot/injection unit, cooling/cycle, and good-output/commercial checks. This is a workflow map, not a larger generic panel.
- Homepage remediation: replaced the generic technical-handoff tiles with three practical evidence records — parting-plane, shot/process, and production/cost — each naming the record to bring, the first tools to use, and the separate validation boundary. The homepage now more directly answers what PlasticsCalc calculates, where to begin, and why it differs from a generic calculator directory.
- Materials remediation: retained the two cited BASF solid-density examples and replaced shallow data-selection cards with a responsive property/source/used-by/limitation reference. It covers solid density, melt density, linear shrinkage, thermal diffusivity, and purchase mass/price with explicit calculator links and non-substitution boundaries. No unsupported numeric material-property table or inferred polymer-family defaults were added. The table is a full-width technical reference on desktop and becomes labelled property records on mobile, with no horizontal overflow.
- Calculator-value remediation: calculator formulas and runtime logic were not changed. Clamp Tonnage, Shot Size, Cooling Time, and Material Cost now show a compact, topic-specific decision chain between the calculator result and the reference sections (for example, complete shot → cushion → melt-density basis → documented injection-unit check). The other ten calculators already had distinct source/input, next-decision, sanity-check, and failure-boundary blocks and were retained rather than padded with repetitive content.
- Trust/Method remediation: About/Method now publishes a source hierarchy (machine maker, exact-grade supplier data, standards/association, then established engineering reference), a rule for retaining generic assumptions as estimates, and a traceable correction path through Contact. No author credential, corporate affiliation, certification, or independent review claim was invented.
- Contact, Privacy, and Disclaimer audit: Contact continues to use the owner-supplied `canghun13@naver.com`; Privacy accurately describes opt-in GA4 and local preference storage; Disclaimer remains consistent with calculator limitations. No advertising feature was added or presented as currently active.
- Official guidance consulted: [Google Search Central — helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content); [Google Search spam policies — scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies); and [Google AdSense — make pages ready](https://support.google.com/adsense/answer/7299563?hl=en-EN). The implementation uses these as an audit framework, not an approval checklist or guarantee.
- Google/AdSense quality audit: consulted current official Google Search Central people-first guidance, scaled-content-abuse policy, and AdSense page-readiness guidance. **High risk:** there is no public named author or qualified technical-review identity and no evidence can be invented; this needs an owner-provided identity/review policy before a broad authority expansion. **Medium risk:** the site remains a small first-release corpus, 14 calculators share a visible structural shell, and source citation depth is uneven outside the most safety/material/cost-sensitive content; do not mass-generate phase-3 pages before a per-topic primary-source plan exists. **Low risk:** the site has a clear injection-molding purpose, working and discoverable navigation, transparent estimate boundaries, public Contact/Privacy/Disclaimer pages, static crawlable content, self-canonicals, and no generated near-duplicate URL set. These findings are quality-risk assessment only, not an AdSense approval prediction.
- Pre-expansion decision: do not begin a large third-phase expansion yet. The code and UI are stable enough for carefully sourced, individually reviewed additions, but a mass page expansion remains blocked until the owner chooses how to publish accurate authorship/review context and the next calculator/guide topic has a cited primary-source and unique-use-case brief.
- New regression coverage: added `pre-expansion-audit-tests.mjs` and updated `content-value-tests.mjs` so future builds must retain the homepage evidence records, both hub workflow maps, the Materials property map, four critical calculator decision chains, and About source hierarchy.
- Rendered verification after changes: desktop (1280px) and mobile (390px) checks covered Homepage, Tools, Injection Molding, Materials, Guides hub, all four guides, About/Method, Contact, Privacy, and five structurally different calculators. A production desktop sweep also covered all 28 public files before changes. Post-change local rendering had one H1 per sampled page, no horizontal overflow, intact navigation, readable measures, stacked mobile material records, and zero calculator label/input/unit ordering failures. Visual inspection specifically covered the Tools workflow rows, Materials table/stacked mobile records, and Shot Size decision chain.
- Mandatory Quality Gate: [x] automated checks passed (`pre-expansion-audit-tests.mjs`, `content-value-tests.mjs`, `markup-tests.mjs`, `verify.mjs`, `calculator-tests.mjs`, `calculator-ui-tests.mjs`, `consent-tests.mjs`, JavaScript syntax, and `git diff --check`); [x] representative pages visually checked; [x] representative calculators visually checked; [x] desktop checked; [x] mobile checked; [x] no new broken layout; [x] no calculator regression; [x] handover updated.
- Production verification after commit `1df8909`: `plasticscalc.com` served stylesheet release `20260718-audit-1`. At both 1280px and 390px, the live homepage, Tools, Injection Molding, Materials, Guides hub, all four guides, About/Method, Contact, Privacy, and five structurally different calculators each had one H1, no horizontal overflow, and the expected new workflow/property/decision-chain structures. All sampled calculator fields retained correct label/input/unit ordering; the Materials table became labelled stacked records at mobile width.

### 2026-07-18 — Shared spacing calibration (content-driven density)

- Scope: corrected shared vertical spacing across the 28 public HTML pages without changing the industrial engineering-reference visual direction, calculator formulas, calculator DOM, page URLs, or SEO content.
- Root cause: the original visual system retained a 50px section default (later reduced to 38px) alongside 19–20px reference/panel padding, 28px calculator content-grid margins, 20px guide-protocol cells, and a 28px narrow-screen hub override. Short information blocks therefore inherited the same large vertical footprint as long-form sections.
- Shared fix in `assets/css/site.css`: added named spacing tokens and applied them at the shared component boundary. Desktop sections now use 32px vertical padding; standard cards/reference/decision/guide/material panels use 16px; dense hub cards use 14px; reference grids use 12px gaps and 20px block margins. Mobile uses 24px sections, 14px panels, 18px reference-grid margins, and 22px compact hub sections. Guide protocol cells, Materials follow-up, and hub evidence spacing now follow the same rhythm.
- The calculator workstation and `.calc-field` contract were deliberately excluded from this calibration. This preserves the established label → input → unit component layout and prevents a repeat of the prior global-form regression.
- Added `refresh-assets.mjs` as the final static-build step and moved generated pages to stylesheet release `20260718-spacing-1`, so a deployed CSS update is not hidden behind the previous cached stylesheet query string. It recursively updates generated HTML only; it does not alter page content.
- Rendered verification: reviewed homepage, Tools, Injection Molding, Materials, a representative guide, About, and all 14 calculator pages at the default desktop viewport and 390px mobile viewport. All reviewed pages had one H1, loaded the new stylesheet, had no horizontal overflow, and used the expected 32px/16px desktop or 24px/14px mobile shared spacing. Hub decision sections correctly use the tighter 28px/22px section treatment.
- Production verification after commit `94ba4b9`: `plasticscalc.com` served stylesheet release `20260718-spacing-1`. Homepage, Tools, Injection Molding, Materials, a guide, About, and five structurally different calculators were rechecked at 1280px and 390px. Every sampled page had one H1, no horizontal overflow, and the deployed 32px/16px desktop or 24px/14px mobile spacing; the five calculators had no label/input/unit containment or ordering failures.
- Calculator regression result: every calculator retained a contained, vertical label/input/unit field component at desktop and mobile (0 field-order or containment failures across all 14 pages). No calculator formulas or interaction logic changed.
- Mandatory Quality Gate: [x] automated checks passed (`content-value-tests.mjs`, `markup-tests.mjs`, `verify.mjs`, `calculator-tests.mjs`, `calculator-ui-tests.mjs`, `consent-tests.mjs`, JavaScript syntax, and `git diff --check`); [x] representative pages visually checked; [x] representative calculators and all calculator forms checked; [x] desktop checked; [x] mobile checked; [x] no new broken layout; [x] no calculator regression; [x] handover updated.
- Remaining follow-up: after every later shared layout change, retain this token-based spacing system and repeat the Quality Gate. Avoid reintroducing fixed minimum heights or page-specific vertical-spacing overrides for short content blocks.

### 2026-07-18 — Content & Value Audit (people-first and AdSense-readiness)

- Scope audited: 28 public HTML files (27 indexable): homepage; Tools, Injection Molding, Materials, and Guides hubs; all 14 calculators; four guides; About; Contact; Privacy; Disclaimer; and 404. The audit used rendered-page review, source review, calculator behavior checks, internal-link/metadata checks, and current official Google guidance rather than an approval prediction.
- Official criteria consulted: Google Search Central’s people-first guidance (original, satisfying, focused, well-sourced content); Google Search spam policy on scaled content abuse; Google AdSense guidance on unique/relevant content, clear navigation, transparency, and site-wide review. Approval is not guaranteed by these changes.
- Audit finding: 18 pages had a thin/repetitive-content risk despite having working functionality—14 calculators reused the same operational headings and FAQ, three hubs relied on generic “choose/before using” messaging, and About did not yet make the maintenance/correction method concrete. Homepage, four focused guides, Contact, Privacy, Disclaimer, and 404 were retained because they already serve distinct visitor, transparency, or navigational purposes.
- Direct remediation: all 14 calculator pages now replace generic operational copy and identical FAQs with tool-specific input-source, next-decision, sanity-check, and failure-boundary content. No calculator URL or formula was added or changed. Examples: shot tools now distinguish measured shot records from machine rating basis; cycle/output tools distinguish gross output from uptime/yield; shrinkage and resin-weight tools specify grade/direction/solid-vs-melt evidence; cost tools define their accounting boundary.
- Hub remediation: Tools and Injection Molding now present decision evidence and cross-checks rather than generic calls to choose a tool. Materials now documents a constrained data-selection workflow for solid versus melt density, filled/conditioned grades, and cost inputs, while retaining only cited grade-specific density examples instead of expanding an unsupported generic table.
- Trust remediation: About now states the published calculation lifecycle, limits, correction path, and absence of machine-maker/qualification claims. Contact remains the route for traceable technical correction suggestions.
- Added `content-value-tests.mjs` to enforce distinct calculator decision blocks and FAQs, absence of the removed generic calculator filler, concrete hub evidence, Materials data workflow, and method transparency after every static rebuild. Automated content, markup, metadata/link, calculator, calculator-UI, consent, and JavaScript checks pass before deployment; production render verification follows this content release.
- During rendered audit, found a build-order regression in the first content release: a broad layout pattern moved Formula/Inputs/Worked example into the decision grid. The value-content headings now carry a build-only marker, the layout pass targets only those marked headings, and `content-value-tests.mjs` now asserts that all 14 calculators retain the three reference blocks separately from the four decision blocks. The correction is included before final deployment verification.
- Final public-render audit after commit `c15088f`: homepage, Tools, Injection Molding, Materials, Guides, a representative guide, About, Contact, Privacy, Disclaimer, and 404 were rendered at desktop and 390px mobile widths. All had expected H1s and no horizontal overflow. The new hub evidence grids are four columns on desktop and one column at mobile width.
- All 14 calculator pages were rendered at desktop and 390px after the build-order correction. Every page retained exactly three Formula/Inputs/Worked-example reference blocks plus four distinct decision/limitation blocks; no generic calculator heading leaked into the decision area, no content panel was clipped, default results were finite, and mobile label/input/unit components remained contained in one field column. Browser console error audit was empty.
- Mandatory Quality Gate completion for this release: [x] automated checks passed (`content-value-tests.mjs`, markup, metadata/link, calculator, calculator UI, consent, syntax, diff); [x] representative pages visually checked; [x] all calculator content structures rendered; [x] desktop checked; [x] mobile checked; [x] no new broken layout; [x] no calculator regression; [x] handover updated.
- Remaining AdSense/quality uncertainty (not an approval prediction): the site is still a small first-release corpus; it has no published author or independent technical-review identity because none has been provided; and it needs continued grade-specific primary-source review plus real visitor feedback/usage evidence. Do not add mass calculator pages or generic material tables to address this. Before broader expansion, add only source-backed content with a distinct shop-floor question, confirm any author/reviewer information that can be truthfully published, and review Search Console/GA4 feedback once real traffic exists.

### 2026-07-18 — Layout density and information-hierarchy calibration

- Guides hub refinement: removed the oversized, repetitive “How to use a guide with a calculator” wash panel and its nested technical-note box. It is now a compact `Reference protocol` strip with Calculate / Check / Validate steps, preserving the engineering-use boundary without duplicating the guide cards or leaving a large low-information panel.
- The protocol uses a two-part desktop grid and intentional one-column mobile fallback. `enrich-site-pages.mjs` owns the markup so the refinement survives the static rebuild; the shared CSS deployment reference advances to `v=20260718-layout-3`.
- Production verification after commit `55dd3e9`: `/guides/` no longer exposes the old heading or its oversized technical-note box. The protocol is 104px high at the 1440px desktop viewport (475px title / 845px steps) and folds to a 359px single-column panel at 390px, with no horizontal overflow in either case.
- Formula-panel regression correction: guide formulas inherited the generic `.formula { overflow:auto }` behavior after their guide-specific padding and borders were removed, which created an unnecessary internal scrollbar and detached `ƒ(x)` marker. Guide and calculator-reference formulas now explicitly use visible overflow, normal wrapping, static positioning, and no pseudo-marker; formula text must be fully readable without an internal scroll. CSS deployment version advances to `v=20260718-layout-4`.
- Production verification after commit `7a435ef`: the Shot Size & Barrel Capacity guide formula has `overflow: visible`, no pseudo-marker, and equal client/scroll dimensions at desktop. At 390px it wraps into two normal lines (50px height) inside its panel with no page overflow or internal scrollbar.
- Scope was deliberately limited to quality correction of the existing carbon/paper/orange/lime industrial engineering-reference system. No calculator formula, URL, canonical, navigation architecture, or calculator input DOM contract was changed.
- Added `enrich-layout.mjs` as the final repeatable build step. It turns the existing calculator explanation content into distinct responsive reference, decision, caution/limitation, FAQ, and related-tool panels; it also converts the four guide pages and About/Privacy/Disclaimer/Contact pages from long undifferentiated document flows into grouped reading panels. The source content remains static, crawlable, and is regenerated consistently by `build-pages.mjs`.
- Desktop density calibration in `assets/css/site.css`: content measure is now 1320px with a 94% responsive shell; standard section rhythm is 38px; hero padding and its pale-side treatment were tightened; dense tool grids now use `auto-fit` rather than retaining empty `auto-fill` columns; card padding/minimum height were reduced without changing the square-edged visual language.
- Materials hub was rebuilt as a purpose-specific workbench: the weight/cost tool path occupies the main panel, while grade-density guidance is a separate, visible reference aside. This removes the previous left-weighted two-card layout and uses the available desktop width without treating solid density as melt density.
- Calculator pages now group Formula/Inputs/Worked example, operational decision guidance, caution/limitations, FAQ, and related tools into visually distinct blocks. At 900px and below those blocks intentionally fold to one column. The dedicated `.calc-workstation` / `.calc-field` form contract was not overridden, preventing a repeat of the label/input/unit regression.
- Automated validation after regeneration passed: `markup-tests.mjs` (28 pages), `verify.mjs` (27 indexable pages, unique metadata/canonicals, sitemap and links), `calculator-tests.mjs` (14/14), `calculator-ui-tests.mjs` (all calculator field wrappers and mobile fallback), `consent-tests.mjs`, JavaScript syntax check, and `git diff --check`.
- The shared stylesheet reference now carries the explicit `v=20260718-layout-2` deployment version. This is a targeted cache-busting reference for this layout release only, so a browser cannot combine newly generated HTML with a stale shared stylesheet during GitHub Pages propagation.
- Structural coverage check confirmed layout panels on all 14 calculator pages, all four guides, all four legal/contact pages, and the Materials hub.
- Production desktop inspection confirmed the denser Materials workbench and Shot Size workstation use the intended 1320px desktop measure with no horizontal overflow. The first 390px mobile inspection found a homepage-only overflow: the late desktop `.tool-index` width override superseded the older mobile collapse. The responsive override now explicitly returns `.tool-index` to one column at 900px and below; the stylesheet deployment version was advanced to `v=20260718-layout-2` for the corrective release. Final production mobile recheck follows that release.
- Final public-render audit after commit `78ebf76`: homepage, Tools hub, Injection Molding hub, Materials hub, Guides hub, a representative guide, About, Privacy, Disclaimer, Contact, and 404 were inspected at desktop and 390px mobile widths. All had their expected H1 and no horizontal overflow. Materials renders as a 632px main / 539px reference workbench on desktop and a 345px one-column flow on mobile; guide/legal reading panels likewise collapse cleanly.
- All 14 calculator pages were rendered at desktop and 390px. Every page had finite default output, no `NaN`/`undefined`/`Infinity`, no horizontal overflow, contained label/input/unit elements, and vertical label → input → unit order. At mobile, every calculator form used a single 293px field column and every new explanatory panel used one column. Browser interaction regression checks changed, calculated, and reset Clamp Tonnage, Shot Size, Cooling Time, Material Cost, and Mold Shrinkage; each reset restored its default and Material Cost changed from 0.13 to 2.49 per part under a deliberately large mass input. No browser console errors were reported.
- Mandatory Quality Gate completion for this release: [x] automated checks passed; [x] representative pages visually checked; [x] representative calculators visually checked; [x] desktop checked; [x] mobile checked; [x] no new broken layout; [x] no calculator regression; [x] handover updated. No remaining layout issue is known from this release.

### 2026-07-18 — Foundation and initial calculator release

- Reviewed `README.md`, this handover, Git status, origin remote, `main` branch, and CNAME (`plasticscalc.com`) before implementation.
- Competitive/search-intent review: calculator SERPs are populated by simple single-purpose tools. Useful opportunities are transparent assumptions, linked sizing/process/cost workflow, static crawlable explanatory pages, and tools for capacity, scrap, utilization and amortization—not only clamp/shot inputs. References reviewed included KEYENCE injection-molding formulas, MIT course material on clamp force, BASF cooling-time material, and current industry calculator implementations.
- Built static shared design system in `assets/css/site.css`; created technical, responsive header, navigation, footer, breadcrumbs, cards, formula and result layouts.
- Added homepage, tools hub, injection molding category, materials expansion category, guides structure, about, privacy, disclaimer and 404 page.
- Implemented 14 working calculators using the shared `assets/js/calculators.js` configuration: clamp tonnage, shot size, shot volume, projected area, cycle time, cooling time, parts/hour, cavity count, mold shrinkage, resin weight, material cost per part, scrap rate, machine utilization, and mold amortization.
- Every calculator has a self-canonical static URL, unique title/description/H1, Open Graph basics, SoftwareApplication schema, calculator UI, formula/method, inputs, worked-example guidance, limitations, FAQ, and related tools.
- Formula approach: clamp force is projected area × estimated cavity pressure × safety factor; shot mass aggregates parts/runner/cushion; volume/mass use density; cycle is phase sum; cooling uses the standard one-dimensional flat-wall Fourier-style estimate; output/cavity calculations use available time; cost and production calculations use explicit input assumptions. All tools warn that results are estimates and require validation using material/machine/mold data and trials.
- Added GA4 once globally through `assets/js/site.js` using `G-4HCMML5ENX`; localhost is excluded. Added `robots.txt`, `sitemap.xml`, `llms.txt`, and basic SVG favicon. `CNAME` was preserved.
- `build-pages.mjs` is the static-page generator. It is a development helper only; generated HTML is committed for GitHub Pages crawlability.

### 2026-07-18 — Source-reviewed interpretation guides

- Added two substantive, static guides and linked them from the Guides hub and sitemap:
  - `guides/clamp-force-and-projected-area.html`
  - `guides/cooling-time-estimates.html`
- Clamp guide records the projection-area/cavity-pressure distinction and a validation sequence. It links to KEYENCE’s injection molding formula reference and MIT manufacturing course material.
- Cooling guide documents the one-dimensional estimate’s inputs and omissions, plus a controlled validation method. It links to BASF’s cooling-time technical information and Autodesk Moldflow documentation.
- Re-ran `verify.mjs`: 25 HTML pages, 25 unique titles, 25 unique canonicals, zero missing local absolute links. `git diff --check` passed.

### 2026-07-18 — Shot-size machine-match guide

- Added `guides/shot-size-and-barrel-capacity.html` and linked it from the Guides hub and sitemap.
- The guide distinguishes complete shot mass from injection volume, cautions that a quoted PS shot-weight rating is not a material-neutral barrel capacity, and directs users to grade-specific material and injection-unit documentation. It cites ARBURG technical data and a BASF material-data example.
- Re-ran `verify.mjs`: 26 HTML pages, 26 unique titles, 26 unique canonicals, zero missing local absolute links. `git diff --check` passed.

### 2026-07-18 — Cost-estimate interpretation guide

- Added `guides/injection-molding-cost-estimate.html`, linked from the Guides hub and sitemap.
- It defines the cost stack, separates one-time tooling from recurring costs, describes the scope of the material/scrap/amortization calculators, and identifies conversion, quality, post-process and logistics costs that require production data or supplier validation.
- Sources linked: Autodesk Moldflow Cost Adviser and Protolabs cost-factor guidance.
- Re-ran `verify.mjs`: 27 HTML pages, 27 unique titles, 27 unique canonicals, zero missing local absolute links. `git diff --check` passed.

### 2026-07-18 — Calculator input and accessibility hardening

- Updated shared `assets/js/calculators.js` for all 14 calculators: explicit error messages, non-negative numeric validation, domain checks for density, cycle time, cooling temperatures/diffusivity, cavity count, production life, and utilization time.
- Added reset controls, `aria-live`/atomic result feedback, `role="alert"` validation feedback, unit descriptions attached to inputs, and `aria-invalid` state updates.
- Invalid or non-finite calculations no longer display a misleading numeric result; users receive an actionable correction message instead.
- Validation run: `node --check assets/js/calculators.js`, `verify.mjs` (27 unique titles/canonicals with no missing local absolute links), and `git diff --check` all passed.

### 2026-07-18 — First-release full quality audit

- Audited the complete repository, README, handover, branch/remote, file structure, CNAME, robots, llms, sitemap, all 14 calculators, and all 27 generated HTML pages before modifying the existing structure.
- Calculator formula verification: clamp force follows projected area × cavity pressure; shot/volume/mass use the stated density relationships; cycle is the sum of phases; cooling uses the documented flat-wall Fourier-style estimate; output, cavity, scrap, utilization, material cost and amortization formulas match their displayed calculations. Normal-value regression tests now cover all 14 tools in `calculator-tests.mjs`.
- Found and corrected one engineering-definition issue: Keyence defines molding shrinkage as `(cavity − molded part) ÷ cavity`, so Mold Shrinkage now calculates cavity dimension as `molded part ÷ (1 − shrinkage)` rather than multiplying by `(1 + shrinkage)`. The page formula, default result (101.52 mm at 1.5%), worked example, and validation for shrinkage below 100% were updated together.
- Added actual numerical worked examples to every calculator page and clarified that the first release intentionally uses displayed fixed engineering units rather than a unit switcher. Existing input labels make each unit explicit; no implicit unit conversion is claimed.
- Replaced generic related-tool lists with process-flow links: projected area → clamp force; shot size → shot volume/resin weight; cycle/cooling → output/cavity planning; resin weight → cost/scrap/amortization. Relevant guides are linked where they exist.
- Expanded `verify.mjs` to check every indexable page for unique title, description, H1, self-canonical, OG title, structured data, GA4 script, valid local absolute links, exact sitemap membership, robots sitemap directive, and CNAME. `404.html` is deliberately excluded from sitemap.
- Final checks before commit: 14 calculator regression tests passed; JavaScript syntax check passed; 27 HTML pages / 26 indexable pages / 26 sitemap URLs have no audit issues; `git diff --check` passed. GA4 remains centrally loaded once from `assets/js/site.js` with `G-4HCMML5ENX`.

### Current audit status and next priorities

- Current total: 14 calculators, 4 guides, 27 generated HTML files (26 indexable; 404 excluded).
- No new calculator was added because the core workflow did not have a safety- or usability-critical gap; the priority was accuracy and completeness of the initial set.
- Production deployment verification after commit `0217347`: the public Mold Shrinkage page and shared calculator script served the corrected `part ÷ (1 − shrinkage)` formula, the 101.52 mm worked example, and the corrected runtime expression. GitHub Pages propagation is complete.
- Added explicit `noindex,follow` on `404.html`; 404 remains excluded from sitemap. The expanded verifier now asserts this condition alongside canonical, sitemap, robots, CNAME, GA4, and local-link checks.
- Materials hub quality update: added two grade-specific solid-density references for Resin Weight context—BASF Ultramid B3S Q661 (PA6, 1.13 g/cm³) and Ultradur B 4300 G6 HR (PBT-GF30, 1.51 g/cm³), both ISO 1183 basis. Each source is linked and the page distinguishes solid density from melt density. No automatic Shot Volume preset was added because that calculator needs melt density at process conditions, not these solid-density values.
- Production HTTP audit after commit `703296c`: all 26 sitemap URLs returned HTTP 200, served their own self-canonical URL, and referenced the shared GA4 loader exactly once. No public deployment issues were found.
- GA4 basic consent update: `assets/js/site.js` now blocks loading GA4 until a visitor explicitly accepts analytics. The site records a granted/denied choice locally, offers equally available Accept and Decline controls, and provides a Privacy-page control to reopen the choice. This is a conservative basic implementation (no GA request before acceptance), not a substitute for a jurisdiction-specific CMP, legal review, or a consent-mode/TCF integration if those become required.
- Post-change checks: static page generation, `node --check` for site and calculator scripts, all 14 calculator regression tests, `verify.mjs`, and `git diff --check` passed.
- Added `consent-tests.mjs` to regression-test consent behavior without a browser dependency: no GA4 script before a choice, exactly one script after acceptance, no script/banner after a stored decline, and one script after a stored acceptance. The GA call now explicitly uses `window.gtag`, removing reliance on browser global-name lookup. Consent tests, calculator tests, syntax check, verifier, and diff check passed.
- Production verification after commit `eb30841`: the public Privacy page contains the preference control; cache-bypassed public `site.js` contains the consent key, the granted-only GA4 load condition, and explicit `window.gtag` calls. Deployment is complete.
- Content and markup remediation pass: detected character-encoding artifacts in the generated HTML source that could render broken formula symbols, punctuation, and anchor text. Added `sanitize-pages.mjs` to the static generation pipeline and verified no non-ASCII corruption remains in generated HTML.
- Enriched every existing calculator page with tool-specific operational use, primary result drivers, and a common mistake. Added `enrich-tool-pages.mjs` to retain this content after every static regeneration; no new calculator URLs were created.
- Reworked the homepage around machine sizing, cycle/output, and cost workflows. Replaced short About, Privacy, and Disclaimer pages with site-specific explanatory content. Privacy accurately describes opt-in GA4 behavior, and the disclaimer distinguishes estimates from approvals and supplier/process validation.
- Validation after the remediation pass: 27 HTML files, 26 indexable/self-canonical sitemap URLs, no broken local absolute links, no detected non-ASCII corruption in generated HTML, and all 14 calculator regression tests passed.
- Hub and guide enrichment pass: expanded Tools, Injection Molding, Materials, and Guides hubs with decision workflows, scope boundaries, selection guidance, related reference paths, and practical callouts. Added operational FAQ sections to all four existing guides. `enrich-site-pages.mjs` preserves this content across future static builds.
- Re-ran generation, verifier, calculator regression tests, non-ASCII scan, and diff check successfully; no new public URLs were introduced.
- Production verification after commit `0dd882e`: the public homepage workflow, calculator-specific operational content, guide FAQs, and Injection Molding hub workflow all served correctly. The only non-ASCII characters returned by the browser were normal rendered engineering and typography symbols (for example ×, ÷, π, degree, superscript, dash, and copyright), not encoding corruption.
- Next priority: use real material-grade documentation to introduce carefully scoped material presets only where the data source, temperature basis, and limitations can be shown. Then add browser-level interaction tests and review GA4 Realtime/consent requirements before broader SEO expansion.

### Open issues / next actions

1. Production verification on 2026-07-18: `https://plasticscalc.com/` and `https://canghun13.github.io/plasticscalc/` returned HTTP 200. The deployed homepage includes its expected title and self-canonical. The deployed `assets/js/site.js` contains GA4 ID `G-4HCMML5ENX` and its `gtag('config', ...)` call.
2. Validate formulas against material-specific supplier data sheets and add cited long-form guides (especially cooling, shrinkage, pressure and machine capacity) before expanding calculator count.
3. Add a consent solution if legally required for target visitor jurisdictions before relying on GA4 cookies, and confirm an event in the GA4 Realtime report using a normal browser visit.
4. Add automated link/metadata and calculator test scripts when a standard local runtime/toolchain is adopted.

### Baseline — Project Initialization

- PlasticsCalc niche selected.
- Domain selected: `plasticscalc.com`.
- Initial project scope and expansion plan documented.
- README and handover baseline created.
- Next step: create the repository and initialize development.

---

## 18. AI AGENT INSTRUCTION

When an AI coding agent receives this repository:

- Read `README.md`.
- Read this entire `handover.md`.
- Inspect the actual code before making assumptions.
- Do not redesign the project architecture without a strong reason.
- Do not mass-generate pages before the reusable structure and formula-validation process are stable.
- Do not change canonical strategy or URL structure casually.
- Do not claim a task is complete unless the code is actually implemented and tested.
- Before ending the session, update this document with exact completed work and the next actionable step.

---

## 19. Mandatory Quality Gate Before Commit / Push

This is a permanent release rule. Apply it before every commit/push for a major change, especially after shared CSS, header/footer, grid/flex/layout, calculator-form, common-component, navigation, or large content/template work.

### 1. Automated checks

Run and maintain reusable automated checks for:

- Broken links
- Malformed HTML
- Duplicate IDs
- JavaScript errors
- Sitemap and internal links
- Calculator default behavior

### 2. Visual regression sampling

Do not rely on source review alone, and do not require a browser pass over every page for every change. Verify these representative page types in a real rendered browser:

- Homepage
- Tools hub
- Injection Molding hub
- Materials hub
- One representative guide/blog page
- About or one legal page

Also verify at least five calculators with different UI structures. Include, where available:

- A simple-input calculator
- A multi-input calculator
- A calculator with unit conversion or differing units
- A calculator with a more detailed result panel
- A calculator combined with a table/reference section

### 3. Desktop and mobile

Check all representative pages and calculators at desktop and mobile viewports. Verify:

- Label/input/unit association
- Overflow and clipped text
- Grid/flex integrity
- Button placement
- Navigation
- Excessive whitespace
- Card/panel alignment
- Result readability

### 4. Full visual-check trigger

Broaden visual checking beyond the representative sample when there is a global CSS or design-system change, calculator common-component change, responsive-breakpoint change, or a known post-deployment visual regression.

### 5. No blind completion

Do not declare UI healthy from code and automated tests alone. When visual verification is available, render and inspect it. If visual verification is unavailable, record that limitation explicitly in this handover and the final work report.

### 6. Required checklist

Before declaring a major task complete, confirm:

- [ ] Automated checks passed
- [ ] Representative pages visually checked
- [ ] Representative calculators visually checked
- [ ] Desktop checked
- [ ] Mobile checked
- [ ] No new broken layout
- [ ] No calculator regression
- [ ] handover.md updated

If this checklist is not complete, the task is not complete.

---

## 20. Approved Reference Layout — Locked Without Owner Approval

The owner has explicitly approved the desktop layout shown in the 2026-07-18 reference captures for the Injection Molding evidence workflow and the Materials data-selection workflow. Treat that rendered relationship as the current baseline design.

- Preserve the overall page container and maximum widths, left/right page padding, section widths, readable text line lengths, and the relationship between panels and technical tables.
- In particular, preserve the dense engineering-reference character: readable copy remains narrower than data tables where the content warrants it, and workflow panels/tables align as one coherent page system rather than inheriting arbitrary full-width or narrow-width overrides.
- Do **not** change global container, `max-width`, spacing-token, shared section, shared panel, grid, flex, responsive-layout, or other site-wide layout CSS without first presenting the proposed visual change and receiving the owner's explicit approval.
- Future work may modify content, functionality, SEO, calculators, metadata, and internal links while preserving this layout baseline.
- If a layout change appears necessary for correctness, accessibility, or a new content type, stop before implementation: explain the reason, affected page types, expected visual difference, and regression-testing plan, then wait for approval. Local page-specific fixes that alter the approved visual relationship are also subject to this rule.
- Any owner-approved layout change must be recorded here with the affected selectors, reference viewport(s), before/after rationale, and production verification result.

---

### 2026-07-18 Markup integrity remediation

- Investigated the deployed Materials-page symptom `resin-weight.html">Resin Weight Calculator` as a shared generation issue, not a one-off content typo.
- Root cause: `build-pages.mjs` built the Materials card grid by applying a substring regex to the already-rendered combined `links` HTML. Each match began at the slug inside an `href` value, so it discarded the opening `<article>`, `<h3>`, and `<a href="...` markup. This affected exactly two cards in `tools/materials/index.html`: Resin Weight Calculator and Material Cost Per Part Calculator.
- Replaced that regex extraction with `materialLinks`, generated directly from the two matching `toolData` records using the same complete-card template as the main tools hub. This removes the fragile HTML-string parsing path.
- Added `markup-tests.mjs` and ran it against all 27 generated HTML files. It fails on visible `.html">` or attribute-like fragments, unclosed/nested anchors, unquoted or missing anchor href values, duplicate IDs, and replacement-character encoding errors. The final run passed.
- Regenerated every public HTML page and re-ran `verify.mjs` (27 HTML files, 26 indexable pages, unique metadata/canonicals, sitemap and link checks), `calculator-tests.mjs` (14/14 calculators), `consent-tests.mjs`, and `git diff --check`; all passed.
- Next action: after the commit is deployed, cache-bypass fetch `https://plasticscalc.com/tools/materials/` and verify that both calculator cards render as complete anchors and that no href fragment appears in visible page text.
- Deployment verification after commit `cb0c759`: cache-bypassed `https://plasticscalc.com/tools/materials/` returned HTTP 200 with both expected full anchors. Its visible text contained neither `resin-weight.html` nor attribute-like `href=`/`src=` fragments.

---

### 2026-07-18 PlasticsCalc visual identity system

- Rebuilt the shared visual system specifically for PlasticsCalc as an industrial engineering-reference workstation. The implementation remains static, image-light, and mobile-first; no generic landing-page template or external design dependency was added.
- Differentiation from the prior shared template: removed the soft teal/blue palette, repeated rounded cards, pill-like controls, centered generic CTA hero, and uniform three-column section rhythm. The new palette uses carbon, warm paper, safety orange, and material-reference lime; radius is zero throughout primary UI.
- Header is now a compact reference-desk masthead with a PC maker's mark, an engineering-reference subtitle, and uppercase tool-index/process/material/field-guide navigation. Footer is split into an engineering-reference statement and compliance/method block rather than a generic link row.
- Homepage is now a workstation composition: a gridded process-question hero with an INPUT -> ESTIMATE -> VERIFY readout; a three-step Geometry/Thermal/Economics process rail; a constraint-led core-tool index; and a compact technical-handoff strip. It no longer uses the previous hero + CTA + repeated card-grid sequence.
- Tool cards now form square-edged, dense reference tiles with category labels and calibration bars instead of floating rounded cards. Generic category, materials, guide, and about pages inherit the same editorial data-panel system.
- Calculator pages use a bordered two-panel work area: a parameter form on a paper field beside a carbon estimate-output panel, with monospace unit labels, technical result labeling, square controls, and responsive single-column fallback. Formula blocks, technical notes, and material-reference tables were restyled as distinct engineering artifacts.
- Added responsive rules for the masthead, workstation hero, process rail, tool index, calculator form, and footer; narrow screens collapse intentionally to one-column work flow rather than retaining a compressed card grid.
- Updated the SVG favicon to use the same carbon/orange/lime PlasticsCalc signal system.
- Validation after redesign: generated all 27 HTML pages; `markup-tests.mjs`, `verify.mjs`, `calculator-tests.mjs`, `consent-tests.mjs`, JavaScript syntax checks, and `git diff --check` passed. SEO URLs, canonicals, page content, and calculator formulas were not changed.
- Next priority: after deployment, verify the production homepage, one calculator, and the Materials table at desktop and mobile widths; retain this visual system for any new tool or guide instead of reintroducing rounded generic-card patterns.
- Deployment verification after commit `1e95d00`: cache-bypassed `https://plasticscalc.com/` returned HTTP 200 with the workstation hero, Geometry/Thermal/Economics process rail, constraint-led tool index, and engineering-reference masthead. The served stylesheet contained the carbon/orange/lime signal palette and responsive layout rules.

---

### 2026-07-18 Calculator UI regression remediation and Contact page

- Root cause of the calculator UI regression: the design-system CSS made the calculator form a two-column grid, while the shared JavaScript emitted each field as three independent direct grid children (`label`, `input`, `unit`). CSS therefore placed a label and a different field's input in adjacent cells, then moved the unit to the next grid cell. The issue was structural, not formula-related, and affected all 14 calculator pages.
- Rebuilt the shared calculator DOM in `assets/js/calculators.js`. Every input is now a self-contained `.calc-field` component containing its semantic `label`, associated input, and `aria-describedby` unit text. The calculator uses `.calc-workstation`, `.calc-input-panel`, `.calc-result-panel`, and `.calc-controls` classes instead of relying on the site-wide `.grid` or generic card layout.
- Added calculator-specific CSS isolation in `assets/css/site.css`: field components are the only form-grid children; desktop retains a two-field work layout; the calculator workstation stacks at 800px and every field stacks at 520px. This preserves the PlasticsCalc workstation design while preventing global card/grid changes from rearranging field internals.
- During runtime testing, found and corrected a separate Projected Area issue: `form.elements['length']` resolves to the form collection's `length` property rather than the input element. Validation now resolves fields with `form.querySelector('[name="…"]')`, restoring the default 204 cm² calculation without changing the formula.
- Added `calculator-ui-tests.mjs` to enforce the wrapper, label/unit association, dedicated workstation classes, mobile field fallback, and all-14-page coverage in future checks.
- Browser-rendered desktop audit: all 14 calculators had contained label/input/unit rectangles, default finite results, no horizontal overflow, and the shared calculator workspace. Browser interaction audit changed an input, clicked Calculate, and reset each calculator; all 14 recalculated and restored the default value. A larger changed value produced a distinct finite formatted result for all 14 tools. A fresh Projected Area browser tab had no console errors.
- Browser-rendered mobile audit at 390px: all 14 calculator forms had one field column, contained labels/inputs/units, result panel below the fields, and no horizontal overflow. Desktop/mobile audits of homepage, tools, injection hub, materials, guides, about, privacy, disclaimer, contact, and 404 found a header, footer, Contact link, H1, and no horizontal overflow.
- Added `contact.html` as a truthful static Contact and feedback policy page. No invented email address, mailbox, or server form was added because no verified contact method exists in the repository. The page covers general inquiries, calculator error reports, technical correction sources, engineering disclaimer, privacy questions, and future verified-contact policy.
- Added Contact to shared header/footer navigation, sitemap, `llms.txt`, and the Privacy Policy's contact guidance. Current totals: 28 HTML pages, 27 indexable sitemap URLs, 14 calculators, and 4 guides.
- Validation before commit: `calculator-ui-tests.mjs`, `markup-tests.mjs`, `verify.mjs`, `calculator-tests.mjs`, `consent-tests.mjs`, JS syntax checks, and `git diff --check` passed.
- Next priority: after deployment, cache-bypass check Contact and a calculator at the production domain; retain `.calc-field` and `.calc-workstation` as the only supported calculator layout contract.
- Deployment verification after commit `52aa581`: cache-bypassed production `calculators.js` included `calc-field`, `calc-workstation`, and the safe query-selector field lookup; `contact.html` returned the published Contact policy. A production-browser Clamp Tonnage audit found three fields with label/input/unit rectangles contained and vertically ordered within each field, no horizontal overflow, and the expected 220 US tons result. The live Contact page has no form, includes Privacy and engineering-disclaimer links, and has no horizontal overflow.

### 2026-07-18 Verified public contact route

- The site owner supplied `canghun13@naver.com` as the verified public contact address. Contact now uses a visible `mailto:` link for general inquiries, calculator feedback/error reports, technical correction suggestions, and privacy questions.
- Updated the Contact copy and Privacy-page contact guidance together. The site remains static and does not add a server-side form, account system, or an invented support channel.

### 2026-07-29

- 메인 페이지 푸터 아래의 디렉토리 뱃지 영역은 사용자가 직접 관리하는 영역이므로 수정·삭제·리팩터링하지 않는다.- https://kittylaunch.com, https://sellwithboost.com 에 등록 (내가 직접함)


### 2026-07-30

- 메인 페이지 푸터 아래의 디렉토리 뱃지 영역은 사용자가 직접 관리하는 영역이므로 수정·삭제·리팩터링하지 않는다.- https://twelve.tools,https://findly.tools 에 등록 (내가 직접함)


### 2026-08-06

- 메인 페이지 푸터 아래의 디렉토리 뱃지 영역은 사용자가 직접 관리하는 영역이므로 수정·삭제·리팩터링하지 않는다.- https://boostdomainrating.com/ 에 등록 (내가 직접함)

---

### 2026-09-07 Regrind Blend targeted search-signal upgrade

- Repository/start state: worked in `C:\Users\song\Documents\ChatGPT\plasticscalc\canonical` on clean `main`, remote `https://github.com/canghun13/plasticscalc.git`, starting commit `25fb6e9661aef0c098e39277215e7b2e84992e5b`. Local HEAD, `origin/main`, and `git ls-remote origin refs/heads/main` matched before editing. Pre-work inventory was 102 public HTML files, 101 indexable/sitemap URLs, and 63 calculator tools. The latest completed cluster remained Plastic Film & Flexible Packaging Test Data Reduction.
- Search signal: used the owner-provided current GSC snapshot as supplied, not reconstructed: approximately 115 impressions, 0 clicks, 0% CTR, average position approximately 4.93, versus the earlier approximately 59 impressions, 0 clicks, and position 5.29. No first-party query export was available in the repository.
- Query/intent review: checked `regrind blend calculator`, `regrind percentage calculator`, `virgin regrind ratio calculator`, `virgin resin regrind blend`, `plastic regrind ratio`, `regrind mix calculator`, `regrind material calculator`, `injection molding regrind percentage`, `regrind dilution`, `virgin resin to regrind ratio`, and recycled/regrind blending variants. The results divide into deterministic batch-recipe/formula intent, material-specific allowable-percentage guidance, vendor blending equipment, and broader recycled-content topics. Only the first group belongs in this calculator.
- SERP/competitor findings: the live Dri-Air page is a quote-led virgin/regrind equipment page with on-the-fly ratio adjustment, not a standalone recipe calculator. The live JeekMould result is a process-guidance article that explains 20 kg regrind plus 80 kg virgin for a 20% total-batch blend and also discusses material-specific trial ranges; it was treated as competitor coverage, never as authority for a generic limit. The legacy CustomPartNet result exposes regrind-ratio controls inside a broad injection-molding cost estimator, but its page could not be safely opened because of its current certificate/fetch failure. The Movacolor MCTC equipment manual provides the authoritative deterministic contract used here: regrind equals batch/shot weight multiplied by regrind percentage, with explicit 20% and 25% examples. Search results also showed repeated shop-floor demand for weighing virgin and regrind in the correct proportions.
- Product gap and gates: the old page exposed only total mass and percentage, promoted regrind mass, buried virgin mass in one detail sentence, used kg only, and did not label total-batch percentage basis or either ratio direction. Gate A PASS (the sustained top-five/zero-click signal aligns with calculator and recipe intent); B PASS (reproducible recipe-information gap); C PASS (weighing/setup handoff is materially clearer); D PASS (pure mass-balance arithmetic with 0%/100% handling and no inferred limits); E PASS (functional and workflow improvement beyond metadata). Decision: **GO**.
- Scope implemented: retained the existing URL, title, and H1 because they already match the primary query. Refined only the description/intro to state the delivered recipe. Added a kg/lb mass-unit selector, a structured recipe table for virgin resin, regrind, total blend, virgin/regrind shares, explicitly labeled Virgin:Regrind and Regrind:Virgin ratios, and human-readable material-only states at 0% and 100%. Hard-coded comparison presets were not added because side-by-side scenario demand was not sufficiently evidenced; users can recalculate any approved percentage. Masterbatch active content, pigment, LDR, additives, recycled-content certification, property prediction, and recommended regrind thresholds remain out of scope.
- Calculation/validation contract: `regrind = total × percentage / 100`; `virgin = total − regrind`; the percentage is explicitly the regrind share of the finished virgin-plus-regrind batch. Total must be finite and greater than zero; percentage must be finite and from 0% through 100%; unsupported units are rejected; number inputs browser-reject literal `NaN`/`Infinity`; invalid states hide the stale recipe. The 20% default is explicitly an arithmetic example, not a recommendation.
- Content/workflow: added weighing guidance, total-batch interpretation, clean/segregated material, material identity, drying/contamination control, scale consistency, lot traceability, production-trial and customer/specification boundaries. Related links are limited to Materials, Injection Molding, Scrap/Regrind planning, Scrap Rate, Resin Purchase Quantity, Material Cost, and a clearly separate Masterbatch workflow.
- Modified runtime/source files: `assets/js/phase3-calculators.js`, `phase3-pages.mjs`, generated `tools/injection-molding/regrind-blend.html`, and `calculator-tests.mjs`. Added `regrind-blend-tests.mjs`; this handover entry is the only documentation change. New public pages: 0. No global CSS, common container/spacing/typography, header, mobile menu, footer, analytics-consent code, sitemap, or hub page was changed. The safe `node phase3-pages.mjs --only=regrind-blend` path alone regenerated the target.
- Independent fixtures: six explicit recipes passed: 100 kg at 20%, 25 kg at 7.5%, 1,000 lb at 30%, 0%, 100%, and a 0.01% very-small boundary. Nine explicit invalid contracts passed: blank/zero total, negative/NaN/Infinity total, negative/over-100/NaN/Infinity percentage, and unsupported unit. Expected masses, percentages, units, and ratio strings are literal fixture values rather than outputs derived from the production implementation.
- Automated regression: every repository `*tests.mjs` suite passed, including registry/page parity 63/63, calculator UI 63 pages, legacy/Phase 3 core 33, consent, content value, DFM 12, energy 12, extrusion 18, film testing 15+3, markup 102 pages, masterbatch 7, mobile header 102 pages, pre-expansion audit, regrind 6+9, thermal 45, validation 32, and validation contrast. `verify.mjs` passed with 102 HTML, 101 indexable, 102 unique titles/canonicals, 101 sitemap URLs, and zero issues. All JS/MJS syntax checks and `git diff --check` passed.
- Browser QA: the local target passed at 390, 768, 900, 1024, 1280, and 1440 px. Homepage, Tool Index, Injection Molding Hub, Materials Hub, Masterbatch Dosage, Resin Purchase Quantity, and Material Cost passed at 390, 1024, and 1440 px (21 page-viewports). All had one H1, zero horizontal overflow, no detected clipping, no broken images, no visible `NaN`/`Infinity`/`undefined`, no header/H1 overlap, usable 42 px or taller controls, expected mobile-menu behavior, and visible footer. Target interactions covered initial/default, 25 kg at 7.5%, 1,000 lb at 30%, recalculation, reset, blank, zero/negative total, blank/over-100 percentage, 0%, 0.01%, 100%, unit selection, and browser-native rejection of `NaN`/`Infinity` literals. Console warnings/errors were zero.
- Readability/contrast: the 390 px screenshot was visually inspected at both the input and recipe/result portions. Computed contrast was 16.36:1 for the primary result and ratio values, 14.52:1 for recipe mass/percentage cells, 10.08:1 for table headers, 10.94:1 for row labels/helper text, 9.60:1 for the result label, 13.88:1 for result detail, 6.06:1 for unit helper text, and 12.25:1 for limitation text; all reviewed normal text exceeds 4.5:1.
- Print/Copy: not applicable. The current calculator architecture has no Copy Result or Print feature, and this change did not remove or alter one.
- Owner-managed protection: homepage suffix after `</footer>` remained exactly 1,731 characters with six badge links, six images, one KittyLaunch badge element, the same 12 `href`/`src` values, and SHA-256 `957B86CBECD60D6D2FE57A7F2D203007B274E7007CACB059A129E2FD854E1521`. Browser rendering found all six links/images and zero broken badge images.
- Post-work inventory remains 102 public HTML files, 101 indexable/sitemap URLs, and 63 tools. HIGH: none. MEDIUM: allowable regrind remains grade/customer/regulatory/process specific; the search diagnosis uses the supplied aggregate GSC snapshot because no current query export is in the repository. Implementation commit `af1cd69f72eb0e8cd4aa8b5f096a20ec721dfafa` received a successful GitHub Pages deployment (Actions run `34072692801`). The exact production URL then passed at 390 and 1024 px: new inputs and recipe were present, 1,000 lb at 30% and 25 kg at 7.5% recalculated correctly, reset restored 500 kg at 20%, result text remained readable, overflow/broken images/visible invalid literals were zero, footer remained present, and console warnings/errors were zero. Operationally ready; the following documentation-only commit records this completed verification without changing runtime output.

---

### 2026-09-11 Long-standing Google Discovered-not-indexed diagnosis — NO-CHANGE

- Repository/start state: worked in `C:\Users\song\Documents\ChatGPT\plasticscalc\canonical` on clean `main`, remote `https://github.com/canghun13/plasticscalc.git`, starting commit `65ae44bc7973f89330234a9a455408d95ea90471`. Before diagnosis, local HEAD, `origin/main`, and `git ls-remote origin refs/heads/main` matched. Pre-work inventory was 102 public HTML files, 101 indexable/sitemap URLs, and 63 calculator tools.
- Coverage evidence: used the owner-provided current weekly snapshot as supplied because no current GSC Coverage export exists in the repository: approximately 1,936 cumulative impressions and 36 clicks, improving recent-seven-day average position, approximately 15 URLs in `Discovered – currently not indexed`, and one DFM Hub URL in `Crawled – currently not indexed`. The six recently deployed Film Testing URLs remain an observation cohort, not a defect cohort: `/tools/film-testing/`, `/tools/film-testing/film-tensile-strength.html`, `/tools/film-testing/film-coefficient-of-friction.html`, `/tools/film-testing/flexible-package-seal-strength.html`, `/tools/film-testing/plastic-film-haze.html`, and `/tools/film-testing/dart-impact-failure-weight.html`. No Film Testing file was changed.
- Older diagnostic cohort and origin: Cooling Time, Cycle Time, Parts per Hour, and Materials Hub date to the 2026-07-18 base build; Runner Volume, Fill Time, and Scrap-Adjusted Output date to the 2026-07-22 Phase 3 expansion; Rib Design Checker and Wall Thickness Uniformity date to the 2026-08-14 DFM cluster. Exact production targets were `/tools/injection-molding/runner-volume.html`, `/tools/injection-molding/cooling-time.html`, `/tools/injection-molding/cycle-time.html`, `/tools/injection-molding/fill-time.html`, `/tools/injection-molding/parts-per-hour.html`, `/tools/injection-molding/scrap-adjusted-output.html`, `/tools/injection-molding/rib-design-checker.html`, `/tools/injection-molding/wall-thickness-uniformity.html`, and `/tools/materials/`. `/tools/injection-molding/injection-molding-part-design-dfm.html` was inspected separately as the crawled-not-indexed comparison.
- Runner Volume evidence: Google still reports the page as discovered but not indexed, while the owner-provided Bing signal is approximately seven impressions, four clicks, 57% CTR, and average position approximately 2.29. This supports continued observation and argues against treating the page as valueless; it does not justify an indexing workaround.
- Crawlability and URL consistency: all ten production URLs returned HTTPS 200, `text/html; charset=utf-8`, with zero redirects. Every page has one exact self-referencing canonical matching its served URL and sitemap URL; Materials correctly uses the trailing-slash `/tools/materials/` canonical. None has a robots meta restriction, `noindex`, `nofollow`, `X-Robots-Tag`, alternate/hreflang conflict, host mismatch, or apex/www mismatch. `robots.txt` allows `/` and names the production sitemap. Every target occurs exactly once in `sitemap.xml`; the full verifier reports 101 sitemap URLs, 101 indexable pages, unique canonicals, and no sitemap issue.
- Production/source alignment: all ten served HTML bodies matched the checked-out source text exactly. Served `sitemap.xml` and `robots.txt` matched after normalizing the expected CRLF-to-LF transport difference. Therefore none of the targets is a stale generated artifact with old canonical, navigation, metadata, or links.
- Internal discoverability: static-HTML inbound-link counts were Runner Volume 5, Cooling Time 16, Cycle Time 11, Fill Time 4, Parts per Hour 8, Scrap-Adjusted Output 2, Rib Design Checker 1, Wall Thickness Uniformity 2, Materials Hub 101, and DFM Hub 8. Runner is linked from Home, Tool Index, Injection Molding Hub, the runner/sprue guide, and Sprue Volume. Fill and Scrap are directly linked from both Tool Index and Injection Molding Hub; Fill also has two process-tool links. Cooling, Cycle, and Parts per Hour have hub, home, guide, and related-tool paths. Materials is in the global primary navigation. Rib's single direct inbound is the semantically correct DFM workflow hub, itself linked from Home, Tool Index, and Injection Molding Hub; Wall is linked from that hub and its measurement guide. The DFM hierarchy is deliberate hub-to-child navigation, not an orphan or broken discovery path. All links are ordinary crawlable anchors.
- Content differentiation: all target titles, H1s, descriptions, canonicals, formulas, inputs, result units, examples, decision uses, and limitations are specific to their calculation or hub. Static visible word counts range from 270 to 648 in the older cohort. Shared Phase 3 framing produces high template-text similarity for Runner versus Sprue (0.763), Fill versus Screw Recovery (0.730), and Scrap-Adjusted Output versus Screw Recovery (0.743), but the user intent and calculation contract remain distinct: geometry volume, volumetric fill duration, and yield-adjusted production output respectively. DFM child pages contain feature-specific ratios, project boundaries, interpretation, validation guidance, and sources; the DFM Hub is a four-step navigation/workflow page rather than a duplicate calculator. No filler expansion or intent-merging change was warranted.
- Renderability/runtime: title, meta description, canonical, H1, intro, formula/method, examples, interpretation, limitations, FAQ/workflow links, and hub copy are present in initial HTML without JavaScript. JavaScript is limited to calculator controls/results and navigation behavior; every referenced local script exists, registry/page parity passes 63/63, and no loader mismatch was found. In the production browser, all ten URLs rendered the expected H1/canonical and full body; all eight calculator pages hydrated finite default results. At a 1,265 px viewport every page had `scrollWidth === clientWidth`, and accumulated console warnings/errors were zero. Runner Volume was interactively recalculated from 10 mm diameter and 1,000 mm total length to 78.54 cm³ with no console error.
- Classification: Runner Volume, Cooling Time, Cycle Time, Fill Time, Parts per Hour, Scrap-Adjusted Output, Rib Design Checker, Wall Thickness Uniformity, and Materials Hub are all **Type 4 — No defect found**. The DFM Hub comparison is also Type 4 at the site layer, while its GSC state remains a separate `Crawled – currently not indexed` selection signal. No Type 1 technical blocker, Type 2 discoverability weakness, or Type 3 content/intent duplication requiring a site change was confirmed.
- Root cause/decision: no actionable site-side root cause was found. The evidence is most consistent with Google crawl scheduling/index selection lag, not blocked crawling, malformed URL signals, orphaning, stale deployment, empty rendering, or indistinguishable intent. Final decision: **NO-CHANGE**. Production changes: 0; new public pages: 0; only this handover record changed. No sitemap timestamp refresh, forced internal-link block, title rewrite, content padding, Film edit, Indexing API submission, or other crawl manipulation was performed.
- Validation/protection: `verify.mjs` passed with 102 HTML files, 101 indexable pages, 102 unique titles/canonicals, 101 sitemap URLs, and zero issues; calculator registry/page parity passed 63/63. The owner-managed homepage suffix after `</footer>` remains 1,731 characters with six badge links, six images, one KittyLaunch badge element, the same 12 `href`/`src` values, and SHA-256 `957B86CBECD60D6D2FE57A7F2D203007B274E7007CACB059A129E2FD854E1521`. No global layout, header, mobile menu, footer, consent, runtime, HTML, CSS, JS, generator, or badge file was touched.
- Post-work inventory remains 102 public HTML files, 101 indexable/sitemap URLs, and 63 tools. HIGH: none. MEDIUM: the diagnosis relies on the owner-provided aggregate Coverage snapshot because the repository contains no current GSC URL export; Google indexing remains externally controlled. Documentation-only commit `da4be1464148ccdc04aa46dd833b7dad3f322ad2` received a successful GitHub Pages deployment (Actions run `34551174949`). After that deployment, Runner Volume again returned HTTP 200 with the exact self-canonical, no `X-Robots-Tag`, and an HTML body matching source; a fresh production-browser load showed the 22.62 cm³ default result, zero horizontal overflow, and zero console warnings/errors. Next observation: after Google has had a normal recrawl window, compare the same exact nine older URLs separately from the six recent Film URLs and the crawled DFM Hub. Re-open site-side work only if a URL develops a changed technical signal (non-200/redirect, robots or canonical mismatch, sitemap omission, broken crawlable path, render failure) or if current URL-level Coverage/export evidence identifies a reproducible shared pattern; otherwise continue observation without forced edits.

---

### 2026-09-25 Parts Per Hour targeted search-signal upgrade

- Repository/start state: worked in `C:\Users\cangh\OneDrive\문서\plasticscalc-source` on clean `main`, remote `https://github.com/canghun13/plasticscalc`, starting commit `f76b81b8eb0a2b45dbe45910896712b6c4f49938`. Before editing, local HEAD, `origin/main`, and `git ls-remote origin refs/heads/main` matched. Pre-work inventory was 102 public HTML files, 101 indexable/sitemap URLs, and 63 calculator tools. The recent Regrind, Film Testing, Extrusion, and indexability work was inspected and left outside this target.
- Search signal and query family: used the owner-provided GSC snapshot as supplied—approximately 115 impressions, zero clicks, 0% CTR, and average position approximately 7.06, versus the earlier approximately 56 impressions, zero clicks, and position 6.79. The supplied query examples include `injection molding parts per hour calculator` (approximately 12 impressions) and `parts per hour calculator` (approximately three). Live searches also reviewed injection-molding production-rate, parts-per-minute, cycle-time/cavity, hourly-output, capacity, parts-per-shift, and machine-output variants. Intent separates into theoretical cycle conversion, cavity multiplication, efficiency/uptime adjustment, scrap-adjusted output, shift output, OEE capacity, and scheduling; this page should own only the first two.
- SERP/competitor findings: the live Improve Your Injection Molding calculator takes cycle time and mold cavitation and returns parts/hour; Calculator Academy exposes cycle time, parts/cycle, parts/minute, parts/hour, and an eight-hour projection while noting downtime/scrap boundaries; MFGCal explicitly distinguishes theoretical `(3,600 ÷ cycle) × parts per cycle` from efficiency and scrap; SalarAnalytics presents a yield-adjusted variant. Search results from CalculatorLib and JeekMould also reinforce the unadjusted cycle/cavity convention. These pages were used to understand product coverage, not as formula authority. Toray's official molding-cycle reference supports the complete-cycle boundary.
- Existing-role analysis: Cycle Time assembles the physical cycle events; Parts Per Hour now converts that complete cycle and active cavities to an uninterrupted theoretical rate; Machine Utilization handles time availability; OEE Capacity handles availability/performance/quality; Scrap-Adjusted Output handles yield; Parts Per Shift handles scheduled duration. No OEE, downtime, scrap, cost, labor, or shift input was copied into this tool.
- Product gap and gates: the previous page asked for planned uptime and returned 432 parts/hour at its 30-second/four-cavity/90% default while calling the result a gross rate. That mixed a time-loss assumption into the primary result even though exact-query competitors and the displayed workflow expect the base theoretical rate, and it omitted cycles/hour and parts/minute. Gate A PASS (sustained top-10, 115-impression, zero-click evidence plus a coherent query family); B PASS (reproducible semantic and result gap); C PASS (theoretical rate breakdown is distinct from Cycle Time/OEE/Scrap/Shift tools); D PASS (deterministic arithmetic and integer-cavity validation); E PASS (a functional correction and clearer handoff are materially better than observation or a title-only edit). Decision: **GO**.
- Scope implemented: retained the URL, title, and H1 `Parts Per Hour Calculator` because they already match the primary query and rank in the top ten. Updated the meta description and intro only because delivered utility changed. Inputs are now cycle time in seconds and positive whole-number **Active cavities**. Removed planned uptime. Primary output is theoretical parts/hour; the result panel also shows theoretical cycles/hour, parts/minute, and parts/cycle. The default is now 30 seconds and four active cavities = 120 cycles/hour, eight parts/minute, and 480 parts/hour. Copy explicitly excludes downtime, microstops, speed loss, startup loss, rejects, disabled cavities, and downstream constraints, then links to the existing capacity tools for those decisions.
- Calculation/validation contract: `cycles/hour = 3,600 ÷ cycle seconds`; `parts/hour = cycles/hour × active cavities`; `parts/minute = parts/hour ÷ 60`; `parts/cycle = active cavities`. Cycle time must be finite and greater than zero. Active cavities must be a positive safe integer; zero, negative, fractional, infinite, and unsupported large integers are rejected. Blank target inputs are rejected, number controls browser-reject literal `NaN`, an infinity-producing exponent resolves to an invalid blank state, and valid extreme finite cycles remain finite. Target-specific significant-digit formatting prevents a very long valid cycle from being misleadingly displayed as zero.
- Content and workflow: formula, input-source guidance, worked example, decision blocks, limitations, FAQ, result labels, and links were aligned to the same theoretical-rate boundary. The page now routes users to Cycle Time, Machine Utilization, OEE Capacity, Scrap-Adjusted Output, and Parts Per Shift rather than attempting to absorb those workflows. No Copy Result or Print control existed, and none was added.
- Modified files: `assets/js/calculators.js`, `assets/css/site.css` (only the target-scoped `.calculator[data-calculator="parts-per-hour"] .rate-summary` selectors), `build-pages.mjs`, `enrich-value-audit.mjs`, `calculator-tests.mjs`, `calculator-registry-tests.mjs` (preserves exact loader-path validation while accepting a cache-busting query), generated `tools/injection-molding/parts-per-hour.html`, and this handover. Added `parts-per-hour-pages.mjs` as a target-only finalizer and `parts-per-hour-tests.mjs` for independent fixtures/validation. `build-pages.mjs` records the canonical source and invokes the scoped finalizer last, but the unsafe full-site generator was not run. New public pages: 0. No global container, spacing, typography, header, menu, footer, consent, sitemap, or unrelated calculator formula changed.
- Independent fixtures: six literal cases passed—60 seconds/one cavity = 60 parts/hour; 30/two = 240; 45/four = 320; default 30/four = 480; 7.5/eight = 3,840; and 3,600/one = one. Each also verifies literal cycles/hour, parts/minute, and parts/cycle expectations. Nine invalid contracts and three extreme finite cases passed independently of the production function.
- Automated regression: all 18 repository `*tests.mjs` suites passed, including registry/page parity 63/63, calculator UI 63 pages, legacy/Phase 3 core 33, consent, content value, DFM 12, energy 12, extrusion 18, film 15+3, markup 102 pages, masterbatch seven, mobile header 102 pages, pre-expansion audit, regrind 6+9, thermal 45, validation 32, validation contrast, and the new Parts Per Hour 6+9+3 suite. `verify.mjs` passed with 102 HTML, 101 indexable, 102 unique titles/canonicals, 101 sitemap URLs, and zero issues. `git diff --check` passed.
- Browser QA: the local target passed at 390, 768, 900, 1024, 1280, and 1440 px. Homepage, Tool Index, Injection Molding Hub, Cycle Time, Scrap-Adjusted Output, and OEE Capacity passed at 390, 1024, and 1440 px (18 related page-viewports; 24 total). All had zero horizontal overflow, no detected header/H1 overlap or visible clipping, zero broken images, zero visible `NaN`/`Infinity`/`undefined`, correct canonicals, and a footer. The target showed minimum 42 px buttons and 43 px inputs at 390 px. Mobile MENU opened, closed with Escape and outside click, and reset correctly at desktop width. Console warnings/errors were zero.
- Interaction QA: browser-tested default 480, changed cycle 45 seconds = 320, changed active cavities two = 160, recalculation, reset to 480, blank cycle, zero/negative cycle, zero/negative/fractional cavity, 0.001-second cycle = 14,400,000, 1,000,000,000-second cycle = 0.0000144, unsupported cavity above `Number.MAX_SAFE_INTEGER`, literal `NaN` rejection, and infinity-producing exponent rejection. Invalid states clear the primary result and all three rate metrics; reset restores defaults.
- Readability/contrast: the complete 390 px page screenshot was visually inspected; the input panel, result stack, formula/example, decision cards, workflow links, and footer remained readable without truncation. Computed contrast was 16.36:1 for the primary result and all three metric values, 16.36:1 for labels, 10.33:1 for result detail, 6.06:1 for unit text, 14.77:1 for decision text, and 6.65:1 for the visible validation error; all reviewed normal text exceeds 4.5:1.
- Owner-managed protection: homepage suffix after `</footer>` remains exactly 1,731 characters, six links, six images, four textual KittyLaunch occurrences/one badge element, and SHA-256 `957B86CBECD60D6D2FE57A7F2D203007B274E7007CACB059A129E2FD854E1521`. Browser rendering at all three homepage widths found six suffix links, six suffix images, and zero broken images. `index.html` has no diff.
- Post-work inventory remains 102 public HTML files, 101 indexable/sitemap URLs, and 63 tools. HIGH: none. MEDIUM: no current query-level GSC export exists in the repository, so the search diagnosis relies on the supplied aggregate snapshot; CTR/index selection remains externally controlled and should be compared again after a normal recrawl window. Implementation commit `215cabdedb6ec0cc291d24d4118708bf6bc663d8` received a successful GitHub Pages deployment (Actions run `36096438490`). The live target then passed at 390 and 1024 px: the cache-busted CSS/JS loaded, 480 parts/hour with 120 cycles/hour/eight parts per minute/four parts per cycle rendered by default, cycle 45 recalculated to 320, two cavities recalculated to 240, Reset restored 480, zero cycle and fractional cavity cleared all results and showed the intended errors, canonical/footer remained correct, and overflow, header/H1 overlap, broken images, visible invalid literals, console warnings, and console errors were all zero. Operationally ready.
