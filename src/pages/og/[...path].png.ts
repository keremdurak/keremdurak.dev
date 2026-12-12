import type { APIRoute, InferGetStaticPropsType } from 'astro';
import { languages } from '../../i18n/ui';
import { renderOgImage } from '../../lib/og-image';
import { getPosts } from '../../lib/posts';

export async function getStaticPaths() {
  const posts = (await Promise.all(languages.map(getPosts))).flat();
  return [
    {
      params: { path: 'default' },
      // Same wording as the LinkedIn cover.
      props: {
        title: 'Building AI-native software, safely.',
        topics: 'AI-NATIVE SDLC · AI SECURITY · ENERGY',
        footer: 'From requirement to production, with humans at the gates.',
      },
    },
    ...posts.map((post) => ({
      params: { path: post.id },
      props: {
        title: post.data.title,
        topics: post.data.tags.slice(0, 3).join(' · ') || undefined,
        footer: 'Kerem Durak, keremdurak.dev',
      },
    })),
  ];
}

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = async ({ props }) =>
  new Response(new Uint8Array(await renderOgImage(props)), {
    headers: { 'Content-Type': 'image/png' },
  });
