---
updated: 2026-12-24
---
Solar panels made about 2,875 TWh of electricity in 2025, nine percent of all the electricity in the world, up from one percent ten years earlier. That is the [December 2026 edition of Ember's yearly data](https://ember-energy.org/data/yearly-electricity-data/); the [Statistical Review](https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf), counting a little differently, has 2,811 TWh. Spread over every hour of the year it is about 328 GW of steady power. Derived.

No other source has added so much so quickly, and almost all of it arrives in the middle of the day. Batteries now decide how far it can go, because they carry the midday surplus into the evening.

```chart
kind: columns
title: Electricity from the sun, world, 2015 to 2025
note: Terawatt-hours a year. Generation, not nameplate.
rows: [["2015", 256], ["2016", 328], ["2017", 444], ["2018", 576], ["2019", 714], ["2020", 871], ["2021", 1074], ["2022", 1355], ["2023", 1702], ["2024", 2205], ["2025", 2875]]
source: Ember, yearly electricity data, December 2026
url: https://ember-energy.org/data/yearly-electricity-data/
```

## Why there are three numbers for the same year

The solar power built in 2025 is given as 647 GW by [Ember](https://ember-energy.org/latest-insights/global-electricity-review-2026/2025-in-review), and as 511 GW and later 514 GW by [IRENA](https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2026/Jul/IRENA_DAT_RE_Statistics_2026.pdf), the renewable energy agency. All three are honest. They differ in what they measure.

A solar panel makes direct current (DC). The grid runs on alternating current (AC), so a box called an inverter converts it. Builders usually fit more panel than inverter, because panels rarely reach their full rating and the inverter is then used better. A plant with 130 MW of panels and a 100 MW inverter is a 130 MW plant in DC and a 100 MW plant in AC. Ember uses 1.3 as its [default ratio](https://ember-energy.org/data/monthly-wind-and-solar-capacity-data/) where a country does not publish one.

| Figure for 2025 | Source | What it counts |
|---|---|---|
| 647 GW | [Ember, April 2026](https://ember-energy.org/latest-insights/global-electricity-review-2026/2025-in-review) | Panels, DC |
| 511 GW | [IRENA, March 2026](https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2026/Mar/IRENA_DAT_RE_capacity_highlights_2026.pdf) | Grid side, AC, first edition |
| 514 GW | [IRENA, July 2026](https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2026/Jul/IRENA_DAT_RE_Statistics_2026.pdf) | The same count after countries revised their data |
| 664 GW | [SolarPower Europe, 2026](https://www.solarpowereurope.org/press-releases/new-report-global-solar-market-hits-new-record-of-664-gw-installation-in-2025-as-global-solar-fleet-passes-3-tw) | Panels, DC, the industry's own survey |
| 692 GW | [IEA PVPS, September 2026](https://iea-pvps.org/trends-reports/trends-in-pv-applications-2026/) | Panels, DC, with a high estimate for China |

Use the DC figure when the question is how many panels were made and bolted down. Use the AC figure when comparing solar with a gas or nuclear plant, or when following one agency's series over the years. For the climb, neither will do. The Kardashev scale counts energy delivered, and there the 2025 answer is 670 TWh more than the year before in [Ember's data](https://ember-energy.org/data/yearly-electricity-data/), or 644 TWh in the [Review](https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf). That is between 73 and 76 GW of steady power. Derived.

## Who makes it

| Country | Stock, end of 2025 | Added in 2025 | Made in 2025 | Share of its electricity |
|---|---:|---:|---:|---:|
| China | 1,202 GW | 315 GW | 1,173 TWh | 11.2% |
| United States | 212 GW | 34 GW | 389 TWh | 8.6% |
| India | 136 GW | 37 GW | 206 TWh | 9.8% |
| Germany | 106 GW | 15 GW | 90 TWh | 18.0% |
| Japan | 92 GW | 2.6 GW | 111 TWh | 10.8% |
| Brazil | 65 GW | 12 GW | 88 TWh | 11.5% |
| Spain | 47 GW | 9.0 GW | 63 TWh | 21.9% |
| Australia | 41 GW | 5.1 GW | 58 TWh | 20.4% |
| South Korea | 30 GW | 3.7 GW | 38 TWh | 6.0% |
| Türkiye | 25 GW | 5.2 GW | 37 TWh | 10.5% |
| Chile | 12 GW | 1.1 GW | 22 TWh | 25.1% |
| Saudi Arabia | 12 GW | 5.7 GW | 21 TWh | 4.5% |
| South Africa | 11 GW | 2.2 GW | 19.5 TWh | 8.0% |

Stock is AC nameplate from the [Statistical Review](https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf), which takes it from IRENA; the additions are Derived from its year-end figures. Generation and shares are [Ember's](https://ember-energy.org/data/yearly-electricity-data/).

Pakistan is missing from the table because nobody agrees on its stock. IRENA lists 3.7 GW. S&P Global, which counts rooftops and off-grid systems, has 23.4 GW, both in the [same Review](https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf). The [IEA's solar programme](https://iea-pvps.org/trends-reports/trends-in-pv-applications-2026/) estimates 36 GW of panels. The electricity is less in doubt: 36 TWh in 2025, 21% of what the country used, according to [Ember](https://ember-energy.org/data/yearly-electricity-data/).

The same panel is worth twice as much in one place as in another. Dividing generation by the average stock of the year, a gigawatt of solar delivered 230 MW around the clock in the United States, 220 MW in Chile and South Africa, 200 MW in India, 130 MW in China and 100 MW in Germany. Derived, from the two sources above. Sunshine explains part of it. The rest is trackers that follow the sun, roof angles, and power that was switched off.

## What a kilowatt-hour costs

```chart
kind: columns
title: Cost of electricity from new large solar plants
note: World average for plants finished in that year, in 2025 US dollars per MWh. Without storage.
rows: [["2015", 134], ["2016", 117], ["2017", 94], ["2018", 79], ["2019", 69], ["2020", 61], ["2021", 54], ["2022", 50], ["2023", 43], ["2024", 43], ["2025", 44]]
source: IRENA, Renewable Power Generation Costs in 2025
url: https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2026/Jul/IRENA_TEC_RPGC_in_2025_2026.pdf
```

The long fall has paused. [IRENA](https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2026/Jul/IRENA_TEC_RPGC_in_2025_2026.pdf) puts the 2025 world average at $44 per MWh, against $408 in 2010. India was at $35, China $36, Brazil $37, Africa $52, Europe $59 and the United States $62. The $44 is pulled low by China and India, and none of these figures includes storage. Firm all-hours supply adds batteries: Ember puts panels plus batteries on demand at [about $76 per MWh](https://ember-energy.org/latest-insights/global-electricity-review-2026/global-electricity-insights) from 2025 auctions, and IRENA's 95%-firm range below starts at $54 in the sunniest places. The panel itself is now a small part of the bill; [solar cells and records](entry:solar-cells) follows its price since 1975.

%% research: The detail behind it %%

## Solar that runs through the night

A battery can turn a solar farm into something close to a round-the-clock plant, if the farm is built much larger than the power it promises. The clearest example is in Abu Dhabi. Masdar and the state utility EWEC are building 5.2 GW of panels and 19 GWh of batteries to deliver 1 GW day and night. Financing of $6.1 billion closed in July 2026 and the company expects operation in 2027, by [its own account](https://masdar.ae/en/news/newsroom/masdar-reaches-financial-close-world-first-gigascale-clean-energy-project). It is under construction, so the 1 GW is a promise for now.

India is buying the same thing at auction. In August 2026 the state company SECI awarded 1,000 MW of round-the-clock supply to seven developers at about 5.25 rupees per kWh, and another 1,500 MW of guaranteed evening power at about 6 rupees, as [Renewable Watch](https://renewablewatch.in/2026/08/24/seci-announces-winners-of-6-gwh-assured-peak-power-tender/) reported. None of these plants is running yet.

IRENA has priced the idea across many sites. Solar with enough battery to meet its promise 95% of the time cost [$54 to $82 per MWh in 2025](https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2026/May/IRENA_TEC_24-7_renewables_2026.pdf) in the sunniest regions, against more than $100 in 2020. Places with a dark winter are a different matter, because a battery that covers one night does little for a grey month.

## The power that is thrown away

When panels make more than the wires, the batteries and the customers can take, the grid operator tells them to stop. This is called curtailment, and it is growing faster than the fleet in several countries.

| Where | Period | Switched off |
|---|---|---|
| China, official | first half of 2026 | 8.6% of solar and 9.1% of wind |
| China, independent estimate | first half of 2026 | 26.1% of wind and solar, 360 TWh |
| India | April to June 2026 | 8.1 TWh of solar, 14% |
| Australia, eastern grid | first half of 2026 | 2.9 TWh of wind and solar, 7% |
| Japan | first half of 2026 | 2.35 TWh of renewables, 4% |
| Chile | 2025 | 6.1 TWh of wind and solar |

Sources: [Reuters in The Star](https://www.thestar.com.my/business/business-news/2026/08/17/china-leads-wave-of-clean-power-wastage-as-grids-globally-hit-limits) for the first five rows, [Energía Futura](https://energiafutura.cl/en/news/batteries-now-meet-nearly-20-of-chiles-electricity-demand-at-8-pm) for Chile.

The two Chinese figures are far apart because they answer different questions. The government reports what it classes as curtailed. Global Energy Monitor and the research group CREA compare what the weather should have produced with what reached the grid, so theirs includes power lost for reasons the official count leaves out. If the higher estimate is right, the power lost in China in six months was more than Japan's solar panels make in three years. Derived.

For the climb this is the cheapest energy available. The panels exist and the sun is shining on them. What is missing is a [battery](entry:batteries), a [line](entry:grid-and-transmission) or a customer who can use power at noon.

## What comes next

- In 2026 the world will probably build less solar than the year before, for the first time in more than twenty years. SolarPower Europe expects [612 GW, 8% less](https://www.solarpowereurope.org/press-releases/new-report-global-solar-market-hits-new-record-of-664-gw-installation-in-2025-as-global-solar-fleet-passes-3-tw), and BloombergNEF [584 GW](https://taiyangnews.info/markets/bloombergnef-forecasts-584-gw-new-solar-installations-2026). The reason is China, where the guaranteed price ended in June 2025. [A decade of solar and grid](entry:decade-of-solar-and-grid) has the monthly numbers.
- Generation is still climbing. From January to October 2026 solar made about 2,950 TWh, 20% more than in the same months of 2025, in [Ember's monthly data](https://ember-energy.org/data/monthly-electricity-data/).
- Batteries are catching up. Ember expects [459 GWh of new batteries in 2026](https://ember-energy.org/latest-insights/batteries-have-unlocked-the-era-of-anytime-solar/), enough in theory to move a third of the year's new sunshine to other hours.
- The IEA expects [3,600 GW of new solar between 2026 and 2031](https://taiyangnews.info/markets/iea-renewables-2026-report). It also counts 3,000 GW of renewable and storage projects waiting for a grid connection.
