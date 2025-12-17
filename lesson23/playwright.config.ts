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
    reporter: [['html']],
    use: {
        trace: 'on-first-retry',
        launchOptions: {
            args: [
                '--disable-features=HttpsUpgrades',
                '--disable-http2',
                '--disable-quic'
            ]
        }
    },

    /* Configure projects for major browsers */
    projects: [
        {
            name: 'expense-tracker',
            use: {
                ...devices['Desktop Firefox'],
                baseURL: process.env.BASE_URL || 'http://localhost:3000',
                ignoreHTTPSErrors: true,
                bypassCSP: true
            }
        }
    ]
});
