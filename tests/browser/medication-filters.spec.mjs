import { expect, test } from '@playwright/test';

test('a medicine link preserves the topic and class it was opened from', async ({ page }) => {
  for (const [topic, title] of [
    ['hypertension-heart-failure', 'Hypertension and heart failure'],
    ['renal-disease', 'Renal disease'],
  ]) {
    await page.goto('/?course=phrm2102');
    const area = page.locator('#' + topic);
    if (!(await area.evaluate((element) => element.open))) await area.locator(':scope > summary').click();
    const group = area.getByRole('button', { name: /^ACE inhibitors/ });
    if (await group.getAttribute('aria-expanded') !== 'true') await group.click();
    await area.getByRole('link', { name: 'Ramipril', exact: true }).click();
    await expect(page.getByLabel('Topic', { exact: true })).toHaveValue(topic);
    await expect(page.getByLabel('Therapeutic class', { exact: true })).toHaveValue('class-ace-inhibitors');
    await expect(page.getByRole('heading', { name: 'Ramipril', exact: true })).toBeVisible();
    await page.reload();
    await expect(page.getByLabel('Topic', { exact: true }).locator('option:checked')).toHaveText(title);
    await expect(page.getByLabel('Therapeutic class', { exact: true })).toHaveValue('class-ace-inhibitors');
    await expect(page.getByRole('heading', { name: 'Ramipril', exact: true })).toBeVisible();
  }
  await page.getByLabel('Search medicines', { exact: true }).fill('captopril');
  await expect(page.getByText('No medicines match these filters.')).toBeVisible();
  await page.getByRole('button', { name: 'Clear medicine filters' }).click();
  await expect(page.getByLabel('Topic', { exact: true })).toHaveValue('');
  await expect(page.getByLabel('Therapeutic class', { exact: true }).getByRole('option', { name: 'Beta blockers', exact: true })).toHaveCount(1);
});

test('the class dropdown follows the selected topic', async ({ page }) => {
  await page.goto('/?course=phrm2102#medications');
  const topic = page.getByLabel('Topic', { exact: true });
  const category = page.getByLabel('Therapeutic class', { exact: true });
  const option = (name) => category.getByRole('option', { name, exact: true });

  await category.selectOption('class-ace-inhibitors');
  await topic.selectOption('renal-disease');
  await expect(category).toHaveValue('class-ace-inhibitors');
  await expect(option('Phosphate binders')).toHaveCount(1);
  await expect(option('Beta blockers')).toHaveCount(0);
  await topic.selectOption('dyslipidaemia');
  await expect(category).toHaveValue('');
  await expect(option('Statins')).toHaveCount(1);
  await expect(option('ACE inhibitors')).toHaveCount(0);
  await topic.selectOption('');
  await expect(option('ACE inhibitors')).toHaveCount(1);
  await expect(option('Beta blockers')).toHaveCount(1);
});
