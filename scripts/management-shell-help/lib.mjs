// Shared logic for building the Management Shell help file (MAML) from the docs pages.
// See README.md in this folder.
import fs from 'node:fs';
import path from 'node:path';

export const MODULE_NAME = 'Imanami.GroupID.Management';
export const HELP_FILE_NAME = `${MODULE_NAME}.dll-Help.xml`;

const SITE = 'https://docs.netwrix.com';
const PLACEHOLDER_PARAGRAPHS = new Set(['', '&#x80;', '\u0080']);

/** Reads text with LF line endings and no byte order mark, whatever the platform wrote. */
export function readText(file) {
  return fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
}

function frontmatterValue(frontmatter, key) {
  const match = frontmatter.match(new RegExp(`^${key}:[ \\t]*(.*)$`, 'm'));
  return match ? unquote(match[1].trim()) : '';
}

function unquote(value) {
  const first = value[0];
  return value.length > 1 && (first === "'" || first === '"') && value.endsWith(first) ? value.slice(1, -1) : value;
}

/**
 * Finds the cmdlet pages under a folder: pages whose frontmatter names this module's help file.
 * Other pages (overviews, conceptual pages) are ignored. Returns them in the order PlatyPS should read them.
 */
export function findCmdletPages(docsDir) {
  const pages = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.md')) {
        const text = readText(full);
        const frontmatter = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '';
        if (frontmatterValue(frontmatter, 'external help file') !== HELP_FILE_NAME) continue;
        const name = frontmatterValue(frontmatter, 'title');
        const helpUri = frontmatterValue(frontmatter, 'HelpUri');
        if (!/^[A-Za-z]+-[A-Za-z0-9_]+$/.test(name)) throw new Error(`${full}: title must be the cmdlet name`);
        if (!helpUri.startsWith(`${SITE}/`)) throw new Error(`${full}: HelpUri must start with ${SITE}/`);
        pages.push({ name, helpUri, file: full, text });
      }
    }
  };
  walk(docsDir);
  if (pages.length === 0) throw new Error(`No cmdlet pages found under ${docsDir}`);
  const key = (page) => page.name.toUpperCase();
  pages.sort((a, b) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0));
  const duplicate = pages.find((page, i) => i > 0 && key(page) === key(pages[i - 1]));
  if (duplicate) throw new Error(`Two pages have the title ${duplicate.name}`);
  return pages;
}

