import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const context = process.env.CONTEXT;
  const preview = context === 'deploy-preview' || context === 'branch-deploy';
  const body = preview
    ? 'User-agent: *\nDisallow: /\n'
    : 'User-agent: *\nAllow: /\n\nSitemap: https://yourstayinn.com/sitemap-index.xml\n';
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
