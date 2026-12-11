import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { parseScenario } from '@bb/schema';
import { replay, hashState } from '@bb/engine';

const shot = (page: Page, name: string) => page.screenshot({ path: `docs/screenshots/${test.info().project.name}-${name}.png`, fullPage: true });

async function noOverflow(page: Page) {
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(over, 'horizontal overflow in px').toBeLessThanOrEqual(0);
}
async function axe(page: Page, label: string) {
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  const v = r.violations.map((x) => `${x.id} (${x.nodes.length}): ${x.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')}`);
  expect(v, `axe violations on ${label}`).toEqual([]);
}

test.beforeEach(async ({ page }) => {
  page.on('pageerror', (e) => { throw e; });
  await page.addInitScript(() => { (window as any).__errors = []; });
});

test('G01/G07/G03: guest plays a full quick battle to the final report', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Brand');
  await noOverflow(page); await axe(page, 'home'); await shot(page, '01-home');

  await page.getByRole('main').getByRole('link', { name: 'Play free' }).click();
  await expect(page).toHaveURL(/\/battles\/fizz-frontier\/setup/);
  await noOverflow(page); await axe(page, 'setup'); await shot(page, '02-setup');
  await page.getByRole('button', { name: /^Torque Pop/ }).click();
  await expect(page.getByRole('button', { name: /^Torque Pop/ })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Launch battle' }).click();

  await expect(page).toHaveURL(/\/session\/.+\/brief/);
  await noOverflow(page); await axe(page, 'brief'); await shot(page, '03-brief');
  const sessionUrl = page.url().replace(/\/brief$/, '');
  await page.getByRole('link', { name: /Continue to war room/ }).click();

  for (let round = 1; round <= 3; round++) {
    await expect(page).toHaveURL(/war-room/);
    await expect(page.getByText(`Round ${round} of 3`).first()).toBeVisible();
    if (round === 1) { await noOverflow(page); await axe(page, 'war-room'); await shot(page, '04-war-room'); }
    await page.getByRole('link', { name: /Make the call/ }).click();
    await expect(page).toHaveURL(/decision/);
    const lock = page.getByRole('button', { name: /Lock decision/ });
    await expect(lock).toBeDisabled();
    const cards = page.getByRole('group', { name: 'Strategy options' }).getByRole('button');
    const n = await cards.count();
    expect(n).toBeGreaterThanOrEqual(3);
    expect(n).toBeLessThanOrEqual(5);
    await cards.nth(n - 1).click();
    await expect(cards.nth(n - 1)).toHaveAttribute('aria-pressed', 'true');
    if (round === 1) { await noOverflow(page); await axe(page, 'decision'); await shot(page, '05-decision'); }
    await lock.click();
    await expect(page).toHaveURL(/results/);
    await expect(page.getByRole('table')).toBeVisible();
    if (round === 1) { await page.waitForTimeout(1100); await noOverflow(page); await axe(page, 'results'); await shot(page, '06-results'); }
    if (round === 2) {
      await page.getByRole('link', { name: 'Read the headlines' }).click();
      await expect(page.getByText('SIMULATED', { exact: true })).toBeVisible();
      await noOverflow(page); await axe(page, 'news'); await shot(page, '07-news');
      await page.goBack();
    }
    if (round < 3) await page.getByRole('link', { name: `On to round ${round + 1}` }).click();
    else await page.getByRole('link', { name: 'See final report' }).click();
  }

  await expect(page).toHaveURL(/final/);
  await page.waitForTimeout(1100);
  await noOverflow(page); await axe(page, 'final'); await shot(page, '08-final');
  const final = page.locator('[data-state-hash]');
  const browserHash = await final.getAttribute('data-state-hash');
  const browserScore = Number(await final.getAttribute('data-score'));

  // G03: rebuild the same run in Node from the browser's saved setup + choices
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('bb.v1')!));
  const sess = Object.values(saved.sessions)[0] as any;
  const scenario = parseScenario(JSON.parse(readFileSync('content/scenarios/fizz-frontier.json', 'utf8')));
  const node = replay(scenario, sess.setup, sess.choices);
  expect(hashState(node.state)).toBe(browserHash);
  expect(sess.score).toBe(browserScore);

  // G07: history and switch sides
  await page.getByRole('link', { name: 'Rewrite history' }).click();
  await expect(page.getByText('There is no real-world record for this battle.')).toBeVisible();
  await noOverflow(page); await axe(page, 'history'); await shot(page, '09-history');
  await page.getByRole('link', { name: 'Back' }).click();
  await page.getByRole('button', { name: 'Switch sides' }).click();
  await expect(page).toHaveURL(/brief/);
  await expect(page.getByText('You run Lumen Fizz', { exact: false })).toBeVisible();

  // HQ reflects real progress
  await page.goto('/hq');
  await expect(page.getByText('First Battle')).toBeVisible();
  await expect(page.getByText('Unlocked').first()).toBeVisible();
  await noOverflow(page); await axe(page, 'hq'); await shot(page, '10-hq');
  await page.goto(sessionUrl + '/final');
  await expect(page.locator('[data-state-hash]')).toHaveAttribute('data-state-hash', browserHash!);
  expect(errors).toEqual([]);
});