/** Turns a site-relative page link (/docs/....md) into the published URL. */
export function publishedUrl(sitePath, anchor = '') {
  const segments = sitePath.replace(/\/(\d+)\.(\d+)\//, '/$1_$2/').split('/');
  // index, README, and a page named like its folder are the folder's page, so its URL is the folder.
  // Docusaurus compares these names without regard to case.
  const last = segments.at(-1).toLowerCase();
  if (last === segments.at(-2)?.toLowerCase() || last === 'index' || last === 'readme') segments[segments.length - 1] = '';
  return `${SITE}${segments.join('/')}${anchor}`;
}

/** The only change PlatyPS needs: links must be full URLs, because Get-Help shows them outside the site. */
export function stagePage(text) {
  const staged = text.replace(
    /\]\((\/docs\/[^)#\s]+?)\.md(#[^)\s]*)?\)/g,
    (_, sitePath, anchor) => `](${publishedUrl(sitePath, anchor)})`,
  );
  // Code can contain "](" (for example a type cast), so check links outside code only.
  // Fences close with the same run that opened them. Inline code ends at a run of the same length
  // and never crosses a blank line.
  const prose = staged
    .replace(/^[ \t]*(`{3,}|~{3,})[\s\S]*?^[ \t]*\1[ \t]*$/gm, '')
    .replace(/(?<!`)(`+)(?!`)(?:(?!\n[ \t]*\n)[\s\S])*?(?<!`)\1(?!`)/g, '');
  const targets = [
    ...[...prose.matchAll(/\]\(([^)]*)\)/g)].map((m) => m[1]), // inline links
    ...[...prose.matchAll(/^ {0,3}\[[^\]\n]+\]:[ \t]+(\S+)/gm)].map((m) => m[1]), // reference definitions
    ...[...prose.matchAll(/<[a-z][^>]*\b(?:href|src)\s*=\s*["']?([^"'\s>]*)/gi)].map((m) => m[1]), // HTML
  ];
  const unresolved = targets.filter((target) => !/^https?:\/\/\S+$/.test(target));
  if (unresolved.length) {
    throw new Error(`links must be http(s) URLs or site paths such as /docs/.../page.md: ${unresolved.join(', ')}`);
  }
  return staged;
}

/** Parameter defaults declared in a page's parameter YAML, as a map of parameter name to value. */
export function declaredDefaults(text) {
  const section = text.match(/^## PARAMETERS\n([\s\S]*?)^## INPUTS/m)?.[1];
  if (section === undefined) throw new Error('page has no PARAMETERS section followed by INPUTS');
  const defaults = new Map();
  for (const part of section.split(/^### /m).slice(1)) {
    const value = unquote((part.match(/^DefaultValue:[ \t]*(.*)$/m)?.[1] ?? '').trim());
    if (value && value !== 'None') defaults.set(part.split('\n', 1)[0].trim().replace(/^-+/, ''), value);
  }
  return defaults;
}

const escapeXml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// PlatyPS 1.0.3 puts a whole example, including its code fences, into the introduction.
// Get-Help expects the code in dev:code and the explanation in dev:remarks.
function fixExample(block) {
  const intro = block.match(/<maml:introduction>([\s\S]*?)<\/maml:introduction>|<maml:introduction\s*\/>/);
  if (!intro) throw new Error('an example has no introduction element');
  const paragraphs = [...(intro[1] ?? '').matchAll(/<maml:para>([\s\S]*?)<\/maml:para>|<maml:para\s*\/>/g)]
    .map((m) => m[1] ?? '')
    .map((p) => (PLACEHOLDER_PARAGRAPHS.has(p) ? '' : p));
  const text = paragraphs.join('\n');
  const fence = /^[ \t]*```[^\n]*\n([\s\S]*?)\n?^[ \t]*```[ \t]*$/gm;
  const codeBlocks = [...text.matchAll(fence)].map((m) => m[1]);
  const code = codeBlocks.join('\n\n');
  const outsideCode = text.replace(fence, '\u0000');
  const title = block.match(/<maml:title>([\s\S]*?)<\/maml:title>/)?.[1].trim() ?? 'an example';
  if (codeBlocks.length === 0 || codeBlocks.some((c) => !c.trim()) || /```|~~~/.test(outsideCode)) {
    throw new Error(`${title}: each example needs code in a complete \`\`\` fence`);
  }
  const remarks = outsideCode
    .split(/\u0000|\n/)
    .map((p) => p.trim().replace(/`/g, ''))
    .filter(Boolean)
    .map((p) => `<maml:para>${p}</maml:para>`)
    .join('');
  const replacement = `<maml:introduction />\n        <dev:code>${code}</dev:code>\n        <dev:remarks>${remarks}</dev:remarks>`;
  return block
    .replace(/<dev:code\s*\/>|<dev:code>[\s\S]*?<\/dev:code>|<dev:remarks\s*\/>|<dev:remarks>[\s\S]*?<\/dev:remarks>/g, '')
    .replaceAll(intro[0], () => replacement);
}

// PlatyPS 1.0.3 drops a trailing underscore from a command name.
function restoreTrailingUnderscores(xml, pages) {
  let out = xml;
  for (const { name } of pages.filter((p) => p.name.endsWith('_'))) {
    const shortName = name.slice(0, -1);
    const noun = shortName.split('-')[1];
    out = out.replace(
      new RegExp(`(<command:name>)${shortName}(</command:name>[\\s\\S]*?<command:noun>)${noun}(</command:noun>)`),
      (_, a, b, c) => `${a}${name}${b}${noun}_${c}`,
    );
  }
  return out;
}

const commandName = (block) => block.match(/<command:name>\s*([\s\S]*?)\s*<\/command:name>/)?.[1];
const commandBlocks = (xml) => xml.match(/<command:command[ >][\s\S]*?<\/command:command>/g) ?? [];

// PlatyPS 1.0.3 drops DefaultValue. Add it to each parameter's details, not to the syntax blocks.
function addDefaults(xml, pages) {
  const wanted = new Map(pages.map((page) => [page.name, declaredDefaults(page.text)]));
  const added = new Set();
  const out = xml.replace(/<command:command[ >][\s\S]*?<\/command:command>/g, (command) => {
    const name = commandName(command);
    return command.replace(/<command:parameters>[\s\S]*?<\/command:parameters>/g, (parameters) =>
      parameters.replace(/<command:parameter[ >][\s\S]*?<\/command:parameter>/g, (parameter) => {
        const parameterName = parameter.match(/<maml:name>([\s\S]*?)<\/maml:name>/)?.[1].trim();
        const value = wanted.get(name)?.get(parameterName);
        if (value === undefined) return parameter;
        const key = `${name} -${parameterName}`;
        if (added.has(key) || parameter.includes('dev:defaultValue')) throw new Error(`${key}: default already present`);
        added.add(key);
        return parameter.replace(
          /(\s*)<\/command:parameter>$/,
          (_, space) => `${space}  <dev:defaultValue>${escapeXml(value)}</dev:defaultValue>${space}</command:parameter>`,
        );
      }),
    );
  });
  const expected = [...wanted].flatMap(([name, defaults]) => [...defaults.keys()].map((p) => `${name} -${p}`));
  const missing = expected.filter((key) => !added.has(key));
  if (missing.length) throw new Error(`No parameter in the exported help for these declared defaults: ${missing.join(', ')}`);
  return { xml: out, defaults: added.size };
}

/** Stops the build if the finished file isn't what the pages describe. */
function verify(xml, pages) {
  const problems = [];
  const blocks = commandBlocks(xml);
  const names = blocks.map(commandName);
  for (const page of pages) {
    const count = names.filter((n) => n === page.name).length;
    if (count !== 1) problems.push(`${page.name}: ${count} help entries, expected 1`);
  }
  if (names.length !== pages.length) problems.push(`${names.length} help entries for ${pages.length} pages`);
  const helpUris = new Map(pages.map((page) => [page.name, page.helpUri]));
  for (const block of blocks) {
    const name = commandName(block);
    const links = [...block.matchAll(/<maml:linkText>Online Version<\/maml:linkText>\s*<maml:uri>([^<]*)<\/maml:uri>/g)];
    const entries = block.split('<maml:linkText>Online Version</maml:linkText>').length - 1;
    if (entries !== 1 || links.length !== 1) problems.push(`${name}: ${entries} "Online Version" links, expected 1 with a URL`);
    else if (helpUris.has(name) && links[0][1].trim() !== escapeXml(helpUris.get(name))) {
      problems.push(`${name}: the export links to ${links[0][1].trim()}, but the page's HelpUri is ${helpUris.get(name)}`);
    }
  }
  if (xml.includes('```')) problems.push('a Markdown code fence is left in the help');
  if (xml.includes('&#x80;') || xml.includes('\u0080')) problems.push('a PlatyPS placeholder character is left in the help');
  if (problems.length) throw new Error(`The help file failed its checks:\n${problems.join('\n')}`);
}

/** Cleans the XML that PlatyPS 1.0.3 exports. Wording isn't changed. */
export function finalizeHelp(rawXml, pages) {
  let out = rawXml.replace(/<command:example>[\s\S]*?<\/command:example>/g, fixExample);
  out = out.replace(/[ \t]*<maml:para>(?:&#x80;|\u0080)<\/maml:para>\n?/g, '');
  // Get-Help shows inline backticks literally, so remove them outside example code.
  // Keep the backtick in .NET generic type names such as Nullable`1[...].
  out = out
    .split(/(<dev:code>[\s\S]*?<\/dev:code>)/)
    .map((part) => (part.startsWith('<dev:code>') ? part : part.replace(/`(?!\d+\[)/g, '')))
    .join('');
  out = restoreTrailingUnderscores(out, pages);
  const result = addDefaults(out, pages);
  verify(result.xml, pages);
  return { xml: result.xml, commands: pages.length, defaults: result.defaults };
}

/** Minimal "--name value" parser. */
export function parseArgs(argv, required) {
  const args = {};
  for (let i = 0; i < argv.length; i += 2) {
    const name = argv[i]?.replace(/^--/, '');
    const value = argv[i + 1];
    if (!argv[i]?.startsWith('--') || !required.includes(name) || name in args || !value || value.startsWith('--')) {
      throw new Error(`Unexpected, repeated, or empty argument: ${argv[i]}`);
    }
    args[name] = argv[i + 1];
  }
  const missing = required.filter((name) => !(name in args));
  if (missing.length) throw new Error(`Missing: ${missing.map((m) => `--${m}`).join(', ')}`);
  return args;
}
