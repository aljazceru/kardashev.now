---
title: "Other throughput and the energy baseline — horizon scan 2026-12-03"
status: seed
sources:
  - raw/bootstrap/other-throughput.json
updated: 2026-12-03
---

# Other throughput and the energy baseline

Parent-checked baseline is the Energy Institute 2026 physical-energy-content total energy supply, not a climate pathway.

Scan date 2026-12-03. A row marked parent-checked was re-read the same day. Other rows are scan notes: the quote is in `raw/bootstrap/other-throughput.json` and has not been re-read. Do not promote an unmarked number into another page.

## Findings

### tes-2025-k

- published · statistical-review · 2025 · parent-checked
- Quantity: 600.31 EJ; 1.9022676e13 W; K=0.7279
- Energy Institute Statistical Review of World Energy 2026 total energy supply table, Total World: 600.31 EJ in 2025, 592.18 EJ in 2024; the row's 2025 growth column is 1.7% and the 2015-25 column is 1.4%. Watts, using the specified conversion and only this fetched EJ figure: P = 600.31 × 1e18 / 31557600 = 1.902268e13 W (19.023 TW). K = (log10(P) - 6) / 10 = (log10(1.902268e13) - 6) / 10 = 0.7279. This is the fetched baseline. It is not the unverified operator figure of ~2e13 W. Rounded to two decimals K is 0.73, but the watts are 1.902e13, not 2e13. Method (physical energy content versus substitution) is a separate finding.
- Watts link: baseline
- Source: https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf

### tes-growth-2015-2025

- published · statistical-review · 2015-2025 · parent-checked
- Quantity: 2015-2025 TES series; table columns 1.7% (2025) and 1.4% (2015-25)
- Same Review table, Total World TES in EJ, 2015 through 2025: 523.80, 528.82, 539.02, 553.03, 556.63, 532.75, 560.01, 568.58, 579.16, 592.18, 600.31. The row's 2025 column is 1.7% and its 2015-25 column is 1.4%. Unadjusted ratios of those fetched levels, not a restatement of the table's rate columns: 2016 +0.96%, 2017 +1.93%, 2018 +2.60%, 2019 +0.65%, 2020 -4.29%, 2021 +5.12%, 2022 +1.53%, 2023 +1.86%, 2024 +2.25%, 2025 +1.37% (+8.13 EJ). Unadjusted CAGR (600.31/523.80)^(1/10) - 1 = 1.37%. At a 1.4%/year continuation of the table's 2015-25 column, 1.902e13 W reaches 1e16 W in about 451 years. That extrapolation is arithmetic, not a forecast.
- Watts link: baseline-growth
- Source: https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf

### tes-by-fuel-2025

- published · statistical-review · 2025 · parent-checked
- Quantity: renewables +3.21 EJ of TES in 2025; fossil share 86%
- Same Review, total energy supply by fuel, Total World, columns Oil, Natural gas, Coal, Nuclear, Hydro-electricity, Renewables, Total, for 2024 then 2025: 199.04, 148.72, 165.35, 30.71, 16.10, 32.24, 592.18 then 200.97, 150.70, 166.03, 31.04, 16.12, 35.45, 600.31 EJ. Increments from those rounded cells: renewables +3.21 EJ, gas +1.98, oil +1.93, coal +0.68, nuclear +0.33, hydro +0.02. Renewables were the largest TES increment. The six increments sum to 8.15 EJ versus an 8.13 EJ change in the total, a 0.02 EJ rounding residue. Fossil oil+gas+coal = 517.70 EJ, 517.70/600.31 = 86.2%, matching the Review's '86% of TES'. All six sources rose in absolute EJ.
- Watts link: not-baseline
- Source: https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf

### pec-method

