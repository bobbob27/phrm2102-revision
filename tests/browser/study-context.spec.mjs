import { expect, test } from '@playwright/test';

const release = 'http://127.0.0.1:4176';

test('Ramipril returns to the same filtered checklist and restores focus and scroll', async ({ page }) => {
  await page.goto(release + '/?course=phrm2102#renal-disease');
  const search = page.getByLabel('Search the checklist');
  const progress = page.getByLabel('Filter by progress');
  await search.fill('ACE inhibitors');
  await progress.selectOption('todo');
  const topic = page.locator('#renal-disease');
  const ramipril = topic.getByRole('link', { name: 'Ramipril', exact: true });
  await expect(topic.getByRole('button', { name: /^ACE inhibitors/ })).toHaveAttribute('aria-expanded', 'true');
  await ramipril.scrollIntoViewIfNeeded();
  const scroll = await page.evaluate(() => scrollY);

  for (const returnWithBrowser of [true, false]) {
    await ramipril.click();
    await expect(page.locator('#medicine-title')).toHaveText('Ramipril');
    await expect(page.locator('#medicine-topic')).toHaveValue('renal-disease');
    await expect(page.locator('#medicine-class')).toHaveValue('class-ace-inhibitors');
    await page.locator('#study-answers').getByText('Mechanism of action', { exact: true }).click();
    if (returnWithBrowser) await page.goBack();
    else await page.getByRole('link', { name: 'Back to checklist', exact: true }).click();

    await expect(page).toHaveURL(/course=phrm2102#renal-disease$/);
    await expect(search).toHaveValue('ACE inhibitors');
    await expect(progress).toHaveValue('todo');
    await expect(topic.getByRole('button', { name: /^ACE inhibitors/ })).toHaveAttribute('aria-expanded', 'true');
    await expect(ramipril).toBeVisible();
    await expect(ramipril).toBeFocused();
    await expect.poll(() => page.evaluate(y => Math.abs(scrollY - y), scroll)).toBeLessThan(4);
  }
});

test('a process return restores its filtered checklist, including after reload', async ({ page }) => {
  await page.goto(release + '/?course=phrm3101#antibacterials');
  const search = page.getByLabel('Search the checklist');
  await search.fill('antibacterial folate antagonists');
  const origin = page.locator('#antibacterials-class-antibacterial-folate-antagonists')
    .getByRole('link', { name: 'Bacterial folate synthesis', exact: true });
  await origin.click();
  await expect(page.locator('#process-title')).toHaveText('Bacterial folate synthesis');
  await page.reload();
  await page.getByRole('button', { name: 'Back to Antibacterial folate antagonists' }).click();
  await expect(search).toHaveValue('antibacterial folate antagonists');
  await expect(origin).toBeFocused();
});

test('the case checklist link returns to the originating medicine and its open answer', async ({ page }) => {
  await page.goto(release + '/?course=phrm2102#medicine/ramipril?topic=renal-disease&class=class-ace-inhibitors');
  const mechanism = page.locator('#study-answers').getByText('Mechanism of action', { exact: true });
  await mechanism.click();
  await page.locator('#course-case-studies').click();
  const revision = page.getByRole('link', { name: 'Revision checklist', exact: true });
  await expect(revision).toHaveAttribute('href', '/?course=phrm2102#medicine/ramipril?topic=renal-disease&class=class-ace-inhibitors');
  await page.reload();
  await revision.click();
  await expect(page.locator('#medicine-title')).toHaveText('Ramipril');
  await expect(page.locator('#medicine-topic')).toHaveValue('renal-disease');
  await expect(mechanism.locator('..')).toHaveAttribute('open', '');
  await expect(page.locator('#course-case-studies')).toBeFocused();
});

test('direct links work and a case page discards an external return path', async ({ page }) => {
  await page.goto(release + '/?course=phrm3101#medicine/amoxicillin');
  await expect(page.locator('#medicine-title')).toHaveText('Amoxicillin');
  await expect(page.getByRole('link', { name: 'Back to checklist', exact: true })).toBeHidden();
  await page.evaluate(() => sessionStorage.setItem('pharm-case-origin', JSON.stringify({
    path: '//example.org/',
    ticket: 'same-ticket',
  })));
  await page.goto(release + '/case-studies.html?course=phrm3101&return-ticket=same-ticket');
  await expect(page.getByRole('link', { name: 'Revision checklist', exact: true })).toHaveAttribute('href', './?course=phrm3101');
  await expect(page).toHaveURL(/case-studies\.html\?course=phrm3101$/);
});

test('at 320px the heading and Reveal all precede filters and Compare stays available', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto(release + '/?course=phrm2102#medicine/ramipril');
  const heading = page.locator('#medicine-title');
  const reveal = page.getByRole('button', { name: 'Reveal all' });
  const picker = page.locator('#compare-picker');
  const search = page.getByRole('searchbox', { name: 'Search medicines' });
  const medicineToggle = page.locator('#change-medicine');
  const compareToggle = page.locator('#show-compare');
  await expect(heading).toHaveText('Ramipril');
  await expect(heading).toBeInViewport();
  await expect(picker).toBeHidden();
  await expect(search).toBeHidden();
  await expect(page.locator('#study-answers .answer[open]')).toHaveCount(0);
  await heading.focus();
  await page.keyboard.press('Tab');
  await expect(reveal).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#study-answers .answer[open]')).toHaveCount(10);
  await page.getByRole('checkbox', { name: 'Master Mechanism of action' }).check();
  await expect(page.locator('#medicine-progress')).toContainText('1/10');
  await page.getByRole('button', { name: 'Hide all' }).click();
  await expect(page.locator('#study-answers .answer[open]')).toHaveCount(0);
  await medicineToggle.click();
  await expect(search).toBeFocused();
  await expect(search).toBeInViewport();
  await expect(medicineToggle).toHaveAttribute('aria-expanded', 'true');
  await search.press('Escape');
  await expect(search).toBeHidden();
  await expect(medicineToggle).toBeFocused();
  await compareToggle.click();
  await expect(picker).toBeInViewport({ ratio: 0.25 });
  await expect(compareToggle).toHaveAttribute('aria-expanded', 'true');
  await expect(compareToggle).toBeFocused();
  await compareToggle.click();
  await expect(compareToggle).toHaveAttribute('aria-expanded', 'false');
  await expect(picker).toBeHidden();
  await compareToggle.press('Enter');
  await page.getByRole('button', { name: /Compare with class overview/ }).click();
  await expect(page.locator('#comparison-title')).toHaveText('Compare with class');
  await expect(compareToggle).toHaveText('Compare options');
  await compareToggle.click();
  await compareToggle.click();
  await expect(page.locator('#comparison-title')).toBeVisible();
  await page.getByRole('button', { name: 'Close comparison' }).click();
  await expect(heading).toBeFocused();
  await expect(picker).toBeHidden();
  await expect(page.locator('#medicine-progress')).toContainText('1/10');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('a narrow medicine picker opens ready to type and returns focus to the selected card', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(release + '/?course=phrm3101#medicine/amoxicillin');
  await page.getByRole('button', { name: 'Change medicine' }).click();
  const search = page.getByRole('searchbox', { name: 'Search medicines' });
  await expect(search).toBeFocused();
  await search.fill('trimethoprim');
  await expect(page.locator('#medicine-search-status')).toHaveText('2 matching medicines');
  await page.getByRole('list', { name: 'Matching medicines' }).getByRole('button', { name: 'Trimethoprim', exact: true }).click();
  await expect(page.locator('#medicine-title')).toHaveText('Trimethoprim');
  await expect(page.locator('#medicine-title')).toBeFocused();
  await expect(search).toBeHidden();
});

test('desktop comparison options and cross-class search return without changing the chosen comparison', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto(release + '/?course=phrm2102#medicine/ramipril');
  const compare = page.locator('#compare-picker-title');
  await expect(compare).toBeInViewport();
  await compare.click();
  await page.getByText('Browse all medicines', { exact: true }).click();
  await page.getByRole('searchbox', { name: 'Search all medicines' }).fill('warfarin');
  await page.getByLabel('Compare with', { exact: true }).selectOption('warfarin');
  await page.getByRole('button', { name: 'View comparison' }).click();
  await expect(page.locator('#compare-subjects')).toContainText('Warfarin');
  await page.locator('#course-case-studies').click();
  await page.getByRole('link', { name: 'Revision checklist', exact: true }).click();
  await expect(page.locator('#compare-subjects')).toContainText('Warfarin');
  await expect(page.getByRole('searchbox', { name: 'Search all medicines' })).toHaveValue('warfarin');
  await compare.click();
  await expect(page.locator('#compare-subjects')).toContainText('Warfarin');
  await page.getByRole('button', { name: 'Close comparison' }).click();
  await expect(page.locator('#medicine-title')).toBeFocused();
});

