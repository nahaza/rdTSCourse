import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: '70%',
    reporter: [['list'], ['html'], ['pwmochawesome'], ['json', { outputFile: 'test-results/test-results.json' }]],
    use: {
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: {
            mode: 'retain-on-failure',
            size: { width: 1680, height: 900 }
        }
    },

    /* Configure projects for major browsers */
    projects: [
        {
            name: 'rozetka',
            use: { ...devices['Desktop Chrome'], baseURL: 'https://rozetka.com.ua/' }
        }
    ]
});
