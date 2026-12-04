#!/usr/bin/env node

/**
 * Tests for scripts/vale-scope.mjs, which keeps the vale-autofix workflow to the lines a PR changed.
 *
 * Usage:
 *   node --test scripts/test-vale-scope.mjs
 */

import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { changedRanges, filterViolations, outOfScopeFiles } from './vale-scope.mjs';

const SCRIPT = fileURLToPath(new URL('./vale-scope.mjs', import.meta.url));
const lines = n => Array.from({ length: n }, (_, i) => `line ${i + 1}`).join('\n') + '\n';
const fresh = n => Array.from({ length: n }, (_, i) => `a brand new paragraph number ${i + 1} about something else`).join('\n') + '\n';

/** A repo with a `dev` branch and a `feature` branch that edits line 3 of a.md and adds new.md. */
function makeRepo() {
  const dir = mkdtempSync(join(tmpdir(), 'vale-scope-'));
  const sh = (...a) => execFileSync('git', a, { cwd: dir, encoding: 'utf8' });
  sh('init', '-q', '-b', 'dev');
  sh('config', 'user.email', 't@example.com');
  sh('config', 'user.name', 'T');
  mkdirSync(join(dir, 'docs'));
  writeFileSync(join(dir, 'docs/a.md'), lines(10));
  writeFileSync(join(dir, 'docs/b.md'), lines(5));
  sh('add', '-A'); sh('commit', '-q', '-m', 'base');
  sh('switch', '-q', '-c', 'feature');
  writeFileSync(join(dir, 'docs/a.md'), lines(10).replace('line 3\n', 'edited 3\n'));
  writeFileSync(join(dir, 'docs/new.md'), fresh(4));
  sh('add', '-A'); sh('commit', '-q', '-m', 'feature');
  return { dir, sh };
}

const inRepo = (dir, fn) => {
  const before = process.cwd();
  process.chdir(dir);
  try { return fn(); } finally { process.chdir(before); }
};

test('changedRanges: the lines a PR changed, and null for a page it adds', () => {
  const { dir } = makeRepo();
  const r = inRepo(dir, () => changedRanges({ base: 'dev' }));
  assert.deepEqual(r, { 'docs/a.md': [[3, 3]], 'docs/new.md': null });
  assert.ok(!('docs/b.md' in r), 'a page the PR did not touch is not listed');
});

test('changedRanges: a cloned page (git sees a copy) is checked only where it differs from its source', () => {
  const { dir, sh } = makeRepo();
  writeFileSync(join(dir, 'docs/clone.md'), lines(10).replace('line 6\n', 'clone line 6\n'));
  sh('add', '-A'); sh('commit', '-q', '-m', 'clone a page');
  const r = inRepo(dir, () => changedRanges({ base: 'dev' }));
  assert.deepEqual(r['docs/clone.md'], [[6, 6]], 'only the line that differs from the page it was copied from');
});

test('changedRanges can be limited to a list of files', () => {
  const { dir } = makeRepo();
  assert.deepEqual(inRepo(dir, () => changedRanges({ base: 'dev', listText: 'docs/new.md\n' })), { 'docs/new.md': null });
});

test('filterViolations keeps a violation only on a changed line, or anywhere in a new page', () => {
  const ranges = { 'docs/a.md': [[3, 3], [7, 8]], 'docs/new.md': null };
  const v = (path, line) => ({ path, line, check: 'Netwrix.X', message: 'm' });
  const kept = filterViolations([v('docs/a.md', 3), v('docs/a.md', 5), v('docs/a.md', 8), v('docs/a.md', 9), v('docs/new.md', 99), v('docs/b.md', 1)], ranges);
  assert.deepEqual(kept.map(x => `${x.path}:${x.line}`), ['docs/a.md:3', 'docs/a.md:8', 'docs/new.md:99']);
});

const diffOf = (file, hunks) => `diff --git a/${file} b/${file}\n--- a/${file}\n+++ b/${file}\n${hunks.map(h => `@@ ${h} @@\n`).join('')}`;

test('outOfScopeFiles: an edit inside the changed lines is fine, one outside is not', () => {
  const ranges = { 'docs/a.md': [[3, 5]] };
  assert.deepEqual(outOfScopeFiles(diffOf('docs/a.md', ['-3 +3', '-4,2 +4,2']), ranges), []);
  assert.deepEqual(outOfScopeFiles(diffOf('docs/a.md', ['-3 +3', '-9 +9']), ranges), ['docs/a.md']);
  assert.deepEqual(outOfScopeFiles(diffOf('docs/a.md', ['-5,2 +5,2']), ranges), ['docs/a.md'], 'a range that runs past the changed lines');
});

