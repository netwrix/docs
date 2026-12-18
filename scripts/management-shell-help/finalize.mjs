#!/usr/bin/env node
// Step 3: clean the XML that PlatyPS exported and add parameter defaults from the pages. See README.md.
import fs from 'node:fs';
import { finalizeHelp, findCmdletPages, parseArgs, readText } from './lib.mjs';

try {
  const { raw, docs, out } = parseArgs(process.argv.slice(2), ['raw', 'docs', 'out']);
  const result = finalizeHelp(readText(raw), findCmdletPages(docs));
  // Windows PowerShell tooling expects the byte order mark.
  fs.writeFileSync(out, `\uFEFF${result.xml}`);
  console.log(`Wrote ${out}: ${result.commands} cmdlets, ${result.defaults} parameter defaults`);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
