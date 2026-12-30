/**
 * The design tokens as plain values, for the few places that cannot read a CSS variable: a
 * library that computes colours in JavaScript (the diagrams of the docs). Read at build time from
 * the vendored src/css/vendor/tokens.css, so these places follow the design system too.
 */
import fs from 'node:fs';
import path from 'node:path';
import {VENDOR_DIR} from './design-files.mjs';

/** Every custom property of tokens.css, each `var(--…)` reference replaced by its value. */
export function readDesignTokens() {
  const css = fs.readFileSync(path.join(VENDOR_DIR, 'tokens.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const raw = new Map([...css.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((match) => [match[1], match[2].trim()]));
  const resolve = (value, depth = 0) => {
    if (depth > 10) {
      throw new Error(`tokens.css: reference loop in "${value}"`);
    }
    return value.replace(/var\((--[\w-]+)\)/g, (_, name) => {
      if (!raw.has(name)) {
        throw new Error(`tokens.css: ${name} is not defined`);
      }
      return resolve(raw.get(name), depth + 1);
    });
  };
  return Object.fromEntries([...raw].map(([name, value]) => [name, resolve(value)]));
}

/** One token's plain value. Throws when the design system no longer has it. */
export function designToken(tokens, name) {
  if (!(name in tokens)) {
    throw new Error(`tokens.css has no ${name}: update the role name where it is read`);
  }
  return tokens[name];
}
