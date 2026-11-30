import {cpSync, existsSync, statSync} from 'fs';
import {join, relative, sep} from 'path';
import {getActiveProducts, getTargetProductId} from '../config/products.js';
import {MD_SOURCE_BASE} from '../utils/markdownSource.js';

// Copied KB articles (docs/<product>[/<version>]/kb) are gitignored duplicates of docs/kb.
const COPIED_KB = /^[^/]+\/(?:[^/]+\/)?kb(?:\/|$)/;
const SKIP_NAMES = new Set(['CLAUDE.md', '_partials', 'docs-staging']);

/** Whether a path under docs/ is a Markdown source the site serves. */
export function isServedSource(relPath, isDirectory) {
  const posix = relPath.split(sep).join('/');
  if (posix.split('/').some((part) => SKIP_NAMES.has(part))) return false;
  if (posix !== 'kb' && !posix.startsWith('kb/') && COPIED_KB.test(posix)) return false;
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
      return {devServer: {static: [{directory: docsDir, publicPath: MD_SOURCE_BASE, watch: false}]}};
    },
    async postBuild({outDir}) {
      // A DOCS_PRODUCT build only renders that product and the KB, so only copy those.
      const scoped = getTargetProductId()
        ? [...getActiveProducts().map((p) => relative(docsDir, join(context.siteDir, p.path))), 'kb']
        : [''];
      for (const sub of scoped) {
        const src = join(docsDir, sub);
        if (!existsSync(src)) continue;
        cpSync(src, join(outDir, MD_SOURCE_BASE, sub), {
          recursive: true,
          filter: (path) => {
            const rel = relative(docsDir, path);
            if (rel === '') return true;
            return isServedSource(rel, statSync(path).isDirectory());
          },
        });
      }
    },
  };
}
