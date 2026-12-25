---
updated: 2026-12-24
---
Fusion joins two light nuclei into a heavier one. A kilogram of fusion fuel releases about 340 TJ, enough heat for roughly 94 GWh ([tritium use per gigawatt-year](https://iopscience.iop.org/article/10.1088/1741-4326/abbf35/pdf), Derived). Laboratories have done it for decades. No machine has yet returned the electricity it took to run, so fusion supplies 0 W to any grid.

## The reaction

The easiest pair to fuse is deuterium and tritium, two heavy forms of hydrogen. They merge into helium and throw out a fast neutron. Each reaction releases 17.6 MeV, and the reaction rate is best at about 100 to 150 million degrees Celsius, according to the [French fusion strategy](https://www.enseignementsup-recherche.gouv.fr/sites/default/files/2026-11/Strate%CC%81gie%20nationale%20franc%CC%A7aise%20pour%20l%E2%80%99e%CC%81nergie%20de%20fusion%20VF.pdf).

The helium nucleus keeps 20 percent of that energy and stays inside the magnetic field, where it heats the rest of the fuel. The neutron carries the other 80 percent out through the wall ([ITER](https://www.iter.org/faqs)). In a power plant the neutron is where the heat comes from, and it is also what wears the machine out.

The amounts of fuel are tiny. The European machine JET released 69 MJ from [0.2 milligrams of fuel](https://www.gov.uk/government/news/jets-final-tritium-experiments-yield-new-fusion-energy-record). Burning about [two kilograms of coal](https://www.mpg.de/21522737/0208-plas-jet-rekord-2024-151590-x) gives the same heat, so fusion fuel holds roughly ten million times more energy by weight (Derived).

Deuterium comes from water: every cubic metre of seawater holds [33 grams](https://www.iter.org/faqs). Tritium barely exists in nature and has to be made from lithium, which is the subject of [the fusion fuel cycle](entry:fusion-fuel-cycle).

## Three numbers at once

Hot fuel is useless if it is too thin or cools too fast. In 1957 J. D. Lawson [worked out](https://science.osti.gov/-/media/fes/pdf/workshop-reports/2023/IFE-Basic-Research-Needs-Final-Report.pdf) what a plasma, the electrically charged gas that hot fuel becomes, has to reach before it makes more energy than it loses. Three things count: how dense it is, how hot it is, and how long it keeps its heat. Multiply them and you get the **triple product**, the best single measure of progress.

There are two very different ways to reach it.

- **Magnetic machines** hold a thin plasma for a long time. The Japanese machine LHD ran at about [12 trillion particles per cubic centimetre](https://www.nifs.ac.jp/en/research/lhdreport-o/mailinfo_247.html) for most of an hour.
- **Laser machines** crush the fuel to as much as [1,000 grams per cubic centimetre](https://science.osti.gov/-/media/fes/pdf/workshop-reports/2023/IFE-Basic-Research-Needs-Final-Report.pdf) and let it burn before it can fly apart. The squeeze lasts around a [ten-billionth of a second](https://arxiv.org/pdf/2505.03834).

```chart
kind: lanes
title: The gap in magnetic fusion, by triple product
note: The best shots so far against the design targets of two machines being built. SPARC and ITER are projections.
unit: x 10^20 keV s per m3
rows: [["ITER, target", 74], ["SPARC, target", 62], ["TFTR, United States, 1995", 7.9], ["JET, Europe, 1991", 6.1], ["JT-60U, Japan, 1998", 5.6], ["DIII-D, United States, 1997", 3.7], ["W7-X, Germany, 2017", 0.62], ["LHD, Japan, 2008", 0.52]]
source: Wurzel and Hsu, 2025
url: https://arxiv.org/pdf/2505.03834
```

The best magnetic shots are from the 1990s and held their peak for [a few seconds at most](https://www.ipp.mpg.de/5532945/w7x). The two machines now being built aim about eight and nine times higher ([Wurzel and Hsu](https://arxiv.org/pdf/2505.03834), Derived). They get there with size, in ITER's case, and with stronger magnets in the case of SPARC.

## Three meanings of gain

Gain, written Q, is energy out divided by energy in. Headlines often leave out which "in" they mean.

| Kind of gain | What it compares | Best so far |
|---|---|---|
| Scientific | Fusion energy against the heat or light that reached the fuel | 4.13 in a laser shot, 0.62 to 0.67 in a magnetic machine |
| Engineering | Electricity a plant could make against all the electricity it uses | Never reached |
| Wall-plug | Fusion energy against electricity drawn from the grid | About 0.03 at NIF |

Sources: [NIF](https://lmf.llnl.gov/science/achieving-fusion-ignition), [Wurzel and Hsu](https://arxiv.org/pdf/2505.03834), [ITER](https://www.iter.org/faqs) and [Physics Today](https://physicstoday.aip.org/news/national-ignition-facility-surpasses-long-awaited-fusion-milestone). The last figure is Derived.

The National Ignition Facility in California shows why the difference matters. Its best shot, on 7 April 2025, returned 4.13 times the laser energy: [2.08 MJ in, 8.6 MJ out](https://lmf.llnl.gov/science/achieving-fusion-ignition). Each shot also takes about [300 MJ from the grid](https://www.aip.org/fyi/2022/national-ignition-facility-achieves-long-sought-fusion-goal). Counted that way, the best fusion shot in history gave back about 3 percent (Derived).

ITER is designed for a scientific gain of 10, or 500 MW of heat from 50 MW of heating. The whole site is expected to use about [150 MW of electricity](https://www.enseignementsup-recherche.gouv.fr/sites/default/files/2026-11/Strate%CC%81gie%20nationale%20franc%CC%A7aise%20pour%20l%E2%80%99e%CC%81nergie%20de%20fusion%20VF.pdf) while it does so. A steam turbine that turns a third of the heat into power would make about 165 MW from ITER, hardly more than the site consumes (Derived). This is why the same strategy puts the gain a real plant needs above 20 for magnetic machines, and above 50 or even 100 for lasers.

## The records

| Record | Best result | Machine and date |
|---|---:|---|
| Energy, magnetic pulse | 69 MJ | [JET](https://www.gov.uk/government/news/jets-final-tritium-experiments-yield-new-fusion-energy-record), 3 Oct 2023 |
| Energy, laser shot | 8.6 MJ | [NIF](https://lmf.llnl.gov/science/achieving-fusion-ignition), 7 Apr 2025 |
| Fusion power | 16 MW | [JET](https://arxiv.org/pdf/2505.03834), 1997 |
| Scientific gain, magnetic | 0.62 to 0.67 | JET, 1997 |
| Triple product, magnetic | 7.9 x 10^20 | [TFTR](https://arxiv.org/pdf/2505.03834), 1995 |
| Triple product, laser | 1.6 x 10^22 | [NIF](https://arxiv.org/pdf/2505.03834), 2021 |
| Plasma temperature | 510 million °C | [TFTR](https://world-nuclear.org/information-library/current-and-future-generation/nuclear-fusion-power), 1995 |
| 100 million °C ions | 48 s | [KSTAR](https://www.neimagazine.com/news/another-record-for-south-koreas-kstar-11661397/), 2024 |
| High-confinement plasma | 1,066 s | [EAST](https://bcas.cas.cn/head/202602/t20260214_1151007.html), Jan 2025 |
| Heat put into one plasma | 4.6 GJ | [WEST](https://www.cea.fr/english/Pages/News/nuclear-fusion-CEA-WEST-tokamak-sets-new-world-record.aspx), 10 Dec 2026 |
| Longest tokamak plasma | 19,835 s | [HH70](https://english.news.cn/20261212/7450d8f990ea44b78e45c79c8464b478/c.html), Dec 2026, company claim |

Two entries carry a disagreement. JET's gain is 0.67 according to [ITER](https://www.iter.org/faqs) and 0.62 in the [Wurzel and Hsu tables](https://arxiv.org/pdf/2505.03834), which divide 16 MW of fusion by 26 MW of heating. Japan's JT-60U reported a triple product of [1.5 x 10^21](https://www.qst.go.jp/site/jt60-english/5583.html) in 1996, twice the TFTR figure. The two groups calculate the time a plasma keeps its heat differently, and the table uses the one method applied to every machine.

No machine holds all the records. The hottest plasmas lasted seconds, the longest were far too cool, and the ones with the most fusion used tritium, which few machines have ever handled. A power plant needs all of it together, day after day.

## What it could mean for the climb

If fusion ever supplied 1 TW on average, the world would rise by about 0.002 on the [Kardashev scale](entry:kardashev-formula) from today's 19.02 TW (Derived). That is 2,500 plants of 400 MW running without a pause (Derived). The British atomic energy authority calls a [significant contribution before 2050](https://assets.publishing.service.gov.uk/media/69e87bd8d36883a64473b7ec/ukaea-strategy-2026-2030.pdf) unlikely under every technical route. Fusion matters for the decades after that, when the easy sites for other sources are taken and the climb to [Type I](entry:growth-scenarios) still has a factor of hundreds to go.

## What comes next

- **2027.** The company CFS expects its machine SPARC to show [net energy](https://www.utilitydive.com/news/what-a-billion-dollar-funding-means-for-commonwealth-fusion-systems-and-its/828515/), meaning a scientific gain above 1. It would be the first magnetic machine to do so.
- **Around 2030.** China's BEST is designed to show [net gain and make some electricity](https://english.hf.cas.cn/nr/hm/202601/t20260119_1145868.html).
- **2034, 2036, 2039.** ITER plans to start research, reach full magnetic energy, and then [burn deuterium and tritium](https://www.ans.org/news/2026-10-07/article-8469/iter-welcomes-last-major-component-needed-for-core-machine-assembly/).

The state of each approach is in the [worldwide survey](entry:fusion-survey). The three families have their own pages: [stellarators](entry:stellarators), [lasers and pulsed machines](entry:inertial-fusion), and the tokamaks in [fusion programmes](entry:fusion-programmes).

## What you can do

Learn plasma physics, magnet engineering or neutron transport at a university with a working machine: [study and scholarships](entry:study-and-scholarships) lists routes in. The Wisconsin stellarator [HSX](https://hsx.wisc.edu/) is run by a college of engineering with graduate students on the team, and ITER takes interns from its member countries. If your aim is watts before 2040, [fission](topic:fission) and [solar with storage](entry:solar-plus-storage) will move more of them.
