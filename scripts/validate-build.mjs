import { readdir, readFile, stat } from 'node:fs/promises';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const dist = new URL('../dist/', import.meta.url);
const expectedRoutes = [
  'index.html',
  'about.html',
  'work.html',
  'notes.html',
  'contact.html',
  '404.html',
  'work/testrx-retriever.html',
  'work/review-agent.html',
  'work/modular-finance-workbench.html',
  'work/personal-assistant.html',
  'work/opportunity-intelligence.html',
  'work/auto-ppt.html',
  'work/ai-server-harness.html',
  'work/testrx-production.html',
  'work/ipo-alerts.html',
  'notes/evidence-boundaries.html',
  'notes/retrieval-metrics.html',
  'notes/unfinished-multi-agent-system.html',
  'notes/llm-loss-masking-debug.html',
  'notes/synthetic-fixture-defect-catching.html'
];

const failures = [];
const htmlByRoute = new Map();
const projection = JSON.parse(await readFile(new URL('../src/data/projection.json', import.meta.url), 'utf8'));
const isPublicApproved = projection.publicApproval === true && projection.publicationState === 'approved_public';

for (const route of expectedRoutes) {
  const url = new URL(route, dist);
  try {
    const info = await stat(url);
    if (info.size < 500) failures.push(`${route}: unexpectedly small output (${info.size} bytes)`);
    htmlByRoute.set(route, await readFile(url, 'utf8'));
  } catch {
    failures.push(`${route}: missing build output`);
  }
}

const structuredDataRoutes = new Set(expectedRoutes.filter((route) => route !== '404.html'));

async function collectJsAssetSizes(dirUrl, prefix = '') {
  const sizes = new Map();
  let entries = [];
  try {
    entries = await readdir(dirUrl, { withFileTypes: true });
  } catch {
    return sizes;
  }
  for (const entry of entries) {
    const nextPath = `${prefix}${entry.name}`;
    const childUrl = new URL(entry.isDirectory() ? `${entry.name}/` : entry.name, dirUrl);
    if (entry.isDirectory()) {
      for (const [k, v] of await collectJsAssetSizes(childUrl, `${nextPath}/`)) {
        sizes.set(k, v);
      }
    } else if (entry.name.endsWith('.js')) {
      const info = await stat(childUrl);
      sizes.set(`/${nextPath}`, info.size);
    }
  }
  return sizes;
}

const jsAssets = await collectJsAssetSizes(dist);
const totalEmittedJsBytes = Array.from(jsAssets.values()).reduce((sum, size) => sum + size, 0);
if (totalEmittedJsBytes >= 3072) {
  failures.push(`client JS budget: bundled JS exceeds 3 KB limit (${totalEmittedJsBytes} bytes)`);
}

let filterScriptFound = totalEmittedJsBytes > 0;

