import {cpSync, existsSync, statSync} from 'fs';
import {join, relative, sep} from 'path';
import {getActiveProducts} from '../config/products.js';
import {MD_SOURCE_BASE} from '../utils/markdownSource.js';

// Copied KB articles (docs/<product>[/<version>]/kb) are gitignored duplicates of docs/kb.
const COPIED_KB = /^[^/]+\/(?:[^/]+\/)?kb(?:\/|$)/;
const SKIP_NAMES = new Set(['CLAUDE.md', '_partials', 'docs-staging']);
// Generated OpenAPI pages have no edit link, so nothing points at their source.
const GENERATED_API = /\.(?:api|tag|info|schema)\.mdx$/;

/** Whether a path under docs/ is a Markdown source the site serves. */
export function isServedSource(relPath, isDirectory) {
  const posix = relPath.split(sep).join('/');
  if (posix.split('/').some((part) => SKIP_NAMES.has(part))) return false;
  if (posix !== 'kb' && !posix.startsWith('kb/') && COPIED_KB.test(posix)) return false;
  if (GENERATED_API.test(posix)) return false;
  return isDirectory || /\.mdx?$/.test(posix);
}

/**
 * Serves each doc's Markdown source from the site itself at /md-source/<path under docs/>,
 * so the Rendered/Markdown toggle and crawlers read the same version of the page the site
 * renders: dev server, preview and production. Nothing is stale and nothing 404s on a new page.
 */
export default function markdownSourcePlugin(context) {
  const docsDir = join(context.siteDir, 'docs');
  return {
    name: 'markdown-source',
    configureWebpack() {
      return {devServer: {static: [{directory: docsDir, publicPath: MD_SOURCE_BASE, watch: false, serveIndex: false}]}};
    },
    async postBuild({outDir}) {
      // Copy only what the site renders: the active products (which leaves out devOnly
      // products on production) and the KB. Nothing else under docs/ is published.
      const dirs = [...getActiveProducts().map((p) => relative(docsDir, join(context.siteDir, p.path))), 'kb'];
      for (const sub of dirs) {
        const src = join(docsDir, sub);
        if (!existsSync(src)) continue;
        cpSync(src, join(outDir, MD_SOURCE_BASE, sub), {
          recursive: true,
          filter: (path) => {
            const rel = relative(docsDir, path);
            return rel === '' || isServedSource(rel, statSync(path).isDirectory());
          },
        });
      }
    },
  };
}
