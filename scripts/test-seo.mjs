#!/usr/bin/env node

/**
 * Tests for scripts/quality/lib/seo.mjs and scripts/seo/describe.mjs.
 *
 * Usage:
 *   node --test scripts/test-seo.mjs
 */

import assert from 'node:assert/strict';
import test from 'node:test';

import { checkSeo, copiesTitle, parseFrontmatter } from './quality/lib/seo.mjs';
import { checkDeterministic } from './quality/lib/gates.mjs';
import { setDescription, proposeDescription } from './seo/describe.mjs';

const GOOD = 'Create, update, and delete Threat Prevention policies with the Policy REST API, including request examples.';
const page = (front, body = '# Policy APIs\n\nText.\n') => `---\n${front}\n---\n${body}`;
const rules = f => f.map(x => x.rule);

test('a good description passes', () => {
  const md = page(`title: "Policy APIs"\ndescription: "${GOOD}"\nsidebar_position: 20`);
  assert.deepEqual(checkSeo('docs/x/a.md', md), []);
});

test('a missing or empty description is an error', () => {
  for (const front of ['title: T', 'title: T\ndescription:', 'title: T\ndescription: ""']) {
    const f = checkSeo('docs/x/a.md', page(front, '# T\n'));
    assert.deepEqual(rules(f), ['seo:description-missing']);
    assert.equal(f[0].severity, 'error');
  }
});

test('a description that copies the title is flagged', () => {
  const f = checkSeo('docs/x/a.md', page('title: "Policy APIs"\ndescription: "Policy APIs"'));
  assert.deepEqual(rules(f), ['seo:description-copies-title']);
  assert.ok(copiesTitle('Policy APIs', 'Policy APIs overview'));
  assert.ok(!copiesTitle('Policy APIs', GOOD));
});

test('a description outside 70 to 160 characters is flagged', () => {
  const short = checkSeo('docs/x/a.md', page('title: Policy APIs\ndescription: "Manage policies."'));
  const long = checkSeo('docs/x/a.md', page(`title: Policy APIs\ndescription: "${'Manage policies with the API. '.repeat(8)}"`));
  assert.deepEqual(rules(short), ['seo:description-length']);
  assert.deepEqual(rules(long), ['seo:description-length']);
});

test('a folded description block is read', () => {
  const md = page(`title: Policy APIs\ndescription: >-\n  ${GOOD.split(' with ')[0]}\n  with ${GOOD.split(' with ')[1]}`);
  assert.equal(parseFrontmatter(md).fields.description.value, GOOD);
  assert.deepEqual(checkSeo('docs/x/a.md', md), []);
});

test('frontmatter values decode quotes and escapes and drop trailing comments', () => {
  const v = front => parseFrontmatter(page(front)).fields.description.value;
  assert.equal(v('description: "Use the \\"Add\\" button"'), 'Use the "Add" button');
  assert.equal(v("description: 'It''s here'"), "It's here");
  assert.equal(v('description: "Quoted" # a note'), 'Quoted');
  assert.equal(v('description: Plain text # a note'), 'Plain text');
  assert.equal(v('description: C# basics for Part #2'), 'C# basics for Part');
  // A folded block keeps a "#" that is not a comment.
  assert.equal(v('description: >-\n  Step #2 of the setup\n  continues here'), 'Step #2 of the setup continues here');
  // The escaped quotes no longer count toward the length.
  const desc = `Use the \\"Add\\" button to ${'x'.repeat(125)}`; // 160 characters once decoded
  assert.deepEqual(rules(checkSeo('docs/x/a.md', page(`title: T\ndescription: "${desc}"`, '# T\n'))), []);
});

test('partials are skipped', () => {
  assert.deepEqual(checkSeo('docs/x/_partial.md', page('title: T')), []);
});

test('an H1 that differs from the title is advisory', () => {
  const f = checkSeo('docs/x/a.md', page(`title: Policy APIs\ndescription: "${GOOD}"`, '# Policies\n'));
  assert.deepEqual(rules(f), ['seo:title-h1-mismatch']);
  assert.equal(f[0].severity, 'warn');
});

test('a "# comment" inside a code fence is not an H1', () => {
  const md = page(`title: Policy APIs\ndescription: "${GOOD}"`, '```bash\n# not a heading\n```\n# Policy APIs\n');
  assert.deepEqual(checkSeo('docs/x/a.md', md), []);
});

test('generic titles are flagged on new pages only', () => {
  const md = page(`title: Overview\ndescription: "${GOOD}"`, '# Overview\n');
  assert.deepEqual(rules(checkSeo('docs/x/a.md', md)), ['seo:generic-title']);
  assert.deepEqual(checkSeo('docs/x/a.md', md, [[1, 2]]), []);
});

test('empty image alt text is flagged, and on an existing page only on changed lines', () => {
  const body = '# Policy APIs\n\n![](/images/a.webp)\n\n<img src="/b.webp" />\n\n![Fine](/c.webp)\n';
  const md = page(`title: Policy APIs\ndescription: "${GOOD}"`, body);
  assert.equal(checkSeo('docs/x/a.md', md).filter(f => f.rule === 'seo:image-alt').length, 2);
  // Body starts on line 5 here; the <img> is on line 9.
  const touched = checkSeo('docs/x/a.md', md, [[9, 9]]).filter(f => f.rule === 'seo:image-alt');
  assert.deepEqual(touched.map(f => f.line), [9]);
});

test('on a touched page, frontmatter errors are warnings unless touchedPages is "block"', () => {
  const md = page('title: "Policy APIs"\ndescription: "Policy APIs"');
  assert.equal(checkSeo('docs/x/a.md', md, [[5, 5]])[0].severity, 'warn');
  assert.equal(checkSeo('docs/x/a.md', md, [[5, 5]], { touchedPages: 'block' })[0].severity, 'error');
  assert.equal(checkSeo('docs/x/a.md', md, null)[0].severity, 'error');
});

test('the gate fails a new page on an error and passes a touched page with warnings', () => {
  const md = page('title: "Policy APIs"\ndescription: "Policy APIs"');
  assert.equal(checkDeterministic('docs/x/a.md', {}, md, null).pass, false);
  assert.equal(checkDeterministic('docs/x/a.md', {}, md, [[5, 5]]).pass, true);
});

test('setDescription replaces only the description line', () => {
  const md = page('title: "Policy APIs"\ndescription: "Policy APIs"\nsidebar_position: 20', '# Policy APIs\n\nBody with "quotes".\n');
  const out = setDescription(md, GOOD);
  assert.equal(out, md.replace('description: "Policy APIs"', `description: "${GOOD}"`));
});

test('setDescription replaces a folded block and inserts when missing', () => {
  const folded = page('title: T\ndescription: >-\n  old one\n  old two\nsidebar_position: 3');
  assert.equal(setDescription(folded, GOOD), page(`title: T\ndescription: "${GOOD}"\nsidebar_position: 3`));
  const none = page('title: T\nsidebar_position: 3');
  assert.equal(setDescription(none, GOOD), page(`title: T\ndescription: "${GOOD}"\nsidebar_position: 3`));
});

test('setDescription escapes quotes and keeps CRLF line endings', () => {
  const md = '---\r\ntitle: T\r\ndescription: T\r\n---\r\n# T\r\n';
  const out = setDescription(md, 'Use the "Save" button to store the policy and apply it to every monitored domain.');
  assert.ok(out.includes('description: "Use the \\"Save\\" button'));
  assert.ok(!/[^\r]\n/.test(out));
});

test('setDescription refuses a page with no frontmatter', () => {
  assert.throws(() => setDescription('# T\n', GOOD), /no frontmatter/);
});

// A stub client that answers the draft and verify calls in turn.
const stub = answers => {
  const seen = [];
  return {
    seen,
    messages: { create: async p => { seen.push(p); return { content: [{ type: 'text', text: JSON.stringify(answers.shift()) }] }; } },
  };
};



// KB canonical URLs (scripts/lib/kb-canonical.mjs)
import { kbCanonicalPath, withCanonicalUrl } from './lib/kb-canonical.mjs';

