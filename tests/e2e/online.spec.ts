import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const axeClean = async (page: Page) => {
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
};

/** Serves /api-mock/* from the real worker app (in-memory store), same origin so the CSP allows it. */
/** Forwards /api-mock/* to the local API (scripts/dev-api.ts), same origin so the CSP allows it. Each test gets a fresh path prefix-free store reset. */
async function withApi(page: Page) {
  await page.addInitScript(() => localStorage.setItem('bb-api-url', '/api-mock'));
  await page.route('**/api-mock/**', async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const res = await fetch(`http://localhost:8788${url.pathname.replace('/api-mock', '')}${url.search}`, {
      method: req.method(), headers: { 'content-type': 'application/json', ...(req.headers().authorization ? { authorization: req.headers().authorization! } : {}) },
      body: ['GET', 'HEAD'].includes(req.method()) ? undefined : req.postData() ?? undefined,
    });
    await route.fulfill({ status: res.status, contentType: 'application/json', body: await res.text() });
  });
}

async function finishQuickBattle(page: Page) {
  await page.goto('/battles/fizz-frontier/setup');
  await page.getByRole('button', { name: 'Launch battle' }).click();
  for (let i = 0; i < 3; i++) {
    await page.goto(page.url().replace(/\/[^/]+$/, '/decision'));
    await page.getByRole('group', { name: 'Strategy options' }).getByRole('button').first().click();
    await page.getByRole('button', { name: /Lock decision/ }).click();
    await expect(page).toHaveURL(/results/);
  }
  await page.goto(page.url().replace(/\/[^/]+$/, '/final'));
}

test('posts a finished battle to the leaderboard with a generated name, verified by server replay', async ({ page }) => {
  await withApi(page);
  await finishQuickBattle(page);
  const lb = page.getByRole('region', { name: 'Leaderboard' });
  await expect(lb.getByRole('button', { name: 'Join and post my score' })).toBeVisible();
  await lb.getByRole('button', { name: 'Join and post my score' }).click();
  await expect(lb.getByRole('status')).toContainText(/Ranked #\d+ of \d+ with \d+/);
  await expect(lb.getByRole('table')).toContainText('(you)');
  await axeClean(page);

  await page.goto('/settings');
  const online = page.getByRole('region', { name: 'Leaderboards' });
  const before = await online.getByText('Your public name:').textContent();
  await online.getByRole('button', { name: /New name/ }).click();
  await expect(online.getByText('Your public name:')).not.toHaveText(before!);
  await axeClean(page);

  await page.goto('/rankings');
  await expect(page.getByRole('heading', { name: 'Rankings', level: 1 })).toBeVisible();
  await expect(page.getByText('No ranked runs yet. Be the first.')).toBeVisible();
  await axeClean(page);
});

test('without an API the leaderboard stays hidden and rankings say so', async ({ page }) => {
  await finishQuickBattle(page);
  await expect(page.getByRole('region', { name: 'Leaderboard' })).toHaveCount(0);
  await page.goto('/rankings');
  await expect(page.getByText(/not switched on yet/)).toBeVisible();
});
