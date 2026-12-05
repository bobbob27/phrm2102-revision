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
  await expect(page.getByLabel('Therapeutic class')).toHaveCount(0);
});

test('mixed format separates fixed choice, full-catalogue lookup and written marking', async ({ page }) => {
  await open(page);
  await select(page, 'Course', 'phrm2102');
  await select(page, 'Topic', 'hypertension-heart-failure');
  await select(page, 'Question format', 'mixed');
  await getButton(page, 'Start case study').click();
  const medicine = page.getByRole('group', { name: /Q1/ });
  const lookup = page.getByRole('group', { name: /Q3/ });
  await expect(medicine.getByRole('combobox')).toHaveCount(0);
  await expect(medicine.getByRole('searchbox')).toHaveCount(0);
  await expect(medicine.getByRole('radio', { name: 'Ramipril', exact: true })).toBeVisible();
  await expect(medicine.getByRole('radio', { name: 'Amlodipine', exact: true })).toBeVisible();
  await medicine.getByRole('radio', { name: 'Ramipril', exact: true }).check();
  await expect(medicine.getByRole('radio', { name: 'Ramipril', exact: true })).toBeChecked();
  const search = lookup.getByLabel('Search medicines', { exact: true });
  const classFilter = lookup.getByLabel('Therapeutic class', { exact: true });
  await classFilter.selectOption({ label: 'ACE inhibitors' });
  await expect(lookup.getByRole('radio')).toHaveCount(0);
  await search.fill('carbamazepine');
  await expect(lookup.getByRole('radio', { name: 'Carbamazepine' })).toHaveCount(0);
  await classFilter.selectOption('');
  await expect(lookup.getByRole('radio', { name: 'Carbamazepine' })).toBeVisible();
  await search.fill('capt');
  await lookup.getByRole('radio', { name: 'Captopril' }).check();
  await classFilter.selectOption({ label: 'Angiotensin receptor blockers' });
  await expect(lookup.getByRole('status').filter({ hasText: 'Selected 1 of 1 · Captopril' })).toBeVisible();
  await classFilter.selectOption('');
  await search.fill('carbamazepine');
  await expect(lookup.getByRole('status').filter({ hasText: 'Selected 1 of 1 · Captopril' })).toBeVisible();
  await getButton(page, 'Change filters').click();
  await expect(page.getByRole('dialog', { name: 'Leave this attempt?' })).toBeVisible();
  await getButton(page, 'Keep answering').click();
  await expect(medicine.getByRole('radio', { name: 'Ramipril', exact: true })).toBeChecked();
  await page.getByRole('textbox', { name: 'Your response' }).fill('Check the course medicine card for the listed class.');
  await getButton(page, 'Review and mark').click();
  await getButton(page, 'Show marking guide').click();
  await expect(page.getByText('Selection score · 2 of 2 marks')).toBeVisible();
  await expect(page.getByText(/Your response · Check the course medicine card/)).toBeVisible();
  await expect(page.getByText(/Model answer/)).toBeVisible();
  await page.getByRole('checkbox').check();
  await expect(page.getByText('Short answers self-marked · 1 of 1 marks')).toBeVisible();
  await getButton(page, 'New questions on this case').click();
  await expect(page.getByRole('group', { name: /Q1.*Angiotensin receptor blockers/ })).toBeVisible();
  await page.reload();
  await select(page, 'Course', 'phrm2102');
  await select(page, 'Topic', 'hypertension-heart-failure');
  await select(page, 'Question format', 'mixed');
  await getButton(page, 'Start case study').click();
  await expect(page.getByRole('group', { name: /Q1.*ACE inhibitors/ })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Your response' })).toHaveValue('');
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
    await select(page, 'Topic', 'asthma-and-copd');
    await select(page, 'Difficulty', 'introductory');
    await select(page, 'Question format', 'mixed');
    await select(page, 'Case study', 'starter-phrm3101-asthma-and-copd-introductory-mixed');
    await expect(getButton(page, 'Start case study')).toBeEnabled();
    await getButton(page, 'Start case study').click();
    await expect(page.getByRole('heading', { name: 'Scenario', exact: true })).toBeVisible();
    const firstQuestion = await page.locator('.study-question legend').first().textContent();
    await getButton(page, 'Review and mark').click();
    await expect(page.getByText(/Unanswered or incomplete/)).toBeVisible();
    await getButton(page, 'Go to question 2').click();
    await expect(page.getByRole('group', { name: /^Q2/ })).toBeFocused();
    await getButton(page, 'Review and mark').click();
    await getButton(page, 'Show marking guide').click();
    await expect(page.getByRole('heading', { name: 'Broader Australian clinical practice' })).toBeVisible();
    await expect(page.getByRole('link', { name: /UQ PHRM3101 course profile/ }).first()).toBeVisible();
    await getButton(page, 'New questions on this case').click();
    await expect(page.locator('.study-question legend').first()).not.toHaveText(firstQuestion);
    await getButton(page, 'Change filters').click();
    await select(page, 'Difficulty', 'advanced');
    await expect(page.getByLabel('Case study')).toHaveValue('starter-phrm3101-asthma-and-copd-advanced-mixed');
    await getButton(page, 'Start case study').click();
    await expect(page.getByRole('button', { name: 'Continue to follow-up' })).toBeVisible();
    await expect(page.locator('.study-question legend').first()).not.toHaveText(firstQuestion);
  }
});

