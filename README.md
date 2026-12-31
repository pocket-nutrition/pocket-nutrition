<p align="center">
  <a href="https://pocketnutrition.org">
    <img src=".github/assets/website.jpeg" width="860" alt="The Pocket Nutrition website: a phone shows a food journal, with the barcode scanner, plate photo and voice dictation around it">
  </a>
</p>

<h1 align="center">Pocket Nutrition</h1>

<p align="center">
  <strong>Nobody enjoys logging meals. So we made it fast.</strong><br>
  Open-source nutrition for iPhone and Android. It counts what cooking does to your food, and your
  journal stays on your phone.
</p>

<p align="center">
  <a href="https://pocketnutrition.org">Website</a> ·
  <a href="https://community.pocketnutrition.org">Food Dataset</a> ·
  <a href="https://pocketnutrition.org/calculator">Try it in your browser</a>
</p>

## Why Pocket Nutrition

- **Fast to log.** Search, say what you ate, photograph your plate or scan a barcode. Recent meals and
  yesterday's lunch come back in one tap.
- **Cooking counted.** 100 g of raw chicken breast weighs 77 g once boiled, and rice more than doubles.
  Pocket Nutrition does that math with more than 600 cooking factors that anyone can check.
- **Every nutrient.** 25 nutrients, including 13 vitamins and minerals.
- **Private by design.** No ads, no tracking, and no account to search, scan and log. Your journal stays
  on your phone; the optional vault keeps an encrypted copy that we cannot read.
- **Yours to improve.** Report a wrong value from the app, fix it in the open Food Dataset, or run the
  whole platform on your own servers.

## Try it

