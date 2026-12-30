/**
 * The design system files this site ships a copy of, and where each copy lives.
 *
 * The copies sit under src/css/vendor/ because the Docker build only sees this repository.
 * scripts/sync-design.mjs refreshes them from the committed files of the design repository,
 * and tests/design-vendor.test.mjs fails when a copy is edited by hand.
 */
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const VENDOR_DIR = path.join(ROOT, 'src', 'css', 'vendor');
export const MANIFEST_PATH = path.join(VENDOR_DIR, 'SOURCES.json');

export const DESIGN_REPOSITORY = 'pocket-nutrition-design';

/** Vendored file name → its path in the design repository. Order is the order of loading. */
export const DESIGN_FILES = {
  'tokens.css': 'foundations/tokens.css',
  'blocks.css': 'foundations/blocks.css',
};

/** The design clone: PN_DESIGN_DIR, or the sibling folder next to this repository. */
export function designDir() {
  return process.env.PN_DESIGN_DIR
    ? path.resolve(process.env.PN_DESIGN_DIR)
    : path.resolve(ROOT, '..', DESIGN_REPOSITORY);
}

export function sha256(data) {
  return createHash('sha256').update(data).digest('hex');
}

/** Runs git in a repository and returns its raw output. Throws when git fails. */
export function git(repo, args) {
  return execFileSync('git', ['-C', repo, ...args], {stdio: ['ignore', 'pipe', 'pipe']});
}
