import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { siteConfig } from '../site.config';
import type { APIContext } from 'astro';
import MarkdownIt from 'markdown-it';
import sanitizeHtml from 'sanitize-html';

const parser = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
});

export async function GET(context: APIContext) {
  const site = context.site ?? siteConfig.siteUrl;
  const feedUrl = new URL(siteConfig.links.rss.href, site).href;
  const blog = await getCollection('blog', ({ data }) => !data.draft);
  const sorted = blog.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
      dc: 'http://purl.org/dc/elements/1.1/',
    },
    items: sorted.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `${siteConfig.links.blog.href}${post.id}/`,
      categories: post.data.tags || [],
      customData: `<dc:creator>${parser.utils.escapeHtml(siteConfig.name)}</dc:creator>`,
      content: sanitizeHtml(parser.render(post.body || ''), {
        allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'h1', 'h2', 'h3', 'pre', 'code']),
      }),
    })),
    customData: `<language>${siteConfig.locale}</language><atom:link href="${parser.utils.escapeHtml(feedUrl)}" rel="self" type="application/rss+xml" />`,
  });
}
