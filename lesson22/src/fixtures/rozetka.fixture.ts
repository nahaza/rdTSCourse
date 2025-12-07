import { test as base } from '@playwright/test';
import { PageManager } from '../pages/page-manager.page';

interface PageManagerFixture {
    pageManager: PageManager;
}

export const test = base.extend<PageManagerFixture>({
    pageManager: async ({ page }, use) => {
        const pageManager = new PageManager(page);
        await use(pageManager);
    }
});