- **In your browser:** the [calculator](https://pocketnutrition.org/calculator) computes the
  nutrition of a meal with the live API.
- **On your phone:** on Android, install the app from
  [F-Droid](https://f-droid.org/packages/org.pocketnutrition/) or download the signed APK from the
  [latest release](https://github.com/pocket-nutrition/android/releases/latest). The iPhone app is not on the
  App Store yet; build it from its [source](https://github.com/pocket-nutrition/ios).
- **On your own servers:** [`static/self-hosting/`](static/self-hosting/) holds a Docker Compose file and a settings
  example that run the Nutrition API and the Food Dataset.

## How it fits together

```mermaid
flowchart TB
  subgraph prepare["Preparing the food values"]
    direction LR
    knowledge["<b>Food Dataset</b><br>knowledge"] --> community["<b>Food Dataset site</b><br>community"]
    community --> ingest["<b>Training</b><br>ingest"]
    data["<b>Reference tables</b><br>data"] --> ingest
  end

  subgraph compute["Computing a meal"]
    direction LR
    ml["<b>Cooking model</b><br>ml"] --> api["<b>Nutrition API</b><br>api"]
  end

  apps(["<b>iPhone and Android apps</b><br>ios, android"])

  subgraph optional["Optional: voice, photos and sync"]
    direction LR
    recognition["<b>Recognition server</b><br>recognition"] -->|jobs| worker["<b>Mac worker</b><br>recognition-worker-osx"]
    worker -->|sealed results| vault["<b>Sync server</b><br>vault"]
    vault -->|encrypted journal| vaultweb["<b>Web viewer</b><br>vault-web"]
  end

  prepare -->|model and search index| compute
  compute -->|nutrition values| apps
  apps <-->|"voice, photos,<br>encrypted journal"| optional

  classDef app fill:#1f7a4d,stroke:#1f7a4d,color:#ffffff
  class apps app
  classDef group fill:transparent,stroke:#8b949e
  class prepare,compute,optional group
```

| Repository | What it is |
| --- | --- |
| [ios](https://github.com/pocket-nutrition/ios) | The iPhone app (SwiftUI) |
| [android](https://github.com/pocket-nutrition/android) | The Android app (Jetpack Compose) |
| [knowledge](https://github.com/pocket-nutrition/knowledge) | The Food Dataset: more than 3,200 ingredients with their portions, cooking factors and links to the public food tables, as YAML files |
| [knowledge-editor](https://github.com/pocket-nutrition/knowledge-editor) | A desktop app to edit the Food Dataset and prepare a pull request |
| [community](https://github.com/pocket-nutrition/community) | The site to browse the Food Dataset |
| [api](https://github.com/pocket-nutrition/api) | The Nutrition API the apps call |
| [ml](https://github.com/pocket-nutrition/ml) | The model that predicts what cooking does to nutrients |
| [data](https://github.com/pocket-nutrition/data) | Loads the public food tables of more than ten countries, and Open Food Facts |
| [ingest](https://github.com/pocket-nutrition/ingest) | Trains the model and builds the search index |
| [contracts](https://github.com/pocket-nutrition/contracts) | The API contract the apps share |
| [recognition](https://github.com/pocket-nutrition/recognition) | Queues the voice recordings and plate photos the apps send, until a worker processes them |
| [recognition-worker-osx](https://github.com/pocket-nutrition/recognition-worker-osx) | Turns those recordings and photos into foods with local models on a Mac |
| [vault](https://github.com/pocket-nutrition/vault) | The end-to-end encrypted sync server for the journal: it stores what the phone encrypts, never the keys |
| [vault-web](https://github.com/pocket-nutrition/vault-web) | Reads your vault journal in the browser, decrypted on your side |
| This repository | The website and its documentation |

## Contribute

- **Spotted a wrong value?** Tap Report on the ingredient in the app: it goes straight to the team.
- **Fix the data yourself.** Add a food, link it to its scientific source or correct a portion with the
  [Knowledge Editor](https://github.com/pocket-nutrition/knowledge-editor), then open a
  pull request on [knowledge](https://github.com/pocket-nutrition/knowledge).
- **Improve the code.** Each repository has its own `CONTRIBUTING.md`; this one's is
  [here](CONTRIBUTING.md).
- **Questions and ideas:** open an issue in this repository.

## This repository

The website, [pocketnutrition.org](https://pocketnutrition.org), built with [Docusaurus](https://docusaurus.io/).

| Path | What it is |
| --- | --- |
| `src/pages/` | One file per page: homepage, calculator, examples, privacy policy |
| `src/components/` | The homepage sections, and the header and footer every Pocket Nutrition site shares |
| `src/sandbox-app/`, `src/examples-app/` | The calculator and the examples (React and Tailwind) |
| `src/css/vendor/` | The design system's tokens and shared blocks, copied from the design repository: never edited by hand |
| `static/self-hosting/` | The Docker Compose file and settings example for running the platform yourself |

```bash
npm ci
npm start        # http://localhost:3000
npm run build    # runs the tests first; fails on broken internal links
npm test         # the vendored design files are untouched, and no colour is written outside them
```

### Colours, type and shared blocks

Every colour, shadow, font and radius comes from the design system: `src/css/vendor/tokens.css` (the
palette, then the roles that say what each value is for) and `src/css/vendor/blocks.css` (badge, notice,
page head, filter, search field, bar, total, error page). Stylesheets and components read **roles only**
(`var(--action)`, `var(--text-soft)`), never a colour and never a palette name. A value the site needs and
the design system has no role for is declared once, in the "Site roles" block of `src/css/custom.css`, as an
expression of roles.

```bash
npm run sync:design      # copy the two files from a clone of the design repository (PN_DESIGN_DIR, or ../pocket-nutrition-design)
npm run check:design     # list every colour, font or palette name written outside the tokens
```

To change a colour, change it in the design repository, then run the sync: every page follows.

## License

The platform, this repository included, is under [AGPL-3.0](LICENSE); the apps are under MPL-2.0. Each
repository carries its own license file.

The homepage dish photo (`static/img/hero/plate-dish.*`, also in the screenshot above) is not covered
by the AGPL: it comes from Unsplash (`https://images.unsplash.com/photo-1762631934518-f75e233413ca`)
under the [Unsplash License](https://unsplash.com/license).

If Pocket Nutrition is useful to you, a star on this repository helps others find it.

Made with ♥ from France.
