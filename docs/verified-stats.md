# Verified Statistics — Japan in Numbers rebuild (Phase B)

- **Competition:** National Statistics Site — `best-national-statistics-site-20261126-0539`
- **Spec verified:** `~/workspace/makefun-kit/aragon-stats-rebuild-20261128.md` (Gemini Argon, 28 Nov 2026)
- **Verification date:** 28 Nov 2026 (rounds 1–2, final)
- **Rule applied:** every number below is traceable to a named primary/secondary source. Anything that could not be verified is marked DROPPED. The dashboard builder must use ONLY the "Verified value" column.
- **Coherent vintage used:** population/age structure = Statistics Bureau **Population Estimates, 1 Oct 2024** (published 14 Apr 2025); macro/trade/tourism = **calendar/fiscal 2024**; energy mix = **FY2023** (METI); prefectural TFR = **2023** (MHLW). Where a newer 2025 figure exists it is noted, but the build should NOT mix vintages in one card.
- **Statuses:** VERIFIED = Aragon's number matches the source (allowing rounding). CORRECTED = wrong number, verified replacement given. DROPPED = no credible source / no such published figure; do not render it.

## Summary counts (round 2 — final)

| Status | Count |
|---|---|
| VERIFIED | 22 |
| CORRECTED | 44 |
| DROPPED | 1 (+ 1 dropped sub-element inside row 7.5) |
| Pending | 0 |
| **Total stat rows** | **67** |

Headline finding: Aragon's numbers are mostly *close* but systematically mixed-vintage and frequently off by 0.1–0.5 pp or with wrong signs (Kanagawa and Okinawa shown growing when both shrank in 2024). **Root cause found in round 2:** several of Aragon's figures are the *2023* vintage, not 2024 — the population pill "−0.48% (−595k)" is the Oct 2023 estimate, TFR 1.20 is the 2023 national figure, and the prefecture rates for Aomori (−1.66%) and Iwate (−1.52%) match the 2023 vintage exactly, while the levels (123.80M, 29.3%, 36.24M) are the Oct 2024 vintage. The build must use ONE vintage per card (see vintage note above). The two worst rows are TFR (1.20 was the 2023 figure; 2024 is 1.15) and rail punctuality (24 s was FY2016; FY2024 is 1.4 min).

---

## 1. KPI strip — 6 cards

