import fs from 'fs';
import path from 'path';
import { parseFrontmatter, bodyH1, isPartial, isGenerated, repoRel, SEO_DEFAULTS } from './seo.mjs';

export { repoRel }; // kept here for callers that import it from this module

/**
 * Content-level SEO checks: does a page open with a paragraph that says what it covers,
 * and does another page in the same product version already use its title.
 * Pure helpers plus two filesystem lookups (product list, sibling titles). Advisory only.
 */

// ---------------------------------------------------------------- products

let productList;
/**
 * Products from src/config/products.js, read as text so a check run does not import an ES module
 * from a package.json that has no "type": "module" (Node would print a warning on every run).
 * Each entry starts with `id`, `name`, then (after a description) `path`.
 */
export function loadProducts(root = process.cwd()) {
  if (productList && root === process.cwd()) return productList;
  const file = path.join(root, 'src/config/products.js');
  const text = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  const q = String.raw`(['"])(.*?)\1`;
  const re = new RegExp(String.raw`^ {4}id: ${q},\s*\n {4}name: ${q},[\s\S]*?\n {4}path: ${q}`, 'gm');
  const list = [...text.matchAll(re)].map(m => ({ id: m[2], name: m[4], path: m[6] }));
  if (root === process.cwd()) productList = list;
  return list;
}

/** The product a docs page belongs to: the entry whose path is the longest prefix of the file's path. */
export function productFor(file, products = loadProducts()) {
  const norm = repoRel(file);
  return products.filter(p => norm.startsWith(`${p.path}/`)).sort((a, b) => b.path.length - a.path.length)[0];
}

// ---------------------------------------------------------------- opening paragraph

// Comment delimiters and tags are handled as plain strings, not with HTML-filtering regexes: this only decides whether
// a line is markup or prose, but a regex is the wrong tool for HTML. A browser also ends a comment with "--!>".
const opensComment = l => l.startsWith('{/*') || l.startsWith('<!--');
const closesComment = l => l.includes('*/}') || l.includes('-->') || l.includes('--!>');
const endsComment = l => l.endsWith('*/}') || l.endsWith('-->') || l.endsWith('--!>');

/** A line's text with every <...> tag taken out, scanned by hand. */
function textOutsideTags(line) {
  let out = '';
  let depth = 0;
  for (const ch of line) {
    if (ch === '<') depth++;
    else if (ch === '>' && depth > 0) depth--;
    else if (depth === 0) out += ch;
  }
  return out;
}

/**
 * The first paragraph of prose after the frontmatter and H1: { text, startLine, endLine }, or null
 * when the page goes straight to a subheading, list, table, or code block. Skips imports, comments,
 * admonitions, images, and HTML-only lines.
 */
