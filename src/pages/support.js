import React, { useState, useEffect } from 'react';
import Head from '@docusaurus/Head';
import '../css/privacy.css';
import SiteNav from '../components/site-nav/SiteNav';
import SiteFooter from '../components/site-footer/SiteFooter';
import SupportEmail from '../components/SupportEmail';

export default function Support() {
  return (
    <div className="site-page">
      <Head>
        <title>Support — Pocket Nutrition</title>
        <meta
          name="description"
          content="How to contact Pocket Nutrition for questions about the mobile apps, your vault account, or the privacy policy."
        />
        <link rel="canonical" href="https://pocketnutrition.org/support" />
        <meta name="robots" content="index,follow" />
      </Head>

      <SiteNav />

      <div className="pn-privacy site-page-main">
        <main className="wrap">
          <h1 className="pn-title">Support</h1>
          <p className="meta">Pocket Nutrition mobile apps (iOS and Android)</p>

          <div className="callout pn-notice">
            <p>
              <strong>Write to <SupportEmail />.</strong>
            </p>
          </div>

          <h2>What to write about</h2>

          <ul>
            <li>A question about the app, or something that does not work as you expect.</li>
            <li>
              Your vault account, or a question about the{' '}
              <a href="/privacy">privacy policy</a> or the <a href="/terms">terms of use</a>.
            </li>
            <li>
              A food whose values look wrong. You can also use &ldquo;Report an inaccuracy&rdquo; in
              the app, on the food itself; it needs a vault account.
            </li>
          </ul>

          <p>
            To help us, say which app you use (iPhone or Android) and its version, shown in the
            app&rsquo;s About screen.
          </p>

          <h2>Before you write</h2>

          <ul>
            <li>
              <strong>Never send your vault passphrase.</strong> We never ask for it, and we cannot
              recover it: your journal is encrypted with keys we never receive.
            </li>
            <li>
              Your journal stays on your phone. We cannot see your meals, so describe what you see on
              the screen, or attach a screenshot.
            </li>
          </ul>

          <h2>Bugs and ideas in public</h2>

          <p>
            The apps are open source. You can also report a bug or suggest an idea on their public
            issue trackers:{' '}
            <a href="https://github.com/pocket-nutrition/ios/issues" rel="noopener">iOS</a> ·{' '}
            <a href="https://github.com/pocket-nutrition/android/issues" rel="noopener">Android</a>.
            Anything posted there is public, so do not include personal data.
          </p>
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}