const { test, expect } = require('@playwright/test');
test('classify, review and export a local catalog', async ({ page }) => {
  await page.goto('http://127.0.0.1:4173');
  await page.getByLabel('Course titles (one per line)').fill('Python basics\nSQL fundamentals');
  await page.getByRole('button', { name: 'Classify titles' }).click();
  await expect(page.getByRole('status')).toContainText('2 suggestions');
  await page.getByRole('button', { name: 'Review', exact: true }).first().click();
  await page.getByRole('button', { name: 'Approve corrected fields' }).click();
  await expect(page.getByRole('status')).toContainText('approved locally');
  await page.getByLabel('Review filter').selectOption('approved');
  await expect(page.locator('tbody tr')).toHaveCount(1);
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'CSV', exact: true }).click();
  expect((await download).suggestedFilename()).toBe('taxosort.csv');
});
test('private mode requires consent and token', async ({ page }) => {
  await page.goto('http://127.0.0.1:4173');
  await page.getByLabel('Engine').selectOption('ai');
  await page.getByLabel('Course titles (one per line)').fill('Python basics');
  await page.getByRole('button', { name: 'Classify titles' }).click();
  await expect(page.getByRole('status')).toContainText(
    'Private access token and disclosure consent required',
  );
});
