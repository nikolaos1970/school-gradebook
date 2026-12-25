const { test, expect } = require('@playwright/test');
const fs = require('node:fs/promises');

test('demo: setup, add school year, class, subject and rename class', async ({ page }) => {
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  await page.goto('/');
  await expect(page.locator('#lockScreen')).toBeVisible();
  await expect(page.locator('#lockSubmit')).toBeEnabled();
  await page.locator('#pinInput').fill('246810');
  await page.locator('#pinConfirm').fill('246810');
  await page.locator('#lockSubmit').click();
  await expect(page.locator('#app')).toBeVisible();

  page.once('dialog', dialog => dialog.accept('2027-2028'));
  await page.locator('#addYearQuick').click();
  await expect(page.locator('#yearSelect option:checked')).toHaveText('2027-2028');
  page.once('dialog', dialog => dialog.accept('2027-2028 Demo'));
  await page.locator('#renameYearButton').click();
  await expect(page.locator('#yearSelect option:checked')).toHaveText('2027-2028 Demo');
  page.once('dialog', dialog => dialog.accept('2028-2029'));
  await page.locator('#addYearQuick').click();
  page.once('dialog', dialog => dialog.accept());
  await page.locator('#deleteYearButton').click();
  await expect(page.locator('#yearSelect option')).toHaveCount(2);
  await page.locator('#yearSelect').selectOption({ label: '2027-2028 Demo' });

  page.once('dialog', dialog => dialog.accept('Β΄ Γυμνασίου - Β1'));
  await page.locator('#addClassQuick').click();
  await expect(page.locator('#classSelect option')).toHaveText('Β΄ Γυμνασίου - Β1');

  page.once('dialog', dialog => dialog.accept('Β΄ Γυμνασίου - Β3'));
  await page.locator('#addClassQuick').click();
  await expect(page.locator('#classSelect option')).toHaveCount(2);
  await page.locator('#classSelect').selectOption({ label: 'Β΄ Γυμνασίου - Β3' });
  await page.locator('#mainNav [data-view="students"]').click();
  await page.locator('#addStudent').click();
  await page.locator('#studentSurname').fill('Μαθητής Τμήματος');
  await page.locator('#studentName').fill('Demo');
  await page.locator('#studentForm .dialog-actions button.primary').click();
  await expect(page.locator('#studentTable')).toContainText('Μαθητής Τμήματος Demo');
  await page.locator('#mainNav [data-view="dashboard"]').click();
  page.once('dialog', dialog => dialog.accept());
  await page.locator('#deleteClassButton').click();
  await expect(page.locator('#classSelect option')).toHaveCount(1);
  await expect(page.locator('#studentCount')).toHaveText('0');
  await page.locator('#classSelect').selectOption({ label: 'Β΄ Γυμνασίου - Β1' });

  page.once('dialog', dialog => dialog.accept('Νεοελληνική Γλώσσα'));
  await page.locator('#addSubjectQuick').click();
  await expect(page.locator('#subjectSelect option')).toHaveText('Νεοελληνική Γλώσσα');
  page.once('dialog', dialog => dialog.accept('Μαθηματικά Demo'));
  await page.locator('#addSubjectQuick').click();
  await expect(page.locator('#subjectSelect option')).toHaveCount(2);
  page.once('dialog', dialog => dialog.accept());
  await page.locator('#deleteSubjectButton').click();
  await expect(page.locator('#subjectSelect option')).toHaveCount(1);
  await expect(page.locator('#subjectSelect option').first()).toHaveText('Νεοελληνική Γλώσσα');

  await page.locator('#mainNav [data-view="dashboard"]').click();
  await page.locator('#renameClassButton').click();
  await page.locator('#renameClassInput').fill('Β΄ Γυμνασίου - Β2');
  await page.locator('#renameClassForm .dialog-actions button.primary').click();
  await expect(page.locator('#classSelect option:checked')).toHaveText('Β΄ Γυμνασίου - Β2');
  await expect(page.locator('#activeContext')).toContainText('Β΄ Γυμνασίου - Β2');

  await page.locator('#mainNav [data-view="students"]').click();
  await page.locator('#addStudent').click();
  await page.locator('#studentSurname').fill('Δοκιμαστικός');
  await page.locator('#studentName').fill('Μαθητής');
  await page.locator('#studentForm .dialog-actions button.primary').click();
  await expect(page.locator('#studentTable')).toContainText('Δοκιμαστικός Μαθητής');
  await page.locator('#addStudent').click();
  await page.locator('#studentSurname').fill('Προς Διαγραφή');
  await page.locator('#studentName').fill('Δοκιμή');
  await page.locator('#studentForm .dialog-actions button.primary').click();
  await page.locator('#studentTable button[data-edit-student]').last().click();
  await expect(page.locator('#deleteStudent')).toBeVisible();
  page.once('dialog', dialog => dialog.accept());
  await page.locator('#deleteStudent').click();
  await expect(page.locator('#studentTable')).not.toContainText('Προς Διαγραφή');

  await page.locator('#mainNav [data-view="grades"]').click();
  await page.locator('#addAssessment').click();
  await page.locator('#assessmentName').fill('Διαγώνισμα Demo');
  await page.locator('#assessmentForm .dialog-actions button.primary').click();
  const grade = page.locator('.grade-cell').first();
  await grade.fill('18');
  await grade.press('Tab');
  await expect(page.locator('.grade-cell').first()).toHaveValue('18');

  await page.locator('#mainNav [data-view="calendar"]').click();
  await page.locator('#addCalendarEvent').click();
  await page.locator('#eventTitle').fill('Δοκιμαστική υπενθύμιση');
  await page.locator('#eventForm .dialog-actions button.primary').click();
  await expect(page.locator('#dayEvents')).toContainText('Δοκιμαστική υπενθύμιση');

  await page.reload();
  await expect(page.locator('#lockScreen')).toBeVisible();
  await expect(page.locator('#lockSubmit')).toBeEnabled();
  await page.locator('#pinInput').fill('246810');
  await page.locator('#lockSubmit').click();
  try {
    await expect(page.locator('#app')).toBeVisible({ timeout: 15000 });
  } catch (error) {
    throw new Error('Re-unlock failed: ' + await page.locator('#lockError').textContent() + ' | ' + error.message);
  }
  await page.locator('#mainNav [data-view="students"]').click();
  await expect(page.locator('#studentTable')).toContainText('Δοκιμαστικός Μαθητής');
  await page.locator('#mainNav [data-view="grades"]').click();
  await expect(page.locator('.grade-cell').first()).toHaveValue('18');
  await page.locator('#mainNav [data-view="calendar"]').click();
  await expect(page.locator('#dayEvents')).toContainText('Δοκιμαστική υπενθύμιση');

  await page.locator('#mainNav [data-view="reports"]').click();
  const downloadPromise = page.waitForEvent('download');
  await page.locator('#exportBackup').click();
  const backup = await downloadPromise;
  expect(backup.suggestedFilename()).toMatch(/school-gradebook-.*\.sgb/);
  await page.locator('#mainNav [data-view="dashboard"]').click();
  await page.screenshot({ path: 'test-results/demo-dashboard.png', fullPage: true });
});

