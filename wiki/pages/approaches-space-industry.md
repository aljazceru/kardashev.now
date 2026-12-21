---
title: "Space industrialization — horizon scan 2026-12-03"
status: seed
sources:
  - raw/bootstrap/space-industry.json
updated: 2026-12-16
---

# Space industrialization

Launch cadence is measured. The cadence and mass cell is parent-checked on [launch cadence](launch-cadence.md). Rows on this page that were not re-read stay scan notes. Current $/kg was not confirmed from a live price sheet.

Scan date 2026-12-03. A row marked parent-checked was re-read the same day. Other rows are scan notes: the quote is in `raw/bootstrap/space-industry.json` and has not been re-read. Do not promote an unmarked number into another page.

## Findings

### falcon9-payload-reuse

- production · company-page · 2026-12-03 · scan-note
- Quantity: 22,800 kg to LEO; dollar price not stated
- SpaceX's Falcon 9 page states a payload to LEO of 22,800 kg and says reusability lets the company refly the most expensive parts of the rocket, which drives down the cost of space access. The page does not state a dollar price or a measured $/kg.
- Watts link: Reusable heavy LEO capacity is the current mass pipe for anything that could later become in-space energy or industry. Without a published $/kg, the page shows capability, not the cost floor.
- Source: https://www.spacex.com/vehicles/falcon-9/

### falcon9-first-reflight

- production · company-page · 2017-03-30 · scan-note
- Quantity: first orbital-class reflight; hundredfold cost cut stated as potential
- SpaceX's mission page dates the first orbital-class reflight to 30 March 2017 and says a rapidly reusable vehicle could cut the cost of traveling to space by a hundredfold, analogizing to an airliner. That hundredfold figure is a company aspiration, not a measured price.
- Watts link: Reuse is the mechanism that could raise launch cadence and cut $/kg. The hundredfold claim is not a demonstrated energy-growth input until a price series confirms it.
- Source: https://www.spacex.com/mission/

### falcon9-published-price-pointer

- production · company-document · 2025-05-09 · scan-note
- Quantity: dollar price not printed in the guide
- The Falcon User's Guide dated 2025-05-09 does not print a dollar price. It points customers to https://www.spacex.com/media/Capabilities&Services.pdf for the standard Falcon 9 and Falcon Heavy price, and says pricing includes range services, standard integration, and third-party liability insurance. A direct fetch of that PDF URL on 2026-12-03 returned HTTP 404, so no current list price was confirmed from it.
- Watts link: A missing public list price means the realized $/kg that would set the growth rate of mass to orbit cannot be read off SpaceX's current user's guide.
- Source: https://content.spacex.com/cms-assets/assets/falcon-users-guide-2025-05-09.pdf

### falcon9-advertised-price-2018

- production · nasa-paper · 2018-07-08 · scan-note
- Quantity: $62 million; 22,800 kg to LEO; $2,720/kg (advertised, 2018)
- A 2018 NASA Ames conference paper, citing the then-advertised Falcon 9 price, states $62 million to launch 22,800 kg to LEO, or $2,720/kg, and compares that with a shuttle figure of about $54,500/kg. This is a 2018 advertised price, not a 2026 contract price.
- Watts link: This is the last clean NASA-stated Falcon 9 advertised LEO $/kg fetched. At $2,720/kg, lifting the tonnes an SBSP study later requires is still a cost, not a rounding error, relative to terrestrial power.
- Source: https://ntrs.nasa.gov/citations/20200001093

### falcon9-prospectus-cost-and-cadence

