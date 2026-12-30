import React from 'react';
import clsx from 'clsx';
import Admonition from '@theme-original/Admonition';
import type AdmonitionType from '@theme/Admonition';
import type {WrapperProps} from '@docusaurus/types';

type Props = WrapperProps<typeof AdmonitionType>;

/** The kind of notice each callout type is: careful, or it failed. The others are for information. */
const NOTICE_KIND: Record<string, string> = {
  caution: 'pn-notice-warn',
  warning: 'pn-notice-warn',
  danger: 'pn-notice-bad',
};

/**
 * A callout of the docs is the notice block every Pocket Nutrition site shares (pn-notice, from
 * the design system's blocks.css): the theme keeps its markup, the block gives it its look.
 */
export default function AdmonitionWrapper(props: Props) {
  return <Admonition {...props} className={clsx('pn-notice', NOTICE_KIND[props.type], props.className)} />;
}
