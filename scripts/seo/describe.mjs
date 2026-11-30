#!/usr/bin/env node
/**
 * describe.mjs - write a search-ready `description` for a page from its own body.
 *
 *   node scripts/seo/describe.mjs --file <path> [--file <path> ...] [--files list.txt]
 *                                 [--dry-run] [--report out.json] [--concurrency 3] [--max <n>]
 *
 * A model drafts one sentence from the page body. The draft must pass the seo.mjs rules
 * (70-160 characters, not a copy of the title), and a second model call must confirm every
 * claim in it appears on the page. Only the `description` line of the frontmatter changes;
 * the script refuses to save if anything else in the file would differ.
 * Exit 0 = every page fixed or already fine, 1 = a page could not be fixed.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getClient, textOf, hasApiKey } from '../quality/lib/llm.mjs';
import { mapPool } from '../quality/lib/pool.mjs';
import { checkSeo, parseFrontmatter, isPartial, SEO_DEFAULTS } from '../quality/lib/seo.mjs';
import { productFor } from '../quality/lib/seo-content.mjs';
import { runVale } from '../quality/lib/vale.mjs';

const config = JSON.parse(fs.readFileSync(new URL('../quality/config.json', import.meta.url), 'utf8'));
const seoCfg = { ...SEO_DEFAULTS, ...config.seo };

// The reply is one short sentence, but a model that thinks first spends part of this budget before writing it, and a cap
// that is too small returns no text at all (stop_reason max_tokens). Most calls use well under 300; this only bounds the rare one.
const MAX_TOKENS = 4000;

const DRAFT_SCHEMA = {
  type: 'object',
  properties: { description: { type: 'string' } },
  required: ['description'],
  additionalProperties: false,
};
const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    grounded: { type: 'boolean' },
    unsupported: { type: 'array', items: { type: 'string' } },
  },
  required: ['grounded', 'unsupported'],
  additionalProperties: false,
};

/** Product display name for a docs path, from src/config/products.js. */
export const productNameFor = file => productFor(file)?.name;

/** Quote a string for a one-line YAML double-quoted scalar. */
export const yamlQuote = s => `"${s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;

/**
 * Return `markdown` with the frontmatter `description` set to `description`.
 * Replaces the existing line (including a folded `>-` block) or inserts one after `title:`.
 * Throws if the result differs from the input anywhere outside the description.
 */
export function setDescription(markdown, description) {
  const m = markdown.match(/^---(\r?\n)([\s\S]*?)\r?\n---/);
  if (!m) throw new Error('The page has no frontmatter.');
  const eol = m[1];
  const lines = m[2].split(/\r?\n/);
  const start = lines.findIndex(l => /^description:/.test(l));
  const newLine = `description: ${yamlQuote(description)}`;
  let end = start;
  if (start >= 0) {
    while (end + 1 < lines.length && /^[ \t]+\S/.test(lines[end + 1])) end++;
    lines.splice(start, end - start + 1, newLine);
  } else {
    const t = lines.findIndex(l => /^title:/.test(l));
    let at = t + 1;
    while (t >= 0 && at < lines.length && /^[ \t]+\S/.test(lines[at])) at++;
    lines.splice(t >= 0 ? at : 0, 0, newLine);
  }
  const out = `---${eol}${lines.join(eol)}${eol}---${markdown.slice(m[0].length)}`;
  assertOnlyDescriptionChanged(markdown, out);
  return out;
}

/** Every frontmatter field except `description`, and the whole body, must match. */
export function assertOnlyDescriptionChanged(before, after) {
  const a = parseFrontmatter(before);
  const b = parseFrontmatter(after);
  const keys = new Set([...Object.keys(a.fields), ...Object.keys(b.fields)]);
  for (const k of keys) {
    if (k !== 'description' && a.fields[k]?.value !== b.fields[k]?.value)
      throw new Error(`Refusing to save: frontmatter field "${k}" would change.`);
  }
  if (before.slice(a.bodyStart) !== after.slice(b.bodyStart)) throw new Error('Refusing to save: the page body would change.');
}

const draftSystem = (product, cfg) =>
  `You write the meta description for one page of Netwrix product documentation. It is shown in search results and link previews.\n` +
  `Rules:\n- One sentence of about 100 to 145 characters. Never over ${cfg.descMax - 5} (the hard limit is ${cfg.descMax}), never under ${cfg.descMin}.\n- Say what the reader can do or learn on the page, using the words a searcher would type.\n` +
  (product ? `- Name the product. Spell it the way the page's own text does; if the page never names it, use "${product}".\n` : '') +
  `- Use only facts the page states. Do not add features, versions, or claims it does not make.\n- Follow the Netwrix style: an Oxford comma in lists of three or more (A, B, and C); no "e.g." or "etc."; no "in order to"; no first person.\n- Do not repeat the title. No marketing words (powerful, seamless, robust, comprehensive).\n- Plain text only: no quotes around it, no markdown, no trailing ellipsis.\n` +
  `Return JSON: {"description": "..."}.`;