test('demo mode: fixed PIN, seeded sample data and isolated storage', async ({ page }) => {
  await page.goto('/?demo=1');
  await expect(page.locator('#lockScreen')).toBeVisible();
  await expect(page.locator('#pinInput')).toHaveValue('123456');
  await expect(page.locator('#pinConfirm')).toBeHidden();
  await expect(page.locator('#lockSubmit')).toHaveText('Είσοδος στο demo');
  await page.locator('#lockSubmit').click();
  await expect(page.locator('#app')).toBeVisible({timeout:20000});
  await expect(page.locator('#pinDialog')).toBeHidden();
  await expect(page.locator('#studentCount')).toHaveText('8');

  const databaseNames = await page.evaluate(async () => (await indexedDB.databases()).map(db => db.name));
  expect(databaseNames).toContain('school-gradebook-demo-v2');
  expect(databaseNames).not.toContain('school-gradebook-secure');

  await page.reload();
  await expect(page.locator('#lockScreen')).toBeVisible();
  await expect(page.locator('#pinInput')).toHaveValue('123456');
  await page.locator('#lockSubmit').click();
  await expect(page.locator('#app')).toBeVisible();
  await expect(page.locator('#studentCount')).toHaveText('8');
});

test('responsive layouts: phone, tablet and desktop keep key controls usable', async ({ browser }) => {
  for (const viewport of [{width:390,height:844},{width:768,height:1024},{width:1440,height:900}]) {
    const context=await browser.newContext({viewport});
    const page=await context.newPage();
    await page.goto('/');
    await page.locator('#pinInput').fill('246810');
    await page.locator('#pinConfirm').fill('246810');
    await page.locator('#lockSubmit').click();
    await expect(page.locator('#app')).toBeVisible();
    if (viewport.width <= 900) {
      await expect(page.locator('#mobileMenuButton')).toBeVisible();
      await expect(page.locator('.side-brand')).toBeHidden();
      await expect(page.locator('.sidebar-bottom')).toBeHidden();
      await page.locator('#mobileMenuButton').click();
      await expect(page.locator('#mobileMenuOverlay')).toBeVisible();
      await page.locator('.mobile-menu-tile[data-mobile-view="students"]').click();
      await expect(page.locator('#mobileMenuOverlay')).toBeHidden();
    } else {
      await expect(page.locator('#mainNav')).toBeVisible();
      await page.locator('#mainNav [data-view="students"]').click();
    }
    await expect(page.locator('#addStudent')).toBeVisible();
    const width=await page.evaluate(()=>document.documentElement.clientWidth);
    const scrollWidth=await page.evaluate(()=>document.documentElement.scrollWidth);
    expect(width).toBe(viewport.width);
    expect(scrollWidth-width).toBeLessThanOrEqual(2);
    await context.close();
  }
});

