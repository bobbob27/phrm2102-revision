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
    await expect(page.getByRole('heading', { name: 'Ramipril', exact: true })).toBeVisible();
  }
  await page.getByLabel('Search medicines', { exact: true }).fill('captopril');
  await expect(page.getByText('No medicines match these filters.')).toBeVisible();
  await page.getByRole('button', { name: 'Clear medicine filters' }).click();
  await expect(page.getByLabel('Topic', { exact: true })).toHaveValue('');
});
