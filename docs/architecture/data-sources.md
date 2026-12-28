---
title: Where the data comes from
description: The Food Dataset, the public food tables and Open Food Facts, where each is kept, and which component does what.
reviewed: true
---

# Where the data comes from

Two sources feed Pocket Nutrition. The **Food Dataset** is curated by the community, and the
**public food tables** are published by food agencies. Each lands in its own store, from which
[the cooking model](./cooking-model.md) is trained and [the search index](./search-index.md) is
built.

```mermaid
flowchart TB
  dataset["Food Dataset<br/>YAML files in Git"] --> community["community"]
  community --> redis[("Redis")]
  tables["Public food tables<br/>Ciqual, McCance and Widdowson,<br/>USDA, BLS, EFSA national tables,<br/>Open Food Facts"] --> data["data"]
  data --> pg[("PostgreSQL")]
  redis --> ingest["ingest<br/>model and index"]
  pg --> ingest
```

## The Food Dataset

The Food Dataset is a Git repository of YAML files,
[pocket-nutrition/knowledge](https://github.com/pocket-nutrition/knowledge):

| Folder | One file per | Order of magnitude |
| --- | --- | --- |
| `ingredients/` | Ingredient: names in each language, food group, portions, density, units | Thousands |
| `source_mappings/` | Entry of a public food table, with the ingredient it describes and a confidence | Tens of thousands |
| `cooking_relationships/` | Ingredient and cooking method: its yield when someone measured it, its retention factors | Over a thousand |
| `recipes/` | Recipe: ingredients with their weights and cooking methods | A handful |

Training reads the whole Food Dataset from Redis, and `community` keeps that Redis filled: when it
starts, it downloads the repository and loads every file into it. The Food Dataset site reads the
same copy. Redis holds nothing but this copy, so it needs no backup: a restart rebuilds it.

## The public food tables

`data` downloads one table per run and loads it into PostgreSQL:

| Loader | Source | Version |
| --- | --- | --- |
| `ciqual` | Ciqual, by ANSES (France) | 2025 |
| `mccance` | McCance and Widdowson's Composition of Foods (UK) | 2021 integrated dataset |
| `usda_foundation` | USDA FoodData Central, Foundation Foods | October 2024 |
| `usda_sr` | USDA SR Legacy | April 2018 |
| `bls` | Bundeslebensmittelschlüssel (BLS), by the Max Rubner-Institut (Germany), CC BY 4.0 | 4.0 (December 2025) |
| `efsa_fcdb` | EFSA EU Food Composition Database: the national tables of Denmark, Finland, Iceland, Italy, the Netherlands, Norway and Sweden, read from a copy shipped with `data` | 2026 export |
| `usda_cooking_yields` | USDA Cooking Yields for Meat and Poultry | Release 2 |
| `off` | Open Food Facts, packaged products | Latest export |

The food tables give the reference values the model trains on. Open Food Facts products are not
trained on: they go straight into the search index. Impossible values, such as 250 g of fat per 100 g,
are left out when they are loaded.

`data` also loads the EFSA reference intakes, which have nothing to do with this chain: see
[Daily targets](./daily-targets.md).

## Credits and licences

The values Pocket Nutrition gives are not copies of these tables. It selects rows, combines those that
describe the same food, converts units, and computes cooked values. Some values stay identical to
those of a table. None of these organisations endorses Pocket Nutrition.

### Food tables

| Table | Credit | Licence |
| --- | --- | --- |
| Ciqual 2025, France | Anses, [Ciqual French food composition table](https://ciqual.anses.fr) | [Licence Ouverte / Open Licence](https://www.etalab.gouv.fr/licence-ouverte-open-licence/) |
| CoFID 2021, United Kingdom | [McCance and Widdowson's Composition of Foods Integrated Dataset](https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid). Contains public sector information licensed under the Open Government Licence v3.0. | [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/) |
| FoodData Central, United States | U.S. Department of Agriculture, Agricultural Research Service, [FoodData Central](https://fdc.nal.usda.gov) | Public domain |
| BLS 4.0, Germany | Max Rubner-Institut (2025), [Bundeslebensmittelschlüssel (BLS)](https://www.blsdb.de), Version 4.0, Karlsruhe, DOI [10.25826/Data20251217-134202-0](https://doi.org/10.25826/Data20251217-134202-0) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| NEVO 2025, Netherlands | [Dutch Food Composition Database](https://www.rivm.nl/en/dutch-food-composition-database), NEVO-online version 2025/9.0, National Institute for Public Health and the Environment (RIVM) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Matvaretabellen 2026, Norway | [Matvaretabellen 2026](https://www.matvaretabellen.no/en/), Norwegian Food Safety Authority | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Food database, version 2025-10-29, Sweden | [Swedish Food Agency](https://www.livsmedelsverket.se/en/about-us/open-data/food-composition-data/) (Livsmedelsverket) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Frida 5.4, Denmark | National Food Institute, Technical University of Denmark (DTU), [Frida](https://frida.fooddata.dk) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Danish energy values | Poulsen, Langwagen and Jakobsen (2026), *The Danish Food Composition Database, version 6.1*, Technical University of Denmark, DOI [10.11583/DTU.32312844](https://doi.org/10.11583/DTU.32312844) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Fineli 2025, Finland | Finnish Institute for Health and Welfare (THL), [Fineli](https://fineli.fi/fineli/en/index) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| ÍSGEM 5.0, Iceland | Matís, [Icelandic Food Composition Database](https://matis.is/naeringargildi-matvaela-isgem/) | Publication allowed if the source is cited |
| CREA 2024, Italy | CREA Centro di ricerca Alimenti e Nutrizione, [Italian food composition tables](https://www.alimentinutrizione.it) | Reuse allowed if the source is cited |

The tables from the Netherlands to Italy were read from the
[EU Food Composition Database](https://www.efsa.europa.eu/en/microstrategy/food-composition-data-2026)
2026 of the European Food Safety Authority (EFSA), except the Danish energy values.

### Everything else

| Data | Credit | Licence |
| --- | --- | --- |
| Packaged products | [Open Food Facts](https://world.openfoodfacts.org) | [ODbL](https://opendatacommons.org/licenses/odbl/1-0/); photos under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Weight change factors | © Commonwealth of Australia and Food Standards Australia New Zealand, [Nutrition Panel Calculator](https://www.foodstandards.gov.au/business/labelling/nutrition-panel-calculator) 2026 | Terms of use of the calculator |
| Cooking yields | U.S. Department of Agriculture: Table of Cooking Yields for Meat and Poultry, Release 2, and Agriculture Handbook No. 102 (1975) | Public domain |
| Reference intakes | European Food Safety Authority (EFSA), [DRV Finder](https://multimedia.efsa.europa.eu/drvs/index.htm) | Reuse allowed with EFSA acknowledged |

## Who does what

| Component | Responsible for | Reads | Writes |
| --- | --- | --- | --- |
| `community` | Serving the Food Dataset | The Food Dataset, and PostgreSQL for its site | Redis |
| `data` | Loading the public food tables | Public food tables | PostgreSQL source tables |
| `ingest` | Training the model and building the search index | Redis, PostgreSQL source tables | Training pairs, model file, search index |
| `api` | Answering nutrition requests | Search index, PostgreSQL | Its own tables: feedback and votes |
| `ml` | Predicting the effect of cooking | Model file | Nothing |

Everything a job writes is rebuilt from what it reads, so a wrong value is fixed in the Food
Dataset, and the next training picks it up. For example:

- **A yogurt shows the values of a cheese:** its link points to the wrong entry of a food table.
- **Grilled chicken weighs too much:** its yield for grilling is off.

## When each job runs

- **`community`** loads the Food Dataset at every start, and on reload.
- **`data`** runs once when you install, then whenever a source publishes a new release.
- **`ingest`** runs after the Food Dataset or a table changes.

[Set up a training bench](../self-hosting/training-bench.md) gives the commands.

## Invariants

- **Identifiers are ASCII slugs**, such as `chicken_breast`, made by the same function in the
  training pipeline and in the API.
- **The list of nutrients is fixed.** The same one runs through the loaders, the training pairs, the
  model, the index and the API.
