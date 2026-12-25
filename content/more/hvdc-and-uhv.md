---
updated: 2026-12-24
cut:
  - What this means for the growth rate
  - What you and a company can do
---
The longest power line in the world carries up to 12 GW across 3,293 km of China, from Xinjiang to the province of Anhui, at 1.1 million volts ([SASAC](http://www.sasac.gov.cn/n2588025/n2588124/c10157491/content.html)). Lines like it exist because the best sun, wind and rivers are seldom where people live. They make no power themselves. Their worth is in how full they run, and that varies a great deal.

## Why long lines use direct current

Most of the grid runs on alternating current, which reverses direction many times a second. That makes voltage easy to change in a transformer, and it also means the line itself has to be charged and discharged on every cycle. Over a long distance, or in a cable under the sea, that charging eats the capacity. With no extra equipment, a 345 kV alternating-current cable has nothing left to deliver after about 70 km, and a 500 kV cable after about 50 km. Equipment at both ends stretches the limit to 100 to 145 km ([Iowa State University course notes](https://home.engineering.iastate.edu/jdm/ee552/Transmission.pdf)).

High-voltage direct current, or HVDC, removes that limit. It needs a converter station at each end, which is expensive, so it pays only when the line is long, runs under water, or joins two grids that are not in step. Ultra-high voltage, or UHV, is the top of the range: 800 kV and above for direct current and 1,000 kV and above for alternating current ([Global Energy Monitor](https://www.gem.wiki/Ultra-High-Voltage_(UHV)_Power_Transmission_System_in_China)).

The world had more than 100,000 km of HVDC line in 2021, nearly three times as much as in 2010, and China owned almost half ([IEA, 2025](https://iea.blob.core.windows.net/assets/744ff0bb-905a-4f9f-83e3-2d04ce99e09c/BuildingtheFutureTransmissionGrid.pdf)).

## Fifteen lines that run

| Line | Length, km | Rating | In service |
|---|---:|---|---|
| Changji to Guquan, China | 3,293 | 12,000 MW, ±1,100 kV | [2018](http://www.sasac.gov.cn/n2588025/n2588124/c10157491/content.html) |
| Belo Monte 2, Brazil | 2,539 | 4,000 MW, ±800 kV | [2019](https://www.nsenergybusiness.com/projects/belo-monte-rio-de-janeiro-uhvdc-transmission-project) |
| Rio Madeira, Brazil | 2,375 | 6,300 MW in two circuits, ±600 kV | [2013-2014](https://www.hitachienergy.com/news-and-events/customer-stories/rio-madeira) |
| Hami to Chongqing, China | 2,290 | 8,000 MW, ±800 kV | [2025](https://www.gem.wiki/Ultra-High-Voltage_(UHV)_Power_Transmission_System_in_China) |
| Baihetan to Jiangsu, China | 2,087 | 8,000 MW, ±800 kV | [2022](https://www.gem.wiki/Ultra-High-Voltage_(UHV)_Power_Transmission_System_in_China) |
| Xiangjiaba to Shanghai, China | 1,980 | 6,400 MW, ±800 kV | [2010](https://www.hitachienergy.com/news-and-events/customer-stories/xiangjiaba---shanghai) |
| Raigarh to Pugalur, India | 1,830 | 6,000 MW, ±800 kV | [2019](https://www.hitachienergy.com/news-and-events/customer-stories/raigarh---pugalur-uhvdc-link) |
| North-East to Agra, India | 1,728 | 6,000 MW, ±800 kV | [2017](https://www.hitachienergy.com/news-and-events/customer-stories/north-east-agra) |
| Inga to Kolwezi, DR Congo | 1,700 | 560 MW, raised to 1,000 MW in 2017, ±500 kV | [1982](https://www.hitachienergy.com/news-and-events/customer-stories/inga-kolwezi) |
| Shaanbei to Anhui, China | 1,055 | 8,000 MW, ±800 kV | [2026](https://www.chinadaily.com.cn/a/202606/30/WS6a433752a310986e2b462af6.html) |
| Ethiopia to Kenya | 1,045 | 2,000 MW, 500 kV | [2022](https://www.ketraco.co.ke/information-center/media-center/news/president-ruto-ethiopia-pm-conducts-inspection-tour-ketraco) |
| SunZia, United States | 885 | 3,000 MW, ±525 kV | [2026](https://www.hitachienergy.com/ca/en/news-and-events/press-releases/2026/06/hitachi-energy-celebrates-the-inauguration-of-pattern-energy-s-sunzia-project-now-delivering-clean-reliable-power-to-millions-across-the-american-southwest) |
| Viking Link, Britain to Denmark | over 700 | 1,400 MW, 525 kV | [2023](https://assets.siemens-energy.com/dam/32d78fcb-56c1-4265-956a-b18e007f0293/2024_06_13_HVDC_Referenceflyer-pdf_Original%20file.pdf) |
| NordLink, Norway to Germany | 623 | 1,400 MW, ±525 kV | [2020](https://www.hitachienergy.com/news-and-events/customer-stories/nordlink) |
| Champlain Hudson, Canada to New York | 545 | 1,250 MW | [2026](https://www.governor.ny.gov/news/la-gobernadora-hochul-celebra-la-finalizacion-del-proyecto-champlain-hudson-power-express) |

Each year links to its source. Length counts differ: Global Energy Monitor gives 3,324 km for the first line, where its owner's ministry gives 3,293 km ([Global Energy Monitor](https://www.gem.wiki/Ultra-High-Voltage_(UHV)_Power_Transmission_System_in_China)).

## How full they run

A rating is a ceiling. The average flow over a year shows what the line does for the people at the far end.

```chart
kind: lanes
title: Average flow as a share of the rating
note: Derived from energy over a year. China's figure for all its HVDC systems is measured, Ethiopia to Kenya is the daily import in February 2024, the others are design figures.
unit: "%"
rows: [["Champlain Hudson, plan", 95], ["Changji to Guquan, design", 63], ["All 51 Chinese HVDC systems, 2025", 52], ["Shaanbei to Anhui, design", 51], ["Ethiopia to Kenya, 2024", 8]]
source: China Electricity Council for the measured Chinese figure
url: https://www.chinapower.org.cn/detail/460068.html
```

- Changji to Guquan was designed for 66 TWh a year ([SASAC](http://www.sasac.gov.cn/n2588025/n2588124/c10157491/content.html)). Derived: 7.5 GW on average.
- Shaanbei to Anhui is meant to bring more than 36 TWh a year ([China Daily](https://www.chinadaily.com.cn/a/202606/30/WS6a433752a310986e2b462af6.html)). Derived: 4.1 GW.
- Kenya imported 3,990 MWh a day in early 2024 under a contract for 200 MW, on a line rated at 2,000 MW ([KETRACO](https://www.ketraco.co.ke/information-center/media-center/news/president-ruto-ethiopia-pm-conducts-inspection-tour-ketraco)). Derived: 0.17 GW.

China's 51 HVDC systems moved 3 points more of their possible energy in 2025 than in 2024 ([China Electricity Council](https://www.chinapower.org.cn/detail/460068.html)).

## Who builds the ends

The converter stations come from a short list of firms. Hitachi Energy had JPY 10.5 trillion of orders waiting in September 2026, 14% more than six months before, and credits large European HVDC awards for part of the growth ([Hitachi](https://www.hitachi.com/content/dam/hitachi/global/en/press/files/2026/10/261028/2026_2Qpre.pdf)). The grid division of Siemens Energy had EUR 52 billion ([Siemens Energy](https://assets.siemens-energy.com/dam/23e549e5-fb37-4db4-99d3-b4ff00539ccb/ER_Q4_26_EN_final-pdf_Original%20file.pdf)). These are company figures and cover far more than HVDC. Chinese makers mostly supply their own country, which has spared it many of the shortages. NKT, Prysmian and Nexans, with about two thirds of the world HVDC market between them, were booked until 2030 by early 2025 ([IEA](https://iea.blob.core.windows.net/assets/744ff0bb-905a-4f9f-83e3-2d04ce99e09c/BuildingtheFutureTransmissionGrid.pdf)). The makers and their factories are on [transformers and cables](entry:transformers-and-cables).

%% research: The detail behind it %%

## Links between countries

Trading power across a border lets one country's windy night cover another's still evening. How much each region can trade:

- **European Union.** Each country's links should equal 15% of its generating capacity by 2030. Fourteen of 27 had reached that by the end of 2024 ([Institut Jacques Delors](https://institutdelors.eu/content/uploads/2025/12/PB_251208_Grids-Package_Nguyen_Moscovici_3-fin.pdf)). Ember expects eleven to miss it, among them Germany, France, Italy, Spain and Poland ([Ember](https://ember-energy.org/latest-insights/money-on-the-line-scaling-electricity-interconnection-for-europes-energy-future/)). France and Spain share only 2.5 GW, with a plan for 8 GW by 2040 ([European Commission](https://www.wko.at/oe/news/communication-ek-european-grid-package.pdf)).
- **Southeast Asia.** The ASEAN Power Grid has about 7.7 GW across borders by one count and 10.2 GW by another, which counts the rated size of nine finished projects. The plan is about 17.8 GW by 2040 ([Malaysia Petroleum Resources Corporation](https://mprc.gov.my/wp-content/uploads/2026/05/Opportunities-Outlook-1_ASEAN-Power-Grid-APG-1.pdf)).
- **The Gulf.** Six countries have shared one network since 2009 ([GCC Interconnection Authority](https://www.gccia.com.sa/)). Hitachi Energy is supplying a 3,000 MW link of about 1,000 km between Saudi Arabia and Egypt, and lists 2025 as its year ([Hitachi Energy](https://www.hitachienergy.com/news-and-events/customer-stories/saudi-arabia-egypt)). Whether it has entered regular service could not be confirmed.

## Two very long lines that have not been built

Xlinks wanted to bring Moroccan sun and wind to England through 4,000 km of sea cable. The British government declined to guarantee a price in June 2025, which left the project without a buyer ([Xlinks](https://xlinks.co/morocco-uk-power-project/)). SunCable plans a 4,300 km sea cable to carry 1.75 GW from northern Australia to Singapore. It won an environmental approval in July 2024 and had yet to take an investment decision then ([Power Technology](https://www.power-technology.com/news/suncable-aapowerlink-approval/)).

## What it means for the climb

These lines add no watts. They decide where watts can be used. China moved 998 TWh between its regions in 2025, 8% more than in 2024 ([China Electricity Council](https://www.chinapower.org.cn/detail/460068.html)). Derived: that is a steady 114 GW, crossing a country on wires. Without them, much of [China's](entry:china) western wind, sun and coal power would have no buyer, and the plants behind it would not be built.

## What a person can do

Lines are built by crews. India's grid company, POWERGRID, takes one-year apprentices across its regions, electricians included ([POWERGRID](https://powergrid.in/en/rolling-advertisement-for-enagagement-of-apprentices)). Cable jointers, converter engineers and ship crews are short in Europe as well, and [who builds all this](entry:energy-jobs) has more.

## Dates ahead

- 2028: SuedLink, two underground lines of 2 GW each across Germany ([Bundesnetzagentur](https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/EN/2025/20251010_SL.html)).
- 2029: Khavda to Nagpur in India, 1,200 km and 6,000 MW at ±800 kV, to carry renewable power out of Gujarat ([Hitachi Energy](https://www.hitachienergy.com/news-and-events/customer-stories/khavda-nagpur)).
- 2026 to 2030: State Grid of China plans to spend about CNY 4 trillion on its network, with ultra-high voltage among the priorities, a company plan ([IEA](https://iea.blob.core.windows.net/assets/64594543-cf6e-4fd9-8238-d3cae35daf48/WorldEnergyInvestment2026.pdf)).
