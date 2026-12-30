import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import './app-phone.css';

/**
 * Today's app interface, rebuilt in HTML for the home page: the phone frame, the Today screen and
 * the day summary card. Labels are the apps' official English ones (pocket-nutrition-contracts,
 * strings/en.json). Sizes are in em (1em = 10px on a 276px wide phone), so a module scales with
 * the font-size of its container: .app-phone, or .app-float for a module shown alone.
 *
 * Purely illustrative: whoever places a module hides it from assistive technology and describes
 * the picture once (role="img" with a label, or aria-hidden).
 */

interface Food {
  name: string;
  detail: string;
  kcal: number;
}

interface Meal {
  name: string;
  kcal: number;
  /** Protein, carbs and fat in grams; absent when nothing is logged. */
  macros?: [protein: number, carbs: number, fat: number];
  foods: Food[];
}

interface MacroBar {
  label: string;
  eaten: number;
  target: number;
}

/**
 * The sample day of the home page. Invented, and coherent with the hero's photo: lunch is the
 * plate shown (grilled chicken, rice, peppers). None of these values comes from the API.
 */
const DAY = {
  date: 'Tuesday, December 29',
  kcal: '1,032',
  target: '2,100',
  left: '1,068',
  /** Share of the day's target already eaten, in percent. */
  ringPercent: 49,
  bars: [
    {label: 'Protein', eaten: 58, target: 75},
    {label: 'Carbs', eaten: 132, target: 260},
    {label: 'Fat', eaten: 30, target: 70},
  ] as MacroBar[],
};

const BREAKFAST: Meal = {
  name: 'Breakfast',
  kcal: 420,
  macros: [14, 66, 11],
  foods: [
    {name: 'Muesli', detail: '60 g', kcal: 222},
    {name: 'Plain yogurt', detail: '125 g', kcal: 91},
    {name: 'Banana', detail: '120 g', kcal: 107},
  ],
};

const LUNCH: Meal = {
  name: 'Lunch',
  kcal: 612,
  macros: [44, 66, 19],
  foods: [
    {name: 'Chicken breast', detail: '120 g · grilled', kcal: 198},
    {name: 'White rice', detail: '200 g · boiled', kcal: 260},
    {name: 'Bell pepper', detail: '150 g · grilled', kcal: 47},
    {name: 'Olive oil', detail: '12 g', kcal: 107},
  ],
};

const DINNER: Meal = {name: 'Dinner', kcal: 0, foods: []};

/** Stroke icons on a 24-unit grid. */
const ICONS = {
  plus: 'M12 5v14M5 12h14',
  today:
    'M15.6 12a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0zM12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M5.6 18.4l1.6-1.6M16.8 7.2l1.6-1.6',
  journal: 'M12 6.5C10 5 7 4.6 4 5v13c3-.4 6 0 8 1.5 2-1.5 5-1.9 8-1.5V5c-3-.4-6 0-8 1.5zM12 6.5v13',
  dishes: 'M7 3v8M5 3v5a2 2 0 004 0V3M7 11v10M16 3c-2 1.5-2.5 5-2 9h2zM16 12v9',
  settings: 'M4 8h9M17 8h3M4 16h3M11 16h9M17 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM11 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',
} as const;

const TABS: Array<[icon: keyof typeof ICONS, label: string]> = [
  ['today', 'Today'],
  ['journal', 'Journal'],
  ['dishes', 'My dishes'],
  ['settings', 'Settings'],
];

function Icon({name}: {name: keyof typeof ICONS}) {
  return (
    <svg viewBox="0 0 24 24">
      <path d={ICONS[name]} />
    </svg>
  );
}

function StatusBar() {
  return (
    <div className="app-status">
      <b>9:41</b>
      {/* Signal bars and battery. */}
      <svg viewBox="0 0 44 14">
        <rect x="0" y="9" width="3" height="5" rx="1" />
        <rect x="5" y="6" width="3" height="8" rx="1" />
        <rect x="10" y="3" width="3" height="11" rx="1" />
        <rect x="15" y="0" width="3" height="14" rx="1" />
        <rect x="24" y="1" width="20" height="12" rx="3.5" />
      </svg>
    </div>
  );
}

