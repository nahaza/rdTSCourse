import { IWorldOptions, World } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page } from 'playwright';
import { PageManager } from '../pages/page-manager.page.ts';

export class RobotDreamsWorld extends World {

    public scenarioContext: Map<string, unknown>;

    public static browser: Browser;
    public context: BrowserContext;
    public page: Page;

    public get browser(): Browser {
        return RobotDreamsWorld.browser;
    }

    public get pageManager(): PageManager {
        if (!this._pageManager) {
            this._pageManager = new PageManager(this.page);
        }
        return this._pageManager;
    }

    private _pageManager: PageManager;

    public constructor(options: IWorldOptions) {
        super(options);
        this.scenarioContext = new Map<string, unknown>();
    }
}
