import React, {useEffect, useState} from 'react';
import Content from '@theme-original/DocItem/Content';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {markdownSourcePath} from '../../../utils/markdownSource';
import styles from './styles.module.css';

// Fetches the page's Markdown source once the reader switches to the Markdown view.
function useMarkdown(url, enabled) {
  const [state, setState] = useState({url: null, status: 'idle', text: ''});
  useEffect(() => {
    if (!enabled || !url) return undefined;
    let cancelled = false;
    fetch(url)
      .then((res) => {
        // The dev server answers unknown paths with index.html and a 200.
        const isHtml = (res.headers.get('content-type') || '').includes('text/html');
        return res.ok && !isHtml ? res.text() : Promise.reject(new Error(String(res.status)));
      })
      .then((text) => !cancelled && setState({url, status: 'done', text}))
      .catch(() => !cancelled && setState({url, status: 'error', text: ''}));
    return () => {
      cancelled = true;
    };
  }, [enabled, url]);
  // Ignore a result that belongs to a previously viewed page.
  return state.url === url ? state : {url, status: 'loading', text: ''};
}

export default function ContentWrapper(props) {
  const {metadata} = useDoc();
  const path = markdownSourcePath(metadata.editUrl);
  const markdownUrl = useBaseUrl(path || '/');
  const [view, setView] = useState('rendered');
  // Start each page on the rendered view.
  useEffect(() => setView('rendered'), [metadata.permalink]);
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
      <ul role="tablist" className={`tabs ${styles.toggle}`}>
        {tab('rendered', 'Page')}
        {tab('markdown', 'Markdown')}
      </ul>
      {view === 'rendered' ? (
        <Content {...props} />
      ) : (
        <div>
          {status === 'error' ? (
            <p>The Markdown source could not be loaded.</p>
          ) : status === 'done' ? (
            <pre className={styles.source}>
              <code>{text}</code>
            </pre>
          ) : (
            <p>Loading…</p>
          )}
        </div>
      )}
    </>
  );
}
