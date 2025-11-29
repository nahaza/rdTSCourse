import { Locator } from 'playwright';
import { BasePage } from './base.page.ts';

export class ProductPage extends BasePage {
    public get buyButton(): Locator {
        return this.page.locator('rz-product-buy-btn');
    }

    public get productTitle(): Locator {
        return this.page.locator('rz-title-block [class="title__font"]');
    }
}
