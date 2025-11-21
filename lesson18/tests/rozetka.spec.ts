import { expect } from '@playwright/test';
import { test } from '../src/fixtures/rozetka.fixture';

test.describe('Rozetka tests', { tag: '@smoke' }, () => {
    test('Rozetka black friday page', async ({ page, pageManager }) => {
        await page.goto('ua/promo/black-friday/');

        await expect(pageManager.blackFridayPage.title).toBeVisible();
        await expect(pageManager.blackFridayPage.joinButton).toBeVisible();

        await pageManager.blackFridayPage.timer.scrollIntoViewIfNeeded();
        await expect(pageManager.blackFridayPage.timer).toBeVisible();
    });

    test('Product page', async ({ page, pageManager }) => {
        const searchText = 'ліхтар';
        await page.goto('ua/quantum-0746020702103/p390193107/');

        await expect(pageManager.productPage.buyButton).toBeVisible();
        expect(await pageManager.productPage.productTitle.textContent()).toMatch(new RegExp(searchText, 'i'));
    });

    test('Catalog list modal', async ({ page, pageManager }) => {
        await page.goto('/');

        await expect(pageManager.headerComponent.catalogButton).toBeVisible();
        await pageManager.headerComponent.catalogButton.click();

        await expect(pageManager.catalogListComponent.catalogList).toBeVisible();
        await expect(pageManager.catalogListComponent.notebooksMenuPosition).toBeVisible();
    });

    test('Notebooks products page', async ({ page, pageManager }) => {
        const searchText = 'Ноутбуки';
        await page.goto('ua/notebooks/c80004/');

        await expect(pageManager.productsPage.pageTitle).toBeVisible();
        expect(await pageManager.productsPage.pageTitle.textContent()).toMatch(new RegExp(searchText, 'i'));

        await expect(pageManager.productsPage.productTitle.first()).toBeVisible();
        const pageContent = await pageManager.productsPage.productTitle.allTextContents();

        for (const content of pageContent) {
            expect(content.toLowerCase()).toMatch(/ноутбук/);
        }
    });
});
