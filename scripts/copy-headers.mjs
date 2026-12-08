// Copies the right _headers file into dist: indexable for the live site, noindex for previews.
import { copyFile } from 'node:fs/promises';
import { isPreviewBuild } from '../src/lib/deploy-target.mjs';

const preview = isPreviewBuild();
const source = preview ? 'deploy/headers-preview.txt' : 'deploy/headers-production.txt';
await copyFile(new URL(`../${source}`, import.meta.url), new URL('../dist/_headers', import.meta.url));
console.log(`Headers: ${source} (${preview ? 'preview, noindex' : 'live site'})`);
