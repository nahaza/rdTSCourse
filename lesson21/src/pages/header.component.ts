import { Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class HeaderComponent extends BasePage {
    public get catalogButton(): Locator {
        return this.page.locator('[data-testid="fat_menu_btn"]');
    }

    public get loginButton(): Locator {
        return this.page.locator('[data-testid="header-auth-btn"]');
    }
}
