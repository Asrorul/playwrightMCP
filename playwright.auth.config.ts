import base from './playwright.config';
import { defineConfig, devices } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import 'dotenv/config';

const storageStatePath = path.resolve(process.cwd(), '.auth', 'user.json');
const hasStorage = fs.existsSync(storageStatePath);

export default defineConfig({
  ...base,
  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    {
      name: 'chromium',
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        permissions: ['clipboard-read', 'clipboard-write'],
        ...(hasStorage ? { storageState: storageStatePath } : {}),
      },
    },
    {
      name: 'firefox',
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Firefox'],
        ...(hasStorage ? { storageState: storageStatePath } : {}),
      },
    },
    {
      name: 'webkit',
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Safari'],
        ...(hasStorage ? { storageState: storageStatePath } : {}),
      },
    },
  ],
});
