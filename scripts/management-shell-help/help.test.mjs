import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { declaredDefaults, finalizeHelp, findCmdletPages, publishedUrl, stagePage } from './lib.mjs';

const BASE = 'https://docs.netwrix.com/docs/product/1_2/shell';

function page(name, parameters = '') {
  return [
    '---',
    'external help file: Imanami.GroupID.Management.dll-Help.xml',
    `HelpUri: ${BASE}/${name.toLowerCase()}`,
    `title: ${name}`,
    '---',
    '',
    `# ${name}`,
    '',
    '## PARAMETERS',
    '',
    parameters,
    '## INPUTS',
    '',
  ].join('\n');
}

const parameterYaml = (name, value) => `### -${name}\n\nText.\n\n\`\`\`yaml\nType: System.String\nDefaultValue: ${value}\n\`\`\`\n\n`;

const parameter = (name) => `<command:parameter required="false">
        <maml:name>${name}</maml:name>
        <dev:type>
          <maml:name>System.String</maml:name>
        </dev:type>
      </command:parameter>`;

const onlineVersion = (name) =>
  `<maml:navigationLink><maml:linkText>Online Version</maml:linkText><maml:uri>${BASE}/${name.toLowerCase()}</maml:uri></maml:navigationLink>`;

function command(name, body = '') {
  const noun = name.split('-')[1].replace(/_$/, '');
  return `<command:command>
    <command:details>
      <command:name>${name.replace(/_$/, '')}</command:name>
      <command:noun>${noun}</command:noun>
    </command:details>
    ${body}
    <command:relatedLinks>${onlineVersion(name)}</command:relatedLinks>
  </command:command>`;
}

const pages = (...list) => list.map(([name, parameters]) => ({ name, helpUri: `${BASE}/${name.toLowerCase()}`, text: page(name, parameters) }));

test('page links become published URLs', () => {
  assert.equal(publishedUrl('/docs/product/1.2/shell/getgroup'), 'https://docs.netwrix.com/docs/product/1_2/shell/getgroup');
  assert.equal(
    publishedUrl('/docs/product/1.2/install/upgrade/upgrade', '#steps'),
    'https://docs.netwrix.com/docs/product/1_2/install/upgrade/#steps',
  );
  assert.equal(
    stagePage('- [Get-Group](/docs/product/1.2/shell/getgroup.md) and [site](https://example.com/a.md)'),
    '- [Get-Group](https://docs.netwrix.com/docs/product/1_2/shell/getgroup) and [site](https://example.com/a.md)',
  );
});

test('only pages that name the help file are cmdlet pages, in a fixed order', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ms-help-'));
  try {
    fs.mkdirSync(path.join(dir, 'sub'));
    fs.writeFileSync(path.join(dir, 'sub', 'b.md'), page('Set-Thing').replace(/\n/g, '\r\n'));
    fs.writeFileSync(path.join(dir, 'a.md'), page('Get-Thing'));
    fs.writeFileSync(path.join(dir, 'overview.md'), '---\ntitle: Overview\n---\n\nText.\n');
    assert.deepEqual(findCmdletPages(dir).map((p) => p.name), ['Get-Thing', 'Set-Thing']);
    fs.writeFileSync(path.join(dir, 'copy.md'), page('get-thing'));
    assert.throws(() => findCmdletPages(dir), /Two pages have the title/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('defaults come from the parameter YAML; empty values and None are skipped', () => {
  const text = page(
    'Get-Thing',
    parameterYaml('Limit', "'1000'") + parameterYaml('Mode', 'And') + parameterYaml('Empty', "''") + parameterYaml('Nothing', 'None'),
  );
  assert.deepEqual([...declaredDefaults(text)], [['Limit', '1000'], ['Mode', 'And']]);
});

test('examples, backticks, underscores, and defaults are fixed', () => {
  const example = `<command:example>
        <maml:title>Example 1</maml:title>
        <maml:introduction>
          <maml:para>\`\`\`powershell</maml:para>
          <maml:para>Get-Thing -Name "$&amp;"</maml:para>
          <maml:para>\`\`\`</maml:para>
          <maml:para>&#x80;</maml:para>
          <maml:para>Gets the \`thing\`.</maml:para>
        </maml:introduction>
        <dev:code />
        <dev:remarks />
      </command:example>`;
  const raw = `<helpItems>
  ${command('Get-Thing', `<maml:description><maml:para>Uses \`inline\` code and System.Nullable\`1[System.Int32].</maml:para></maml:description>
    <command:syntax><command:syntaxItem>${parameter('Limit')}</command:syntaxItem></command:syntax>
    <command:parameters>${parameter('Limit')}</command:parameters>
    <command:examples>${example}</command:examples>`)}
  ${command('Update-Thing_')}
</helpItems>`;

  const { xml, defaults, commands } = finalizeHelp(raw, pages(['Get-Thing', parameterYaml('Limit', "'<5>'")], ['Update-Thing_']));

  assert.equal(commands, 2);
  assert.equal(defaults, 1);
  assert.match(xml, /Uses inline code and System\.Nullable`1\[System\.Int32\]\./);
  assert.ok(xml.includes('<dev:code>Get-Thing -Name "$&amp;"</dev:code>'), 'example code is kept exactly, including $&');
  assert.ok(xml.includes('<dev:remarks><maml:para>Gets the thing.</maml:para></dev:remarks>'));
  assert.ok(xml.includes('<command:name>Update-Thing_</command:name>'));
  assert.equal(xml.split('<dev:defaultValue>&lt;5&gt;</dev:defaultValue>').length - 1, 1, 'details only, not the syntax block');
  assert.ok(xml.indexOf('</dev:type>\n        <dev:defaultValue>') > xml.indexOf('<command:parameters>'));
});

