const { test, expect } = require('@playwright/test');

test('demo: setup, add school year, class, subject and rename class', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#lockScreen')).toBeVisible();
  await page.locator('#pinInput').fill('246810');
  await page.locator('#pinConfirm').fill('246810');
  await page.locator('#lockSubmit').click();
  await expect(page.locator('#app')).toBeVisible();

  await page.locator('#mainNav [data-view="reports"]').click();
  page.once('dialog', dialog => dialog.accept('2026-2027'));
  await page.locator('#addYear').click();
  await expect(page.locator('#yearSelect option')).toHaveText('2026-2027');

  page.once('dialog', dialog => dialog.accept('Β΄ Γυμνασίου - Β1'));
  await page.locator('#addClass').click();
  await expect(page.locator('#classSelect option')).toHaveText('Β΄ Γυμνασίου - Β1');

  page.once('dialog', dialog => dialog.accept('Νεοελληνική Γλώσσα'));
  await page.locator('#addSubject').click();
  await expect(page.locator('#subjectSelect option')).toHaveText('Νεοελληνική Γλώσσα');

  await page.locator('#mainNav [data-view="dashboard"]').click();
  await page.locator('#renameClassButton').click();
  await page.locator('#renameClassInput').fill('Β΄ Γυμνασίου - Β2');
  await page.locator('#renameClassForm button[type="submit"]').click();
  await expect(page.locator('#classSelect option')).toHaveText('Β΄ Γυμνασίου - Β2');
  await expect(page.locator('#activeContext')).toContainText('Β΄ Γυμνασίου - Β2');
});