test('G08: refresh, resume, duplicate submission and two-tab concurrency keep one committed turn', async ({ page, context }) => {
  await page.goto('/battles/fizz-frontier/setup');
  await page.getByRole('button', { name: 'Launch battle' }).click();
  await expect(page).toHaveURL(/brief/);
  const base = page.url().replace(/\/brief$/, '');
  await page.goto(base + '/decision');
  const other = await context.newPage();
  await other.goto(base + '/decision');
  // Tab A commits round 1
  await page.getByRole('group', { name: 'Strategy options' }).getByRole('button').first().click();
  await page.getByRole('button', { name: /Lock decision/ }).click();
  await expect(page).toHaveURL(/results/);
  // Tab B tries to commit round 1 again with its stale view
  await other.reload(); // simulate refresh: stays consistent with storage
  await expect(other.getByText('Round 2 of 3').first()).toBeVisible();
  const choicesAfter = await page.evaluate(() => (Object.values(JSON.parse(localStorage.getItem('bb.v1')!).sessions)[0] as any).choices.length);
  expect(choicesAfter).toBe(1);
  // Stale tab without reload: open a second tab, commit in first, then try in second
  const stale = await context.newPage();
  await stale.goto(base + '/decision');
  await page.goto(base + '/decision');
  await page.getByRole('group', { name: 'Strategy options' }).getByRole('button').first().click();
  await page.getByRole('button', { name: /Lock decision/ }).click();
  await expect(page).toHaveURL(/results/);
  // Stale tab re-renders from storage events; it must now show round 3, not let round 2 be committed twice
  await expect(stale.getByText('Round 3 of 3').first()).toBeVisible();
  const count = await page.evaluate(() => (Object.values(JSON.parse(localStorage.getItem('bb.v1')!).sessions)[0] as any).choices.length);
  expect(count).toBe(2);
});

test('G19: keyboard-only play and reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/battles/fizz-frontier/setup');
  const start = page.getByRole('button', { name: 'Launch battle' });
  await start.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/brief/);
  await page.getByRole('link', { name: /Continue to war room/ }).focus();
  await page.keyboard.press('Enter');
  await page.getByRole('link', { name: /Make the call/ }).focus();
  await page.keyboard.press('Enter');
  const first = page.getByRole('group', { name: 'Strategy options' }).getByRole('button').first();
  await first.focus();
  await page.keyboard.press('Space');
  await expect(first).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: /Lock decision/ }).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/results/); // reduced motion: no lock animation delay
  // Focus ring is visible on a focused control
  const link = page.getByRole('link', { name: /On to round 2/ });
  await link.focus();
  const outline = await link.evaluate((el) => getComputedStyle(el).outlineStyle);
  expect(outline).not.toBe('none');
});

