---
updated: 2026-12-26
---
The Kardashev score is one line of arithmetic: K = (log10 W − 6) / 10, where W is the average power a civilization uses, in watts. Put in the 19.02 terawatts of 2025 and it gives 0.7279. Put in 10^16 watts and it gives exactly 1. Derived.

The logarithm is what makes the scale useful. Human power has gone from under one terawatt to nineteen in two centuries, and stars give off trillions of times more. Counting powers of ten puts all of that on one short ruler.

## Working it out by hand

1. Take a year's energy: 600.31 exajoules in 2025, from the [Energy Institute](https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf).
2. Convert exajoules to joules by multiplying by 10^18. Divide by 31,557,600 seconds, the standard 365.25-day year used throughout the tracker. That gives 1.9023×10^13 watts, or 19.02 terawatts. Derived.
3. Take the base-10 logarithm: 13.2793. Derived.
4. Subtract 6 and divide by 10: 0.7279. Derived.

For quick conversions, 1 exajoule a year is 31.7 gigawatts of average power, and 1,000 TWh a year is 114 gigawatts. Derived.

## What each step is worth

| K | Power | About as much as | Years away at 1.4% a year |
|---:|---:|---|---:|
| 0.60 | 1 TW | Russia today | passed |
| 0.70 | 10 TW | The world in 1988 | passed |
| 0.7279 | 19 TW | The world in 2025 | 0 |
| 0.75 | 32 TW | 1.7 times today | 37 |
| 0.80 | 100 TW | 5 times today | 119 |
| 0.90 | 1,000 TW | 53 times today | 285 |
| 1.00 | 10,000 TW | Type I, 526 times today | 451 |
| 2.00 | 10^26 W | A quarter of the Sun's output | 2,107 |

Derived, with past years from [Our World in Data](https://ourworldindata.org/grapher/primary-energy-cons) and the Sun from [NASA](https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html).

The same gain in K costs more power the higher you stand. Going from 0.72 to 0.73 takes 4.1 terawatts. Going from 0.99 to 1.00 takes 2,057. Derived. In percentage terms the two steps are equal, 26% more power each, and that is why the growth rate decides how fast K moves.

%% research: Where the formula comes from, and worked examples %%

## What K cannot tell you

- **It measures quantity only.** Two worlds with the same power score the same, even if one lights homes and the other wastes half as heat.
- **It depends on what is counted.** For the same recent years the score runs from 0.694 for useful energy to 0.733 for everything supplied, as the [energy baseline](entry:energy-baseline) shows. Derived.
- **It ignores information and skill.** The astronomer John Barrow proposed ranking civilizations by the smallest thing they can handle instead. [Vidal](https://arxiv.org/abs/1104.4362) sets the two scales side by side, and [Type I, Type II, Type III](entry:kardashev-types) has more on them.
- **The anchors are conventions.** [Gray](https://iopscience.iop.org/article/10.3847/1538-3881/ab792b) argues for fixing Type I at 10^16 watts because it is round and close to what Sagan used. A planet with more sunlight would have no different target.

## Why this site uses it

A single number that grows with total power keeps the question honest. A record wind farm, a new reactor or a fusion result counts for as many watts as it delivers. For scale, all the electricity the world generates averages 3.67 terawatts, and on its own would score K 0.657. Derived from the [Energy Institute](https://assets.kpmg.com/content/dam/kpmgsites/au/pdf/2026/statistical-review-of-world-energy.pdf).

The [K-score tracker](entry:k-score) follows the annual data. [Growth scenarios](entry:growth-scenarios) turns them into dates. To reverse the formula, raise ten to the power of (10K + 6) for watts. To find doubling time in years, divide log(2) by log(1 + r), with the annual growth rate r written as a fraction. Derived. [Try the rate control](topic:scale).
