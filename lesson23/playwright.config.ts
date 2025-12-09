import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

import { defineConfig, devices } from '@playwright/test';

// const rpConfig = {
//     apiKey: process.env.RP_API_KEY,
//     endpoint: 'http://localhost:8080/api/v1',
//     project: 'rd-1',
//     launch: 'Playwright run',
//     attributes: [],
//     description: 'playwright run'
// };

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: '70%',
    reporter: [['html'], /**['@reportportal/agent-js-playwright', rpConfig]*/],
    use: {
        trace: 'on-first-retry'
    },

    /* Configure projects for major browsers */
    projects: [
        {
            name: 'expense-tracker',
            use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:3000' }
        }
    ]
});
