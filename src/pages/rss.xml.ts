import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import projection from '../data/projection.json';
import { site as siteConfig } from '../data/site';
import { buildCanonicalUrl, escapeXml } from '../lib/seo';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const isPublicApproved = projection.publicApproval === true && projection.publicationState === 'approved_public';
  const homeUrl = buildCanonicalUrl('/', site);
  const selfUrl = buildCanonicalUrl('/rss.xml', site);
  const buildDate = new Date(`${projection.generatedDate}T00:00:00Z`).toUTCString();

  const notes = isPublicApproved
    ? (await getCollection('notes')).sort((a, b) => a.data.order - b.data.order)
    : [];

  const items = notes
    .map((note) => {
      const link = buildCanonicalUrl(`/notes/${note.id}`, site);
      const categories = note.data.tags
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join('\n');
      return [
        '    <item>',
        `      <title>${escapeXml(note.data.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <description>${escapeXml(note.data.description)}</description>`,
        `      <pubDate>${escapeXml(buildDate)}</pubDate>`,
        categories,
        '    </item>'
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(`${siteConfig.owner} — Engineering Notes`)}</title>`,
    `    <link>${escapeXml(homeUrl)}</link>`,
    `    <description>${escapeXml('Decision notes, experiment logs, concept explanations, and handoffs with explicit evidence boundaries.')}</description>`,
    '    <language>en-us</language>',
    `    <lastBuildDate>${escapeXml(buildDate)}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(selfUrl)}" rel="self" type="application/rss+xml" />`,
    items,
    '  </channel>',
    '</rss>',
    ''
  ]
    .filter((line) => line !== '')
    .join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' }
  });
};
