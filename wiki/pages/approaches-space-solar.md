---
title: "Space solar and power beaming — horizon scan 2026-12-03"
status: seed
sources:
  - raw/bootstrap/space-solar.json
updated: 2026-12-14
---

# Space solar and power beaming

Demonstrated beaming in this scan is kilowatts, not grid gigawatts. GW figures below are studies, not plants. The 2026-12-14 re-read is [beamed power](space-solar-beamed.md). Rows below are the 2026-12-03 scan.

Scan date 2026-12-03. A row marked parent-checked was re-read the same day. Other rows are scan notes: the quote is in `raw/bootstrap/space-solar.json` and has not been re-read. Do not promote an unmarked number into another page.

## Findings

### demo.caltech-sspd1-in-space

- flight-prototype · university-news · 2023-06-01 · scan-note
- Quantity: ~0.3 m in-space; watts not stated; spacecraft 50 kg; concept tile 50 m on a side
- Caltech SSPD-1 (50 kg, launched 3 January 2023 on Transporter-6) lit LEDs by microwave transfer between MAPLE arrays about a foot apart on 3 March 2023. That is an in-space component demo, not grid power. Official page states no delivered watts. A future SSPP unit is described as unfolding from ~1 m^3 to a 50 m square. Against 2e13 W this flight result is not a measurable fraction; Type I is ~1e16 W.
- Watts link: Prototype data, not usable grid power. No watt figure is given, so it cannot be counted toward growth of delivered watts. 2e13 W is the comparison scale; Type I is ~1e16 W.
- Source: https://www.caltech.edu/about/news/in-a-first-caltechs-space-solar-power-demonstrator-wirelessly-transmits-power-in-space

### demo.caltech-sspd1-to-earth

- flight-prototype · journalism-interview · undated on fetched page; interview after the May 2023 pass · scan-note
- Quantity: LEO-to-ground detection; not net-positive power; watts not stated
- The 22 May 2023 beam to a roof receiver in Pasadena was a detection, not net-positive power. Hajimiri says the MAPLE array was very small, so diffraction spread the energy over a very large ground spot and only a very small fraction was captured. Distance is LEO-to-ground (hundreds of km), but delivered watts are not a grid contribution and are not quantified on this page. Negligible against 2e13 W.
- Watts link: Explicitly not net-positive power at the ground receiver. Does not move controllable usable watts. Scale reference remains 2e13 W, not the detection itself.
- Source: https://spectrum.ieee.org/space-based-solar-power

### design.caltech-geo-tile

- paper-design · preprint · 2022-06 · scan-note
- Quantity: 160 g/m^2; end-to-end 7-14%; rectenna assumed 60-85%; PV subsystem 3.18 kW/kg at 20 suns; GEO
- Caltech 2022 GEO tile design (paper, not flown at this scale): areal density 160 g/m^2 and end-to-end efficiency 7-14%, from PV 25-30%, DC-RF 55-65%, transmission/collection 84%, and an assumed rectenna efficiency of 60-85%. Concentrator PV subsystem specific power is stated as 3.18 kW/kg at 20 suns (98 g/m^2), which is not delivered-to-grid specific power. Authors say current launch costs still make full realization too expensive. No fleet watt total is given.
- Watts link: Design specific power of the PV subsystem is not watts on the grid. End-to-end 7-14% means most collected solar power is lost before use. No architecture in this paper is shown delivering a non-negligible share of 2e13 W.
- Source: https://arxiv.org/pdf/2206.08373

### lab.rectenna-5.8ghz

