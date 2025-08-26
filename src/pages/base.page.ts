import { type Page, type Locator, test } from '@playwright/test';
export abstract class BasePage {
  protected abstract PAGE_URL: string;

  constructor(protected page: Page) {}

  protected get allFilmsLink(): Locator {
    return this.page.getByRole('link', { name: 'Все фильмы' });
  }

  async open() {
    await test.step('Открытие страницы', async () => {
      await this.page.goto(this.PAGE_URL);
    });
  }
}
