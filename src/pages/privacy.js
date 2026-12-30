import React from 'react';
import Head from '@docusaurus/Head';
import '../css/privacy.css';
import SiteNav from '../components/site-nav/SiteNav';
import SiteFooter from '../components/site-footer/SiteFooter';
import SupportEmail from '../components/SupportEmail';

export default function Privacy() {
  return (
    <div className="site-page">
      <Head>
        <title>Privacy Policy — Pocket Nutrition</title>
        <meta
          name="description"
          content="Privacy policy for Pocket Nutrition. No ads, no trackers: your food journal stays on your device unless you enable the optional encrypted cloud vault."
        />
        <link rel="canonical" href="https://pocketnutrition.org/privacy" />
        <meta name="robots" content="index,follow" />
      </Head>

      <SiteNav />

      <div className="pn-privacy site-page-main">
        <main className="wrap">
          <h1 className="pn-title">Privacy Policy</h1>
          <p className="meta">
            Pocket Nutrition (iOS, Android, and Web Services) · Last updated: December 28, 2026
          </p>

          <div className="callout pn-notice">
            <p>
              <strong>In short: your food journal stays on your phone, unless you create a cloud vault account.</strong>{' '}
              There are no ads, no trackers, no analytics, and no third-party data-collection SDKs.
              Searching foods requires no account. The <strong>cloud vault is optional</strong> (username only, no email):
              it stores an end-to-end encrypted copy of your journal that we cannot read, and enables optional voice and photo meal capture. The same account is needed to report an inaccuracy or vote on food data.
            </p>
          </div>

          <h2>What Stays on Your Device</h2>

          <p>
            Your logged meals and daily-targets profile (such as birth year, sex, pregnancy/breastfeeding status,
            activity level, height, and weight logs) are stored locally in private app storage on your device.
          </p>

          <ul>
            <li>
              <strong>iOS:</strong> Included in your personal device backups (iCloud or computer) if you have system backups enabled.
            </li>
            <li>
              <strong>Android:</strong> Excluded from Android Auto Backup so your journal is not automatically copied to Google Drive.
            </li>
          </ul>

          <p>
            Without a cloud vault account, we never receive this data. Uninstalling the app permanently deletes it,
            and we cannot restore it for you.
          </p>

          <h2>What Is Sent to Our Servers</h2>

          <p>
            When you actively use online features, the app communicates with our servers (<code>pocketnutrition.org</code>)
            and with <strong>Open Food Facts</strong> (<code>openfoodfacts.org</code>) to display product images.
            Our traffic is routed through <strong>Cloudflare</strong> for security and encryption in transit.
          </p>

          <table>
            <thead>
              <tr>
                <th>Action</th>
                <th>Data sent</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Searching for food</td>
                <td>Your search query and app language.</td>
              </tr>
              <tr>
                <td>Scanning a barcode</td>
                <td>The barcode number only (camera frames stay on your device).</td>
              </tr>
              <tr>
                <td>Analyzing a meal</td>
                <td>Ingredient names, quantities, units, cooking methods, and raw/cooked state.</td>
              </tr>
              <tr>
                <td>Calculating daily targets</td>
                <td>Nothing personal — reference tables are downloaded and calculated locally on your phone.</td>
              </tr>
              <tr>
                <td>Recognition server messages</td>
                <td>Your app language, to show the server&rsquo;s messages.</td>
              </tr>
              <tr>
                <td>Reporting an inaccuracy</td>
                <td>Food name, suggested corrections, free-text notes, basic app/OS version headers, and a code computed from your vault account. Do not include personal information in free text.</td>
              </tr>
              <tr>
                <td>Voting on food data (Food Dataset website)</td>
                <td>The data voted on, your vote, and the same code.</td>
              </tr>
            </tbody>
          </table>

          <p>
            Apart from reports and votes, these requests do not include your vault account. None of them includes a device ID,
            advertising ID, or tracking cookies.
          </p>

          <h3>Reports and Votes</h3>
          <p>
            Reporting an inaccuracy or voting requires a vault account. Only our team reads your report. It is linked to a code
            from your account, not to your name, and deleted after <strong>12 months</strong>. The code is always the same for one
            account: it lets us limit abuse and block an account that sends harmful reports. The server that stores reports never
            receives your username or passphrase; only the operator of the vault can find the account behind a code.
          </p>
          <p>
            Your vote is kept with the same code, so that voting again replaces it. Only vote totals are public, never who voted.
          </p>
          <p>
            Signing in on the Food Dataset website (<code>community.pocketnutrition.org</code>) sets one cookie, needed to keep you
            signed in for up to one hour. Your browser also remembers which votes you cast on that site.
          </p>

          <h3>Technical Server Logs</h3>
          <p>
            For security and diagnostics, our servers temporarily log incoming request metadata (timestamp, IP address,
            country, and requested URL). Request payloads (meal lists, vault contents, photos, or audio) are not logged.
            Logs are automatically deleted after <strong>30 days</strong> and are never shared or used for profiling.
          </p>

          <h2>Optional Features: Cloud Vault, Voice &amp; Photo Capture</h2>

          <h3>End-to-End Encrypted Cloud Vault</h3>
          <p>
            You can optionally create a vault account using only a username and a passphrase (no email required).
            Your journal and daily-targets profile are encrypted on your device before upload using keys derived from your passphrase.
            <strong>Your passphrase and decryption keys never leave your device</strong> — we cannot read your vault or reset a forgotten passphrase.
          </p>
          <p>
            If you access your vault through our read-only web viewer (<code>me.pocketnutrition.org</code>),
            decryption happens entirely inside your browser and nothing is stored once you log out or close the tab.
          </p>
          <p>
            To prevent bulk account creation, the vault counts how many accounts are created from the same connection each day.
            The IP address is used for that count in memory only and is never stored with your account.
          </p>

          <h3>Voice and Photo Meal Capture</h3>
          <p>
            Voice and photo capture are optional features available with a vault account (or via a self-hosted recognition server you configure in Settings).
          </p>
          <ul>
            <li>
              <strong>Photos:</strong> Location data (EXIF) and camera metadata are stripped on your phone before upload.
              Photos taken in-app are not saved to your photo library.
            </li>
            <li>
              <strong>Audio:</strong> Recordings are transmitted only when you trigger voice capture.
            </li>
            <li>
              <strong>Processing &amp; Retention:</strong> Media is processed solely to identify foods and is immediately discarded once the encrypted result is delivered to your vault, or after 48 hours at the latest.
              The app then deletes that result from your vault once its foods are added to your journal, or after 7 days at the latest: no history of your captures is kept.
            </li>
          </ul>

          <h2>Device Permissions &amp; Third-Party Sharing</h2>

          <ul>
            <li>
              <strong>Camera &amp; Microphone:</strong> Used strictly on demand to scan barcodes, photograph meals, or record voice descriptions.
            </li>
            <li>
              <strong>Photo Library:</strong> The app does not access your full library; when you pick an existing image, only that single file is shared via the system picker.
            </li>
            <li>
              <strong>No Tracking or Selling:</strong> We do not collect contacts, location, or health store permissions, and we never sell, rent, or share personal data for advertising.
            </li>
          </ul>

          <h2>Your Rights (GDPR) &amp; Data Deletion</h2>

          <p>
            Under the GDPR, you have the right to access, rectify, and erase your personal data.
            If you use a cloud vault, you can permanently delete your account and all stored records at any time
            from the app&rsquo;s vault settings (deleted accounts are purged from encrypted server backups within <strong>14 days</strong>).
          </p>

          <p>
            For privacy questions or requests, contact us at{' '}
            <SupportEmail /> or visit our{' '}
            <a href="/support">support page</a>.
          </p>

          <h2>Data Sources &amp; Open Source</h2>

          <p>
            Nutritional data comes from the public food tables of more than ten countries
            and from <a href="https://world.openfoodfacts.org" rel="noopener">Open Food Facts</a> (ODbL):
            see the <a href="/docs/architecture/data-sources#credits-and-licences">full credits and licences</a>.
            Pocket Nutrition is open source under the <a href="https://www.mozilla.org/MPL/2.0/" rel="noopener">MPL-2.0</a> license.
          </p>

          <h2>Changes to This Policy</h2>

          <p>
            Any updates to this policy will be reflected by the date at the top of this page and tracked in our public Git history.
          </p>
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}