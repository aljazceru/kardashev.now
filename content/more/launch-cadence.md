---
updated: 2026-12-29
---
Rockets put about 2,830 tonnes of payload into orbit in 2025, eight times the 347 tonnes of 2015. That total leaves out three empty Starship test ships, which the catalogue behind most launch statistics counts as payload. Launches themselves grew less than fourfold, from 87 attempts to 329. The rest of the gain came from fuller rockets, most of them carrying Starlink internet satellites. Derived from [Jonathan McDowell's launch tables](https://planet4589.org/space/stats/out/tab1a.txt).

By 23 December 2026 there had been [304 attempts, of which 297 reached orbit](https://planet4589.org/space/stats/out/tab1b.txt). McDowell's yearly tables were still dated 23 December when they were read again on 29 December. The year will probably close below the 2025 record. SpaceX flew fewer Falcons, and China's growth did not make up the difference.

## Who launches

| Orbital attempts | 2015 | 2020 | 2025 | 2026 to 23 Dec |
|---|---:|---:|---:|---:|
| United States | 20 | 37 | 181 | 152 |
| China | 19 | 39 | 92 | 96 |
| New Zealand | 0 | 7 | 17 | 21 |
| Russia | 26 | 12 | 17 | 18 |
| France | 9 | 10 | 7 | 5 |
| India | 5 | 2 | 5 | 4 |
| Japan | 4 | 4 | 4 | 4 |
| World | 87 | 114 | 329 | 304 |

Source: [McDowell, orbital attempts by country](https://planet4589.org/space/stats/out/tab1a.txt), updated 23 December 2026. New Zealand's launches are all Rocket Lab's small Electron.

Two rocket families explain most of the table. Falcon rockets flew 7 times in 2015 and 165 times in 2025. China's state-built Long March family went from 19 flights to 69 over the same ten years, and rockets from China's other makers from none to 24. Derived from the [launch list](https://planet4589.org/space/gcat/tsv/launch/launch.tsv).

## Tonnes, with the test ships taken out

```chart
kind: columns
title: Payload to orbit, tonnes a year
note: Starship test ships of 120 tonnes each are left out from 2024. The last column runs to 23 December 2026.
rows: [["2016", 337], ["2017", 395], ["2018", 389], ["2019", 399], ["2020", 572], ["2021", 797], ["2022", 1046], ["2023", 1463], ["2024", 2145], ["2025", 2834], ["2026", 2461]]
source: Derived from Jonathan McDowell's tables
url: https://planet4589.org/space/stats/out/msatannual.txt
```

McDowell's published totals are higher: [2,625 tonnes in 2024, 3,194 in 2025 and 3,061 in 2026 so far](https://planet4589.org/space/stats/out/msatannual.txt). His [launch list](https://planet4589.org/space/gcat/tsv/launch/launch.tsv) gives each Starship that flew to orbit, or nearly to it, a payload of 120 tonnes, which is the empty ship itself: four in 2024, three in 2025, five in 2026. The ships came back or burned up. Nothing they carried stayed in orbit until September 2026, and the satellites released since then are counted separately. Taking them out gives 2,145, 2,834 and 2,461 tonnes. Derived. It also closes most of the distance to the European Space Agency's count of [2,730 tonnes for 2025](https://space-economy.esa.int/library/report-on-the-space-economy-2026).

The country columns in that file show who owns the payload, which can differ from who launched it. McDowell's yearly paper says so in the heading of the same table: [mass of payloads "by owner country"](https://planet4589.org/space/papers/space25.pdf). A recount by launching country looks like this.

| Tonnes in 2025, without Starship ships | By owner of the payload | By country that launched it |
|---|---:|---:|
| United States | 2,352 | 2,420 |
| China | 316 | 318 |
| Russia | 61 | 62 |
| Europe | 41 | 16 |
| All others | 64 | 47 |

Derived from McDowell's [yearly table](https://planet4589.org/space/stats/out/msatannual.txt), [launch list](https://planet4589.org/space/gcat/tsv/launch/launch.tsv) and [payload catalogue](https://planet4589.org/space/gcat/tsv/cat/auxcat.tsv). The recount comes out 1% above the published total. Europe owns more than twice the mass it launches. In 2015 the order was different: Russia lifted 129 tonnes, the United States 86, Europe 58 and China 47. Derived.

Starlink alone was 1,989 tonnes of the 2025 total, about seven tonnes in every ten. Derived from the [satellite catalogue](https://planet4589.org/space/gcat/tsv/cat/satcat.tsv).

%% research: Region by region, 2025 %%

## Why the pace could rise: boosters that fly again

A Falcon 9 booster is the tall first stage with nine engines. It lands, is checked, and flies again. In 2025 Falcon 9 flew 165 times, and [157 of those flights used a booster that had flown before](https://content.spacex.com/cms-assets/FINAL_Documents%20and%20Updates/SpaceX%20-%20EU%20Prospectus%20(Approved%20by%20Bafin)%20-%20June%205,%202026.pdf).

| Year | Falcon launches | Median days between flights of one booster |
|---|---:|---:|
| 2017 | 18 | 195 |
| 2020 | 25 | 84 |
| 2022 | 61 | 61 |
| 2024 | 134 | 40 |
| 2025 | 165 | 38 |
| 2026 to 23 Dec | 135 | 42 |

Derived from the booster serial numbers in [McDowell's launch list](https://planet4589.org/space/gcat/tsv/launch/launch.tsv).

The most-used booster, B1067, [flew for the 37th time on 25 August 2026](https://planet4589.org/space/gcat/tsv/launch/launch.tsv), and nothing had passed it by 23 December. The fastest turnaround is nine days, by B1088 in March 2025. Derived from the same list. The typical wait stopped shrinking in 2024 at about 40 days, so more Falcon launches now need more boosters or more pads.

## China lands its first boosters

China recovered an orbital booster for the first time on 10 July 2026, when the state-built Long March 10B [came down into a net carried by a ship](https://global.chinadaily.com.cn/a/202607/10/WS6a507465a310986e2b464988_2.html). The private company LandSpace followed on 19 August, Beijing time: its [Zhuque-3 reached orbit and its first stage landed on legs in the Gansu desert](https://www.space.com/space-exploration/launches-spacecraft/touchdown-private-chinese-rocket-aces-landing-on-2nd-ever-flight). Another private rocket, Tianlong-3, [failed on its first flight on 3 April](https://planet4589.org/space/gcat/tsv/launch/launch.tsv). No Chinese booster had flown twice by 23 December 2026.

Zhuque-3's booster is [designed for 20 flights, with a long-term aim of about 20,000 yuan a kilogram](https://news.cgtn.com/news/2026-02-25/China-s-LandSpace-targets-new-Zhuque-3-recovery-test-in-second-quarter-1L36lgRRQ9q/index.html), a company target. [Launch prices](entry:launch-prices) sets it beside what others charge.

## What the tonnage would mean as power

Satellites that use solar arrays tend to carry [about 30 watts for each kilogram of spacecraft, and none in a NASA survey carried more than 200](https://www.nasa.gov/smallsat-institute/sst-soa/power-subsystems/). If everything launched in 2025 matched the usual figure, the year added about 85 megawatts of power in space, the size of one mid-sized solar park. At the survey's best figure it would be about 570 megawatts. Derived. Humanity uses 19 million megawatts.

A power satellite built to NASA's lighter reference design would weigh [5,900 tonnes and deliver 2 gigawatts](https://www.nasa.gov/wp-content/uploads/2024/01/otps-sbsp-report-final-tagged-approved-1-8-24-tagged-v2.pdf). That is about two years of everything the world launches at the 2025 rate, before counting the fuel to move it to its high orbit. Derived.

## What comes next

- Starship caught both of its stages on [its sixteenth flight, on 21 and 22 December 2026](https://www.spacex.com/launches/starship-flight-16). SpaceX designs it to carry 100 tonnes. [The space industry survey](entry:space-industry-survey) follows its flights.
- Europe's Ariane 6 flew five times in 2026, four of them with four boosters for Amazon's satellite network. Its next flight, with a weather satellite, [slipped from December to early January 2027](https://en.wikipedia.org/wiki/List_of_Ariane_launches_(2020%E2%80%932029)).
- Blue Origin's New Glenn has not flown since [an explosion on its only pad on 28 May 2026](https://jatan.space/moon-monday-issue-277/).
- Vega-C flew from French Guiana on [28 December 2026](https://www.esa.int/articles/about-us/directorates/earth-observation-programmes/iride/six-radar-satellites-join-italy-s-iride) with six Italian radar satellites. That flight is after the 23 December cut-off of the yearly tables above.
