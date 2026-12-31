---
updated: 2026-12-26
cut:
  - What this means for the growth rate
  - What you and a company can do
---
Wires are now the part of the electricity system that most often makes a finished power plant wait. In 2026 almost 4,400 GW of renewable and storage projects had asked for a grid connection and did not yet have one, about 900 GW more than a year or two earlier ([IEA, Renewables 2026, p. 97](https://iea.blob.core.windows.net/assets/2e65f28e-b5f9-4f1b-86eb-942fc2946ceb/Renewables2026.pdf)). In 2025, nearly 200 TWh of wind and solar power that could have been made was switched off instead, the majority of it in China ([IEA, p. 67](https://iea.blob.core.windows.net/assets/2e65f28e-b5f9-4f1b-86eb-942fc2946ceb/Renewables2026.pdf)).

The parts of the story with their own page are [the wait for a connection](entry:interconnection-cycle-times), [long-distance lines](entry:hvdc-and-uhv) and [transformers and cables](entry:transformers-and-cables).

## How fast the world builds lines

About 1.5 million km of transmission line went up in ten years, and nearly nine tenths of it stands outside the rich countries ([IEA, Building the Future Transmission Grid, 2025](https://iea.blob.core.windows.net/assets/744ff0bb-905a-4f9f-83e3-2d04ce99e09c/BuildingtheFutureTransmissionGrid.pdf)). Transmission is the high-voltage part that crosses regions. The local wires that reach houses are far longer: the European Union alone has 11.3 million km of line of all kinds ([European Court of Auditors, 2025](https://www.eca.europa.eu/ECAPublications/RV-2025-01/RV-2025-01_EN.pdf)).

| Place | Transmission built in ten years, km | Growth of its network |
|---|---:|---|
| World | 1,500,000 | |
| China | more than 500,000 | |
| India | nearly 180,000 | 70% |
| Advanced economies together | about 130,000 | 9% |
| Brazil | more than 100,000 | 50% |

Source: [IEA, 2025, pp. 12-13](https://iea.blob.core.windows.net/assets/744ff0bb-905a-4f9f-83e3-2d04ce99e09c/BuildingtheFutureTransmissionGrid.pdf).

China's pace is still rising. It added 47,529 km of line at 220 kV and above in 2025, 13,814 km more than in 2024 ([China Electricity Council](https://www.cctd.com.cn/show-19-253824-1.html)). At the end of 2025 it had 1.03 million km at that voltage, 5.2% more than a year before ([China Electricity Council](https://www.chinapower.org.cn/detail/460068.html)). India's yearly additions are on [a decade of solar and grid](entry:decade-of-solar-and-grid).

## How much one line can carry

Doubling the voltage carries roughly four times the power, which is why long lines run at voltages a house never sees. The figure engineers use is surge impedance loading, the power at which a long line is in balance with itself. Short lines can carry about three times as much before the wire gets too hot, and very long ones carry less ([Iowa State University course notes](https://home.engineering.iastate.edu/jdm/ee552/Transmission.pdf)).

| Alternating-current line | Natural load, MW |
|---|---:|
| 115 kV | 33 |
| 230 kV | 132 |
| 345 kV | 298 to 320 |
| 765 kV | about 2,250 |
| 1,100 kV | about 5,180 |

Sources: [North Dakota Legislative Council](https://www.ndlegis.gov/sites/default/files/resource/committee-memorandum/surge-impedance-loading.pdf) for 115 to 345 kV, [Iowa State University](https://home.engineering.iastate.edu/jdm/ee552/Transmission.pdf) for 345 kV and above.

## What is lost on the way

About 7% of the electricity the world generates never reaches a paying meter. Part of it warms the wires, and part is stolen, because the statistic counts both. That is why the spread between countries is so wide ([World Bank](https://data.worldbank.org/indicator/EG.ELC.LOSS.ZS)).

```chart
kind: lanes
title: Electricity lost between the plant and the meter
note: Percent of output, including theft. 2024 or 2025, world 2023.
unit: "%"
rows: [["Iraq", 58.7], ["Kenya", 25.8], ["Argentina", 21.5], ["Pakistan", 15.2], ["Brazil", 14.9], ["India", 14.5], ["United Kingdom", 9.6], ["World", 6.9], ["Germany", 5.3], ["United States", 5.3], ["Japan", 4.6], ["China", 3.1], ["South Korea", 3.0]]
source: World Bank, EG.ELC.LOSS.ZS
url: https://data.worldbank.org/indicator/EG.ELC.LOSS.ZS
```

China's own industry count puts its line loss at 4.23% for 2025, higher than the World Bank's 3.1% for 2024, because the two divide by different totals ([China Electricity Council](https://www.chinapower.org.cn/detail/460068.html)).

## Power that was ready and could not be used

Curtailment is electricity a wind or solar plant could have made but was told not to, usually because the line out of the region was full. The world total roughly doubled in 2024 and again in 2025. It stays below 5% of all generation in the large markets, and the IEA expects 850 TWh a year by 2031 unless grids and storage are built faster ([IEA, Renewables 2026, pp. 67-70](https://iea.blob.core.windows.net/assets/2e65f28e-b5f9-4f1b-86eb-942fc2946ceb/Renewables2026.pdf)).

| Country | Curtailed in 2025 | Share |
|---|---|---|
| China | about 60 TWh wind and more than 60 TWh solar | 6% of wind, 5% of solar |
| United Kingdom | about 11 TWh wind | |
| Chile | 6.1 TWh wind and solar | about 18% of solar |
| Germany | | 11% of offshore wind, about 3% of solar |
| Spain | | about 4% |

Sources: [IEA](https://iea.blob.core.windows.net/assets/2e65f28e-b5f9-4f1b-86eb-942fc2946ceb/Renewables2026.pdf), and [ACERA](https://www.portalminero.com/acera-presenta-balance-2025-del-sistema-electrico-de-los-records-renovables-al-desafio-de-la-ejecucion) for the Chilean total.

Derived: 200 TWh in a year is 22.8 GW of average power. Used in full, it would add about 0.00005 to the world's K.

## More from the wires that already stand

The quickest gains come from measuring and rewiring lines that already have their permits. Each step below is an IEA estimate of what the technique typically adds.

| Upgrade | Extra capacity | Time | World potential |
|---|---:|---|---:|
| Dynamic line rating: sensors allow more current on cool or windy days | 20-30% | 1-2 years | 165-230 GW |
| Power-flow control: devices push current onto emptier lines | 10-20% | 2-3 years | 165-260 GW |
| Reconductoring: new wire on the old towers | 50-100% | 3-4 years | 255-320 GW |
| Raising the voltage of an existing route | 100-200% | 4-7 years | 360-460 GW |

Source: [IEA, Electricity 2026, pp. 66-68](https://iea.blob.core.windows.net/assets/b73798cb-e452-42b9-9d8a-07542de7a041/Electricity_2026.pdf).

Field results show where the estimate meets the next weak part. On a pilot line in Minnesota, weather sensors found 48.92% more room in the wire over one summer. A smaller component at the end of the line held the usable gain to 173 MVA against a rating of 142 MVA, which is 22% ([POWER magazine](https://www.powermag.com/how-nations-largest-dynamic-line-rating-deployment-unlocked-nearly-50-more-transmission-capacity-for-great-river-energy/)). In Colombia, power-flow devices freed more than 1.2 GW, almost 12% of the national peak ([IEA](https://iea.blob.core.windows.net/assets/b73798cb-e452-42b9-9d8a-07542de7a041/Electricity_2026.pdf)).

%% research: The detail behind it %%

## Who spends the money

Yearly spending on networks passed USD 400 billion and is expected to reach about USD 550 billion in 2026. Part of the rise pays for dearer equipment rather than more line ([IEA, World Energy Investment 2026](https://iea.blob.core.windows.net/assets/64594543-cf6e-4fd9-8238-d3cae35daf48/WorldEnergyInvestment2026.pdf)).

```chart
kind: lanes
title: Grid spending in 2026, where the IEA gives a regional figure
note: Billion US dollars, estimates for the full year. The IEA gives Latin America about USD 25 billion, up 25% from 2020; it gives no comparable figure for North America.
unit: bn USD
rows: [["China", 140], ["European Union", 110], ["India", 26], ["Latin America", 25], ["Southeast Asia", 15]]
source: IEA, World Energy Investment 2026
url: https://iea.blob.core.windows.net/assets/64594543-cf6e-4fd9-8238-d3cae35daf48/WorldEnergyInvestment2026.pdf
```

The upgrades above are not the whole menu. Conditional, non-firm connections let a project share capacity that is idle part of the time. The IEA estimates they could free enough capacity for 750-900 GW of queued projects worldwide, and grid-enhancing technology another 450-700 GW: together enough for 1,200-1,600 GW of advanced-stage projects now stuck in queues ([IEA, Electricity 2026](https://iea.blob.core.windows.net/assets/b73798cb-e452-42b9-9d8a-07542de7a041/Electricity_2026.pdf)).

## What it means for the climb

A grid adds no power of its own. It decides how much of the power that is built gets used, and how soon. Derived: if the 1,200-1,600 GW of queued projects the IEA says can be connected with non-firm rules and grid technology were all built and ran at 20% of rating, that would be 240–320 GW of average output. That would add about 0.0005–0.0007 to K only if it all increased total supply. A grid connection alone guarantees neither production nor a net gain. The lines that need building take five to fifteen years while a solar or wind farm takes one to five ([IEA, Electricity 2026](https://iea.blob.core.windows.net/assets/b73798cb-e452-42b9-9d8a-07542de7a041/Electricity_2026.pdf)), so the next decade of [solar with storage](entry:solar-plus-storage) can only grow as fast as the lines that carry it.

## Dates ahead

- Early 2027: the British government has promised a timetable for restarting the paused half of its connection reform ([open letter, 18 December 2026](https://www.gov.uk/government/publications/open-letter-on-connections-reform-gate-2-phase-2-reset/open-letter-on-connections-reform-gate-2-phase-2-reset)).
- 2028: SuedLink, two direct-current lines from Germany's windy north to its industrial south, is due on the grid ([Bundesnetzagentur](https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/EN/2025/20251010_SL.html)).
- 2030: every EU country is meant to have links to its neighbours worth 15% of its generating capacity. Fourteen had reached that by the end of 2024 ([Institut Jacques Delors](https://institutdelors.eu/content/uploads/2025/12/PB_251208_Grids-Package_Nguyen_Moscovici_3-fin.pdf)).

## What a person or a company can do

Lines are built by lineworkers, cable jointers and substation electricians, and the work is largest in China and India, where most new line goes up. Technicians in transformer and cable factories matter as much, since those parts arrive late everywhere. [Who builds all this](entry:energy-jobs) lists ways in. For a company, the useful step is a circuit in service: the next long line in China, the next phase of India's green corridors, or new wire on an old route wherever the towers already stand.
