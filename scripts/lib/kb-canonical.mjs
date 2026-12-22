/**
 * Canonical URL of a KB article, for the copies scripts/copy-kb-to-versions.mjs
 * makes into each product version.
 *
 * The article's real page is served by the `kb` docs plugin (routeBasePath docs/kb), so
 * a copy under /docs/<product>/<version>/kb/ is a duplicate of /docs/kb/<folder>/...
 * This mirrors how Docusaurus builds that URL (plugin-content-docs docs.js and slug.js): it drops a
 * number prefix from every path segment ("500-foo" becomes "foo"); it treats a file named index, README,
 * or like its parent folder as that folder's page, comparing the RAW names (prefixes included) without
 * regard to case; and a `slug` frontmatter key overrides the path.
 *
 * It returns null for anything it can't predict with confidence (an `id`, spaces, or other
 * characters that get encoded). A copy with no canonical is no worse off than today, and a
 * wrong canonical would be worse. scripts/seo/check-canonicals.mjs verifies the result
 * against a build.
 */

// Docusaurus's DefaultNumberPrefixParser (plugin-content-docs/lib/numberPrefix.js): "0-doc" and "003 - doc" lose the
// prefix, but date-like and version-like names ("2024-01-notes", "10.9-upgrade") are left alone.
const IGNORED_PREFIX = /^\d+[-_.]\d+/;
const NUMBER_PREFIX = /^(\d+)\s*[-_.]+\s*([^-_.\s].*)$/;
const stripPrefix = s => (IGNORED_PREFIX.test(s) ? s : (s.match(NUMBER_PREFIX)?.[2] ?? s));
const SAFE = /^[A-Za-z0-9._~-]+$/;

/** The value of one top-level frontmatter key, unquoted, or undefined. */
function frontmatterValue(markdown, key) {
  const fm = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
  const raw = fm?.match(new RegExp(`^${key}:[ \\t]*(.*)$`, 'm'))?.[1];
  return raw === undefined ? undefined : raw.trim().replace(/^(['"])([\s\S]*)\1$/, '$2').trim();
}

/**
 * @param {string} relPath path of the source article relative to docs/kb, for example
 *   "auditor/troubleshooting/500-Internal-Error.md"
 * @param {string} markdown the article text
 * @returns {string | null} a site-relative path such as "/docs/kb/auditor/troubleshooting/Internal-Error"
 */
export function kbCanonicalPath(relPath, markdown) {
  const segments = relPath.split(/[\\/]/).filter(Boolean);
  const file = segments.pop();
  if (!file || !/\.mdx?$/.test(file) || file.startsWith('_')) return null;
  if (frontmatterValue(markdown, 'id') !== undefined) return null;
  const dirs = segments.map(stripPrefix);
  const rawName = file.replace(/\.mdx?$/, '');
  const name = stripPrefix(rawName);

  const slug = frontmatterValue(markdown, 'slug');
  let parts;
  if (slug !== undefined && slug !== '') {
    parts = slug.startsWith('/') ? slug.split('/').filter(Boolean) : [...dirs, ...slug.split('/').filter(Boolean)];
  } else {
    // Docusaurus's isCategoryIndex: the raw file name, lowercased, is index, readme, or the raw parent folder name lowercased.
    const parent = segments[segments.length - 1];
    const isIndex = ['index', 'readme', parent?.toLowerCase()].includes(rawName.toLowerCase());
    parts = isIndex ? dirs : [...dirs, name];
  }
  if (!parts.length || !parts.every(p => SAFE.test(p) && p !== '.' && p !== '..')) return null;
  return `/docs/kb/${parts.join('/')}`;
}

/** Add `canonical_url: <path>` to the top of a page's frontmatter. A page with no frontmatter is returned unchanged. */
export function withCanonicalUrl(markdown, canonicalPath) {
  const m = markdown.match(/^---(\r?\n)([\s\S]*?)\r?\n---/); // a closed frontmatter block, the same shape frontmatterValue reads
  if (!m || !canonicalPath) return markdown;
  if (/^canonical_url:/m.test(m[2])) return markdown; // only the block counts, not the body
  const at = 3 + m[1].length;
  return `${markdown.slice(0, at)}canonical_url: ${canonicalPath}${m[1]}${markdown.slice(at)}`;
}
