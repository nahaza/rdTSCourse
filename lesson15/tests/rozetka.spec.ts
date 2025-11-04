import { test, expect } from '@playwright/test';

test('Go to login modal with xpath', async ({ page }) => {
    await page.goto('https://rozetka.com.ua/');

    const mainContent = page.locator('xpath=//*[contains(@class, "content_type_main")]');
    await expect(mainContent).toBeVisible();

    const loginButton = page.locator('xpath=//*[@data-testid="header-auth-btn"]');
    await expect(loginButton).toBeVisible();
    await loginButton.click();

    const loginModal = page.locator('xpath=.//rz-modal-layout');
    await expect(loginModal).toBeVisible();

    const modalHeader = loginModal.locator('xpath=.//*[@data-testid="modal-header"]');
    await expect(modalHeader).toHaveText('Вхід');

    const loginViaGoogle = page.locator('xpath=//button[@type="button" and @title="Google"]');
    await expect(loginViaGoogle).toBeVisible();
});

test('Rozetka search results with CSS', async ({ page }) => {
    const searchText = 'ліхтар';
    await page.goto('https://rozetka.com.ua/');

    const searchInput = page.locator('input[type="text"]');
    await expect(searchInput).toBeVisible();

    await searchInput.click();
    await searchInput.pressSequentially(searchText, { delay: 100 });

    const inputValue = await searchInput.inputValue();
    expect(inputValue).toBe(searchText);

    await searchInput.press('Enter');

    await page.waitForURL(/search/, { timeout: 10000 });

    const searchResults = page.locator('[class*="goods-tile__heading"]');
    await expect(searchResults.first()).toBeVisible();
    const pageContent = await searchResults.allTextContents();

    for (const content of pageContent) {
        expect(content.toLowerCase()).toMatch(new RegExp(searchText));
    }
});

test('Product title and buyButton are visible with CSS', async ({ page }) => {
    const searchText = 'ліхтар';
    await page.goto('https://rozetka.com.ua/ua/quantum-0746020702103/p390193107/');

    const buyButton = page.locator('rz-product-buy-btn');
    await expect(buyButton).toBeVisible();

    const productTitle = page.locator('rz-title-block [class="title__font"]');
    expect(await productTitle.textContent()).toMatch(new RegExp(searchText, 'i'));
});

test('Go to notebooks page with xpath', async ({ page }) => {
    const searchText = 'Ноутбуки';
    await page.goto('https://rozetka.com.ua/');

    const catalogButton = page.locator('xpath=//*[@data-testid="fat_menu_btn"]');
    await expect(catalogButton).toBeVisible();
    await catalogButton.click();

    const catalogList = page.locator('xpath=//ul[@class="list"]');
    await expect(catalogList).toBeVisible();

    const notebooks = page.locator('xpath=//*[@data-testid="fat_menu_sub_title" and text()="Ноутбуки"]');

    await expect(notebooks).toBeVisible();
    await notebooks.click();
    await page.waitForURL(/notebooks/, { timeout: 10000 });

    const pageTitle = page.locator('xpath=//*[@class="catalog-heading"]');
    await expect(pageTitle).toBeVisible();
    expect(await pageTitle.textContent()).toMatch(new RegExp(searchText, 'i'));
});
