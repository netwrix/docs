#!/usr/bin/env node
// Step 1: copy the cmdlet pages into a staging folder for PlatyPS. See README.md.
import fs from 'node:fs';
import path from 'node:path';
import { findCmdletPages, parseArgs, stagePage } from './lib.mjs';

try {
  const { docs, out } = parseArgs(process.argv.slice(2), ['docs', 'out']);
  const pages = findCmdletPages(docs);
  // Never delete anything: a stale or mistyped folder must not end up in the help file.
  if (fs.existsSync(out) && fs.readdirSync(out).length > 0) {
    throw new Error(`${out} isn't empty. Choose a new or empty folder.`);
  }
  fs.mkdirSync(out, { recursive: true });
  const staged = pages.map((page) => {
    try {
      return [page.name, stagePage(page.text)];
    } catch (error) {
      throw new Error(`${page.file}: ${error.message}`);
    }
  });
  for (const [name, text] of staged) fs.writeFileSync(path.join(out, `${name}.md`), text);
  console.log(`Staged ${pages.length} cmdlet pages in ${out}`);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