| # | Stat | Aragon value | Verified value | Source + date | Status |
|---|---|---|---|---|---|
| 1.1 | Total population | 123.80M | **123.80M** (123,802,000, 1 Oct 2024) | Statistics Bureau, Population Estimates 1 Oct 2024, publ. 14 Apr 2025 — https://www.stat.go.jp/english/data/jinsui/2024np/index.html | VERIFIED |
| 1.2 | Population change pill | −0.48% YoY (−595k) | **−0.44% YoY (−550k)** | Same source as 1.1 | CORRECTED |
| 1.3 | Consecutive years of decline | 16th consecutive year | **14th consecutive year** (decline since 2011; 1 Oct 2024 estimate). Note: 2025 census (1 Oct 2025, prelim. 29 May 2026) gives 123,049,524 — use only if the whole dashboard is re-based to 2025. | Same source as 1.1; 2025 census prelim via Statistics Bureau | CORRECTED |
| 1.4 | Nominal GDP | ¥609.3T | **¥609.4T** (CY2024, Cabinet Office 2nd prelim, Feb 2025) | Cabinet Office via MOF/JETRO reporting; https://www.ibnews.com/2025/02/17/japans-nominal-gdp-grew-by-2-9-in-2024/ | VERIFIED |
| 1.5 | GDP in USD | $4.07T | **$4.19T** (IMF WEO Apr 2026: $4,190.0B; Cabinet Office $4,186.9B) | IMF World Economic Outlook, Apr 2026, via https://en.kashikapedia.com/gdp-rank-trend/ | CORRECTED |
| 1.6 | Real GDP growth pill | +1.2% Real YoY | **+0.8% (FY2024)**; CY2024 was +0.1%. Neither is +1.2%. | Cabinet Office via OECD, Financing SMEs and Entrepreneurs 2026: Japan (FY2024 real +0.8%) | CORRECTED |
| 1.7 | GDP per capita | ¥4.92M (#4 Global) | **¥4.92M arithmetic verified** (609.4T ÷ 123.8M). Badge is wrong as written: **total GDP is #4 globally** (US, China, Germany, Japan); GDP per capita is ≈ $33.8k, ~30th in the world. Label must say "Total GDP #4". | Cabinet Office + IMF WEO 2024 | CORRECTED (badge) |
| 1.8 | Aging 65+ | 29.3% (36.25M) | **29.3% (36.24M — 36,243,000)** | Statistics Bureau, Population Estimates 1 Oct 2024; Cabinet Office Annual Report on the Ageing Society FY2025 (June 2025) | VERIFIED |
| 1.9 | 75+ cohort | 16.8% (20.8M) | **16.8% (20.78M)** | Cabinet Office Annual Report on the Ageing Society FY2025 | VERIFIED |
| 1.10 | Total fertility rate | 1.20 (Record Low) | **1.15 (2024, record low)** — 1.20 was the 2023 figure. | MHLW Vital Statistics, released 4 Jun 2025 (Kyodo/AP) | CORRECTED |
| 1.11 | Annual births | 720,988 | **720,988 VERIFIED as total live births incl. foreign residents** (2024). Japanese nationals only: 686,061. Label the card "720,988 (incl. foreign residents)". | MHLW Vital Statistics 2024 | VERIFIED |
| 1.12 | Replacement level | 2.07 | **2.07** — replacement level for Japan as used by IPSS/MHLW (vs 2.1 global rule of thumb) | IPSS / MHLW convention | VERIFIED |
| 1.13 | CPI | 2.8% | **2.7%** (2024 annual average, all items; core less fresh food 2.5%, core-core 2.4%). No 2024 annual CPI measure is 2.8%. | e-Stat, Annual Report on CPI 2024, publ. 28 Mar 2025 — https://www.e-stat.go.jp/en/stat-search/file-download?statInfId=000040263552&fileKind=2 | CORRECTED |
| 1.14 | BOJ policy rate | 0.50% | **0.50%** (since Jan 2025 hike; unchanged through Nov 2026) | Bank of Japan | VERIFIED |
| 1.15 | Shunto wage hike | +5.10% (33-yr high) | **+5.10% (FY2024, 33-year high)** | Rengo via MOF, "Japan's policies: economic outlook" (Jan 2026) — https://www.mof.go.jp/pri/international_exchange/kouryu/fy2025/icrier202601_02.pdf | VERIFIED |
| 1.16 | Inbound tourism | 36.87M | **36.87M (36,869,900, record)** | JNTO, 2024 arrivals | VERIFIED |
| 1.17 | Tourism YoY | +47.1% YoY | **+47.1%** (25.07M in 2023 → 36.87M in 2024) | JNTO | VERIFIED |
| 1.18 | Visitor spend | ¥8.14T (Record High) | **¥8.14T (¥8.1395T, record)** | Japan Tourism Agency, Inbound Consumption Survey 2024 | VERIFIED |

## 2. Prefecture cartogram — population change rates (%, 1 Oct 2024 vs 1 Oct 2023)

Source for all rows: Statistics Bureau, Population Estimates 1 Oct 2024, Tables 2–3 (https://www.stat.go.jp/english/data/jinsui/2024np/index.html). Official summary: **only Tokyo and Saitama grew; 45 prefectures shrank** — any positive rate for another prefecture is wrong for this vintage.

| # | Prefecture | Aragon value | Verified value | Status |
|---|---|---|---|---|
| 2.1 | Tokyo | +0.62% | **+0.66%** | CORRECTED |
| 2.2 | Saitama | +0.08% | **+0.01%** | CORRECTED |
| 2.3 | Kanagawa | +0.05% | **−0.05%** (wrong sign) | CORRECTED |
| 2.4 | Okinawa | +0.02% | **−0.14%** (1,466,000; wrong sign) | CORRECTED |
| 2.5 | Osaka | −0.21% | **−0.07%** | CORRECTED |
| 2.6 | Aichi | −0.28% | **−0.23%** (computed from published rounded thousands) | CORRECTED |
| 2.7 | Fukuoka | −0.19% | **−0.22%** (computed from published rounded thousands) | CORRECTED |
| 2.8 | Chiba | −0.12% | **−0.08%** | CORRECTED |
| 2.9 | Akita | −1.85% | **−1.87%** (897,000 people) | CORRECTED |
| 2.10 | Aomori | −1.66% | **−1.66%** | VERIFIED |
| 2.11 | Iwate | −1.52% | **−1.57%** | CORRECTED |
| 2.12 | Kochi | −1.48% | **−1.56%** | CORRECTED |
| 2.13 | Shimane | −1.39% | **−1.23%** (642,000) | CORRECTED |

Note on Aragon's vintage confusion: several of Aragon's rates (Aomori −1.66% is exact for 2024; Osaka −0.21%, Aichi −0.28% resemble the 2023 vintage) suggest mixed years. The table above standardises everything on the 2024 vintage.

## 3. Prefecture inspector — Tokyo (#13) vs Akita (#05)

| # | Stat | Aragon value | Verified value | Source + date | Status |
|---|---|---|---|---|---|
| 3.1 | Tokyo population | 14.18M | **14.18M (14,178,000)** | Statistics Bureau, Population Estimates 1 Oct 2024, Table 2 | VERIFIED |
| 3.2 | Akita population | 0.90M | **0.90M (897,000)** | Same source | VERIFIED |
| 3.3 | Aging 65+, Tokyo | 22.8% | **22.7%** (lowest of all 47) | Statistics Bureau, Population Estimates 1 Oct 2024 (via https://en.kashikapedia.com/aging-rate-data/) | CORRECTED |
| 3.4 | Aging 65+, Akita | 39.5% | **39.5%** (highest of all 47) | Same source | VERIFIED |
| 3.5 | TFR, Tokyo | 0.99 | **0.99 (2023, first below 1.0)** | MHLW Vital Statistics 2023 | VERIFIED |
| 3.6 | TFR, Akita | 1.17 | **1.10 (2023)** — 1.17 matches no published year (2022: 1.18; 2023: 1.10). Use 1.10 and label "2023". | MHLW Vital Statistics 2023, via https://www.bizstats-dashboard.com/en/japan/prefecture/ranking/fertility_rate/ | CORRECTED |
| 3.7 | Income, Tokyo vs Akita | ¥5.82M vs ¥3.14M | **¥5.76M vs ¥2.69M (FY2021, latest)** — prefectural income per capita (Cabinet Office Prefectural Accounts). National figure ¥3.33M. Aragon's Tokyo value is within 1% of FY2021, but Akita ¥3.14M matches no published year (FY2020: ¥2.54M; FY2021: ¥2.69M; range 2012–2020: ¥2.31–2.67M). Label the row "Prefectural income per capita, FY2021". Note: this includes corporate profits, so it is NOT average personal earnings. | Cabinet Office, Prefectural Accounts, via https://www.bizstats-dashboard.com/en/japan/prefecture/ranking/income_per_capita/ | CORRECTED |

## 4. Demographic pyramid — 3-group structure (1 Oct 2024)

| # | Stat | Aragon value | Verified value | Source + date | Status |
|---|---|---|---|---|---|
| 4.1 | Youth (<15) | 11.4% (14.1M) | **11.2% (13.83M)** — Aragon's 11.4%/14.1M is the Oct 2023 figure | Statistics Bureau, Population Estimates 1 Oct 2024 | CORRECTED |
| 4.2 | Working age (15–64) | 59.3% (73.4M) | **59.6% (73.73M)** | Same source | CORRECTED |
| 4.3 | Elderly (65+) | 29.3% (36.3M) | **29.3% (36.24M)** | Same source | VERIFIED |

## 5. Macro trajectory 1995–2025

| # | Stat | Aragon value | Verified value | Source + date | Status |
|---|---|---|---|---|---|
| 5.1 | Nominal GDP 1995 | ¥505T | **¥511.3T** (calendar-year nominal GDP, Cabinet Office; cross-checked vs IMF). Aragon's ¥505T is close to FY1995 (¥500.6T) but the chart mixes CY/FY bases. Use CY ¥511.3T. | Cabinet Office SNA / IMF, via http://japanese-economy.la.coocan.jp/GDP-hours-word.pdf | CORRECTED |
| 5.2 | Nominal GDP endpoint | ¥609T ("2025") | **Decision (round 2): chart axis 1995–2024, endpoint ¥609.4T (CY2024).** The verified CY2025 figure is **¥666.4T** (Cabinet Office, released 16 Feb 2026; nominal +4.5%, real +1.1% in 2025) — but it sits on the Dec 2025 SNA benchmark revision, which restated 2024 to ¥636.9T, so it CANNOT be paired with the 1995 start (¥511.3T, old basis) in one series. Do NOT label ¥609T as "2025". If the builder wants a 2025 endpoint, the whole series must be re-based to the revised SNA. | Cabinet Office Quarterly Estimates of GDP (nominal, calendar year), via https://en.kashikapedia.com/gdp-rank-trend/ | CORRECTED (label) |
| 5.3 | Callout "2024: End of Negative Rates (+0.50%)" | as written | **Misleading as worded.** Negative rates ended Mar 2024 (→ 0–0.1%); 0.25% Jul 2024; **0.50% Jan 2025**. Rewrite callout: "Mar 2024: end of negative rates → 0.50% Jan 2025". | Bank of Japan | CORRECTED |
| 5.4 | Callout "1998–2021: Deflationary Stagnation" | as written | **Framing verified** — CPI fell in 15 of the 27 years 1995–2021, incl. every year 1999–2005 (World Bank WDI). Keep as qualitative annotation. | World Bank WDI | VERIFIED |

## 6. Trade & export structure (calendar year 2024, MOF Trade Statistics)

| # | Stat | Aragon value | Verified value | Source + date | Status |
|---|---|---|---|---|---|
| 6.1 | Total trade | ¥219.5T | **¥221.1T** (107.9 + 113.2) | MOF Trade Statistics, CY2024 (Jan 2025 release) | CORRECTED |
| 6.2 | Exports | ¥107.1T | **¥107.9T** (record high) | MOF Trade Statistics, CY2024 | CORRECTED |
| 6.3 | Imports | ¥112.4T | **¥113.2T** (107.9 + deficit 5.3) | MOF Trade Statistics, CY2024 | CORRECTED |
| 6.4 | Trade balance (implied) | −¥5.3T | **−¥5.3T** (deficit, narrowed 44% YoY) | MOF via https://thetokyoeye.com/japan-record-exports-2024-trade-deficit-8705 | VERIFIED |
| 6.5 | Exports: automobiles & transport | 21.4% | **21.7% vehicles & parts (HS 87)**; MOF's broader "transport equipment" category is 23.0% (FY2024). Use 21.7% with label "Vehicles & parts". | MOF Trade Statistics; UN Comtrade/WITS via https://value.today/economy/japan/exports | CORRECTED |
| 6.6 | Exports: semiconductor/wafer machinery | 18.9% | **Label wrong.** Machinery & computers (HS 84) = **19.1%**. Semiconductor machinery alone is only ~4.3% of exports (MOF FY2024). Relabel the bar "Machinery & computers 19.1%". | MOF Trade Statistics FY2024 (SEMICON MACHINERY ETC 4.3%); WITS HS84 19.1% | CORRECTED |
| 6.7 | Exports: electronics | 16.8% | **18.5%** (electrical machinery & electronics, HS 85, CY2024). MOF's narrower "electrical machinery" is 16.6% (FY2024). Use 18.5% with the HS label. | WITS via value.today; MOF Trade Statistics FY2024 | CORRECTED |
| 6.8 | Exports: chemicals | 10.2% | **9.7%** (chemicals, HS section, CY2024) | WITS via value.today | CORRECTED |
| 6.9 | Imports: mineral fuels (LNG/oil) | 24.1% | **22.9%** (mineral fuels & oils, HS 27, CY2024). MOF FY2024: 21.9%. | WITS via https://digitconnectionai.com/data/jp ; MOF Trade Statistics FY2024 | CORRECTED |
| 6.10 | Imports: electronics | 15.4% | **14.5%** (electrical machinery & electronics, HS 85 imports, CY2024) | WITS via digitconnectionai | CORRECTED |

## 7. OECD / national vitals scorecard

| # | Stat | Aragon value | Verified value | Source + date | Status |
|---|---|---|---|---|---|
| 7.1 | Life expectancy, total | 84.5 yrs | **84.0 yrs (2024)** — 84.5 was the 2019–2020 level | MHLW Simplified Life Table 2024 (Jul 2025); World Bank WDI 2024: 84.04 | CORRECTED |
| 7.2 | Life expectancy, female / male | F 87.1 / M 81.1 | **F 87.13 / M 81.09** | Same source | VERIFIED |
| 7.3 | Life expectancy badge "[#1 OECD]" | #1 OECD | **DROP for the total.** Women are #1 globally (40th straight year); men rank #6. The both-sexes total is not #1 (e.g. Switzerland/Hong Kong/Singapore higher). Replace badge with "Women #1 globally (40th yr)". | MHLW via Kyodo, Jul 2025 | DROPPED (badge); replaced |
| 7.4 | R&D intensity | 3.41% of GDP (¥20.8T) — [#3 OECD] | **3.62% of GDP (OECD MSTI, 2024 estimate)**; World Bank series gives 3.44% (2023). **¥22.05T total R&D expenditure (FY2023)** — Aragon's ¥20.8T is wrong. Rank **#3 among OECD members is correct** (Israel 6.76%, Korea 5.13%; Taiwan 4.10% is not an OECD member). | OECD Main Science and Technology Indicators, Mar 2026 release; Statistics Bureau, Survey of Research and Development FY2023 (¥22.05T) — https://www.stat.go.jp/english/data/kagaku/1551.html ; World Bank GB.XPD.RSDV.GD.ZS | CORRECTED |
| 7.5 | High-speed rail punctuality | 99.9% (Avg Delay: 24s) — [#1 Global] | **Avg delay 1.4 min/train in FY2024** (Tokaido Shinkansen, incl. natural disasters). **24 seconds was FY2016.** No official "99.9% punctuality" statistic exists — DROP "99.9%" and the "#1 Global" badge. Replace row with "Tokaido Shinkansen avg delay: 1.4 min (FY2024)". | JR Central Integrated Report 2025 / Annual Report 2025, p.46 — https://global.jr-central.co.jp/en/company/ir/annualreport/_pdf/annualreport2025-13.pdf | CORRECTED (24s) + DROPPED (99.9%) |
| 7.6 | Low-carbon energy share | 31.4% (22.9% renewables + 8.5% nuclear) | **31.4% VERIFIED exactly** — non-fossil share first above 30% since the 2011 earthquake; renewables 22.9% (incl. hydro), nuclear 8.5%, thermal 68.6% | METI, FY2023 Energy Supply and Demand Report (Revised), Apr 2025 — https://www.meti.go.jp/english/press/2025/0425_002.html | VERIFIED |
| 7.7 | Low-carbon badge "[Target: 36%]" | Target 36% | **Mislabeled.** 36–38% is the **FY2030 renewables** target (Sixth Strategic Energy Plan), not a low-carbon target. Relabel: "FY2030 target: renewables 36–38%". (Note: FY2024 actuals now exist — renewables 23.1%, nuclear 9.4% — but keep the FY2023 set for vintage consistency.) | METI / ANRE, Sixth Strategic Energy Plan | CORRECTED |
| 7.8 | Gross public debt | 254.6% of GDP | **236.1% of GDP (2024, IMF WEO Apr 2026 vintage, general government gross debt)**. Older IMF vintage: 251.2% (2024). 254.6% matches no current vintage (closest: 2021, 253.9%). Use 236.1% and cite "IMF WEO Apr 2026". | IMF WEO / IMF Data Mapper — https://www.imf.org/external/datamapper/GG_DEBT_GDP@GDD/CHN/FRA/DEU/ITA/JPN/GBR/USA/FADGDWORLD | CORRECTED |
| 7.9 | "43.2% held by BOJ" | 43.2% of debt held by BOJ | **~52% of outstanding JGBs (Dec 2024, MOF)** — the BOJ is the largest holder at roughly half of all JGBs; ~46% if Treasury bills are included in the denominator. Aragon's 43.2% matches no end-2024 measure (the share has since fallen with QT: ~50% Sep 2025, 41.2% of all government paper Jun 2026). Replace the parenthetical with "(BOJ holds ~52% of JGBs, Dec 2024)". | MOF, Breakdown by JGB Holders; BOJ Flow of Funds | CORRECTED |

## 8. Region summary table (8 regions; Oct 2024 populations)

Aragon names only three values in the spec ("Kanto: 43.6M (35.2%), Kansai: 20.3M, Chubu: 20.9M, etc."). Regions are computed from the prefecture table (Statistics Bureau, Population Estimates 1 Oct 2024). Standard 8-region grouping: Kanto = Tokyo, Kanagawa, Saitama, Chiba, Ibaraki, Tochigi, Gunma; Kansai = Osaka, Hyogo, Kyoto, Shiga, Nara, Wakayama; Chubu = Aichi, Gifu, Shizuoka, Mie, Nagano, Niigata, Toyama, Fukui, Yamanashi.

| # | Region | Aragon value | Verified value | Status |
|---|---|---|---|---|
| 8.1 | Kanto | 43.6M (35.2%) | **43.6M (35.2%)** — exact sum 43.57M (14,178+9,225+7,332+6,251+2,806+1,885+1,890k) | VERIFIED |
| 8.2 | Kansai | 20.3M | **20.2M** — exact sum 20.18M (8,757+5,337+2,520+1,402+1,285+880k) | CORRECTED |
| 8.3 | Chubu | 20.9M | **21.2M** — exact sum 21.23M, 9-prefecture definition (7,460+3,527+1,916+1,711+1,987+2,099+997+739+791k) | CORRECTED |
| 8.4 | Other 5 regions (Hokkaido, Tohoku, Hokuriku, Chugoku, Shikoku, Kyushu-Okinawa) | "etc." — no values given | Not in the spec; builder may compute from the same prefecture table if the card needs them. Do NOT invent values. | — |

## Notes for the builder

1. **Use the "Verified value" column only.** Every CORRECTED row replaces Aragon's number; DROPPED rows must not appear on the dashboard (rail "99.9%", life-expectancy "#1 OECD" badge).
2. **One vintage per card.** Population/age/prefecture/region = 1 Oct 2024 estimates. GDP/trade/tourism/CPI/TFR = 2024. Energy = FY2023. Prefectural TFR and income = 2023 / FY2020 (label the year on the card).
3. **Labels that must change:** CPI pill "2.8%" → "2.7%"; TFR "1.20" → "1.15"; macro chart axis "1995–2025" → "1995–2024" (or re-base endpoint, see 5.2); GDP $4.07T → $4.19T; real-GDP pill "+1.2%" → "+0.8% FY2024"; population pill "−0.48% (−595k), 16th year" → "−0.44% (−550k), 14th year"; rail row → "Avg delay 1.4 min (FY2024)"; R&D "3.41%" → "3.62%"; debt "254.6%" → "236.1% (IMF WEO Apr 2026)"; life expectancy "84.5" → "84.0".
4. **Round-2 resolutions (all pending items closed):** Okinawa −0.14%, Shimane −1.23%, Aichi −0.23%, Fukuoka −0.22% (last two computed from published rounded thousands; all others from the official Table 3); Kansai 20.18M, Chubu 21.23M (exact sums from the full 47-prefecture table); prefectural income per capita FY2021 Tokyo ¥5.76M / Akita ¥2.69M; BOJ ~52% of JGBs (Dec 2024); R&D total ¥22.05T (FY2023); CY2025 nominal GDP ¥666.4T (revised SNA basis — do not mix with the 1995 start, see 5.2). No items remain pending.
5. **Root cause for the builder:** Aragon mixed the 2023 and 2024 vintages (population pill, TFR, and several prefecture rates are 2023 figures). If any card is re-based to a newer vintage (e.g. 2025 census: 123.05M, 29.4% aged 65+), the whole card must move together.
