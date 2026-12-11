import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const axeClean = async (page: Page) => {
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
};

test('personal mode: name your business and rival, play locally, survive reload, never rank', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('bb-api-url', '/api-mock'));
  await page.goto('/personal');
  await expect(page.getByRole('heading', { name: 'Personal mode', level: 1 })).toBeVisible();
  await axeClean(page);
  await page.getByRole('button', { name: 'Start my battle' }).click();
  await expect(page.getByRole('alert')).toContainText('Enter your business name');
  await page.getByLabel('Your business').fill('Corner Store');
  await page.getByLabel('Your rival').fill('Big Box Co');
  await page.getByRole('button', { name: /Local service business/ }).click();
  await page.getByRole('button', { name: 'Start my battle' }).click();
  await expect(page).toHaveURL(/\/session\/.+\/brief/);
  await expect(page.getByText('Corner Store').first()).toBeVisible();
  await page.reload();
  await expect(page.getByText('Corner Store').first()).toBeVisible();
  for (let i = 0; i < 5; i++) {
    if (/final/.test(page.url())) break;
    await page.goto(page.url().replace(/\/[^/]+$/, '/decision'));
    if (/final/.test(page.url())) break;
    await page.getByRole('group', { name: 'Strategy options' }).getByRole('button').first().click();
    await page.getByRole('button', { name: /Lock decision/ }).click();
    await expect(page).toHaveURL(/results|final/);
    if (await page.getByRole('link', { name: 'See final report' }).count()) { await page.getByRole('link', { name: 'See final report' }).click(); break; }
  }
  await page.goto(page.url().replace(/\/[^/]+$/, '/final'));
  await expect(page.getByText(/Corner Store/).first()).toBeVisible();
  await expect(page.getByRole('region', { name: 'Leaderboard' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Challenge a friend' })).toHaveCount(0);
  await axeClean(page);
  await page.goto('/personal');
  await expect(page.getByRole('heading', { name: 'Your battles' })).toBeVisible();
  await expect(page.getByText('Big Box Co')).toBeVisible();
});
