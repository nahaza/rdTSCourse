import { test as base } from '@playwright/test';
import { ExpanseTrackerPage } from 'src/pages/expanse-tracker.page';

interface ExpanseTrackerFixture {
    expanseTrackerPage: ExpanseTrackerPage;
}

export const test = base.extend<ExpanseTrackerFixture>({
    expanseTrackerPage: async ({ page }, use) => {
        const expanseTrackerPage = new ExpanseTrackerPage(page);
        await use(expanseTrackerPage);
    }
});