test('kbCanonicalPath maps a source article to its /docs/kb URL', () => {
  const md = '---\ntitle: T\n---\nBody\n';
  assert.equal(kbCanonicalPath('auditor/setup/install-agent.md', md), '/docs/kb/auditor/setup/install-agent');
  // Docusaurus drops a number prefix from the file name and from folder names.
  assert.equal(kbCanonicalPath('changetracker/troubleshooting/403-ip-address-blocked.md', md), '/docs/kb/changetracker/troubleshooting/ip-address-blocked');
  assert.equal(kbCanonicalPath('auditor/01-setup/02-install.md', md), '/docs/kb/auditor/setup/install');
  // An index, README, or same-name-as-folder file is the folder's page.
  assert.equal(kbCanonicalPath('auditor/setup/index.md', md), '/docs/kb/auditor/setup');
  assert.equal(kbCanonicalPath('auditor/setup/setup.md', md), '/docs/kb/auditor/setup');
});

test('kbCanonicalPath matches Docusaurus: raw names, any case, and no dot segments', () => {
  const md = '---\ntitle: T\n---\n';
  // The same-name rule is case-insensitive.
  assert.equal(kbCanonicalPath('auditor/setup/Setup.md', md), '/docs/kb/auditor/setup');
  assert.equal(kbCanonicalPath('auditor/Setup/setup.md', md), '/docs/kb/auditor/Setup');
  assert.equal(kbCanonicalPath('auditor/setup/README.md', md), '/docs/kb/auditor/setup');
  // It compares the raw names, so a number prefix on either side means it is NOT the folder's page.
  assert.equal(kbCanonicalPath('auditor/01-setup/setup.md', md), '/docs/kb/auditor/setup/setup');
  assert.equal(kbCanonicalPath('auditor/setup/01-setup.md', md), '/docs/kb/auditor/setup/setup');
  // A product landing page with a relative slug (docs/kb/<product>/index.md, slug: <product>).
  assert.equal(kbCanonicalPath('auditor/index.md', '---\nslug: auditor\n---\n'), '/docs/kb/auditor/auditor');
  assert.equal(kbCanonicalPath('auditor/a/b.md', '---\nslug: ../x\n---\n'), null);
  assert.equal(kbCanonicalPath('auditor/a/b.md', '---\nslug: /a/../x\n---\n'), null);
});

test('kbCanonicalPath leaves date-like and version-like prefixes alone, as Docusaurus does', () => {
  const md = '---\ntitle: T\n---\n';
  assert.equal(kbCanonicalPath('auditor/10_9-upgrade.md', md), '/docs/kb/auditor/10_9-upgrade');
  assert.equal(kbCanonicalPath('auditor/2024-01-notes.md', md), '/docs/kb/auditor/2024-01-notes');
  assert.equal(kbCanonicalPath('auditor/7.0-foo.md', md), '/docs/kb/auditor/7.0-foo');
  assert.equal(kbCanonicalPath('auditor/10.9/a.md', md), '/docs/kb/auditor/10.9/a');
  // A plain number prefix is still stripped, on a file or a folder.
  assert.equal(kbCanonicalPath('auditor/403-ip-blocked.md', md), '/docs/kb/auditor/ip-blocked');
  assert.equal(kbCanonicalPath('auditor/003 - setup/04-install.md', md), '/docs/kb/auditor/setup/install');
});

test('kbCanonicalPath follows slug and declines what it cannot predict', () => {
  assert.equal(kbCanonicalPath('auditor/a/b.md', '---\nslug: /custom/path\n---\n'), '/docs/kb/custom/path');
  assert.equal(kbCanonicalPath('auditor/a/b.md', '---\nslug: renamed\n---\n'), '/docs/kb/auditor/a/renamed');
  assert.equal(kbCanonicalPath('auditor/a/b.md', '---\nid: other\n---\n'), null);
  assert.equal(kbCanonicalPath('auditor/a/has space.md', '---\ntitle: T\n---\n'), null);
  assert.equal(kbCanonicalPath('auditor/a/_partial.md', '---\ntitle: T\n---\n'), null);
  assert.equal(kbCanonicalPath('auditor/a/img.png', ''), null);
});

test('withCanonicalUrl adds the key once and leaves other text alone', () => {
  const md = '---\ntitle: T\n---\n# T\n';
  const out = withCanonicalUrl(md, '/docs/kb/auditor/a');
  assert.equal(out, '---\ncanonical_url: /docs/kb/auditor/a\ntitle: T\n---\n# T\n');
  assert.equal(withCanonicalUrl(out, '/docs/kb/auditor/a'), out);
  assert.equal(withCanonicalUrl('# no frontmatter\n', '/docs/kb/x'), '# no frontmatter\n');
  assert.equal(withCanonicalUrl(md, null), md);
});

test('withCanonicalUrl reads only the frontmatter block: CRLF, a body mention, and an unclosed fence', () => {
  const crlf = '---\r\ntitle: T\r\n---\r\n# T\r\n';
  assert.equal(withCanonicalUrl(crlf, '/docs/kb/a'), '---\r\ncanonical_url: /docs/kb/a\r\ntitle: T\r\n---\r\n# T\r\n');
  // A "canonical_url:" line in the body must not make it skip the frontmatter.
  const body = '---\ntitle: T\n---\ncanonical_url: shown in an example\n';
  assert.ok(withCanonicalUrl(body, '/docs/kb/a').startsWith('---\ncanonical_url: /docs/kb/a\n'));
  // No closing fence: leave the file alone instead of guessing.
  assert.equal(withCanonicalUrl('---\ntitle: T\n# T\n', '/docs/kb/a'), '---\ntitle: T\n# T\n');
});

// SEO guide review date
import { guideAge } from './quality/lib/seo.mjs';

test('guideAge reports the days since last_reviewed and when it is stale', () => {
  const guide = d => `---\nlast_reviewed: ${d}\n---\n# Guide\n`;
  const now = new Date('2026-11-30T12:00:00Z');
  assert.deepEqual(guideAge(guide('2026-11-30'), now, 180), { days: 0, stale: false });
  assert.deepEqual(guideAge(guide('2026-06-03'), now, 180), { days: 180, stale: false });
  assert.deepEqual(guideAge(guide('2026-06-02'), now, 180), { days: 181, stale: true });
});

test('guideAge treats a missing or unreadable date as stale', () => {
  const now = new Date('2026-11-30T12:00:00Z');
  assert.deepEqual(guideAge('# Guide\n', now), { days: null, stale: true });
  assert.deepEqual(guideAge('---\nlast_reviewed: soon\n---\n', now), { days: null, stale: true });
});

// Local guide refresh (scripts/seo/refresh-guide.mjs)
import { guideSources, htmlToText, validateProposal, withReviewed } from './seo/refresh-guide.mjs';

const GUIDE_MD = `---
last_reviewed: 2026-11-30
sources:
  - https://developers.google.com/search/docs/appearance/snippet
  - https://docusaurus.io/docs/seo
---

# Guide

Some prose.

| Rule | Flags |
|---|---|
| \`seo:description-missing\` | no description |
`;

test('guideSources reads the URLs under sources', () => {
  assert.deepEqual(guideSources(GUIDE_MD), ['https://developers.google.com/search/docs/appearance/snippet', 'https://docusaurus.io/docs/seo']);
  assert.deepEqual(guideSources('---\nlast_reviewed: 2026-01-01\n---\n'), []);
});

test('htmlToText drops scripts, styles, and tags and decodes entities', () => {
  const html = '<html><head><style>p{color:red}</style><script>alert(1)</script></head><body><h1>Title &amp; more</h1><p>One <b>two</b></p><!-- x --></body></html>';
  assert.equal(htmlToText(html), 'Title & more\nOne two');
});