- published · statistical-review · 2026 · scan-note
- Quantity: TES switched to physical energy content method
- The Energy Institute says that in 2025 it moved to the physical energy content method for total energy supply, in line with the IEA, EIA, bp and Eurostat. The Review had previously used a fossil-fuel equivalent method for primary energy consumption. The 600.31 EJ figure and the K=0.7279 baseline are this TES definition, not the older substitution-method primary energy, and not useful energy. The operator baseline of ~2e13 W was not fetched and is not used.
- Watts link: method-caveat-on-baseline
- Source: https://www.energyinst.org/statistical-review/about

### ei-electricity-series

- published · statistical-review · 2015-2025 · parent-checked
- Quantity: 32201.9 TWh; 3673.5 GW average; +3.0% published in 2025
- Same Review, electricity generation, Total World, TWh, 2015 through 2025: 24326.0, 24994.9, 25742.6, 26780.9, 27161.3, 27060.7, 28595.1, 29254.3, 30049.4, 31347.1, 32201.9. The row's 2025 column is 3.0% and its 2015-25 column is 2.8%. Unadjusted 2024-to-2025 ratio: 32201.9/31347.1 - 1 = 2.73% (+854.8 TWh). Average power: 32201.9 TWh/year × 3.6e15 J/TWh / 31557600 s = 3.673500e12 W = 3673.5 GW. This is electricity only, about 19% of the PEC-TES watts, and is not the K baseline.
- Watts link: not-baseline-electricity-subset
- Source: https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf

### ei-generation-by-fuel-2025

- published · statistical-review · 2025 · parent-checked
- Quantity: renewables +861.4 TWh; hydro 4479.2 TWh (+6.1 TWh)
- Same Review, generation by fuel, Total World, 2024 then 2025, columns Oil, Natural gas, Coal, Nuclear, Hydro-electricity, Renewables, Other, Total, TWh: 725.2, 7019.3, 10569.7, 2815.3, 4473.1, 5408.7, 335.8, 31347.1 then 710.9, 7041.6, 10511.0, 2845.4, 4479.2, 6270.1, 343.8, 32201.9. Largest addition is renewables (non-hydro) +861.4 TWh. Then nuclear +30.1, gas +22.3, other +8.0, hydro +6.1. Coal −58.7, oil −14.3. Hydro generation level is 4479.2 TWh. That +6.1 TWh is not a large energy addition relative to solar/wind.
- Watts link: not-baseline
- Source: https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf

### ei-hydro-series

- published · statistical-review · 2015-2025 · parent-checked
- Quantity: 4479.2 TWh hydro; +0.4% in 2025; 1.4%/year 2015-25
- Same Review, hydroelectricity generation, Total World TWh, 2015 through 2025: 3880.1, 4017.6, 4069.6, 4189.5, 4243.6, 4357.9, 4290.4, 4336.3, 4264.9, 4473.1, 4479.2. Published 2025 growth 0.4%; published 2015–25 rate 1.4%. Large hydro is a stock of about 4,479 TWh/year, not a fast throughput adder in 2025.
- Watts link: not-baseline
- Source: https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf

### ember-demand-2025

- published · think-tank · 2026-04-21 · scan-note
- Quantity: 31779 TWh demand; +849 TWh; +2.8%; 3625.3 GW average
- Ember Global Electricity Review 2026: global electricity demand rose 2.8% (+849 TWh) in 2025 to 31,779 TWh, after +4.3% (+1,265 TWh) in 2024, against a 2015–2024 average annual increase of 2.7%. Average power of that demand: 31779 × 3.6e15 / 31557600 = 3.625257e+12 W = 3625.3 GW. Demand, not generation. Not the K baseline. Ember's 2025 +2.8% matches the direction of the EI generation +3.0%, on a slightly smaller TWh base (31,779 demand vs 32,201.9 generation).
- Watts link: not-baseline-electricity-subset
- Source: https://ember-energy.org/latest-insights/global-electricity-review-2026/electricity-demand-and-supply-trends

### ember-source-additions-2025

