import { Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class ProductsPage extends BasePage {
    public get pageTitle(): Locator {
        return this.page.locator('.catalog-heading');
    }

    public get productTitle(): Locator {
        return this.page.locator('[class*="tile-title"]');
    }
}
