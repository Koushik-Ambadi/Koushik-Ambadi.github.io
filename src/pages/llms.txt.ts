import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import projection from '../data/projection.json';
import { site as siteConfig } from '../data/site';
import { buildCanonicalUrl } from '../lib/seo';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const isPublicApproved = projection.publicApproval === true && projection.publicationState === 'approved_public';

  if (!isPublicApproved) {
    return new Response(
      `# ${siteConfig.owner}\n\n> Private preview build. Public indexing and LLM citation are disabled until publication approval.\n`,
      { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
    );
  }

  const [projects, notes] = await Promise.all([
    getCollection('projects'),
    getCollection('notes')
  ]);

  const sortedProjects = projects.sort((a, b) => a.data.order - b.data.order);
  const sortedNotes = notes.sort((a, b) => a.data.order - b.data.order);

  const lines: string[] = [
    `# ${siteConfig.owner}`,
    '',
    `> ${siteConfig.role} (${siteConfig.location}). ${siteConfig.intro}`,
    '',
    '## Identity & Profiles',
    `- Role: ${siteConfig.role}`,
    `- Location: ${siteConfig.location}`,
    `- Availability: ${siteConfig.availability}`,
    ...siteConfig.socials.map((social) => `- ${social.label}: ${social.href}`),
    '',
    '## Capabilities & Technical Stack',
    ...siteConfig.capabilities.map((cap) => `- ${cap.title}: ${cap.text}`),
    `- Core Stack: ${siteConfig.technicalStack.join(', ')}`,
    '',
    '## Engagement & Collaboration Scope',
    ...siteConfig.collaborationScope.map((scope) => `- ${scope.title}: ${scope.text}`),
    '',
    '## Core Pages',
    `- [Home](${buildCanonicalUrl('/', site)}): Overview, selected work, working method, and field notes`,
    `- [About](${buildCanonicalUrl('/about', site)}): Career path, capabilities, and engineering principles`,
    `- [Work](${buildCanonicalUrl('/work', site)}): Complete index of evidence-bounded case studies`,
    `- [Notes](${buildCanonicalUrl('/notes', site)}): Decision notes, experiment logs, and handoffs`,
    `- [Contact](${buildCanonicalUrl('/contact', site)}): Professional contact details and conversation prompts`,
    `- [RSS Feed](${buildCanonicalUrl('/rss.xml', site)}): Syndication feed for engineering notes`,
    `- [Sitemap](${buildCanonicalUrl('/sitemap.xml', site)}): Complete URL index`,
    '',
    '## Selected Work',
    ...sortedProjects.map((project) => {
      const url = buildCanonicalUrl(`/work/${project.id}`, site);
      const repoSuffix = project.data.publicUrl ? ` (repo: ${project.data.publicUrl})` : '';
      return `- [${project.data.title}](${url}): ${project.data.summary} [Evidence: ${project.data.evidence.sourceLabel}]${repoSuffix}`;
    }),
    '',
    '## Engineering Notes',
    ...sortedNotes.map((note) => {
      const url = buildCanonicalUrl(`/notes/${note.id}`, site);
      return `- [${note.data.title}](${url}) (${note.data.kind}, ${note.data.dateLabel}): ${note.data.description}`;
    }),
    '',
    '## Citation & Evidence Policy',
    `- Publication state: ${projection.publicationState} (KB revision ${projection.kbRevision}, generated ${projection.generatedDate}).`,
    '- Cite canonical URLs directly. Preserve explicit evidence boundaries and limitations recorded on each project and note page.',
    ''
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
};
