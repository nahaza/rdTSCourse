import { Page } from 'playwright';

export class BasePage {
    public constructor(
        protected page: Page,
        public _url = 'https://rozetka.com.ua/'
    ) {}

    public async goto({ url = this._url, path }: { url?: string; path?: string } = {}): Promise<void> {
        await this.page.goto(url + (path ?? ''));
    }
}