test('validateProposal allows prose changes and rejects frontmatter or table changes', () => {
  assert.deepEqual(validateProposal(GUIDE_MD, GUIDE_MD.replace('Some prose.', 'Better prose.')), { ok: true });
  assert.equal(validateProposal(GUIDE_MD, GUIDE_MD.replace('2026-11-30', '2030-01-01')).ok, false);
  assert.equal(validateProposal(GUIDE_MD, GUIDE_MD.replace('no description', 'nothing')).ok, false);
  assert.equal(validateProposal(GUIDE_MD, GUIDE_MD.replace('| `seo:description-missing` | no description |\n', '')).ok, false);
  assert.equal(validateProposal(GUIDE_MD, '# no frontmatter\n').ok, false);
});

test('withReviewed sets only the last_reviewed date', () => {
  assert.equal(withReviewed(GUIDE_MD, '2027-01-02'), GUIDE_MD.replace('2026-11-30', '2027-01-02'));
});

// Content-level checks (scripts/quality/lib/seo-content.mjs)
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { firstParagraph, introFindings, duplicateTitleFindings, versionRoot, topicStems, productFor, loadProducts } from './quality/lib/seo-content.mjs';

const PRODUCTS_FIXTURE = [{ id: 'threatprevention', name: 'Threat Prevention', path: 'docs/threatprevention' }];
const doc = (title, body) => `---\ntitle: "${title}"\ndescription: "${GOOD}"\n---\n${body}`;

test('loadProducts reads every product in src/config/products.js', async () => {
  const { PRODUCTS } = await import('../src/config/products.js');
  const read = loadProducts(process.cwd());
  assert.equal(read.length, PRODUCTS.length);
  assert.deepEqual(read.map(p => p.id), PRODUCTS.map(p => p.id));
});

test('productFor picks the longest matching product path', () => {
  assert.equal(productFor('docs/threatprevention/7.4/api/policy.md', PRODUCTS_FIXTURE).name, 'Threat Prevention');
  assert.equal(productFor('docs/other/x.md', PRODUCTS_FIXTURE), undefined);
});

test('firstParagraph skips the H1, imports, comments, admonitions, and images', () => {
  const md = doc('T', 'import X from "x";\n\n# T\n\n{/* TODO */}\n\n:::note\nHeads up.\n:::\n\n![a](/a.webp)\n\nThis page covers policies.\nIt has two lines.\n\n## Next\n');
  const p = firstParagraph(md);
  assert.equal(p.text, 'This page covers policies. It has two lines.');
  assert.equal(p.startLine, 17);
});

test('firstParagraph returns null when a subheading, list, table, or code block comes first', () => {
  assert.equal(firstParagraph(doc('T', '# T\n\n## Next\n\nText.\n')), null);
  assert.equal(firstParagraph(doc('T', '# T\n\n- one\n- two\n')), null);
  assert.equal(firstParagraph(doc('T', '# T\n\n| a | b |\n|---|---|\n')), null);
  assert.equal(firstParagraph(doc('T', '# T\n\n```bash\nrun\n```\n')), null);
});

test('firstParagraph treats prose after an inline tag as the paragraph and skips tag-only lines', () => {
  assert.equal(firstParagraph(doc('T', '# T\n\n<strong>Note:</strong> This page covers policies.\n')).text, '<strong>Note:</strong> This page covers policies.');
  assert.equal(firstParagraph(doc('T', '# T\n\n<Tabs>\n<img src="a.webp" />\n\nThis page covers policies.\n')).text, 'This page covers policies.');
  const multi = doc('T', '# T\n\n<Callout\n  type="info"\n  title="x"\n/>\n\nThis page covers policies.\n');
  assert.equal(firstParagraph(multi).text, 'This page covers policies.');
});

test('topicStems ignores generic headings and the product name', () => {
  assert.deepEqual(topicStems('Overview'), []);
  assert.deepEqual(topicStems('Configure Threat Prevention policies', 'Threat Prevention'), ['configure', 'policy']);
});

test('intro-topic flags a paragraph that never uses the heading words, advisory only', () => {
  const bad = introFindings('docs/threatprevention/a.md', doc('Policy APIs', '# Policy APIs\n\n**Step 1 –** Open the console.\n'), null, { products: PRODUCTS_FIXTURE });
  assert.deepEqual(bad.map(f => f.rule), ['seo:intro-topic']);
  assert.equal(bad[0].severity, 'warn');
  const good = introFindings('docs/threatprevention/a.md', doc('Policy APIs', '# Policy APIs\n\nPolicies define what to monitor, and you manage them with these APIs.\n'), null, { products: PRODUCTS_FIXTURE });
  assert.deepEqual(good, []);
});

test('intro-missing applies to new pages, and an existing page is judged only when its paragraph changed', () => {
  const md = doc('Policy APIs', '# Policy APIs\n\n## Get Policy\n\nText.\n');
  assert.deepEqual(introFindings('docs/threatprevention/a.md', md, null).map(f => f.rule), ['seo:intro-missing']);
  assert.deepEqual(introFindings('docs/threatprevention/a.md', md, [[1, 2]]), []);
  const stale = doc('Policy APIs', '# Policy APIs\n\n**Step 1 –** Open the console.\n');
  assert.deepEqual(introFindings('docs/threatprevention/a.md', stale, [[40, 50]]), []);
  assert.deepEqual(introFindings('docs/threatprevention/a.md', stale, [[7, 8]]).map(f => f.rule), ['seo:intro-topic']);
});

test('versionRoot is the version folder, or the product folder when unversioned', () => {
  assert.equal(versionRoot('docs/auditor/10.9/admin/a.md'), 'docs/auditor/10.9');
  assert.equal(versionRoot('docs/1secure/admin/a.md'), 'docs/1secure');
  assert.equal(versionRoot('docs/auditor/10.9'), 'docs/auditor');
  assert.equal(versionRoot('README.md'), null);
});

test('duplicate-title flags another page in the same version, but not another version, KB copies, or itself', () => {
  const base = mkdtempSync(join(tmpdir(), 'seo-dup-'));
  const put = (rel, title) => { mkdirSync(join(base, rel, '..'), { recursive: true }); writeFileSync(join(base, rel), `---\ntitle: "${title}"\n---\n# ${title}\n`); };
  put('docs/p/1.0/admin/install.md', 'Install the agent');
  put('docs/p/1.0/howto/install.md', 'Install the agent');
  put('docs/p/1.0/kb/copy.md', 'Install the agent');
  put('docs/p/2.0/admin/install.md', 'Install the agent');
  put('docs/p/1.0/admin/unique.md', 'Something unique');
  const check = (file, title, ranges = null) => duplicateTitleFindings(file, `---\ntitle: "${title}"\n---\n# ${title}\n`, ranges, { base });

  const f = check('docs/p/1.0/admin/install.md', 'Install the agent');
  assert.deepEqual(f.map(x => x.rule), ['seo:duplicate-title']);
  assert.equal(f[0].severity, 'warn');
  assert.match(f[0].message, /1 other page in this version has the title.*docs\/p\/1\.0\/howto\/install\.md/);
  assert.deepEqual(check('docs/p/1.0/admin/unique.md', 'Something unique'), []);
  // Only a title the change touched is judged on an existing page (the title is on line 2).
  assert.deepEqual(check('docs/p/1.0/admin/install.md', 'Install the agent', [[30, 40]]), []);
  assert.equal(check('docs/p/1.0/admin/install.md', 'Install the agent', [[2, 2]]).length, 1);
});

test('duplicate-title skips generic titles, which seo:generic-title covers', () => {
  const base = mkdtempSync(join(tmpdir(), 'seo-dup-'));
  mkdirSync(join(base, 'docs/p/1.0'), { recursive: true });
  writeFileSync(join(base, 'docs/p/1.0/a.md'), '---\ntitle: Overview\n---\n');
  writeFileSync(join(base, 'docs/p/1.0/b.md'), '---\ntitle: Overview\n---\n');
  assert.deepEqual(duplicateTitleFindings('docs/p/1.0/a.md', '---\ntitle: Overview\n---\n', null, { base }), []);
});

