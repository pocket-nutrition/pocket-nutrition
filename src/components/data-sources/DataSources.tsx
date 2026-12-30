import React from 'react';
import './data-sources.css';

interface Thanks {
  /** Marked with its language ("Merci", "Grazie") so screen readers pronounce it right. */
  word: string;
  wordLang?: string;
  source: string;
  reason: string;
  href: string;
  /** Where the source is based: files of static/img/flags, two for the Australia New Zealand agency. */
  flags: string[];
}

/**
 * Each source thanked in the language of its home: Anses and Open Food Facts started in France,
 * the Max Rubner-Institut is in Karlsruhe, FSANZ in Canberra and Wellington, EFSA sits in Parma. The
 * full credits and licences are on the docs page linked below; the apps' About screen says the same.
 */
const THANKS: Thanks[] = [
  {word: 'Merci', wordLang: 'fr', source: 'Anses', reason: 'for Ciqual, France’s nutrition database.', href: 'https://ciqual.anses.fr', flags: ['fr']},
  {
    word: 'Cheers',
    source: 'McCance & Widdowson',
    reason: 'for the UK’s nutrition tables.',
    href: 'https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid',
    flags: ['gb'],
  },
  {
    word: 'Danke',
    wordLang: 'de',
    source: 'Max Rubner-Institut',
    reason: 'for the BLS, Germany’s nutrition database, and its cooking data.',
    href: 'https://www.blsdb.de',
    flags: ['de'],
  },
  {
    word: 'Bedankt',
    wordLang: 'nl',
    source: 'RIVM',
    reason: 'for NEVO, the Netherlands’ food composition database.',
    href: 'https://www.rivm.nl/en/dutch-food-composition-database',
    flags: ['nl'],
  },
  {
    word: 'Takk',
    wordLang: 'no',
    source: 'Norwegian Food Safety Authority',
    reason: 'for Matvaretabellen, Norway’s food table.',
    href: 'https://www.matvaretabellen.no/en/',
    flags: ['no'],
  },
  {
    word: 'Tack',
    wordLang: 'sv',
    source: 'Swedish Food Agency',
    reason: 'for Sweden’s food database and its cooking data.',
    href: 'https://www.livsmedelsverket.se/en/about-us/open-data/food-composition-data/',
    flags: ['se'],
  },
  {
    word: 'Tak',
    wordLang: 'da',
    source: 'DTU National Food Institute',
    reason: 'for Frida, Denmark’s food composition database.',
    href: 'https://frida.fooddata.dk',
    flags: ['dk'],
  },
  {
    word: 'Kiitos',
    wordLang: 'fi',
    source: 'THL',
    reason: 'for Fineli, Finland’s food composition database.',
    href: 'https://fineli.fi/fineli/en/index',
    flags: ['fi'],
  },
  {
    word: 'Takk',
    wordLang: 'is',
    source: 'Matís',
    reason: 'for ÍSGEM, Iceland’s food composition database.',
    href: 'https://matis.is/naeringargildi-matvaela-isgem/',
    flags: ['is'],
  },
  {
    word: 'Grazie',
    wordLang: 'it',
    source: 'CREA',
    reason: 'for Italy’s food composition tables.',
    href: 'https://www.alimentinutrizione.it',
    flags: ['it'],
  },
  {
    word: 'Cheers',
    source: 'Food Standards Australia New Zealand',
    reason: 'for the weight change factors of its Nutrition Panel Calculator.',
    href: 'https://www.foodstandards.gov.au/business/labelling/nutrition-panel-calculator',
    flags: ['au', 'nz'],
  },
  {word: 'Thank you', source: 'USDA', reason: 'for FoodData Central and its cooking data.', href: 'https://fdc.nal.usda.gov', flags: ['us']},
  {
    word: 'Merci',
    wordLang: 'fr',
    source: 'Open Food Facts',
    reason: 'for millions of packaged foods to search and scan.',
    href: 'https://world.openfoodfacts.org',
    flags: ['fr'],
  },
  {
    word: 'Grazie',
    wordLang: 'it',
    source: 'EFSA',
    reason: 'for the EU Food Composition Database and its recommended daily intakes.',
    href: 'https://multimedia.efsa.europa.eu/drvs/index.htm',
    flags: ['eu'],
  },
];

/**
 * Thanks to the open food tables Pocket Nutrition is built on, as a wall of cards, with the credit
 * their licences ask for. The sources are named, not shown as logos: those are trademarks that
 * need written permission (Anses, USDA, the Max Rubner-Institut, FSANZ) or that the data licence
 * excludes (the UK's Open Government Licence; CC BY 4.0 on the BLS data does not cover the
 * institute's logo either).
 */
export default function DataSources() {
  return (
    <section className="data-sources" aria-labelledby="data-sources-heading">
      <div className="wrap">
        <p className="kicker">Open data</p>
        <h2 id="data-sources-heading">
          <span lang="fr">Merci.</span> Cheers. <em>Thank you.</em>
        </h2>
        <p className="data-sources-lead">
          Pocket Nutrition is built on their open data: over 3,000 ingredients and millions of packaged foods.
        </p>

        <ul className="data-sources-list">
          {THANKS.map((thanks) => (
            <li key={thanks.href}>
              <a href={thanks.href}>
                <span className="data-sources-flags">
                  {thanks.flags.map((flag) => (
                    <img key={flag} src={`/img/flags/${flag}.svg`} alt="" width="28" height="21" loading="lazy" />
                  ))}
                </span>
                <span className="data-sources-greeting" lang={thanks.wordLang}>
                  {thanks.word}
                </span>
                <span className="data-sources-name">{thanks.source}</span>
                <span className="data-sources-reason">{thanks.reason}</span>
              </a>
            </li>
          ))}
          <li className="data-sources-wide">
            <p className="data-sources-love">
              None of them endorses Pocket Nutrition. We just love their work. <span aria-hidden="true">♥</span>
            </p>
          </li>
        </ul>

        <p className="data-sources-credits">
          We combined and adapted these data. Several of these tables are under CC BY 4.0, and each source
          keeps its own terms: see the{' '}
          <a href="/docs/architecture/data-sources#credits-and-licences">full credits and licences</a>.
        </p>
      </div>
    </section>
  );
}