test('mobile full-screen menu, installation prompt and accessible text sizes', async ({ browser }) => {
 const context=await browser.newContext({viewport:{width:390,height:844}});const page=await context.newPage();await page.goto('/');
 await page.locator('#pinInput').fill('246810');await page.locator('#pinConfirm').fill('246810');await page.locator('#lockSubmit').click();await expect(page.locator('#app')).toBeVisible();
 await expect(page.locator('#mobileMenuButton')).toBeVisible();await expect(page.locator('#mainNav')).toBeHidden();await expect(page.locator('#mobileMenuOverlay')).toBeHidden();
 await expect(page.locator('#installPromptCard')).toBeVisible();await page.locator('#installAppButton').click();await expect(page.locator('#installHelpDialog')).toBeVisible();await expect(page.locator('#installHelpText')).toContainText('περιήγησης');await page.locator('#installHelpDialog [data-close]').first().click();
 await page.locator('#dismissInstallPrompt').click();await expect(page.locator('#installPromptCard')).toBeHidden();
 await page.locator('#mobileMenuButton').click();await expect(page.locator('#mobileMenuOverlay')).toBeVisible();await expect(page.locator('.mobile-menu-tile')).toHaveCount(6);
 const bounds=await page.locator('.mobile-menu-screen').boundingBox();expect(bounds.height).toBeGreaterThan(600);
 await page.keyboard.press('Escape');await expect(page.locator('#mobileMenuOverlay')).toBeHidden();
 await page.locator('#mobileMenuButton').click();await page.locator('.mobile-menu-tile[data-mobile-view="help"]').click();await expect(page.locator('#view-help')).toBeVisible();await expect(page.locator('#mobileMenuOverlay')).toBeHidden();
 await page.locator('#fontScale').selectOption('xlarge');await expect(page.locator('html')).toHaveAttribute('data-font-scale','xlarge');await page.reload();
 await page.locator('#pinInput').fill('246810');await page.locator('#lockSubmit').click();await page.locator('#mobileMenuButton').click();await page.locator('.mobile-menu-tile[data-mobile-view="help"]').click();await expect(page.locator('#fontScale')).toHaveValue('xlarge');
 const d=await page.evaluate(()=>({w:document.documentElement.clientWidth,s:document.documentElement.scrollWidth}));expect(d.s-d.w).toBeLessThanOrEqual(2);await context.close();
});

test('desktop keeps the familiar sidebar navigation and hides the mobile menu control', async ({ page }) => {
 await page.setViewportSize({width:1280,height:800});await page.goto('/');
 await page.locator('#pinInput').fill('246810');await page.locator('#pinConfirm').fill('246810');await page.locator('#lockSubmit').click();await expect(page.locator('#app')).toBeVisible();
 await expect(page.locator('#mainNav')).toBeVisible();await expect(page.locator('#mainNav [data-view="students"]')).toBeVisible();await expect(page.locator('#mobileMenuButton')).toBeHidden();
 await page.locator('#mainNav [data-view="help"]').click();await expect(page.locator('#view-help')).toBeVisible();
});


