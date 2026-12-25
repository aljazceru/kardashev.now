---
updated: 2026-12-24
---
Software has started to do parts of the work that sets how fast new energy machines arrive: steering a plasma, proposing a material, forecasting the wind, reading a grid application. The best-documented case is a robot laboratory in California that made [36 of 57 materials](https://www.nature.com/articles/s41586-023-06734-w) it was asked for in 17 days. None of this has yet produced a watt that would not have come anyway. It shortens the loops between tries, and long loops are one reason fusion and new materials have been slow.

## What has been shown, and how firmly

| Task | Measured result | Where it stands |
|---|---|---|
| Steering a fusion plasma, Switzerland, 2022 | One network ran [all 19 magnet coils](https://www.nature.com/articles/s41586-021-04301-9) of the TCV machine | Peer-reviewed experiment |
| Avoiding a plasma instability, United States, 2026 | Saw a tearing mode coming [200 milliseconds ahead](https://sciencedaily.com/releases/2026/09/260903064215.htm) and steered around it | Peer-reviewed experiment, five test runs |
| Proposing crystals, 2023 | [381,000 new stable candidates](https://www.nature.com/articles/s41586-023-06735-9), of which 736 had been made by others | Computed list |
| Making powders by robot, 2023 | [36 of 57 targets](https://www.nature.com/articles/s41586-023-06734-w) in 17 days | Peer-reviewed, corrected in 2026 |
| Forecasting weather, Europe, 2025 | [Up to 20% better](https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ai-forecasts-become-operational) on some measures, about 1,000 times less energy per forecast | In daily use since 25 February 2025 |
| Reading grid applications, United States, 2026 | Flags documents for staff to check. [No measured time saving yet](https://www.pjm.com/-/media/DotCom/about-pjm/newsroom/2026-releases/20260429-over-800-new-generation-projects-seek-to-connect-under-pjms-reformed-process.pdf) | In use at PJM |

The bottom two rows touch running power systems today. The others belong to research.

## Fusion: fast hands on a fast fire

A plasma can go unstable within a few thousandths of a second. A person reacts in seconds. The American system, called PACMAN, repeats its whole cycle of measuring, predicting and adjusting in [about 20 milliseconds](https://sciencedaily.com/releases/2026/09/260903064215.htm). In five experiments on the DIII-D machine in San Diego it took over the heating, held the density at a target, and moved all six microwave heaters at once.

The tearing mode is the case that matters for a power plant. In a tearing mode the magnetic layers break and rejoin, heat leaks out, and the discharge can end in a violent stop. Ordinary controllers act only once it has begun. An [earlier experiment on the same machine](https://www.energy.gov/node/4847842) had shown that a trained network could steer clear of it. The new work puts several such networks under one roof, with fixed safety limits that no network can override. Its authors say the first model took months to install and the second took days.

A power plant would have to do this for months without a miss, on a machine that has not been built. That step is open. [Fusion programmes](entry:fusion-programmes) shows where the machines stand.

%% research: Three experiments in detail %%

## A correction worth knowing about

The robot laboratory, called A-Lab, first reported about 40 new materials. Other chemists questioned both the identification and the word "new". In January 2026 the journal published [a correction](https://www.nature.com/articles/s41586-025-09992-y). On re-checking, 36 of 40 claimed successes stood and four were unclear. The authors also wrote that the materials were new to their prediction system and "not necessarily new to science".

The lesson carries to every claim in this field. A list of candidates is a start. The work that follows (making it, proving what it is, testing it, making it by the tonne) is where most of the years go, and machines have sped up only the first part.

## Where it could add watts first

- **Weather forecasts.** The European forecast model gives [wind speed at turbine height and sunlight at the ground](https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ai-forecasts-become-operational). A better forecast lets a grid run fewer plants in reserve and refuse less wind and sun. In China, India and Australia [the refused power](entry:storage-as-generation-unlock) is already large.
- **Grid studies.** PJM, which serves 67 million people in the eastern United States, now sorts [811 projects and 220 GW](https://www.pjm.com/-/media/DotCom/about-pjm/newsroom/2026-releases/20260429-over-800-new-generation-projects-seek-to-connect-under-pjms-reformed-process.pdf) of applications with help from software made by Google's Tapestry. The operator plans one to two years for each round. If software cuts that, plants connect sooner.
- **Materials for hot, irradiated parts.** This is where a find would change a plant, and it is the hardest. A steel has to survive years of neutrons, and [no source of such neutrons exists yet](entry:enabling-materials-and-robotics) to test it fully.

## The other side of the ledger

The same technology is a large new customer for electricity. [Data centres](entry:ai-and-compute) used a steady 55 GW in 2025, and their use is growing far faster than demand as a whole. So far software has saved energy in single tasks, such as a weather forecast, and raised it in total. For the climb the second effect is not bad news. A customer with money who needs power soon is one of the strongest reasons to build.

## What to look for

A claim in this field is worth more when it comes with three things: a result on real hardware, a comparison with the old method, and a check by someone outside the team. The forecasting system shows the first two in public every day. For the next step, the signs would be a control network that runs a long pulse on a superconducting machine, a computer-proposed material in a licensed component, and a grid operator publishing how many months its new tools saved.

Teams that do this need two kinds of people in one room, those who know the plasma, the metal or the grid, and those who train the models.
