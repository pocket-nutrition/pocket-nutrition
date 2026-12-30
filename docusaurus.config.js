// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';
import {designToken, readDesignTokens} from './scripts/design-roles.mjs';

/**
 * Mermaid computes its colours in JavaScript, so it cannot read a CSS variable: it gets the plain
 * value of each role, read from the vendored design tokens when the site is built.
 */
const DESIGN_TOKENS = readDesignTokens();
/** @param {string} role */
const role = (role) => designToken(DESIGN_TOKENS, role);

/**
 * Class roots for every Tailwind-based tool page, kept in one place since both the Tailwind
 * plugin below and each tool's own stylesheet (src/styles/tailwind-tools.css) need the list.
 */
const TAILWIND_TOOL_ROOTS = ['.pn-calculator', '.pn-examples'];

/**
 * Registers @tailwindcss/postcss so Tailwind-based tool pages (/calculator, ported from
 * pocket-nutrition-sandbox; /examples, ported from pocket-nutrition-showcase) can use
 * Tailwind utility classes. Preflight is intentionally not imported anywhere (see
 * src/styles/tailwind-tools.css), so this only ever adds utility classes to the shared CSS
 * bundle — it never resets base elements for the rest of the site.
 * @returns {import('@docusaurus/types').Plugin}
 */
function tailwindPlugin() {
  return {
    name: 'tailwind-postcss',
    configurePostCss(postcssOptions) {
      postcssOptions.plugins.push(require('@tailwindcss/postcss'));
      postcssOptions.plugins.push(require('./postcss-scope-tailwind.cjs')(TAILWIND_TOOL_ROOTS));
      return postcssOptions;
    },
  };
}

/**
 * Mirrors the calculator's old Vite dev proxy (`/api` → the live API) for `docusaurus start`,
 * so the calculator and examples pages' relative fetch('/api/...') calls also work outside of
 * the nginx-fronted production build.
 * @returns {import('@docusaurus/types').Plugin}
 */
function calculatorDevProxyPlugin() {
  return {
    name: 'calculator-dev-proxy',
    configureWebpack() {
      return {
        devServer: {
          proxy: [
            {
              context: ['/api'],
              target: 'https://api.pocketnutrition.org',
              changeOrigin: true,
              pathRewrite: { '^/api': '' },
              // The API only accepts cross-origin calls from the production website, and browsers
              // send an Origin header on every POST: drop the localhost one so the dev server's
              // calls pass like nginx's do in production.
              /** @param {import('http').ClientRequest} proxyReq */
              onProxyReq(proxyReq) {
                proxyReq.removeHeader('origin');
              },
            },
          ],
        },
      };
    },
  };
}

/** @type {import('@docusaurus/types').Config} */
const config = {
  plugins: [tailwindPlugin, calculatorDevProxyPlugin],

  title: 'Pocket Nutrition',
  tagline: "Simple, open nutrition for everyone",
  favicon: 'img/favicon.svg',
  // The SVG favicon above is the one current browsers pick. The ICO (16, 32 and 48 px) is for those
  // that read no SVG; sizes="32x32" keeps Chrome from preferring it. iOS asks for the touch icon.
  headTags: [
    {tagName: 'link', attributes: {rel: 'icon', href: '/favicon.ico', sizes: '32x32'}},
    {tagName: 'link', attributes: {rel: 'apple-touch-icon', href: '/apple-touch-icon.png'}},
  ],

  future: {
    v4: true,
  },

  // The published site. A preview build sets SITE_URL to its own address.
  url: process.env.SITE_URL || 'https://pocketnutrition.org',
  baseUrl: '/',
  trailingSlash: false,

  organizationName: 'pocket-nutrition',
  projectName: 'website',

  onBrokenLinks: 'throw',

  markdown: {
    // Architecture diagrams are written as Mermaid code blocks (```mermaid) in the docs.
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],
  clientModules: ['./src/client/d3-transition.js'],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        // Technical documentation (self-hosting first), served under /docs. The website repo
        // is private, so pages carry no "edit this page" link.
        docs: {
          path: 'docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: {
          // The design system's tokens and shared blocks first (copies, see scripts/sync-design.mjs),
          // then the site's own stylesheet, which reads their roles.
          customCss: ['./src/css/vendor/tokens.css', './src/css/vendor/blocks.css', './src/css/custom.css'],
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'light',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      prism: {
        theme: prismThemes.github,
        additionalLanguages: ['bash'],
      },
      // Diagrams in the site's look: mint boxes with a green edge on the white page, soft amber
      // notes. Only Mermaid's `base` theme accepts these variables, and Mermaid computes its colours
      // in script: each one is the plain value of a design role, read from the vendored tokens.
      mermaid: {
        theme: {light: 'base', dark: 'base'},
        options: {
          themeVariables: {
            fontFamily: role('--font-body'),
            fontSize: '15px',
            background: role('--page'),
            primaryColor: role('--tint'),
            primaryBorderColor: role('--emphasis'),
            primaryTextColor: role('--text'),
            mainBkg: role('--tint'),
            nodeBorder: role('--emphasis'),
            edgeLabelBackground: role('--page'),
            secondaryColor: role('--ok-soft'),
            tertiaryColor: role('--page'),
            lineColor: role('--text-soft'),
            noteBkgColor: role('--warn-soft'),
            noteBorderColor: role('--accent'),
            noteTextColor: role('--text'),
            clusterBkg: role('--page'),
            clusterBorder: role('--line-strong'),
          },
        },
      },
      // The theme navbar only renders on the documentation, where it is the Docs bar under the
      // shared group bar (src/theme/Navbar). The other sites of the group sit in that group bar,
      // so this bar only lists the docs' own sections. The footer is the shared one
      // (src/theme/Footer), so it takes no config here.
      navbar: {
        items: [
          {
            to: '/docs/architecture/overview',
            label: 'Architecture',
            position: 'right',
            activeBaseRegex: '^/docs/architecture',
          },
          {
            to: '/docs/contribute/knowledge-editor',
            label: 'Contribute',
            position: 'right',
            activeBaseRegex: '^/docs/contribute',
          },
          {
            to: '/docs/self-hosting/overview',
            label: 'Self-hosting',
            position: 'right',
            activeBaseRegex: '^/docs/self-hosting',
          },
        ],
      },
    }),
};

export default config;
