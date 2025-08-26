import { test } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { MainPage } from '../pages/main-page';

test('Проверка авторизации', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const mainPage = new MainPage(page);

  await loginPage.open();
  await loginPage.fillEmail('test-admin@mail.com');
  await loginPage.fillPassword('KcLMmxkJMjBD1');
  await loginPage.submit();

  await mainPage.verifyProfileButtonIsVisible();
});
