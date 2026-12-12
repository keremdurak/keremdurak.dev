import type { APIRoute } from 'astro';
import { languagePaths, ui, type Lang } from '../../i18n/ui';
import { getPosts, postUrl } from '../../lib/posts';
import { escapeXml, xmlResponse } from '../../lib/xml';

export const getStaticPaths = languagePaths;

export const GET: APIRoute<{ lang: Lang }> = async ({ props: { lang }, site, url }) => {
  const absolute = (path: string) => escapeXml(new URL(path, site).href);

  const items = (await getPosts(lang)).map(
    (post) => `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${absolute(postUrl(post))}</link>
      <guid isPermaLink="true">${absolute(postUrl(post))}</guid>
      <pubDate>${post.data.date.toUTCString()}</pubDate>
      <description>${escapeXml(post.data.description)}</description>
${post.data.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`).join('\n')}
    </item>`,
  );

  return xmlResponse(
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Kerem Durak</title>
    <link>${absolute(`/${lang}/`)}</link>
    <description>${escapeXml(ui[lang].blogDescription)}</description>
    <language>${lang}</language>
    <atom:link href="${absolute(url.pathname)}" rel="self" type="application/rss+xml"/>
${items.join('\n')}
  </channel>
</rss>`,
    'application/rss+xml',
  );
};
