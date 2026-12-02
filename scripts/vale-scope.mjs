#!/usr/bin/env node
/**
 * vale-scope.mjs - keeps the vale-autofix workflow to the lines a PR changed.
 *
 * The workflow used to lint and fix every line of every page a PR touched, so a one-line edit could rewrite prose the
 * author never changed. The local pre-commit check (scripts/quality/check.mjs) already judges only the lines a change
 * adds; this does the same for CI, with the same diff logic (scripts/quality/lib/scope.mjs, which also treats a page
 * git detects as a copy or rename as existing, so a cloned version folder only checks what differs).
 *
 *   node scripts/vale-scope.mjs ranges [--base origin/dev] [--files list.txt]
 *       Print { "<file>": null | [[start, end], ...] }: null for a new page (all of it), else the changed line ranges.
 *   node scripts/vale-scope.mjs filter <violations.json> <ranges.json>
 *       Print the violations ({ path, line, ... }) that fall on those lines.
 *   node scripts/vale-scope.mjs guard <ranges.json>
 *       Look at the uncommitted edits (git diff against HEAD). Revert any file where an edit touches a line outside its ranges,
 *       and print { "reverted": [...] }. Ranges must come from the same HEAD (computed before the fixes ran).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execFileSync } from 'child_process';
import { discoverChanges, inRanges, onlyListed } from './quality/lib/scope.mjs';

/** { file: null | [[start, end], ...] } for the pages this change adds or edits. `listText` limits it to the files on a list. */
export function changedRanges({ base = 'origin/dev', listText } = {}) {
  let changes = discoverChanges({ mode: 'base', base, scope: { exclude: [] } });
  if (listText !== undefined) changes = onlyListed(changes, listText);
  return Object.fromEntries(changes.map(c => [c.file, c.ranges]));
}

/** The violations on changed lines. A file with no entry in `ranges` was not changed, so none of its violations count. */
export const filterViolations = (violations, ranges) =>
  violations.filter(v => Object.hasOwn(ranges, v.path) && inRanges(v.line, ranges[v.path]));

/**
 * Files whose uncommitted edits (a `git diff -U0` against HEAD) touch a line outside the allowed ranges.
 * A replaced or deleted line must be inside a range. A pure insertion must land inside a range or right next to one.
 */
export function outOfScopeFiles(diffText, ranges) {
  const out = [];
  for (const block of diffText.split(/^(?=diff --git )/m).filter(Boolean)) {
    const file = block.match(/^diff --git a\/.+ b\/(.+)$/m)?.[1];
    if (!file) continue;
    const allowed = Object.hasOwn(ranges, file) ? ranges[file] : undefined;
    if (allowed === null) continue; // a new page: every line is the author's
    let bad = allowed === undefined; // an edit to a page the PR did not change
    for (const m of block.matchAll(/^@@ -(\d+)(?:,(\d+))? \+\d+(?:,\d+)? @@/gm)) {
      if (bad) break;
      const start = Number(m[1]);
      const count = m[2] === undefined ? 1 : Number(m[2]);
      if (count === 0) bad = !(inRanges(start, allowed) || inRanges(start + 1, allowed));
      else for (let n = start; n < start + count; n++) if (!inRanges(n, allowed)) { bad = true; break; }
    }
    if (bad) out.push(file);
  }
  return out;
}

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  const val = n => (rest.includes(n) ? rest[rest.indexOf(n) + 1] : undefined);
  if (cmd === 'ranges') {
    const list = val('--files');
    const ranges = changedRanges({ base: val('--base') || 'origin/dev', listText: list ? fs.readFileSync(list, 'utf8') : undefined });
    console.log(JSON.stringify(ranges));
  } else if (cmd === 'filter') {
    const [violationsFile, rangesFile] = rest;
    console.log(JSON.stringify(filterViolations(JSON.parse(fs.readFileSync(violationsFile, 'utf8')), JSON.parse(fs.readFileSync(rangesFile, 'utf8')))));
  } else if (cmd === 'guard') {
    const ranges = JSON.parse(fs.readFileSync(rest[0], 'utf8'));
    const reverted = outOfScopeFiles(git('diff', '-U0', '--no-color', 'HEAD', '--', 'docs'), ranges);
    for (const f of reverted) git('checkout', '--', f);
    console.log(JSON.stringify({ reverted }));
  } else {
    console.error('Usage: vale-scope.mjs ranges [--base ref] [--files list.txt] | filter <violations.json> <ranges.json> | guard <ranges.json>');
    process.exit(2);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
