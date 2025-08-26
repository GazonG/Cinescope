import { Locator, Page, test } from '@playwright/test';
import { BasePage } from './base.page';
export class LoginPage extends BasePage {
  PAGE_URL = 'https://dev-cinescope.t-qa.ru/login';

  protected get emailInput(): Locator {
    return this.page.getByTestId('login_email_input');
  }

  protected get passwordInput(): Locator {
    return this.page.getByTestId('login_password_input');
  }

  protected get submitButton(): Locator {
    return this.page.getByTestId('login_submit_button');
  }

  async fillEmail(value: string) {
    await test.step('Заполнение email', async () => {
      await this.emailInput.fill(value);
    });
  }

  async fillPassword(value: string) {
    await test.step('Заполнение пароля', async () => {
      await this.passwordInput.fill(value);
    });
  }

  async submit() {
    await test.step('Авторизация', async () => {
      await this.submitButton.click();
    });
  }
}
