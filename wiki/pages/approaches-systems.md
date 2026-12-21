---
title: "Systems, cost, and measurement — horizon scan 2026-12-03"
status: seed
sources:
  - raw/bootstrap/systems.json
updated: 2026-12-20
---

# Systems, cost, and measurement

Learning rates and cycle times. Climate targets are not the goal; a cost number can still be used.

Scan date 2026-12-03. A row marked parent-checked was re-read the same day. Other rows are scan notes: the quote is in `raw/bootstrap/systems.json` and has not been re-read. Do not promote an unmarked number into another page.

## Findings

### k-formula-wikipedia

- theory · encyclopedia · 1973 · parent-checked
- Quantity: K=(log10(W)-6)/10; W = power used, watts; Type 0.7 ~ 10 TW in the 1970s
- The interpolation K=(log10(W)-6)/10 is attributed on the fetched Wikipedia page to Carl Sagan (1973), not to Kardashev 1964. W is defined as the power the civilization uses, in watts. The page's extracted LaTeX is the fraction (log10(W)-6)/10. Same page: 1970s humanity Type 0.7 at about 10 TW. Do not treat 10^16 W Type I as a 1964 Kardashev anchor.
- Watts link: Defines the continuous score the wiki uses. Each +0.1 in K is a 10x increase in P. Type I at K=1 is 10^16 W only under this interpolation, not under Kardashev 1964.
- Source: https://en.wikipedia.org/wiki/Kardashev_scale

### k-formula-origin-gray-2020

- research · peer-reviewed · 2020 · scan-note
- Quantity: Equation origin: Wikipedia 2004 citing Sagan, not a 1964 or 1973 equation; Earth 2015 = Type 0.72
- Gray (Astronomical Journal, 2020) says equations of this form have been attributed to Sagan, but no equation appears in The Cosmic Connection (1973). The earliest equation he found was a Wikipedia article dated 27 November 2004 that cited Sagan. Sagan did set decimal anchors (Type 1.0 at 10^16 W, implying 10^26 and 10^36) and rated 1973 Earth, at 10^13 W, as Type 0.7, without writing the equation. Kardashev 1964 Type I was terrestrial consumption that year, not 10^16 W. Gray's own 2015 classification is Type 0.72.
- Watts link: Use the formula as a later interpolation of Sagan's anchors. Do not cite it as Kardashev 1964. Gray's 2015 K=0.72 is the peer-reviewed baseline the operator ~0.73 should be checked against.
- Source: https://iopscience.iop.org/article/10.3847/1538-3881/ab792b

### k-zhang-2022

- research · preprint · 2022 · scan-note
- Quantity: K=0.7276 present; K=0.7474 in 2060; energy CAGR 2.43%/yr (1965-2020)
- Zhang et al. (arXiv 2208.12617, 2022) attribute a continuous K to Sagan and define P as energy consumption rate in watts. They state present civilization is Type 0.7276 and project 928-940 EJ and Type 0.7474 in 2060. They also state a historical compound annual growth rate of energy consumption of 2.43% from 1965-2020. Their equation glyphs were flattened by extraction; the prose definition of P was not.
- Watts link: At 2.43%/yr, reaching 10^16 W from the IEA-derived ~2.07e13 W takes about 257 years (derived: ln(1e16/P)/ln(1.0243)). Their 2060 projection barely moves K.
- Source: https://arxiv.org/pdf/2208.12617

### k-worked-iea-tes-2024

- production · agency · 2025 · scan-note
- Quantity: 654.2 EJ (2024 TES) -> 2.073e13 W -> K=0.732
- IEA World Energy Outlook 2025 Table A.6 lists world total energy supply of 654.2 EJ in the 2024 column (536.4 in 2010, 640.7 in 2023). Derived, not stated by IEA: average power P = 654.2e18 J / (365.25*86400 s) = 2.073e13 W (20.73 TW). Using K=(log10(P)-6)/10, K=0.732. Using 365-day years changes K by <0.0001. This confirms the operator baseline ~2e13 W and K~0.73 only if P is average total energy supply, not controllable useful power. Charter-metric K remains unverified.
- Watts link: Worked K on fetched primary energy. Ratio to Sagan Type I (1e16 W) is 482x. Adding 1 TW of average power raises this K by only ~0.002.
- Source: https://www.iea.org/files/9753df19-0a71-422a-b725-012c555763b3/WorldEnergyOutlook2025.pdf

