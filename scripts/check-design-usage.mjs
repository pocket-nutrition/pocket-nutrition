#!/usr/bin/env node
/**
 * Fails when a file under src/ writes a value of the charter itself instead of reading a role.
 *
 * The design system's tokens.css has two layers: a palette (raw values, --leaf-deep, --mist…) and
 * roles (--page, --card, --action…). The site reads ROLES ONLY, so that a colour changed in the
 * design system reaches every page by itself. This check reports, outside src/css/vendor/:
 *
 *   - a colour literal: #1f3d29, rgb(), rgba(), hsl(), oklch()…, or a named colour in a stylesheet
 *     or in a fill/stroke/colour attribute;
 *   - a palette name: var(--leaf-deep), --mist… (the names are read from the vendored tokens.css,
 *     so a new palette entry is covered without touching this script);
 *   - a font written out: a font-family or font declaration that does not read var(--font-…);
 *   - a class of Tailwind's own palette: bg-emerald-50, text-white… The tools' Tailwind theme
 *     (src/styles/tailwind-tools.css) only knows colours mapped to roles.
 *
 * A legitimate exception goes in ALLOWED below, with its reason.
 *
 * Usage: npm run check:design   (also run by npm test, and so by the build)
 */
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, VENDOR_DIR} from './design-files.mjs';

const SRC_DIR = path.join(ROOT, 'src');
const CHECKED_EXTENSIONS = new Set(['.css', '.js', '.jsx', '.ts', '.tsx', '.mdx']);

/**
 * Exceptions. `file` is relative to the repository; `rules` lists what the file may contain
 * ('colour', 'palette', 'font', 'tailwind'); `reason` says why.
 */
export const ALLOWED = [
  {
    file: 'src/components/security-galaxy/security-galaxy.css',
    rules: ['colour'],
    reason:
      'The starry night section is kept exactly as on the live site. Its night sky (two greens, a ' +
      'warm white, a glow) has no role in the design system yet.',
  },
];

const NAMED_COLOURS = [
  'white', 'black', 'red', 'green', 'blue', 'yellow', 'orange', 'purple', 'pink', 'brown', 'gray',
  'grey', 'silver', 'gold', 'navy', 'teal', 'cyan', 'magenta', 'maroon', 'olive', 'lime', 'aqua',
  'fuchsia', 'indigo', 'violet', 'beige', 'ivory', 'tan', 'coral', 'salmon', 'crimson', 'khaki',
  'whitesmoke', 'gainsboro', 'lightgray', 'lightgrey', 'darkgray', 'darkgrey', 'dimgray', 'dimgrey',
];
const NAMED_COLOUR = `(?:${NAMED_COLOURS.join('|')})`;

const TAILWIND_PALETTE =
  'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|' +
  'indigo|violet|purple|fuchsia|pink|rose|white|black';
const TAILWIND_PREFIX =
  'bg|text|border(?:-[trblxy])?|ring|ring-offset|from|via|to|fill|stroke|outline|placeholder|divide|' +
  'decoration|accent|caret|shadow';

const HEX = /(?<![\w&-])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])/g;
const COLOUR_FUNCTION = /(?<![\w-])(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/g;
const CSS_NAMED = new RegExp(`:[^;{}]*?(?<![\\w-])(${NAMED_COLOUR})(?![\\w-(])`, 'g');
const ATTRIBUTE_NAMED = new RegExp(
  `(?:fill|stroke|color|background|backgroundColor|borderColor|stopColor|floodColor)\\s*[=:]\\s*[{"'\`\\s]*(${NAMED_COLOUR})(?![\\w-])`,
  'g',
);
const TAILWIND_CLASS = new RegExp(
  `(?<![\\w-])(?:[a-z-]+:)*(?:${TAILWIND_PREFIX})-(?:${TAILWIND_PALETTE})(?:-\\d{2,3})?(?:/\\d+)?(?![\\w-])`,
  'g',
);
const FONT_DECLARATION = /(?<![\w-])(font(?:-family)?)\s*:\s*([^;{}]+)/g;

/** Palette names: the custom properties of the first :root block of the vendored tokens.css. */
export function paletteNames() {
  const tokens = fs.readFileSync(path.join(VENDOR_DIR, 'tokens.css'), 'utf8');
  const stripped = stripCssComments(tokens);
  const firstBlock = /:root\s*\{([^}]*)\}/.exec(stripped);
  if (!firstBlock) {
    throw new Error('src/css/vendor/tokens.css has no :root block');
  }
  return [...firstBlock[1].matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1]);
}

function stripCssComments(text) {
  return text.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '));
}

/** Blanks comments so that prose ("a white card") is never read as code. Line numbers are kept. */
function stripComments(text, extension) {
  const withoutBlocks = stripCssComments(text);
  if (extension === '.css') {
    return withoutBlocks;
  }
  // Line comments, but not the `//` of a URL.
  return withoutBlocks.replace(/(^|[^:"'`\w])\/\/[^\n]*/g, (comment, lead) => lead + ' '.repeat(comment.length - lead.length));
}

function lineOf(text, index) {
  return text.slice(0, index).split('\n').length;
}

function listFiles(dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return full === VENDOR_DIR ? [] : listFiles(full);
    }
    return CHECKED_EXTENSIONS.has(path.extname(entry.name)) ? [full] : [];
  });
}

function scanFile(file, palettePattern) {
  const extension = path.extname(file);
  const relative = path.relative(ROOT, file);
  const allowedRules = new Set(ALLOWED.filter((entry) => entry.file === relative).flatMap((entry) => entry.rules));
  const text = stripComments(fs.readFileSync(file, 'utf8'), extension);
  const found = [];
  const report = (rule, match, what) => {
    if (!allowedRules.has(rule)) {
      found.push({file: relative, line: lineOf(text, match.index), rule, what});
    }
  };

  for (const match of text.matchAll(HEX)) {
    report('colour', match, `colour literal ${match[0]}`);
  }
  for (const match of text.matchAll(COLOUR_FUNCTION)) {
    report('colour', match, `colour literal ${match[0]}…)`);
  }
  for (const match of text.matchAll(extension === '.css' ? CSS_NAMED : ATTRIBUTE_NAMED)) {
    report('colour', match, `named colour "${match[1]}"`);
  }
  for (const match of text.matchAll(palettePattern)) {
    report('palette', match, `palette name ${match[0]} (read a role instead)`);
  }
  if (extension === '.css') {
    for (const match of text.matchAll(FONT_DECLARATION)) {
      const value = match[2].trim();
      if (value !== 'inherit' && !value.includes('var(--font-')) {
        report('font', match, `font written out: ${match[1]}: ${value}`);
      }
    }
  } else {
    for (const match of text.matchAll(TAILWIND_CLASS)) {
      report('tailwind', match, `Tailwind palette class ${match[0]} (use a role colour)`);
    }
  }
  return found;
}

/** Every violation under src/, as {file, line, rule, what}. */
export function findViolations() {
  const names = paletteNames().map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const palettePattern = new RegExp(`(?<![\\w-])(?:${names.join('|')})(?![\\w-])`, 'g');
  return listFiles(SRC_DIR).flatMap((file) => scanFile(file, palettePattern));
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isCli) {
  const violations = findViolations();
  for (const {file, line, what} of violations) {
    console.log(`${file}:${line}  ${what}`);
  }
  if (violations.length) {
    console.log(`\n${violations.length} value(s) written outside the design tokens. Read a role of src/css/vendor/tokens.css,`);
    console.log('or add a site role to the "Site roles" block of src/css/custom.css.');
    process.exit(1);
  }
  console.log('design usage: every file under src/ reads roles only');
}
