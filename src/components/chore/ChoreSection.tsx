import React from 'react';
import './chore.css';

interface Feature {
  name: string;
  /** What the shortcut does, shown as the chip's tooltip. */
  body: string;
  /** Stroke icon path data on a 24-unit grid. */
  icon: string;
}

interface PromiseRow {
  title: string;
  subtitle: string;
  features: Feature[];
}

/**
 * Every feature exists in both apps' main branches: search, voice, photo, barcode, slot-aware
 * recents, "Same as yesterday", dishes with a portion stepper, the portion ladder, the cooking
 * factors of the Food Dataset and the API's 25 nutrients (13 of them vitamins and minerals).
 */
const PROMISES: PromiseRow[] = [
  {
    title: 'A new meal?',
    subtitle: 'Pick the fastest way.',
    features: [
      {
        name: 'Smart search',
        body: 'Ingredients, products and recipes.',
        icon: 'M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM20 20l-3.5-3.5',
      },
      {
        name: 'Voice dictation',
        body: 'Say the whole meal. We find each food.',
        icon: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
      },
      {
        name: 'Plate photo',
        body: 'Take a photo. The dish is recognised.',
        icon: 'M4 8h3l2-3h6l2 3h3v11H4zM15.5 13a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0z',
      },
      {
        name: 'Barcode scanner',
        body: 'Product in hand? Skip the typing.',
        icon: 'M4 6v12M7 6v12M11 6v12M14 6v12M17 6v12M20 6v12',
      },
    ],
  },
  {
    title: 'Had it before?',
    subtitle: 'Your habits, one tap away.',
    features: [
      {
        name: 'Recent meals',
        body: 'Your usual foods for this time of day.',
        icon: 'M3 12a9 9 0 1 0 3-6.7M3 4v4h4M12 7v5l3 2',
      },
      {
        name: 'Same as yesterday',
        body: 'Repeat a whole meal.',
        icon: 'M17 2l4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3',
      },
      {
        name: 'My dishes',
        body: 'Save a meal once. Cooked for 4? Log 1 portion.',
        icon: 'M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 6.5c0-1 .8-1.5.8-2.5M14 6.5c0-1 .8-1.5.8-2.5',
      },
    ],
  },
  {
    title: 'Already done for you.',
    subtitle: 'Nothing to weigh, nothing to work out.',
    features: [
      {
        name: 'Usual portions',
        body: 'Half, one portion, double. No scale.',
        icon: 'M3 11h18a9 9 0 0 1-18 0zM8 7.5c0-1.4 1-1.8 1-3.2M12 7.5c0-1.4 1-1.8 1-3.2M16 7.5c0-1.4 1-1.8 1-3.2',
      },
      {
        name: 'Cooking counted',
        body: 'Over 3,000 ingredients know how they cook: water and vitamins included.',
        icon: 'M3 12h13a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM16 12h5M8 8.5c0-1.2.8-1.6.8-2.8M11.5 8.5c0-1.2.8-1.6.8-2.8',
      },
      {
        name: 'Every nutrient',
        body: '25 nutrients, including 13 vitamins and minerals.',
        icon: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M7.5 15h9',
      },
    ],
  },
];

interface CookingFigure {
  before?: string;
  after: string;
  caption: string;
  /** The whole explanation, in full sentences, shown when the "i" of the card is hovered or focused. */
  why: string;
  /** Raw and cooked weight in grams, drawn as two bars; absent for a figure that is a share. */
  weights?: [raw: number, cooked: number];
  /** A share in percent, drawn as a ring. */
  share?: number;
}

/**
 * Real factors from pocket-nutrition/knowledge/cooking_relationships: chicken breast boiled
 * (USDA yield 0.77, vitamin B6 retention 0.6) and boiled white rice (FSANZ, yield 2.7). Captions
 * use the app's own cooking method names (raw, boiled, steamed, grilled, roasted, fried).
 */
const COOKING_FIGURES: CookingFigure[] = [
  {
    before: '100 g',
    after: '77 g',
    caption: 'chicken breast, boiled',
    weights: [100, 77],
    why:
      'Meat loses water as it cooks, so it gets lighter: 100 g of raw chicken breast weighs about 77 g once boiled. ' +
      'Its calories and protein stay in the meat, so 100 g of cooked chicken holds more of them than 100 g of raw chicken. ' +
      'Tell the app whether you weighed your food raw or cooked, and it uses the right numbers.',
  },
  {
    before: '100 g',
    after: '270 g',
    caption: 'white rice, boiled',
    weights: [100, 270],
    why:
      'Rice soaks up the water it cooks in, so it gets heavier: 100 g of dry rice becomes about 270 g on the plate. ' +
      'The calories are the same as before, spread over almost three times the weight, ' +
      'so 100 g of cooked rice has far fewer calories than 100 g of dry rice.',
  },
  {
    after: '60%',
    caption: 'of the chicken’s vitamin B6 survives',
    share: 60,
    why:
      'Heat breaks down some vitamins, and others leave with the cooking water: boiled chicken keeps about 60% of its vitamin B6. ' +
      'The app applies this loss for each vitamin and each way of cooking, ' +
      'so the vitamins you see are those of the food as you eat it, not of the raw food.',
  },
];

