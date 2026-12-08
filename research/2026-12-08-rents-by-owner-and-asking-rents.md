# Rents by owner group: Zensus 2022 against asking rents and landlord reports

As of 8 Dec 2026. Two questions about chart 2 of the view „Trend“ (`pipeline/use_cases/ownership_history/README.md`):

1. The Zensus mean rents per owner group (7.07 to 12.75 €/m²) look low next to the flats on offer today. Why?
2. Does the order „Genossenschaften und öffentliche Hand sind am günstigsten“ hold with newer sources, and for new
   contracts too?

Labels: [belegt] = printed in the source; [eigene Auswertung] = counted by us; [unsicher]; [offen].

Numbers from files in `sources/` and `research/results/` were checked again for this finding. Numbers of web pages
were read on 8 Dec 2026 by a research run; the URL stands next to each.

## Answer

- The Zensus counts the net cold rent of all current tenancies on 15 May 2022, old contracts included. Asking rents
  in 2026 lie at about 17.8 to 17.9 €/m², about 70 % above the Zensus mean of 10.58 €/m². [belegt; gap eigene
  Auswertung]
- A small, furnished flat, newly let and quoted warm, costs about three times the Zensus mean per m². The gap comes
  from five things together: new contract against all contracts, listing against contract, small flat, furnished or
  temporary, warm against cold.
- The order of the owner groups holds for current tenancies in every newer source. For new contracts it holds for
  public landlords. For cooperatives it is weakly supported. The gap between public and private landlords grows
  with new contracts.
- Exception: first lettings of new or renovated public flats cost 15 to 17 €/m². „Am günstigsten“ does not hold for
  every new public flat.

## 1. Why the Zensus rents look low

### What each number measures

| Number | €/m² | What it measures | Source |
|---|---:|---|---|
| Zensus 2022, mean | 10.58 | net cold rent of all rented dwellings, 15 May 2022, social housing included | `sources/zensus/Zensus2022_4000W-0006_Frankfurt.csv` [belegt] |
| Zensus 2022, median | about 9.8 | same, interpolated in the class 9 to 10 €/m² | `sources/zensus/Zensus2022_4000W-2027_Frankfurt.csv` [eigene Auswertung] |
| Mietspiegel 2026, older contracts with a rise | 10.11 | free-financed flats, rents set in the last 6 years, 1 Jul 2025 | `research/2026-10-31-real-rents.md` [belegt] |
| Mietspiegel 2026, new contracts | 13.95 | same | `research/2026-10-31-real-rents.md` [belegt] |
| Mietenmonitor of the city, median | 16.82 | over 2,000 online listings, unfurnished only, January 2025 | hessenschau, 13 Feb 2025, https://www.hessenschau.de/wirtschaft/mieten-in-frankfurt-ueber-40-prozent-der-angebote-illegal-teuer--v1,wohnungen-inserate-frankfurt-100.html [belegt] |
| empirica (VALUE), median | 17.79 | asking rent, Q1 2026 | DGB paper, June 2026, https://www.dgb.de/fileadmin/download_center/Studien/Paper_Mietenentwicklung_DE_DGB_03.pdf [belegt] |
| GREIX, mean | 17.8 | asking rent, hedonic index, Q2 2026; new buildings 20.6 | press release 22 Jul 2026, https://idw-online.de/de/news874927 [belegt] |
| GREIX, mean | 17.9 | Q3 2026 | only a report about the release, https://finchannel.com/german-rents-rise-again-as-existing-apartments-lead-gains/138183/world-2/europe/2026/10/ [unsicher] |
| ImmoScout24 WohnBarometer | 15.21 | model flat of 70 m², existing building, Q3 2026; new building 19.10 | https://www.immobilienscout24.de/unternehmen/news-medien/news/default-title/die-stadt-zieht-mietnachfrage-in-metropolen-und-grossstaedten-steigt-deutlich-die-mieten-bleiben-stabil/ [belegt] |

Immowelt (17.12 €/m²) answered with 403 and stays unchecked. JLL, F+B and CBRE publish no Frankfurt value for 2026.
[offen]

### Small flats cost more per m²

Zensus 2022, table 4000W-0008, Frankfurt, mean net cold rent per m² by floor area [belegt]:

| Floor area | €/m² |
|---|---:|
| under 30 m² | 17.18 |
| 30 to 39 m² | 12.84 |
| 40 to 49 m² | 10.21 |
| 50 to 59 m² | 10.03 |
| 60 to 69 m² | 9.66 |
| 70 to 79 m² | 9.18 |
| 100 to 109 m² | 10.82 |
| 180 m² and more | 12.35 |
| all | 10.58 |

- The table is not in `sources/`. Fetched on 8 Dec 2026 from
  `https://ergebnisse.zensus2022.de/proxy/api/rest/tables/4000W-0008/data/4000W%20GEOGM4%20STAG%20WHG012%20WHGFL2`,
  Frankfurt = `064120000000`.