### growth-iea-tes

- production · agency · 2025 · scan-note
- Quantity: TES CAGR 1.43%/yr (2010-2024, derived); CPS CAAGR 1.2% (2024-2035) and 1.0% (2024-2050)
- Same WEO 2025 Table A.1a (Current Policies) gives total energy supply 536, 641, 654 EJ in 2010, 2023, 2024 and a compound average annual growth rate from 2024 of 1.2% to 2035 and 1.0% to 2050. Derived from Table A.6 endpoints: (654.2/536.4)^(1/14)-1 = 1.43%/yr for 2010-2024. At 1.43%/yr, 10^16 W is about 436 years from the 2024 TES-equivalent power; at the CPS 1.2% rate, about 518 years. These are energy-supply growth rates, not a usable-power CAGR, and not adopted as a target.
- Watts link: Sets the recent compound growth of the P proxy. Sub-2% growth leaves Type I centuries away even with no new bottleneck.
- Source: https://www.iea.org/files/9753df19-0a71-422a-b725-012c555763b3/WorldEnergyOutlook2025.pdf

### pv-learning-itrpv-16

- production · industry-roadmap · 2025-03-11 · scan-note
- Quantity: 25.8% per doubling (1976-2024 module price); 40.7% (2006-2024); 0.08 US$/Wp at end-2024
- ITRPV 16th edition presentation (VDMA steering committee, Markus Fischer, 11 March 2025) states a PV module learning rate of 25.8% for 1976-2024, and 40.7% for 2006-2024. End-2024 module spot price 0.08 US$/Wp on 703 GWp shipments. Learning rate here is module price versus cumulative shipments, not system installed cost.
- Watts link: Module price learning lowers capital per nameplate watt of PV, the fastest-scaling electric technology. It does not by itself raise average usable watts.
- Source: https://solar-media.s3.amazonaws.com/assets/PVCellTechEurope25/20250311_ITRPV_16th_edition_presentation_PVCellTech_MF_250312.pdf

### pv-learning-itrpv-17-secondary

- production · secondary · 2026-06-24 · scan-note
- Quantity: 26.0% per doubling (1976-2025); 40.8% (2006-2025)
- Taiyang News, reporting the 17th ITRPV edition (VDMA), says the module learning rate rose to 26.0% for 1976-2025 (from 25.8%) and 40.8% for 2006-2025. Secondary report of the roadmap, not the roadmap PDF itself.
- Watts link: Confirms the module learning rate did not break in 2025 despite a price uptick reported in the same article.
- Source: https://taiyangnews.info/technology/itrpv-sees-pv-shipments-stabilize-at-706-gw-in-2025

### pv-learning-irena-system

- production · agency · 2024 · scan-note
- Quantity: 33.4% per doubling of cumulative deployment, utility-scale PV total installed cost, 2010-2023
- IRENA defines a learning rate as the percentage reduction in cost or price for every cumulative doubling in production or installation. For 2010-2023 the learning rate of utility-scale solar PV global weighted average total installed cost was 33.4%, higher than the module-price learning rate because it is a different object (system installed cost vs module price) and a later window.
- Watts link: System-cost learning, not module-price learning. This is the rate that maps onto capital per installed watt.
- Source: https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2024/Sep/IRENA_Renewable_power_generation_costs_in_2023.pdf

### pv-capex-irena-2023

- production · agency · 2024 · scan-note
- Quantity: USD 758/kW (2023) utility PV; Table S1 capacity factor 16% in 2023 vs 14% in 2010
- IRENA: global capacity-weighted average total installed cost of utility-scale solar PV projects commissioned in 2023 was USD 758/kW, 86% lower than in 2010. Table S1 row reads Solar PV installed cost 5310 to 758 (2023 USD/kW, -86%) and capacity factor 14 to 16 (percent, 2010 to 2023). The report states PV total installed costs are in DC terms, unlike other technologies which are AC. Do not treat 758 USD/kW as dollars per average watt.
- Watts link: At a 16% capacity factor, about 6.3 kW of nameplate is required per average watt. Capital per average watt is several times the nameplate figure. Whether that 16% is on the DC kilowatt is not stated in the quoted sentences.
- Source: https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2024/Sep/IRENA_Renewable_power_generation_costs_in_2023.pdf