test('outOfScopeFiles: an insertion must land in or next to a changed line', () => {
  const ranges = { 'docs/a.md': [[3, 5]] };
  assert.deepEqual(outOfScopeFiles(diffOf('docs/a.md', ['-2,0 +3']), ranges), [], 'just before the range');
  assert.deepEqual(outOfScopeFiles(diffOf('docs/a.md', ['-5,0 +6']), ranges), [], 'just after the range');
  assert.deepEqual(outOfScopeFiles(diffOf('docs/a.md', ['-9,0 +10']), ranges), ['docs/a.md'], 'far away');
});

test('outOfScopeFiles: a new page may change anywhere, a page the PR never touched may not change at all', () => {
  const ranges = { 'docs/new.md': null, 'docs/a.md': [[3, 3]] };
  assert.deepEqual(outOfScopeFiles(diffOf('docs/new.md', ['-1 +1', '-40 +40']), ranges), []);
  assert.deepEqual(outOfScopeFiles(diffOf('docs/b.md', ['-1 +1']), ranges), ['docs/b.md']);
});

test('guard (CLI): reverts a file whose fix reached outside the PR\'s lines, and keeps one that stayed inside', () => {
  const { dir } = makeRepo();
  const ranges = inRepo(dir, () => changedRanges({ base: 'dev' }));
  writeFileSync(join(dir, 'ranges.json'), JSON.stringify(ranges));
  // The autofix edits: a.md line 3 (changed by the PR) and line 8 (not); new.md anywhere (a new page).
  writeFileSync(join(dir, 'docs/a.md'), lines(10).replace('line 3\n', 'edited 3 and fixed\n').replace('line 8\n', 'line 8 fixed\n'));
  writeFileSync(join(dir, 'docs/new.md'), fresh(4).replace('number 4 about', 'number 4 fixed about'));
  const r = spawnSync(process.execPath, [SCRIPT, 'guard', join(dir, 'ranges.json')], { cwd: dir, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.deepEqual(JSON.parse(r.stdout), { reverted: ['docs/a.md'] });
  assert.equal(readFileSync(join(dir, 'docs/a.md'), 'utf8'), lines(10).replace('line 3\n', 'edited 3\n'), 'a.md is back to what the PR had');
  assert.match(readFileSync(join(dir, 'docs/new.md'), 'utf8'), /number 4 fixed/, 'the new page keeps its fix');
});

test('guard (CLI): an edit confined to the PR\'s lines is kept', () => {
  const { dir } = makeRepo();
  const ranges = inRepo(dir, () => changedRanges({ base: 'dev' }));
  writeFileSync(join(dir, 'ranges.json'), JSON.stringify(ranges));
  writeFileSync(join(dir, 'docs/a.md'), lines(10).replace('line 3\n', 'edited 3 and fixed\n'));
  const r = spawnSync(process.execPath, [SCRIPT, 'guard', join(dir, 'ranges.json')], { cwd: dir, encoding: 'utf8' });
  assert.deepEqual(JSON.parse(r.stdout), { reverted: [] });
  assert.match(readFileSync(join(dir, 'docs/a.md'), 'utf8'), /edited 3 and fixed/);
});

test('ranges and filter (CLI) work end to end', () => {
  const { dir } = makeRepo();
  const ranges = spawnSync(process.execPath, [SCRIPT, 'ranges', '--base', 'dev'], { cwd: dir, encoding: 'utf8' });
  assert.equal(ranges.status, 0, ranges.stderr);
  writeFileSync(join(dir, 'r.json'), ranges.stdout);
  writeFileSync(join(dir, 'v.json'), JSON.stringify([{ path: 'docs/a.md', line: 3, check: 'Netwrix.X', message: 'm' }, { path: 'docs/a.md', line: 9, check: 'Netwrix.X', message: 'm' }]));
  const f = spawnSync(process.execPath, [SCRIPT, 'filter', join(dir, 'v.json'), join(dir, 'r.json')], { cwd: dir, encoding: 'utf8' });
  assert.deepEqual(JSON.parse(f.stdout).map(v => v.line), [3]);
});

test('vale-autofix.yml runs the helper from dev, never from the PR branch', () => {
  const wf = readFileSync(fileURLToPath(new URL('../.github/workflows/vale-autofix.yml', import.meta.url)), 'utf8');
  // A PR branch cut before the helper existed lacks it, and the job has a write token: it must not run PR-supplied scripts.
  assert.equal(/node scripts\/vale-scope\.mjs/.test(wf), false, 'a call would run the PR branch\'s copy');
  assert.match(wf, /git archive origin\/dev scripts\/vale-scope\.mjs scripts\/quality\/lib\/scope\.mjs \| tar -x -C \/tmp\/vale-scope/);
  const calls = wf.match(/node \/tmp\/vale-scope\/scripts\/vale-scope\.mjs (ranges|filter|guard)/g) ?? [];
  assert.ok(calls.length >= 4, `expected ranges, two filters, and a guard, found ${calls.length}`);
  // The extraction has to come before the first use.
  assert.ok(wf.indexOf('git archive origin/dev') < wf.indexOf('node /tmp/vale-scope/scripts/vale-scope.mjs'));
});