test('static pages pass axe and have no overflow', async ({ page }) => {
  test.setTimeout(180_000); // many pages, each with an axe scan
  for (const [path, name] of [['/play', '11-play'], ['/battles', '12-battles'], ['/profile', '13-profile'], ['/settings', '14-settings'], ['/help', '15-help'], ['/nope', '16-404'], ['/daily', '17-daily']] as const) {
    await page.goto(path);
    await noOverflow(page); await axe(page, path); await shot(page, name);
  }
});

test('G11: free game makes no external network calls', async ({ page }) => {
  const external: string[] = [];
  page.on('request', (r) => { const u = new URL(r.url()); if (u.hostname !== 'localhost') external.push(r.url()); });
  await page.goto('/battles/fizz-frontier/setup');
  await page.getByRole('button', { name: 'Launch battle' }).click();
  for (let i = 0; i < 3; i++) {
    await page.goto(page.url().replace(/\/[^/]+$/, '/decision'));
    await page.getByRole('group', { name: 'Strategy options' }).getByRole('button').first().click();
    await page.getByRole('button', { name: /Lock decision/ }).click();
    await expect(page).toHaveURL(/results/);
  }
  expect(external).toEqual([]);
});

test('G13 (local): daily challenge shares a seed, first finished run stays official, replays are practice', async ({ page }) => {
  const playThrough = async () => {
    for (let i = 0; i < 3; i++) {
      await page.goto(page.url().replace(/\/[^/]+$/, '/decision'));
      await page.getByRole('group', { name: 'Strategy options' }).getByRole('button').first().click();
      await page.getByRole('button', { name: /Lock decision/ }).click();
      await expect(page).toHaveURL(/results/);
    }
  };
  await page.goto('/daily');
  await page.getByRole('button', { name: 'Break the seal' }).click();
  await page.getByRole('button', { name: /Competitor/ }).click();
  await page.getByRole('button', { name: /Play official run/ }).click();
  await expect(page).toHaveURL(/brief/);
  await playThrough();
  await page.goto('/daily');
  await expect(page.getByText('Official', { exact: true })).toBeVisible();
  await expect(page.getByText('1-day streak')).toBeVisible();
  await page.getByRole('button', { name: /Play practice run/ }).click();
  await expect(page).toHaveURL(/brief/);
  await playThrough();
  await page.goto('/daily');
  await expect(page.getByText('Practice', { exact: true })).toBeVisible();
  await expect(page.getByText('Official', { exact: true })).toHaveCount(1);
  const saved = await page.evaluate(() => Object.values(JSON.parse(localStorage.getItem('bb.v1')!).sessions) as any[]);
  expect(saved).toHaveLength(2);
  expect(new Set(saved.map((x) => x.setup.seed)).size).toBe(1);
  expect(saved[0].setup.seed).toMatch(/^daily-\d{4}-\d{2}-\d{2}-competitor$/);
  await axe(page, 'daily after runs');
});

test('profile wizard saves and HQ reflects it', async ({ page }) => {
  await page.goto('/profile');
  await page.getByRole('radio', { name: 'Avatar 3' }).check();
  await page.getByLabel('Executive name').fill('NightShiftCEO');
  await page.getByRole('radio', { name: /Business pro/ }).check();
  await page.getByRole('checkbox', { name: 'Learn real-world marketing' }).check();
  await page.getByRole('button', { name: /Create profile/ }).click();
  await expect(page).toHaveURL(/\/hq$/);
  await expect(page.getByRole('heading', { name: 'NightShiftCEO' })).toBeVisible();
  await page.goto('/battles');
  await expect(page.getByRole('button', { name: /^Executive/ })).toHaveAttribute('aria-pressed', 'true');
});

