# renimarisca/makefun-national-stats-2

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/renimarisca/makefun-national-stats-2/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/renimarisca/makefun-national-stats-2/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Japan in Numbers** — a locked 1280×800 statistical terminal for Japan: six KPI
sparklines, a 47-prefecture tile cartogram with a working metric toggle and a
pre-selected Tokyo inspector, a 2025-vs-2050 age pyramid, a 1995–2024 macro
trajectory, trade structure, and an OECD vitals scorecard. Every figure carries
its source and year: population and age structure from the Statistics Bureau of
Japan (Population Estimates, 1 Oct 2024), macro/trade/tourism from calendar
2024, energy from FY2023, prefectural fertility from 2023, income from FY2021.
One self-contained page (`app/index.html`), inline data, no network, no
framework, no animation — it renders fully at t=0.

## Run it

```sh
# serve the site locally
npx serve app
# or: python3 -m http.server --directory app 8080

# hand in (writes dossier.json next to the copied app/ + screenshots/)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
