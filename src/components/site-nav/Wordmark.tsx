import React from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import './site-nav.css';

interface WordmarkProps {
  href: string;
  /** The site's name after the wordmark (Docs, Food Dataset); the website itself has none. */
  suffix?: string;
  className?: string;
  /**
   * The background it sits on. On a light bar the app icon's green tile carries the symbol, since the
   * notebook's pages need a dark ground to read; on the dark footer the bare symbol already has one.
   */
  tone?: 'light' | 'dark';
}

export default function Wordmark({href, suffix, className, tone = 'light'}: WordmarkProps) {
  const symbol = useBaseUrl(tone === 'light' ? '/img/favicon.svg' : '/img/symbol-micro-on-dark.svg');
  return (
    <a
      className={clsx('pn-wordmark', className)}
      href={href}
      aria-label={suffix ? `Pocket Nutrition ${suffix}` : 'Pocket Nutrition'}>
      {tone === 'light' ? (
        <img className="pn-wordmark-tile" src={symbol} alt="" width={34} height={34} />
      ) : (
        <img className="pn-wordmark-symbol" src={symbol} alt="" width={33} height={30} />
      )}
      pocket<span className="pn-wordmark-mark">·</span>nutrition
      {suffix && <span className="pn-wordmark-suffix">{suffix}</span>}
    </a>
  );
}