- production · company-filing · 2026-06-05 · scan-note
- Quantity: ~620 Falcon 9 launches by 2026-03-31; 165 launches in 2025; historical $2,700/kg and $1,400/kg
- SpaceX's EU prospectus approved 5 June 2026, citing NASA, says the first Falcon 9 version in 2010 had a launch cost of about $2,700/kg (about 85% below a historical average of $18,500/kg) and the first Falcon Heavy in 2018 about $1,400/kg. It also says Falcon 9 had completed about 620 orbital launches as of 31 March 2026 with an over 99% success rate, and that the company launched 165 times in 2025. Starship is described as aimed at a further 99% or more cost cut versus the historical average. These are company-filing figures, and the per-kilogram numbers are historical NASA-cited costs, not a 2026 list price.
- Watts link: Cadence (165 launches in 2025 in the filing) is what actually raised mass to orbit. The 99% Starship cost-cut target is a company aim, not a flown $/kg.
- Source: https://content.spacex.com/cms-assets/FINAL_Documents%20and%20Updates/SpaceX%20-%20EU%20Prospectus%20(Approved%20by%20Bafin)%20-%20June%205,%202026.pdf

### orbital-launch-attempts-2024-2026ytd

- production · launch-catalog · 2026-11-26 · scan-note
- Quantity: attempts (tab1a): 2024 262; 2025 329; 2026 YTD 278. Reaching orbit (tab1b, also fetched): 257; 321; 271
- Jonathan McDowell's orbital-attempt table tab1a.txt, stamped updated 2026 Nov 26, counts 262 orbital attempts in 2024, 329 in 2025, and 278 in 2026 through that stamp. The companion reaching-orbit file, also fetched (https://planet4589.org/space/stats/out/tab1b.txt, same update stamp), counts 257, 321, and 271 launches reaching orbit in those same years. His 2024 annual paper counted one attempt higher than this later table.
- Watts link: Launch cadence is the build rate of mass in space. 2025's 329 attempts is the record year in this table. Cadence alone does not add watts until the mass is energy infrastructure.
- Source: https://planet4589.org/space/stats/out/tab1a.txt

### payload-mass-to-orbit-2024-2026ytd

- production · launch-catalog · 2026-11-26 · scan-note
- Quantity: 2024: 2625.4 t; 2025: 3194.0 t; 2026 YTD: 2767.1 t
- McDowell's annual payload-tonnage table gives 2,625.4 t in 2024, 3,194.0 t in 2025 (the biggest annual total in the table), and 2,767.1 t in 2026 through the same 26 Nov 2026 update. The 2025 split is Russia 61.1 t, USA 2,712.0 t, China 315.9 t, Europe 40.9 t, other 64.2 t. The series note says payload tonnage includes Space Shuttle orbiter mass; no shuttle flew in these years. The live pay.html summary matches the 2025 and 2026 totals.
- Watts link: This is the realized mass-growth rate of the space industrial base. At ~3,200 t/year, one NASA 2 GW space-solar reference design's hardware mass (5.9 million kg) is already about two years of current global upmass, before refueling launches.
- Source: https://planet4589.org/space/stats/out/msatannual.txt

### orbital-attempts-2024-annual-paper

- production · launch-catalog · 2025-01-24 · scan-note
- Quantity: 263 attempts; 258 reaching orbit or marginal orbit
- McDowell's Space Activities in 2024 (Rev 1.4, 24 Jan 2025) states 263 orbital launch attempts in 2024, with 258 reaching orbit or marginal orbit, including four near-orbital Starship launches. This is one attempt higher than the 26 Nov 2026 data file.
- Watts link: Confirms 2024 as the year before the 2025 record. The one-launch revision versus the later file is small relative to the mass jump into 2025.
- Source: https://planet4589.org/space/papers/space24.pdf

### orbital-attempts-2025-annual-paper

- production · launch-catalog · 2026-02-04 · scan-note
- Quantity: 329 attempts; 321 reaching orbit or marginal orbit
- McDowell's Space Activities in 2025 (Rev 1.4, 4 Feb 2026) states 329 orbital launch attempts in 2025, with 321 reaching orbit or marginal orbit, including three near-orbital Starship launches designated 2025-U02, U03 and U04. USA 181 attempts, China 92, New Zealand (Electron from Mahia) 17.
- Watts link: Independent catalog year-in-review for the heaviest launch year. Starship test flights are included as attempts but did not add lasting payload mass.
- Source: https://planet4589.org/space/papers/space25.pdf

### starship-design-payload-and-price