- lab-measurement · peer-reviewed-paper · 2015-02-08 · scan-note
- Quantity: 72% MW-to-DC on the rectifier at 5.8 GHz; antenna-array gain 19.5 dBi
- A fetched 5.8 GHz Class-F rectifier paper (accepted February 2015; PDF also posted to arXiv in 2025) measured a maximum microwave-to-DC conversion efficiency of 72% on the rectifier, using an HSMS-286 diode, in a simple lab MPT demo. This is a component efficiency at low power, not a km-scale rectenna field efficiency and not grid power. Outside the preferred 2018-2026 window, but it is the measured figure actually extracted. NASA's 2024 model separately assumes 0.78 rectenna-array reception efficiency; that assumption was not re-measured here.
- Watts link: Rectenna efficiency caps the DC watts you can keep after the beam arrives. 72% in a lab diode circuit does not create usable power at 2e13 W scale. Link efficiency over GEO still dominates.
- Source: https://arxiv.org/pdf/2512.00954

### study.nasa-otps-2024-scale

- concept-study · nasa-report · 2024-01-11 · scan-note
- Quantity: 2 GW to grid; RD1 5.9e6 kg; RD2 1.0e7 kg; LCOE 0.61 and 1.59 $/kWh; rectenna model 0.78; diameters 6 km and 4 km; GEO
- NASA OTPS (11 January 2024) normalized two GEO reference designs to 2 GW delivered to the grid: RD1 (heliostat swarm, from Mankins SPS-ALPHA) mass 5.9 million kg; RD2 (planar array) mass 10 million kg. Baseline LCOE is 0.61 $/kWh (RD1) and 1.59 $/kWh (RD2). Launch is 71% and 77% of lifecycle cost. Extracted PDF text says 2,3216 launches for RD1 (likely 2,321 plus a fused footnote marker; not corrected here). Most launches (12 of every 13) only refuel LEO-to-GEO transfer. ConOps is ground build in the 2030s, LEO launch, GEO assembly in the 2040s, operation 2050-2080. Model inputs include rectenna reception efficiency 0.78 and rectenna diameters 6 km (RD1) and 4 km (RD2), cited to Rodenbeck et al., not measured in this report. One 2 GW plant is 1e-4 of 2e13 W (10,000 such plants to match that scale) and ~2e-7 of Type I ~1e16 W. Derived satellite specific power if 2 GW is the delivered figure: about 339 W/kg (RD1) and about 202 W/kg (RD2). Those W/kg figures are derived here, not stated by NASA.
- Watts link: Even the utility reference case is 0.01% of 2e13 W per plant. Reaching 2e13 W at 2 GW each implies on the order of 10,000 plants and, at RD1 mass, on the order of 6e10 kg launched and assembled. That is not a near-term growth rate of usable power.
- Source: https://www.nasa.gov/wp-content/uploads/2024/01/otps-sbsp-report-final-tagged-approved-1-8-24-tagged-v2.pdf

### study.nasa-otps-2024-launch-price

- concept-study · nasa-report · 2024-01-11 · scan-note
- Quantity: baseline $1000/kg to LEO; bundle case $500/kg; GEO operations; 2 GW designs
- Same NASA OTPS study: baseline launch cost is $100M/launch or $1000/kg (15% block discount $85M or $850/kg), for payloads launched to LEO then transferred to GEO. Dropping launch alone to $50M/launch ($500/kg; $425/kg with discount) or using electric propulsion cuts LCOE only to about 0.20 $/kWh (RD1) and 0.50 $/kWh (RD2), which the report says is not competitive with terrestrial alternatives. The report states SBSP still would not be cost-competitive even if access to space were free, if other baseline assumptions stay fixed. A competitive case appears only as a bundle: $50M/launch, 50% cells, $100M servicer, 5% better learning curves, 15-year hardware, and electric propulsion to GEO. Orbit the price applies to: LEO launch price, with the power plant operating in GEO. No single factor-of-X launch-cost drop is stated as sufficient.
- Watts link: Flag: delivered 2 GW is negligible against 2e13 W, and this study does not say a stated launch-cost factor alone closes that gap. Free launch is explicitly not enough under their other assumptions. Usable-power growth stays blocked by mass, efficiency, lifetime, and servicing together.
- Source: https://www.nasa.gov/wp-content/uploads/2024/01/otps-sbsp-report-final-tagged-approved-1-8-24-tagged-v2.pdf