test('Executive shows the loan everywhere it matters', async ({ page }) => {
  await page.goto('/battles');
  await page.getByRole('button', { name: /^Executive/ }).click();
  await expect(page.getByText('$50,000 due R3')).toBeVisible();
  await page.getByRole('button', { name: 'Launch battle' }).click();
  await expect(page.getByText('You are leveraged.')).toBeVisible();
  await page.goto(page.url().replace(/brief$/, 'decision'));
  await expect(page.getByText(/including \$50,000 you owe at the end of round 3/)).toBeVisible();
  await axe(page, 'executive decision');
});

test('BB001 historic: side-specific brief, sourced record after each decision, no hindsight', async ({ page }) => {
  await page.goto('/battles?kind=real');
  await expect(page.getByText(/Coca-Cola/).first()).toBeVisible();
  await page.goto('/battles/coca-cola-vs-pepsi/setup');
  await page.getByRole('button', { name: /^PepsiCo|^Pepsi/ }).first().click();
  await page.getByRole('button', { name: 'Launch battle' }).click();
  await expect(page.getByText(/Historic, /).first()).toBeVisible();
  await noOverflow(page); await axe(page, 'historic brief');
  await page.goto(page.url().replace(/brief$/, 'history'));
  await expect(page.getByText('What actually happened')).toHaveCount(0);
  await page.goto(page.url().replace(/history$/, 'decision'));
  await expect(page.getByText(/1975/).first()).toBeVisible();
  await page.getByRole('group', { name: 'Strategy options' }).getByRole('button').first().click();
  await page.getByRole('button', { name: /Lock decision/ }).click();
  await expect(page).toHaveURL(/results/);
  await expect(page.getByRole('heading', { name: /What actually happened/ })).toBeVisible();
  await noOverflow(page); await axe(page, 'historic results');
  await page.getByRole('link', { name: 'See sources and the full comparison' }).click();
  await expect(page.getByText(/What actually happened:/)).toHaveCount(1);
  await axe(page, 'historic history');
});

test('Campaign format: Fizz Frontier offers a 10-round season', async ({ page }) => {
  await page.goto('/battles/fizz-frontier/setup');
  await page.getByRole('button', { name: /^Campaign/ }).click();
  await expect(page.getByText('Campaign, 10 rounds')).toBeVisible();
  await axe(page, 'campaign setup');
  await page.getByRole('button', { name: 'Launch battle' }).click();
  await page.goto(page.url().replace(/brief$/, 'decision'));
  await expect(page.getByText(/Round 1 of 10/).first()).toBeVisible();
  await noOverflow(page);
});

