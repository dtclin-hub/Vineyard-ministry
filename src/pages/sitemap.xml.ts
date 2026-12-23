import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { songs } from '../data/songs';

export const GET: APIRoute = async ({ site }) => {
  const ministries = (await getCollection('ministries')).sort((a, b) => a.data.order - b.data.order);
  const paths = [
    '/',
    '/visit/',
    '/beliefs/',
    ...ministries.map((ministry) => `/ministries/${ministry.id}/`),
    '/songs/',
    ...songs.map((song) => song.href),
  ];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