function StrokeIcon({path}: {path: string}) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

/**
 * The "i" of a cooking figure: its explanation opens under the card when the card is hovered or
 * the "i" has the keyboard focus. No script: the stylesheet shows it.
 */
function FigureInfo({id, about, text}: {id: string; about: string; text: string}) {
  return (
    <span className="chore-info">
      <button type="button" aria-label={`Why: ${about}`} aria-describedby={id}>
        i
      </button>
      <span role="tooltip" id={id}>
        {text}
      </span>
    </span>
  );
}

/** The raw and the cooked weight of a food as two bars on the same scale. */
function WeightBars({weights: [raw, cooked]}: {weights: [number, number]}) {
  const longest = Math.max(raw, cooked);
  return (
    <p className="chore-bars">
      <span>
        raw
        <i style={{width: `${(100 * raw) / longest}%`}} />
      </span>
      <span>
        cooked
        <i className="is-after" style={{width: `${(100 * cooked) / longest}%`}} />
      </span>
    </p>
  );
}

/**
 * "Why Pocket Nutrition": one line per promise (a new meal, a meal you had before, what is
 * already done for you) with its shortcuts as chips, then the cooking math, before and after, as
 * white cards on the grey ground.
 */
export default function ChoreSection() {
  return (
    <section className="chore" id="why" aria-labelledby="why-heading">
      <div className="wrap">
        <div className="chore-head">
          <div>
            <p className="kicker">Why Pocket Nutrition</p>
            <h2 id="why-heading">
              Nobody enjoys logging meals. <em>So we made it fast.</em>
            </h2>
          </div>
          <p className="chore-lead">
            Search for every food, weigh everything, guess the oil… and after a few days, you give up.{' '}
            <strong>Pocket Nutrition does the boring part for you.</strong>
          </p>
        </div>

        <div className="chore-rows">
          {PROMISES.map((promise) => (
            <div className="chore-row" key={promise.title}>
              <div className="chore-row-head">
                <h3>{promise.title}</h3>
                <p>{promise.subtitle}</p>
              </div>
              <ul>
                {promise.features.map((feature) => (
                  <li key={feature.name} title={feature.body}>
                    <span className="chore-chip-icon">
                      <StrokeIcon path={feature.icon} />
                    </span>
                    {feature.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="chore-cooking" id="cooking">
          <div className="chore-cooking-top">
            <h3>
              Cooking changes the numbers. <em>We do the math.</em>
            </h3>
            <p className="chore-cooking-text">
              Meat loses water, rice soaks it up, and heat destroys some vitamins. Use the numbers of
              dry rice for cooked rice and you count more than twice the calories.
            </p>
          </div>
          <ul className="chore-figures">
            {COOKING_FIGURES.map((figure, index) => (
              <li key={figure.caption}>
                <FigureInfo id={`chore-why-${index}`} about={figure.caption} text={figure.why} />
                {figure.share === undefined ? (
                  <b>
                    {figure.before} <span className="chore-arrow">→</span> {figure.after}
                  </b>
                ) : (
                  <p className="chore-ring-row">
                    <span className="chore-ring" style={{'--chore-share': figure.share} as React.CSSProperties} />
                    <b>{figure.after}</b>
                  </p>
                )}
                <span className="chore-figure-caption">{figure.caption}</span>
                {figure.weights && <WeightBars weights={figure.weights} />}
              </li>
            ))}
          </ul>
          <div className="chore-cooking-foot">
            <p className="chore-punchline">
              Complicated? Yes. <em>Your problem? No.</em>
            </p>
            <p>
              Over 600 cooking factors, all public.{' '}
              <a href="https://github.com/pocket-nutrition/knowledge/tree/main/cooking_relationships">See them</a>
            </p>
          </div>
        </div>

        <div className="chore-bridge">
          <p>
            <StrokeIcon path="M5 21V4h11l-1.5 4L16 12H5" />
            <span>
              Something wrong or missing? Tap <strong>Report</strong> on any ingredient: every fix
              improves the data for everyone.
            </span>
          </p>
          <a className="btn btn-ghost" href="#community">It’s your platform</a>
        </div>
      </div>
    </section>
  );
}
