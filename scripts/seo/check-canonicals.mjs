#!/usr/bin/env node
/**
 * check-canonicals.mjs - verify the SEO output of a finished build.
 *
 *   node scripts/seo/check-canonicals.mjs [build-dir]      (default: build)
 *
 * For every KB copy under /docs/<product>[/<version>]/kb/, checks that the page has exactly
 * one <link rel="canonical"> and that it points at a page that exists under /docs/kb/. Also
 * checks that sitemap.xml lists none of those copies and that robots.txt exists. A canonical
 * pointing at a missing page tells search engines to drop the copy, so this fails the run.
 * Exit 0 = all good, 1 = problems.
 */
import fs from 'fs';
import path from 'path';

const root = path.resolve(process.argv[2] || 'build');
const problems = [];
const fail = m => problems.push(m);

const COPY = /^docs\/(?:[^/]+\/kb|[^/]+\/[^/]+\/kb)\//;
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));

if (!fs.existsSync(path.join(root, 'docs'))) { console.error(`No docs folder in ${root}. Build first.`); process.exit(2); }

const exists = urlPath => {
  const p = path.join(root, decodeURI(urlPath));
  return fs.existsSync(path.join(p, 'index.html')) || fs.existsSync(`${p}.html`);
};

let checked = 0;
let redirects = 0;
const declined = [];
for (const file of walk(path.join(root, 'docs')).filter(f => f.endsWith('.html'))) {
  const rel = path.relative(root, file).split(path.sep).join('/');
  // /docs/<product>/tags/kb is the listing page for the `kb` tag, not a copy of an article.
  if (!COPY.test(rel) || rel.startsWith('docs/kb/') || /^docs\/[^/]+\/tags\//.test(rel)) continue;
  const html = fs.readFileSync(file, 'utf8');
  // plugin-client-redirects writes a stub page (meta refresh) for each redirected URL; it is not content.
  if (/http-equiv=["']?refresh/i.test(html)) { redirects++; continue; }
  const links = [...html.matchAll(/<link\b[^>]*\brel=["']?canonical["']?[\s/>][^>]*>/g)].map(m => m[0]);
  checked++;
  if (links.length !== 1) { fail(`${rel}: ${links.length} canonical links (want 1)`); continue; }
  const href = links[0].match(/\bhref=["']?([^"'\s>]+)/)?.[1] ?? '';
  const target = href.replace(/^https?:\/\/[^/]+/, '');
  // A copy the helper declined (kbCanonicalPath returned null) keeps Docusaurus's self-canonical: same as before this change.
  if (target === `/${rel.replace(/\/index\.html$/, '')}`) { declined.push(rel); continue; }
  if (!target.startsWith('/docs/kb/')) fail(`${rel}: canonical is ${href}, not under /docs/kb/`);
  else if (!exists(target)) fail(`${rel}: canonical ${target} does not exist in the build`);
}

const sitemapFile = path.join(root, 'sitemap.xml');
const robotsFile = path.join(root, 'robots.txt');
const robots = fs.existsSync(robotsFile) ? fs.readFileSync(robotsFile, 'utf8') : '';
// A build for any host but production (docs-dev, every PR build) is closed to crawlers: robots.txt disallows everything,
// the pages carry noindex, and Docusaurus writes no sitemap. There is nothing to check in a sitemap that is not there.
const closedSite = /^Disallow:\s*\/\s*$/m.test(robots) && !/^Allow:/m.test(robots);
if (!fs.existsSync(sitemapFile)) {
  if (!closedSite) fail('sitemap.xml is missing');
} else {
  const locs = [...fs.readFileSync(sitemapFile, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(/^https?:\/\/[^/]+/, '').replace(/^\//, ''));
  const copies = locs.filter(l => COPY.test(l) && !l.startsWith('docs/kb/') && !/^docs\/[^/]+\/tags\//.test(l));
  if (copies.length) fail(`sitemap.xml lists ${copies.length} KB copies, for example ${copies[0]}`);
}
if (!robots) fail('robots.txt is missing');

// A few copies legitimately keep their own canonical (filenames the helper declines). If many do, the feature is
// broken (canonical_url not written, or src/theme/DocItem/Metadata not applied), and every copy would look "declined".
const MAX_SELF_PCT = 25;
if (checked >= 10 && (declined.length * 100) / checked > MAX_SELF_PCT)
  fail(`${declined.length} of ${checked} KB copies kept their own canonical (more than ${MAX_SELF_PCT}%). The canonical_url injection or src/theme/DocItem/Metadata is probably not working.`);

console.log(`Checked ${checked} KB copies (${redirects} redirect stubs skipped, ${declined.length} keep a self-canonical).`);
for (const d of declined.slice(0, 5)) console.log(`  self-canonical: ${d}`);
if (problems.length) {
  console.log(`${problems.length} problem(s):`);
  for (const p of problems.slice(0, 30)) console.log(`  ${p}`);
  process.exit(1);
}
console.log('OK');
