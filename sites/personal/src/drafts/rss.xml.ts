import rss from '@astrojs/rss';
import { posts } from '../posts';
export async function GET({ site }) {
  return rss({
    site,
    title: 'weihyo',
    description: 'weihyo',
    items: (await posts()).map(({ id, data }) => ({
      title: data.title,
      pubDate: data.date,
      link: '/blog/' + id + '/',
    })),
  });
}