- prototype · company-claim · 2026-12-03 · scan-note
- Quantity: design 100+ t reusable to orbit; $100 million per metric ton to the lunar surface, NET 2028
- SpaceX's Starship vehicle page, a company claim, says the system is designed to carry more than 100 metric tonnes to orbit fully reusable, and that lunar cargo flights start no earlier than 2028 at $100 million per metric ton. The same rate is stated for Mars cargo. This is a sales rate for surface delivery, not a demonstrated LEO price, and not an independent measurement.
- Watts link: If the stated lunar rate were real it would be $1,000/kg to the lunar surface at 100 t, still a company price, not a flown cost. Full reuse at that scale is the only fetched path that could move SBSP-class mass off the current Falcon cadence.
- Source: https://www.spacex.com/vehicles/starship/

### starship-flight-15

- prototype · company-claim · 2026-11-14 · scan-note
- Quantity: flight 15; 26 Starlink V3 deployed; ship caught; booster not recovered; payload mass not stated
- SpaceX's Flight 15 mission page, a company claim, says Starship lifted off from Starbase on Friday 13 November 2026 on its 15th flight and returned on Saturday 14 November. It deployed 26 Starlink V3 satellites after an orbital insertion burn. The ship was caught by the tower arms. The booster's boostback burn ended early for low fuel mass; the booster diverted offshore, and its flight termination system was triggered after the landing burn. No payload mass in kilograms is stated. No independent (non-SpaceX) flight report was fetched.
- Watts link: A caught ship is the reuse step that would have to become routine before Starship changes $/kg. One company-reported catch, with the booster lost and no stated delivered tonnes, does not yet raise usable power.
- Source: https://www.spacex.com/launches/starship-flight-15

### asteroid-sample-osiris-rex

- production · nasa-page · 2024-02-15 · scan-note
- Quantity: 121.6 grams returned
- NASA states OSIRIS-REx delivered 121.6 grams (4.29 ounces) of Bennu material to Earth on 24 September 2023, the largest asteroid sample returned, more than twice the 60 gram requirement. This is returned sample mass, not in-space processing.
- Watts link: Gram-scale asteroid return does not supply industrial mass or energy. It bounds how little off-Earth material has actually been brought back.
- Source: https://science.nasa.gov/blogs/osiris-rex/2024/02/15/nasa-announces-osiris-rex-bulk-sample-mass

### asteroid-sample-hayabusa2

- production · agency-page · 2020-12-06 · scan-note
- Quantity: 5.4 grams returned; aim was 0.1 grams
- JAXA's Hayabusa2 project page states the samples returned from Ryugu weighed 5.4 grams, against an aim of 0.1 grams. The capsule was recovered in Australia on 6 December 2020. The same page says the spacecraft is on an extended mission, with asteroid 2001 CC21 in 2026 and 1998 KY26 in 2031.
- Watts link: A second gram-scale return confirms asteroid mining has not started as an industrial mass flow. Energy growth does not move on 5.4 grams.
- Source: https://global.jaxa.jp/projects/sas/hayabusa2/

### sbsp-mass-budget-2gw

- theory · nasa-study · 2024-01-11 · scan-note
- Quantity: RD1: 5.9 million kg and 2,321 launches for 2 GW; RD2: 10 million kg and 3,960 launches; baseline LCOE $0.61/kWh and $1.59/kWh
- NASA OTPS (11 January 2024, report ID 20230018600) assesses two reference space-based solar power designs normalized to 2 GW delivered to the grid. RD1 mass is 5.9 million kg; RD2 mass is 10 million kg. Baseline lifecycle cost of electricity is $0.61/kWh for RD1 and $1.59/kWh for RD2. Launch is 71% of RD1 cost and 77% of RD2 cost. The study says 2,321 launches deliver the 5.9 million kg for RD1 and 3,960 launches deliver 10 million kg for RD2, with 12 of every 13 launches only refueling payloads in LEO for transfer to GEO. The baseline assumes Starship, then in testing, at $100 million per launch; NASA says it makes no claim that this price is reliable. A competitive case in the study needs about $50 million per launch, or $500/kg.
- Watts link: A 2 GW plant is 2e-7 of Type I (~1e16 W). Even that slice needs millions of kilograms and thousands of launches, and launch is most of the cost. Space solar does not raise the energy-growth rate until launch cost and refueling cadence change by a large factor. The $100M/launch input is an assumption, not a flown Starship price.
- Source: https://www.nasa.gov/wp-content/uploads/2024/01/otps-sbsp-report-final-tagged-approved-1-8-24-tagged-v2.pdf

