import React, {type ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {AppPhone, TodayEndScreen} from '../app-phone/AppPhone';
import './get-apps.css';

interface Action {
  label: string;
  href: string;
  /** The main action of a platform is filled; the others are outlined. */
  isPrimary?: boolean;
}

interface Platform {
  name: string;
  /** Where the app stands on this platform: available today, or on its way. */
  status: ReactNode;
  text: string;
  actions: Action[];
}

/**
 * Facts on 2026-12-30: Android ships today as a signed app file or through Obtainium
 * (docs/install/android, Android 8.0 or later) and F-Droid is coming; the App Store listing is in
 * review, so the iPhone app is built from its source for now. No store logo and no official
 * badge: plain buttons and status pills.
 */
const PLATFORMS: Platform[] = [
  {
    name: 'Android',
    status: (
      <>
        <span className="home-pill is-ok">Available today</span>
        <span className="home-pill is-soon">F-Droid · coming soon</span>
      </>
    ),
    text: 'Install the signed app file, or add the app to Obtainium and updates arrive on their own.',
    actions: [
      {label: 'Install on Android', href: '/docs/install/android', isPrimary: true},
      {label: 'Add to Obtainium', href: 'obtainium://add/https://github.com/pocket-nutrition/android'},
    ],
  },
  {
    name: 'iPhone',
    status: <span className="home-pill is-soon">App Store · in review</span>,
    text: 'Apple is reviewing the App Store listing. Until it is live, you can build the app from its source.',
    actions: [{label: 'Build from source', href: 'https://github.com/pocket-nutrition/ios'}],
  },
];

/**
 * "Get the apps" (#apps, where the hero's and the bar's "Get the app" land): the phone and the
 * dish on the left, one row per platform on the right with what can be installed today.
 */
export default function GetApps() {
  const dishAvif = useBaseUrl('/img/hero/plate-dish.avif');
  const dishJpeg = useBaseUrl('/img/hero/plate-dish.jpg');

  return (
    <section className="get-apps" id="apps" aria-labelledby="apps-heading">
      <div className="wrap get-apps-split">
        <div className="get-apps-visual" aria-hidden="true">
          <div className="get-apps-plate">
            <picture>
              <source srcSet={dishAvif} type="image/avif" />
              <img src={dishJpeg} width="960" height="960" alt="" loading="lazy" decoding="async" />
            </picture>
          </div>
          <AppPhone className="get-apps-phone">
            <TodayEndScreen />
          </AppPhone>
        </div>

        <div>
          <p className="kicker">Get the apps</p>
          <h2 className="home-h2" id="apps-heading">
            Pocket Nutrition <em>on your phone.</em>
          </h2>
          <p className="home-lead get-apps-lead">
            Android is ready today. The App Store listing is on its way. Open source, no ads, no trackers.
          </p>

          <div className="get-apps-rows">
            {PLATFORMS.map((platform) => (
              <div className="get-apps-row" key={platform.name}>
                <header>
                  <h3>{platform.name}</h3>
                  <span className="get-apps-status">{platform.status}</span>
                </header>
                <p className="get-apps-text">{platform.text}</p>
                <p className="get-apps-actions">
                  {platform.actions.map((action) => (
                    <a
                      className={action.isPrimary ? 'btn btn-primary' : 'btn btn-ghost'}
                      href={action.href}
                      key={action.href}>
                      {action.label}
                    </a>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
