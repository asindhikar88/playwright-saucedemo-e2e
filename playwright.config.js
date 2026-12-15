// playwright.config.js

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

    testDir: './tests',

    timeout: 50000,

    fullyParallel: true,

    forbidOnly: !!process.env.CI,

    retries: process.env.CI ? 2 : 0,

    workers: process.env.CI ? 1 : undefined,

    reporter: 'html',

    use: {
        screenshot: 'only-on-failure',
        video: 'off',
        trace: 'on-first-retry',

        launchOptions: {
            args: ['--start-maximized']
        }
    },

    projects: [
        {
            name: 'setup',
            testMatch: /.*\.(setup)\.js/,
        },

        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
                storageState: 'playwright/.auth/standard_user.json',
            },
            dependencies: ['setup']
        }
    ]
});