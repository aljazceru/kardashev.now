---
updated: 2026-12-29
---
Fusion gives the grid 0 W today, and Britain's atomic energy authority expects [no significant contribution before 2050](https://assets.publishing.service.gov.uk/media/69e87bd8d36883a64473b7ec/ukaea-strategy-2026-2030.pdf). What has changed is the evidence. Lasers have passed breakeven on the target, magnets have held plasmas hotter than the Sun's core for most of an hour, and [56 companies](https://www.fusionindustryassociation.org/wp-content/uploads/2026/07/FIA-Industry-report-2026_d9.pdf) answered the latest industry survey. This survey sets out what has been shown and what is still missing. For the physics, start with [how fusion works](entry:how-fusion-works).

## Where each approach stands

| Approach | Best result so far | What it has yet to show |
|---|---|---|
| Tokamak | [69 MJ in one pulse](https://www.gov.uk/government/news/jets-final-tritium-experiments-yield-new-fusion-energy-record), JET, 2023 | More heat out than was put in |
| [Spherical tokamak](entry:spherical-tokamaks) | [More than 1,100 plasmas](https://www.world-nuclear-news.org/articles/latest-mast-upgrade-experiments-achieve-milestones) in MAST Upgrade's fifth campaign, 2025–2026 | Gain above 1, and a plant that breeds its own fuel |
| [Stellarator](entry:stellarators) | [43 seconds](https://www.ipp.mpg.de/5532945/w7x) at a record long-pulse triple product, 2025 | Any run on real fuel, deuterium with tritium |
| [Laser](entry:inertial-fusion) | [8.6 MJ from 2.08 MJ](https://lmf.llnl.gov/science/achieving-fusion-ignition) of light, 2025 | Ten good shots a second instead of one a day |
| Pulsed power | [Ground broken](https://www.world-nuclear-news.org/articles/pacific-fusion-breaks-ground-on-new-mexico-facility) on a net-gain machine, 2026 | Gain above 1 at any scale |
| Colliding plasmas | [150 million °C](https://www.helionenergy.com/faq) in Helion's Polaris, 2026, company claim | Electricity recovered from fusion |

## How long can we hold it

A long pulse tests how well the machine can handle heat. To compare fusion performance we also need temperature, density and how well the plasma retains energy. The Sun's core is about [15 million °C](https://science.nasa.gov/sun/facts/).

| Plasma | How long | Temperature | Date |
|---|---:|---|---|
| [HH70](https://english.news.cn/20261212/7450d8f990ea44b78e45c79c8464b478/c.html), Shanghai, company claim | 5 h 31 min | Not published; an earlier run was about [10 million °C](https://singularityhub.com/2026/12/21/chinese-fusion-startup-breaks-23-year-old-record-for-longest-plasma-run/) | Dec 2026 |
| [LHD](https://www.nifs.ac.jp/en/research/lhdreport-o/mailinfo_247.html), Japan, stellarator type | 48 min | 23 million °C | 2013 |
| [WEST](https://www.cea.fr/english/Pages/News/nuclear-fusion-CEA-WEST-tokamak-sets-new-world-record.aspx), France | 38 min 42 s | Peak core about 40 million °C | 10 Dec 2026 |
| [EAST](https://bcas.cas.cn/head/202602/t20260214_1151007.html), China | 17 min 46 s | 100 million °C, high confinement | 20 Jan 2025 |
| [Wendelstein 7-X](https://www.ipp.mpg.de/5532945/w7x), Germany | 6 min | Not stated for this run | 2025 |
| [KSTAR](https://www.neimagazine.com/news/another-record-for-south-koreas-kstar-11661397/), South Korea | 48 s | 100 million °C, ions | 2024 |

WEST's plasma was hotter than the heart of the Sun, and it holds the record for [heat put into a single plasma](https://www.cea.fr/english/Pages/News/nuclear-fusion-CEA-WEST-tokamak-sets-new-world-record.aspx). It is the longest any tokamak has gone at such a temperature, as far as published results show. LHD, a different type of machine, went ten minutes longer in 2013. HH70 went far longer than either, probably at a much lower temperature. In every machine so far the longest plasmas have been the weaker ones, so no single number settles the matter.

```chart
kind: lanes
title: Heat put into the longest plasmas
note: Heating power multiplied by time. None of this is fusion energy. The HH70 figure was given by the company.
unit: GJ
rows: [["WEST, France, 2026", 4.6], ["LHD, Japan, 2013", 3.36], ["Wendelstein 7-X, Germany, 2025", 1.8], ["HH70, China, 2026", 1.42]]
source: CEA; the other figures come from NIFS, IPP and SingularityHub
url: https://www.cea.fr/english/Pages/News/nuclear-fusion-CEA-WEST-tokamak-sets-new-world-record.aspx
```

Sources: [CEA](https://www.cea.fr/english/Pages/News/nuclear-fusion-CEA-WEST-tokamak-sets-new-world-record.aspx), [LHD summary at the IAEA](https://conferences.iaea.org/event/258/contributions/24788), [IPP](https://www.ipp.mpg.de/5532945/w7x) and [SingularityHub](https://singularityhub.com/2026/12/21/chinese-fusion-startup-breaks-23-year-old-record-for-longest-plasma-run/).

%% research: The findings one by one %%

## What has to happen before the first watt

Five things stand between today's machines and a power plant, roughly in this order.

1. **Gain above 1 in a magnetic machine.** The best is still JET's [0.67](https://www.iter.org/faqs) from the 1990s. SPARC in the United States is due to try in 2027 and BEST in China by about 2030.
2. **A plasma that heats itself.** At a gain of 5, about [half the heat](https://www.iter.org/faqs) comes from the fusion reactions. No one has run a steady plasma in that state.
3. **A wall that lasts.** Neutrons knock atoms out of place in the steel. No test facility yet makes them at fusion energy and in the right quantity, as [high-temperature materials](entry:high-temperature-materials) explains.
4. **Fuel made on site.** A plant must breed its own tritium, which [has never been done](entry:fusion-fuel-cycle) at any scale.
5. **More electricity out than in, all year.** That takes a gain above [20 for magnets and 50 or more for lasers](https://www.enseignementsup-recherche.gouv.fr/sites/default/files/2026-11/Strate%CC%81gie%20nationale%20franc%CC%A7aise%20pour%20l%E2%80%99e%CC%81nergie%20de%20fusion%20VF.pdf), and a plant that is rarely down for repair.

## Seventy years in dated numbers

- **1951.** Andrei Sakharov and Igor Tamm design the [tokamak](https://world-nuclear.org/information-library/current-and-future-generation/nuclear-fusion-power) in the Soviet Union, and Princeton builds the first stellarators.
- **1994.** TFTR in the United States makes [10.7 MW](https://world-nuclear.org/information-library/current-and-future-generation/nuclear-fusion-power) of fusion power with tritium.
- **1997.** JET in England reaches [16 MW](https://arxiv.org/pdf/2505.03834), which no magnetic machine has passed.
- **2006.** Seven members sign the [ITER agreement](https://world-nuclear.org/information-library/current-and-future-generation/nuclear-fusion-power). First experiments were then expected in 2018.
- **2022.** NIF in the United States gets [3.15 MJ from 2.05 MJ](https://lmf.llnl.gov/science/achieving-fusion-ignition) of laser light, the first gain above 1.
- **2023.** JET makes [69 MJ](https://www.gov.uk/government/news/jets-final-tritium-experiments-yield-new-fusion-energy-record) in its final months and closes in December.
- **2025.** NIF reaches [8.6 MJ](https://lmf.llnl.gov/science/achieving-fusion-ignition), and Japan's LHD [shuts down](https://www.nifs.ac.jp/en/info/251225e.html) after 27 years.
- **2026.** Fusion companies raise a record [$4.5 billion](https://www.fusionindustryassociation.org/wp-content/uploads/2026/07/FIA-Industry-report-2026_d9.pdf) in a year, and WEST holds a plasma for 38 minutes.

## What comes next

- **Early 2027.** The rebuilt Japanese and European tokamak JT-60SA [starts again](https://fusionforenergy.europa.eu/news/jt60sa-vacuum-pumping-commissioning-upgrades) with 23 experiments chosen.
- **2027.** SPARC's target for [net energy](https://www.utilitydive.com/news/what-a-billion-dollar-funding-means-for-commonwealth-fusion-systems-and-its/828515/), and the end of [building work on BEST](https://news.cgtn.com/news/2026-10-01/China-s-artificial-sun-project-enters-key-construction-phase-1QSYBsXj0d2/p.html).
- **By mid-2027.** ITER should place the [last two of nine sections](https://www.neimagazine.com/news/iter-installs-seventh-tokamak-module/) of its ring, then weld the torus shut.
- **2034 to 2039.** ITER's [first research plasma, then real fuel](https://www.ans.org/news/2026-10-07/article-8469/iter-welcomes-last-major-component-needed-for-core-machine-assembly/).
- **By 2040.** Britain's date for completing its prototype plant, [STEP](https://www.gov.uk/government/news/britain-to-lead-fusion-energy-race-to-deliver-energy-security).

The dates by country are in [fusion programmes](entry:fusion-programmes), and the private ones, with how far each has slipped, are in [fusion companies](entry:fusion-companies).

## What we could not settle

HH70's 5.5-hour run has [not been peer reviewed](https://singularityhub.com/2026/12/21/chinese-fusion-startup-breaks-23-year-old-record-for-longest-plasma-run/), and the company gave no temperature for it. JET's longest pulses may match Wendelstein 7-X, but the data are [not yet published](https://www.ipp.mpg.de/5532945/w7x). Company milestones are mostly announced by press release, so an outside check such as General Fusion's [measurement with the British atomic energy authority](https://www.gov.uk/government/news/ukaea-general-fusion-announce-magnetised-target-fusion-milestone) is worth more than the number alone.