### study.uk-frazer-nash-2021-cassiopeia

- concept-study · consultancy-report · 2021 · scan-note
- Quantity: 2 GW to grid; 2,000 tonnes; 0.5-1.0 kW/kg; GEO 35,786 km; rectenna 6.7 km x 13 km at 245 W/m^2
- UK BEIS Frazer-Nash executive summary (2021), GEO concepts including CASSIOPeiA: satellite generates over 3 GW, about 2 GW delivered to the grid, mass 2,000 tonnes, diameter 1,700 m, orbit 35,786 km. Stated overall power-to-mass ratio 0.5-1.0 kW/kg, called ambitious but feasible given a development programme. Ground rectenna 6.7 km by 13 km elliptical, receiving 245 W/m^2. Wireless band cited as 1-10 GHz; example frequency 2.45 GHz. Roadmap includes a 40 MW LEO demonstrator in 2027-31 and a 2 GW operational-orbit prototype in 2036-39. One 2 GW plant is 1e-4 of 2e13 W. The summary says reusable low-cost launch is required but does not state a $/kg competitiveness threshold.
- Watts link: Published specific power is for a paper architecture, not hardware. 2 GW is 0.01% of 2e13 W. Derived check: 2e9 W / 2e6 kg = 1 kW/kg, at the top of their stated 0.5-1.0 kW/kg band, if 2,000 tonnes is the whole satellite for 2 GW delivered.
- Source: https://www.fnc.co.uk/media/e15ing0q/frazer-nash-sbsp-executive-summary-final.pdf

### study.esa-frazer-nash-2022-geo-launch-price

- concept-study · consultancy-report · 2022-08 · scan-note
- Quantity: ~€400/kg to GEO cited as the competitive case; sensitivity 454 / 1,877 / 3,301 €/kg to GEO; 1.44 GW; satellite mass 2,064,200 kg
- ESA-commissioned Frazer-Nash cost-benefit report (July/August 2022) sizes a 1.44 GW GEO satellite at 2,064,200 kg (PV 1,349,200 kg, reflector 158,600 kg, wireless power transmission 358,400 kg, structure 186,400 kg, plus smaller items). Spacelift sensitivity is stated per kg to GEO: 454, 1,877, and 3,301 €/kg. The report says if spacelift matches reusable US public/private rockets at about €400/kg, SBSP LCOE is highly competitive with other electricity generating assets in their model. That price applies to GEO, not LEO. This conflicts with the later NASA OTPS finding that free launch is still not enough for NASA's reference designs. Neither study was treated as settling the other. Derived specific power from their mass table and 1.44 GW: about 698 W/kg, not a figure they state as W/kg. 1.44 GW is about 7e-5 of 2e13 W.
- Watts link: This is the fetched study that states a launch price at which SBSP competes, and the orbit is GEO. Flag: 1.44 GW remains negligible against 2e13 W unless that price (about €400/kg to GEO in their model, versus their high case of 3,301 €/kg) is achieved and the ambitious mass and efficiency assumptions hold. A different fetched study (NASA OTPS) denies that launch price alone is sufficient.
- Source: https://www.fnc.co.uk/media/fi4pvbgv/space-based-solar-power-final-report.pdf

### program.esa-solaris

