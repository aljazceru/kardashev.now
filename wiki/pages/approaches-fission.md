---
title: "Fission — horizon scan 2026-12-03"
status: seed
sources:
  - raw/bootstrap/fission.json
updated: 2026-12-12
---

# Fission

Civil fission survey. Net build rate, not physics, is what the parent-checked IAEA tables show. Factory and crew ceiling, filled 2026-12-04: [factory and crew](fission-factory-crew.md). Life extension and uprates, filled 2026-12-12: [LTO and uprates](fission-lto-uprates.md). Forge headroom is not the watt cap. An extension is not new watts.

Scan date 2026-12-03. A row marked parent-checked was re-read the same day. Other rows are scan notes: the quote is in `raw/bootstrap/fission.json` and has not been re-read. Do not promote an unmarked number into another page.

## Findings

### fleet-baseline

- production · primary · 2025-12-31 · parent-checked
- Quantity: 377.1 GW(e) net operational; 2635.3 TWh in 2025
- At 31 December 2025 IAEA PRIS recorded 377.1 GW(e) operational in 413 reactors across 31 Member States, which produced 2635.3 TWh in 2025, only 16.6 GW(e) above the 360.5 GW(e) of 2015.
- Watts link: This is the measured civil-fission electrical stock: 377.1 GWe nameplate is 3.77e-5 of a 1e16 W Type I scale, and 2635.3 TWh is 300.8 GW average. Decade growth of 1.66 GWe/yr does not move that fraction; watts growth is the constraint, not the existence of the fleet.
- Source: https://www-pub.iaea.org/MTCD/Publications/PDF/RDS-2_46web.pdf

### build-rate-2025

- production · primary · 2025-12-31 · parent-checked
- Quantity: 2956 MW(e) connected vs 2.9 GW(e) retired in 2025
- In 2025 PRIS recorded 2956 MW(e) of new grid connections (3 reactors) against 2.9 GW(e) permanently shut down (7 reactors), so that year's net capacity change was essentially zero.
- Watts link: Net watts added in 2025 were about +56 MWe. Retirements cancel new LWR connections; life extension and a higher completion rate are what change the growth rate, not announcements.
- Source: https://www-pub.iaea.org/MTCD/Publications/PDF/RDS-2_46web.pdf

### construction-pipeline

- production · primary · 2025-12-31 · parent-checked
- Quantity: 76.9 GW(e) under construction; China 39.2 GW(e); 10.6 GW(e) China starts in 2025
- At end-2025, 76.9 GW(e) (72 reactors) were under construction in 15 countries, and China's under-construction capacity had risen to 39.2 GW(e) after 10.6 GW(e) of construction starts that year.
- Watts link: The only industrial build rate is in China, about half the world pipeline and 10.6 GWe of starts in one year. Completing this 76.9 GWe is the near-term addition; it is still ~0.2 of today's fleet, not a path to Type I without a sustained multi-decade rate far above 1.7 GWe/yr.
- Source: https://www-pub.iaea.org/MTCD/Publications/PDF/RDS-2_46web.pdf

### lwr-life-extension

- production · secondary · 2026-01 · scan-note
- Quantity: up to 213 GWe retained by 2050 if operated to 80 years
- The World Nuclear Association's January 2026 outlook says that, of the fleet operable in 2025, up to an additional 213 GWe could still be online in 2050 if lifetimes are extended to 80 years, on top of 189 GWe that would remain within 60 years.
- Watts link: 213 GWe is larger than the entire 76.9 GWe construction pipeline. Keeping existing watts is the fastest change in the growth rate because 2025 connections already matched retirements; losing this block is negative growth, not a climate footnote.
- Source: https://world-nuclear.org/images/articles/World-Nuclear-Outlook-Report_c7cab35b.pdf

### lwr-uprates

- production · primary · 2022-01 · scan-note
- Quantity: 8030 MWe from 171 US uprates (NRC, January 2022)
- As of January 2022 the US NRC had approved 171 power uprates adding about 8030 MWe, which it describes as generating capacity equivalent to about eight new reactors.
- Watts link: Uprates already delivered 8.0 GWe on the existing US fleet without new sites. That is real watts, but a one-time increment of a few percent of the US fleet, not a repeatable build-rate. A post-2022 total was not on this page.
- Source: https://www.nrc.gov/reading-rm/doc-collections/fact-sheets/power-uprates.html

