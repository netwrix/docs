import {PRODUCTS, getKbFolderName} from '../config/products.js';

const EDIT_PREFIX = 'https://github.com/netwrix/docs/tree/main/';

/** URL path under which the site serves the Markdown sources (see src/plugins/markdownSource.js). */
export const MD_SOURCE_BASE = '/md-source';

/**
 * KB articles live in docs/kb/<folder>/ and are copied into each product's version folder
 * at build time. The copies are gitignored, so they are not published; the originals are.
 * Maps a copied path (docs/<product>[/<version>]/kb/<rest>) back to its original.
 */
function toKbOriginal(repoPath, products) {
  for (const product of products) {
    const base = product.path;
    for (const version of product.versions) {
      const prefix =
        version.version === 'current' ? `${base}/kb/` : `${base}/${version.version}/kb/`;
      if (repoPath.startsWith(prefix)) {
        const source = version.kbSource || `docs/kb/${getKbFolderName(product.id)}`;
        return `${source}/${repoPath.slice(prefix.length)}`;
      }
    }
  }
  return repoPath;
}

/**
 * Repo path of a doc's Markdown source (for example docs/alpha/3.1/a.md), from the editUrl
 * Docusaurus computes for it. Returns null when there is no usable GitHub source
 * (no editUrl, or a custom edit link).
 */
export function markdownRepoPath(editUrl, products = PRODUCTS) {
  if (typeof editUrl !== 'string' || !editUrl.startsWith(EDIT_PREFIX)) return null;
  const repoPath = editUrl.slice(EDIT_PREFIX.length);
  if (!/^docs\/.+\.mdx?$/.test(repoPath)) return null;
  return toKbOriginal(repoPath, products);
}

/** Site-relative URL of a doc's Markdown source, for example /md-source/alpha/3.1/a.md. */
export function markdownSourcePath(editUrl, products = PRODUCTS) {
  const repoPath = markdownRepoPath(editUrl, products);
  return repoPath ? `${MD_SOURCE_BASE}/${repoPath.slice('docs/'.length)}` : null;
}
