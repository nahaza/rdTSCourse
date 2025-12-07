import { expect } from '@playwright/test';
import { test } from '../src/fixtures/rozetka.fixture';

test.describe('Rozetka tests', { tag: '@smoke' }, () => {
    test('Product page', async ({ page, pageManager }) => {
        const searchText = 'ліхтар';
        await page.goto('ua/quantum-0746020702103/p390193107/');

        await expect(pageManager.productPage.buyButton).toBeVisible();
        expect(await pageManager.productPage.productTitle.textContent()).toMatch(new RegExp(searchText, 'i'));
    });
});