- published · think-tank · 2026-04-21 · scan-note
- Quantity: solar +636 TWh; wind +205 TWh
- Ember, 2025: solar generation increased by a record 636 TWh (+30%) and alone met 75% of the electricity demand increase of 849 TWh (+2.8%). China contributed +336 TWh of that solar increase, the US +85 TWh, the EU +60 TWh. Wind was the second-largest increase, +205 TWh (+8.2%). Solar added the most TWh of any source in the latest year; wind was second.
- Watts link: not-baseline
- Source: https://ember-energy.org/latest-insights/global-electricity-review-2026/2025-in-review

### ember-solar-multiyear

- published · think-tank · 2015-2025 · scan-note
- Quantity: 256 TWh (2015) to 2778 TWh (2025); +1445 TWh since 2022
- Ember: solar rose from 2,143 TWh in 2024 to 2,778 TWh in 2025 (+30%). Over the last ten years it grew at an average 27% per year, and the annual rate never dropped below 21%. In 2015 solar generated 256 TWh. Output doubled from 1,333 TWh in 2022; the +1,445 TWh over 2023-2025 met half of the +2,862 TWh global electricity demand increase in that window. Average power of the 2025 solar total: 2778 × 3.6e15 / 31557600 = 3.169e11 W = 316.9 GW, against annual capacity additions of hundreds of GW (separate findings).
- Watts link: not-baseline
- Source: https://ember-energy.org/latest-insights/global-electricity-review-2026/2025-in-review

### ground-pv-throughput-ember

- published · think-tank · 2025 · scan-note
- Quantity: 647 GW solar additions in 2025; 582 GW in 2024
- Ember: solar capacity additions were a record 647 GW in 2025, 11% above 2024 (+582 GW). That is the fetched ground-PV deployment rate on this page. Nameplate throughput, not average watts.
- Watts link: not-baseline
- Source: https://ember-energy.org/latest-insights/global-electricity-review-2026/2025-in-review

### ember-implied-generation

- derived · think-tank · 2026-04-21 · scan-note
- Quantity: implied 31746 TWh generation; 3621 GW average
- Ember: renewables were 33.8% and 10,730 TWh; coal was 33.0% and 10,476 TWh. Implied total generation: 10730/0.338 = 31,745.6 TWh and 10476/0.330 = 31,745.5 TWh. Average power of 31,745.6 TWh/year: 3.621442e+12 W = 3621.4 GW. Derived from the two fetched share/TWh pairs, which agree. About 1.4% below the EI generation total of 32,201.9 TWh. Not reconciled here.
- Watts link: not-baseline-electricity-subset
- Source: https://ember-energy.org/latest-insights/global-electricity-review-2026

### irena-capacity-additions-2025

- published · agency · 2026-03-31 · scan-note
- Quantity: solar +511 GW; wind +159 GW; hydro +18.4 GW; geothermal +0.3 GW
- IRENA Renewable Capacity Highlights, 31 March 2026: renewable power capacity increased by 692 GW (+15.5%) in 2025. Solar +511 GW (+27.2%), wind +159 GW (+14.0%), renewable hydropower +18.4 GW (+1.4%), bioenergy +3.4 GW (+2.3%), geothermal +0.3 GW (+1.7%). Solar was about three-quarters of renewable capacity expansion. These are IRENA's own GW figures; they are not merged with Ember or IEA counts.
- Watts link: not-baseline
- Source: https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2026/Mar/IRENA_DAT_RE_capacity_highlights_2026.pdf

### iea-energy-demand-2025

- published · agency · 2025 · scan-note
- Quantity: +8 EJ energy demand; +1.3% in 2025; +2% in 2024
- IEA Global Energy Review 2026, global trends: energy demand grew by 1.3%, or 8 EJ, in 2025, after an increase of 2% in 2024. No absolute 2025 EJ level is stated on this page, so none is computed from the rounded 1.3% and 8 EJ. The +8 EJ increment is close to the EI TES increment of +8.13 EJ, but the two boundaries are not equated here.
- Watts link: not-baseline
- Source: https://www.iea.org/reports/global-energy-review-2026/global-trends

