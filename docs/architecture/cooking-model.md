---
title: Building the cooking model
description: How ingest turns the Food Dataset and the food tables into the model that says what cooking does to a food, and where its limits come from.
reviewed: true
---

# Building the cooking model

The cooking model answers one question: given a raw food and a cooking method, what are its values
once cooked? `ingest` builds it from [the data sources](./data-sources.md), and `ml` serves it to
the Nutrition API.

```mermaid
flowchart TB
  redis[("Redis<br/>Food Dataset")] --> studies["Studies<br/>foods known raw and cooked"]
  pg[("PostgreSQL<br/>food tables")] --> studies
  studies --> estimate["Estimate<br/>for the other foods"]
  studies --> model["model.joblib"]
  estimate --> model
  model --> ml["ml"]
  ml --> api["api"]
```

## What cooking changes

- **The weight.** The [yield](../glossary.md#yield) is the cooked weight divided by the raw weight:
  meat loses water, rice takes it in.
- **The fat.** Part of it melts away, on the grill for example. Energy follows.
- **Vitamins and minerals.** A [retention factor](../glossary.md#retention-factor) gives the share
  that survives.
- **What goes into the water.** Fresh vegetables that are boiled or steamed also lose part of their
  protein, carbohydrates and fibre.

## The steps

1. **Studies.** When a food table describes the same food raw and cooked, `ingest` compares the two
   entries: that is a study. It shows how much weight and fat the food loses. Entries that cannot be
   the same food are left out, for instance when the cooked one was breaded. Yields and retention
   factors measured by someone and written in the Food Dataset are used as they are.
2. **Estimate.** A food nobody studied takes the usual values of its food group for this method,
   adjusted to its composition by a small XGBoost model. This needs at least eight studied foods in
   the group. Otherwise a similar method is used, and if there is none, the food is answered
   unchanged, with a low confidence.
3. **Weighing.** One study is not the truth, so a studied food is answered between its studies and
   the estimate of its group. The more studies it has, the more they count.
4. **Benchmark.** Every run sets foods aside, answers them as if nobody had studied them, and
   compares the answers with the tables. The figures are in the job log and in the model file.
5. **Result.** The run writes one file, `model.joblib`, which `ml` loads when it starts. The Food
   Dataset site shows the answers for each food, marked as studied or estimated.

The published model and its search index are in the
[latest release of `ingest`](https://github.com/pocket-nutrition/ingest/releases/latest), so a
self-hosted server does not have to train: see
[Run the Nutrition API](../self-hosting/run-the-api.md).

## When a value looks wrong

| You see | Look at |
| --- | --- |
| A wrong cooked weight | The food's yield in the Food Dataset, otherwise the raw and cooked entries linked to it |
| A vitamin or mineral that does not drop when cooked | The retention factors: none for this food, and none usual in its food group |
| A cooked food answered like the raw one | Its food group, too little studied for this cooking method |

[Improve the Food Dataset](../contribute/food-dataset.md) explains how to propose a fix.

## Limits

- **Few studies.** Fewer than 400 foods have one. The others are estimated.
- **The tables disagree.** Two tables that describe the same cooked food typically differ by about
  12% on energy. The model cannot be more precise than its sources.
- **Fat added in the pan is not included.** Add the oil or butter as an ingredient of its own.
- **Five cooking methods:** boiled, steamed, grilled, roasted and fried. Cooking time is not used.
