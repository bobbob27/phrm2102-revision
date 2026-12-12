import { expect, test } from '@playwright/test';

const release = 'http://127.0.0.1:4176';

test('medicine and comparison references identify the product and formulation', async ({ page }) => {
  await page.goto(release + '/?course=phrm2102#medicine/flecainide');
  await page.getByText('References and scope', { exact: true }).click();
  await expect(page.getByRole('link', { name: /Flecainide Sandoz.*ARTG entry with PI/ }))
    .toHaveAttribute('href', 'https://www.tga.gov.au/resources/artg/232474');
  await page.locator('#compare-picker-title').click();
  await page.getByRole('button', { name: /Compare with class overview/ }).click();
  await page.locator('#compare-sources summary').click();
  await expect(page.getByRole('link', { name: /Flecainide Sandoz.*ARTG entry with PI/ })).toBeVisible();

  await page.goto(release + '/?course=phrm3101#medicine/fluticasone-propionate-salmeterol');
  await page.getByText('References and scope', { exact: true }).click();
  await expect(page.getByRole('link', { name: /Seretide Accuhaler 250\/50 inhalation powder/ }))
    .toHaveAttribute('href', 'https://www.tga.gov.au/resources/artg/70091');
});

test('process citations sit with the claim and MJA links identify the publisher', async ({ page }) => {
  await page.goto(release + '/?course=phrm2102#processes/renal-sodium-transport?class=loop-diuretics');
  await expect(page.locator('.process-context').getByRole('link', { name: /Furosemide-WGR PI/ })).toBeVisible();
  await expect(page.locator('.process-steps li').first().getByRole('link', { name: /Jardiance PI/ })).toBeVisible();
  await page.goto(release + '/?course=phrm2102#processes/immune-thrombocytopenia');
  await page.getByText('Reference', { exact: true }).click();
  const mja = page.getByRole('link', { name: /Medical Journal of Australia \(MJA\).*opens in a new tab/ });
  await expect(mja).toHaveAttribute('target', '_blank');
  await expect(mja).toHaveAttribute('rel', 'noopener noreferrer');
});

test('the PHRM3101 checklist opens a contextual process citation and returns to the same course', async ({ page }) => {
  await page.goto(release + '/?course=phrm3101');
  const topic = page.locator('#antibacterials');
  if (!(await topic.evaluate((element) => element.open))) await topic.locator(':scope > summary').click();
  const group = topic.getByRole('button', { name: /^Antibacterial folate antagonists/ });
  if (await group.getAttribute('aria-expanded') !== 'true') await group.click();
  await topic.getByRole('link', { name: 'Bacterial folate synthesis', exact: true }).first().click();
  await expect(page).toHaveURL(/course=phrm3101#processes\/bacterial-folate-synthesis\?class=antibacterial-folate-antagonists/);
  await expect(page.locator('.process-context').getByRole('link', { name: /Bactrim DS sponsor PI/ })).toBeVisible();
  await page.getByRole('button', { name: /Back to Antibacterial folate antagonists/ }).click();
  await expect(topic).toBeVisible();
  await expect(page).toHaveURL(/course=phrm3101/);
});

test('a published marking guide attributes MJA and keeps its external link separate', async ({ page, request }) => {
  await page.goto(release + '/case-studies.html?course=phrm2102');
  await page.getByLabel('Topic', { exact: true }).selectOption('hypertension-heart-failure');
  await page.getByLabel('Difficulty', { exact: true }).selectOption('introductory');
  await page.getByLabel('Case study', { exact: true }).selectOption('phrm2102-hypertension-heart-failure-case-2-introductory');
  await page.getByRole('button', { name: 'Start case study', exact: true }).click();
  await page.getByRole('button', { name: 'Review and mark', exact: true }).click();
  await page.getByRole('button', { name: 'Show marking guide', exact: true }).click();
  const mja = page.getByRole('link', { name: /Medical Journal of Australia \(MJA\).*opens in a new tab/ }).first();
  await expect(mja).toHaveAttribute('href', /^https:\/\/www\.mja\.com\.au\//);
  await expect(mja).toHaveAttribute('target', '_blank');
  await expect(mja).toHaveAttribute('rel', 'noopener noreferrer');
  const destination = await mja.getAttribute('href');
  await page.context().route(destination, (route) => route.fulfill({ body: 'Publisher link verified locally.' }));
  const popupOpened = page.waitForEvent('popup');
  await mja.click();
  const popup = await popupOpened;
  await expect(popup).toHaveURL(destination);
  await expect(page.getByRole('heading', { name: 'Marking guide', exact: true })).toBeVisible();
  expect((await request.get(release + '/docs/pharmacist-review-draft.md')).status()).toBe(404);
});