### nuclear-occ-lovering-2016

- research · peer-reviewed · 2016 · scan-note
- Quantity: OCC trend: escalation in the US; milder elsewhere; absolute declines in some countries and eras; no inherent escalation
- Lovering, Yip, and Nordhaus (Energy Policy, 2016, open-access abstract fetched; PDF body fetch failed) find no single inherent nuclear construction-cost escalation. US experience was rapid escalation; other countries showed milder escalation, and some countries and eras showed absolute overnight-cost declines. Direction of the cost curve is country- and era-specific, not a universal negative learning rate. Country-by-country slopes were not in the fetched abstract.
- Watts link: Nuclear can add high-capacity-factor watts, but the cost curve is institutional, so build rate is not set by a stable learning rate the way PV module price is.
- Source: https://www.sciencedirect.com/science/article/pii/S0301421516300106

### capex-eia-sl-2023usd

- production · agency · 2024-01 · scan-note
- Quantity: 2023 USD/kW overnight: nuclear $7,861; gas CC $868; utility PV $1,502
- EIA January 2024 report (Sargent & Lundy, overnight costs in 2023 dollars, excluding AFUDC and interest during construction): advanced nuclear brownfield 2 x AP1000, 2156 MW, $7,861/kW; combined-cycle 2x2x1 H-class, 1227 MW, $868/kW; solar PV single-axis tracking, 150 MWAC, $1,502/kW. Reference-plant overnight costs, not realized project costs. US scope.
- Watts link: Capital intensity ratio nuclear/PV nameplate is about 5x on this sheet, before capacity factor and financing. IDC exclusion matters more for nuclear because construction is longer.
- Source: https://www.eia.gov/analysis/studies/powerplants/capitalcost/pdf/capital_cost_AEO2025.pdf

### queue-lbnl-2026

- production · lab-report · 2026 · scan-note
- Quantity: >5 years median IR to COD (2025 completions); 13% of 2000-2020 requested capacity built by end-2025; 2,060 GW active
- LBNL Queued Up page (2026 edition, data through end of 2025): over 2,060 GW of generation and storage actively seeking US transmission interconnection; median duration from interconnection request to commercial operation was over 5 years for projects built in 2025 in regions with data; only 13% of capacity that requested interconnection from 2000-2020 had reached commercial operation by end of 2025.
- Watts link: Measured US cycle time and completion rate. Queue entry is not build rate. This is a binding institutional limit on how fast nameplate watts become operating watts.
- Source: https://emp.lbl.gov/queues

### queue-lbnl-2025-doubling

- production · lab-report · 2025 · scan-note
- Quantity: median IR-to-COD: <2 years (builds 2000-2007) to >4 years (builds 2018-2024)
- LBNL Queued Up 2025 edition (data through end of 2024): median duration from interconnection request to commercial operation doubled from under 2 years for projects built in 2000-2007 to over 4 years for those built in 2018-2024. The cycle time lengthened, it did not merely sit at a high level.
- Watts link: The interconnection cycle time itself has a positive derivative. That slows the CAGR of operating watts even if capital costs fall.
- Source: https://emp.lbl.gov/publications/queued-2025-edition-characteristics

### license-nrc-vogtle-col

- production · agency · 2012-02-10 · scan-note
- Quantity: 3.87 years from COL tender (2008-03-28) to license issuance (2012-02-10), derived
- NRC Vogtle Units 3 and 4 page: combined-license application tendered 28 March 2008; Commission decision 9 February 2012; COLs issued 10 February 2012. Derived duration tender to issuance is 1414 days, 3.87 years. The application incorporated the AP1000 design control document and the Vogtle early site permit, so this is not a greenfield review with no prior approvals. Construction and the later 52.103(g) finding are outside this interval.
- Watts link: US large-reactor licensing, even with a certified design and an early site permit, is a multi-year gate before construction. It is shorter than the 2025 interconnection median, and it is only the license gate.
- Source: https://www.nrc.gov/reactors/new-reactors/large-lwr/col/vogtle.html

