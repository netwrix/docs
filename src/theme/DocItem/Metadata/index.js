import React from 'react';
import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import Metadata from '@theme-original/DocItem/Metadata';
import {markdownSourcePath} from '../../../utils/markdownSource';

/**
 * A KB article is copied into every product version that receives it, so the same text is
 * served at several URLs. scripts/copy-kb-to-versions.mjs records the article's real URL
 * (under /docs/kb/) in each copy's `canonical_url` frontmatter. Point the canonical link and
 * og:url there so search engines index one URL per article.
 *
 * Also links the page's Markdown source (served by src/plugins/markdownSource.js) with
 * <link rel="alternate" type="text/markdown"> for AI tools.
 */
export default function DocItemMetadata(props) {
  const {frontMatter, metadata} = useDoc();
  const canonical = frontMatter.canonical_url;
  // Absolute, with the site URL and baseUrl. (Returns undefined when there is no canonical_url.)
  const href = useBaseUrl(canonical, {absolute: true});
  const sourcePath = markdownSourcePath(metadata.editUrl);
  const sourceHref = useBaseUrl(sourcePath || '/', {absolute: true});
  return (
    <>
      <Metadata {...props} />
      {canonical && (
        <Head>
          <link rel="canonical" href={href} />
          <meta property="og:url" content={href} />
        </Head>
      )}
      {sourcePath && (
        <Head>
          <link rel="alternate" type="text/markdown" href={sourceHref} />
        </Head>
      )}
    </>
  );
}
