import { readFile, stat } from 'node:fs/promises';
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
  'notes/evidence-boundaries.html',
  'notes/retrieval-metrics.html',
  'notes/unfinished-multi-agent-system.html'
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

for (const [route, html] of htmlByRoute) {
  const h1Count = (html.match(/<h1(?:\s|>)/g) || []).length;
  if (h1Count !== 1) failures.push(`${route}: expected exactly one h1, found ${h1Count}`);
  if (!html.includes('<html lang="en"')) failures.push(`${route}: missing document language`);
  if (!html.includes('name="viewport"')) failures.push(`${route}: missing viewport metadata`);
  if (isPublicApproved) {
    if (!html.includes('content="index, follow"')) failures.push(`${route}: public robots meta missing`);
    if (html.includes('noindex')) failures.push(`${route}: approved public build must not emit noindex`);
  } else {
    if (!html.includes('noindex, nofollow, noarchive')) failures.push(`${route}: preview robots guard missing`);
  }
  if (!html.includes('class="skip-link"')) failures.push(`${route}: skip link missing`);
  if (/([A-Z]:\\|file:\/\/)/.test(html)) failures.push(`${route}: contains a private machine path`);
  if (/\[(?:Your|Add|Describe|YYYY|00|Primary|Professional|Current|City|Engineering|Domain|Technology)/i.test(html)) {
    failures.push(`${route}: contains an unresolved content placeholder`);
  }
  if (/href=["']#["']/.test(html)) failures.push(`${route}: contains an inactive placeholder link`);
  if (/\b(?:5\s*lpa|9\s*lpa|verizon|9393002266)\b/i.test(html)) failures.push(`${route}: contains prohibited private profile data`);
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
for (const entry of projection.entries ?? []) {
  if (entry.approval === 'placeholder_only' && entry.claimIds?.length) {
    failures.push(`projection: placeholder entry ${entry.id} must not cite claim IDs`);
  }
  if (entry.approval === 'review_required' && !entry.claimIds?.length) {
    failures.push(`projection: review-required entry ${entry.id} must cite claim IDs`);
  }
  if (entry.claimIds?.includes('PWP-C011')) failures.push(`projection: ${entry.id} includes never-publish compensation claim PWP-C011`);
}

if (failures.length) {
  console.error(`Build validation failed (${failures.length}):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}

console.log(`Build validation passed: ${expectedRoutes.length} routes, preview guards, projection invariants, and basic document structure.`);
