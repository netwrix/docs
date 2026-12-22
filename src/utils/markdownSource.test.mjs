import assert from 'node:assert/strict';
import {test} from 'node:test';
import {markdownSourcePath} from './markdownSource.js';

const E = 'https://github.com/netwrix/docs/tree/main/';
const M = '/md-source/';
const products = [
  {id: 'alpha', path: 'docs/alpha', versions: [{version: '3.1'}]},
  {id: 'saas', path: 'docs/saas', versions: [{version: 'current'}]},
  {id: 'identityrecovery', path: 'docs/identityrecovery', versions: [{version: '3.1'}]},
  {id: 'ping', path: 'docs/ping', versions: [{version: '1.0', kbSource: 'docs/kb/pingcastleenterprise'}]},
];

test('maps a normal page', () => {
  assert.equal(markdownSourcePath(`${E}docs/alpha/3.1/a/b.md`, products), `${M}alpha/3.1/a/b.md`);
});
test('maps copied KB pages to docs/kb originals', () => {
  assert.equal(markdownSourcePath(`${E}docs/alpha/3.1/kb/x/y.md`, products), `${M}kb/alpha/x/y.md`);
  assert.equal(markdownSourcePath(`${E}docs/saas/kb/x.md`, products), `${M}kb/saas/x.md`);
  assert.equal(markdownSourcePath(`${E}docs/identityrecovery/3.1/kb/x.md`, products), `${M}kb/recoveryad/x.md`);
  assert.equal(markdownSourcePath(`${E}docs/ping/1.0/kb/x.md`, products), `${M}kb/pingcastleenterprise/x.md`);
});
test('leaves originals in docs/kb alone', () => {
  assert.equal(markdownSourcePath(`${E}docs/kb/alpha/x.md`, products), `${M}kb/alpha/x.md`);
});
test('returns null without a GitHub source', () => {
  assert.equal(markdownSourcePath(undefined, products), null);
  assert.equal(markdownSourcePath('https://example.com/x.md', products), null);
  assert.equal(markdownSourcePath(`${E}docs/alpha/3.1/img.png`, products), null);
});
