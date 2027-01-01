import { getCollection } from 'astro:content';
export async function posts() {
  return (await getCollection('blog')).sort((a, b) => +b.data.date - +a.data.date);
}
