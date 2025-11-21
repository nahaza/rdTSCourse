import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: '70%',
    reporter: 'html',
    use: {
        trace: 'on-first-retry'
    },

    /* Configure projects for major browsers */
    projects: [
        {
            name: 'rozetka',
            use: { ...devices['Desktop Chrome'], baseURL: 'https://rozetka.com.ua/' }
        }
    ]
});
