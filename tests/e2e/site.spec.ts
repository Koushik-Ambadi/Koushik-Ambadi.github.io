import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import projection from '../../src/data/projection.json' with { type: 'json' };

const isPublicApproved = projection.publicApproval === true && projection.publicationState === 'approved_public';
const expectedRobotsPattern = isPublicApproved ? /index,\s*follow/ : /noindex/;
const routes = [
  '/',
  '/about',
  '/work',
  '/notes',
  '/contact',
  '/work/ai-server-harness',
  '/work/testrx-production',
  '/work/ipo-alerts',
  '/notes/llm-loss-masking-debug',
  '/notes/synthetic-fixture-defect-catching'
];

for (const route of routes) {
  test(`${route} renders without console errors or serious accessibility violations`, async ({ page }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto(route);
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', expectedRobotsPattern);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact ?? ''))).toEqual([]);
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
}

test('primary navigation and theme preference work', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Work', exact: true }).first().click();
  await expect(page).toHaveURL(/\/work$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Selected work');

  await page.getByRole('button', { name: /Switch .* theme/i }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('project and note detail routes render evidence boundaries and outbound tracking', async ({ page }) => {
  await page.goto('/work/testrx-retriever');
  await expect(page.getByText('Evidence boundary')).toBeVisible();
  await expect(page.getByText('Source inspected · benchmark results recorded')).toBeVisible();
  await expect(page.getByRole('link', { name: /View public repository/ })).toHaveAttribute('href', 'https://github.com/Koushik-Ambadi/testrx_retriever');

  await page.goto('/work/ai-server-harness');
  await expect(page.getByText('Evidence boundary')).toBeVisible();
  await expect(page.getByRole('link', { name: /View public repository/ })).toHaveAttribute('href', 'https://github.com/Koushik-Ambadi/ai-server-harness');
  await expect(page.getByRole('link', { name: /View public repository/ })).toHaveAttribute('data-track', 'outbound-project-repo');

  await page.goto('/work/testrx-production');
  await expect(page.getByText('Evidence boundary')).toBeVisible();
  await expect(page.getByRole('link', { name: /View public repository/ })).toHaveAttribute('href', 'https://github.com/Koushik-Ambadi/testrxProduction');

  await page.goto('/work/ipo-alerts');
  await expect(page.getByText('Evidence boundary')).toBeVisible();
  await expect(page.getByRole('link', { name: /View public repository/ })).toHaveCount(0);

  await page.goto('/notes/evidence-boundaries');
  await expect(page.getByText('Source status')).toBeVisible();
  await expect(page.getByText('Cross-project interpretation')).toBeVisible();

  await page.goto('/notes/llm-loss-masking-debug');
  await expect(page.getByText('Source status')).toBeVisible();
  await expect(page.getByText(/training loss and token accuracy stalled/i)).toBeVisible();

  await page.goto('/notes/synthetic-fixture-defect-catching');
  await expect(page.getByText('Source status')).toBeVisible();
  await expect(page.getByText(/10% peak-relative drawdown/i)).toBeVisible();
});

test('progressive filtering works on /work and passes WCAG AA checks', async ({ page }) => {
  await page.goto('/work');
  const cards = page.locator('[data-filter-item]');
  await expect(cards).toHaveCount(9);
  await expect(page.locator('[data-filter-count]')).toContainText('Showing 9 evidence-bounded case studies');

  await page.getByRole('group', { name: 'Filter by status' }).getByRole('button', { name: 'Experiment', exact: true }).click();
  await expect(page.locator('[data-filter-item]:visible')).toHaveCount(2);
  await expect(page.locator('[data-filter-count]')).toContainText('Showing 2 of 9 case studies');
  await expect(page).toHaveURL(/status=Experiment/);

  const filteredAxe = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(filteredAxe.violations.filter((v) => ['critical', 'serious'].includes(v.impact ?? ''))).toEqual([]);

  await page.getByRole('button', { name: 'Reset filters' }).first().click();
  await expect(page.locator('[data-filter-item]:visible')).toHaveCount(9);

  await page.getByRole('group', { name: 'Filter by tag' }).getByRole('button', { name: 'Qdrant', exact: true }).click();
  await expect(page.locator('[data-filter-item]:visible')).toHaveCount(2);

  await page.getByLabel('Search').fill('zzzz-nonexistent-query');
  await expect(page.locator('[data-filter-item]:visible')).toHaveCount(0);
  await expect(page.locator('[data-filter-empty]')).toBeVisible();
  await page.locator('[data-filter-empty]').getByRole('button', { name: 'Reset filters' }).click();
  await expect(page.locator('[data-filter-item]:visible')).toHaveCount(9);
});

test('progressive filtering works on /notes and passes WCAG AA checks', async ({ page }) => {
  await page.goto('/notes');
  await expect(page.locator('[data-filter-item]')).toHaveCount(5);
  await expect(page.locator('[data-filter-count]')).toContainText('Showing 5 evidence-bounded engineering notes');

  await page.getByRole('group', { name: 'Filter by kind' }).getByRole('button', { name: 'Decision note', exact: true }).click();
  await expect(page.locator('[data-filter-item]:visible')).toHaveCount(1);
  await expect(page.locator('[data-filter-count]')).toContainText('Showing 1 of 5 engineering notes');

  const filteredAxe = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(filteredAxe.violations.filter((v) => ['critical', 'serious'].includes(v.impact ?? ''))).toEqual([]);

  await page.getByRole('button', { name: 'Reset filters' }).first().click();
  await expect(page.locator('[data-filter-item]:visible')).toHaveCount(5);

  await page.getByRole('group', { name: 'Filter by tag' }).getByRole('button', { name: 'Evaluation', exact: true }).click();
  await expect(page.locator('[data-filter-item]:visible')).toHaveCount(2);
});

test('work and notes indexes remain usable with JavaScript disabled', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();

  await page.goto('/work');
  await expect(page.locator('[data-filter-item]')).toHaveCount(9);
  await expect(page.locator('.project-card-link').first()).toBeVisible();
  await expect(page.locator('.filter-controls')).toBeHidden();

  await page.goto('/notes');
  await expect(page.locator('[data-filter-item]')).toHaveCount(5);
  await expect(page.locator('.note-card').first()).toBeVisible();
  await expect(page.locator('.filter-controls')).toBeHidden();

  await context.close();
});

test('outbound [data-track] clicks dispatch site:track and GoatCounter events', async ({ page }) => {
  await page.goto('/work/testrx-production');
  const tracked = await page.evaluate(() => {
    const events: unknown[] = [];
    const gcCalls: unknown[] = [];
    window.addEventListener('site:track', (e) => events.push((e as CustomEvent).detail));
    (window as unknown as { goatcounter?: { count: (payload: unknown) => void } }).goatcounter = {
      count: (payload: unknown) => gcCalls.push(payload)
    };
    const link = document.querySelector<HTMLAnchorElement>('[data-track="outbound-project-repo"]');
    link?.addEventListener('click', (ev) => ev.preventDefault(), { once: true });
    link?.click();
    return { events, gcCalls };
  });

  expect(tracked.events).toEqual([
    {
      event: 'outbound-project-repo',
      label: 'TestRX Production Release',
      href: 'https://github.com/Koushik-Ambadi/testrxProduction'
    }
  ]);
  expect(tracked.gcCalls).toEqual([
    {
      path: 'event/outbound-project-repo',
      title: 'TestRX Production Release',
      event: true
    }
  ]);
});

test('professional contact links are active and private fields are absent', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.getByRole('link', { name: 'koushikambadi.jobs@gmail.com', exact: true }).first()).toHaveAttribute('href', 'mailto:koushikambadi.jobs@gmail.com');
  await expect(page.getByRole('link', { name: /github.com\/Koushik-Ambadi/ })).toHaveAttribute('href', 'https://github.com/Koushik-Ambadi');

  const body = await page.locator('body').innerText();
  expect(body).not.toMatch(/\b(?:5\s*lpa|9\s*lpa|verizon|9393002266)\b/i);
  expect(body).not.toMatch(/\[(?:Your|Add|Describe|YYYY|00|Primary|Professional|Current|City|Engineering|Domain|Technology)/i);
});

test('layout does not overflow at the active viewport', async ({ page }) => {
  for (const route of ['/', '/work', '/notes']) {
    await page.goto(route);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  }
});

test('SEO metadata, structured data, and discovery endpoints are valid', async ({ page, request }) => {
  await page.goto('/');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Ambadi Koushik/);
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://koushik-ambadi.github.io/og-image.png');
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', 'https://koushik-ambadi.github.io/og-image.png');

  if (isPublicApproved) {
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://koushik-ambadi.github.io/');
    const homeLdRaw = await page.locator('script[type="application/ld+json"]').textContent();
    const homeLd = JSON.parse(homeLdRaw ?? '{}');
    expect(homeLd['@context']).toBe('https://schema.org');
    expect(homeLd['@graph'].map((item: { '@type': string }) => item['@type'])).toEqual(expect.arrayContaining(['Person', 'WebSite']));
  }

  await page.goto('/work');
  if (isPublicApproved) {
    const workIndexLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}');
    expect(workIndexLd['@graph'].map((item: { '@type': string }) => item['@type'])).toEqual(
      expect.arrayContaining(['CollectionPage', 'BreadcrumbList'])
    );
  }

  await page.goto('/contact');
  if (isPublicApproved) {
    const contactLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}');
    expect(contactLd['@graph'].map((item: { '@type': string }) => item['@type'])).toEqual(
      expect.arrayContaining(['Person', 'ContactPage', 'BreadcrumbList'])
    );
  }

  await page.goto('/work/testrx-retriever');
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
  await expect(page.getByText('Cite / Reference')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Copy citation' })).toBeVisible();
  await expect(page.getByRole('link', { name: /View public repository/ })).toHaveAttribute('data-track', 'outbound-project-repo');

  if (isPublicApproved) {
    const workLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}');
    expect(workLd['@graph'].map((item: { '@type': string }) => item['@type'])).toEqual(
      expect.arrayContaining(['SoftwareSourceCode', 'BreadcrumbList'])
    );
  }

  await page.goto('/notes/evidence-boundaries');
  await expect(page.getByText('Cite / Reference')).toBeVisible();
  if (isPublicApproved) {
    const noteLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}');
    expect(noteLd['@graph'].map((item: { '@type': string }) => item['@type'])).toEqual(
      expect.arrayContaining(['TechArticle', 'BreadcrumbList'])
    );
  }

  const sitemapRes = await request.get('/sitemap.xml');
  expect(sitemapRes.status()).toBe(200);
  const sitemapText = await sitemapRes.text();
  expect(sitemapText).toContain('<urlset');
  expect(sitemapText).toContain('/work/ai-server-harness');
  expect(sitemapText).toContain('/work/testrx-production');
  expect(sitemapText).toContain('/work/ipo-alerts');
  expect(sitemapText).toContain('/notes/llm-loss-masking-debug');
  expect(sitemapText).toContain('/notes/synthetic-fixture-defect-catching');

  const rssRes = await request.get('/rss.xml');
  expect(rssRes.status()).toBe(200);
  const rssText = await rssRes.text();
  expect(rssText).toContain('<rss version="2.0"');
  expect(rssText).toContain('/notes/llm-loss-masking-debug');
  expect(rssText).toContain('/notes/synthetic-fixture-defect-catching');

  const llmsRes = await request.get('/llms.txt');
  expect(llmsRes.status()).toBe(200);
  const llmsText = await llmsRes.text();
  expect(llmsText).toContain('# Ambadi Koushik');
  expect(llmsText).toContain('/work/testrx-production');
  expect(llmsText).toContain('/notes/synthetic-fixture-defect-catching');
});