### orbital-manufacturing-varda

- prototype · company-page · 2024-02-21 · scan-note
- Quantity: W-1 reentered 2024-02-21; product grams not stated
- Varda's platform page describes free-flying satellites that process materials in orbit and reenter. It lists W-1 as reentered at the Utah Test and Training Range on 21 February 2024, and lists later W-series vehicles as reentered or launched. No product mass in grams is stated. The separately fetched homepage (https://www.varda.com/) calls the company a microgravity life-sciences firm that processes materials in orbit and returns them to Earth. The separately fetched media page dates a W-9 touchdown to 17 November 2026, still without a product mass.
- Watts link: Orbital manufacturing that returns an unstated mass of pharmaceuticals does not add watts. It matters only if it creates a market that pays for higher launch cadence.
- Source: https://www.varda.com/platform

### lunar-landing-blue-ghost

- prototype · nasa-page · calendar date not stated on fetched page · scan-note
- Quantity: 10 NASA instruments delivered; kilograms processed not stated
- NASA reports Firefly's Blue Ghost Mission 1 landed at 3:34 a.m. EST on a Sunday near Mons Latreille in Mare Crisium, carrying 10 NASA instruments planned to operate about one lunar day. The fetched page does not state the calendar date. Surface plans include demonstrating lunar subsurface drilling and regolith sample collection. The page does not state kilograms drilled, collected, or processed. This is a landing and instrument delivery, not a measured ISRU mass.
- Watts link: A successful commercial lunar landing can raise cadence of deliveries. It does not raise usable power until a measured mass of regolith is processed into propellant, oxygen, or structure.
- Source: https://www.nasa.gov/news-release/touchdown-carrying-nasa-science-fireflys-blue-ghost-lands-on-moon/

### electron-flight-result-no-price

- production · company-page · 2026-12-03 · scan-note
- Quantity: 100 launches; 300 kg to LEO; price not stated
- Rocket Lab's Electron page states 100 launches to date, 273+ satellites deployed, and a payload to LEO of 300 kg. No dollar price or $/kg is on the fetched page. The FY2025 Form 10-K, also fetched (https://www.sec.gov/Archives/edgar/data/1819994/000181999426000013/rklb-20251231.htm, filed 26 February 2026), says Neutron is anticipated at about 13,000 kg reusable to LEO and that the company wants a higher average selling price for launch services, but it does not state an Electron price.
- Watts link: A 300 kg vehicle at high cadence does not change global $/kg or the tonnes available for space solar. It is a dedicated-orbit product, not a mass driver.
- Source: https://www.rocketlabusa.com/launch/electron/

### ariane6-flights-no-price

- production · agency-page · 2026-08-27 · scan-note
- Quantity: flights on 2024-07-09 and 2026-08-27; next NET 2026-11-23; price not stated
- ESA's Ariane page states the first Ariane 6 launch on 9 July 2024, the previous launch on 27 August 2026 (VA270, MTG-I2, two boosters), and the next launch no earlier than 23 November 2026 (VA271, four boosters, 36 Amazon Leo satellites). No launch price or payload mass is on the page. European annual tonnes are in the McDowell tonnage table already cited, not on this page.
- Watts link: A heavy launcher flying a few times a year, with no fetched price, does not change global $/kg. Whether it changes mass to orbit has to be read from the catalog, not from this flight list.
- Source: https://www.esa.int/Enabling_Support/Space_Transportation/Ariane

## Bottlenecks recorded by the scan

