import { getCollection, type CollectionEntry } from 'astro:content';
import { otherLang, type Lang } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;

const WORDS_PER_MINUTE = 200;

/** Posts in one language, newest first. Drafts are only visible in `astro dev`. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);

  for (const post of posts) {
    if (!post.id.startsWith(`${post.data.lang}/`)) {
      throw new Error(`Post "${post.id}" has lang "${post.data.lang}", which does not match its folder.`);
    }
  }

  return posts
    .filter((post) => post.data.lang === lang)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const postSlug = (post: Post) => post.id.slice(post.data.lang.length + 1);

export const postUrl = (post: Post) => `/${post.data.lang}/blog/${postSlug(post)}/`;

export const tagUrl = (lang: Lang, tag: string) => `/${lang}/blog/tags/${tag}/`;

export const getTags = (posts: Post[]) => [...new Set(posts.flatMap((post) => post.data.tags))].sort();

export async function getTranslation(post: Post): Promise<Post | undefined> {
  const candidates = await getPosts(otherLang(post.data.lang));
  return candidates.find((other) => other.data.translationKey === post.data.translationKey);
}

export function readingMinutes(post: Post) {
  const words = (post.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