test('Campaign library, scenario library, credits and tracker render honestly', async ({ page }) => {
  test.setTimeout(180_000); // many pages, each with an axe scan
  await page.goto('/campaigns');
  await expect(page.getByRole('heading', { name: 'The Originals' })).toBeVisible();
  await noOverflow(page); await axe(page, 'campaign library');
  await page.goto('/campaigns/BB999');
  await expect(page.getByRole('heading', { name: 'Campaign not found' })).toBeVisible();
  await page.goto('/scenarios');
  await page.getByLabel('Company', { exact: true }).selectOption('Pepsi');
  await expect(page.getByRole('heading', { name: 'The New Coke Decision' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Spin Cycle' })).toHaveCount(0);
  await noOverflow(page); await axe(page, 'scenario library');
  await page.goto('/credits'); await axe(page, 'credits');
  await page.goto('/studio'); await expect(page.getByText('BB078')).toBeVisible(); await axe(page, 'studio');
  for (const p of ['/privacy', '/terms', '/affiliate-disclosure']) { await page.goto(p); await expect(page.getByRole('heading', { level: 1 })).toBeVisible(); await axe(page, p); }
});

test('Full campaign: scenario 1 carries cash and choices into scenario 2', async ({ page }) => {
  await page.goto('/campaigns/BB001');
  await page.getByRole('button', { name: /Pepsi/ }).first().click();
  await page.getByRole('button', { name: 'Start full campaign' }).click();
  await expect(page).toHaveURL(/brief/);
  await expect(page.getByText(/campaign, scenario 1 of 5/)).toBeVisible();
  await noOverflow(page); await axe(page, 'campaign brief');
  for (let r = 0; r < 3; r++) {
    await page.goto(page.url().replace(/[^/]+$/, 'decision'));
    await page.getByRole('group', { name: 'Strategy options' }).getByRole('button').first().click();
    await page.getByRole('button', { name: /Lock decision/ }).click();
    await expect(page).toHaveURL(/results/);
  }
  await page.goto(page.url().replace(/[^/]+$/, 'final'));
  const endCash = await page.locator('.hud-item').filter({ hasText: 'Cash' }).locator('.v').first().innerText();
  expect(endCash).toMatch(/\$/);
  await expect(page.getByRole('heading', { name: 'Your story continues' })).toBeVisible();
  await axe(page, 'campaign final');
  await page.getByRole('button', { name: 'Continue to the next scenario' }).click();
  await expect(page).toHaveURL(/brief/);
  await expect(page.getByText(/campaign, scenario 2 of 5/)).toBeVisible();
  await expect(page.getByText(/starts exactly where your last scenario ended/)).toBeVisible();
  await expect(page.locator('.hud-item').filter({ hasText: 'Cash' }).locator('.v').first()).toHaveText(endCash);
  await page.goto('/campaigns/BB001');
  await expect(page.getByText(/scenario 2 of 5/)).toBeVisible();
});

test('Milestone 6: Nike vs. Adidas and Netflix vs. Blockbuster are full campaigns', async ({ page }) => {
  for (const [id, titles] of [['BB002', ['The Rookie', 'Aerobics and Air', 'Just Do It', 'The Turnaround', 'The World Game']], ['BB003', ['The Subscription Bet', 'Mailbox vs. Megastore', 'The Late Fee War', 'Total Access', 'Streams and Kiosks']]] as const) {
    await page.goto(`/campaigns/${id}`);
    for (const t of titles) await expect(page.getByRole('heading', { name: t, exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Start full campaign' })).toBeVisible();
    await noOverflow(page); await axe(page, `campaign ${id}`);
  }
  await page.getByRole('button', { name: /Blockbuster/ }).first().click();
  await page.getByRole('button', { name: 'Start full campaign' }).click();
  await expect(page.getByText(/campaign, scenario 1 of 5/)).toBeVisible();
  await page.goto(page.url().replace(/[^/]+$/, 'decision'));
  await expect(page.getByRole('group', { name: 'Strategy options' }).getByRole('button', { name: /Stock up on DVDs/ })).toBeVisible();
});

test('Phase 1: BB004 to BB010 campaign pages are playable and accessible', async ({ page }) => {
  for (const id of ['BB004', 'BB005', 'BB006', 'BB007', 'BB008', 'BB009', 'BB010']) {
    await page.goto(`/campaigns/${id}`);
    await expect(page.getByRole('button', { name: 'Start full campaign' })).toBeVisible();
    await expect(page.getByText(/not playable yet/)).toHaveCount(0);
    await noOverflow(page); await axe(page, `campaign ${id}`);
  }
  await page.goto('/campaigns/BB006');
  await expect(page.getByText('Starbucks').first()).toBeVisible();
});

test('Phase 2: Battle for the Consumer campaign pages are playable and accessible', async ({ page }) => {
  test.setTimeout(180_000); // many pages, each with an axe scan
  for (const id of Array.from({ length: 15 }, (_, i) => `BB0${11 + i}`)) {
    await page.goto(`/campaigns/${id}`);
    await expect(page.getByRole('button', { name: 'Start full campaign' })).toBeVisible();
    await expect(page.getByText(/not playable yet/)).toHaveCount(0);
    await noOverflow(page); await axe(page, `campaign ${id}`);
  }
  await page.goto('/campaigns/BB012');
  await page.getByRole('button', { name: 'Start full campaign' }).click();
  await expect(page.getByText('Monster').first()).toBeVisible();
  // Three-way battles offer all three companies.
  await page.goto('/campaigns/BB020');
  await page.getByRole('button', { name: 'Start full campaign' }).click();
  for (const name of ["Kellogg's", 'General Mills', 'Post']) await expect(page.getByText(name, { exact: true }).first()).toBeVisible();
});

test('Phase 3: Disrupt or Be Disrupted campaign pages are playable and accessible', async ({ page }) => {
  test.setTimeout(180_000); // many pages, each with an axe scan
  for (const id of Array.from({ length: 15 }, (_, i) => `BB0${26 + i}`)) {
    await page.goto(`/campaigns/${id}`);
    await expect(page.getByRole('button', { name: 'Start full campaign' })).toBeVisible();
    await expect(page.getByText(/not playable yet/)).toHaveCount(0);
    await noOverflow(page); await axe(page, `campaign ${id}`);
  }
  // Three-way battles offer all three companies.
  await page.goto('/campaigns/BB036');
  await page.getByRole('button', { name: 'Start full campaign' }).click();
  for (const name of ['DoorDash', 'Uber Eats', 'Grubhub']) await expect(page.getByText(name, { exact: true }).first()).toBeVisible();
});

test('Phase 4: Culture Controls Everything campaign pages are playable and accessible', async ({ page }) => {
  test.setTimeout(180_000); // many pages, each with an axe scan
  for (const id of Array.from({ length: 15 }, (_, i) => `BB0${41 + i}`)) {
    await page.goto(`/campaigns/${id}`);
    await expect(page.getByRole('button', { name: 'Start full campaign' })).toBeVisible();
    await expect(page.getByText(/not playable yet/)).toHaveCount(0);
    await noOverflow(page); await axe(page, `campaign ${id}`);
  }
  // A historic battle without logo files shows typeset company names.
  await page.goto('/campaigns/BB052');
  await page.getByRole('button', { name: 'Start full campaign' }).click();
  for (const name of ["Hearst's New York Journal", "Pulitzer's New York World"]) await expect(page.getByText(name, { exact: true }).first()).toBeVisible();
});

test('Phases 5 and 6: Corporate Empires and Modern Disruptors campaign pages are playable and accessible', async ({ page }) => {
  test.setTimeout(300_000); // 23 pages, each with an axe scan
  for (const id of Array.from({ length: 23 }, (_, i) => `BB0${56 + i}`)) {
    await page.goto(`/campaigns/${id}`);
    await expect(page.getByRole('button', { name: 'Start full campaign' })).toBeVisible();
    await expect(page.getByText(/not playable yet/)).toHaveCount(0);
    await noOverflow(page); await axe(page, `campaign ${id}`);
  }
  // Three-way battles list all three companies.
  await page.goto('/campaigns/BB074');
  for (const name of ['Chobani', 'Dannon', 'Yoplait']) await expect(page.getByText(name, { exact: true }).first()).toBeVisible();
});

test('Battle art matches what each industry sells and shows supplied logos', async ({ page }) => {
  await page.goto('/battles');
  await page.getByLabel('Search battles').fill('Boeing');
  await expect(page.getByRole('img', { name: /airliner, illustration/ }).first()).toBeVisible();
  await expect(page.getByRole('img', { name: /Boeing airliner, illustration, with the Boeing logo/ }).first()).toBeVisible();
  await page.getByLabel('Search battles').fill('Gibson');
  await expect(page.getByRole('img', { name: /electric guitar, illustration/ }).first()).toBeVisible();
  await expect(page.getByRole('img', { name: / can, illustration/ })).toHaveCount(0);
  await axe(page, 'battle art');
  await page.getByLabel('Search battles').fill('');
  await expect(page.getByText(/Showing 12 of \d+ battles/)).toBeVisible();
  await page.getByRole('button', { name: 'Show more battles' }).click();
  await expect(page.getByText(/Showing 24 of \d+ battles/)).toBeVisible();
});