- program-preparatory · agency-page · 2023 (page; Council approval November 2022; decision gate stated as end of 2025) · scan-note
- Quantity: no watts or mass stated; decision gate end of 2025; subscale demonstrator not yet a committed flight
- ESA SOLARIS, approved at the November 2022 ministerial council, is a preparatory assessment, not a power plant. The fetched page says results should support an informed decision by the end of 2025 on whether to start a full development programme, beginning with a subscale in-orbit demonstrator to beam power from space to Earth. Parallel concept studies (Arthur D. Little; Thales Alenia Space Italy) were to finish before the end of 2023. Beaming options listed: radio frequency, lasers, and reflected sunlight to ground solar farms. No delivered-watt, mass, or $/kg figure is on this page. No fetched page states the post-2025 decision.
- Watts link: A study programme delivers zero usable watts. It cannot change the growth rate of controllable power until a demonstrator states watts at a stated distance and those watts are on a grid or a user load.
- Source: https://www.esa.int/Enabling_Support/Space_Engineering_Technology/SOLARIS/ESA_developing_Space-Based_Solar_Power_plant_plans

### roadmap.china-cast

- roadmap · journalism · 2022-06 (article cites SCMP 7 June; byline year not in the extract; same roadmap as the 2022-06-22 CGTN piece) · scan-note
- Quantity: 10 kW LEO / 400 km (2028 plan); up to 1 MW GEO / 35,800 km (2030 plan); 10 MW (2035); 2 GW (2050)
- SpaceNews report of a CAST paper in China Space Science and Technology: 2028 LEO test satellite generating 10 kW, to test power transmission across 400 km; 2030 GEO mission generating up to 1 MW over 35,800 km, requiring on-orbit assembly; 2035 and 2050 steps at 10 MW and 2 GW, with transmission arrays larger than 100 m and about 1 km. A 2021 airship test of 300 m line-of-sight microwave transmission is mentioned, without watts on this page. 10 kW is 5e-10 of 2e13 W. Even the 2050 2 GW step is 1e-4 of 2e13 W. No mass or $/kg is in this article. The project is described as far from certain.
- Watts link: Flag: planned 10 kW and 1 MW are negligible against 2e13 W by factors of about 2e9 and 2e7. No fetched launch-cost factor is attached to this roadmap. 2 GW in 2050, if built, is still one ten-thousandth of 2e13 W.
- Source: https://spacenews.com/china-aims-for-space-based-solar-power-test-in-leo-in-2028-geo-in-2030

### ground.china-zhuri-and-2030-discrepancy

- ground-verification-plus-roadmap · state-media · 2022-06-22 · scan-note
- Quantity: ground: 55 m microwave emission claimed as a verified technology, watts not stated; 2028 plan 10 kW / 400 km; 2030 plan >100 kW on this page
- CGTN (22 June 2022), citing CAST and Xidian University's Zhuri/OMEGA ground verification in Xi'an: a 75 m tower and a passed full-chain ground exam on 5 June 2022. Verified items listed include 55-meter microwave emission and waveform optimization. This page does not state watts delivered by that ground test. The same article's 2028 LEO plan is 10 kW over 400 km, but its 2030 step is over 100 kW and a laser test over 36,000 km, not the up-to-1 MW GEO microwave mission in the SpaceNews summary of the same journal paper. Both are secondary; the Chinese journal paper was not fetched. Do not treat either 2030 watt figure as confirmed.
- Watts link: A ground chain with no stated watts, and a 10 kW orbital plan, do not register against 2e13 W. The 2030 power-level disagreement between fetched secondary sources is unresolved.
- Source: https://news.cgtn.com/news/2022-06-22/China-aims-to-construct-first-Space-Solar-Power-Station-in-2028-1b49ktMx5W8/index.html

### concept.jaxa-1gw-geo