test('encrypted full backup restores safely across a fresh browser profile', async ({ browser }) => {
  const sourceContext = await browser.newContext();
  const source = await sourceContext.newPage();
  await source.goto('/');
  await source.locator('#pinInput').fill('246810');
  await source.locator('#pinConfirm').fill('246810');
  await source.locator('#lockSubmit').click();
  await expect(source.locator('#app')).toBeVisible();
  await expect(source.locator('#backupReminder')).toBeVisible();

  await source.locator('#mainNav [data-view="students"]').click();
  await source.locator('#addStudent').click();
  await source.locator('#studentSurname').fill('Αντίγραφο');
  await source.locator('#studentName').fill('Επαναφορά');
  await source.locator('#studentForm .dialog-actions button.primary').click();
  await expect(source.locator('#studentTable')).toContainText('Αντίγραφο Επαναφορά');
  await expect(source.locator('#backupReminder')).toBeVisible();

  await source.locator('#mainNav [data-view="reports"]').click();
  const downloadPromise = source.waitForEvent('download');
  await source.locator('#exportBackup').click();
  const backup = await downloadPromise;
  expect(backup.suggestedFilename()).toMatch(/school-gradebook-.*\.sgb/);
  const backupPath = await backup.path();
  const backupText = await fs.readFile(backupPath, 'utf8');
  const bundle = JSON.parse(backupText);
  expect(bundle.format).toBe('SCHOOL-GRADEBOOK-BACKUP');
  expect(bundle.version).toBe(2);
  expect(bundle.data.cipher).toBeTruthy();
  expect(backupText).not.toContain('Αντίγραφο');
  await expect(source.locator('#backupReminder')).toBeHidden();
  await sourceContext.close();

  const targetContext = await browser.newContext();
  const target = await targetContext.newPage();
  await target.goto('/');
  await target.locator('#pinInput').fill('975310');
  await target.locator('#pinConfirm').fill('975310');
  await target.locator('#lockSubmit').click();
  await expect(target.locator('#app')).toBeVisible();
  await target.locator('#mainNav [data-view="students"]').click();
  await target.locator('#addStudent').click();
  await target.locator('#studentSurname').fill('Τοπικός');
  await target.locator('#studentName').fill('Μαθητής');
  await target.locator('#studentForm .dialog-actions button.primary').click();
  await expect(target.locator('#studentTable')).toContainText('Τοπικός Μαθητής');

  await target.locator('#mainNav [data-view="reports"]').click();
  const dialogMessages = [];
  let nextPin = '000000';
  let acceptRestore = false;
  target.on('dialog', async dialog => {
    dialogMessages.push({ type: dialog.type(), message: dialog.message() });
    if (dialog.type() === 'prompt') await dialog.accept(nextPin);
    else if (dialog.type() === 'confirm') {
      if (acceptRestore) await dialog.accept();
      else await dialog.dismiss();
    } else await dialog.accept();
  });

  await target.locator('#backupFile').setInputFiles({ name: 'wrong-format.sgb', mimeType: 'application/json', buffer: Buffer.from('{"format":"NOT-A-BACKUP"}') });
  await expect.poll(() => dialogMessages.some(d => d.message.includes('έγκυρο'))).toBe(true);
  await target.locator('#mainNav [data-view="students"]').click();
  await expect(target.locator('#studentTable')).toContainText('Τοπικός Μαθητής');

  await target.locator('#mainNav [data-view="reports"]').click();
  await target.locator('#backupFile').setInputFiles({ name: backup.suggestedFilename(), mimeType: 'application/json', buffer: Buffer.from(backupText) });
  await expect.poll(() => dialogMessages.some(d => d.message.includes('Λάθος PIN'))).toBe(true);
  await target.locator('#mainNav [data-view="students"]').click();
  await expect(target.locator('#studentTable')).toContainText('Τοπικός Μαθητής');
  await expect(target.locator('#studentTable')).not.toContainText('Αντίγραφο Επαναφορά');

  await target.locator('#mainNav [data-view="reports"]').click();
  nextPin = '246810';
  acceptRestore = false;
  await target.locator('#backupFile').setInputFiles({ name: backup.suggestedFilename(), mimeType: 'application/json', buffer: Buffer.from(backupText) });
  await expect.poll(() => dialogMessages.filter(d => d.type === 'confirm').length).toBe(1);
  await target.locator('#mainNav [data-view="students"]').click();
  await expect(target.locator('#studentTable')).toContainText('Τοπικός Μαθητής');

  await target.locator('#mainNav [data-view="reports"]').click();
  acceptRestore = true;
  await target.locator('#backupFile').setInputFiles({ name: backup.suggestedFilename(), mimeType: 'application/json', buffer: Buffer.from(backupText) });
  await expect.poll(() => dialogMessages.filter(d => d.type === 'confirm').length).toBe(2);
  await expect(target.locator('#backupReminder')).toBeVisible();
  await target.locator('#mainNav [data-view="students"]').click();
  await expect(target.locator('#studentTable')).toContainText('Αντίγραφο Επαναφορά');
  await expect(target.locator('#studentTable')).not.toContainText('Τοπικός Μαθητής');

  await target.reload();
  await expect(target.locator('#lockScreen')).toBeVisible();
  await target.locator('#pinInput').fill('246810');
  await target.locator('#lockSubmit').click();
  await expect(target.locator('#app')).toBeVisible();
  await target.locator('#mainNav [data-view="students"]').click();
  await expect(target.locator('#studentTable')).toContainText('Αντίγραφο Επαναφορά');
  await targetContext.close();
});

