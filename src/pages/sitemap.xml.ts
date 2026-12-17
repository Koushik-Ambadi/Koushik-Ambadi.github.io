import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import projection from '../data/projection.json';
import { buildCanonicalUrl, escapeXml } from '../lib/seo';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const isPublicApproved = projection.publicApproval === true && projection.publicationState === 'approved_public';

  if (!isPublicApproved) {
    return new Response(
      '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n',
      { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
    );
  }

  const [projects, notes] = await Promise.all([
    getCollection('projects'),
    getCollection('notes')
  ]);

  const staticPaths = ['/', '/about', '/work', '/notes', '/contact'];
  const projectPaths = projects
    .sort((a, b) => a.data.order - b.data.order)
    .map((project) => `/work/${project.id}`);
  const notePaths = notes
    .sort((a, b) => a.data.order - b.data.order)
    .map((note) => `/notes/${note.id}`);

  const allPaths = [...staticPaths, ...projectPaths, ...notePaths];
  const lastmod = escapeXml(projection.generatedDate);

  const urls = allPaths
    .map((path) => {
      const loc = escapeXml(buildCanonicalUrl(path, site));
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
