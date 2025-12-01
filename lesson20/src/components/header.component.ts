import { Locator } from 'playwright';
import { BasePage } from '../pages/base.page.ts';

export class HeaderComponent extends BasePage {
    public get catalogButton(): Locator {
        return this.page.locator('[data-testid="fat_menu_btn"]');
    }
}
