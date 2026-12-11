import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const axeClean = async (page: Page) => {
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
};

test('Blitz clock locks a move at zero; rival transmission, announcer and hype meter show; challenge link replays and compares', async ({ page, context }) => {
  await page.clock.install();
  await page.addInitScript(() => {
    // Force the clipboard path and capture what would be copied.
    Object.defineProperty(navigator, 'share', { value: undefined, configurable: true });
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (t: string) => { (window as unknown as { __copied: string }).__copied = t; } }, configurable: true });
  });
  await page.goto('/battles/fizz-frontier/setup');
  await page.getByRole('button', { name: /^Torque Pop/ }).click();
  await page.getByRole('checkbox', { name: /Blitz mode/ }).check();
  await expect(page.getByText('Solo, Blitz')).toBeVisible();
  await page.getByRole('button', { name: 'Launch battle' }).click();
  await page.getByRole('link', { name: /Continue to war room/ }).click();

  await expect(page.getByRole('complementary', { name: /war room$/ })).toBeVisible();
  await expect(page.getByText('Trash talk from a fictional rival.')).toBeVisible();
  await expect(page.getByText('Hype', { exact: true })).toBeVisible();
  await axeClean(page);

  for (let round = 1; round <= 3; round++) {
    await page.getByRole('link', { name: /Make the call/ }).click();
    await expect(page.getByRole('timer')).toBeVisible();
    if (round === 1) {
      await axeClean(page);
      // Let the clock run out with nothing selected: the cheapest affordable move locks in.
      await page.clock.fastForward(46_000);
    } else {
      await page.getByRole('group', { name: 'Strategy options' }).getByRole('button').first().click();
      await page.getByRole('button', { name: /Lock decision/ }).click();
    }
    await page.clock.runFor(3000);
    await page.waitForURL(/results/);
    await expect(page.getByRole('region', { name: 'Play-by-play' })).toBeVisible();
    if (round === 1) await axeClean(page);
    await page.clock.runFor(2000);
    if (round < 3) await page.getByRole('link', { name: `On to round ${round + 1}` }).click();
    else await page.getByRole('link', { name: 'See final report' }).click();
  }

  await expect(page).toHaveURL(/final/);
  await page.clock.runFor(2000);
  await page.getByRole('button', { name: 'Challenge a friend' }).click();
  await expect(page.getByText('Challenge link copied. Paste it to a friend.')).toBeVisible();
  const copied = await page.evaluate(() => (window as unknown as { __copied: string }).__copied);
  const url = copied.match(/https?:\/\/\S+\/challenge\/[\w-]+/)![0];
  await expect(page.getByLabel('Challenge link')).toHaveValue(url);
  const myScore = Number(copied.match(/scored (\d+)\/1000/)![1]);
  await axeClean(page);

  const friend = await context.newPage();
  await friend.goto(url);
  await expect(friend.getByText(new RegExp(`${myScore}`)).first()).toBeVisible();
  await axeClean(friend);

  const tampered = url.replace(/challenge\/[\w-]+/, 'challenge/' + Buffer.from(JSON.stringify({ v: 1, slug: 'fizz-frontier', ver: 1, setup: { seed: 'x', side: 'torque', difficulty: 'god', format: 'quick' }, choices: [], from: 'x' })).toString('base64url'));
  await friend.goto(tampered);
  await expect(friend.getByRole('heading', { level: 1 })).toContainText(/link/i);
});

test('Trophy room shelves and the sealed daily dossier', async ({ page }) => {
  await page.goto('/hq');
  await expect(page.getByRole('heading', { name: 'Trophy room' })).toBeVisible();
  for (const t of ['Gold', 'Silver', 'Bronze']) await expect(page.getByRole('heading', { name: new RegExp(`^${t}`) })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Skill tree' })).toBeVisible();
  await expect(page.getByText('Untested')).toHaveCount(5);
  await axeClean(page);
  await page.goto('/daily');
  await expect(page.getByText('No streak yet')).toBeVisible();
  await axeClean(page);
  await page.locator('.seal').click();
  await expect(page.locator('.dossier')).toHaveCount(0);
  await page.reload();
  await expect(page.locator('.dossier')).toHaveCount(0);
});

test('Challenge link still works where the Clipboard API is missing (http:// or embedded)', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { value: undefined, configurable: true });
    Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true });
  });
  await page.goto('/battles/fizz-frontier/setup');
  await page.getByRole('button', { name: 'Launch battle' }).click();
  for (let i = 0; i < 3; i++) {
    await page.goto(page.url().replace(/\/[^/]+$/, '/decision'));
    await page.getByRole('group', { name: 'Strategy options' }).getByRole('button').first().click();
    await page.getByRole('button', { name: /Lock decision/ }).click();
    await expect(page).toHaveURL(/results/);
  }
  await page.goto(page.url().replace(/\/[^/]+$/, '/final'));
  await page.getByRole('button', { name: 'Challenge a friend' }).click();
  await expect(page.getByLabel('Challenge link')).toHaveValue(/\/challenge\/[\w-]+$/);
  await expect(page.getByRole('status').filter({ hasText: /copied|Copying is blocked/ })).toBeVisible();
  await axeClean(page);
});
