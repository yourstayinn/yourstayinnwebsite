import type { APIRoute } from 'astro';
import { isPreviewBuild } from '../lib/deploy-target.mjs';

export const GET: APIRoute = () => {
  // Live host (yourstayinn.com) is indexable and points at its own sitemap.
  // Preview and netlify.app builds disallow crawling, same rule as the HTML robots meta.
  const preview = isPreviewBuild();
  const body = preview
    ? 'User-agent: *\nDisallow: /\nDisallow: /email/\n'
    : 'User-agent: *\nAllow: /\nDisallow: /email/\n\nSitemap: https://yourstayinn.com/sitemap-index.xml\n';
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
