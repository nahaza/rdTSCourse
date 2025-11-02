import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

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

    projects: [
        {
            name: 'cats-api',
            testDir: './tests',
            use: {
                baseURL: 'https://api.thecatapi.com'
            }
        }
    ]
});