test('CSV and XLSX exchange files can be exported and imported as roster data', async ({ browser }) => {
  const sourceContext = await browser.newContext();
  const source = await sourceContext.newPage();
  await source.goto('/');
  await source.locator('#pinInput').fill('246810');
  await source.locator('#pinConfirm').fill('246810');
  await source.locator('#lockSubmit').click();
  await expect(source.locator('#app')).toBeVisible();
  await source.locator('#mainNav [data-view="students"]').click();
  await source.locator('#addStudent').click();
  await source.locator('#studentSurname').fill('Αρχεία');
  await source.locator('#studentName').fill('Δοκιμής');
  await source.locator('#studentAm').fill('FILE-001');
  await source.locator('#studentForm .dialog-actions button.primary').click();
  await source.locator('#mainNav [data-view="reports"]').click();

  const xlsxPromise = source.waitForEvent('download');
  await source.locator('#exportExcel').click();
  const xlsx = await xlsxPromise;
  const xlsxBuffer = await fs.readFile(await xlsx.path());

  const csvPromise = source.waitForEvent('download');
  await source.locator('#exportCsv').click();
  const csv = await csvPromise;
  const csvBuffer = await fs.readFile(await csv.path());
  await sourceContext.close();

  for (const file of [
    { name: xlsx.suggestedFilename(), mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', buffer: xlsxBuffer },
    { name: 'gradebook-export.csv', mimeType: 'text/csv', buffer: csvBuffer }
  ]) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('/');
    await page.locator('#pinInput').fill('135790');
    await page.locator('#pinConfirm').fill('135790');
    await page.locator('#lockSubmit').click();
    await expect(page.locator('#app')).toBeVisible();
    await page.locator('#mainNav [data-view="reports"]').click();
    await page.locator('#excelFile').setInputFiles(file);
    await page.locator('#mainNav [data-view="students"]').click();
    await expect(page.locator('#studentTable')).toContainText('Αρχεία Δοκιμής');
    await expect(page.locator('#studentTable')).toContainText('FILE-001');
    await expect(page.locator('#backupReminder')).toBeVisible();
    await context.close();
  }
});

test('appearance presets persist on the device', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto('/?demo=1');
  await page.locator('#pinInput').fill('123456');
  await page.locator('#lockSubmit').click();
  await expect(page.locator('#app')).toBeVisible();
  await page.locator('#mobileMenuButton').click();
  await page.locator('[data-mobile-view="help"]').click();
  await expect(page.locator('#view-help')).toHaveClass(/active/);
  await page.locator('#appearancePreset').selectOption('forest');
  await expect(page.locator('#menuColor')).toHaveValue('#173b32');
  await expect(page.locator('#chartOralColor')).toHaveValue('#239b83');
  await expect(page.locator('#chartStudentAverageColor')).toHaveValue('#315b55');
  await page.reload();
  await page.locator('#pinInput').fill('123456');
  await page.locator('#lockSubmit').click();
  await expect(page.locator('#app')).toBeVisible();
  await page.locator('#mobileMenuButton').click();
  await page.locator('[data-mobile-view="help"]').click();
  await expect(page.locator('#appearancePreset')).toHaveValue('forest');
  await expect(page.locator('#menuColor')).toHaveValue('#173b32');
  await context.close();
});

