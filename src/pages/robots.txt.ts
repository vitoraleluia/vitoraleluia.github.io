import type { APIRoute } from 'astro';
import { siteConfig } from '../site.config';

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site ?? siteConfig.siteUrl;
  const sitemapIndexUrl = new URL('sitemap-index.xml', baseUrl).href;
  const content = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${sitemapIndexUrl}`,
    '',
  ].join('\n');

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
