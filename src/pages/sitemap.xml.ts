import type { APIRoute } from 'astro';
import { languages, pagePaths } from '../i18n/ui';
import { getPosts, getTags, postUrl, tagUrl } from '../lib/posts';
import { escapeXml, xmlResponse } from '../lib/xml';

export const GET: APIRoute = async ({ site }) => {
  const entries = await Promise.all(
    languages.map(async (lang) => {
      const posts = await getPosts(lang);
      return [
        ...[`/${lang}/`, `/${lang}/blog/`, ...Object.values(pagePaths).map((paths) => paths[lang])].map(
          (path) => ({ path, date: undefined }),
        ),
        ...posts.map((post) => ({ path: postUrl(post), date: post.data.date })),
        ...getTags(posts).map((tag) => ({ path: tagUrl(lang, tag), date: undefined })),
      ];
    }),
  );

  const urls = entries.flat().map(({ path, date }) => {
    const lastmod = date ? `<lastmod>${date.toISOString().slice(0, 10)}</lastmod>` : '';
    return `  <url><loc>${escapeXml(new URL(path, site).href)}</loc>${lastmod}</url>`;
  });

  return xmlResponse(
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`,
  );
};