test('Android back returns to the previous view without ending the session', async ({ page }) => {
  await page.goto('/?demo=1');
  await page.locator('#pinInput').fill('123456');
  await page.locator('#lockSubmit').click();
  await expect(page.locator('#app')).toBeVisible();
  await page.locator('#mainNav [data-view="students"]').click();
  await expect(page.locator('#view-students')).toHaveClass(/active/);
  await page.goBack();
  await expect(page.locator('#view-dashboard')).toHaveClass(/active/);
  await expect(page.locator('#app')).toBeVisible();
  await expect(page.locator('#lockScreen')).toBeHidden();
  await page.locator('#mainNav [data-view="help"]').click();
  await expect(page.locator('#view-help h2').first()).toBeVisible();
  await page.goBack();
  await expect(page.locator('#view-dashboard')).toHaveClass(/active/);
  await expect(page.locator('#lockScreen')).toBeHidden();
});

test('Android back closes an open dialog before navigating away', async ({ page }) => {
  await page.goto('/?demo=1');
  await page.locator('#pinInput').fill('123456');
  await page.locator('#lockSubmit').click();
  await expect(page.locator('#app')).toBeVisible();
  await page.locator('#mainNav [data-view="students"]').click();
  await page.locator('#addStudent').click();
  await expect(page.locator('#studentDialog')).toBeVisible();
  await page.goBack();
  await expect(page.locator('#studentDialog')).toBeHidden();
  await expect(page.locator('#view-students')).toHaveClass(/active/);
  await expect(page.locator('#lockScreen')).toBeHidden();
});

test('mobile menu settings: repeated Android back keeps the authenticated app open', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto('/?demo=1');
  await page.locator('#pinInput').fill('123456');
  await page.locator('#lockSubmit').click();
  await expect(page.locator('#app')).toBeVisible();

  await page.locator('#mobileMenuButton').click();
  await page.locator('.mobile-menu-tile[data-mobile-view="help"]').click();
  await expect(page.locator('#view-help')).toHaveClass(/active/);
  await page.locator('#fontScale').selectOption('large');
  await expect(page.locator('#fontScale')).toHaveValue('large');

  await page.goBack();
  await expect(page.locator('#view-dashboard')).toHaveClass(/active/);
  await expect(page.locator('#app')).toBeVisible();
  await expect(page.locator('#lockScreen')).toBeHidden();

  // Exhaust the original document entry as well: the app must install a fresh
  // in-app history guard rather than allowing Android Back to leave the app.
  await page.goBack();
  await expect(page.locator('#app')).toBeVisible();
  await expect(page.locator('#lockScreen')).toBeHidden();
  await expect(page.locator('#pinInput')).toBeEmpty();
  await expect(page).toHaveURL(/demo=1/);

  await page.locator('#mobileMenuButton').click();
  await page.locator('.mobile-menu-tile[data-mobile-view="students"]').click();
  await expect(page.locator('#view-students')).toHaveClass(/active/);
  await expect(page.locator('#lockScreen')).toBeHidden();
  await context.close();
});

test('language settings install the English preview and switch back to Greek without touching grade data', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?demo=1');
  await page.locator('#pinInput').fill('123456');
  await page.locator('#lockSubmit').click();
  await expect(page.locator('#app')).toBeVisible();
  await page.locator('#mobileMenuButton').click();
  await page.locator('.mobile-menu-tile[data-mobile-view="help"]').click();
  await expect(page.locator('#languageSelect')).toBeVisible();
  await expect(page.locator('#languageSelect')).toHaveValue('el');
  await expect(page.locator('#languageSelect option[value="en"]')).toHaveCount(1);
  await page.locator('#languageSelect').selectOption('en');
  await expect(page.locator('#mainNav [data-view="dashboard"] [data-i18n="nav.overview"]')).toHaveText('Overview');
  await expect(page.locator('#pageTitle')).toHaveText('Help');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('#languagePackStatus')).toContainText('παραμένουν στα Ελληνικά');
  await page.locator('#languageSelect').selectOption('el');
  await expect(page.locator('#mainNav [data-view="dashboard"] [data-i18n="nav.overview"]')).toHaveText('Επισκόπηση');
  await expect(page.locator('#lockScreen')).toBeHidden();
});
