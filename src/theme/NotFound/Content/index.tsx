import React from 'react';
import clsx from 'clsx';
import type {Props} from '@theme/NotFound/Content';

/**
 * An address that leads nowhere, on the site and in the docs: the error block every Pocket
 * Nutrition site shares (pn-error, from the design system's blocks.css).
 */
export default function NotFoundContent({className}: Props) {
  return (
    <main className={clsx('site-not-found', className)}>
      <div className="pn-error">
        <p className="pn-error-code" aria-hidden="true">
          404
        </p>
        <div className="pn-error-body">
          <p className="pn-error-kicker">Page not found</p>
          <h1 className="pn-error-title">This page does not exist</h1>
          <p className="pn-error-text">The link may be old, or the page may have moved.</p>
          <div className="pn-error-actions">
            <a className="pn-error-action pn-error-action-primary" href="/">
              Back to the home page
            </a>
            <a className="pn-error-action pn-error-action-ghost" href="/docs">
              Read the docs
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
