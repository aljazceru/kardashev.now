---
updated: 2026-12-29
cut:
  - Where you can act
---
Data centres used about 485 TWh in 2025, about 1.5% of the world's electricity ([IEA](https://iea.blob.core.windows.net/assets/3179f7f8-01f6-4dd6-bffa-c9f7b73f1dc9/KeyQuestionsonEnergyandAI.pdf)). Derived: that is a steady 55 GW. They make no power. What makes them matter here is that their owners have money, are in a hurry, and have started to sign for reactors, restarts and gas plants that nobody else would pay for.

Two questions decide how much that is worth. How much do they really use, and which of the plants they signed for now exist?

## What the meters say

Most published totals are models. A few countries read the meters, and the two methods can be far apart. In Great Britain the meters showed 4.1 TWh for 2023, where the grid operator had estimated 7.6 TWh from capacity ([UK government](https://assets.publishing.service.gov.uk/media/6a3e9f25da47783d87723bf2/Data_centre_electricity_consumption_in_Great_Britain__2020_to_2024.pdf)).

| Country | Use, TWh | Average, GW | Share of its electricity | Kind of number |
|---|---:|---:|---:|---|
| United States, 2024 | 192 | 21.9 | 4.7% | [laboratory model](https://www.energy.gov/documents/united-states-data-center-energy-usage-report-2025-update) |
| China, 2025 | 170 | 19.4 | 1.6% | [government count](https://www.nea.gov.cn/20260529/18c09743776c4dddb55288ceea38b8b1/c.html) |
| Germany, 2025 | about 21 | 2.4 | about 4% | [government estimate](https://www.publikationen-bundesregierung.de/resource/blob/2277952/2418520/77be2a4d9543da619145270a635d664d/nationale-rechenzentrums-strategie-bf-download-bmds-data.pdf?download=1) |
| Ireland, 2025 | 7.7 | 0.87 | 23% | [meters](https://www.cso.ie/en/releasesandpublications/ep/p-dcmec/datacentresmeteredelectricityconsumption2025/keyfindings/) |
| Singapore, 2024 | about 6.5 | 0.74 | just over 10% | [press report](https://www.eco-business.com/news/singapore-sets-southeast-asias-first-binding-data-centre-rules-building-demand-for-clean-energy/) |
| Netherlands, 2025 | 5.7 | 0.65 | 5.0% | [grid data, provisional](https://www.cbs.nl/en-gb/news/2026/47/data-centres-consume-5-percent-of-the-netherlands-electricity) |
| Great Britain, 2024 | 4.5 | 0.51 | 2% | [meters](https://assets.publishing.service.gov.uk/media/6a3e9f25da47783d87723bf2/Data_centre_electricity_consumption_in_Great_Britain__2020_to_2024.pdf) |
| Denmark, 2024 | about 1.1 | 0.13 | | [government projection](https://www.kefm.dk/Media/639189372262666213/KF26%20Kapitel%2029%20Serviceerhverv.pdf) |

The averages are Derived from the yearly totals. In Malaysia, data centres took 9.28% of all electricity by the Energy Commission's 2026 count ([Digital Watch](https://dig.watch/updates/malaysia-data-centres-electricity-usage)). They were drawing 603 MW in June 2025, 47% of what they had reserved ([The Edge](https://theedgemalaysia.com/node/777620)). For Japan, no measured national total could be confirmed.

## The largest AI sites, by the power they can draw

National totals mix ordinary computing with AI. A separate tracker looks only at the largest AI campuses, using satellite pictures, permits and company statements. By 22 December 2026 it covered 101 sites with 16.5 GW of IT power, the electricity the chips themselves can take ([Epoch AI](https://epoch.ai/data/ai-data-centers)). Cooling and other plant raise the facility total to 21.4 GW. Epoch estimates that this sample covers 44% of the world's deployed AI computing, so the true fleet is larger. The figures are estimates, usually within a factor of 1.4.

| Site | Current IT power |
|---|---:|
| Colossus 2, Memphis | 1,246 MW |
| Anthropic-Amazon, New Carlisle | 1,037 MW |
| Meta Prometheus | 833 MW |
| OpenAI Stargate, Abilene | 824 MW |
| Microsoft Fairwater, Atlanta | 636 MW |

Source: [Epoch AI, largest AI data centres by power, December 2026](https://epoch.ai/graphs/largest-ai-data-centers-by-power-capacity). These are capacities the sites can draw, not a meter of what they used. Most of the tracked sites are in the United States. Outside it, the same tracker lists DayOne campuses in Johor, Malaysia, among the largest by computing. Derived: 16.5 GW of IT power is about a third of the IEA's 55 GW of average data-centre demand, which is a different measure and a wider set of buildings.

The largest planned end-state in the same tracker is Microsoft Fairwater in Wisconsin, at about 2,347 MW of IT power, due in 2030 ([Epoch AI](https://epoch.ai/graphs/largest-ai-data-centers-by-power-capacity)). That is a plan. A campus of that size needs a power plant, a line and a transformer of its own, which is why these sites now sit in the same [queues](entry:interconnection-cycle-times) as everyone else.

```chart
kind: columns
title: Ireland's data centres, share of all metered electricity
note: Percent. The most complete national series, from meters.
rows: [["2015", 5], ["2025", 23]]
source: Central Statistics Office, Ireland
url: https://www.cso.ie/en/releasesandpublications/ep/p-dcmec/datacentresmeteredelectricityconsumption2025/keyfindings/
```

## Two forecasts for the same country

The largest open question about this load is China. Its energy administration counted 170 TWh in 2025 and expects 800 TWh in 2030, about 6% of the country's electricity ([National Energy Administration](https://www.nea.gov.cn/20260529/18c09743776c4dddb55288ceea38b8b1/c.html)). The IEA has 117 TWh and 277 TWh for the same two years ([IEA](https://iea.blob.core.windows.net/assets/3179f7f8-01f6-4dd6-bffa-c9f7b73f1dc9/KeyQuestionsonEnergyandAI.pdf)). The reason for the gap could not be established, so both stand.

The United States shows a similar gap. The IEA expects 426 TWh in 2030. Berkeley Lab expects 649 TWh, within a range of 521 to 843, because it counts the chips that makers plan to ship ([US Department of Energy](https://www.energy.gov/documents/united-states-data-center-energy-usage-report-2025-update)).

Derived: with both national forecasts in place of the IEA's, the world total for 2030 would be near 1,690 TWh, a steady 193 GW. The IEA's own total is 945 TWh.

## The plants they signed for, in December 2026

| Plant | Buyer and size | Where it stands |
|---|---|---|
| Susquehanna, Pennsylvania | Amazon, 1,920 MW | [Already running; the contract pays for existing output](https://ir.talenenergy.com/node/9101/pdf) |
| Perry and Davis-Besse, Ohio | Meta, more than 2,100 MW, and 433 MW of upgrades there and at Beaver Valley | [Running; upgrades due in the early 2030s](https://about.fb.com/news/2026/01/meta-nuclear-energy-projects-power-american-ai-leadership/) |
| Crane, Pennsylvania | Microsoft, 835 MW restart | [Environmental review passed in September 2026](https://www.world-nuclear-news.org/articles/nrc-completes-environmental-review-of-crane-restart); [company aims for the second half of 2027](https://www.ans.org/news/2026-11-12/article-8576/constellation-q3-updates-new-peak-uprates-restart-midterm-elections/) |
| Duane Arnold, Iowa | Google, 615 MW restart | [Environmental review passed in December 2026; as early as 2029](https://www.ans.org/news/2026-12-15/article-8666/nrc-revisits-north-anna-esp-issues-final-eafonsi-for-duane-arnold/) |
| Eleven Constellation reactors | Google, 890 MW of upgrades | [Signed in October 2026; first upgrade expected by 2028](https://www.ans.org/news/2026-10-06/article-8467/google-constellation-reach-11unit-uprate-plan-constellation-to-invest-43-billion/) |
| Hermes 2, Tennessee | Google through TVA, 50 MW, new | [Ground broken 17 April 2026; operation by 2030](https://www.ans.org/news/2026-04-21/article-7964/kairos-power-breaks-ground-on-first-powerproducing-reactor-in-oak-ridge/) |
| Natrium, two units | Meta, up to 690 MW, new | [Funding agreement; as early as 2032](https://about.fb.com/news/2026/01/meta-nuclear-energy-projects-power-american-ai-leadership/) |
| Oklo, Ohio | Meta, up to 1,200 MW, new | [Agreement; as early as 2030](https://about.fb.com/news/2026/01/meta-nuclear-energy-projects-power-american-ai-leadership/) |
| ARC fusion plant, Virginia | Google, 200 MW of 400 | [Agreement; early 2030s](https://world-nuclear-news.org/articles/google-backs-fusion-power) |

Every start date in the table is a company claim. Derived: about 4 GW of these contracts pays for reactors that already ran, and none of the rest delivers power yet. The first restart of a closed American reactor may be one without a technology company behind it. Palisades in Michigan, 805 MW, had all its fuel loaded and entered cold shutdown, the last state before testing, on 30 November 2026 ([World Nuclear News](https://world-nuclear-news.org/articles/palisades-enters-cold-shutdown-on-road-to-restart)). More on these designs is on [small modular reactors](entry:small-reactors), [advanced reactors](entry:advanced-reactors) and [fusion companies](entry:fusion-companies).

## What the companies spend

```chart
kind: lanes
title: Capital spending the four largest expect for 2026
note: Billion US dollars, company guidance. Alphabet and Meta give a range, shown at its middle. Definitions differ, and most of the money buys chips and buildings.
unit: bn USD
rows: [["Amazon", 220], ["Alphabet", 200], ["Microsoft", 170], ["Meta", 140]]
source: Hyperscaler Capex, compiled from company filings
url: https://hyperscalerscapex.com/
```

Derived: the four add up to USD 720 to 740 billion, against more than USD 400 billion in 2025 for the slightly wider group the IEA follows ([IEA](https://iea.blob.core.windows.net/assets/3179f7f8-01f6-4dd6-bffa-c9f7b73f1dc9/KeyQuestionsonEnergyandAI.pdf)). For scale, the whole world is expected to spend about USD 550 billion on [electricity grids](entry:grid-and-transmission) in 2026 ([IEA](https://iea.blob.core.windows.net/assets/64594543-cf6e-4fd9-8238-d3cae35daf48/WorldEnergyInvestment2026.pdf)).

%% research: The detail behind it %%

## What it means for the climb

Derived: the IEA's rise from 485 to 945 TWh is 52 GW of steady demand by 2030. If every watt of it came from new plants, K would rise by about 0.0001. The load matters more for the order in which things get built. It has already put restarts and upgrades on the calendar, and it competes for the same [transformers](entry:transformers-and-cables) and the same [place in the queue](entry:interconnection-cycle-times) as everyone else. The IEA puts one fifth of planned data centres at risk of delay for lack of grid ([IEA, Electricity 2026](https://iea.blob.core.windows.net/assets/b73798cb-e452-42b9-9d8a-07542de7a041/Electricity_2026.pdf)).

## What a company can do

The contract that adds power names a plant, gives a date and pays for watts that would not exist without it. Crane is the clearest case, because a closed reactor comes back on the strength of one buyer. Paying for a plant that already runs keeps it open, which has value, and adds nothing new. A buyer who wants to move the total can sign for an upgrade, a restart or a first unit, and accept the later date that comes with it.

## Dates ahead

- 2027: decisions by the American nuclear regulator on restarting Crane, and first power there if the company's plan holds ([American Nuclear Society](https://www.ans.org/news/2026-11-12/article-8576/constellation-q3-updates-new-peak-uprates-restart-midterm-elections/)).
- 2028: the first of the Constellation upgrades paid for by Google ([American Nuclear Society](https://www.ans.org/news/2026-10-06/article-8467/google-constellation-reach-11unit-uprate-plan-constellation-to-invest-43-billion/)).
- 2030: Hermes 2, the first new plant on the list ([American Nuclear Society](https://www.ans.org/news/2026-04-21/article-7964/kairos-power-breaks-ground-on-first-powerproducing-reactor-in-oak-ridge/)).
