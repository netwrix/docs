import fs from 'fs';
import { runSlopGate } from '../../doc-draft/slop.mjs';
import { inRanges } from './scope.mjs';
import { checkSeo, isPartial, isGenerated, SEO_DEFAULTS } from './seo.mjs';
import { introFindings, duplicateTitleFindings } from './seo-content.mjs';

/**
 * Deterministic gate for one page: SEO (seo.mjs) and AI-isms (slop.mjs).
 *
 * SEO findings come from the whole page, since the frontmatter belongs to the page,
 * and carry a severity: 'warn' findings are shown but do not fail the page. Pass `{ seo: false }` to leave
 * them out (the prose fix loop can't repair frontmatter, titles, or an opening paragraph).
 * `ranges` limits an existing page's AI-isms to its changed lines: only lexical hits
 * inside them count, and page-wide structural signals are skipped because they
 * describe text the author didn't write. A new page (`ranges` null) gets everything.
 */
export function checkDeterministic(file, config, markdown = fs.readFileSync(file, 'utf8'), ranges = null, { seo: withSeo = true } = {}) {
  const slop = runSlopGate(file, markdown);
  const cfg = { ...SEO_DEFAULTS, ...config?.seo };
  const seo = withSeo ? checkSeo(file, markdown, ranges, cfg) : [];
  // Content-level advisories (never blocking): the opening paragraph, and a title another page in the version already uses.
  if (withSeo && !isPartial(file) && !isGenerated(file, markdown)) {
    if (cfg.intro) seo.push(...introFindings(file, markdown, ranges));
    if (cfg.duplicateTitles) seo.push(...duplicateTitleFindings(file, markdown, ranges, { generic: cfg.genericTitles }));
  }
  const slopFindings = ranges === null
    ? slop.findings
    : slop.findings.filter(f => f.rule?.startsWith('slop-lexical:') && inRanges(f.line, ranges));
  const findings = [...seo, ...slopFindings];
  const pass = !findings.some(f => f.severity !== 'warn');
  return { pass, metrics: { slop: slop.metrics }, findings };
}