for (const [route, html] of htmlByRoute) {
  const h1Count = (html.match(/<h1(?:\s|>)/g) || []).length;
  if (h1Count !== 1) failures.push(`${route}: expected exactly one h1, found ${h1Count}`);
  if (!html.includes('<html lang="en"')) failures.push(`${route}: missing document language`);
  if (!html.includes('name="viewport"')) failures.push(`${route}: missing viewport metadata`);
  const allowIndex = isPublicApproved && route !== '404.html';
  if (allowIndex) {
    if (!html.includes('content="index, follow"')) failures.push(`${route}: public robots meta missing`);
    if (html.includes('noindex')) failures.push(`${route}: approved public build must not emit noindex`);
    if (!/<link rel="canonical" href="https:\/\/koushik-ambadi\.github\.io\/[^"]*">/.test(html)) {
      failures.push(`${route}: missing canonical URL`);
    }
    if (/rel="canonical" href="[^"]*\.html"/.test(html)) {
      failures.push(`${route}: canonical URL must not end with .html`);
    }
  } else {
    if (!html.includes('noindex, nofollow, noarchive')) failures.push(`${route}: preview robots guard missing`);
  }
  for (const prop of ['og:title', 'og:description', 'og:type', 'og:url', 'og:image', 'og:site_name']) {
    if (!html.includes(`property="${prop}"`)) failures.push(`${route}: missing ${prop} meta tag`);
  }
  for (const name of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
    if (!html.includes(`name="${name}"`)) failures.push(`${route}: missing ${name} meta tag`);
  }
  if (allowIndex && structuredDataRoutes.has(route)) {
    const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if (!ldMatch) {
      failures.push(`${route}: missing JSON-LD structured data`);
    } else {
      try {
        const parsed = JSON.parse(ldMatch[1]);
        if (parsed['@context'] !== 'https://schema.org') {
          failures.push(`${route}: JSON-LD missing schema.org @context`);
        }
      } catch (err) {
        failures.push(`${route}: invalid JSON-LD (${err.message})`);
      }
    }
  }

  let routeClientJsBytes = 0;
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    const attrs = match[1] ?? '';
    const body = match[2] ?? '';
    if (/type=["']application\/ld\+json["']/.test(attrs)) continue;
    const srcMatch = attrs.match(/\bsrc=["']([^"']+)["']/);
    if (srcMatch) {
      const srcPath = srcMatch[1];
      if (jsAssets.has(srcPath)) routeClientJsBytes += jsAssets.get(srcPath);
    } else {
      const inlineBytes = Buffer.byteLength(body, 'utf8');
      routeClientJsBytes += inlineBytes;
      if (/type=["']module["']/.test(attrs) && (route === 'work.html' || route === 'notes.html')) {
        filterScriptFound = true;
        if (inlineBytes >= 3072) {
          failures.push(`${route}: filter module exceeds 3 KB limit (${inlineBytes} bytes)`);
        }
      }
    }
  }
  if (routeClientJsBytes >= 5120) {
    failures.push(`${route}: total client JS exceeds 5 KB limit (${routeClientJsBytes} bytes)`);
  }

  if (!html.includes('class="skip-link"')) failures.push(`${route}: skip link missing`);
  if (/([A-Z]:\\|file:\/\/)/.test(html)) failures.push(`${route}: contains a private machine path`);
  if (/\[(?:Your|Add|Describe|YYYY|00|Primary|Professional|Current|City|Engineering|Domain|Technology)/i.test(html)) {
    failures.push(`${route}: contains an unresolved content placeholder`);
  }
  if (/href=["']#["']/.test(html)) failures.push(`${route}: contains an inactive placeholder link`);
  if (/\b(?:5\s*lpa|9\s*lpa|verizon|9393002266)\b/i.test(html)) failures.push(`${route}: contains prohibited private profile data`);
  if (/github\.com\/Koushik-Ambadi\/(?:ipo-alerts|llm-finetuning|predictive-Network-Maintenance|QuantPortfolioAnalytics|personal-assistant|auto_ppt_generator)/i.test(html)) {
    failures.push(`${route}: exposes a private repository link`);
  }
}

const workHtml = htmlByRoute.get('work.html') ?? '';
if (!workHtml.includes('data-filter-root') || !workHtml.includes('data-status=') || !workHtml.includes('data-tags=')) {
  failures.push('work.html: missing progressive-enhancement filter attributes');
}
const notesHtml = htmlByRoute.get('notes.html') ?? '';
if (!notesHtml.includes('data-filter-root') || !notesHtml.includes('data-kind=') || !notesHtml.includes('data-tags=')) {
  failures.push('notes.html: missing progressive-enhancement filter attributes');
}
if (!filterScriptFound) {
  failures.push('client JS budget: expected compiled progressive-enhancement filter script on work/notes');
}

for (const endpoint of ['sitemap.xml', 'rss.xml', 'llms.txt', 'og-image.png']) {
  const url = new URL(endpoint, dist);
  try {
    const info = await stat(url);
    if (info.size < 40) failures.push(`${endpoint}: unexpectedly small output (${info.size} bytes)`);
  } catch {
    failures.push(`${endpoint}: missing build output`);
  }
}

if (isPublicApproved) {
  const sitemap = await readFile(new URL('sitemap.xml', dist), 'utf8').catch(() => '');
  if (!sitemap.includes('<urlset') || !sitemap.includes('<lastmod>')) {
    failures.push('sitemap.xml: missing urlset or lastmod');
  }
  for (const expectedPath of [
    'https://koushik-ambadi.github.io/',
    'https://koushik-ambadi.github.io/work/testrx-retriever',
    'https://koushik-ambadi.github.io/work/ai-server-harness',
    'https://koushik-ambadi.github.io/work/testrx-production',
    'https://koushik-ambadi.github.io/work/ipo-alerts',
    'https://koushik-ambadi.github.io/notes/evidence-boundaries',
    'https://koushik-ambadi.github.io/notes/llm-loss-masking-debug',
    'https://koushik-ambadi.github.io/notes/synthetic-fixture-defect-catching'
  ]) {
    if (!sitemap.includes(`<loc>${expectedPath}</loc>`)) {
      failures.push(`sitemap.xml: missing <loc>${expectedPath}</loc>`);
    }
  }
  if (sitemap.includes('404')) failures.push('sitemap.xml: must not include 404 route');

  const rss = await readFile(new URL('rss.xml', dist), 'utf8').catch(() => '');
  if (!rss.includes('<rss version="2.0"') || !rss.includes('<item>')) {
    failures.push('rss.xml: missing RSS 2.0 channel or items');
  }
  for (const expectedNote of [
    'https://koushik-ambadi.github.io/notes/evidence-boundaries',
    'https://koushik-ambadi.github.io/notes/llm-loss-masking-debug',
    'https://koushik-ambadi.github.io/notes/synthetic-fixture-defect-catching'
  ]) {
    if (!rss.includes(expectedNote)) {
      failures.push(`rss.xml: missing expected note item ${expectedNote}`);
    }
  }

  const llms = await readFile(new URL('llms.txt', dist), 'utf8').catch(() => '');
  for (const requiredText of [
    '# Ambadi Koushik',
    '## Capabilities & Technical Stack',
    '## Engagement & Collaboration Scope',
    'https://koushik-ambadi.github.io/work/testrx-retriever',
    'https://koushik-ambadi.github.io/work/ai-server-harness',
    'https://koushik-ambadi.github.io/work/testrx-production',
    'https://koushik-ambadi.github.io/work/ipo-alerts',
    'https://koushik-ambadi.github.io/notes/llm-loss-masking-debug',
    'https://koushik-ambadi.github.io/notes/synthetic-fixture-defect-catching'
  ]) {
    if (!llms.includes(requiredText)) {
      failures.push(`llms.txt: missing ${requiredText}`);
    }
  }
}

const robots = await readFile(new URL('../public/robots.txt', import.meta.url), 'utf8');
if (!isPublicApproved && !/Disallow:\s*\//.test(robots)) {
  failures.push('robots.txt: private-preview deny rule missing');
}
if (isPublicApproved && /Disallow:\s*\/\s*$/m.test(robots)) {
  failures.push('robots.txt: approved public build must not disallow all crawling');
}

const projectionSchema = JSON.parse(await readFile(new URL('../schemas/projection.schema.json', import.meta.url), 'utf8'));
const ajv = new Ajv2020({ allErrors: true, strict: true });
addFormats(ajv);
const validateProjection = ajv.compile(projectionSchema);

if (!validateProjection(projection)) {
  for (const error of validateProjection.errors ?? []) {
    failures.push(`projection schema ${error.instancePath || '/'}: ${error.message}`);
  }
}

if (projection.schemaVersion !== 1) failures.push('projection: unsupported schema version');
if (projection.publicationState === 'placeholder_preview' && projection.publicApproval !== false) {
  failures.push('projection: placeholder preview cannot be publicly approved');
}
if (projection.publicationState === 'review_required' && projection.publicApproval !== false) {
  failures.push('projection: review-required content cannot be publicly approved');
}
const registeredClaimIds = new Set();
for (const entry of projection.entries ?? []) {
  if (entry.approval === 'placeholder_only' && entry.claimIds?.length) {
    failures.push(`projection: placeholder entry ${entry.id} must not cite claim IDs`);
  }
  if (entry.approval === 'review_required' && !entry.claimIds?.length) {
    failures.push(`projection: review-required entry ${entry.id} must cite claim IDs`);
  }
  if (entry.claimIds?.includes('PWP-C011')) failures.push(`projection: ${entry.id} includes never-publish compensation claim PWP-C011`);
  for (const cid of entry.claimIds ?? []) registeredClaimIds.add(cid);
}
for (const requiredClaimId of [
  'HARNESS-C001',
  'TESTRX_PROD-C001',
  'TESTRX_PROD-C002',
  'TESTRX_PROD-C003',
  'TESTRX_PROD-C004',
  'IPO-C001',
  'IPO-C002',
  'IPO-C003',
  'FINETUNE-C001',
  'FINETUNE-C002',
  'FINETUNE-C003',
  'MAINTENANCE-C001',
  'QUANT-C001'
]) {
  if (!registeredClaimIds.has(requiredClaimId)) {
    failures.push(`projection: missing expected claim ID ${requiredClaimId}`);
  }
}

if (failures.length) {
  console.error(`Build validation failed (${failures.length}):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}

console.log(`Build validation passed: ${expectedRoutes.length} routes, ${totalEmittedJsBytes}B bundled JS, projection invariants, and basic document structure.`);
