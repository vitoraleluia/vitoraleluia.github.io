import type { APIRoute } from 'astro';
import { siteConfig } from '../site.config';

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site ?? siteConfig.siteUrl;
  const sitemapUrl = new URL('sitemap-0.xml', baseUrl).href;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap>\n    <loc>${sitemapUrl}</loc>\n  </sitemap>\n</sitemapindex>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