- concept-study · agency-technical-page · undated page, fetched 2026-12-03 · scan-note
- Quantity: 1 GW concept; launch cost to a few percent of then-current levels; 100 t/day; rectenna 2-3 km; GEO 36,000 km
- JAXA SSPS FAQ (undated page, fetched 2026-12-03): a 1 GW (1 million kW) SSPS had been proposed for the 2030s, but the team says affordable energy at the scale that matters is many years away and not in the next decades. To sell 1 GW for 40 years at 8 yen/kWh, construction cost should be under 1.2 trillion yen per satellite, excluding R&D and the launcher. Launch requirement stated for that 1 GW case: 100 tons per day, at a launch cost per unit mass reduced to a few percent of then-current levels, which they say only a fully reusable launcher could meet, and which current technology cannot. GEO-to-Earth distance given as 36,000 km; ground antenna 2-3 km diameter. Microwave: weather-tolerant, bulky apertures. Laser: smaller apertures, but clouds/rain absorb or scatter and eye safety is a constraint. One hundred 1 GW satellites would be 100 GW, which is 0.005 of 2e13 W (derived). Practical application is described on the companion JAXA SSPS index page as the latter half of the 21st century.
- Watts link: Flag: 1 GW is 5e-5 of 2e13 W. JAXA states the launch-cost condition as a reduction to a few percent of then-current levels (about a 20-50x drop if 'a few percent' is taken literally; the page does not give the numeric factor). Even 100 such satellites, the example JAXA uses, are only 0.5% of 2e13 W.
- Source: https://www.kenkai.jaxa.jp/eng/research/ssps/ssps-faq.html

### demo.jaxa-2015-microwave-ground

- ground-demonstration · agency-technical-page · 2015-03-08 · scan-note
- Quantity: transmit ~1.8 kW; receive ~320-340 W; ~55 m; 5.8 GHz
- JAXA/J-spacesystems ground demonstration, 8 March 2015, Mitsubishi Electric facility, Hyogo: 5.8 GHz, transmit power about 1.8 kW, received power about 320-340 W, distance about 55 m. Received power ran an amateur-radio station. This is the fetched JAXA beamed-power record with watts and meters. It is 2015, outside the preferred 2018-2026 window. 1.8 kW transmitted is about 9e-11 of 2e13 W. A companion JAXA page says a separate outdoor test was about 50 m and that the anechoic-chamber work was kW-class at 5.8 GHz with beam pointing of 0.15 degree RMS versus a 0.5 degree target. End-to-end received/transmitted ratio is about 18-19% (derived from the stated 320-340 W and 1.8 kW); that is not a stated rectenna efficiency.
- Watts link: Prototype data, not grid power. 1.8 kW is negligible against 2e13 W by about eleven orders of magnitude. Distance is 55 m, not GEO.
- Source: https://www.kenkai.jaxa.jp/eng/research/ssps/150301.html

### demo.nrl-scope-m

- ground-demonstration · journalism-reprint-of-agency-release · 2022-04-20 · scan-note
- Quantity: 1.6 kW over 1 km at 10 GHz; also a 1 kW / 1 km target
- NRL SCOPE-M, as reprinted by Seapower from an NRL statement of 20 April 2022 (navy.mil and nrl.navy.mil pages failed to fetch): 1.6 kW beamed just over 1 km at the Army field in Blossom Point, Maryland, exceeding a 1 kW / 1 km target by 60%, using a 10 GHz beam. A second site at MIT Haystack had lower peak power and higher average energy. Terrestrial, intrinsically low power density, not space-to-Earth. 1.6 kW is about 8e-11 of 2e13 W. Journalism reprint, not the NRL primary page.
- Watts link: Best fetched microwave distance-power record in this scan, and still prototype data. 1.6 kW does not move usable-power growth relative to 2e13 W or Type I ~1e16 W.
- Source: https://seapowermagazine.org/nrl-conducts-successful-terrestrial-microwave-power-beaming-demonstration

### demo.darpa-power-2025

