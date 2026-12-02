/**
 * "Open in …" targets. `context` picks which URL the assistant gets in its prompt:
 * 'markdown' is the page's Markdown source (ChatGPT and Claude fetch a given URL live);
 * 'page' is the HTML page (Gemini and Perplexity answer from their search index).
 */
export const AI_PROVIDERS = [
  {id: 'chatgpt', label: 'Open in ChatGPT', url: 'https://chatgpt.com/?hints=search&q={prompt}', context: 'markdown'},
  {id: 'claude', label: 'Open in Claude', url: 'https://claude.ai/new?q={prompt}', context: 'markdown'},
  {id: 'gemini', label: 'Open in Gemini', url: 'https://www.google.com/search?udm=50&q={prompt}', context: 'page'},
  {id: 'perplexity', label: 'Open in Perplexity', url: 'https://www.perplexity.ai/search/new?q={prompt}', context: 'page'},
];

export const AI_PROMPT = 'Read from {url} so I can ask questions about it.';

/** Link that opens `provider` with the prompt filled in for the given page and Markdown URLs. */
export function aiProviderHref(provider, {pageUrl, markdownUrl}) {
  const url = provider.context === 'markdown' ? markdownUrl : pageUrl;
  const prompt = AI_PROMPT.split('{url}').join(url);
  return provider.url.split('{prompt}').join(encodeURIComponent(prompt));
}