test('the build fails when the export does not match the pages', () => {
  const raw = `<helpItems>${command('Get-Thing', `<command:parameters>${parameter('Limit')}</command:parameters>`)}</helpItems>`;
  assert.throws(() => finalizeHelp(raw, pages(['Get-Thing', parameterYaml('Missing', "'1'")])), /Get-Thing -Missing/);
  assert.throws(() => finalizeHelp(raw, pages(['Get-Thing'], ['Set-Thing'])), /Set-Thing: 0 help entries/);
  const link = onlineVersion('Get-Thing');
  assert.throws(() => finalizeHelp(raw.replace(link, link + link), pages(['Get-Thing'])), /2 "Online Version" links/);
  const otherVersion = pages(['Get-Thing']).map((p) => ({ ...p, helpUri: p.helpUri.replace('1_2', '1_1') }));
  assert.throws(() => finalizeHelp(raw, otherVersion), /but the page's HelpUri is/);
});

const rawExample = (...lines) => `<helpItems>${command('Get-Thing', `<command:examples><command:example>
  <maml:title>Example 1</maml:title>
  <maml:introduction>${lines.map((line) => `<maml:para>${line}</maml:para>`).join('')}</maml:introduction>
  </command:example></command:examples>`)}</helpItems>`;

test('three-backtick fences with any language work; broken or empty examples fail the build', () => {
  const build = (...lines) => finalizeHelp(rawExample(...lines), pages(['Get-Thing'])).xml;
  const two = build('```PowerShell ', 'One', '```', 'Then this.', '```ps1', 'Two', '```');
  assert.ok(two.includes('<dev:code>One\n\nTwo</dev:code>'));
  assert.ok(two.includes('<dev:remarks><maml:para>Then this.</maml:para></dev:remarks>'));
  for (const bad of [['```powershell', 'One'], ['~~~', 'One', '~~~'], ['No code.'], ['```', '```'], ['```', '```', '```', 'One', '```']]) {
    assert.throws(() => build(...bad), /Example 1: each example needs code/, bad.join(' | '));
  }
});

test('staging fails on links that Get-Help readers could not follow', () => {
  assert.equal(publishedUrl('/docs/product/1.2/shell/index'), 'https://docs.netwrix.com/docs/product/1_2/shell/');
  assert.equal(publishedUrl('/docs/product/1.2/shell/ReadMe'), 'https://docs.netwrix.com/docs/product/1_2/shell/');
  for (const bad of [
    '[a](./x.md)', '[a](x.md)', '[a](#part)', '[a](/docs/product/1.2/shell/x)', '[a](/docs/a/b.md "T")',
    'Use `x` and `` a`b `` then [a](./x.md) and `y`', 'An open ` mark.\n\n[a](./x.md) and `y`',
    'See [a][r].\n\n[r]: ./x.md', '[r]: /docs/a/b.md', '<a href="./x.md">a</a>', '<img src="x.png">',
  ]) {
    assert.throws(() => stagePage(bad), /links must be/, bad);
  }
  for (const good of [
    'Use `[int]($x)`.\n\n```powershell\n[string]($value)\n```\n',
    'Use `` [int]($a`n) `` here.\n',
    '````text\n```\n[int]($x)\n````\n',
    '[r]: https://example.com/a\n\nAn array type is [string][].\n',
  ]) {
    assert.equal(stagePage(good), good);
  }
});