test('the gate stays passing when only the content-level advisories fire', () => {
  const md = doc('Policy APIs', '# Policy APIs\n\n## Get Policy\n\nText.\n');
  const r = checkDeterministic('docs/threatprevention/7.4/api/policy.md', {}, md, null);
  assert.ok(r.findings.some(f => f.rule === 'seo:intro-missing'));
  assert.equal(r.pass, true);
});

// check.mjs is the entry point of the pre-commit and Stop hooks; nothing else imports it, so make sure it still parses.
import { spawnSync } from 'node:child_process';

test('the quality scripts parse', () => {
  for (const f of ['quality/check.mjs', 'seo/describe.mjs', 'seo/backfill.mjs', 'seo/refresh-guide.mjs', 'seo/check-canonicals.mjs']) {
    const r = spawnSync(process.execPath, ['--check', new URL(`./${f}`, import.meta.url).pathname], { encoding: 'utf8' });
    assert.equal(r.status, 0, `${f}: ${r.stderr}`);
  }
});

// PR comment (scripts/seo/format-comment.mjs)
import { formatComment, MARKER } from './seo/format-comment.mjs';

const result = (p, findings) => ({ path: p, deterministic: { findings } });

test('formatComment is empty when no page has an seo finding', () => {
  assert.equal(formatComment({ results: [] }), '');
  assert.equal(formatComment(null), '');
  assert.equal(formatComment({ results: [result('docs/a.md', [{ line: 3, rule: 'slop-lexical:delve', message: 'x' }])] }), '');
});

