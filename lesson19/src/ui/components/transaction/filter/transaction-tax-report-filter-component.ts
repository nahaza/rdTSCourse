import { Locator, expect } from '@playwright/test';
import { TransactionFilterComponent } from './transaction-base-filter-component';
import { ITransactionTaxReportFilterComponent } from 'src/models/transaction-filter-interface';

export class TransactionTaxReportFilterComponent extends TransactionFilterComponent implements ITransactionTaxReportFilterComponent {
    public get incomeTotal(): Locator {
        return this.page.locator('.income-total');
    }

    public get expenseTotal(): Locator {
        return this.page.locator('.expense-total');
    }

    public get taxTotal(): Locator {
        return this.page.locator('.tax-total');
    }

    public get legendTable(): Locator {
        return this.page.locator('.table-legend');
    }

    public async validateTransactionFilterVisibility(): Promise<void> {
        await super.validateTransactionFilterVisibility();
        expect(await this.legendTable.isVisible()).toBeTruthy();
    }
}