- No current Falcon 9 list price was confirmed. The May 2025 user's guide points at a capabilities PDF that returned HTTP 404 on 2026-12-03. The last clean NASA-stated advertised figure fetched is $62 million / $2,720/kg to LEO in a 2018 paper.
- 2025 global payload mass in McDowell's table is 3,194.0 t, of which the USA is 2,712.0 t. One operator class dominates the mass pipe. A grounding of that pipe stalls most new mass to orbit.
- NASA's January 2024 SBSP study puts launch at 71% (RD1) and 77% (RD2) of lifecycle cost for a 2 GW plant, and counts 2,321 and 3,960 launches, 12 of every 13 of them refueling burns. The $100 million per Starship launch input is explicitly an assumption.
- Starship Flight 15, on SpaceX's own page, caught the ship and lost the booster, and states no delivered tonnes. Full rapid reuse and orbital refueling are not shown as routine on the fetched pages.
- No fetched lunar page states kilograms of regolith processed or oxygen produced. Returned asteroid mass is 121.6 g (Bennu) and 5.4 g (Ryugu).
- Orbital manufacturing pages fetched show reentry of processed material but not a product mass in grams.

## Low leverage

- Tourism and flags-and-footprints, including crew lunar flybys advertised on SpaceX pages, do not change $/kg or annual tonnes unless a fetched price or cadence number says they do. None fetched here does.
- Asteroid sample return at 5.4 g and 121.6 g is science, not an industrial feedstock.
- Blue Ghost's landing delivered 10 NASA instruments and plans to drill and collect regolith, but no processed kilograms are stated. A landing without a mass processed does not unlock lunar industry.
- Electron at 300 kg to LEO and 100 flights, with no fetched price, does not move global $/kg.
- Ariane 6 flight results without a price, at European catalogued upmass of tens of tonnes per year, do not change the world $/kg or the mass budget for space solar.

## Gaps

Current Falcon 9 list price: the 2025-05-09 user's guide points to https://www.spacex.com/media/Capabilities&Services.pdf, which returned HTTP 404 to a direct fetch on 2026-12-03. An extractor hit on that URL mixed a Korean combustion-paper title with brochure-like text including a $67 million figure dated through 2022; that extract was not used. No FAA page with a Starship flight number was fetched, so Flight 15 status is the SpaceX mission page only. McDowell's launches.html summary widgets showed 2026 attempt totals of 253 and 254, while tab1a.txt updated 2026 Nov 26 shows 278; findings use the dated data files. space24.pdf counts 263/258 for 2024 versus 262/257 in the later file. Chang'e-6 far-side landing was fetched (CNSA, 2 June 2024) but the page states a sampling plan, not a returned mass; Chang'e-5/6 sample masses and any lunar kilograms processed were not fetched. MOXIE is Mars and was not fetched and is not counted as lunar. ISS 3D-printer and Redwire manufacturing URLs tried returned 404; Varda states no product grams. Rocket Lab's FY2025 10-K was fetched and states no Electron dollar price. A secondary GCAT rollup (Kadoa, 17 Nov 2026, through 14 Nov 2026) uses a different operator split and leaves Starship ship mass out; it was not used as the mass series. 2026 figures are year-to-date through 26 Nov 2026, not through 3 Dec 2026. The SBSP quote '2,3216 launches' in the PDF extract has a footnote marker glued to the number; the claim uses 2,321 as printed before that marker.

## Open questions from this axis

- What is the current contracted Falcon 9 price, and the realized $/kg on reused versus expended flights, on a primary page newer than the 2018 NASA figure?
- What mass did the 26 Starlink V3 satellites on Starship Flight 15 actually total, and has an independent catalog assigned that flight a payload mass?
- Has any lunar system processed a measured kilogram of regolith or produced a measured mass of oxygen or metal? Fetched landing pages do not say.
- What product mass, in grams, has any orbital manufacturing demo returned to Earth?
- Does 2026, already at 2,767.1 t by 26 Nov in McDowell's table, exceed 2025's 3,194.0 t, and how much of that mass is Starlink rather than infrastructure that can become power?
- Will Starship reach the $50 million per launch / $500/kg case NASA's SBSP study says is required before a 2 GW design is cost-competitive with terrestrial renewables?