- A listings aggregator without a published method gives 33.57 €/m² for 20 to 29 m² and 24.96 €/m² for 30 to 39 m²
  in 2026 (all sizes 18.15). Use it only as an order of size.
  https://www.miete-aktuell.de/mietspiegel/Frankfurt-am-Main/Frankfurt-am-Main/ [unsicher]

### Furnished and temporary flats

- Almost 30 % of the online listings in Frankfurt are furnished (Amt für Wohnungswesen, quoted by hessenschau,
  24 Sep 2026, https://www.hessenschau.de/politik/moebliertes-wohnen-in-frankfurt-immer-teurer---stadt-will-neue-regeln-v1,frankfurt-moebliertes-wohnen-100.html).
  [belegt]
- For the same flat, furniture adds about 18 % and a temporary contract about 33 % (IW-Kurzbericht 9/2026, hedonic
  model, the seven biggest cities,
  https://www.iwkoeln.de/fileadmin/user_upload/Studien/Kurzberichte/PDF/2026/IW-Kurzbericht_2026-M%C3%B6blierte-Wohnungen.pdf).
  [belegt]
- The Mietpreisbremse does not apply to temporary use, and the Mietspiegel 2026 does not cover such contracts.
  [belegt, sources as above]

### Service charges

- Mietspiegel 2026, documentation, table 10: all 18 items together at most 3.27 €/m², heating and hot water 1.10.
  `sources/frankfurt/offices/64_S1_Frankfurter_Mietspiegel_2026_Dokumentation.pdf`, p. 39. [belegt; sum eigene
  Auswertung]
- Bundesagentur für Arbeit, costs of housing in Grundsicherung, Frankfurt, June 2025: 2.72 + 1.39 = 4.11 €/m².
  `sources/arbeitsagentur/`. [belegt]
- Rule of thumb: 3 to 4 €/m² for a normal flat. Furnished flats often charge a flat rate with power and internet.
  [eigene Auswertung]

### A sample of listings

41 whole flats on Kleinanzeigen and WG-Gesucht, read on 8 Dec 2026. ImmoScout24 (401) and Immowelt (403) refused the
requests. No names of landlords are recorded here. [eigene Auswertung]

| Group | n | Median €/m² |
|---|---:|---:|
| warm, all | 41 | 34.26 |
| cold, all with a cold rent | 17 | 23.68 |
| warm, under 40 m² | 31 | 36.33 |
| warm, 40 m² and more | 10 | 27.73 |
| service charges (warm minus cold) | 17 | 4.72 |

- 31 of 41 are smaller than 40 m². 29 of 41 are furnished or offered through a platform for furnished flats.
- The sample is biased. It holds only vacant flats. Small and furnished flats dominate. Cooperatives and the ABG let
  through waiting lists and hardly appear. It shows what a person sees on a search today, not a statistic.

### Five causes, one after the other

Illustration only, the factors are not independent [eigene Auswertung]:

| Step | €/m² |
|---|---:|
| Zensus 2022, all contracts, cold | 10.58 |
| Mietspiegel 2026, new contracts, cold | 13.95 |
| GREIX Q3 2026, asking rent, cold | 17.9 |
| × small flat 30 to 39 m² (24.96 ÷ 18.15 = 1.375, aggregator) | 24.6 |
| × furnished, +18 % (IW) | 29.0 |
| + service charges of a small furnished flat, about 4.5 | about 33.5 warm |

- 6.3 % of the rented dwellings cost 18 €/m² cold or more in 2022. 1.2 % cost 25 €/m² or more.
  `sources/zensus/Zensus2022_4000W-2027_Frankfurt.csv`, row „Insgesamt“, rent-free dwellings in the denominator.
  [eigene Auswertung]

## 2. Does the order of the owner groups hold?

### Current tenancies: what the landlords report

| Landlord | €/m² | As of | Area and definition | Source |
|---|---:|---|---|---|
| Cooperatives of the Kooperation Frankfurt (10) | 7.55 | mostly 31 Dec 2025 | weighted by dwellings (12,471), range 5.52 to 9.11 | https://www.kooperation-frankfurt.de/kooperationspartner/ [belegt; weighting eigene Auswertung] |
| ABG Frankfurt Holding | 9.20 | 2024 | free-financed flats only, net cold | Geschäftsbericht 2024, p. 23, https://www.abg.de/wp-content/uploads/ABG-GB2024_web_DS.pdf [belegt] |
| ABG | 8.50 to 8.70 | 2020 to 2022 | free-financed | Magistrat, F 1439/2023 [belegt] |
| Nassauische Heimstätte | 7.66 | Dec 2025 | target rent, whole of Hessen | quarterly report 4/2025, https://www.nhw.de/fileadmin/user_upload/10-downloads/04-quartalsberichte/NHW-QB-2504.pdf [belegt] |
| Vonovia | 10.10 | 31 Dec 2025 | Rhein-Main region, with Deutsche Wohnen, in-place rent | Geschäftsbericht 2025, p. 162, https://report.vonovia.com/2025/q4/app/uploads/Vonovia_SE-Geschaeftsbericht_2025_Konzernlagebericht.pdf [belegt] |
| Deutsche Wohnen | 10.59 | 31 Dec 2025 | Rhine Main area | Annual Report 2025, PDF p. 52, https://ir.deutsche-wohnen.com/media/document/99f3d7fd-4da7-42e2-92c9-e07c3011557e/assets/DEUTSCHE_WOHNEN_SE_Annual_Report_2025.pdf [belegt] |
| GWH | 8.91 | 2025 | whole group (48,182 dwellings, several Länder) | Geschäfts- und Nachhaltigkeitsbericht 2025, https://cms.gwh.de/fileadmin/GWH/Geschaeftsbericht/GWH-Geschaefts-Nachhaltigkeitsbericht-2025.pdf [belegt] |

- No landlord reports Frankfurt alone. GWH and NH report areas with cheaper towns. [offen]
- No landlord publishes rents of new lettings. [offen]
- Cooperative rents rise fast: VBS 7.65 (end of 2024, `sources/companies/Kooperation_Frankfurt_vbs.html`) to 8.05
  (end of 2025). [belegt]

### New contracts

Survey „Leben in Frankfurt 2025“, median net cold rent per m² by years in the flat,
`research/results/Einzeldatensatz_Miete_Vermieter_Belegung.txt` [eigene Auswertung; class midpoints, rents from
1,400 € capped]:

| Landlord | under 5 years | 5 to 15 years | 15 years and more |
|---|---:|---:|---:|
| public (ABG, NH, Bund) | 11.82 (n = 279) | 10.00 | 8.82 |
| other, cooperatives included | 13.53 (n = 212) | 11.33 | 10.00 |
| private persons | 14.71 (n = 1,096) | 12.86 | 10.00 |
| private companies | 15.45 (n = 333) | 13.08 | 10.00 |

- The gap between public landlords and private companies is 1.18 € after 15 years and 3.63 € under 5 years.
  [eigene Auswertung]
- Amt für Wohnungswesen, analysis of the Mietspiegel sample 2026: of 1,197 new contracts since June 2019 within the
  Mietpreisbremse, more than 10 % above the comparable rent lay 88.2 % of private landlords, 86.0 % of other
  companies, 49.6 % of public companies and 21.4 % of cooperatives. The office warns that the cooperative shares rest
  on small numbers. `sources/frankfurt/offices/64_S1_Frankfurter_Mietspiegel_2026_Mietenstruktur_PM_Anhang.pdf`,
  p. 2. [belegt]
- This analysis measures each rent against the comparable rent of its own flat. It therefore partly controls for
  location, age and equipment. It is the strongest Frankfurt source for new contracts.
- Berlin shows the same pattern: the Land companies let new contracts at 9.31 €/m², the asking rent of the city is
  15.78 €/m² (report on the cooperation agreement 2025, 7 Sep 2026,
  https://www.berlin.de/sen/bauen/_assets/neubau/20260907_koopv_bericht-2025.pdf). [belegt]

### First lettings of public flats

- ABG, free-financed new building Sandelmühle: about 16.90 €/m², October 2025 (press release ABG, 26 Aug 2025). [belegt]
- ABG, Gellertsiedlung after renovation: about 15 €/m² for new tenants, 13 €/m² for returning tenants (F 3784/2026,
  B 191/2026). [belegt]
- Both lie above the mean of new contracts in the Mietspiegel 2026 (13.95 €/m²).

## Traps

- Subsidised flats: about 24 % of the ABG flats are price-bound (Geschäftsbericht 2024). Part of the low public rent
  is social housing.
- Age, location and length of tenancy: cooperatives and the ABG own many estates of the 1920s to 1960s at the edge
  of the city, with long tenancies. The Zensus comparison controls for none of this.
- Self-reported class: GWH (owned by Helaba) probably sits with the private housing companies. [unsicher] See
  `research/2026-10-14-who-are-the-private-companies.md`.
- „Öffentlich“ 8.06 € is our weighted mean of Kommune (7.88) and Bund oder Land (10.41).
- Mean and median: the Zensus and the companies give means, the survey gives medians. Do not mix them.
- Asking rents cannot compare landlords: cooperatives and housing companies hardly use the portals
  (Wohnungsmarktbericht 2019/2020, PDF p. 58).
- Contradiction: the ABG says it does not exceed the comparable rent on new lettings (F 3744/2026). The office finds
  49.6 % of new public contracts more than 10 % above it. The class also holds NH and Bund. [offen]

## Open

- Mean rents per landlord from the Mietspiegel sample 2026, split into new and older contracts: only the Amt für
  Wohnungswesen has them.
- ABG Geschäftsbericht 2025 and a mean over all ABG flats, free-financed and subsidised.
- Whether table 4000W-0008 should go into `sources/zensus/`.