test('a reviewed case keeps its family across difficulty and uses catalogue lookup only where authored', async ({ page }) => {
  await page.goto(release + '/?course=phrm2102');
  await page.getByRole('link', { name: 'Practice case studies', exact: true }).click();
  await select(page, 'Topic', 'hypertension-heart-failure');
  await select(page, 'Difficulty', 'introductory');
  await expect(page.getByLabel('Question format')).toHaveValue('');
  const cases = page.getByLabel('Case study', { exact: true });
  await expect(cases.getByRole('option', { name: /The purpose of each medicine.*Selection only/ })).toHaveCount(1);
  await expect(cases.getByRole('option', { name: /· Mixed$/ }).first()).toBeAttached();
  await expect(cases.getByRole('option', { name: /· Short answer only$/ }).first()).toBeAttached();
  const unfilteredCount = await cases.getByRole('option').count();
  await select(page, 'Question format', 'selection');
  expect(await cases.getByRole('option').count()).toBeLessThan(unfilteredCount);
  await select(page, 'Case study', 'phrm2102-hypertension-heart-failure-case-2-introductory');
  await select(page, 'Difficulty', 'intermediate');
  await expect(page.getByLabel('Case study')).toHaveValue('phrm2102-hypertension-heart-failure-case-2-intermediate');
  await getButton(page, 'Start case study').click();

  const lookup = page.getByRole('group', { name: /^Q1/ });
  const fixed = page.getByRole('group', { name: /^Q2/ });
  await expect(lookup.getByRole('searchbox', { name: 'Search medicines' })).toBeVisible();
  await expect(fixed.getByRole('searchbox')).toHaveCount(0);
  await expect(fixed.getByRole('combobox')).toHaveCount(0);
  await lookup.getByRole('searchbox').fill('empag');
  await lookup.getByRole('radio', { name: 'Empagliflozin', exact: true }).check();

  await getButton(page, 'Continue to follow-up').click();
  await getButton(page, 'Review and mark').click();
  await getButton(page, 'Show marking guide').click();
  await expect(page.getByText('Selection score · 1 of 3 marks')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Jardiance Australian Product Information' }).first()).toBeVisible();
  await getButton(page, 'New questions on this case').click();
  await expect(page.getByRole('searchbox')).toHaveCount(0);
  await expect(page.getByRole('group', { name: /lack of a diabetes diagnosis/ })).toBeVisible();
});
