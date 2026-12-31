---
updated: 2026-12-24
cut:
  - India
---
In 1975 a NASA test in California [turned a microwave beam into more than 30 kilowatts of electricity a mile away](https://ntrs.nasa.gov/citations/19770024669). The next challenge is distance. In 2023 [Caltech’s MAPLE experiment](https://www.caltech.edu/about/news/in-a-first-caltechs-space-solar-power-demonstrator-wirelessly-transmits-power-in-space) lit two LEDs in orbit and, separately, sent a signal that a receiver on a California rooftop detected. That proved a beam could reach the ground. It did not deliver electricity to the grid.

## How it works

Electricity runs a transmitter that makes either microwaves or laser light. The beam crosses the gap. At the far end an antenna with rectifiers, called a rectenna, or a solar panel turns it back into electricity. Every step loses some power, so the figure that matters is wires to wires: the electricity that comes out divided by the electricity that went in.

A beam also spreads. The width of the spot grows with distance and wavelength, and shrinks as the transmitter gets larger. From the high orbit where a satellite stays above one place, 36,000 kilometres up, a transmitter 1.7 kilometres across working at 2.45 gigahertz makes a spot about 6 kilometres wide. An infrared laser with a 30-centimetre lens, fired from 500 kilometres, makes one about 4 metres wide. Derived from the standard diffraction formula. This is why microwave designs are enormous and laser designs can start small, and also why clouds stop lasers but let microwaves through.

## What demonstrations have delivered

| Year and team | Distance | Power | Efficiency |
|---|---:|---:|---|
| 1975, NASA and Raytheon, laboratory | 1.7 m | 0.5 kW received | 54% wires to wires |
| 1975, NASA, Goldstone | 1.6 km | over 30 kW received | 82% of the beam that arrived |
| 2015, Japan, Mitsubishi Electric site | 55 m | 0.33 kW received | 18% of the beam sent |
| 2022, US Naval Research Laboratory | 1 km | 1.6 kW | not stated |
| 2022, Emrod and Airbus | 36 m | 0.55 kW | 36% end to end |
| 2023, Caltech, in orbit | 0.3 m | lit two small lamps | not stated |
| 2024, Korea, to a tethered airship | 1.8 km | 2 kW sent | not stated |
| 2025, NTT and Mitsubishi Heavy, laser | 1 km | 0.15 kW received | 15% |
| 2025, DARPA, laser | 8.6 km | over 0.8 kW received | over 20% at shorter range |
| 2025, Star Catcher, laser (company claim) | not stated | over 1.1 kW received | not stated |
| 2025, Overview Energy, from an aircraft | 5 km | not published | not stated |
| 2026, Xidian University, China | 100 m | 1.18 kW received | 20.8% wires to wires |

Sources: 1975 [laboratory](https://ntrs.nasa.gov/citations/19750018422) and [Goldstone](https://ntrs.nasa.gov/citations/19770024669); [Star Catcher](https://www.exterrajsc.com/p/optical-power-beaming-demonstration); Overview in [IEEE Spectrum](https://spectrum.ieee.org/wireless-power-movin-airplane); Xidian from the [Chinese Academy of Engineering](https://en.cae.cn/cae/html/en/col2005/2026-05/27/20260527161037421291238_1.html). Korea and NTT are in the Japan Space Systems slides cited below. The other rows are referenced one by one in the [space solar survey](entry:space-solar-survey).

The Chinese result is the best full-chain figure outside a laboratory. The team, at Xidian University in Xi'an, also kept [143 watts flowing to a drone flying at 30 kilometres an hour, 30 metres away](https://www.chinadaily.com.cn/a/202605/19/WS6a0bc1dfa310d6866eb4964c.html). Its earlier full-chain efficiency was [about 15%](https://pandaily.com/zhuri-project-wireless-power-breakthrough-jun2026).

Pushing distance and pushing efficiency are separate contests so far. The laboratory record of 54% was [certified by NASA's Jet Propulsion Laboratory in March 1975](https://ntrs.nasa.gov/citations/19770024669), and no test since has published a better one.

## In orbit now

Two satellites that went up together on [SpaceX's Transporter-18 flight of 1 October 2026](https://planet4589.org/space/gcat/tsv/launch/launch.tsv) are meant to settle the next questions. Neither had a published result by 24 December.

- **Reason-1** carries a laser of about a kilowatt to send [the first laser power from orbit to a receiver on Earth](https://offshoresource.com/business-wire/cowboy-space-launches-reason-1-to-demonstrate-first-laser-power-beaming-from-orbit-to-earth/). It belongs to Cowboy Space, which was called Aetherflux until May 2026. An outside review noted on 5 October that [no transfer of power had been reported](https://newspaceeconomy.ca/2026/10/05/can-reason-1-establish-a-business-case-for-space-based-power/).
- **Protostar**, from Star Catcher, is to release a small companion and [beam power to its ordinary solar panels](https://www.satellitetoday.com/space-economy/2026/09/28/star-catcher-gets-ready-for-next-protostar-mission-on-spacex-transporter-18/). Satellites would be the customers, so it avoids both the atmosphere and the competition from ground solar.

%% research: Country by country %%

## Companies and what they promise

These are the companies' own plans. None has delivered power for sale.

| Company | Method | Stated next step |
|---|---|---|
| Cowboy Space, US | Laser from low orbit | Results from Reason-1 |
| Overview Energy, US | Wide infrared beam onto existing solar parks | First space mission 2027, commercial power 2029 |
| Star Catcher, US | Light beamed to other satellites | Results from Protostar |
| Space Solar, UK | Microwave from high orbits | Kilowatt test in orbit 2027 to 2028 |
| Virtus Solis, US | Microwave from tile satellites | 100 MW contract signed, no plant yet |
| Reflect Orbital, US | Mirrors that send sunlight to the ground | First 18-metre mirror, licensed, not yet flown |

Sources: [Overview Energy](https://www.overviewenergy.com/); the [UK government study](https://assets.publishing.service.gov.uk/media/698f167c7da91680ad7f43ad/SBSP-enabled-pathways-to-net-zero-final-report-raf036-2425.pdf) for Space Solar; [Virtus Solis's announcement](https://www.webull.com/news/15666974639391744); [Reflect Orbital's licence](https://en.wikipedia.org/wiki/Reflect_Orbital) of 9 July 2026.

## What stands in the way

Radio rules come first. A microwave power satellite could not legally be switched on today, because [no radio band has been set aside for sending power from space](https://spectrum.ieee.org/wireless-power-movin-airplane), Overview's Paul Jaffe points out. He worked on the subject for [three decades at the Naval Research Laboratory](https://spectrum.ieee.org/wireless-power-movin-airplane) before joining the company.

Size comes second. The largest received power in the table is 30 kilowatts and the smallest power plant in the government-backed studies is [52 megawatts at its peak](https://assets.publishing.service.gov.uk/media/698f167c7da91680ad7f43ad/SBSP-enabled-pathways-to-net-zero-final-report-raf036-2425.pdf), about 1,700 times more. Derived. Launch cost comes third, and [Launch prices](entry:launch-prices) follows it.
