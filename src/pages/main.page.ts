import { Locator, expect, test } from '@playwright/test';
import { BasePage } from './base.page';

export class MainPage extends BasePage {
  PAGE_URL = 'https://dev-cinescope.t-qa.ru';

  protected get profileButton(): Locator {
    return this.page.getByRole('button', { name: 'Профиль' });
  }

  async verifyProfileButtonIsVisible() {
    await test.step('Проверка видимости кнопки Профиля', async () => {
      await expect(this.profileButton).toBeVisible();
    });
  }
}
