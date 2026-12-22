# Weekly Growth Review — 2026-12-22

## Decision

**EXPANSION GO** — seven long-tail tools and two upgrades, chosen by first-party search signals, missing coverage and commercial value.

## Attachments

GSC Performance (daily rows 2026-09-21 to 12-20), two GSC Coverage exports (through 12-18), GA4 overview (2026-11-24 to 12-21), Bing pages (81 rows) and Bing keywords (909 rows), both undated. Reports were read only and are not in the repository.

## Google Search Console

- Total: 175 clicks, 13,447 impressions, 1.30% CTR, weighted position about 22.6.
- 12-14 to 12-20: 10 clicks / 1,122 impressions / position 24.3. 12-07 to 12-13: 12 / 1,906 / 34.9. The earlier week contains the 12-13 burst below, so the change is not a trend.
- 2026-12-13 alone had 615 impressions at position 57, and 2026-12-03 had 452 at 35.6. These bursts are broad, low-ranking exposure (cost, tonnage, cooling, purging). They show topics Google associates with the site, not proven demand volume.
- Projected Area 62 clicks / 3,089 impressions / 6.4. Parts Per Hour 10 / 1,739 / 7.8. Scrap Rate 9 / 1,676 / 11.3. Cooling Time 4 / 1,056 / 34.1. Clamp Tonnage 3 / 362 / 37.5. Extruder Screw Surface Speed 8 / 92 / 5.0.

## Coverage

- Discovered, not indexed: 8, unchanged (Film hub and five film tools, Fill Time, Rib Design).
- Crawled, not indexed: 6 to 8 on 12-15. New: Gate Seal guide and Scientific Molding guide. Last crawls are July 23 to August 9, so Google judged the old short versions. All eight were deepened on 2026-12-22; no further change now.

## Other traffic

GA4: 23 active users, 20 new, 223 events; sessions Google 10, Bing 7, direct 7. Bing pages show the same strengths and many full-sentence questions about converting shot weight to inches, mold weight, hot runner volume and metric clamp force.

## Signals and choices

| Tool | First-party signal | Search results reviewed | Decision |
| --- | --- | --- | --- |
| Part Cost | GSC cost queries, about 271 impressions, positions 62-88 | Strong quote funnels (Xometry, Formlabs, ZetarMold) for "injection molding cost". Avoid the head term; own breakdown, price at margin, cost by volume, no sign-up | GO: highest commercial value |
| Purge Cost | GSC "mold purging calculator" 225 at 56 | Vendor articles and one vendor calculator; no neutral A/B tool in the results reviewed | GO |
| Shot Size Converter / press transfer | Bing: grams or ounces to inches, press to press, 60 vs 70 mm screw (10+ queries) | Articles with formulas; no two-press tool in the results reviewed | GO |
| Gate Size | GSC 94 at 71-74 | Formula articles and simulation vendors | GO |
| Mold Weight | Bing: 8+ query variants; GSC 1 | A blog post and a formula sheet | GO: weak competition |
| Hot Runner Volume and Residence | Bing: 6 query variants | Barrel residence articles; hot runner covered only in passing | GO: weak competition |
| Extrusion Cost | GSC 55 at 71-89 | Cost-factor articles; general calculators | GO |
| Clamp Tonnage units | 362 at 37.5 plus Bing cm²/bar/kN questions | — | UPGRADE |
| Cooling Time by wall | 1,056 at 34.1 | — | UPGRADE |
| Resin dryer sizing, scrap from kg, injection screw rpm | 1-4 queries each | Not reviewed | BACKLOG |

Competition approach: each page targets a specific task (comparison, conversion, press transfer, short-order cost) instead of the head term, answers the questions people typed, links from the closest existing page, and offers a result competitors do not show together.

## Acceptance

- Arithmetic checked against separately worked values; every input checked for blank, negative and zero; unit switching does not change the result; Reset restores defaults (234 DOM cases).
- All test suites, `verify.mjs` (109 HTML, 108 indexable, 0 issues), all generators idempotent.
- Chrome at 390 and 320 px on every page, and 70 calculators at 390 px with default, blank and very large values.
