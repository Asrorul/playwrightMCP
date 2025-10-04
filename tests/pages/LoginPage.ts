import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  // Default selectors (override via env vars if needed)
  readonly userSelector = '#username';
  readonly passSelector = '#password';
  readonly successSelector = 'a[href="/logout"]';

  async goto(url: string) {
    await this.page.goto(url);
  }

  async login(username: string, password: string, waitForSuccess?: string) {
    await this.page.fill(this.userSelector, username);
    await this.page.fill(this.passSelector, password);
    await this.page.getByRole('button', { name: 'Login' }).click();
    if (waitForSuccess) {
      await this.page.waitForSelector(waitForSuccess, { timeout: 15000 });
    }
  }
}