- ground-demonstration · agency-news · 2025-05-16 · scan-note
- Quantity: >800 W over 8.6 km laser; >20% optical-to-electrical at shorter distances; >1 MJ in the campaign
- DARPA POWER program, 16 May 2025, White Sands: more than 800 W delivered during a 30-second laser transmission over 8.6 km; more than 1 MJ transferred in the campaign. Efficiency was not the objective; more than 20% from optical power out of the laser to electrical power out of the receiver was measured at shorter distances, not stated for the 8.6 km shot. Both ends were on the ground, through the thickest atmosphere. Prior optical records cited by DARPA: 230 W average for 25 s at 1.7 km, and a lesser undisclosed power at 3.7 km. 800 W is about 4e-11 of 2e13 W. This is tactical power beaming, not SBSP.
- Watts link: Longest fetched high-power laser record. Still milliwatt-to-kilowatt prototype scale, not grid power. Eight hundred watts is negligible against 2e13 W. Laser weather and eye-safety limits are why JAXA treats laser and microwave as different architectures.
- Source: https://www.darpa.mil/news/2025/darpa-program-distance-record-power-beaming

### demo.emrod-airbus-2022

- ground-demonstration · journalism · 2022-10-04 · scan-note
- Quantity: 550 W over 36 m; beam collection 95%; end-to-end ~36%; 5.8 GHz
- TechCrunch report (4 October 2022) of an Emrod demo for Airbus and ESA in Munich: 550 W sent 36 m at 5.8 GHz; 95% of power beamed from the sending antenna reached the receiving antenna; end-to-end system efficiency about 36% because of DC-microwave and microwave-DC conversion losses. Emrod told TechCrunch it expected 60% end-to-end within a year and a long-term target of 85% or higher. Those targets are statements of intent, not measured results. Company primary page failed to fetch. 550 W is about 3e-11 of 2e13 W.
- Watts link: Indoor prototype. Collection efficiency of 95% at 36 m does not transfer to a GEO link, where aperture size sets collection. 550 W is not grid power and is negligible against 2e13 W.
- Source: https://techcrunch.com/2022/10/04/wireless-power-company-emrod-beams-550-w-across-an-airbus-warehouse

### demo.powerlight-laser

- ground-demonstration · company-page · May 23; year not stated on the fetched page · scan-note
- Quantity: 400 W delivered over 325 m; transmitter 2 kW laser
- PowerLight Technologies page, quoting a Naval Surface Warfare Center Bethesda demonstration: a 2 kW laser transmitter beamed 400 W across 325 m to a photovoltaic receiver. Year is not stated on the fetched page (the linked NRL release failed to fetch). 400 W is about 2e-11 of 2e13 W. Later DARPA POWER result (800 W at 8.6 km, 2025) is the higher fetched laser record. This remains prototype data, not SBSP grid delivery.
- Watts link: Laser beaming at hundreds of watts and hundreds of meters is prototype data. It does not add usable watts at the 2e13 W scale.
- Source: https://powerlighttech.com/researchers-transmit-energy-with-laser-in-historic-power-beaming-demonstration

### gap.lunar-no-watts

- idea-call · agency-page · undated page, fetched 2026-12-03 · scan-note
- Quantity: no watts or mass; Moon named only as a possible early load
- An ESA Discovery ideas page says space solar stations could beam to Earth, the Moon, or other planets, and that powering lunar or Mars rovers may be an early application because those loads are relatively small. No watts, mass, orbit, or rectenna size are stated. Sunlight outside the atmosphere is described as up to 11 times more intense than on European territory. This is not a lunar architecture with a published power level.
- Watts link: A lunar use case without a watt figure cannot be scored against 2e13 W. Rover-scale loads, if they stay at rover scale, are irrelevant to Kardashev growth.
- Source: https://www.esa.int/Enabling_Support/Preparing_for_the_Future/Discovery_and_Preparation/Space-based_solar_power_seeking_ideas_to_make_it_a_reality

## Bottlenecks recorded by the scan

