import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const axeClean = async (page: import('@playwright/test').Page) => {
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
};

test('Archive footage unlocks after the round is decided, loads nothing from YouTube until played, and the deeper dive follows the battle', async ({ page }) => {
  const yt: string[] = [];
  page.on('request', (r) => { if (/youtube|ytimg/.test(r.url())) yt.push(r.url()); });
  await page.goto('/battles/bb001-s04-new-coke-decision/setup');
  await page.getByRole('complementary', { name: 'Your battle setup' }).getByRole('button', { name: /^Coca-Cola/ }).click();
  await page.getByRole('button', { name: 'Launch battle' }).click();
  await page.getByRole('link', { name: /Continue to war room/ }).click();
  // No footage or books before the decision.
  await expect(page.locator('.clip, .deeper')).toHaveCount(0);
  for (let r = 0; r < 3; r++) {
    await page.getByRole('link', { name: /Make the call/ }).click();
    await page.getByRole('group', { name: 'Strategy options' }).getByRole('button').first().click();
    await page.getByRole('button', { name: /Lock decision/ }).click();
    await page.waitForURL(/results/);
    if (r === 0) {
      const play = page.getByRole('button', { name: /Play archive footage: 1985: Coca-Cola launches new Coke/ });
      await expect(play).toBeVisible();
      await expect(page.getByText('From CBS Evening News on YouTube.')).toBeVisible();
      await axeClean(page);
      expect(yt).toEqual([]);
      await play.click();
      await expect(page.locator('iframe[src^="https://www.youtube-nocookie.com/embed/a8j97dOLsyk"]')).toHaveCount(1);
    } else {
      await expect(page.locator('.clip')).toHaveCount(0);
    }
    await page.getByRole('link', { name: /On to round|See final report/ }).click();
  }
  await expect(page.getByRole('heading', { name: 'Go deeper' })).toBeVisible();
  // This rivalry's 4 books (1 sold on Bookshop.org) plus the 12-book Strategy Shelf.
  await expect(page.getByRole('heading', { name: 'Read about this rivalry' })).toBeVisible();
  await expect(page.getByText(/Strategy Shelf: 12 classics/)).toBeVisible();
  await expect(page.getByRole('link', { name: 'Buy at Bookshop.org' })).toHaveCount(13);
  await expect(page.getByRole('link', { name: 'Buy at Bookshop.org' }).first()).toHaveAttribute('href', /^https:\/\/bookshop\.org\/a\/133044\/9780465029174$/);
  await expect(page.getByText(/affiliate links/)).toBeVisible();
  await expect(page.getByRole('link', { name: 'Find it at a library' })).toHaveCount(16);
  await expect(page.getByRole('link', { name: 'Find it at a library' }).first()).toHaveAttribute('href', /worldcat\.org.*9780553051773/);
  await axeClean(page);
});
