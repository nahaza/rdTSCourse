import { Locator } from 'playwright';
import { BasePage } from './base.page.ts';

export class HomePage extends BasePage {
    public async goto(): Promise<void> {
        await super.goto();
    }

    public get banner(): Locator {
        return this.page.locator('#rz-banner');
    }
}
