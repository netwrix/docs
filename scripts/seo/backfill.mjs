#!/usr/bin/env node
/**
 * backfill.mjs - write real descriptions for the pages of one product that repeat their title or have none.
 *
 *   node scripts/seo/backfill.mjs --product <id> [--version <v>] [--limit <n>] [--dry-run] [--include-length]
 *                                 [--concurrency 3] [--report out.json]
 *
 * Meant to run on a branch, one product per PR. It uses describe.mjs, so only each page's
 * `description` line changes and every new description is checked against the page. The report
 * (default: a new private folder under the temp dir) lists path, old, new, and a reason for any page
 * that could not be fixed, so reviewers can spot-check and the PR body can name the leftovers.
 * Pages in docs/kb/, partials, and the gitignored KB copies under <version>/kb/ are skipped.
 */
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { PRODUCTS } from '../../src/config/products.js';
import { hasApiKey } from '../quality/lib/llm.mjs';
import { mapPool } from '../quality/lib/pool.mjs';
import { describePage, needsDescription, BACKFILL_RULES, usage } from './describe.mjs';

/** Every non-partial .md/.mdx page under `dir`, skipping KB copies. */
export function listPages(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'kb' || e.name === 'node_modules' || e.name === '_partials') continue; // KB copies, and the partials folder
      out.push(...listPages(p));
    } else if (/\.mdx?$/.test(e.name) && !e.name.startsWith('_') && e.name !== 'CLAUDE.md') out.push(p);
  }
  return out.sort();
}

async function main() {
  const args = process.argv.slice(2);
  const val = n => (args.includes(n) ? args[args.indexOf(n) + 1] : undefined);
  const product = PRODUCTS.find(p => p.id === val('--product'));
  if (!product) {
    console.error(`Usage: node scripts/seo/backfill.mjs --product <id> [--version <v>] [--limit <n>] [--dry-run] [--include-length]\nProducts: ${PRODUCTS.map(p => p.id).join(', ')}`);
    process.exit(2);
  }
  if (!hasApiKey()) {
    console.error('No model available: set ANTHROPIC_API_KEY or sign in to Claude Code.');
    process.exit(2);
  }
  const root = val('--version') ? path.join(product.path, val('--version')) : product.path;
  if (!fs.existsSync(root)) {
    console.error(`No such folder: ${root}`);
    process.exit(2);
  }
  const dryRun = args.includes('--dry-run');
  const limit = Number(val('--limit')) || Infinity;
  // By default only pages with no description, or one that repeats the title. A description someone wrote that is only a
  // little too long or short is left alone; --include-length rewrites those too.
  const rules = args.includes('--include-length') ? null : BACKFILL_RULES;
  const todo = listPages(root).filter(f => needsDescription(f, fs.readFileSync(f, 'utf8'), rules)).slice(0, limit);
  console.error(`${product.id}: ${todo.length} page(s) need a description${dryRun ? ' (dry run)' : ''}.`);

  let done = 0;
  const results = await mapPool(todo, Number(val('--concurrency')) || 3, async f => {
    let r;
    try {
      r = await describePage(f, { dryRun, rules });
    } catch (e) {
      r = { path: f, status: 'failed', reason: e.message };
    }
    if (process.stderr.isTTY || todo.length > 3) console.error(`seo: ${++done}/${todo.length}  ${r.status.toUpperCase()}  ${f}`);
    return r;
  });

  // Default to a new private folder under the temp dir (mkdtemp creates it with mode 0700 and a unique name), so a stray
  // `git add -A` can't commit a report of every page's old and new description and another user can't pre-create the path.
  const report = val('--report') || path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'seo-backfill-')), `${product.id}.json`);
  fs.mkdirSync(path.dirname(report), { recursive: true });
  fs.writeFileSync(report, JSON.stringify(results, null, 2));
  const count = s => results.filter(r => r.status === s).length;
  console.log(`fixed ${count('fixed')}, dry-run ${count('dry-run')}, skipped ${count('skipped')} (no frontmatter), failed ${count('failed')}. Report: ${report}`);
  if (usage.calls) console.log(`model usage: ${usage.calls} calls, ${usage.input} input tokens, ${usage.output} output tokens (${(usage.input / Math.max(1, todo.length)).toFixed(0)} in / ${(usage.output / Math.max(1, todo.length)).toFixed(0)} out per page)`);
  process.exit(count('failed') ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(e => {
    console.error(`backfill failed to run: ${e.stack || e.message}`);
    process.exit(3);
  });
}
