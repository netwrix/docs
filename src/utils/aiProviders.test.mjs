import assert from 'node:assert/strict';
import {test} from 'node:test';
import {AI_PROVIDERS, aiProviderHref} from './aiProviders.js';

const urls = {pageUrl: 'https://docs.example.com/docs/a/1/x', markdownUrl: 'https://docs.example.com/md-source/a/1.0/x.md'};
const href = (id) => aiProviderHref(AI_PROVIDERS.find((p) => p.id === id), urls);

test('ChatGPT and Claude get the Markdown URL, the others the page URL', () => {
  assert.ok(decodeURIComponent(href('chatgpt')).includes(urls.markdownUrl));
  assert.ok(decodeURIComponent(href('claude')).includes(urls.markdownUrl));
  assert.ok(decodeURIComponent(href('gemini')).includes(urls.pageUrl));
  assert.ok(decodeURIComponent(href('perplexity')).includes(urls.pageUrl));
});

test('the prompt is URL-encoded into the provider link', () => {
  assert.match(href('claude'), /^https:\/\/claude\.ai\/new\?q=Read%20from%20https%3A%2F%2F/);
});
