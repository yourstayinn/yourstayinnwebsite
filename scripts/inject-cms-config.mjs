// Points the content editor at the right branch and site for the build being made.
// Live site (yourstayinn.com): edits go to main. Preview site: edits go to the preview
// branch, so nothing reaches main or the live site. Without URL (local builds) the
// committed defaults stay.
import { readFile, writeFile } from 'node:fs/promises';
import { isPreviewBuild, siteHost, PREVIEW_CMS_BRANCH } from '../src/lib/deploy-target.mjs';

const path = new URL('../dist/admin/config.yml', import.meta.url);
const host = siteHost();
let yml = await readFile(path, 'utf8');

if (!host) {
  console.log('CMS config: URL is unset, so the committed defaults stay.');
} else {
  const origin = `https://${new URL(process.env.URL).host}`;
  const preview = isPreviewBuild({ URL: process.env.URL });
  const branch = process.env.CMS_BRANCH || (preview ? PREVIEW_CMS_BRANCH : 'main');
  const replace = (key, value) => {
    const pattern = new RegExp(`^(\\s*${key}:).*$`, 'm');
    if (!pattern.test(yml)) throw new Error(`CMS config: ${key} not found`);
    yml = yml.replace(pattern, `$1 ${value}`);
  };
  replace('branch', branch);
  replace('site_domain', new URL(process.env.URL).host);
  replace('site_url', origin);
  replace('display_url', origin);
  console.log(`CMS config: branch ${branch}, site ${origin}`);
}
await writeFile(path, yml);
