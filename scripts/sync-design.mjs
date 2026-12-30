#!/usr/bin/env node
/**
 * Copies the design system's stylesheets into src/css/vendor/ and records where each came from.
 *
 * The site writes no colour, shadow or font of its own: it ships a copy of
 *   pocket-nutrition-design  foundations/tokens.css   (palette, then roles)
 *   pocket-nutrition-design  foundations/blocks.css   (the blocks every site draws the same way)
 * SOURCES.json records each file's source commit and SHA-256.
 *
 * Usage, from this repository:
 *   npm run sync:design             refresh the copies from the committed sources
 *   npm run sync:design -- --check  exit 1 when the design clone has a newer version
 *
 * The design clone is the sibling folder ../pocket-nutrition-design, or the folder named by
 * PN_DESIGN_DIR. Only committed files are read: uncommitted edits are refused.
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  DESIGN_FILES,
  DESIGN_REPOSITORY,
  MANIFEST_PATH,
  ROOT,
  VENDOR_DIR,
  designDir,
  git,
  sha256,
} from './design-files.mjs';

function fail(message) {
  console.error(message);
  process.exit(1);
}

/** The file as committed in the design clone, refusing uncommitted edits. */
function committedSource(repo, sourcePath) {
  if (git(repo, ['status', '--porcelain', '--', sourcePath]).toString().trim()) {
    fail(`${DESIGN_REPOSITORY}/${sourcePath} has uncommitted changes: commit them first`);
  }
  const commit = git(repo, ['log', '-1', '--format=%H', '--', sourcePath]).toString().trim();
  if (!commit) {
    fail(`${DESIGN_REPOSITORY}/${sourcePath} is not committed in ${repo}`);
  }
  return {data: git(repo, ['show', `${commit}:${sourcePath}`]), commit};
}

function main() {
  const isCheck = process.argv.includes('--check');
  const repo = designDir();
  if (!fs.existsSync(repo)) {
    fail(`missing design clone: ${repo} (set PN_DESIGN_DIR to its folder)`);
  }

  const manifest = {};
  const drift = [];
  for (const [name, sourcePath] of Object.entries(DESIGN_FILES)) {
    const {data, commit} = committedSource(repo, sourcePath);
    const target = path.join(VENDOR_DIR, name);
    if (isCheck) {
      if (!fs.existsSync(target) || !fs.readFileSync(target).equals(data)) {
        drift.push(`${name} differs from ${DESIGN_REPOSITORY}@${commit.slice(0, 7)}:${sourcePath}`);
      }
      continue;
    }
    fs.mkdirSync(VENDOR_DIR, {recursive: true});
    fs.writeFileSync(target, data);
    manifest[name] = {repository: DESIGN_REPOSITORY, path: sourcePath, commit, sha256: sha256(data)};
  }

  if (isCheck) {
    drift.forEach((line) => console.log(line));
    process.exit(drift.length ? 1 : 0);
  }
  fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`synced ${Object.keys(manifest).length} files into ${path.relative(ROOT, VENDOR_DIR)}`);
}

main();
