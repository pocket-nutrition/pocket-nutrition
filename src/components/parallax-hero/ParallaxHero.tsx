import React, {useRef} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useParallax from '../parallax/useParallax';
import '../parallax/parallax.css';
import {AppPhone, DaySummary, TodayScreen} from '../app-phone/AppPhone';
import './parallax-hero.css';

/** Camera icon, filled, on a 24-unit grid: the plate photo, one of the ways to log a meal. */
const PHOTO_ICON =
  'M9 4 7.2 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.2L15 4H9zm3 4.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z';

/**
 * Homepage hero: the pitch on the left, a layered scene on the right. The photographed dish is in
 * full view; the phone, on its left, shows today's app interface (AppPhone.tsx) and the day
 * summary card sits on the plate. Each scene layer declares its scroll speed in data-speed (0.5
 * and 0.8 drift behind, 1.5 and 2 pass in front); the copy column never moves.
 */
export default function ParallaxHero() {
  const heroRef = useRef<HTMLElement>(null);
  const dishAvif = useBaseUrl('/img/hero/plate-dish.avif');
  const dishJpeg = useBaseUrl('/img/hero/plate-dish.jpg');
  useParallax(heroRef);

  return (
    <section className="hero parallax-hero parallax-scene" ref={heroRef} aria-labelledby="hero-heading">
      <div className="wrap parallax-hero-grid">
        <div className="parallax-hero-copy">
          <p className="kicker">iPhone &amp; Android · 100% open source</p>
          <h1 id="hero-heading">
            {/* Non-breaking hyphens keep "store-bought" and "home-cooked" on one line each. */}
            From store&#8209;bought to home&#8209;cooked. Pocket Nutrition <em>does the math.</em>
          </h1>
          <p className="lead">
            Scan a packaged product, photograph your plate or just say what you ate. Pocket Nutrition
            accounts for how you cook, and your meals stay on your phone.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href="#apps">Get the app</a>
            <a className="btn btn-ghost" href="/calculator">Try it in your browser</a>
          </div>
          <p className="oss-note">
            <span className="dot" /> Open source under <a href="#open-source">AGPL-3.0 &amp; MPL-2.0</a>. No ads, no
            trackers.
          </p>
        </div>

        <div
          className="parallax-hero-scene"
          role="img"
          aria-label="The Pocket Nutrition app on a phone, beside a photographed plate of grilled chicken, rice and peppers. Its Today screen lists breakfast at 420 kcal and lunch at 612 kcal, the foods of the plate. A day summary card shows 1,032 of 2,100 kcal, 1,068 left, with protein, carbs and fat. A label says the dish is recognised from a plate photo.">
          <div className="parallax-hero-layer" data-speed="0.5">
            <div className="parallax-hero-plate">
              <picture>
                <source srcSet={dishAvif} type="image/avif" />
                <img src={dishJpeg} width="960" height="960" alt="" decoding="async" />
              </picture>
            </div>
          </div>
          <div className="parallax-hero-layer" data-speed="0.8">
            <span className="parallax-hero-leaf is-top" />
            <span className="parallax-hero-leaf is-right" />
            <span className="parallax-hero-leaf is-low" />
          </div>
          <div className="parallax-hero-layer" data-speed="1.5">
            <AppPhone className="parallax-hero-phone">
              <TodayScreen />
            </AppPhone>
            <div className="app-float parallax-hero-summary">
              <DaySummary />
            </div>
          </div>
          <div className="parallax-hero-layer" data-speed="2">
            <p className="parallax-hero-feature">
              <span className="parallax-hero-tool">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={PHOTO_ICON} />
                </svg>
              </span>
              <span>
                Plate photo
                <small>the dish is recognised</small>
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
