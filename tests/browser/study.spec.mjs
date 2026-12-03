import { expect, test } from '@playwright/test';

const preview = 'http://127.0.0.1:4175';
const release = 'http://127.0.0.1:4176';
const getButton = (page, name) => page.getByRole('button', { name, exact: true });

async function open(page) {
  await page.goto(preview);
  await page.getByRole('link', { name: 'Practice case studies', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Choose your practice' })).toBeVisible();
}
async function select(page, name, value) {
  await page.getByLabel(name, { exact: true }).selectOption(value);
}

test('filters cases by course, topic, difficulty and all three question formats', async ({ page }) => {
  await open(page);
  await select(page, 'Course', 'phrm3101');
  await expect(page.getByLabel('Topic').getByRole('option', { name: 'Hypertension and heart failure' })).toHaveCount(0);
  await select(page, 'Topic', 'asthma-and-copd');
  await select(page, 'Difficulty', 'intermediate');
  await select(page, 'Question format', 'written');
  await getButton(page, 'Start case study').click();
  await expect(page.getByRole('textbox', { name: 'Your response' })).toHaveCount(2);
  await expect(page.getByLabel('Therapeutic class')).toHaveCount(0);
  await getButton(page, 'Continue to follow-up').click();
  await expect(page.getByRole('heading', { name: 'Follow-up 1' })).toBeFocused();
  await expect(page.getByRole('textbox', { name: 'Your response' })).toHaveCount(1);
  await getButton(page, 'Change filters').click();
  await select(page, 'Question format', 'selection');
  await getButton(page, 'Start case study').click();
  await expect(page.getByRole('textbox', { name: 'Your response' })).toHaveCount(0);
  await expect(page.getByLabel('Therapeutic class').first()).toBeVisible();
});

test('mixed format filters medication and processes and separates automatic marks from self-marking', async ({ page }) => {
  await open(page);
  await select(page, 'Course', 'phrm2102');
  await select(page, 'Topic', 'hypertension-heart-failure');
  await select(page, 'Question format', 'mixed');
  await getButton(page, 'Start case study').click();
  const medicine = page.getByRole('group', { name: /Q1/ });
  const process = page.getByRole('group', { name: /Q3/ });
  await medicine.getByLabel('Therapeutic class').selectOption('ACE inhibitors');
  await expect(medicine.getByRole('radio', { name: 'Ramipril', exact: true })).toBeVisible();
  await expect(medicine.getByRole('radio', { name: 'Candesartan', exact: true })).toHaveCount(0);
  await medicine.getByRole('radio', { name: 'Ramipril', exact: true }).check();
  await medicine.getByLabel('Therapeutic class').selectOption('');
  await expect(medicine.getByRole('radio', { name: 'Ramipril', exact: true })).toBeChecked();
  await process.getByLabel('Therapeutic class').selectOption('ACE inhibitors');
  await process.getByLabel('Search physical processes').fill('renin');
  await process.getByRole('radio', { name: /renin/i }).first().check();
  await page.getByRole('textbox', { name: 'Your response' }).fill('Check the course medicine card for the listed class.');
  await getButton(page, 'Show marking guide').click();
  await expect(page.getByText('Selection score · 2 of 2 marks')).toBeVisible();
  await expect(page.getByText(/Your response · Check the course medicine card/)).toBeVisible();
  await expect(page.getByText(/Model answer/)).toBeVisible();
  await page.getByRole('checkbox').check();
  await expect(page.getByText('Short answers self-marked · 1 of 1 marks')).toBeVisible();
});

test('320 px and keyboard entry do not require horizontal scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await open(page);
  await getButton(page, 'Start case study').focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Scenario' })).toBeFocused();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('the release keeps study entry points and omits consultation and draft routes', async ({ page, request }) => {
  await page.goto(release + '/?course=phrm3101');
  await page.getByRole('link', { name: 'Practice case studies', exact: true }).click();
  await expect(page.getByLabel('Course')).toHaveValue('phrm3101');
  expect((await request.get(release + '/consultation.html')).status()).toBe(404);
  expect((await request.get(release + '/study/validated-manifest.json')).status()).toBe(404);
  const bank = await (await request.get(release + '/study/bank.mjs')).text();
  expect(bank).not.toContain('preview-phrm2102');
  const published = await page.evaluate(async () => {
    const { bank } = await import('/study/bank.mjs');
    return bank.some((item) => item.courseId === 'phrm3101' && item.difficulty === 'introductory' && item.format === 'mixed');
  });
  if (published) {
    await expect(getButton(page, 'Start case study')).toBeEnabled();
    await getButton(page, 'Start case study').click();
    await expect(page.getByRole('heading', { name: 'Scenario', exact: true })).toBeVisible();
    await getButton(page, 'Show marking guide').click();
    await expect(page.getByRole('heading', { name: 'Broader Australian clinical practice' })).toBeVisible();
    await expect(page.getByRole('link', { name: /UQ PHRM3101 course profile/ }).first()).toBeVisible();
  }
});
