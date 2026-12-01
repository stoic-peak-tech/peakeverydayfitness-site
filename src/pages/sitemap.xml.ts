import type { APIRoute } from 'astro';

// Lists every static page under src/pages, so new pages (FAQ, blog) appear automatically.
const pages = import.meta.glob('./**/*.{astro,md,mdx}');

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://peakeverydayfitness.com');
  const urls = Object.keys(pages)
    .filter((p) => !p.includes('[') && !/(^|\/)(404|500)\./.test(p))
    .map((p) => {
      const route = p
        .replace(/^\.\//, '')
        .replace(/\.(astro|md|mdx)$/, '')
        .replace(/(^|\/)index$/, '');
      return new URL(route ? `${route}/` : '', base).href;
    })
    .sort();

  const body = urls.map((loc) => `<url>\n<loc>${loc}</loc>\n</url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
