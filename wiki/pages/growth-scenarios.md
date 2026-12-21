---
title: "Growth scenarios — required rates to Type I"
status: seed
sources:
  - https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf
  - https://en.wikipedia.org/wiki/Kardashev_scale
  - https://www.energyinst.org/statistical-review
  - docs/mission.md
updated: 2026-12-06
---

# Growth scenarios

Type I on the mission endpoint is 526 times today's measured supply. The printed world rate, 1.4%/year, takes 451 years. A 50-year path needs 13.3%/year. No fetched world series, and no large country's total-energy series, has printed that rate. Ranking unchanged. The near lever is still a larger measured addition of exajoules per year, not a new scenario.

## Endpoint and baseline

The mission sets Type I at about 10^16 W. ([docs/mission.md](../../docs/mission.md)) Wikipedia displays K = (log10(W) − 6) / 10, so K = 1 is 10^16 W. A Type 1.1 on that page is 10^17 W. ([Kardashev scale](https://en.wikipedia.org/wiki/Kardashev_scale)) Kardashev's 1964 Type I, on the same page, was about 4×10^12 W, the consumption of Earth at the time. That level is already passed. Do not mix the two endpoints.

Energy Institute Statistical Review of World Energy 2026, physical-energy-content total energy supply, Total World: 600.31 EJ in 2025, from 592.18 EJ in 2024 and 523.80 EJ in 2015. The row prints 1.7% for 2025 and 1.4% for 2015–25. Growth rates in the Review are adjusted for leap years. ([PDF, p. 23](https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf)) Derived, not printed: 600.31×10^18 J / 31,557,600 s = 19.023 TW. Ratio to 10^16 W is 526. K = 0.7279.

Same Review, electricity generation, Total World: 32,201.9 TWh in 2025. The row prints 3.0% for 2025 and 2.8% for 2015–25. ([PDF, p. 63](https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf)) Derived: 3.67 TW, 19% of the TES watt total. The Review's own essay states electricity generation is 19% of global TES. ([PDF, p. 13](https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf))

## Required rates

Arithmetic from 19.023 TW to 10^16 W. Not a forecast. First-year addition is the 2025 level times the rate.

| Horizon | Required CAGR | First-year addition | Power after the horizon at 1.4%/yr | K at 1.4% |
|---|---|---|---|---|
| 50 years | 13.3% | +2.54 TW, +80 EJ | 38 TW (0.4% of 10^16 W) | 0.758 |
| 100 years | 6.5% | +1.23 TW, +39 EJ | 76 TW | 0.788 |
| 200 years | 3.2% | +0.61 TW, +19 EJ | 307 TW | 0.849 |

At the printed 1.4%/year, 10^16 W is 451 years away. A 200-year continuation of 1.4% moves K by 0.12.

The 2024-to-2025 level change on the world fuel row is +8.13 EJ (renewables +3.21, gas +1.98, oil +1.93, coal +0.68, nuclear +0.33, hydro +0.02). ([PDF, p. 24](https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf)) That is the 1.4% path. It is about a tenth of the first year a 50-year path needs, and under half of the first year a 200-year path needs. The required addition then has to compound. One year's renewables increment does not put the world on either path.

## Historical analogues

Worldwide. The US column is one country.

**Long statement.** The Review's foreword says global energy demand increased six-fold in the last 75 years. ([PDF, p. 2](https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf)) Derived from that sentence alone: 2.4%/year. At 2.4%/year, 10^16 W is 262 years away. The sentence says demand, spans the later switch to physical energy content, and is not a CAGR computed from one table. The Excel workbook back to 1965 is email-gated. ([energyinst.org](https://www.energyinst.org/statistical-review)) Not fetched. Do not invent a 1965 EJ figure.

**A world rate that broke.** Before 1973, global oil consumption grew by 7.8% per year. After the first oil shock it slowed to 2.2% per year until 1979. Global oil consumption took 10 years to return to 1979 levels. ([PDF, pp. 8–9](https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf)) Oil is not TES. Even if 7.8%/year were applied to TES, which it was not, 10^16 W is 83 years away, and 50 years of it reaches 813 TW, 8% of the endpoint. The rate was not sustained.

**What large countries actually printed, 2015–25, same TES table.** World 1.4%. Asia Pacific 2.6% and 47.3% of 2025 TES. China 3.2% and 27.0%. India 3.6% and 6.5%. Indonesia 5.1% and 1.9%. Türkiye 3.2% and 1.2%. Vietnam 6.6% on 0.8%. Middle East 1.8%. Africa 2.0% for the decade and 3.5% in 2025 (the regional essay's "5%" does not match the table; the table is used). Europe −1.0%. European Union −1.1%. OECD −0.2%. Russia 1.1%. Japan −1.3%. South Korea 0.6%. United States 0.2%. ([PDF, p. 23](https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf))

Level change, 2015 to 2025, not the leap-year-adjusted rate: world +76.51 EJ. China +43.78 EJ, 57% of the world increase. India +11.69 EJ, 15%. Asia Pacific +64.49 EJ, 84%. Africa +3.97 EJ. Europe −7.31 EJ. OECD −4.83 EJ. The decade's growth is an Asia-Pacific fact. It is not a US fact.

**Electricity grew faster, and is still not the TES rate.** World generation 2.8% over 2015–25. China 6.2% and 32.8% of 2025 generation. India 4.6%. Asia Pacific 4.8%. ([PDF, p. 63](https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf)) At China's printed TES rate of 3.2%, the world reaches 10^16 W in 199 years. That is the 200-year case. At China's electricity rate of 6.2% applied to all TES, 104 years. China did not print 6.2% for TES. No fetched series prints 13%/year for world TES, or for a country that is more than a few percent of world TES.

## What this does to the metric

A source that does not raise the compound addition of EJ/year does not shorten these horizons. Nuclear's +0.33 EJ in 2025 does not. Renewables' +3.21 EJ is the largest single fuel increase and is still a fraction of the +19 EJ a 200-year path needs in year one. Fusion at 0 W does not enter the table. [Fusion programmes](fusion-worldwide.md).

If the metric were useful energy, the gap is wider, not narrower. The Review, citing IIASA, says only a third of TES is converted into useful energy services. The IIASA database was not fetched. Derived, if useful power is one third of 19.023 TW, the 50-year rate is 15.9%/year and the 1.4% path is 530 years. Not adopted as the tracker. It does not make a 50-year path easier. Electricity as the metric also lengthens the gap: 3.67 TW to 10^16 W is a larger ratio than 19.023 TW to 10^16 W.

## Person and company

Low-leverage for a person. Writing a scenario, a dashboard, or a pathway does not add a watt. The individual action that can move a rate is a trade on a series that adds average watts, already on [where to point people](where-to-point-people.md). The measured geography of the last decade's addition is China, then India, then the rest of Asia Pacific.

Company-scale: a firm that completes plants which add average watts, in a series, at a volume that shows up in EJ, in a jurisdiction that has actually compounded TES above 3%/year and is large enough to matter. On this table that is China (3.2%, 27% of world TES), India (3.6%), and Indonesia (5.1%). Türkiye printed 3.2% on 1.2% of world TES. A forecast shop does not. A firm that only substitutes inside Europe, where TES fell 1.0%/year over the decade, does not raise the world rate. Storage and efficiency count only when they unlock generation that would otherwise not be delivered.

## Open

- The 1965–2014 physical-content workbook was not read. Email gate. The six-fold sentence is the long analogue until it is.
- Africa's essay line (5% in 2025) and the table (3.5%) disagree. Table used. Not a ranking question.
