import { readFile, writeFile } from 'node:fs/promises';

const path = new URL('../dist/admin/config.yml', import.meta.url);
const origin = (process.env.URL || '').replace(/\/$/, '');

let yml = await readFile(path, 'utf8');
if (!origin) {
  console.log('CMS config: URL is unset, so base_url stays a placeholder.');
} else {
  yml = yml.replaceAll('https://REPLACE_WITH_NETLIFY_SITE_ORIGIN', origin);
  console.log(`CMS config: base_url set to ${origin}`);
}
await writeFile(path, yml);