test('medicine search offers direct choices and explains an excluded match', async ({ page }) => {
  await page.goto(release + '/?course=phrm3101#medications');
  const results = page.getByRole('list', { name: 'Matching medicines' });
  await page.getByRole('searchbox', { name: 'Search medicines' }).fill('trimethoprim');
  await expect(results.getByRole('button').first()).toHaveText('Trimethoprim');
  await results.getByRole('button', { name: 'Trimethoprim/sulfamethoxazole', exact: true }).click();
  await expect(page.locator('#medicine-title')).toHaveText('Trimethoprim/sulfamethoxazole');
  await expect(page.locator('#medicine-title')).toBeFocused();

  await page.goto(release + '/?course=phrm2102#medicine/ramipril?topic=renal-disease&class=class-ace-inhibitors');
  const search = page.getByRole('searchbox', { name: 'Search medicines' });
  await search.fill('warfarin');
  await expect(page.locator('#medicine-search-status')).toHaveText('0 matching medicines');
  await expect(page.getByText('Matches for this search are outside Renal disease · ACE inhibitors.')).toBeVisible();
  await page.getByRole('button', { name: 'Clear medicine filters' }).click();
  await expect(search).toHaveValue('warfarin');
  await expect(page.locator('#medicine-topic')).toHaveValue('');
  await expect(page.locator('#medicine-class')).toHaveValue('');
  await expect(results.getByRole('button', { name: 'Warfarin', exact: true })).toBeVisible();
});

