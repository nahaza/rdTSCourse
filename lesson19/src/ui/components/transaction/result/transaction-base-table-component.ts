import { Locator, Page } from '@playwright/test';
import { ITransactionTableComponent } from 'src/models/transaction-table-interface';

export class TransactionTableComponent implements ITransactionTableComponent{
    public constructor(protected page: Page) {}

    public get emptyTable(): Locator {
        return this.page.locator('[class*="table-page"] .empty-state');
    }

    public get date(): Locator {
        return this.page.locator('.date-cell');
    }

    public get lastRowWithCurrentDate(): Locator {
        return this.page.locator('.table-wrapper [class*="table"] tbody tr:first-child');
    }
}
