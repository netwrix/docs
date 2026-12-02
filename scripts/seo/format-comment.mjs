#!/usr/bin/env node
/**
 * format-comment.mjs - turn the quality check's JSON into a PR comment about SEO findings.
 *
 *   node scripts/quality/check.mjs --no-model --no-lint --base origin/dev > seo.json
 *   node scripts/seo/format-comment.mjs seo.json > comment.md
 *
 * Prints nothing when no changed page has an `seo:` finding, so the caller can tell "clean" from
 * "has a comment" by whether the output is empty. Used by .github/workflows/seo-check.yml.
 * The comment is a heads-up, not a merge blocker.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export const MARKER = '<!-- seo-check -->';
const MAX_ROWS = 40;

/**
 * Messages quote page text (an H1, a title) that a PR author controls, and the comment is posted by the bot.
 * Neutralize what could ping people or inject markup: HTML (including a fake marker comment), @mentions,
 * markdown links and images (the brackets and "!"), and #123 issue references.
 * Backticks stay: the messages use them for code spans. A path is wrapped in a code span, so drop any backtick in it.
 */
// A backslash is escaped too, so input like "\|" cannot cancel the pipe's escape and break out of a table cell.
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '@': '&#64;', '[': '&#91;', ']': '&#93;', '!': '&#33;', '#': '&#35;', '\\': '&#92;', '|': '&#124;' };
const safe = s => String(s).replace(/[&<>@[\]!#\\|]/g, c => ESCAPES[c]); // one pass, so an inserted entity is not escaped again
const cell = s => safe(s).replace(/\r?\n/g, ' ');
const codePath = p => String(p).replace(/[`\r\n|]/g, '');

/** @param {{results?: {path: string, deterministic?: {findings?: object[]}}[]}} check output of check.mjs */
export function formatComment(check) {
  const rows = [];
  for (const r of check?.results ?? []) {
    for (const f of r.deterministic?.findings ?? []) {
      if (f.rule?.startsWith('seo:')) rows.push({ path: r.path, line: f.line, rule: f.rule, message: f.message, blocking: f.severity !== 'warn' });
    }
  }
  if (!rows.length) return '';

  const table = list => {
    const shown = list.slice(0, MAX_ROWS);
    const lines = ['| Page | Line | Finding |', '|------|------|---------|', ...shown.map(r => `| \`${codePath(r.path)}\` | ${r.line || '-'} | \`${r.rule}\` ${cell(r.message)} |`)];
    if (list.length > shown.length) lines.push(`| | | ...and ${list.length - shown.length} more |`);
    return lines.join('\n');
  };
  const must = rows.filter(r => r.blocking);
  const look = rows.filter(r => !r.blocking);
  const pages = new Set(rows.map(r => r.path)).size;

  const out = [MARKER, '## SEO check', '', `${pages} page${pages > 1 ? 's' : ''} in this PR ${pages > 1 ? 'have' : 'has'} SEO findings. This is a heads-up, not a merge blocker: the blocking checks run on your machine before you commit, and this comment catches pages that skipped them. Run \`npm run quality:check\` to see the advisory ones locally too.`, ''];
  if (must.length) out.push('### Please fix', '', 'A new page needs a good `description` in its frontmatter.', '', table(must), '');
  if (look.length) out.push('### Worth a look', '', table(look), '');
  out.push('**To fix a description:** run `node scripts/seo/describe.mjs --file <path>` (it writes one from the page and changes only that line), or ask `/doc-help` to improve the page\'s SEO. The standard is `.claude/references/seo-guide.md`.');
  return out.join('\n');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let check = null;
  try {
    check = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  } catch (e) {
    // A crashed check leaves no JSON. Print nothing and exit 2, so the caller can tell "the check did not run" from
    // "no findings" and leave an existing comment alone.
    console.error(`format-comment: could not read ${process.argv[2]}: ${e.message}`);
    process.exit(2);
  }
  process.stdout.write(formatComment(check));
}
