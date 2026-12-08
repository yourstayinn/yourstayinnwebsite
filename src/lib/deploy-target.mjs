// One place that decides whether a build is the live site or a preview.
// Used by src/lib/site.ts (robots meta and draft banners), scripts/copy-headers.mjs
// (X-Robots-Tag) and scripts/inject-cms-config.mjs (which branch the editor writes to).
//
// Netlify sets CONTEXT (production, deploy-preview, branch-deploy) and URL (the site's
// main address). The preview site "yourstayinn-preview" builds its linked branch in the
// production context, so CONTEXT alone is not enough: a production build only counts as
// live when its main address is yourstayinn.com. Anything else fails safe as a preview.

export const LIVE_HOST = 'yourstayinn.com';
// Branch the editor reads and publishes to on the preview site. Override with CMS_BRANCH.
export const PREVIEW_CMS_BRANCH = 'cursor/website-skeleton-c99a';

export function siteHost(env = process.env) {
  try {
    return env.URL ? new URL(env.URL).host.replace(/^www\./, '') : '';
  } catch {
    return '';
  }
}

export function isPreviewBuild(env = process.env) {
  if (env.CONTEXT === 'deploy-preview' || env.CONTEXT === 'branch-deploy') return true;
  const host = siteHost(env);
  return host !== '' && host !== LIVE_HOST;
}