const verifySystem = product =>
  `You check a meta description against the page it describes. Set "grounded" to true only if every claim in the description is stated on the page. ` +
  `List the unsupported claims in "unsupported": at most 3, each under 25 words. Wording differences are fine; invented features, products, or versions are not.\n` +
  (product ? `The page belongs to the "${product}" product documentation, so that product name may appear in the description even if the page text does not repeat it. Do not list it as unsupported.\n` : '') +
  `Return JSON.`;

/** The model's JSON reply, or null when it is empty or was cut off. */
const readJson = response => {
  try {
    return JSON.parse(textOf(response));
  } catch {
    return null;
  }
};

/**
 * Tokens used by the model calls in this run, so a large run can be costed. Counted only when the client reports
 * usage (the API does; the `claude -p` fallback does not).
 */
export const usage = { calls: 0, input: 0, output: 0 };
async function tracked(promise) {
  const response = await promise;
  usage.calls++;
  usage.input += response.usage?.input_tokens ?? 0;
  usage.output += response.usage?.output_tokens ?? 0;
  return response;
}

/** The page body without frontmatter, cut to a size a description needs. */
const bodyOf = markdown => markdown.slice(parseFrontmatter(markdown).bodyStart).slice(0, 12000);

/** Draft, validate, and verify one description. Returns { ok, description, reason }. */
export async function proposeDescription(file, markdown, { client = getClient(), product, valeFn = runVale } = {}) {
  const fm = parseFrontmatter(markdown);
  const title = fm.fields.title?.value ?? '';
  const body = bodyOf(markdown);
  let reason = 'no attempt';
  let lastDraft = '';
  for (let attempt = 0; attempt < 3; attempt++) {
    // A rejected draft is shown back to the model to fix, not regenerated from nothing: a page's facts don't change, only the wording.
    const retry = attempt && lastDraft
      ? `Your last draft was rejected: ${reason}\nThat draft was: "${lastDraft}"\nWrite a better one${/characters/.test(reason) ? ' of 110 to 140 characters, keeping the most important facts' : ', using only facts the page states'}.\n\n`
      : '';
    const draft = await tracked(client.messages.create({
      model: config.models.rewrite,
      max_tokens: MAX_TOKENS,
      system: draftSystem(product, seoCfg),
      messages: [{ role: 'user', content: `Title: ${title}\n\n${retry}Page body:\n${body}` }],
      output_config: { format: { type: 'json_schema', schema: DRAFT_SCHEMA } },
    }));
    const drafted = readJson(draft);
    if (typeof drafted?.description !== 'string') { reason = 'the model reply was empty or cut off'; continue; }
    const description = drafted.description.replace(/\s+/g, ' ').trim().replace(/^["']|["']$/g, ''); // one line: a newline would break the quoted YAML value
    const trial = setDescription(markdown, description);
    lastDraft = description;
    const bad = checkSeo(file, trial, null, seoCfg).find(f => f.rule.startsWith('seo:description-'));
    if (bad) { reason = bad.message; continue; }
    // The repo's own Vale rules (Oxford comma, Latin abbreviations, "make sure", ...), on just the description line. A
    // violation goes back to the model like any other rejection, so the result already passes the pre-commit check.
    // Skipped when Vale is not installed; the quality check then still runs on the result.
    const descLine = parseFrontmatter(trial).fields.description.line;
    const style = valeFn(trial, [[descLine, descLine]], { ignore: config.vale?.ignore });
    if (style.status === 'ok' && style.findings.length) { reason = `style rule ${style.findings[0].rule.replace('vale:', '')}: ${style.findings[0].message}`; continue; }
    const check = await tracked(client.messages.create({
      model: config.models.verify,
      max_tokens: MAX_TOKENS,
      system: verifySystem(product),
      messages: [{ role: 'user', content: `Description: ${description}\n\nPage (title: ${title}):\n${body}` }],
      output_config: { format: { type: 'json_schema', schema: VERIFY_SCHEMA } },
    }));
    const v = readJson(check);
    if (!v || typeof v.grounded !== 'boolean') { reason = 'the verifier reply was empty or cut off'; continue; }
    if (v.grounded) return { ok: true, description };
    reason = `unsupported claims: ${(v.unsupported ?? []).join('; ')}`;
  }
  return { ok: false, reason };
}

/** The rules a bulk backfill acts on: no description, or one that only repeats the title. A length-only miss is left alone. */
export const BACKFILL_RULES = ['seo:description-missing', 'seo:description-copies-title'];

/**
 * True when the page needs a new description. `rules` limits which findings count: by default every
 * `seo:description-*` rule (what a writer fixing one page wants); a backfill passes BACKFILL_RULES, so a
 * description someone wrote is not replaced just for being a few characters over or under.
 */
export const needsDescription = (file, markdown, rules = null) =>
  checkSeo(file, markdown, null, seoCfg).some(f => (rules ? rules.includes(f.rule) : f.rule.startsWith('seo:description-')));

/** Fix one page. Returns { path, status: 'fixed' | 'ok' | 'failed' | 'dry-run', old, new, reason }. */
export async function describePage(file, { dryRun = false, client, rules = null } = {}) {
  const markdown = fs.readFileSync(file, 'utf8');
  const old = parseFrontmatter(markdown).fields.description?.value ?? '';
  if (isPartial(file)) return { path: file, status: 'ok', old };
  if (!needsDescription(file, markdown, rules)) return { path: file, status: 'ok', old };
  // No frontmatter at all is a different problem (the page also has no title or sidebar position): report it, don't spend a model call.
  if (!/^---\r?\n/.test(markdown)) return { path: file, status: 'skipped', old: '', reason: 'The page has no frontmatter. Add it first (title and sidebar_position), then run this again.' };
  const product = await productNameFor(file);
  const r = await proposeDescription(file, markdown, { client, product });
  if (!r.ok) return { path: file, status: 'failed', old, reason: r.reason };
  if (!dryRun) fs.writeFileSync(file, setDescription(markdown, r.description), 'utf8');
  return { path: file, status: dryRun ? 'dry-run' : 'fixed', old, new: r.description };
}

async function main() {
  const args = process.argv.slice(2);
  const val = n => (args.includes(n) ? args[args.indexOf(n) + 1] : undefined);
  const files = [
    ...args.flatMap((a, i) => (a === '--file' ? [args[i + 1]] : [])),
    ...(val('--files') ? fs.readFileSync(val('--files'), 'utf8').split('\n').map(s => s.trim()).filter(Boolean) : []),
  ];
  if (!files.length) {
    console.error('Usage: node scripts/seo/describe.mjs --file <path> [--files list.txt] [--dry-run] [--report out.json]');
    process.exit(2);
  }
  if (!hasApiKey()) {
    console.error('No model available: set ANTHROPIC_API_KEY or sign in to Claude Code.');
    process.exit(2);
  }
  const dryRun = args.includes('--dry-run');
  // --max <n> caps how many pages get a model call, so a PR that clones a whole version directory can't run thousands.
  const max = Number(val('--max')) || Infinity;
  let started = 0;
  const results = await mapPool(files, Number(val('--concurrency')) || 3, async f => {
    try {
      const markdown = fs.readFileSync(f, 'utf8');
      if (needsDescription(f, markdown) && ++started > max)
        return { path: f, status: 'failed', old: parseFrontmatter(markdown).fields.description?.value ?? '', reason: `over the --max ${max} limit; run describe.mjs on it directly` };
      return await describePage(f, { dryRun });
    } catch (e) {
      return { path: f, status: 'failed', reason: e.message };
    }
  });
  for (const r of results) {
    if (r.status === 'ok') continue;
    console.log(`${r.status.toUpperCase()}  ${r.path}`);
    if (r.old !== undefined) console.log(`   old: ${r.old}`);
    console.log(r.new ? `   new: ${r.new}` : `   why: ${r.reason}`);
  }
  if (val('--report')) fs.writeFileSync(val('--report'), JSON.stringify(results, null, 2));
  process.exit(results.some(r => r.status === 'failed') ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(e => {
    console.error(`describe failed to run: ${e.stack || e.message}`);
    process.exit(3);
  });
}