test('formatComment separates must-fix from worth-a-look and keeps only seo findings', () => {
  const md = formatComment({ results: [
    result('docs/a.md', [
      { line: 3, rule: 'seo:description-copies-title', severity: 'error', message: 'The description repeats the title.' },
      { line: 9, rule: 'slop-lexical:delve', message: 'ignore me' },
    ]),
    result('docs/b.md', [{ line: 2, rule: 'seo:duplicate-title', severity: 'warn', message: 'Same title as | another page.' }]),
  ] });
  assert.ok(md.startsWith(MARKER));
  assert.match(md, /2 pages in this PR have SEO findings/);
  assert.match(md, /### Please fix[\s\S]*docs\/a\.md[\s\S]*### Worth a look[\s\S]*docs\/b\.md/);
  assert.ok(!md.includes('ignore me'));
  assert.ok(md.includes('Same title as &#124; another page.'), 'pipes in a message are escaped');
});

test('formatComment omits the must-fix section when nothing blocks, and caps long tables', () => {
  const many = Array.from({ length: 45 }, (_, i) => result(`docs/p${i}.md`, [{ line: 2, rule: 'seo:duplicate-title', severity: 'warn', message: 'dup' }]));
  const md = formatComment({ results: many });
  assert.ok(!md.includes('Please fix'));
  assert.match(md, /and 5 more/);
});

test('formatComment neutralizes mentions, HTML, and a fake marker in page text', () => {
  const md = formatComment({ results: [result('docs/a`b.md', [
    { line: 2, rule: 'seo:title-h1-mismatch', severity: 'warn', message: 'The H1 ("@netwrix/everyone <b>hi</b> <!-- seo-check -->") differs from the title.' },
  ])] });
  assert.ok(!md.includes('@netwrix'), 'no live mention');
  assert.ok(!md.includes('<b>'), 'no raw HTML');
  assert.equal(md.split('<!-- seo-check -->').length - 1, 1, 'only the real marker');
  assert.ok(md.includes('&#64;netwrix/everyone &lt;b&gt;hi&lt;/b&gt;'));
  assert.ok(md.includes('`docs/ab.md`'), 'a backtick in a path cannot break out of the code span');
});

test('versionRoot is null for the KB, so the duplicate-title check never compares KB products', () => {
  assert.equal(versionRoot('docs/kb/auditor/setup/a.md'), null);
  assert.deepEqual(duplicateTitleFindings('docs/kb/auditor/a.md', '---\ntitle: "T"\n---\n', null), []);
});

// Round 2 review fixes
import { bodyH1 } from './quality/lib/seo.mjs';
import { writeFileSync as wf, mkdirSync as md_ } from 'node:fs';

test('the prose fix loop can leave SEO findings out', () => {
  const md = page('title: "Policy APIs"\ndescription: "Policy APIs"');
  assert.equal(checkDeterministic('docs/x/a.md', {}, md, null).pass, false);
  const off = checkDeterministic('docs/x/a.md', {}, md, null, { seo: false });
  assert.equal(off.pass, true);
  assert.ok(!off.findings.some(f => f.rule.startsWith('seo:')));
});

test('bodyH1 skips frontmatter comments and code fences, and keeps a trailing "#" that has no space before it', () => {
  assert.equal(bodyH1('---\n# generated by a tool\ntitle: T\n---\n\n# Real heading\n').text, 'Real heading');
  assert.equal(bodyH1('---\ntitle: T\n---\n```bash\n# not a heading\n```\n# After the fence\n').text, 'After the fence');
  assert.equal(bodyH1('---\ntitle: T\n---\n# Intro to C#\n').text, 'Intro to C#');
  assert.equal(bodyH1('---\ntitle: T\n---\n# Closed heading ##\n').text, 'Closed heading');
  assert.deepEqual(rules(checkSeo('docs/x/a.md', page(`title: "Intro to C#"\ndescription: "${GOOD}"`, '# Intro to C#\n'))), []);
});

test('title-length is advisory, for new pages or an edited title', () => {
  const long = 'A title that keeps going well past the sixty character mark for search';
  const md = page(`title: "${long}"\ndescription: "${GOOD}"`, `# ${long}\n`);
  const f = checkSeo('docs/x/a.md', md, null);
  assert.deepEqual(rules(f), ['seo:title-length']);
  assert.equal(f[0].severity, 'warn');
  assert.deepEqual(checkSeo('docs/x/a.md', md, [[30, 40]]), []); // title not edited
  assert.deepEqual(rules(checkSeo('docs/x/a.md', md, [[2, 2]])), ['seo:title-length']);
});

test('firstParagraph handles nested admonitions', () => {
  const md = doc('T', '# T\n\n::::tip\nHeads up.\n:::note\nInner.\n:::\n::::\n\nThis page covers policies.\n');
  assert.equal(firstParagraph(md).text, 'This page covers policies.');
  assert.equal(firstParagraph(doc('T', '# T\n\nThis page covers policies.\n\n::::tip\nLater.\n::::\n')).text, 'This page covers policies.');
});

test('formatComment neutralizes markdown links, images, and issue references in page text', () => {
  const md = formatComment({ results: [result('docs/a.md', [
    { line: 2, rule: 'seo:title-h1-mismatch', severity: 'warn', message: 'The H1 ("[click](https://evil.example) ![](https://evil.example/p.png) see #123") differs.' },
  ])] });
  assert.ok(!md.includes('[click]'), 'no link text');
  assert.ok(!md.includes('!['), 'no image');
  assert.ok(!md.includes('#123'), 'no issue reference');
  assert.ok(md.includes('&#91;click&#93;'));
});


test('validateProposal rejects a change to a number that mirrors code, and allows added numbers', () => {
  const g = GUIDE_MD.replace('Some prose.', 'Keep it between 70 and 160 characters, and titles to 60.');
  assert.equal(validateProposal(g, g.replace('70 and 160', '50 and 155')).ok, false);
  assert.match(validateProposal(g, g.replace('titles to 60', 'titles to 55')).reason, /number 60/);
  assert.deepEqual(validateProposal(g, g.replace('Keep it', 'Keep it, in 1 sentence,')), { ok: true });
});

test('check-canonicals fails when most KB copies keep their own canonical (the feature is broken)', () => {
  const run = selfCount => {
    const dir = mkdtempSync(join(tmpdir(), 'seo-build-'));
    const page = (rel, canon) => { md_(join(dir, rel), { recursive: true }); wf(join(dir, rel, 'index.html'), `<html><head><link data-rh=true rel=canonical href=http://x.test${canon} /></head></html>`); };
    page('docs/kb/p/a', '/docs/kb/p/a');
    for (let i = 0; i < 20; i++) {
      page(`docs/p/1.0/kb/a${i}`, i < selfCount ? `/docs/p/1.0/kb/a${i}` : '/docs/kb/p/a');
    }
    wf(join(dir, 'sitemap.xml'), '<urlset></urlset>'); wf(join(dir, 'robots.txt'), 'User-agent: *\n');
    return spawnSync(process.execPath, [new URL('./seo/check-canonicals.mjs', import.meta.url).pathname, dir], { encoding: 'utf8' });
  };
  const broken = run(20);
  assert.equal(broken.status, 1);
  assert.match(broken.stdout, /20 of 20 KB copies kept their own canonical/);
  assert.equal(run(2).status, 0); // a couple of declined filenames is normal
});

// Round 3 review fixes
import { isPartial, fenceScanner } from './quality/lib/seo.mjs';
import { repoRel } from './quality/lib/seo-content.mjs';
import { listPages } from './seo/backfill.mjs';

test('versionRoot treats "current" as a version folder, so Identity Manager current does not mix with 6.1 and 7.0', () => {
  assert.equal(versionRoot('docs/identitymanager/current/installation-guide/index.md'), 'docs/identitymanager/current');
  assert.equal(versionRoot('docs/identitymanager/7.0/a/b.md'), 'docs/identitymanager/7.0');
  assert.equal(versionRoot('docs/1secure/admin/a.md'), 'docs/1secure');
});

test('paths are normalized: ./docs and absolute paths resolve like repo-relative ones', () => {
  assert.equal(versionRoot('./docs/auditor/10.9/a.md'), 'docs/auditor/10.9');
  assert.equal(versionRoot(join(process.cwd(), 'docs/auditor/10.9/a.md')), 'docs/auditor/10.9');
  assert.equal(repoRel('./docs/a.md'), 'docs/a.md');
  assert.equal(productFor(join(process.cwd(), 'docs/threatprevention/7.4/a.md'), PRODUCTS_FIXTURE).name, 'Threat Prevention');
});

test('a longer fence is not closed by a shorter one inside it', () => {
  const md = '---\ntitle: T\n---\n````md\n```bash\n# fake heading\n![](/no-alt.webp)\n```\n````\n\n# Real heading\n';
  assert.equal(bodyH1(md).text, 'Real heading');
  assert.ok(!checkSeo('docs/x/a.md', page(`title: Real heading\ndescription: "${GOOD}"`, md.split('---\n').pop())).some(f => f.rule === 'seo:image-alt'));
  const inFence = fenceScanner();
  assert.deepEqual(['~~~~', '~~~', '~~~~', 'text'].map(inFence), [true, true, true, false]);
});

test('a _-prefixed file and anything in _partials/ are partials, nothing else', () => {
  assert.ok(isPartial('docs/identitymanager/7.0/_partials/foo.mdx'));
  assert.ok(isPartial('docs/x/_note.md'));
  assert.ok(!isPartial('docs/x/note.md'));
  // The site's plugins exclude only **/_partials/**, so another _ folder is published and checked.
  assert.ok(!isPartial('docs/x/_other/page.md'));
  assert.deepEqual(checkSeo('docs/identitymanager/7.0/_partials/foo.mdx', page('title: T')), []);
  const base = mkdtempSync(join(tmpdir(), 'seo-part-'));
  mkdirSync(join(base, 'docs/p/1.0/_partials'), { recursive: true });
  writeFileSync(join(base, 'docs/p/1.0/a.md'), '---\ntitle: Same title\n---\n');
  writeFileSync(join(base, 'docs/p/1.0/_partials/b.md'), '---\ntitle: Same title\n---\n');
  assert.deepEqual(duplicateTitleFindings('docs/p/1.0/a.md', '---\ntitle: Same title\n---\n', null, { base }), []);
  assert.deepEqual(listPages(join(base, 'docs/p')).map(f => f.replace(base, '')), ['/docs/p/1.0/a.md']);
});

test('a description wrapped over several lines is read as one', () => {
  const wrapped = page('title: Policy APIs\ndescription: Create, update, and delete Threat Prevention policies with the\n  Policy REST API, including request examples.\nsidebar_position: 3');
  const fm = parseFrontmatter(wrapped).fields;
  assert.equal(fm.description.value, 'Create, update, and delete Threat Prevention policies with the Policy REST API, including request examples.');
  assert.equal(fm.description.line, 3);
  assert.equal(fm.sidebar_position.value, '3');
  assert.deepEqual(rules(checkSeo('docs/x/a.md', wrapped, null)), []);
  assert.equal(parseFrontmatter(page('title: "A quoted\n  title"')).fields.title.value, 'A quoted title');
});

test('--table shows blocking findings before a pile of warnings', () => {
  const dir = mkdtempSync(join(tmpdir(), 'seo-table-'));
  const file = join(dir, 'new.md');
  writeFileSync(file, `---\ntitle: T\n---\n# T\n\nText about T.\n\n${'![](/a.webp)\n\n'.repeat(25)}`);
  const r = spawnSync(process.execPath, [new URL('./quality/check.mjs', import.meta.url).pathname, '--no-model', '--no-lint', '--table', '--file', file], { encoding: 'utf8' });
  assert.equal(r.status, 1);
  const rows = r.stdout.split('\n').filter(l => /^\s+\d+/.test(l));
  assert.match(rows[0], /seo:description-missing/);
  assert.equal(rows.length, 20);
});

// Round 4 review fixes
import { chdir, cwd } from 'node:process';

test('generated API pages are skipped by every SEO check', () => {
  const api = `---\nid: get-x\ntitle: "Get x"\ndescription: "Get x"\napi: eJztWm1vG7kR\nsidebar_class_name: "get api-method"\n---\n\n`;
  assert.deepEqual(checkSeo('docs/x/api/reference/get-x.api.mdx', api, null), []);
  assert.deepEqual(checkSeo('docs/x/api/a.mdx', api, null), [], 'the api: key alone marks it generated');
  assert.deepEqual(checkSeo('docs/x/a.api.mdx', '---\ntitle: T\ndescription: T\n---\n', null), [], 'so does the file name');
  const r = checkDeterministic('docs/x/api/reference/get-x.api.mdx', {}, api, null);
  assert.equal(r.pass, true);
  assert.ok(!r.findings.some(f => f.rule.startsWith('seo:')));
  // A generated page is not part of the title comparison either.
  const base = mkdtempSync(join(tmpdir(), 'seo-gen-'));
  mkdirSync(join(base, 'docs/p/1.0'), { recursive: true });
  writeFileSync(join(base, 'docs/p/1.0/gen.api.mdx'), api.replace('Get x', 'Same title').replace('Get x', 'Same title'));
  writeFileSync(join(base, 'docs/p/1.0/real.md'), '---\ntitle: "Same title"\n---\n');
  assert.deepEqual(duplicateTitleFindings('docs/p/1.0/real.md', '---\ntitle: "Same title"\n---\n', null, { base }), []);
});

test('a description whose text starts on the next line is read, but a list or nested key below a key is not a scalar', () => {
  const below = page('title: Policy APIs\ndescription:\n  Create, update, and delete Threat Prevention policies with the\n  Policy REST API, including request examples.\nsidebar_position: 3');
  assert.equal(parseFrontmatter(below).fields.description.value, 'Create, update, and delete Threat Prevention policies with the Policy REST API, including request examples.');
  assert.deepEqual(rules(checkSeo('docs/x/a.md', below, null)), []);
  const lists = parseFrontmatter(page('title: T\ntags:\n  - one\n  - two\nimage:\n  src: x.png\ndescription: Real text'));
  assert.equal(lists.fields.tags.value, '');
  assert.equal(lists.fields.image.value, '');
  assert.equal(lists.fields.description.value, 'Real text');
});

test('image alt: multi-line <img>, alt={...}, and a "![](" inside inline code', () => {
  const body = (b) => page(`title: T\ndescription: "${GOOD}"`, `# T\n\n${b}\n`);
  const flagged = b => checkSeo('docs/x/a.md', body(b), null).filter(f => f.rule === 'seo:image-alt');
  assert.equal(flagged('<img\n  src="/a.webp"\n/>').length, 1, 'a tag spanning lines with no alt');
  assert.equal(flagged("<img src={useBaseUrl('/a.png')} alt={'Diagram'} />").length, 0, 'alt={...} counts');
  assert.equal(flagged('<img src="/a.webp" alt="A diagram" />').length, 0);
  assert.equal(flagged('<img src="/a.webp" alt="" />').length, 1, 'empty alt');
  assert.equal(flagged('Write `![](url)` for an image with no alt.').length, 0, 'inline code is a sample');
  assert.equal(flagged('![](/a.webp)').length, 1);
  // The line number points at the tag, not the file start.
  assert.equal(flagged('text\n\n<img\n  src="/a.webp"\n/>')[0].line, 9);
});

test('isPartial is judged on the repo-relative path, so a checkout under a _-named folder is not all partials', () => {
  const root = mkdtempSync(join(tmpdir(), 'seo-cwd-'));
  const underscored = join(root, '_work');
  mkdirSync(underscored, { recursive: true });
  const before = cwd();
  try {
    chdir(underscored);
    assert.equal(isPartial(join(underscored, 'docs/x/new.md')), false);
    assert.equal(isPartial('./docs/x/new.md'), false);
    assert.equal(isPartial(join(underscored, 'docs/x/_partials/n.md')), true);
  } finally {
    chdir(before);
  }
});

test('the title index reads a long frontmatter block, so such pages are compared too', () => {
  const base = mkdtempSync(join(tmpdir(), 'seo-long-'));
  mkdirSync(join(base, 'docs/p/1.0'), { recursive: true });
  const fm = `---\ntitle: "Long frontmatter page"\nkeywords:\n${'  - keyword number one two three\n'.repeat(400)}---\n`;
  assert.ok(fm.length > 4096);
  writeFileSync(join(base, 'docs/p/1.0/long.md'), fm);
  const f = duplicateTitleFindings('docs/p/1.0/new.md', '---\ntitle: "Long frontmatter page"\n---\n', null, { base });
  assert.deepEqual(f.map(x => x.rule), ['seo:duplicate-title']);
});

test('format-comment exits 2 on unreadable input, so a crashed check is not read as "no findings"', () => {
  const script = new URL('./seo/format-comment.mjs', import.meta.url).pathname;
  const missing = spawnSync(process.execPath, [script, '/nonexistent/seo.json'], { encoding: 'utf8' });
  assert.equal(missing.status, 2);
  assert.equal(missing.stdout, '');
  const dir = mkdtempSync(join(tmpdir(), 'seo-fc-'));
  writeFileSync(join(dir, 'empty.json'), '');
  assert.equal(spawnSync(process.execPath, [script, join(dir, 'empty.json')], { encoding: 'utf8' }).status, 2);
  writeFileSync(join(dir, 'clean.json'), JSON.stringify({ pass: true, results: [] }));
  const clean = spawnSync(process.execPath, [script, join(dir, 'clean.json')], { encoding: 'utf8' });
  assert.equal(clean.status, 0);
  assert.equal(clean.stdout, '');
});

// Round 5 minor fixes
import { symlinkSync } from 'node:fs';

test('a dangling symlink in a version folder does not abort the duplicate-title check', () => {
  const base = mkdtempSync(join(tmpdir(), 'seo-link-'));
  mkdirSync(join(base, 'docs/p/1.0'), { recursive: true });
  symlinkSync(join(base, 'does-not-exist.md'), join(base, 'docs/p/1.0/dangling.md'));
  writeFileSync(join(base, 'docs/p/1.0/real.md'), '---\ntitle: "Same title"\n---\n');
  const f = duplicateTitleFindings('docs/p/1.0/new.md', '---\ntitle: "Same title"\n---\n', null, { base });
  assert.deepEqual(f.map(x => x.rule), ['seo:duplicate-title']);
});

test('description text below the key is the value even when it starts like a key ("Note: ...")', () => {
  const md = page('title: T\ndescription:\n  Note: this page explains how to configure the agent to collect events from domain controllers.\nsidebar_position: 2');
  const fm = parseFrontmatter(md).fields;
  assert.match(fm.description.value, /^Note: this page explains/);
  assert.equal(fm.sidebar_position.value, '2');
  assert.deepEqual(rules(checkSeo('docs/x/a.md', md, null)).filter(r => r === 'seo:description-missing'), []);
});

test('an <img> alt with a ">" inside the quotes is one attribute', () => {
  const body = b => page(`title: T\ndescription: "${GOOD}"`, `# T\n\n${b}\n`);
  assert.equal(checkSeo('docs/x/a.md', body('<img src="/a.webp" alt="Setup > Advanced" />'), null).filter(f => f.rule === 'seo:image-alt').length, 0);
});

test('a multi-line comment before the first paragraph is not the paragraph', () => {
  const md = doc('T', '# T\n\n{/* TODO: describe this page\n   and its limits */}\n\nThis page covers policies.\n');
  assert.equal(firstParagraph(md).text, 'This page covers policies.');
  const html = doc('T', '# T\n\n<!-- a note\nfor writers -->\n\nThis page covers policies.\n');
  assert.equal(firstParagraph(html).text, 'This page covers policies.');
});

test('check-canonicals accepts a closed (non-production) build that has no sitemap, but not an open one', () => {
  const run = robots => {
    const dir = mkdtempSync(join(tmpdir(), 'seo-closed-'));
    md_(join(dir, 'docs/kb/p/a'), { recursive: true });
    wf(join(dir, 'docs/kb/p/a/index.html'), '<html></html>');
    wf(join(dir, 'robots.txt'), robots); // and no sitemap.xml
    return spawnSync(process.execPath, [new URL('./seo/check-canonicals.mjs', import.meta.url).pathname, dir], { encoding: 'utf8' });
  };
  assert.equal(run('User-agent: *\nDisallow: /\n').status, 0);
  const open = run('User-agent: *\nAllow: /\n\nSitemap: https://docs.netwrix.com/sitemap.xml\n');
  assert.equal(open.status, 1);
  assert.match(open.stdout, /sitemap\.xml is missing/);
});

// CodeQL findings on the PR
test('formatComment escapes a backslash so "\\|" cannot cancel the escape and split a table cell', () => {
  const md = formatComment({ results: [result('docs/a.md', [{ line: 2, rule: 'seo:title-h1-mismatch', severity: 'warn', message: 'The H1 ("a\\|b | c") differs.' }])] });
  assert.ok(md.includes('a&#92;&#124;b &#124; c'));
  const row = md.split('\n').find(l => l.includes('title-h1-mismatch'));
  assert.equal(row.split('|').length, 5, 'one row, three cells: nothing in the page text added a column');
});

test('htmlToText decodes entities once: "&amp;lt;" stays "&lt;"', () => {
  assert.equal(htmlToText('<p>a &amp;lt; b &amp; c &lt; d</p>'), 'a &lt; b & c < d');
});

test('firstParagraph skips comments that end with "--!>" and one-line comments, as plain strings', () => {
  assert.equal(firstParagraph(doc('T', '# T\n\n<!-- note --!>\n\nThis page covers policies.\n')).text, 'This page covers policies.');
  assert.equal(firstParagraph(doc('T', '# T\n\n<!-- a\nmulti-line note --!>\n\nThis page covers policies.\n')).text, 'This page covers policies.');
  assert.equal(firstParagraph(doc('T', '# T\n\n{/* one line */}\n\nThis page covers policies.\n')).text, 'This page covers policies.');
  assert.equal(firstParagraph(doc('T', '# T\n\n<b>Bold</b> opening text.\n')).text, '<b>Bold</b> opening text.');
});

// refresh-guide applies exactly what was reviewed
import { applyProposal, guideHash } from './seo/refresh-guide.mjs';

test('applyProposal writes the saved proposal, but only for the exact guide it was made for', () => {
  const revised = GUIDE_MD.replace('Some prose.', 'Better prose.');
  const proposal = { version: 1, originalHash: guideHash(GUIDE_MD), revisedGuide: revised };
  assert.equal(applyProposal(GUIDE_MD, proposal, '2027-02-03'), revised.replace('last_reviewed: 2026-11-30', 'last_reviewed: 2027-02-03'));
  // The guide changed after the proposal was made.
  assert.throws(() => applyProposal(GUIDE_MD.replace('Some prose.', 'Edited since.'), proposal, '2027-02-03'), /changed since this proposal/);
  // Not one of our files, or one that no longer passes validation.
  assert.throws(() => applyProposal(GUIDE_MD, { revisedGuide: revised }, '2027-02-03'), /not a proposal file/);
  assert.throws(() => applyProposal(GUIDE_MD, { ...proposal, revisedGuide: GUIDE_MD.replace('no description', 'nothing') }, '2027-02-03'), /rule table/);
});

test('refresh-guide --apply needs a proposal file and never calls a model', () => {
  const script = new URL('./seo/refresh-guide.mjs', import.meta.url).pathname;
  const bare = spawnSync(process.execPath, [script, '--apply'], { encoding: 'utf8' });
  assert.equal(bare.status, 2);
  assert.match(bare.stderr, /Usage: .*--apply <proposal\.json>/);
  const missing = spawnSync(process.execPath, [script, '--apply', '/nonexistent/proposal.json'], { encoding: 'utf8' });
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /Not applied/);
});

