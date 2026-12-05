import { getCollection } from 'astro:content';

/** Published (non-draft) blog posts, newest first. */
export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** FAQ entries in display order. */
export async function getFaqs() {
  const items = await getCollection('faq');
  return items.sort((a, b) => a.data.order - b.data.order);
}
