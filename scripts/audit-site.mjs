import { mkdir, writeFile } from 'node:fs/promises';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

const url = process.env.SITE_AUDIT_URL ?? 'http://127.0.0.1:4321/';
const outputPath = 'test-results/lighthouse-home.json';
const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless', '--no-sandbox'] });

try {
  const result = await lighthouse(url, {
    port: chrome.port,
    output: 'json',
    onlyCategories: ['performance', 'accessibility', 'best-practices']
  });

  if (!result) throw new Error('Lighthouse returned no result.');

  await mkdir('test-results', { recursive: true });
  await writeFile(outputPath, result.report);

  const scores = Object.fromEntries(
    Object.entries(result.lhr.categories).map(([key, category]) => [key, Math.round((category.score ?? 0) * 100)])
  );
  const metrics = {
    firstContentfulPaint: result.lhr.audits['first-contentful-paint'].displayValue,
    largestContentfulPaint: result.lhr.audits['largest-contentful-paint'].displayValue,
    totalBlockingTime: result.lhr.audits['total-blocking-time'].displayValue,
    cumulativeLayoutShift: result.lhr.audits['cumulative-layout-shift'].displayValue
  };

  console.log(JSON.stringify({ url, scores, metrics, outputPath }, null, 2));
} finally {
  chrome.kill();
}