- No fetched flight has delivered net-positive power from orbit to a ground load. Caltech's own lead calls the 2023 roof result a detection, not net-positive power.
- Launch cost is the largest line item in NASA OTPS (71-77% for 2 GW GEO designs at a $1000/kg LEO baseline), but that study says even free launch does not make those designs competitive if other assumptions stay fixed. Competitiveness there requires a bundle ($500/kg plus 50% cells, longer life, cheaper servicing, better learning, electric propulsion to GEO).
- A different fetched model (Frazer-Nash for ESA, 2022) says about €400/kg to GEO makes SBSP LCOE highly competitive. JAXA says a 1 GW system needs launch cost reduced to a few percent of then-current levels and 100 t/day. These three statements do not agree. Usable-power growth cannot be planned off an unresolved $/kg threshold.
- Specific power: UK study requires 0.5-1.0 kW/kg and calls it ambitious. NASA reference masses imply a few hundred W per kg delivered if the 2 GW figure is taken at face value (derived, not a NASA claim). Caltech's 3.18 kW/kg is a concentrator-PV subsystem figure, and their end-to-end chain is only 7-14%.
- GEO beaming needs kilometer-class rectennas (NASA model 4-6 km; JAXA 2-3 km; UK study 6.7 km by 13 km) and sub-degree to 0.001-degree pointing. Lab rectenna efficiency (72% on a 5.8 GHz diode; 60-85% assumed by Caltech) is not the binding loss.
- Microwave vs laser: JAXA says microwaves tolerate weather but force huge apertures; lasers shrink apertures but fail in cloud and rain and need eye-safety limits. Fetched laser records stop at 800 W and 8.6 km, with >20% conversion only at shorter range.
- Demonstrated beams are 0.3-8.6 km and hundreds of watts to 1.6 kW. That is eleven orders of magnitude below 2e13 W and does not measure a growth rate of usable power.

## Low leverage

- LED lighting across one foot in LEO, and a roof detection that is not net-positive, do not change usable watts.
- Warehouse, 55 m, 325 m, 1 km, and 8.6 km demos at hundreds of watts to 1.6 kW are prototype data. Reporting them as progress toward grid SBSP without the watt ratio misstates the metric.
- Net-zero and baseload narratives in the UK and ESA studies are not a measurement of watts delivered.
- JAXA's own climate aside: one hundred 1 GW satellites would still be a rounding error next to the solar energy already reaching Earth, and only 0.5% of 2e13 W.
- Rectenna lab efficiency in the 70% class is not the constraint. Aperture, mass, launch rate, and end-to-end chain efficiency are.

## Gaps

Not fetched, so omitted as claims: NRL and AFRL primary .mil pages (SCOPE-M is cited via Seapower; PRAM/SSPIDR not included); Rodenbeck et al. IEEE Journal of Microwaves review that NASA uses for the 0.78 rectenna assumption; Emrod company primary; the CAST Chinese journal paper behind the 2028-2050 roadmap; any 2025-2026 SOLARIS decision; any lunar or MEO architecture with both a power level and a mass; Zhuri kilowatt-level ground-test watts that appeared only in unfetched secondary snippets. Preferred window was 2018-2026; the JAXA 1.8 kW/55 m record and the 72% rectifier paper are 2015 and are included only because they are the fetched primary numbers. NASA PDF extraction fused a footnote into '2,3216 launches'; that digit string was not silently corrected.

## Open questions from this axis

- What DC power did MAPLE actually deliver to the LEDs and to the Pasadena roof receiver? The fetched Caltech and IEEE pages do not state watts.
- Did ESA pass or stop the end-2025 SOLARIS decision gate? No post-2025 SOLARIS page was fetched (today is 2026-12-03).
- Which cost model should the wiki use: NASA OTPS (free launch still not competitive for its 2 GW GEO designs) or Frazer-Nash (about €400/kg to GEO is highly competitive in their model)?
- CAST 2030 step: SpaceNews says up to 1 MW in GEO; CGTN says over 100 kW and a laser test. The Chinese journal paper was not fetched.
- AFRL SSPIDR/PRAM in-orbit conversion result: .mil pages failed. Not included.
- Is there a published LEO or MEO utility architecture with both delivered watts and mass? Not fetched. China 10 kW is a transmission test, not grid power.
