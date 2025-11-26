import { expect, Locator } from '@playwright/test';
import { TransactionTableComponent } from '../transaction-base-table-component';
import { ITransactionData } from 'src/models/transaction-table-interface';

export class TransactionIncomeExpenseTableComponent extends TransactionTableComponent {
    public readonly amountLocator: string = '.amount-cell';

    public readonly currencyLocator: string = '.currency-cell';

    public readonly cashLocator: string = '.cash-cell';

    public readonly commentLocator: string = '.comment-cell';

    public readonly actionsLocator: string = '.actions-cell';

    public readonly modifyButtonLocator: string = '.modify-btn';

    public readonly deleteButtonLocator: string = '.delete-btn';

    public async verifyRowData(rowLocator: Locator): Promise<void> {
        await rowLocator.waitFor({ state: 'visible' });
        await expect(rowLocator).toBeVisible();
        await expect(rowLocator.locator(this.amountLocator)).toBeVisible();
        await expect(rowLocator.locator(this.currencyLocator)).toBeVisible();
        await expect(rowLocator.locator(this.cashLocator)).toBeVisible();
        await expect(rowLocator.locator(this.commentLocator)).toBeVisible();
        await expect(rowLocator.locator(this.actionsLocator)).toBeVisible();
        await expect(rowLocator.locator(this.modifyButtonLocator)).toBeVisible();
        await expect(rowLocator.locator(this.deleteButtonLocator)).toBeVisible();
        await expect(rowLocator.locator(this.amountLocator)).not.toBeEmpty();
    }

    public getRowData(dataFilter: ITransactionData): Locator {
        return this.page.locator('.table-wrapper [class*="table"] tbody tr', { hasText: dataFilter.comment });
    }
}