### forging-wna

- production · association · 2026-07 · scan-note
- Quantity: ~4 pressure-vessel sets/year common per large press; JSW potential 12/year; JSW intends to double component capacity by 2028; no comparable North American enterprise
- World Nuclear Association: very large Generation III+ pressure vessels are best made on 14,000-15,000 tonne presses taking 500-600 tonne ingots. Individual large presses do not have high throughput; about four pressure vessels per year is common, fitted in with other work, though potential is greater. Nothing in North America currently approaches the operating heavy-forging enterprises in Japan, China, South Korea, France, and Russia. JSW in July 2026 announced an intention to double nuclear-component production capacity by 2028. Table lists JSW potential at 12 RPV sets/year; that is potential, not the 'about four per year' realized note.
- Watts link: Factory bottleneck on large light-water reactors. Four vessels a year per press is a few GW/year of large-reactor nameplate, before qualification and scheduling. Talent headcount was not quantified on this page.
- Source: https://world-nuclear.org/information-library/nuclear-fuel-cycle/nuclear-power-reactors/heavy-manufacturing-of-power-plants

### pv-silver-and-factory-itrpv

- production · industry-roadmap · 2025-03-11 · scan-note
- Quantity: 8,616.7 t Ag in 703 GW (2024) ~ 27.6% of world Ag; cell/module capacity >1,500 GWp vs 703 GWp shipped
- Same ITRPV 16th presentation: 703 GW of 2024 module shipments contained about 8,616.7 t of silver, about 27.6% of world annual silver consumption in 2024. End-2024 cell/module production capacity was above 1,500 GWp against 703 GWp shipped. PV factory nameplate was not the 2024 binding constraint; silver share of a global commodity was a quantified materials constraint. The 27.6% figure uses the presentation's stated silver-supply assumption.
- Watts link: Module factories can ship more watts than 2024 demand absorbed. Silver, not fab floor space, is the quantified PV materials limit in this source.
- Source: https://solar-media.s3.amazonaws.com/assets/PVCellTechEurope25/20250311_ITRPV_16th_edition_presentation_PVCellTech_MF_250312.pdf

### nuclear-build-balance-wna

- production · association · 2026-11-02 · scan-note
- Quantity: 101 starts vs 111 retirements over 20 years; ~80 reactors / 87,813 MWe gross under construction
- World Nuclear Association, plans page updated 2 November 2026: over the past 20 years, 111 reactors were retired as 101 started operation. About 80 reactors are under construction, world total 87,813 gross MWe. Net reactor count over two decades was roughly flat (starts minus retirements = -10). Gross MWe of the retired cohort is not in the fetched sentence, so net watts are not computed here.
- Watts link: Observed nuclear build rate has not been a large positive contributor to global power CAGR. The construction stock is about 88 GW gross, not terawatts per year.
- Source: https://www.world-nuclear.org/information-library/current-and-future-generation/plans-for-new-reactors-worldwide

### capital-to-add-1tw

