import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { renderOgImage } from '../../lib/ogImage';

const tools = [
  { slug: 'drinks-per-week-checker', title: 'Drinks per week checker: is your drinking moderate?' },
  { slug: 'alcohol-savings-calculator', title: 'Alcohol savings calculator: money and calories saved' },
  { slug: '2-2-2-week-planner', title: '2-2-2 week planner: plan your two drink days' },
];

// One share image per blog post (/og/<slug>.png) and per tool (/og/tools-<slug>.png).
export async function getStaticPaths() {
  const posts = await getCollection('blog', (p) => !p.data.draft);
  return [
    ...posts.map((p) => ({ params: { slug: p.id }, props: { title: p.data.title, kicker: 'Guide' } })),
    ...tools.map((t) => ({ params: { slug: `tools-${t.slug}` }, props: { title: t.title, kicker: 'Free tool' } })),
  ];
}

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await renderOgImage(props.title as string, props.kicker as string)), {
    headers: { 'Content-Type': 'image/png' },
  });
