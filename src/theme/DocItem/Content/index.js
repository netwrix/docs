import React, {useCallback, useEffect, useRef, useState} from 'react';
import Content from '@theme-original/DocItem/Content';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {markdownSourcePath} from '../../../utils/markdownSource';
import {AI_PROVIDERS, aiProviderHref} from '../../../utils/aiProviders';
import styles from './styles.module.css';

const cache = new Map(); // markdown URL -> text

// Fetches a page's Markdown source. The dev server answers unknown paths with index.html
// and a 200, so an HTML response counts as a failure.
async function fetchMarkdown(url) {
  if (cache.has(url)) return cache.get(url);
  const res = await fetch(url);
  const isHtml = (res.headers.get('content-type') || '').includes('text/html');
  if (!res.ok || isHtml) throw new Error(String(res.status));
  const text = await res.text();
  cache.set(url, text);
  return text;
}

function useMarkdown(url, enabled) {
  const [state, setState] = useState({url: null, status: 'idle', text: ''});
  useEffect(() => {
    if (!enabled || !url) return undefined;
    let cancelled = false;
    fetchMarkdown(url)
      .then((text) => !cancelled && setState({url, status: 'done', text}))
      .catch(() => !cancelled && setState({url, status: 'error', text: ''}));
    return () => {
      cancelled = true;
    };
  }, [enabled, url]);
  // Ignore a result that belongs to a previously viewed page.
  return state.url === url ? state : {url, status: 'loading', text: ''};
}

function CopyButton({url}) {
  const [label, setLabel] = useState('Copy page');
  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(await fetchMarkdown(url));
      setLabel('Copied!');
    } catch {
      setLabel('Copy failed');
    }
    setTimeout(() => setLabel('Copy page'), 2000);
  }, [url]);
  return (
    <button type="button" className="button button--secondary button--sm" onClick={copy}>
      {label}
    </button>
  );
}

function OpenInMenu({pageUrl, markdownUrl}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);
  return (
    <div ref={ref} className={`dropdown dropdown--right ${open ? 'dropdown--show' : ''}`}>
      <button
        type="button"
        className="button button--secondary button--sm"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}>
        Open in…
      </button>
      <ul className="dropdown__menu" role="menu">
        {AI_PROVIDERS.map((provider) => (
          <li key={provider.id} role="none">
            <a
              className="dropdown__link"
              role="menuitem"
              href={aiProviderHref(provider, {pageUrl, markdownUrl})}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}>
              {provider.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ContentWrapper(props) {
  const {metadata} = useDoc();
  const path = markdownSourcePath(metadata.editUrl);
  const markdownUrl = useBaseUrl(path || '/');
  const absoluteMarkdownUrl = useBaseUrl(path || '/', {absolute: true});
  const pageUrl = useBaseUrl(metadata.permalink, {absolute: true});
  // The view belongs to a page: following a link starts the next page on the Page tab.
  const [viewState, setViewState] = useState({permalink: metadata.permalink, view: 'page'});
  const view = viewState.permalink === metadata.permalink ? viewState.view : 'page';
  const setView = (next) => setViewState({permalink: metadata.permalink, view: next});
  const {status, text} = useMarkdown(markdownUrl, view === 'markdown');

  if (!path) return <Content {...props} />;

  const tab = (id, label) => (
    <li
      role="tab"
      aria-selected={view === id}
      tabIndex={0}
      className={`tabs__item ${view === id ? 'tabs__item--active' : ''}`}
      onClick={() => setView(id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setView(id);
        }
      }}>
      {label}
    </li>
  );

  return (
    <>
      <div className={styles.bar}>
        <ul role="tablist" className={`tabs ${styles.tabs}`}>
          {tab('page', 'Page')}
          {tab('markdown', 'Markdown')}
        </ul>
        <div className={styles.actions}>
          <CopyButton url={markdownUrl} />
          <OpenInMenu pageUrl={pageUrl} markdownUrl={absoluteMarkdownUrl} />
        </div>
      </div>
      {view === 'page' ? (
        <Content {...props} />
      ) : status === 'error' ? (
        <p>The Markdown source could not be loaded.</p>
      ) : status === 'done' ? (
        <pre className={styles.source}>
          <code>{text}</code>
        </pre>
      ) : (
        <p>Loading…</p>
      )}
    </>
  );
}
