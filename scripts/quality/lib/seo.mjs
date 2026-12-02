import path from 'path';
import { inRanges } from './scope.mjs';

/**
 * Deterministic SEO checks for one page. Pure functions, no model.
 * The standard is .claude/references/seo-guide.md.
 * A finding is { line, rule, message, severity: 'error' | 'warn' }.
 */

export const SEO_DEFAULTS = {
  descMin: 70,
  descMax: 160,
  titleMax: 60,
  touchedPages: 'warn',
  guideMaxAgeDays: 180,
  intro: true,
  duplicateTitles: true,
  genericTitles: ['overview', 'introduction', 'conclusion', 'summary', 'index', 'home', 'getting started', 'reference', 'faq'],
};

/**
 * An inline YAML scalar as text: "double quoted" (with \" and \\ decoded), 'single quoted' (with '' decoded),
 * or plain. A trailing ` # comment` is dropped, as YAML does.
 */
function unquote(raw) {
  const s = raw.trim();
  const dq = s.match(/^"((?:[^"\\]|\\.)*)"\s*(?:#.*)?$/);
  if (dq) return dq[1].replace(/\\(["\\/])/g, '$1').trim();
  const sq = s.match(/^'((?:[^']|'')*)'\s*(?:#.*)?$/);
  if (sq) return sq[1].replace(/''/g, "'").trim();
  return s.replace(/\s+#.*$/, '').trim();
}

/** A path as the repo writes it: relative to the working directory, with forward slashes ("./docs/a.md" and absolute paths too). */
export const repoRel = file => path.relative(process.cwd(), path.resolve(file)).split(path.sep).join('/');

/**
 * Partials are not pages: a `_`-prefixed file (`_note.md`, the MDX convention) and anything in a `_partials/` folder,
 * which is the one folder the site's docs plugins exclude (src/config/products.js). Judged on the repo-relative path,
 * so a checkout under a folder like `_work` doesn't make every page look like a partial.
 */
export const isPartial = file => {
  const seg = repoRel(file).split('/');
  return seg[seg.length - 1].startsWith('_') || seg.slice(0, -1).includes('_partials');
};

/**
 * A page a generator writes (the OpenAPI plugin's `*.api.mdx`, with an `api:` frontmatter blob and a description
 * copied from the title). A writer can't edit these, so no SEO check applies.
 */
export const isGenerated = (file, markdown) => /\.api\.mdx?$/.test(file) || parseFrontmatter(markdown).fields.api !== undefined;

/**
 * Returns a function that says whether a line is part of a fenced code block, fence lines included.
 * A fence closes only on the same character, at least as long as the opener, with nothing after it,
 * so a ```` block that shows ``` lines (a markdown sample) stays open.
 */
export function fenceScanner() {
  let open = null;
  return line => {
    const m = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (open) {
      if (m && m[1][0] === open.ch && m[1].length >= open.len && !m[2].trim()) open = null;
      return true;
    }
    if (m) { open = { ch: m[1][0], len: m[1].length }; return true; }
    return false;
  };
}

/** The frontmatter block: { fields, bodyStart } where fields maps key to { value, line }. */
export function parseFrontmatter(markdown) {
  const m = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/);
  if (!m) return { fields: {}, bodyStart: 0, bodyLine: 1 };
  const lines = m[1].split(/\r?\n/);
  const fields = {};
  for (let i = 0; i < lines.length; i++) {
    const k = lines[i].match(/^([A-Za-z_][\w-]*):[ \t]*(.*)$/);
    if (!k) continue;
    let value = k[2];
    let block = false;
    // A folded or literal block (`>-`, `|`) takes the indented lines that follow, as written (no quotes or comments).
    if (/^[>|][+-]?$/.test(value.trim())) {
      const parts = [];
      const start = i;
      while (i + 1 < lines.length && /^[ \t]+\S/.test(lines[i + 1])) parts.push(lines[++i].trim());
      fields[k[1]] = { value: parts.join(' ').trim(), line: start + 2 };
      continue;
    }
    // A plain or quoted scalar can continue on indented lines; YAML folds them into one line.
    const startLine = i + 2;
    // `description:` with its text on the next line is also a scalar, unless what follows is a list item or a nested key.
    const next = lines[i + 1] ?? '';
    // For description and title the text below is always the value ("Note: this page..." is prose, not a nested key).
    const textKey = k[1] === 'description' || k[1] === 'title';
    const scalarBelow = value.trim() === '' && /^[ \t]+\S/.test(next) && !/^[ \t]+-(\s|$)/.test(next) && (textKey || !/^[ \t]+[\w-]+:(\s|$)/.test(next));
    if (value.trim() !== '' || scalarBelow) {
      const parts = value.trim() ? [value.trim()] : [];
      while (i + 1 < lines.length && /^[ \t]+\S/.test(lines[i + 1])) parts.push(lines[++i].trim());
      value = parts.join(' ');
    }
    fields[k[1]] = { value: unquote(value), line: startLine };
  }
  return { fields, bodyStart: m[0].length, bodyLine: m[0].split(/\r?\n/).length };
}

const words = s => s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);

/** True when the description is the title, or the title plus 3 words or fewer. */
export function copiesTitle(title, description) {
  const t = words(title);
  const d = words(description);
  if (!t.length || !d.length) return false;
  const dText = d.join(' ');
  const tText = t.join(' ');
  if (dText === tText) return true;
  const extra = d.filter(w => !t.includes(w)).length;
  return dText.includes(tText) && extra <= 3;
}

