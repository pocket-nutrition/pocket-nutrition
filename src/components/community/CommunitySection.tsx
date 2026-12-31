import React, {type ReactNode} from 'react';
import './community.css';

interface Way {
  title: string;
  body: string;
  /** Stroke icon on a 24-unit grid. */
  icon: ReactNode;
  links: Array<[text: string, href: string]>;
}

interface Contributor {
  /** Who the visitor is: "You use the app", "You write code"… */
  who: string;
  ways: Way[];
  /** Anchor for links elsewhere on the page (the hero's licence note points at the code). */
  id?: string;
}

const GITHUB = 'https://github.com/pocket-nutrition/';

/**
 * Every way to take part that exists in the public repositories today, by kind of contributor:
 * report in the app, name foods in a language (`names` in knowledge), translate the apps
 * (`strings/` in contracts), fix or add data (Knowledge Editor), improve the cooking model (ml,
 * ingest), and code.
 */
const CONTRIBUTORS: Contributor[] = [
  {
    who: 'You use the app',
    ways: [
      {
        title: 'Report what’s wrong.',
        body: 'Wrong weight, odd portion, missing cooking method: tap Report on any ingredient and it goes straight to the team.',
        icon: <path d="M5 21V4h11l-1.5 4L16 12H5" />,
        links: [],
      },
    ],
  },
  {
    who: 'You speak another language',
    ways: [
      {
        title: 'Name foods your way.',
        body: 'Courgette, zucchini, calabacín: add the name people use where you live. One line in the food’s file, no code.',
        icon: (
          <>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
          </>
        ),
        links: [['How names work', `${GITHUB}knowledge#add-a-language-to-a-food`]],
      },
      {
        title: 'Translate the app.',
        body: 'The apps speak English and French. Every text sits in one file per language: add yours, and missing lines fall back to English.',
        icon: (
          <>
            <path d="M4 5h16v11H9l-5 4z" />
            <path d="M8 9h8M8 12h5" />
          </>
        ),
        links: [['See the texts', `${GITHUB}contracts/tree/main/strings`]],
      },
    ],
  },
  {
    who: 'You know your food tables',
    ways: [
      {
        title: 'Fix it yourself.',
        body: 'Add a food, link it to its scientific source (Ciqual, USDA…) or write a recipe. The Knowledge Editor prepares the files for you.',
        icon: (
          <>
            <ellipse cx="12" cy="6" rx="7" ry="3" />
            <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
          </>
        ),
        links: [
          ['Open the Food Dataset', 'https://community.pocketnutrition.org'],
          ['Install the Knowledge Editor', '/docs/contribute/knowledge-editor'],
        ],
      },
    ],
  },
  {
    who: 'You like numbers',
    ways: [
      {
        title: 'Make the math better.',
        body: 'The cooking model is built from public studies and checked at every run. Bring a table that measures what cooking does, or improve the method.',
        icon: <path d="M4 20V4M4 20h16M8 16l4-5 3 3 4-7" />,
        links: [
          ['The model', `${GITHUB}ml`],
          ['How it is trained', `${GITHUB}ingest`],
        ],
      },
    ],
  },
  {
    who: 'You write code',
    id: 'open-source',
    ways: [
      {
        title: 'Run it, fork it, improve it.',
        body: 'The platform is under AGPL-3.0, the apps under MPL-2.0: whatever you change stays open for everyone.',
        icon: <path d="M9 8l-4 4 4 4M15 8l4 4-4 4" />,
        links: [
          ['Browse the code', GITHUB],
          ['Star us on GitHub', `${GITHUB}pocket-nutrition`],
        ],
      },
    ],
  },
];

interface HostedService {
  name: string;
  /** Public repository, or undefined while the code is not published yet. */
  repo?: string;
}

/** Flip a service's repo once its code is published. */
const SERVICES: HostedService[] = [
  {name: 'Nutrition API', repo: 'https://github.com/pocket-nutrition/api'},
  {name: 'Food Dataset', repo: 'https://github.com/pocket-nutrition/knowledge'},
  {name: 'Vault', repo: 'https://github.com/pocket-nutrition/vault'},
  {name: 'Voice & photo', repo: 'https://github.com/pocket-nutrition/recognition'},
  {name: 'Vault on the web', repo: 'https://github.com/pocket-nutrition/vault-web'},
];

