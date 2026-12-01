import {readFileSync} from 'fs';
import {dirname, join, resolve, relative, sep} from 'path';
import {replaceDocVariables, variablesForDoc} from '../config/docVariables.js';

/**
 * Turns a doc's source file into the Markdown the site publishes under /md-source/, so
 * readers and AI tools get the text the page shows:
 *  - {{variables}} are replaced, as the build does for the rendered page;
 *  - partials (`import X from '.../_partials/x.mdx'` used as `<X />`) are inlined;
 *  - frontmatter (title, description, keywords) stays, and partial frontmatter is dropped.
 * Other imports and components are left as written.
 */

const FRONTMATTER = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/;
const IMPORT = /^import\s+([A-Za-z_]\w*)\s+from\s+['"]([^'"\n]+\.mdx?)['"];?\s*$/;
const FENCE = /^\s*(```|~~~)/;
const MAX_DEPTH = 5;

function resolveImport(spec, fromFile, siteDir) {
  if (spec.startsWith('@site/')) return join(siteDir, spec.slice('@site/'.length));
  if (spec.startsWith('.')) return resolve(dirname(fromFile), spec);
  return null;
}

function isPartial(file) {
  return file.split(sep).includes('_partials');
}

function render(content, filePath, siteDir, depth, seen) {
  const variables = variablesForDoc(filePath);
  if (variables) content = replaceDocVariables(content, variables, relative(siteDir, filePath));

  const lines = content.split('\n');
  const partials = new Map(); // component name -> absolute file
  let inFence = false;

  // Pass 1: find partial imports outside code fences and drop their import lines.
  const kept = [];
  for (const line of lines) {
    if (FENCE.test(line)) inFence = !inFence;
    const match = !inFence && IMPORT.exec(line.trim());
    if (match) {
      const file = resolveImport(match[2], filePath, siteDir);
      if (file && isPartial(file)) {
        partials.set(match[1], file);
        continue;
      }
    }
    kept.push(line);
  }
  if (partials.size === 0) return kept.join('\n');

  // Pass 2: replace a whole-line <Name /> with the partial's text.
  inFence = false;
  const out = kept.map((line) => {
    if (FENCE.test(line)) inFence = !inFence;
    if (inFence) return line;
    const match = /^\s*<([A-Za-z_]\w*)\s*\/>\s*$/.exec(line) || /^\s*<([A-Za-z_]\w*)>\s*<\/\1>\s*$/.exec(line);
    const file = match && partials.get(match[1]);
    if (!file || depth >= MAX_DEPTH || seen.has(file)) return line;
    let partial;
    try {
      partial = readFileSync(file, 'utf8');
    } catch {
      return line;
    }
    partial = partial.replace(FRONTMATTER, '').trim();
    return render(partial, file, siteDir, depth + 1, new Set([...seen, file]));
  });
  return out.join('\n');
}

/** Rendered Markdown for the doc at `filePath` (absolute), whose text is `content`. */
export function renderMarkdownSource(content, filePath, siteDir) {
  return render(content, filePath, siteDir, 0, new Set([filePath]));
}
