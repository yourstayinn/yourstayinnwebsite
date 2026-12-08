// Points the content editor at the right branch and site for the build being made.
// A production build whose main address is yourstayinn.com writes to main.
// Deploy previews and any other host write to the preview branch, even when the
// site's primary URL is already yourstayinn.com. Without URL (local builds) the
// committed defaults stay.
import { readFile, writeFile } from 'node:fs/promises';
import { isPreviewBuild, siteHost, PREVIEW_CMS_BRANCH } from '../src/lib/deploy-target.mjs';

const env = process.env;
const path = new URL('../dist/admin/config.yml', import.meta.url);
const host = siteHost(env);
let yml = await readFile(path, 'utf8');

if (!host) {
  console.log('CMS config: URL is unset, so the committed defaults stay.');
} else {
  const preview = isPreviewBuild(env);
  const originUrl = preview && env.DEPLOY_PRIME_URL ? env.DEPLOY_PRIME_URL : env.URL;
  const originHost = new URL(originUrl).host;
  const origin = `https://${originHost}`;
  const branch = env.CMS_BRANCH || (preview ? PREVIEW_CMS_BRANCH : 'main');
  const replace = (key, value) => {
    const pattern = new RegExp(`^(\\s*${key}:).*$`, 'm');
    if (!pattern.test(yml)) throw new Error(`CMS config: ${key} not found`);
    yml = yml.replace(pattern, `$1 ${value}`);
  };
  replace('branch', branch);
  replace('site_domain', originHost);
  replace('site_url', origin);
  replace('display_url', origin);
  console.log(`CMS config: branch ${branch}, site ${origin}`);
}
await writeFile(path, yml);