test('RAAS is searchable and its process return keeps the query', async ({ page }) => {
  await page.goto(release + '/?course=phrm2102#processes');
  const search = page.getByRole('searchbox', { name: 'Search processes' });
  await search.fill('RAAS');
  const result = page.getByRole('link', { name: 'Renin–angiotensin–aldosterone system (RAAS)', exact: true });
  await result.click();
  await page.getByRole('button', { name: 'Back to Physical processes', exact: true }).click();
  await expect(search).toHaveValue('RAAS');
  await expect(result).toBeFocused();
});

for (const [course, topic, format] of [
  ['phrm2102', 'renal-disease', 'selection'],
  ['phrm3101', 'antibacterials', 'mixed'],
]) {
  test(course + ' carries the revision topic into cases and restores the case picker preferences', async ({ page }) => {
    await page.goto(release + '/?course=' + course + '#' + topic);
    const caseLink = page.locator('#course-case-studies');
    await caseLink.click();
    await expect(page).toHaveURL(new RegExp('case-studies\\.html\\?course=' + course + '&topic=' + topic + '$'));
    const inputs = new URL(page.url()).searchParams;
    expect([...inputs.keys()]).toEqual(['course', 'topic']);
    expect(inputs.get('topic')).toBe(topic);
    await expect(page.getByLabel('Topic', { exact: true })).toHaveValue(topic);
    await page.getByLabel('Difficulty', { exact: true }).selectOption('advanced');
    await page.getByLabel('Question format', { exact: true }).selectOption(format);
    await page.getByRole('button', { name: 'Start case study', exact: true }).click();
    await page.getByRole('button', { name: 'Change filters', exact: true }).click();
    await expect(page.getByLabel('Difficulty', { exact: true })).toHaveValue('advanced');
    await expect(page.getByLabel('Question format', { exact: true })).toHaveValue(format);

    await page.getByRole('link', { name: 'Revision checklist', exact: true }).click();
    await expect(page).toHaveURL(new RegExp('course=' + course + '#' + topic + '$'));
    await caseLink.click();
    await expect(page.getByLabel('Topic', { exact: true })).toHaveValue(topic);
    await expect(page.getByLabel('Difficulty', { exact: true })).toHaveValue('advanced');
    await expect(page.getByLabel('Question format', { exact: true })).toHaveValue(format);
  });
}

test('a topic or a saved filter without cases falls back to available cases', async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem('pharm-case-filters-phrm3101', JSON.stringify({ difficulty: 'unavailable', format: 'written' }));
  });
  await page.goto(release + '/case-studies.html?course=phrm3101&topic=unavailable');
  await expect(page.getByLabel('Topic', { exact: true })).toHaveValue('antibacterials');
  await expect(page.getByLabel('Difficulty', { exact: true })).toHaveValue('introductory');
  await expect(page.getByLabel('Question format', { exact: true })).toHaveValue('');
  await expect(page.getByRole('button', { name: 'Start case study', exact: true })).toBeEnabled();
});
