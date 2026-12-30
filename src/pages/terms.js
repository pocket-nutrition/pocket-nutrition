import React, { useState, useEffect } from 'react';
import Head from '@docusaurus/Head';
import '../css/privacy.css';
import SiteNav from '../components/site-nav/SiteNav';
import SiteFooter from '../components/site-footer/SiteFooter';
import SupportEmail from '../components/SupportEmail';

export default function Terms() {
  return (
    <div className="site-page">
      <Head>
        <title>Terms of Use — Pocket Nutrition</title>
        <meta
          name="description"
          content="Terms of use for Pocket Nutrition apps and servers: free and open source, nutrition values are estimates, and voice/photo recognition is an experimental service."
        />
        <link rel="canonical" href="https://pocketnutrition.org/terms" />
        <meta name="robots" content="index,follow" />
      </Head>

      <SiteNav />

      <div className="pn-privacy site-page-main">
        <main className="wrap">
          <h1 className="pn-title">Terms of Use</h1>
          <p className="meta">
            Pocket Nutrition (iOS, Android, and Project Servers) · Last updated: December 28, 2026
          </p>

          <div className="callout pn-notice">
            <p>
              <strong>
                In short: the apps are free and open source, nutritional values are estimates, and
                photo and voice recognition is an experimental service with limited capacity.
              </strong>{' '}
              How your data is handled is described in the <a href="/privacy">privacy policy</a>.
            </p>
          </div>

          <h2>The Apps &amp; Licenses</h2>

          <p>
            The Pocket Nutrition apps are free. Their source code is public under the{' '}
            <a href="https://www.mozilla.org/MPL/2.0/" rel="noopener">MPL-2.0</a> license, and the
            project&rsquo;s servers under the{' '}
            <a href="https://www.gnu.org/licenses/agpl-3.0.html" rel="noopener">AGPL-3.0</a> (or later).
            They are provided &ldquo;as is&rdquo;, without warranty of any kind, as stated in those
            licenses.
          </p>

          <h2>Nutrition Figures &amp; Medical Disclaimer</h2>

          <p>
            Nutritional values are estimates computed from public food databases, product labels, and
            cooking-yield models. They may contain errors and are provided for informational purposes
            only — <strong>they do not constitute medical or dietary advice</strong>. If you manage a
            medical condition, consult a qualified healthcare professional. If a value looks wrong,
            you can report it directly from the app.
          </p>

          <h2>Photo and Voice Recognition</h2>

          <p>
            Photo and voice recognition is an experimental feature provided with limited capacity and
            may be slowed down, rate-limited, or interrupted at any time. The project&rsquo;s default
            recognition server is currently restricted to authorized test accounts, though you can
            connect your own compatible server in the app (Settings › Servers › Photo and voice recognition).
          </p>

          <p>
            Details on how recordings and photos are processed and discarded are covered in our{' '}
            <a href="/privacy">privacy policy</a>.
          </p>

          <h2>The Cloud Vault</h2>

          <p>
            The cloud vault is optional and stores an end-to-end encrypted copy of your journal. Only
            you hold your passphrase: if you lose it and have no logged-in device left, we cannot
            recover your data. You can delete your vault account at any time from the app.
          </p>

          <h2>Fair Use</h2>

          <p>
            Do not use the project&rsquo;s servers in a way that disrupts the service for others (such
            as automated bulk scraping or abuse). We reserve the right to rate-limit or block abusive
            traffic. If you need higher volume, you can self-host the backend using our{' '}
            <a href="https://github.com/pocket-nutrition" rel="noopener">open-source repositories</a>.
          </p>

          <h2>Contact and Changes</h2>

          <p>
            For any question, write to <SupportEmail /> (or visit our{' '}
            <a href="/support">support page</a>). If these terms change, the date at the top will be
            updated and every revision remains visible in our public Git history.
          </p>
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}