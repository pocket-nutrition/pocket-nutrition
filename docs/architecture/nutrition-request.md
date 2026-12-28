---
title: Life of a nutrition request
description: What happens between typing "chicken" in the app and seeing its nutrition, step by step.
reviewed: true
---

# Life of a nutrition request

Logging a food takes two calls to the Nutrition API: one to find the food, one to compute its
nutrition. This page follows both calls. Every endpoint is described in the
[API reference](https://api.pocketnutrition.org/swagger-ui/index.html).

```mermaid
sequenceDiagram
  participant App
  participant API as Nutrition API
  participant Index as Search index
  participant Model as Cooking model
  App->>API: search for chicken
  API->>Index: ingredients and recipes
  API->>Index: packaged products
  Index-->>API: matches from both
  API-->>App: chicken breast, …
  App->>API: 150 g of chicken breast, grilled
  API->>Index: reference values
  API->>Model: raw values, 150 g, grilled
  Model-->>API: cooked values, confidence
  API-->>App: nutrients, confidence
```

## 1. Finding the food

```http
GET /ingredients/search?q=chicken&lang=en&limit=10
```

The search covers the ingredients and recipes of the Food Dataset, and the packaged products of
Open Food Facts when they have been loaded.

- **Ingredients come first**, with a few places kept for products: a fifth of the list, and at
  least two. Without this split, "chicken" would return only products, because thousands of them
  have that name. When one side finds nothing, the other fills the list.
- **It matches while you type**, tolerates typos, and prefers the language you ask for.
- **Several foods at once** work too: `rice chicken broccoli` returns the best match for each. The
  API looks for the longest names it knows, so `pomme de terre` (potato) stays one food. Commas or
  semicolons force the split.

**Barcodes.** `GET /ingredients/barcode/{ean13}` looks the product up in the same index. The API never
calls Open Food Facts while you scan.

## 2. Computing the nutrition

```http
POST /nutrition
Content-Type: application/json

[{"ingredientId": "chicken_breast", "name": "chicken breast", "quantity": 150, "unit": "g",
  "cookingMethod": "grilled", "measuredState": "raw"}]
```

The body is a list, and each food in it goes through these steps:

1. **Identify the food.** The app sends the ID it got from the search. With only a name, the API
   looks for the ingredient that has exactly this name, plural or alias, accents and case aside. It
   never guesses: a misspelled name is answered as unavailable. An optional `lang` settles the names
   that mean two foods, such as "raisin", which is grapes in French.
2. **Convert to grams.** `item` uses the ingredient's usual portion: one chicken breast counts as
   150 g. `ml` uses its density, raw or cooked: 100 ml of honey counts as 140 g. When the portion or
   the density is not known, the food is unavailable.
3. **Answer packaged products from their label.** The values printed on it are scaled to the
   quantity, and the cooking method is ignored. Open Food Facts gives energy, protein, fat,
   carbohydrates, sugars, fibre, sodium and alcohol. The other nutrients stay empty.
4. **Send ingredients to the cooking model,** with their reference values.

**The reference values** are those of the food before cooking, per 100 g. They are computed when the
search index is built, from the food table entries linked to the ingredient. With several entries,
each nutrient takes their median, weighted by the confidence of each link.
[Where the data comes from](./data-sources.md) shows the whole chain.

## 3. What cooking changes

With `raw`, the reference values are the answer. With a cooking method, the model works out what is
left of 100 g of raw food: its weight, its fat, and its other nutrients.
[Building the cooking model](./cooking-model.md) explains how. `cooked`, without more detail, means
the usual way to cook this food: roasted for chicken breast, boiled for rice.

**Food weighed after cooking.** Cooking changes the weight, so the model first works out the raw
weight with the [yield](../glossary.md#yield): 150 g of grilled chicken breast, with a yield of 0.73,
came from 205 g of raw chicken. It takes the first yield it finds:

1. the food's own yield for this method;
2. its yield for a similar method, such as steamed for boiled;
3. its yield for "cooked";
4. an estimate from its food group;
5. none: the weight is used as if it were raw.

## 4. Confidence and availability

Every result carries a `confidence` between 0 and 1.

| Case | Confidence |
| --- | --- |
| Label of a packaged product, raw ingredient, or food studied for this cooking method | 1 |
| Food estimated from its food group | 0.7 to 1: the more foods of the group were studied, the higher |
| Weighed cooked, with a yield that is estimated or borrowed from another method | 0.9 at most |
| Weighed cooked, with no yield | 0.8 at most |
| Cooking method the model does not know | Multiplied by 0.8 |

`available` is false when the API has no answer: no ingredient has this name, the food has no
reference values, its weight cannot be worked out, or the confidence is below 0.6.

## 5. The answer

The list keeps the order of the request. Each food comes back with the fields sent, then:

- **The nutrients** for the quantity asked: energy, protein, fat (saturated, monounsaturated and
  polyunsaturated), carbohydrates, sugars, fibre, water, cholesterol, alcohol, and 13 vitamins and
  minerals. `null` means that nobody measured this nutrient for this food; `0` is a real zero.
- **`confidence`** and **`available`**, as above.
- **`source`**: `ml` for the cooking model, `off_direct` for a product label, `unavailable` when
  there is no answer.
