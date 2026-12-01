import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {renderMarkdownSource} from './renderMarkdownSource.js';

const siteDir = mkdtempSync(join(tmpdir(), 'md-render-'));
mkdirSync(join(siteDir, 'docs/p/_partials'), {recursive: true});
writeFileSync(join(siteDir, 'docs/p/_partials/a.mdx'), "---\ntitle: Partial\n---\nPartial A text.\n\nimport B from '@site/docs/p/_partials/b.mdx';\n<B />\n");
writeFileSync(join(siteDir, 'docs/p/_partials/b.mdx'), 'Partial B text.\n');
writeFileSync(join(siteDir, 'docs/p/_partials/loop.mdx'), "import L from '@site/docs/p/_partials/loop.mdx';\n<L />\n");
const page = join(siteDir, 'docs/p/page.md');
const render = (content) => renderMarkdownSource(content, page, siteDir);

test('inlines a partial, resolves nested ones, and drops the import', () => {
  const out = render("---\ntitle: T\ndescription: D\n---\nimport A from '@site/docs/p/_partials/a.mdx';\n\n# Heading\n\n<A />\n\nAfter.\n");
  assert.match(out, /^---\ntitle: T\ndescription: D\n---/);
  assert.match(out, /Partial A text\.\n\nPartial B text\./);
  assert.doesNotMatch(out, /import|<A|<B|title: Partial/);
  assert.match(out, /After\./);
});

test('leaves code fences, non-partial imports and inline usage alone', () => {
  const src = "import X from './x.mdx';\nimport {Y} from '@site/src/y';\n\n```\nimport A from '@site/docs/p/_partials/a.mdx';\n<A />\n```\n\nText <A /> inline.\n";
  assert.equal(render(src), src);
});

test('a partial that imports itself does not loop', () => {
  const out = render("import L from '@site/docs/p/_partials/loop.mdx';\n<L />\n");
  assert.match(out, /<L \/>/);
});

test('a missing partial is left as written', () => {
  const src = "import M from '@site/docs/p/_partials/missing.mdx';\n<M />\n";
  assert.equal(render(src).trim(), '<M />');
});

test('replaces doc variables on pages that define them', () => {
  // variablesForDoc is relative to the real site dir, so use a path inside it.
  const real = new URL('../../docs/accessanalyzer/26.1/x.md', import.meta.url).pathname;
  const out = renderMarkdownSource('Version {{appVersion}}', real, new URL('../..', import.meta.url).pathname);
  assert.doesNotMatch(out, /\{\{/);
});
