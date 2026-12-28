import React from 'react';
import Wordmark from '../site-nav/Wordmark';
import {API_REFERENCE_URL, FOOD_DATASET_URL, GITHUB_URL, JOURNAL_URL, STATUS_URL} from '../site-nav/links';
import './site-footer.css';

interface FooterColumn {
  title: string;
  links: Array<[label: string, href: string]>;
}

/** One column per site of the group, in the group bar's order. */
const COLUMNS: FooterColumn[] = [
  {
    title: 'Website',
    links: [
      ['Get the app', '/#apps'],
      ['My journal', JOURNAL_URL],
      ['Calculator', '/calculator'],
      ['Examples', '/examples'],
      ['Privacy policy', '/privacy'],
    ],
  },
  {
    title: 'Food Dataset',
    links: [
      ['Ingredients', `${FOOD_DATASET_URL}/ui/ingredients`],
      ['About the dataset', `${FOOD_DATASET_URL}/ui/about`],
      ['Statistics', `${FOOD_DATASET_URL}/ui/stats`],
    ],
  },
  {
    title: 'Docs',
    links: [
      ['Self-hosting', '/docs/self-hosting/overview'],
      ['Knowledge Editor', '/docs/contribute/knowledge-editor'],
      ['API reference', API_REFERENCE_URL],
    ],
  },
];

/**
 * Footer of every page, documentation included (src/theme/Footer). The Food Dataset
 * (pocket-nutrition-community, app/templates/base.html) and the journal viewer
 * (pocket-nutrition-vault-web, public/index.html) repeat it: change all three together.
 */
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-grid">
          <div>
            <Wordmark href="/" tone="dark" />
            <p className="site-footer-tagline">
              Open, verifiable nutrition intelligence. Built by a community, owned by everyone.
            </p>
            <p className="site-footer-sources">
              Reference data:{' '}
              <a href="https://ciqual.anses.fr">Ciqual (ANSES)</a>,{' '}
              <a href="https://world.openfoodfacts.org">Open Food Facts</a>,{' '}
              <a href="https://fdc.nal.usda.gov">USDA FoodData Central</a>,{' '}
              <a href="https://www.blsdb.de">BLS (Max Rubner-Institut, CC BY 4.0)</a>,{' '}
              <a href="https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid">McCance and Widdowson (CoFID)</a>,{' '}
              <a href="https://www.foodstandards.gov.au">FSANZ</a> and, through the{' '}
              <a href="https://www.efsa.europa.eu/en/microstrategy/food-composition-data-2026">EFSA EU Food Composition Database</a>,{' '}
              <a href="https://www.rivm.nl/en/dutch-food-composition-database">NEVO (RIVM)</a>,{' '}
              <a href="https://www.matvaretabellen.no/en/">Matvaretabellen (Norwegian Food Safety Authority)</a>, the{' '}
              <a href="https://www.livsmedelsverket.se/en/about-us/open-data/food-composition-data/">Swedish Food Agency food database</a>,{' '}
              <a href="https://frida.fooddata.dk">Frida (DTU)</a>,{' '}
              <a href="https://fineli.fi/fineli/en/index">Fineli (THL)</a>,{' '}
              <a href="https://matis.is/naeringargildi-matvaela-isgem/">ÍSGEM (Matís)</a> and the{' '}
              <a href="https://www.alimentinutrizione.it">CREA tables</a>.
            </p>
          </div>
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="site-footer-heading">{column.title}</p>
              <ul className="site-footer-links">
                {column.links.map(([label, href]) => (
                  <li key={href}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="site-footer-bottom">
          <span>© 2026 Pocket Nutrition contributors · AGPL-3.0-or-later &amp; MPL-2.0</span>
          <span className="site-footer-bottom-links">
            <a href={STATUS_URL}>Service status</a>
            <a href={GITHUB_URL}>Source code on GitHub</a>
          </span>
        </div>
        <p className="site-footer-love">
          Made with <span className="site-footer-heart" role="img" aria-label="love">♥</span> from France
        </p>
      </div>
    </footer>
  );
}
