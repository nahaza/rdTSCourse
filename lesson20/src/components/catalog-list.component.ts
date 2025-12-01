import { Locator } from 'playwright';
import { BasePage } from '../pages/base.page.ts';

export class CatalogListComponent extends BasePage {
    public get catalogList(): Locator {
        return this.page.locator('ul.list');
    }

    public get notebooksMenuPosition(): Locator {
        return this.page.locator('[data-testid="fat_menu_sub_title"]').filter({ hasText: 'Ноутбуки' });
    }
}
