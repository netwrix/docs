import {existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync} from 'fs';
import {createRequire} from 'module';
import {dirname, join, relative, resolve, sep} from 'path';
import {getActiveProducts} from '../config/products.js';
import {MD_SOURCE_BASE} from '../utils/markdownSource.js';
import {renderMarkdownSource} from '../utils/renderMarkdownSource.js';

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

/** Yields the served Markdown files under `dir` (absolute paths). */
function* servedFiles(docsDir, dir) {
  for (const entry of readdirSync(dir, {withFileTypes: true})) {
    const path = join(dir, entry.name);
    if (!isServedSource(relative(docsDir, path), entry.isDirectory())) continue;
    if (entry.isDirectory()) yield* servedFiles(docsDir, path);
    else yield path;
  }
}

/** The dev server's own source-map middleware, which setupMiddlewares below would replace. */
function loadEvalSourceMapMiddleware() {
  try {
    const mod = createRequire(import.meta.url)('@docusaurus/core/lib/commands/utils/legacy/evalSourceMapMiddleware');
    return mod.default ?? mod;
  } catch {
    return null; // only affects the error overlay's source lookup
  }
}

/**
 * Serves each doc's Markdown source from the site itself at /md-source/<path under docs/>,
 * so the Page/Markdown toggle and AI tools read the same version of the page the site
 * renders: dev server, preview and production. Nothing is stale and nothing 404s on a new page.
 * Partials are inlined and doc variables replaced (see renderMarkdownSource).
 */
export default function markdownSourcePlugin(context) {
  const docsDir = join(context.siteDir, 'docs');
  const render = (file) => renderMarkdownSource(readFileSync(file, 'utf8'), file, context.siteDir);

  return {
    name: 'markdown-source',
    configureWebpack() {
      const evalSourceMap = loadEvalSourceMapMiddleware();
      return {
        devServer: {
          setupMiddlewares(middlewares, devServer) {
            if (evalSourceMap) middlewares.unshift(evalSourceMap(devServer));
            middlewares.unshift((req, res, next) => {
              const url = (req.url || '').split('?')[0];
              if (!url.startsWith(`${MD_SOURCE_BASE}/`)) return next();
              let file;
              try {
                file = resolve(docsDir, decodeURIComponent(url.slice(MD_SOURCE_BASE.length + 1)));
              } catch {
                return next();
              }
              const rel = relative(docsDir, file);
              if (rel.startsWith('..') || !isServedSource(rel, false) || !existsSync(file)) {
                res.statusCode = 404;
                return res.end('Not found');
              }
              res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
              return res.end(render(file));
            });
            return middlewares;
          },
        },
      };
    },
    async postBuild({outDir}) {
      // Write only what the site renders: the active products (which leaves out devOnly
      // products on production) and the KB. Nothing else under docs/ is published.
      const dirs = [...getActiveProducts().map((p) => join(context.siteDir, p.path)), join(docsDir, 'kb')];
      for (const dir of dirs) {
        if (!existsSync(dir)) continue;
        for (const file of servedFiles(docsDir, dir)) {
          const dest = join(outDir, MD_SOURCE_BASE, relative(docsDir, file));
          mkdirSync(dirname(dest), {recursive: true});
          writeFileSync(dest, render(file));
        }
      }
    },
  };
}
