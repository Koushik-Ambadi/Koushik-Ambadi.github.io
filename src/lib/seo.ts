import type { CollectionEntry } from 'astro:content';
import { site } from '../data/site';

export const SITE_FALLBACK_URL = 'https://koushik-ambadi.github.io';

/**
 * Normalize static file-format paths (e.g. /index.html, /about.html)
 * into clean canonical route paths (/, /about).
 */
export function normalizeRoutePath(pathname: string): string {
  if (!pathname || pathname === '/index.html') return '/';
  const withoutIndex = pathname.replace(/\/index\.html$/, '/');
  const withoutHtml = withoutIndex.replace(/\.html$/, '');
  return withoutHtml.startsWith('/') ? withoutHtml : `/${withoutHtml}`;
}

export function buildCanonicalUrl(pathname: string, siteBase?: URL | string): string {
  const base = siteBase ? siteBase.toString() : SITE_FALLBACK_URL;
  return new URL(normalizeRoutePath(pathname), base).toString();
}

export function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}

export function buildPersonAndWebSiteSchema(siteUrl: string, pageDescription: string) {
  const origin = new URL(siteUrl).origin;
  const personId = `${origin}/#person`;
  const websiteId = `${origin}/#website`;
  const sameAs = site.socials
    .map((social) => social.href)
    .filter((href) => href.startsWith('https://'));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: site.owner,
        alternateName: site.shortName,
        url: origin,
        jobTitle: 'AI/ML Engineer',
        description: site.intro,
        email: `mailto:${site.email}`,
        sameAs,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Hyderabad',
          addressCountry: 'IN'
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'SRM University-AP'
        },
        knowsAbout: [
          ...site.capabilities.map((cap) => cap.title),
          ...site.technicalStack
        ],
        makesOffer: site.collaborationScope.map((scope) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: scope.title,
            serviceType: scope.serviceType,
            description: scope.text,
            areaServed: ['Hyderabad, India', 'Remote']
          }
        }))
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: origin,
        name: site.owner,
        description: pageDescription,
        inLanguage: 'en',
        author: { '@id': personId }
      }
    ]
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
}

export function buildProjectSchema(
  project: CollectionEntry<'projects'>,
  canonicalUrl: string,
  siteBase?: URL | string
) {
  const origin = new URL(siteBase ? siteBase.toString() : SITE_FALLBACK_URL).origin;
  const workEntity: Record<string, unknown> = {
    '@type': project.data.publicUrl ? 'SoftwareSourceCode' : 'CreativeWork',
    '@id': `${canonicalUrl}#work`,
    name: project.data.title,
    description: project.data.summary,
    url: canonicalUrl,
    inLanguage: 'en',
    keywords: project.data.tags.join(', '),
    author: {
      '@type': 'Person',
      '@id': `${origin}/#person`,
      name: site.owner,
      url: origin
    }
  };

  if (project.data.publicUrl) {
    workEntity.codeRepository = project.data.publicUrl;
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      workEntity,
      buildBreadcrumbSchema([
        { name: 'Home', url: `${origin}/` },
        { name: 'Work', url: `${origin}/work` },
        { name: project.data.title, url: canonicalUrl }
      ])
    ]
  };
}

export function buildNoteSchema(
  note: CollectionEntry<'notes'>,
  canonicalUrl: string,
  siteBase?: URL | string
) {
  const origin = new URL(siteBase ? siteBase.toString() : SITE_FALLBACK_URL).origin;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${canonicalUrl}#article`,
        headline: note.data.title,
        description: note.data.description,
        url: canonicalUrl,
        inLanguage: 'en',
        articleSection: note.data.kind,
        keywords: note.data.tags.join(', '),
        author: {
          '@type': 'Person',
          '@id': `${origin}/#person`,
          name: site.owner,
          url: origin
        }
      },
      buildBreadcrumbSchema([
        { name: 'Home', url: `${origin}/` },
        { name: 'Notes', url: `${origin}/notes` },
        { name: note.data.title, url: canonicalUrl }
      ])
    ]
  };
}

export function buildCollectionPageSchema(
  kind: 'work' | 'notes',
  canonicalUrl: string,
  pageDescription: string,
  items: Array<{ title: string; url: string; description: string }>,
  siteBase?: URL | string
) {
  const origin = new URL(siteBase ? siteBase.toString() : SITE_FALLBACK_URL).origin;
  const pageName = kind === 'work' ? 'Work — Selected AI/ML, RAG, MCP & Python Systems' : 'Engineering Notes — RAG, MCP & Evaluation';
  const label = kind === 'work' ? 'Work' : 'Notes';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl}#collection`,
        url: canonicalUrl,
        name: pageName,
        description: pageDescription,
        inLanguage: 'en',
        author: { '@id': `${origin}/#person` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.title,
            description: item.description,
            url: item.url
          }))
        }
      },
      buildBreadcrumbSchema([
        { name: 'Home', url: `${origin}/` },
        { name: label, url: canonicalUrl }
      ])
    ]
  };
}

export function buildContactPageSchema(
  canonicalUrl: string,
  pageDescription: string,
  siteBase?: URL | string
) {
  const origin = new URL(siteBase ? siteBase.toString() : SITE_FALLBACK_URL).origin;
  const personSchema = buildPersonAndWebSiteSchema(canonicalUrl, pageDescription)['@graph'][0];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      personSchema,
      {
        '@type': 'ContactPage',
        '@id': `${canonicalUrl}#contact`,
        url: canonicalUrl,
        name: `Contact — ${site.owner}`,
        description: pageDescription,
        inLanguage: 'en',
        mainEntity: { '@id': `${origin}/#person` }
      },
      buildBreadcrumbSchema([
        { name: 'Home', url: `${origin}/` },
        { name: 'Contact', url: canonicalUrl }
      ])
    ]
  };
}