### smr-acp100

- prototype · primary · 2025-12-31 · parent-checked
- Quantity: 100 MWe net under construction; 0 MWe operating
- IAEA PRIS lists Linglong-1 (ACP100) under construction since July 2021 at 100 MWe net (125 MWe gross, 385 MWt) with no criticality, grid-connection, or commercial-operation date as of 31 December 2025.
- Watts link: The leading land-based SMR is still 0 W after more than four years of construction, and 100 MWe is 0.03% of the operating fleet. SMR concrete does not yet change the watts growth rate.
- Source: https://www-pub.iaea.org/MTCD/Publications/PDF/RDS-2_46web.pdf

### smr-bwrx300

- prototype · secondary · 2026-06-26 · scan-note
- Quantity: 300 MWe net; construction start 2026-06-26; 0 GWh supplied
- The World Nuclear Association reactor database records Darlington SMR-1, a BWRX-300, with construction start on 26 June 2026 and 300 MWe net, and shows no electricity supplied.
- Watts link: This is the first Western SMR with first concrete in the fetched record, worth 300 MWe if finished. It is still 0 W, and a first-of-a-kind unit does not set a fleet build rate.
- Source: https://world-nuclear.org/nuclear-reactor-database/details/Darlington-SMR-1

### smr-nuscale

- research · secondary · 2025-05 · scan-note
- Quantity: cancelled before COL; 77 MWe gross design approved May 2025
- NuScale's UAMPS Carbon Free Power Project was cancelled in November 2023 before a combined-licence application, and the 77 MWe gross module received NRC approval in May 2025.
- Watts link: A design approval plus a cancelled first project is 0 W. On the same page, 2026 US construction licences for other designs are still filed under proposed reactors, not as operating or grid-connected capacity.
- Source: https://world-nuclear.org/information-library/country-profiles/countries-t-z/usa-nuclear-power

### smr-rolls-royce

- research · secondary · 2026-09-21 · scan-note
- Quantity: 0 MWe under construction; up to 3 units sited, MWe not stated on this page
- Rolls-Royce SMR is in the UK generic design assessment underway list, with Wylfa named in November 2025 for an initial deployment of up to three units, while the only UK reactors under construction are two large units totalling 3260 MWe.
- Watts link: Named site plus an open design assessment is not watts. The same page's under-construction count is 2 reactors and 3,260 MWe, not an SMR entry.
- Source: https://world-nuclear.org/information-library/country-profiles/countries-t-z/united-kingdom

### licensing-cycle

- production · secondary · 2026-05 · scan-note
- Quantity: design phase specified at ~3 years; Sizewell C site licence ~4 years (2020-06 to 2024-05); Hinkley site licence 16 months; 2-year target not yet demonstrated
- UK generic design assessment was specified to take around three years for design safety plus 6-12 months for the site licence, but Sizewell C's site-licence application ran from June 2020 to approval in May 2024, and a two-year design assessment is only an ambition published in May 2026.
- Watts link: A multi-year licensing cycle sits in series with construction, so it caps how fast new Western watts can start. Shortening it to two years would raise the build-rate ceiling only if it is actually achieved; the fetched record shows the longer historical cycle.
- Source: https://world-nuclear.org/information-library/country-profiles/countries-t-z/united-kingdom

### floating-plants

- production · secondary · 2026-10-28 · scan-note
- Quantity: 64 MWe net operating; 100 MWe net under construction
- Russia's two Akademik Lomonosov KLT-40S units are operable at 32 MWe net each with grid connection on 19 December 2019, and two RITM-200S floating units of 50 MWe net each have been under construction since 31 August 2022.
- Watts link: Operating floating capacity is 64 MWe, about 0.02% of the world fleet. Follow-on hulls add 100 MWe if completed. This class does not move the watts growth rate.
- Source: https://world-nuclear.org/information-library/country-profiles/countries-o-s/russia-nuclear-power

### geniv-htr-pm

- prototype · primary · 2023-12 · parent-checked
- Quantity: 150 MWe net operating (211 MWe gross)
- Shidao Bay-1 (HTR-PM) is an operating HTGR in the IAEA operational table at 150 MWe net and 211 MWe gross (500 MWt), with grid connection in December 2021 and commercial operation in December 2023.
- Watts link: This is a real Gen IV electrical unit, but 150 MWe net is a demonstration, not a fleet. It does not change the growth rate until a multi-module series is completed and connected.
- Source: https://www-pub.iaea.org/MTCD/Publications/PDF/RDS-2_46web.pdf

