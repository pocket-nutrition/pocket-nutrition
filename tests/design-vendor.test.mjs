/**
 * The design system's stylesheets are copies (scripts/sync-design.mjs): never edited here, loaded
 * before the site's own styles, and the only place where a colour, a shadow or a font is written.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {test} from 'node:test';
import {
  DESIGN_FILES,
  MANIFEST_PATH,
  ROOT,
  VENDOR_DIR,
  designDir,
  git,
  sha256,
} from '../scripts/design-files.mjs';
import {ALLOWED, findViolations, paletteNames} from '../scripts/check-design-usage.mjs';

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

test('every design file has a vendored copy recorded in SOURCES.json', () => {
  assert.deepEqual(Object.keys(manifest).sort(), Object.keys(DESIGN_FILES).sort());
});

for (const [name, entry] of Object.entries(manifest)) {
  test(`${name} matches its recorded hash`, () => {
    const data = fs.readFileSync(path.join(VENDOR_DIR, name));
    assert.equal(
      sha256(data),
      entry.sha256,
      `${name} was edited by hand: change it in ${entry.repository} and run npm run sync:design`,
    );
  });

  test(`${name} is the recorded commit of the design repository`, (t) => {
    const repo = designDir();
    if (!fs.existsSync(repo)) {
      t.skip(`no clone of ${entry.repository} at ${repo}`);
      return;
    }
    let committed;
    try {
      committed = git(repo, ['show', `${entry.commit}:${entry.path}`]);
    } catch {
      t.skip(`${entry.repository} clone does not have ${entry.commit.slice(0, 7)} yet`);
      return;
    }
    assert.ok(committed.equals(fs.readFileSync(path.join(VENDOR_DIR, name))));
  });
}

test('the site loads the design files before its own stylesheet', () => {
  const config = fs.readFileSync(path.join(ROOT, 'docusaurus.config.js'), 'utf8');
  const positions = [
    ...Object.keys(DESIGN_FILES).map((name) => config.indexOf(`./src/css/vendor/${name}`)),
    config.indexOf('./src/css/custom.css'),
  ];
  assert.ok(positions.every((position) => position >= 0), 'a stylesheet is missing from customCss');
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
});

test('the palette is read from the vendored tokens', () => {
  const names = paletteNames();
  assert.ok(names.includes('--leaf-deep'));
  assert.ok(!names.includes('--action'), 'a role was read as a palette name');
});

test('no file under src/ writes a colour, a palette name or a font itself', () => {
  const violations = findViolations().map(({file, line, what}) => `${file}:${line}  ${what}`);
  assert.deepEqual(violations, []);
});

test('every exception names a file that exists and gives its reason', () => {
  for (const entry of ALLOWED) {
    assert.ok(fs.existsSync(path.join(ROOT, entry.file)), `${entry.file} does not exist`);
    assert.ok(entry.reason.length > 20, `${entry.file} needs a reason`);
    assert.ok(entry.rules.length > 0, `${entry.file} allows nothing`);
  }
});
