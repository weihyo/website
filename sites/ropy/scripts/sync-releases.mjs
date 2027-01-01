import { writeFile } from 'node:fs/promises';
import { publicReleases } from '../src/notes.mjs';

const entries = await publicReleases();
await writeFile(
  new URL('../src/data/releases.json', import.meta.url),
  JSON.stringify(entries, null, 2) + '\n',
);
console.log('Saved ' + entries.length + ' releases through ' + entries[0].tag);
