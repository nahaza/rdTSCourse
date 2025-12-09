import { Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class BlackFridayPage extends BasePage {
    public get title(): Locator {
        return this.page.locator('[class="layout catalog-promo-form"]');
    }

    public get joinButton(): Locator {
        return this.page.locator('.catalog-promo-form_action button');
    }

    public get timer(): Locator {
        return this.page.locator('#rz_timer');
    }
}