- research · derived · 2026-12-03 · scan-note
- Quantity: per 1 TW nameplate: nuclear ~$8e12; gas ~$9e11; PV ~$8e11 to $1.5e12. Order 10^12-10^13 USD. Average-watt PV several times higher if CF~16%.
- Order-of-magnitude capital to add 1 TW, derived from fetched unit costs, not a published total. Assumptions: 1 TW nameplate = 1e9 kW; EIA overnight 2023 dollars, excludes IDC/AFUDC, US reference plants; IRENA 2023 global capacity-weighted average. Nameplate: nuclear $7,861/kW -> $7.9 trillion; gas CC $868/kW -> $0.87 trillion; EIA PV $1,502/kW -> $1.5 trillion; IRENA PV $758/kW -> $0.76 trillion. All are order 10^12 to 10^13 USD per TW of nameplate. If the IRENA Table S1 16% 2023 solar capacity factor applies to the same kilowatt basis as the $/kW figure, 1 TW of average PV output needs 6.25 TW nameplate and about $4.7 trillion (IRENA) or $9.4 trillion (EIA PV). That capacity-factor pairing is an assumption; IRENA states PV costs are DC and does not, in the quoted sentences, state that the 16% factor is on the DC kilowatt. Transmission, fuel, storage, and interest during construction are excluded. A nuclear capacity factor was not applied: the fetched EIA table does not state one.
- Watts link: One TW of average power on the 20.7 TW TES baseline moves K by ~0.002. Capital to move K by 0.1 (10x power, to ~2e14 W) is roughly 100 times a 1 TW average-watt build, before learning and bottlenecks.
- Source: https://www.eia.gov/analysis/studies/powerplants/capitalcost/pdf/capital_cost_AEO2025.pdf

## Bottlenecks recorded by the scan

- US transmission interconnection: median request-to-COD over 5 years for 2025 completions, and only 13% of capacity requested 2000-2020 was operating by end-2025 (LBNL).
- US large-reactor licensing: Vogtle COL took 3.87 years from tender to issuance even with an early site permit and a referenced certified design (NRC); construction is additional.
- Heavy nuclear forgings: about four pressure vessels per year is common per large press; no North American enterprise matches the operating ultra-heavy shops (WNA). JSW intends to double component capacity by 2028, which is a plan, not current throughput.
- Silver in PV metallization: 2024 module shipments used about 27.6% of world silver (ITRPV 16th). Module factory capacity (>1,500 GWp) was not the binding constraint against 703 GWp shipped.
- Capital: order 10^12 to 10^13 USD per TW of nameplate at fetched overnight or installed costs, before interest during construction. PV average watts cost several times nameplate if capacity factor is ~16%.
- Growth rate of the fetched P proxy is about 1.4%/yr (2010-2024 TES). At that rate Type I is centuries away. Nuclear starts and retirements over 20 years were roughly offsetting (101 vs 111).

## Low leverage

- Emissions accounting and climate-target pathways. Not used as goals. Current Policies growth rates are cited only as energy-supply growth.
- Sagan's information axis (bits, class letters). It does not change watts or build rate.
- Displaying K to more than about 0.01 while P is still total energy supply rather than usable power.
- Year-to-year module spot-price noise. The multi-decade learning rate is the cost-curve fact.
- Queue volume in GW. Most of it is withdrawn. Completion rate and cycle time set the build rate.

## Gaps

Charter metric is controllable usable power. Fetched K uses IEA total energy supply (654.2 EJ in 2024 -> 2.073e13 W -> K=0.732). Operator baseline ~2e13 W and K~0.73 matches that proxy and is not verified for usable power. No fetched useful-energy series. Talent/workforce not quantified. Nuclear licensing durations that closed in 2024–2026 are on [licensing cycle times](licensing-cycle-times.md). An EU interconnection year was not fetched. Lovering PDF body failed to extract; only the open-access abstract. EIA figures are overnight reference-plant costs excluding financing. ITRPV 17th edition learning rate is from a secondary article, not the roadmap PDF. Gray 2020 equation glyphs were stripped by extraction; the no-equation sentence was intact.

## Open questions from this axis

- What measured series is controllable usable power, as distinct from IEA total energy supply? Charter-metric K is still unverified.
- Should the wiki treat the explicit equation as Sagan 1973 (Wikipedia, Zhang) or as a post-2004 interpolation of Sagan's anchors (Gray 2020)?
- Post-2016 overnight cost slopes for Korea, China, and Western first-of-a-kind projects were not in the fetched Lovering abstract.
- What is realized 2024-2026 global reactor-pressure-vessel throughput, not press nameplate?
- Quantified nuclear craft and engineering labor gap: no fetched headcount or years-to-qualify figure.
- EU interconnection duration in years: not fetched. Nuclear licensing durations that closed in 2024–2026 are on [licensing cycle times](licensing-cycle-times.md).
- Interest-during-construction multiplier on the EIA nuclear overnight cost for a current Western project: not fetched.
