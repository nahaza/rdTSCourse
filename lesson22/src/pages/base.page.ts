import { Page } from '@playwright/test';

export class BasePage {
    public constructor(public page: Page) {
        this.page = page;
    }
}
