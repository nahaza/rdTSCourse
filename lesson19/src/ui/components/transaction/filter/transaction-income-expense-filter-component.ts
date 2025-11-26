import { Locator, expect } from '@playwright/test';
import { TransactionFilterComponent } from './transaction-base-filter-component';
import { ITransactionIncomeExpenseFilterComponent } from 'src/models/transaction-filter-interface';

export class TransactionIncomeExpenseFilterComponent
    extends TransactionFilterComponent
    implements ITransactionIncomeExpenseFilterComponent {

    public get currencyTotal(): Locator {
        return this.page.locator('.currency-total');
    }

    public get filterGroup(): Locator {
        return this.page.locator('.grouping-filter');
    }

    public get addTransactionButton(): Locator {
        return this.page.locator('.add-button');
    }

    public async validateTransactionFilterVisibility(): Promise<void> {
        await super.validateTransactionFilterVisibility();
        expect(await this.filterGroup.isVisible()).toBeTruthy();
        expect(await this.addTransactionButton.isVisible()).toBeTruthy();
    }
}