// The script owns the list of pages it fetches
import { SOURCE_URLS, allowedSource } from './seo/refresh-guide.mjs';
import { readFileSync } from 'node:fs';

test('allowedSource returns only the script\'s own URLs, never a look-alike from the guide', () => {
  assert.equal(allowedSource('https://docusaurus.io/docs/seo'), 'https://docusaurus.io/docs/seo');
  for (const bad of [
    'http://docusaurus.io/docs/seo', // not https
    'https://docusaurus.io/docs/seo/', // a different URL
    'https://docusaurus.io.evil.example/docs/seo',
    'https://evil.example/?u=https://docusaurus.io/docs/seo',
    'https://developers.google.com/search/docs/other',
    'http://169.254.169.254/latest/meta-data/',
    '',
  ]) assert.equal(allowedSource(bad), undefined, bad);
});

test('every source the SEO guide lists is one the script will fetch, and vice versa', () => {
  const guide = readFileSync(new URL('../.claude/references/seo-guide.md', import.meta.url), 'utf8');
  const listed = guideSources(guide);
  assert.deepEqual(listed.filter(u => !allowedSource(u)), [], 'a guide source the script would refuse');
  assert.deepEqual(SOURCE_URLS.filter(u => !listed.includes(u)), [], 'a script URL the guide does not list');
});