function frontmatterFindings(fm, cfg) {
  const out = [];
  const desc = fm.fields.description;
  const title = fm.fields.title?.value ?? '';
  if (!desc?.value) {
    out.push({
      line: desc?.line ?? 1, rule: 'seo:description-missing', severity: 'error',
      message: 'Add a `description:` to the frontmatter: one sentence saying what the reader can do or learn on this page.',
    });
    return out;
  }
  if (copiesTitle(title, desc.value)) {
    out.push({
      line: desc.line, rule: 'seo:description-copies-title', severity: 'error',
      message: 'The description repeats the title. Write one sentence from the page body saying what the reader can do or learn (`node scripts/seo/describe.mjs --file path/to/page.md` drafts one).',
    });
  } else if (desc.value.length < cfg.descMin || desc.value.length > cfg.descMax) {
    out.push({
      line: desc.line, rule: 'seo:description-length', severity: 'error',
      message: `The description is ${desc.value.length} characters. Keep it between ${cfg.descMin} and ${cfg.descMax}.`,
    });
  }
  return out;
}

/**
 * The page's first H1 after the frontmatter, skipping fenced code: { text, line } or null.
 * An ATX closing sequence needs a space before it, so a heading that ends in "C#" keeps its "#".
 */
export function bodyH1(markdown, fm = parseFrontmatter(markdown)) {
  const lines = markdown.split(/\r?\n/);
  const inFence = fenceScanner();
  for (let i = fm.bodyLine - 1; i < lines.length; i++) {
    if (inFence(lines[i])) continue;
    const h = lines[i].match(/^#\s+(.+?)(?:\s+#+)?\s*$/);
    if (h) return { text: h[1], line: i + 1 };
  }
  return null;
}

/** The H1 against the title, and image alt text, read from the body. */
function bodyFindings(markdown, fm, cfg, { ranges }) {
  const out = [];
  const h1 = bodyH1(markdown, fm);
  const title = fm.fields.title?.value;
  if (h1 && title && h1.text.replace(/[`*_]/g, '').trim() !== title.replace(/[`*_]/g, '').trim())
    out.push({ line: h1.line, rule: 'seo:title-h1-mismatch', severity: 'warn', message: `The H1 ("${h1.text}") differs from the title ("${title}"). Keep them the same.` });

  // Image alt text. Fenced code and inline code are blanked out (line numbers kept) so a sample isn't judged, and
  // the whole body is scanned at once so an <img> tag that spans lines is seen.
  const inFence = fenceScanner();
  const text = markdown.split(/\r?\n/)
    .map((l, i) => (i < fm.bodyLine - 1 ? '' : inFence(l) ? '' : l.replace(/`[^`]*`/g, m => ' '.repeat(m.length))))
    .join('\n');
  const lineAt = idx => text.slice(0, idx).split('\n').length;
  const noAlt = n => out.push({ line: n, rule: 'seo:image-alt', severity: 'warn', message: 'Add alt text that describes the image.' });
  for (const m of text.matchAll(/!\[\s*\]\(/g)) if (inRanges(lineAt(m.index), ranges)) noAlt(lineAt(m.index));
  for (const m of text.matchAll(/<img\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi)) { // quote-aware: alt="a > b" is one attribute
    if (!/\balt\s*=\s*(\{[^}]*\S[^}]*\}|"[^"]+"|'[^']+')/i.test(m[0]) && inRanges(lineAt(m.index), ranges)) noAlt(lineAt(m.index));
  }
  return out;
}

/**
 * SEO findings for a page. `ranges` is null for a new page (check all of it) and a list of
 * changed-line ranges for a page the change touches. On a touched page the frontmatter rules
 * apply to the whole page; with touchedPages 'warn' they are advisory.
 */
export function checkSeo(file, markdown, ranges = null, config = {}) {
  if (isPartial(file) || isGenerated(file, markdown)) return [];
  const cfg = { ...SEO_DEFAULTS, ...config };
  const isNew = ranges === null;
  const fm = parseFrontmatter(markdown);
  let findings = [...frontmatterFindings(fm, cfg), ...bodyFindings(markdown, fm, cfg, { isNew, ranges })];
  const title = fm.fields.title?.value?.toLowerCase();
  if (isNew && title && cfg.genericTitles.includes(title))
    findings.push({ line: fm.fields.title.line, rule: 'seo:generic-title', severity: 'warn', message: `"${fm.fields.title.value}" is too generic to search for. Name what the page covers.` });
  const t = fm.fields.title;
  if (t?.value && t.value.length > cfg.titleMax && (isNew || inRanges(t.line, ranges)))
    findings.push({ line: t.line, rule: 'seo:title-length', severity: 'warn', message: `The title is ${t.value.length} characters. Search results cut titles off at about ${cfg.titleMax}, so lead with what the page covers.` });
  if (!isNew && cfg.touchedPages !== 'block')
    findings = findings.map(f => ({ ...f, severity: 'warn' }));
  return findings;
}

/**
 * How old the SEO guide's `last_reviewed` date is. Returns null when the date is missing or unreadable,
 * so a guide with no date warns like a stale one.
 * @returns {{ days: number | null, stale: boolean }}
 */
export function guideAge(guideMarkdown, now = new Date(), maxDays = SEO_DEFAULTS.guideMaxAgeDays) {
  const raw = parseFrontmatter(guideMarkdown).fields.last_reviewed?.value;
  const when = /^\d{4}-\d{2}-\d{2}$/.test(raw ?? '') ? new Date(`${raw}T00:00:00Z`) : null;
  if (!when || Number.isNaN(when.getTime())) return { days: null, stale: true };
  const days = Math.floor((now - when) / 86_400_000);
  return { days, stale: days > maxDays };
}