### geniv-bn800

- production · primary · 2016-10 · parent-checked
- Quantity: 820 MWe net operating
- Beloyarsk-4 (BN-800) is in commercial operation since October 2016 at 820 MWe net (885 MWe gross, 2100 MWt), with grid connection in December 2015.
- Watts link: The largest operating fast reactor contributes 820 MWe, already inside the 377 GWe stock. One commercial fast unit does not raise the build rate; a series would, and none is operating beyond this unit and the older BN-600.
- Source: https://www-pub.iaea.org/MTCD/Publications/PDF/RDS-2_46web.pdf

### geniv-cfr600

- prototype · primary · 2025-12-31 · parent-checked
- Quantity: 0 MWe operating; 2 x 642 MWe net under construction
- Xiapu-1 and Xiapu-2 (CFR-600) were still under construction at 31 December 2025, each 642 MWe net (682 MWe gross, 1882 MWt), with construction starts in December 2017 and December 2020 and no criticality or grid-connection date in PRIS.
- Watts link: CFR-600 is not yet watts. Counting it as an operating Gen IV plant would invent about 1.3 GWe. It becomes relevant to the growth rate only on a recorded grid connection.
- Source: https://www-pub.iaea.org/MTCD/Publications/PDF/RDS-2_46web.pdf

### closed-fuel-cycle

- production · secondary · 2026 · scan-note
- Quantity: about 2000 t/yr commercial; La Hague 1700 t/yr; Mayak 400 t/yr; India PHWR 260 t/yr in the same table
- World Nuclear Association states current commercial reprocessing capacity at about 2000 tonnes per year, with La Hague at 1700 t/yr and Mayak at 400 t/yr, and that about 28% of 448,000 tonnes of discharged commercial used fuel has been reprocessed.
- Watts link: Closed-cycle throughput is a few thousand tonnes a year against a discharged stock of 448,000 t, so recycling is not multiplying fleet watts. The operating outlet for separated plutonium on this page is Melox at a licensed 195 t/yr, which cannot feed a large fast-reactor build rate.
- Source: https://world-nuclear.org/information-library/nuclear-fuel-cycle/fuel-recycling/processing-of-used-nuclear-fuel

### thorium

- research · secondary · 2024-06 · scan-note
- Quantity: 2 MWt experimental; 0 MWe commercial
- China's TMSR-LF1 is a 2 MWt liquid-fuel experimental reactor that reached full power in June 2024 and is not a power plant, and the operating HTR-PM is not fuelled with thorium.
- Watts link: Thorium is not an electrical-watts pathway at surveyed maturity. A 2 MWt experiment, even with a reported thorium-to-uranium-233 conversion, does not change grid watts or the build rate. The page's next electrical step is a 10 MWe unit targeted for 2030, still not built.
- Source: https://world-nuclear.org/information-library/current-and-future-generation/thorium

### construction-cost

- production · secondary · 2026-03-24 · scan-note
- Quantity: about $35 billion for 2234 MWe (Vogtle 3&4); China overnight $2500/kWe (IEA/NEA 2020)
- Vogtle 3 and 4 (2234 MWe total) entered commercial operation in 2023 and 2024 at a total cost of about $35 billion, while the 2020 IEA/NEA overnight-cost range cited on the same page runs from $2157/kWe in South Korea to $6920/kWe in Slovakia, with China at $2500/kWe.
- Watts link: Derived from the page's own figures, Vogtle is about $15,700/kWe all-in, versus a cited Chinese overnight cost of $2500/kWe. That cost gap is why a repeatable build rate has not appeared in the US FOAK record on this page.
- Source: https://world-nuclear.org/information-library/economic-aspects/economics-of-nuclear-power

### haleu-supply

- prototype · secondary · 2026-02-11 · scan-note
- Quantity: >920 kg produced Oct 2023 to mid-2025; no commercial Western t/yr stated
- Western HALEU supply on this page is a demonstration: Centrus had produced over 920 kg at Piketon between October 2023 and mid-2025, and only Russia and China are described as having infrastructure to produce HALEU at scale, with no public tonne-per-year figure given.
- Watts link: 920 kg over about 20 months is not fuel for a GWe fleet. HALEU scarcity caps advanced-reactor and many SMR designs; it does not cap today's LWR build rate, which uses uranium enriched below 5%.
- Source: https://world-nuclear.org/information-library/nuclear-fuel-cycle/conversion-enrichment-and-fabrication/high-assay-low-enriched-uranium-haleu