### iea-capacity-and-nuclear-starts

- published · agency · 2025 · scan-note
- Quantity: 800 GW renewable additions; solar 75% (derived 600 GW); batteries ~110 GW; nuclear starts >12 GW
- IEA key findings: renewable capacity additions rose to a record 800 GW, of which solar contributed 75%. Derived, not a separately printed solar-GW total: 0.75 × 800 = 600 GW. Do not merge that with IRENA 511 GW or Ember 647 GW. The same paragraph says battery capacity additions rose by around 40% in 2025 to reach almost 110 GW (the extracted text reads 'reachalmost 110 GW'), more than the highest-ever annual additions from natural gas, and that construction started on over 12 GW of nuclear capacity in 2025. Battery GW and nuclear starts are throughput, not 2025 average generation.
- Watts link: not-baseline
- Source: https://www.iea.org/reports/global-energy-review-2026/key-findings

### fervo-cape-station

- commercial · company · 2026-10-01 · scan-note
- Quantity: 33 MW operating; 400 MW under construction; ~100 MW Phase I
- Fervo Energy, Cape Station: Phase I is approximately 100 MW across three 33-megawatt GeoBlocks. The first GeoBlock produced 33 MW of net power. The other two Phase I GeoBlocks are expected to reach contractual COD by 1 January 2027. An additional 400 MW is already under construction, expected COD in 2028. Fetched operating advanced-geothermal power in this release is 33 MW. That is not a near-term mover of the 1.902e13 W baseline next to solar additions of 511-647 GW/year.
- Watts link: not-baseline
- Source: https://fervoenergy.com/fervo-energy-declares-commercial-operation-at-cape-station-ahead-of-schedule-leading-the-race-for-next-generation-geothermal-energy/

### k-formula

- definitional · reference · 1973 · parent-checked
- Quantity: K=(log10(W)-6)/10; applied K=0.7279
- Wikipedia states Sagan's interpolation: K is the Kardashev type and W is the power used, in watts, via the displayed formula K = (log10(W) - 6) / 10. That is the operator formula. Applied only to the fetched 600.31 EJ PEC-TES figure: P = 600.31 × 1e18 / 31557600 = 1.902268e13 W; K = 0.7279. No other K is published in this file.
- Watts link: formula
- Source: https://en.wikipedia.org/wiki/Kardashev_scale

### pec-efficiency-factors

- published · statistical-review · 2026 · parent-checked
- Quantity: solar PV/wind/hydro 100%; nuclear 33%; geothermal 10%
- Same 2026 Review methodology: efficiency factors used to calculate total energy supply are biomass 33%, concentrating solar 33%, geothermal 10%, hydro 100%, nuclear 33%, ocean 100%, solar PV 100%, tidal 100%, wave 100%, wind 100%. Wind, solar PV and hydro are counted at electrical output; nuclear is grossed up by 1/0.33. That is why a PEC-TES watt total is not interchangeable with a substitution-method primary-energy total.
- Watts link: method-caveat-on-baseline
- Source: https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf

## Bottlenecks recorded by the scan

- Grid, storage and flexibility are not scaling with generation. Kearney in the 2026 Statistical Review: "Grid infrastructure, storage capacity and flexibility solutions are not scaling at the same rate as generation, limiting the system-wide impact of record deployment." Source: https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf
- Solar nameplate throughput (IRENA +511 GW, IEA derived 600 GW, Ember +647 GW(DC)) is not average electrical power. Ember solar generation of 2,778 TWh is about 317 GW average, and much of a year's additions do not generate for the full year.
- Hydro capacity rose 18.4 GW in 2025 (IRENA; 96% of that increase in China) while hydro generation rose only 6.1 TWh in the EI table and 3 TWh in Ember. Weather and capacity factor, not nameplate, set the watts.
- Advanced geothermal is not a 2025 throughput path to Type I: Fervo has 33 MW in operation and 400 MW under construction; IRENA geothermal additions were 0.3 GW. Solar additions are three orders of magnitude larger.
- Nuclear construction starts exceeded 12 GW in 2025 (IEA). That is a multi-year pipeline, not 2025 average watts. EI nuclear generation rose 30.1 TWh.
- PEC total energy supply counts nuclear at 33% efficiency and wind/solar/hydro at electrical output, so the 1.902e13 W figure is not a single physical 'useful power' and is not the older substitution-method primary energy the ~2e13 W operator baseline appears to track.

