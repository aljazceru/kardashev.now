---
updated: 2026-12-24
---
The hotter a power plant's working fluid, the more of its heat becomes electricity. In a fusion plant the limit is set by the steel around the plasma, which softens at about [550 °C](https://www.iaea.org/sites/default/files/global-approaches-to-tritium-breeding-for-fusion-materials-challenges-and-pathways-presentations-111225.pdf) and is battered by neutrons the whole time. Better materials would add power without adding a single new plant.

## How hot each material can work

```chart
kind: lanes
title: Upper working temperature of fusion wall materials
note: Approximate limits for the structure of a breeding blanket. Only the first is made in industrial quantities.
unit: °C
rows: [["Silicon carbide composite", 1000], ["Vanadium alloy", 700], ["Oxide-strengthened steel", 650], ["Low-activation steel", 550]]
source: IAEA technical meeting, December 2025
url: https://www.iaea.org/sites/default/files/global-approaches-to-tritium-breeding-for-fusion-materials-challenges-and-pathways-presentations-111225.pdf
```

The baseline is a family of steels that starts from a common power-station steel, P91, and swaps out the ingredients that would stay radioactive for a long time ([IAEA slides](https://www.iaea.org/sites/default/files/global-approaches-to-tritium-breeding-for-fusion-materials-challenges-and-pathways-presentations-111225.pdf)). Every other option on the chart can run hotter, and each has an obstacle: the strengthened steel cannot be welded in the normal way, vanadium has little industrial history, and silicon carbide is expensive and conducts heat worse after irradiation.

## What temperature is worth

Designers have worked out what each cooling scheme would return.

| Blanket and coolant | Coolant leaves at | Heat turned into electricity |
|---|---:|---:|
| Ceramic, cooled by water | 325 °C | About 33 percent |
| Ceramic, cooled by helium | 550 °C | About 36 percent |
| Liquid lithium-lead cooling itself, with gas-cooled steel | 600 to 700 °C | 42 percent or more |

Source: Chinese design studies shown at an [IAEA meeting](https://www.iaea.org/sites/default/files/global-approaches-to-tritium-breeding-for-fusion-materials-challenges-and-pathways-presentations-111225.pdf).

Going from 33 to 42 percent gives 27 percent more electricity from the same fusion heat (Derived). A plant with 3 GW of heat would make 1.26 GW in place of 0.99 GW (Derived). The hottest scheme works by keeping the liquid metal away from the steel behind an insulating liner of silicon carbide, so that no steel sees 700 °C.

## Neutron damage in plain words

Damage is counted in **displacements per atom**, or dpa. One dpa means that every atom in the metal has been knocked out of its place once on average. Most fall back. Those that do not leave holes and clusters that make the metal brittle, and the neutrons also create helium inside it.

| Dose | What it corresponds to |
|---|---|
| 1 dpa | What Korea's fusion steel had received [by March 2025](https://conferences.iaea.org/event/406/contributions/37066/attachments/20786/35167/Yi%20Hyun%20Park%20-%20KFE.pdf) |
| 3 dpa | The most a [test module in ITER](https://conferences.iaea.org/event/406/contributions/37066/attachments/20786/35167/Yi%20Hyun%20Park%20-%20KFE.pdf) will see |
| 20 dpa | The planned life of the first blanket in [Europe's demonstration plant](https://scientific-publications.ukaea.uk/wp-content/uploads/1-S2-0-S0920379621007699-MAIN.PDF) |
| 50 dpa | The target for that plant's second blanket |
| 100 to 150 dpa | The goal for a [commercial blanket](https://www.iaea.org/sites/default/files/global-approaches-to-tritium-breeding-for-fusion-materials-challenges-and-pathways-presentations-111225.pdf) |

Up to about 20 dpa, a fission test reactor can stand in for fusion. Beyond that, fusion neutrons make [too much extra helium](https://scientific-publications.ukaea.uk/wp-content/uploads/1-S2-0-S0920379621007699-MAIN.PDF) for the comparison to hold, and no source of such neutrons yet runs at the required strength.

%% research: Programme by programme %%

## The hottest spot is the exhaust

The blanket is only half of the problem. A tokamak sends its waste heat and helium ash onto a narrow strip called the divertor. Designers expect up to [20 megawatts per square metre](https://scientific-publications.ukaea.uk/wp-content/uploads/1-S2-0-S0920379621007699-MAIN.PDF) there. Tungsten is the armour of choice because it melts so late and wears so slowly.

It has a narrow comfort zone. Neutrons make tungsten brittle below roughly 600 to 800 °C, and above about [1,300 °C](https://scientific-publications.ukaea.uk/wp-content/uploads/1-S2-0-S0920379621007699-MAIN.PDF) its structure changes and it weakens. The copper alloy behind it, which carries the heat to the water, has to stay far cooler than either. ITER has switched the lining of its main wall [from beryllium to tungsten](https://www.iter.org/faqs), and France's WEST tested long pulses against a [tungsten wall](entry:fusion-survey) in 2026.

## The missing test machine

A source of real fusion neutrons is being built near Granada in Spain. The facility, IFMIF-DONES, will fire a beam of deuterons into flowing lithium to make neutrons of the right energy. Its timetable:

- **Before the end of 2026.** Digging for the [main building](https://ifmif-dones.es/dones-updates/ifmif-dones-construction-enters-a-new-phase-with-the-start-of-site-works) was due to begin.
- **2029.** The main building is due to be [substantially complete](https://ifmif-dones.es/dones-updates/ifmif-dones-construction-enters-a-new-phase-with-the-start-of-site-works).
- **By 2034.** The European Commission expects [construction to finish](https://data.consilium.europa.eu/doc/document/ST-16825-2026-INIT/en/pdf).

Samples then need years in the beam to collect a useful dose. A plant that opens in the coming decade will be designed before those results exist. Its owners will have to plan on replacing the inner wall early and often, or learn the answer from the plant itself.

## Beyond fusion

The same family of heat-resistant chromium steels serves fast fission reactors. Russia's lead-cooled BREST reactor uses one called [EP 823-Sh](https://vniinm.tvel.ru/en/Scientific-activity/nuclear-fuel/) for its core. Progress in one field carries over, because both want steel that keeps its strength while hot, irradiated and in contact with liquid metal. The reactors themselves are covered in the [fission survey](entry:fission-survey), and magnets and robots in [enabling materials](entry:enabling-materials-and-robotics).

## What this means for the climb

Materials set two numbers for every fusion plant: how much of its heat becomes electricity, and how often it stops for repair. If 1 TW of fusion heat were ever running, moving from water-cooled to liquid-metal blankets would be worth 90 GW of electricity (Derived), about as much as ninety large reactors. That gain costs no extra fuel and no extra sites.
