import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import projection from '../../src/data/projection.json' with { type: 'json' };

const isPublicApproved = projection.publicApproval === true && projection.publicationState === 'approved_public';
const expectedRobotsPattern = isPublicApproved ? /index,\s*follow/ : /noindex/;
const routes = ['/', '/about', '/work', '/notes', '/contact'];

for (const route of routes) {
  test(`${route} renders without serious accessibility violations`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', expectedRobotsPattern);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact ?? ''))).toEqual([]);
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

test('project and note detail routes render evidence boundaries', async ({ page }) => {
  await page.goto('/work/testrx-retriever');
  await expect(page.getByText('Evidence boundary')).toBeVisible();
  await expect(page.getByText('Source inspected · benchmark results recorded')).toBeVisible();
  await expect(page.getByRole('link', { name: /View public repository/ })).toHaveAttribute('href', 'https://github.com/Koushik-Ambadi/testrx_retriever');

  await page.goto('/notes/evidence-boundaries');
  await expect(page.getByText('Source status')).toBeVisible();
  await expect(page.getByText('Cross-project interpretation')).toBeVisible();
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
  await page.goto('/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