export function firstParagraph(markdown) {
  const fm = parseFrontmatter(markdown);
  const lines = markdown.split(/\r?\n/);
  let i = fm.bodyLine - 1;
  let depth = 0; // admonition nesting: ":::note" and "::::tip" open, a bare ":::" or "::::" closes
  let inTag = false; // inside a multi-line JSX/HTML tag
  let inComment = false; // inside a multi-line {/* ... */} or <!-- ... --> comment
  for (; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    if (inComment) { if (closesComment(line)) inComment = false; continue; }
    if (inTag) { if (line.includes('>')) inTag = false; continue; }
    if (opensComment(line)) { if (!endsComment(line)) inComment = true; continue; } // a one-line comment is skipped; a longer one until it closes
    const fence = line.match(/^:{3,}\s*(\S*)/);
    if (fence) { depth = fence[1] ? depth + 1 : Math.max(0, depth - 1); continue; }
    if (depth > 0) continue;
    if (/^(import|export)\s/.test(line)) continue;
    if (/^#\s/.test(line)) continue; // the H1
    if (/^#{2,6}\s/.test(line)) return null;
    if (/^(```|~~~)/.test(line) || /^([-*+]|\d+[.)])\s/.test(line) || line.startsWith('|') || line.startsWith('>')) return null;
    if (/^!\[.*\]\(.*\)$/.test(line)) continue;
    if (line.startsWith('<')) {
      if (!line.includes('>')) { inTag = true; continue; } // a tag that continues on the next lines
      if (!textOutsideTags(line).trim()) continue; // a line of only tags
      // otherwise the line has prose after an inline tag, such as "<strong>Note</strong> text": it is the paragraph
    }
    break;
  }
  if (i >= lines.length) return null;
  const startLine = i + 1;
  const parts = [];
  for (; i < lines.length && lines[i].trim() && !/^(#{1,6}\s|:::|```|~~~)/.test(lines[i].trim()); i++) parts.push(lines[i].trim());
  return { text: parts.join(' '), startLine, endLine: startLine + parts.length - 1 };
}

const STOP = new Set(['a', 'an', 'the', 'and', 'or', 'of', 'to', 'for', 'in', 'on', 'with', 'from', 'by', 'at', 'as', 'is', 'are', 'how', 'what', 'about', 'your', 'you', 'this', 'that', 'it', 'be', 'using', 'use']);
const stem = w => w.replace(/ies$/, 'y').replace(/(ing|ed|es|s)$/, '');
const tokens = s => s.toLowerCase().replace(/[`*_]/g, '').split(/[^\p{L}\p{N}]+/u).filter(Boolean);

/** The H1's content words, stemmed, without the product's own name. */
export function topicStems(heading, productName = '', generic = SEO_DEFAULTS.genericTitles) {
  if (generic.includes(heading.toLowerCase().trim())) return []; // "Overview" names no topic
  const own = new Set(tokens(productName));
  return [...new Set(tokens(heading).filter(w => w.length > 2 && !STOP.has(w) && !own.has(w)).map(stem))];
}

/**
 * Advisory findings about the opening paragraph: there is one, and it uses the words of the page's heading. `ranges` is null for a new page; for a page the
 * change touches, only a paragraph the change edited is judged, since the writer didn't write the rest.
 */
export function introFindings(file, markdown, ranges, { products } = {}) {
  const fm = parseFrontmatter(markdown);
  const h1 = bodyH1(markdown, fm)?.text ?? fm.fields.title?.value ?? '';
  const para = firstParagraph(markdown);
  const product = productFor(file, products);
  const out = [];
  if (!para) {
    if (ranges === null) out.push({ line: fm.bodyLine, rule: 'seo:intro-missing', severity: 'warn', message: 'The page has no opening paragraph before its first subheading, list, or code block. Open with a sentence that names the product and what the reader can do or learn here.' });
    return out;
  }
  if (ranges !== null && !ranges.some(([a, b]) => para.endLine >= a && para.startLine <= b)) return out;
  // Naming the product is a description rule, not an opening-paragraph rule: on real pages 69% of
  // paragraphs (even on pages with a written description) don't name it, because the page sits under the
  // product's own site. The product's name is only used here to keep it from counting as a topic word.
  const topics = topicStems(h1, product?.name);
  if (topics.length && !tokens(para.text).some(w => topics.includes(stem(w)))) {
    out.push({ line: para.startLine, rule: 'seo:intro-topic', severity: 'warn', message: `The opening paragraph doesn't use any of the words from the heading ("${h1}"). Say what this page covers in the words a reader would search for.` });
  }
  return out;
}

// ---------------------------------------------------------------- duplicate titles

/** The folder that holds one version of a product's docs: docs/<product>/<version>, or docs/<product> when unversioned. */
export function versionRoot(file) {
  const seg = repoRel(file).split('/');
  // The KB (docs/kb) is checked by Derek, and its products are not versions of one another.
  if (seg[0] !== 'docs' || seg.length < 3 || seg[1] === 'kb') return null;
  // A version folder is numeric ("10.9", "26.07") or "current" (Identity Manager and Password Secure keep it beside numbered ones).
  return /^(\d[\d.]*|current)$/.test(seg[2]) && seg.length > 3 ? seg.slice(0, 3).join('/') : seg.slice(0, 2).join('/');
}

const titleCache = new Map();
const norm = t => t.toLowerCase().replace(/[`*_"']/g, '').replace(/\s+/g, ' ').trim();

function readTitle(abs) {
  const fd = fs.openSync(abs, 'r');
  try {
    // 64 KB: frontmatter can be long (a generated page's `api:` blob), and the closing --- must be in what we read.
    const buf = Buffer.alloc(65536);
    const n = fs.readSync(fd, buf, 0, 65536, 0);
    const fm = parseFrontmatter(buf.toString('utf8', 0, n)).fields;
    return fm.api === undefined ? fm.title?.value : undefined; // generated pages are not part of the comparison
  } finally {
    fs.closeSync(fd);
  }
}

/** Title to page paths for one version folder. Skips KB copies (docs/**\/kb) and partials. Cached per run. */
export function titleIndex(rootDir, base = process.cwd()) {
  const key = `${base}:${rootDir}`;
  if (titleCache.has(key)) return titleCache.get(key);
  const index = new Map();
  const walk = dir => {
    let entries;
    try {
      entries = fs.readdirSync(path.join(base, dir), { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      const rel = `${dir}/${e.name}`;
      if (e.isDirectory()) { if (e.name !== 'kb' && e.name !== 'node_modules' && e.name !== '_partials') walk(rel); continue; }
      if (!/\.mdx?$/.test(e.name) || e.name.startsWith('_') || e.name === 'CLAUDE.md') continue;
      let title;
      try {
        title = readTitle(path.join(base, rel));
      } catch {
        continue; // unreadable or dangling entry: skip it, an advisory check must not abort the commit
      }
      if (!title) continue;
      const k = norm(title);
      index.set(k, [...(index.get(k) ?? []), rel]);
    }
  };
  if (fs.existsSync(path.join(base, rootDir))) walk(rootDir);
  titleCache.set(key, index);
  return index;
}

/**
 * Advisory finding when another page in the same product version has the same title. For a page the
 * change touches, only a title the change added or edited is judged.
 */
export function duplicateTitleFindings(file, markdown, ranges, { base = process.cwd(), generic = SEO_DEFAULTS.genericTitles } = {}) {
  const title = parseFrontmatter(markdown).fields.title;
  if (title && generic.includes(title.value.toLowerCase().trim())) return []; // seo:generic-title already covers these
  const root = versionRoot(file);
  if (!title?.value || !root || isPartial(file) || isGenerated(file, markdown)) return [];
  if (ranges !== null && !ranges.some(([a, b]) => title.line >= a && title.line <= b)) return [];
  const self = repoRel(file);
  const others = (titleIndex(root, base).get(norm(title.value)) ?? []).filter(p => p !== self);
  if (!others.length) return [];
  const shown = others.slice(0, 3).map(p => `\`${p}\``).join(', ');
  return [{
    line: title.line, rule: 'seo:duplicate-title', severity: 'warn',
    message: `${others.length} other page${others.length > 1 ? 's' : ''} in this version ${others.length > 1 ? 'have' : 'has'} the title "${title.value}" (${shown}${others.length > 3 ? ', ...' : ''}). Make the title say what is specific to this page.`,
  }];
}
