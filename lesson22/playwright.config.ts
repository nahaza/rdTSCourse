import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    workers: process.env.CI ? '50%' : 1,
    reporter: [
        ['list'],
        ['blob'],
        ['html'],
        ['pwmochawesome', { charts: true, reportTitle: 'Automation Report', reportFilename: 'automation-report' }],
        ['json', { outputFile: './test-results/test-results.json' }]
    ],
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