## Low leverage

- Demand reduction is low-leverage for this metric. Average controllable usable power, and K derived from it, rise only if watts rise. Cutting demand lowers the metric. It is not a path toward Type I and is not recommended here.
- Efficiency-only strategies are low-leverage for raising this metric. They can increase useful work per joule of primary supply, but they do not by themselves add harvested watts. The Review notes that two-thirds of supply is wasted as heat; that is a conversion fact, not a substitute for the solar, wind, hydro, nuclear and geothermal throughput above.

## Gaps

Operator baseline ~2e13 W and K~0.73 was not fetched and is not treated as fact. Fetched PEC TES is 600.31 EJ = 1.902e13 W, K=0.7279, which rounds to 0.73 but is not 2e13 W. No substitution-method 2025 world total was fetched (EI download page was email-gated). OWID's energy page was fetched and did not expose a 2025 world EJ total. Wikipedia's own 2021 illustration (595.15 EJ, 18.87 TW, K=0.73) is stale and was not used as the baseline. A secondary write-up of the Review (dieselnet) gave fuel increments that do not match the Review table; those increments were not used. IEA states +8 EJ and +1.3% but not an absolute 2025 energy-demand level; none was invented. Global geothermal generation TWh is not split out of EI 'renewables'. Ember wind installations of 167 GW and China solar of 378 GW(DC) are on the fetched 2025-in-review page but are not the capacity figures used above, which stay with each source's own total. No K was computed from electricity alone, from the two-thirds-waste sentence, or from the unverified operator baseline. Ember's 2025-in-review page, fetched but not all repeated as quote-backed findings, also states coal generation -63 TWh (-0.6%), gas +36 TWh (+0.5%), fossil generation -38 TWh (-0.2%), nuclear +35 TWh (+1.3%), and hydro +3 TWh (+0.1%). IEA global-trends, same fetch as the +8 EJ finding, also states solar PV +600 TWh to nearly 2,700 TWh. The Review states that growth rates are adjusted for leap years; the 1.7% and 1.4% table columns are those adjusted rates, while the unadjusted ratios are labeled as such. Fervo's release also says commercial operation was declared on 30 September 2026 and that over 1 GW of binding PPAs are signed; the finding quote is limited to the Phase I / 400 MW paragraph.

## Open questions from this axis

- What is the 2025 fossil-fuel-equivalent (substitution-method) primary energy in EJ? The Review says that series remains available online, but the data download required email verification and was not fetched. That series is the likely home of the unverified ~2e13 W operator baseline.
- What is metered useful energy in watts, as opposed to TES? The Review's Ember foreword says two-thirds of global energy supply is wasted as heat. That sentence was fetched; it is not a useful-energy account, so no second K was computed from it.
- Why do 2025 solar capacity additions differ across fetched sources: IRENA 511 GW, IEA 75% of 800 GW (derived 600 GW), Ember 647 GW(DC)? AC/DC, year-end connection, and estimation method are not reconciled here.
- Why is Ember's implied 2025 generation (10,730/0.338 = 31,746 TWh) 1.4% below EI generation of 32,201.9 TWh, and Ember hydro +3 TWh against EI hydro +6.1 TWh?
- Is there a fetched global advanced-geothermal operating total beyond Fervo's 33 MW and IRENA's 0.3 GW of all geothermal additions? No other project-level MW figure was extracted.
