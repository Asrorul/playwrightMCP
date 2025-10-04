import { test as setup } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { LoginPage } from './pages/LoginPage';

// Generates storage state at .auth/user.json
// If login env vars are provided, logs in first. Otherwise creates a clean state.
// Required for login: LOGIN_URL, LOGIN_USERNAME, LOGIN_PASSWORD
// Optional overrides: LOGIN_USER_SELECTOR, LOGIN_PASS_SELECTOR, LOGIN_SUBMIT_SELECTOR, LOGIN_SUCCESS_SELECTOR

const stateDir = path.resolve(process.cwd(), '.auth');
const statePath = path.resolve(stateDir, 'user.json');

setup('auth setup: generate storage state', async ({ browser }) => {
  fs.mkdirSync(stateDir, { recursive: true });

  const context = await browser.newContext();
  const page = await context.newPage();
  const loginPage = new LoginPage(page);

  const successSel = loginPage.successSelector;
  const username = process.env.LOGIN_USERNAME;
  const password = process.env.LOGIN_PASSWORD;

  const hasAllLoginVars = !!username && !!password;

  if (hasAllLoginVars) {
    await page.goto('/login');
    await loginPage.login(username!, password!, successSel);
  } else {
    await page.goto('about:blank');
  }

  await context.storageState({ path: statePath });
  await context.close();
});
