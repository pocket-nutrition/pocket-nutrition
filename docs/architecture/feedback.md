---
title: Feedback and votes
description: What users can report about a food, where it is stored, who can read it, and how it becomes a fix.
reviewed: true
---

# Feedback and votes

Users can say when a food looks wrong. This page draws the boundary of that feature: what is
collected, where it goes, and what it never touches.

## What users can send

- **A report**, with **Report** on an ingredient in the apps, or on its page on the Food Dataset site, where the
  calculator sends you. It holds one or more corrections, each in a category (nutrition, name and identity,
  portions and units, cooking, other) with an optional proposed value, and an optional comment.
  It is stored on the food that was on screen. A report about a barcode that was not found is
  stored without a food.
- **A vote**, up or down, on the Food Dataset site: on the link between an ingredient and a food
  table entry, or on a cooking factor.

Both need a [vault account](./vault.md): a username and a passphrase, no email address. It is the same
account as in the apps, and an account can be created just to report or vote.

## Who sent it

A report is tied to an account without naming it:

```mermaid
sequenceDiagram
  participant p as App or web viewer
  participant v as vault
  participant s as api
  p->>v: device key, name of the server
  v-->>p: contributor token, valid one hour
  p->>s: report + contributor token
  s->>v: contributor token
  v-->>s: code, role, new account or not, server the token is for
  s->>s: check the server, the role and the quota, store the report with the code
```

- **The code** is computed by the vault from the account. It is always the same for one account and is used
  for nothing else. The Nutrition API stores it with the report and never receives the username, the account
  id, the passphrase or a key that opens the journal. Only the operator of the vault can go from a code back
  to an account.
- **The token** proves the code and the role for an hour, to one server only, and can do nothing else. The
  device names the server it is about to contact, and any other server refuses the token.
- **On the Food Dataset site**, signing in goes through the web viewer, `me.pocketnutrition.org`. The
  passphrase is typed there only, and the site gets the token.
- **The role** is set by the operator of the vault: contributor by default, moderator to read reports, or
  blocked.

The API accepts accounts only from the vaults its operator lists: a vault decides its own codes and roles.

## Where it is stored

```mermaid
flowchart LR
  apps["Apps"] -- "report" --> api["api"]
  site["Food Dataset site<br/>community"] -- "report, vote" --> api
  api --> pg[("PostgreSQL<br/>feedback and vote tables")]
```

The Nutrition API owns these tables and is the only one to write them; the Food Dataset site
sends its reports and votes through the API. They sit apart from the [data sources](./data-sources.md):
nothing in them reaches the Food Dataset, the cooking model or the search index on its own.

## What is kept, and who can read it

| Kept | Who can read it | For how long |
| --- | --- | --- |
| The corrections and the comment, the ingredient, where the report came from, the sender's code | Moderators, on the Food Dataset site | 12 months, then deleted |
| The browser or app version (user agent) | The operator of the server | Deleted with the report |
| The current vote of each code on each link | The operator of the server | Kept |
| The count of up and down votes | Everyone, on the Food Dataset site | Kept |

One vote counts per account and per link: voting again replaces the previous vote.

## Limits

| | Limit |
| --- | --- |
| Reports | 20 per hour and 50 per day |
| Reports during the first week of an account | 5 per day |
| Votes | 120 per hour and 300 per day |
| New accounts from one connection | 3 per day |

Limits count per account, not per address, so people who share a connection do not share a limit. Only the
creation of accounts looks at the address, which the vault keeps in memory to count and never stores.

## How a report becomes a fix

This part is still basic. Nothing uses reports or votes automatically: a maintainer reads them and
turns the valid ones into a change through the usual pull request, as described in
[Improve the Food Dataset](../contribute/food-dataset.md). Nothing marks a report as handled, and
votes only point to what to check first.

One constraint shapes how reports can be put to use: **a fix goes into the source data.** What users see is
generated from the Food Dataset and the food tables by [training](./cooking-model.md). A value corrected
where it is displayed would be overwritten by the next training, so a report always leads to a change in the
Food Dataset.