// Backfill scope and usage reporting
import { needsDescription, BACKFILL_RULES, usage } from './seo/describe.mjs';

test('a backfill replaces a missing or title-copy description, but not an authored one that is only a little too long or short', () => {
  const copy = page('title: "Policy APIs"\ndescription: "Policy APIs"');
  const none = page('title: "Policy APIs"');
  const longText = 'Install the agent without the MSI by preparing a database, extracting the files, creating an application pool, editing the settings file, and starting the service.';
  assert.ok(longText.length > 160, `fixture must be over the limit, is ${longText.length}`);
  const longButReal = page(`title: "Install the agent"\ndescription: "${longText}"`);
  const shortButReal = page('title: "Upgrade the agent"\ndescription: "Upgrade the agent to a newer version."');
  for (const md of [copy, none]) assert.equal(needsDescription('docs/x/a.md', md, BACKFILL_RULES), true);
  for (const md of [longButReal, shortButReal]) {
    assert.equal(needsDescription('docs/x/a.md', md, BACKFILL_RULES), false, 'authored text is left alone by the backfill');
    assert.equal(needsDescription('docs/x/a.md', md), true, 'but a writer fixing one page still gets the length finding');
  }
});


// Backfill retries and skips
import { describePage } from './seo/describe.mjs';


test('a page with no frontmatter is skipped without a model call', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'seo-nofm-'));
  const file = join(dir, 'page.md');
  writeFileSync(file, '# A page\n\nNo frontmatter here.\n');
  const client = { messages: { create: async () => { throw new Error('the model must not be called'); } } };
  const r = await describePage(file, { client });
  assert.equal(r.status, 'skipped');
  assert.match(r.reason, /no frontmatter/);
});

// Unreadable model replies, and the product name


// Vale inside the drafting loop


// Grounding: every claim must be on the page (replaces the yes/no verifier)
import { readableText, pageText, present, checkableTerms, termsNotInPage, checkGrounding, auditDescription } from './seo/describe.mjs';

const FACT_BODY = '# Policy APIs\n\nYou can create, update, and delete policies with the Policy REST API. Each call accepts request examples.\n';
const FACT_PAGE = page('title: "Policy APIs"\ndescription: "Policy APIs"', FACT_BODY);
const FACT_DESC = 'Create, update, and delete policies with the Policy REST API, including request examples.';
const EV_OK = { claims: [
  { claim: 'create, update, and delete policies', quote: 'You can create, update, and delete policies with the Policy REST API' },
  { claim: 'request examples', quote: 'Each call accepts request examples.' },
] };
const textReply = t => ({ content: [{ type: 'text', text: JSON.stringify(t) }], usage: { input_tokens: 10, output_tokens: 5 } });
const clientOf = replies => { const c = { seen: [], messages: { create: async p => { c.seen.push(p); return typeof replies[0] === 'string' ? { content: [{ type: 'text', text: replies.shift() }] } : textReply(replies.shift()); } } }; return c; };

test('readableText and pageText drop markdown marks and compare case-insensitively', () => {
  assert.equal(readableText('See **bold** and [a link](https://x.test/y) and `code`.\n\n# Heading'), 'See bold and a link and code . Heading');
  assert.ok(pageText(FACT_PAGE).includes('policy apis you can create'));
});

test('present: numbers and short terms match whole words, longer terms match a stem', () => {
  const t = 'configure the user id and 32-bit policies for valid users on 15 servers';
  assert.equal(present('ID', t), true);
  assert.equal(present('ID', 'a valid user'), false, '"id" inside "valid" is not the term');
  assert.equal(present('15', t), true);
  assert.equal(present('1', t), false);
  assert.equal(present('Policy', t), true, 'policy / policies');
  assert.equal(present('WMI', t), false);
});

test('checkableTerms picks numbers, acronyms, identifiers, mid-sentence names, and parts of hyphenated words', () => {
  assert.deepEqual(checkableTerms('Use Get-SIPolicy with Azure AD to list 15 servers and set per-user, AI-powered rules.').sort(),
    ['15', 'AD', 'AI', 'Azure', 'Get', 'SIPolicy', 'per', 'powered', 'user'].sort());
  assert.deepEqual(checkableTerms('Learn how to find policies'), [], 'plain lowercase words and the first word are not checked');
});

test('termsNotInPage catches a protocol, an adjective, and a number the page never states', () => {
  const page = pageText(page_('Ports', 'The agent uses LDAP, Kerberos, SMB, and DNS. It supports a Navigator for questions in 14 languages.'));
  assert.deepEqual(termsNotInPage('Find the ports for LDAP, Kerberos, SMB, and DNS.', page), []);
  assert.deepEqual(termsNotInPage('Find the ports for LDAP, Kerberos, SMB, WMI, and DNS.', page), ['WMI']);
  assert.deepEqual(termsNotInPage('Ask the AI-powered Navigator questions.', page), ['AI', 'powered']);
  assert.deepEqual(termsNotInPage('Answers in 15 languages.', page), ['15']);
  assert.deepEqual(termsNotInPage('Set up Strongpoint for Salesforce.', page, 'Strongpoint for Salesforce'), [], "the product's own name is allowed");
});
function page_(title, body) { return `---\ntitle: "${title}"\ndescription: "${title}"\n---\n# ${title}\n\n${body}\n`; }