## Bottlenecks recorded by the scan

- Net build rate is the binding constraint: IAEA RDS-2 shows operable capacity rising only from 360.5 GW(e) in 2015 to 377.1 GW(e) in 2025 (1.66 GWe/yr) and 2025 connections of 2956 MW(e) against 2.9 GW(e) retired. WNA's January 2026 outlook says government-target pathways would need 65.3 GWe/yr in 2046-2050, which it calls roughly double the historic peak build rate of the 1980s (https://world-nuclear.org/images/articles/World-Nuclear-Outlook-Report_c7cab35b.pdf).
- Geography of construction: at end-2025 China held 39.2 GW(e) of the 76.9 GW(e) under construction and started 10.6 GW(e) that year (IAEA RDS-2). The WNA world table updated 8 September 2026 shows the USA at 94 operable reactors, 96,952 MWe net, and 0 under construction and 0 planned (https://world-nuclear.org/information-library/facts-and-figures/world-nuclear-power-reactors-and-uranium-requireme).
- Western first-of-a-kind cost and schedule: Vogtle 3&4 cost about $35 billion for 2234 MWe. OPG told investors that Darlington BWRX-300 unit 1 is no longer expected to hit commercial operation in October 2030 or CAD7.7 billion, with a revised outlook not due until mid-2027 (https://www.world-nuclear-news.org/articles/opg-to-revise-timeline-and-cost-of-first-smr-unit).
- Licensing sits in series with construction in the UK: specified GDA duration around three years has not been the recent cycle (Sizewell C site application June 2020, approved May 2024). A two-year design assessment is an ONR ambition published May 2026, not a completed cycle (https://world-nuclear.org/information-library/country-profiles/countries-t-z/united-kingdom).
- HALEU, not LEU enrichment, limits advanced designs. WNA's enrichment page (updated 29 September 2026) lists 68,076 thousand SWU/yr of world capacity in 2025 and says global capacity is still expected to exceed demand into the early 2030s (https://world-nuclear.org/information-library/nuclear-fuel-cycle/conversion-enrichment-and-fabrication/uranium-enrichment). HALEU on the companion page is >920 kg of US demonstration output, with scale production attributed to Russia and China and no t/yr given.
- Closed fuel cycle does not multiply watts at fetched throughput: about 2000 t/yr commercial reprocessing versus 448,000 t discharged, 28% reprocessed. Japan's Rokkasho 800 t/yr is asterisked as completion targeted for fiscal year 2026, not operating capacity. China's page (updated 23 October 2026) still says a pilot plant is reported at about 36 t/yr and a 200 t/yr demonstration was expected to start in 2025, without a 2026 operating throughput (https://world-nuclear.org/information-library/country-profiles/countries-a-f/china-nuclear-fuel-cycle).
- US 80-year licences are being issued, which is the regulatory path behind the 213 GWe life-extension case: NRC defines subsequent licence renewal as operation from 60 to 80 years, and the completed-applications table includes renewed licences for Turkey Point, Peach Bottom, Surry, North Anna, Monticello, Oconee, Summer, Point Beach, Browns Ferry, Dresden, Robinson, St. Lucie and Hatch (https://www.nrc.gov/reactors/operating/licensing/renewal/subsequent-license-renewal.html). WNA's USA page, section Proposed nuclear reactors, still lists Kemmerer Natrium (345 MWe; construction permit issued March 2026; 'Non-nuclear plant construction under way from April 2026'), Seadrift Xe-100 (construction licence issued November 2026) and Clinch River BWRX-300 (construction licence issued September 2026) under a subtotal of proposed small reactors, not as first concrete (https://world-nuclear.org/information-library/country-profiles/countries-t-z/usa-nuclear-power). Crew and series-build: a World Nuclear News viewpoint cites an IAEA estimate that four million nuclear professionals will be needed by 2050, and says a quarter of the nuclear workforce was over 55 in the 2022 Global Energy Talent Index (https://www.world-nuclear-news.org/articles/viewpoint-four-million-workers-wont-be-enough-without-the-right-leaders). EIA says China builds reactors in batches of 6 to 10 and, citing WNISR 2022, that Chinese plants started 2012-2021 averaged six years versus about nine years globally (https://www.eia.gov/todayinenergy/detail.php?id=67746). WNA notes that over 2005-2024, 106 reactors were retired as 102 started, with net capacity up only about 21 GW (https://world-nuclear.org/information-library/facts-and-figures/world-nuclear-power-reactors-and-uranium-requireme).

## Low leverage

- Thorium: 2 MWt experimental TMSR-LF1, 0 MWe on the grid. Not a watts pathway at surveyed maturity.
- Floating plants: 64 MWe net operating plus 100 MWe under construction. Negligible next to the 76.9 GWe LWR pipeline.
- NuScale and Rolls-Royce: licensed or assessed designs with 0 MWe under construction.
- Non-electric nuclear heat: IAEA reports 2013.3 GWh electrical-equivalent in 2025, 89.2% district heating. That is about 0.23 GW average, not electrical-watts growth.
- US capacity targets without construction: WNA USA page records a 400 GWe-by-2050 aim, an October 2025 $80 billion Westinghouse partnership, and a September 2026 $120 billion US-Korea framework, against 0 US reactors under construction on the 8 September 2026 WNA table.

## Gaps

Extract failed or returned no usable status: https://pris.iaea.org/PRIS/home.aspx ; https://pris.iaea.org/PRIS/WorldStatistics/UnderConstructionReactorsByType.aspx ; https://www.nrc.gov/reactors/new-reactors/advanced/who-were-working-with/applicant-projects/nuscale.html (404) ; https://www.world-nuclear-news.org/articles/nuscale-power-agrees-to-terminate-uamps-project (404) ; https://www.world-nuclear-news.org/articles/nuscale-small-modular-reactor-project-in-idaho-cancelled (404) ; https://www.energy.gov/ne/articles/doe-awards-27-billion-expand-domestic-uranium-enrichment (404) ; https://www.rolls-royce.com/innovation/small-modular-reactors.aspx (cookie wall, no design or capacity text) ; https://www.oecd-nea.org/jcms/pl_70478/skills-and-competences-for-nuclear (failed). DOE HALEU Availability page extracted but stated no capacity number. IAEA RDS-2 Figure 4 (median construction time) had no numeric value in the text layer. SASAC cold-test notice of 16 October 2025 was fetched (http://en.sasac.gov.cn/2025/10/21/c_19924.htm) and is company-claim; it was not used as an operating-watts finding because it predates fuel load. WNA database most-recent grid connections through 17 November 2026 list seven 2026 connections (Taipingling 1 1116 MWe, San'ao 1 1117, Taipingling 2 1116, Changjiang-3 1100, Tianwan 7 1100, Mochovce 4 440, Rooppur 1 1080) summing to 7069 MWe, but the table is not labelled exhaustive, so that sum is not a 2026 world total.

## Open questions from this axis

- Did Linglong-1 (ACP100) achieve fuel load or grid connection after 31 December 2025? IAEA PRIS has no criticality or grid date. WNA's plans page updated 30 September 2026 still estimated a 2026 grid connection at 125 MWe gross. The WNA database's most-recent connections list, which includes Rooppur 1 on 17 November 2026, does not include Linglong-1.
- Did Xiapu-1 (CFR-600) connect in 2026? PRIS at 31 December 2025 has no grid date. WNA plans (30 September 2026) still estimated Xiapu-1 in 2026 and Xiapu-2 in 2027. No Xiapu grid connection appears in the WNA most-recent connections list through 17 November 2026.
- What is China's actual 2026 reprocessing throughput? The 23 October 2026 WNA fuel-cycle page still says the 200 t/yr Jinta plant was expected to start in 2025 and does not confirm operation.
- Did Rokkasho complete in Japanese fiscal year 2026? The WNA processing page asterisks 800 t/yr as a target, not as operating capacity.
- What is the post-January 2022 US uprate total? The NRC fact sheet stops at 171 uprates and 8030 MWe.
- What is Russian and Chinese HALEU output in t/yr? Fetched pages say they can produce at scale and give no number.
- WNA reactor-database headline figures (444 operable, 406,748 MWe; 82 under construction, 81,862 MWe) were fetched but not reconciled with IAEA's 413 operational reactors and 377.1 GW(e), which excludes 19.7 GW(e) in suspended operation. Do not treat 406,748 MWe as new watts.