function AddButton() {
  return (
    <span className="app-round">
      <Icon name="plus" />
    </span>
  );
}

function MealBlock({meal}: {meal: Meal}) {
  const isLogged = meal.foods.length > 0;
  return (
    <div className="app-meal">
      <div className="app-meal-head">
        <span className="app-meal-name">{meal.name}</span>
        {isLogged && <span className="app-meal-kcal">{meal.kcal} kcal</span>}
        <span className="app-plus">
          <Icon name="plus" />
        </span>
        {isLogged && (
          <span className="app-dots">
            <svg viewBox="0 0 24 24">
              <circle cx="5" cy="12" r="1.8" />
              <circle cx="12" cy="12" r="1.8" />
              <circle cx="19" cy="12" r="1.8" />
            </svg>
          </span>
        )}
      </div>
      {meal.macros && (
        <p className="app-macros">
          P {meal.macros[0]} g · C {meal.macros[1]} g · F {meal.macros[2]} g
        </p>
      )}
      <div className="app-card">
        {isLogged ? (
          meal.foods.map((food) => (
            <div className="app-row" key={food.name}>
              <span>
                <span className="app-row-name">{food.name}</span>
                <span className="app-row-detail">{food.detail}</span>
              </span>
              <span className="app-num">{food.kcal} kcal</span>
            </div>
          ))
        ) : (
          <p className="app-empty">Nothing logged yet</p>
        )}
      </div>
    </div>
  );
}

function TabBar() {
  return (
    <>
      <div className="app-tabbar">
        {TABS.map(([icon, label]) => (
          <span className={clsx('app-tab', icon === 'today' && 'is-on')} key={icon}>
            <Icon name={icon} />
            <span>{label}</span>
          </span>
        ))}
      </div>
      <span className="app-home" />
    </>
  );
}

/** The day summary card of the Today screen: what is left, then the three macros. */
export function DaySummary() {
  return (
    <div className="app-card app-summary">
      <div className="app-ring" style={{'--app-ring': DAY.ringPercent} as React.CSSProperties}>
        <span>
          <b>{DAY.left}</b>
          <small>left</small>
        </span>
      </div>
      <div className="app-summary-main">
        <p className="app-summary-kcal">
          <b>{DAY.kcal}</b>/ {DAY.target} kcal
        </p>
        {DAY.bars.map((bar) => (
          <div className="app-bar" key={bar.label}>
            <p className="app-bar-line">
              <b>{bar.label}</b>
              <span>
                {bar.eaten} / {bar.target} g
              </span>
            </p>
            <p className="app-bar-track">
              <i style={{width: `${Math.round((100 * bar.eaten) / bar.target)}%`}} />
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The Today screen as it opens: the date and the day's energy on the band, then the meals. */
export function TodayScreen() {
  return (
    <>
      <div className="app-top">
        <StatusBar />
        <div className="app-top-actions">
          <AddButton />
        </div>
        <p className="app-title">Today</p>
        <p className="app-sub">{DAY.date}</p>
        <p className="app-kcal">
          <b>{DAY.kcal}</b>kcal today
        </p>
      </div>
      <div className="app-body">
        <p className="app-label">Today’s meals</p>
        <MealBlock meal={BREAKFAST} />
        <MealBlock meal={LUNCH} />
      </div>
      <TabBar />
    </>
  );
}

/** The Today screen scrolled to its end: the last meals, then the day summary. */
export function TodayEndScreen() {
  return (
    <>
      <div className="app-top">
        <StatusBar />
        <div className="app-navrow">
          <span />
          <span className="app-navtitle">Today</span>
          <AddButton />
        </div>
      </div>
      <div className="app-body">
        <MealBlock meal={LUNCH} />
        <MealBlock meal={DINNER} />
        <p className="app-label">Day summary</p>
        <DaySummary />
      </div>
      <TabBar />
    </>
  );
}

/** The phone: a dark bezel around a screen on the apps' grey ground. */
export function AppPhone({children, className}: {children: ReactNode; className?: string}) {
  return (
    <div className={clsx('app-phone', className)}>
      <div className="app-screen">{children}</div>
    </div>
  );
}