test('checkGrounding passes only when each claim has a real quote that mentions its own terms', async () => {
  const text = pageText(FACT_PAGE);
  const args = { description: FACT_DESC, title: 'Policy APIs', readable: readableText(FACT_BODY), text, product: undefined };
  assert.equal((await checkGrounding({ ...args, client: clientOf([EV_OK]) })).ok, true);

  // A claim with no quote.
  const none = await checkGrounding({ ...args, client: clientOf([{ claims: [{ claim: 'create policies', quote: null }] }]) });
  assert.equal(none.ok, false); assert.match(none.reason, /no matching text on the page/);
  // A quote the page does not contain (invented).
  const invented = await checkGrounding({ ...args, client: clientOf([{ claims: [{ claim: 'delete policies', quote: 'Policies can be deleted in bulk by an administrator' }] }]) });
  assert.equal(invented.ok, false); assert.match(invented.reason, /no matching text/);
  // A real quote, but about something else: it lacks the claim's own term.
  const wrongTopic = await checkGrounding({ ...args, description: 'Delete policies over the REST API in 15 languages.', client: clientOf([{ claims: [{ claim: 'in 15 languages', quote: 'Each call accepts request examples.' }] }]) });
  assert.equal(wrongTopic.ok, false);
  assert.match(wrongTopic.reason, /not on the page: 15|does not mention 15/);
  // Too-short quotes and an empty claim list do not count.
  assert.equal((await checkGrounding({ ...args, client: clientOf([{ claims: [{ claim: 'x', quote: 'api' }] }]) })).ok, false);
  assert.equal((await checkGrounding({ ...args, client: clientOf([{ claims: [] }]) })).ok, false);
});

test('checkGrounding rejects a term that is not on the page before it spends a model call', async () => {
  const client = clientOf([]);
  const r = await checkGrounding({ description: 'Create policies with the SOAP API.', title: 'Policy APIs', readable: readableText(FACT_BODY), text: pageText(FACT_PAGE), client });
  assert.equal(r.ok, false);
  assert.match(r.reason, /these terms are not on the page: SOAP/);
  assert.equal(client.seen.length, 0, 'no model call');
});

test('a quote may differ from the page only in markdown, case, and spacing', async () => {
  const md = page_('Ports', 'The **Netwrix Cloud Agent** needs [LDAP](https://x.test) on port 389.');
  const r = await checkGrounding({ description: 'Find the LDAP port the agent needs.', title: 'Ports', readable: readableText(md), text: pageText(md), client: clientOf([{ claims: [{ claim: 'LDAP port', quote: 'needs LDAP on port 389' }] }]) });
  assert.equal(r.ok, true);
});

test('proposeDescription accepts a draft whose claims are all backed by quotes', async () => {
  const client = clientOf([{ description: FACT_DESC }, EV_OK]);
  const r = await proposeDescription('docs/x/a.md', FACT_PAGE, { client, valeFn: () => ({ status: 'missing', findings: [] }) });
  assert.deepEqual(r, { ok: true, description: FACT_DESC });
  assert.match(client.seen[1].system, /quote.*EXACTLY/s);
  assert.match(client.seen[1].system, /null/);
});

test('proposeDescription sends a fabricated draft back with the reason, and gives up after three tries', async () => {
  const fabricated = 'Create, update, and delete policies with the Policy REST API over SOAP and WMI.';
  const client = clientOf([{ description: fabricated }, { description: fabricated }, { description: fabricated }]);
  const r = await proposeDescription('docs/x/a.md', FACT_PAGE, { client, valeFn: () => ({ status: 'missing', findings: [] }) });
  assert.equal(r.ok, false);
  assert.match(r.reason, /these terms are not on the page: .*SOAP/);
  assert.match(client.seen[1].messages[0].content, /rejected: these terms are not on the page/);
  assert.match(client.seen[1].messages[0].content, /drops everything the page does not state/);
  assert.equal(client.seen.length, 3, 'three drafts, no verifier call for any of them');
});

test('proposeDescription retries a draft that copies the title, then fixes an unsupported claim', async () => {
  const unsupported = { claims: [{ claim: 'request examples', quote: null }] };
  const client = clientOf([{ description: 'Policy APIs' }, { description: FACT_DESC }, unsupported, { description: FACT_DESC }, EV_OK]);
  const r = await proposeDescription('docs/x/a.md', FACT_PAGE, { client, valeFn: () => ({ status: 'missing', findings: [] }) });
  assert.deepEqual(r, { ok: true, description: FACT_DESC });
  assert.match(client.seen[3].messages[0].content, /rejected: claims the page does not back up/);
});

test('proposeDescription writes one line, counts usage, and tolerates an empty or cut-off reply', async () => {
  const before = { ...usage };
  const client = clientOf(['', { description: FACT_DESC.replace(' with ', ' with\n') }, '{"claims": [{"cla', { description: FACT_DESC }, EV_OK]);
  const r = await proposeDescription('docs/x/a.md', FACT_PAGE, { client, valeFn: () => ({ status: 'missing', findings: [] }) });
  assert.deepEqual(r, { ok: true, description: FACT_DESC });
  assert.match(client.seen[3].messages[0].content, /rejected: the verifier reply was empty or cut off/);
  assert.ok(usage.calls - before.calls >= 4);
  assert.ok(usage.input > before.input, 'tokens are counted when the client reports them');
});

test('a Vale finding sends the draft back before any grounding call; no Vale means no style gate', async () => {
  const noOxford = 'Create, update and delete policies with the Policy REST API, including request examples.';
  const asked = [];
  const valeFn = (md, ranges) => { asked.push(ranges); return md.includes('update and delete') ? { status: 'ok', findings: [{ line: ranges[0][0], rule: 'vale:Netwrix.OxfordComma', message: "'update and' appears to be missing an Oxford comma." }] } : { status: 'ok', findings: [] }; };
  const client = clientOf([{ description: noOxford }, { description: FACT_DESC }, EV_OK]);
  const r = await proposeDescription('docs/x/a.md', FACT_PAGE, { client, valeFn });
  assert.deepEqual(r, { ok: true, description: FACT_DESC });
  assert.deepEqual(asked[0], [[3, 3]], 'Vale looks only at the description line');
  assert.match(client.seen[1].messages[0].content, /rejected: style rule Netwrix\.OxfordComma/);
  const client2 = clientOf([{ description: noOxford }, EV_OK]);
  assert.equal((await proposeDescription('docs/x/a.md', FACT_PAGE, { client: client2, valeFn: () => ({ status: 'missing', findings: [] }) })).ok, true);
});

test('auditDescription checks an existing description against its page without writing anything', async () => {
  const good = await auditDescription(FACT_PAGE, FACT_DESC, { client: clientOf([EV_OK]) });
  assert.equal(good.ok, true);
  const bad = await auditDescription(FACT_PAGE, 'Create policies with the Policy REST API and WMI filters.', { client: clientOf([]) });
  assert.equal(bad.ok, false);
  assert.match(bad.reason, /WMI/);
});

test('setDescription refuses a page whose frontmatter has a differently capitalized Description key, instead of adding a second one', () => {
  const page = `---\nTitle: "Update"\nDescription: "Update"\nSidebar_position: 10\n---\n\n# Update\n`;
  assert.throws(() => setDescription(page, GOOD), /"Description" with different capitalization/);
  assert.throws(() => setDescription(page.replace('Description:', 'DESCRIPTION:'), GOOD), /"DESCRIPTION" with different capitalization/);
  // A lowercase key beside a capitalized one is still replaced in place, and a plain page is unaffected.
  const both = `---\ntitle: T\ndescription: "Old"\nDescription: "x"\n---\n`;
  assert.match(setDescription(both, GOOD), /^description: "Create, update/m);
  assert.match(setDescription('---\ntitle: T\n---\n', GOOD), /description:/);
});