/** A way to take part: an icon disc, what to do, where to start. */
function WayBlock({way, children}: {way: Way; children?: ReactNode}) {
  return (
    <div className="community-way">
      <span className="community-way-icon">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {way.icon}
        </svg>
      </span>
      <div>
        <h4>{way.title}</h4>
        <p>{way.body}</p>
        {way.links.length > 0 && (
          <p className="community-links">
            {way.links.map(([text, href]) => (
              <a href={href} key={href}>
                {text}
              </a>
            ))}
          </p>
        )}
        {children}
      </div>
    </div>
  );
}

const SELF_HOSTING: Way = {
  title: 'Host your own.',
  body: 'Point the app at your own servers from its settings. Your keys stay on your phone either way.',
  icon: (
    <>
      <rect x="4" y="4" width="16" height="7" rx="2" />
      <rect x="4" y="13" width="16" height="7" rx="2" />
      <path d="M8 7.5h.01M8 16.5h.01" />
    </>
  ),
  links: [['Read the self-hosting guide', '/docs/self-hosting/overview']],
};

/**
 * "It's your platform": who are you? One row per kind of contributor with what each can do, the
 * last one for those who run their own servers; then how a report becomes a fix for everyone.
 * The apps have their own section (src/components/get-apps).
 */
export default function CommunitySection() {
  return (
    <section className="community" id="community" aria-labelledby="community-heading">
      <div className="wrap">
        <div className="community-head">
          <div>
            <p className="kicker">Community</p>
            <h2 id="community-heading">
              It’s your platform. <em>Make it better.</em>
            </h2>
          </div>
          <p className="community-lead">
            Pocket Nutrition is built in the open. Every report, every pull request and every line of
            code makes it better for everyone.
          </p>
        </div>

        <div className="community-who">
          {CONTRIBUTORS.map((contributor) => (
            <div className="community-who-row" id={contributor.id} key={contributor.who}>
              <h3 className="community-who-name">{contributor.who}</h3>
              <div className="community-who-ways">
                {contributor.ways.map((way) => (
                  <WayBlock way={way} key={way.title} />
                ))}
              </div>
            </div>
          ))}
          <div className="community-who-row">
            <h3 className="community-who-name">You run servers</h3>
            <div className="community-who-ways">
              <WayBlock way={SELF_HOSTING}>
                <p className="community-services-label">Source code</p>
                <ul className="community-services" aria-label="Source code of each service">
                  {SERVICES.map((service) => (
                    <li key={service.name}>
                      {service.repo ? (
                        <a className="community-status is-public" href={service.repo}>
                          {service.name}
                        </a>
                      ) : (
                        <span className="community-status is-pending">{service.name} · not published yet</span>
                      )}
                    </li>
                  ))}
                </ul>
              </WayBlock>
            </div>
          </div>
        </div>

        <h3 className="community-sub">What happens to your fix</h3>

        <ol className="community-loop" aria-label="How a fix reaches everyone">
          <li>
            <span className="community-step">1</span>
            <h3>You log a meal.</h3>
            <p className="community-meal" aria-hidden="true">
              <span>
                Lunch<small>Meal photo</small>
              </span>
              <b>612 kcal</b>
            </p>
          </li>
          <li>
            <span className="community-step">2</span>
            <h3>Something looks off? Report it.</h3>
            <p className="community-report" aria-hidden="true">
              <span className="community-report-button">
                <svg viewBox="0 0 24 24">
                  <path d="M5 21V4h11l-1.5 4L16 12H5" />
                </svg>
                Report an inaccuracy
              </span>
              <small>Weight · portion · cooking method · nutrients</small>
            </p>
          </li>
          <li>
            <span className="community-step">3</span>
            <h3>The data gets fixed.</h3>
            <p className="community-diff" aria-hidden="true">
              <small>ingredients/banana.yaml</small>
              <span className="is-removed">- portion_g: 100.0</span>
              <span className="is-added">+ portion_g: 120.0</span>
            </p>
          </li>
          <li>
            <span className="community-step">4</span>
            <h3>Everyone gets the fix.</h3>
            <p className="community-dataset" aria-hidden="true">
              <span className="community-dataset-chip">
                <svg viewBox="0 0 24 24">
                  <path d="M19 6c0 1.66-3.13 3-7 3S5 7.66 5 6s3.13-3 7-3 7 1.34 7 3zM5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
                </svg>
                Over 3,000 ingredients
              </span>
              <small>In the open Food Dataset, mapped to public reference tables</small>
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
