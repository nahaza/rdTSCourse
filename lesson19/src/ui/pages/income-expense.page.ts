import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { TransactionIncomeExpenseFilterComponent } from 'src/ui/components/transaction/filter/transaction-income-expense-filter-component';
import { TransactionAddComponent } from '../components/transaction/add/transaction-add-component';
import { TransactionTypes } from 'src/models/page-type';
import { TransactionIncomeExpenseTableComponent } from '../components/transaction/result/incomeExpense/transaction-income-expense-table-component';


export class IncomeExpensePage extends BasePage {
    public transactionAddComponent: TransactionAddComponent = new TransactionAddComponent(this.page);
    public type: TransactionTypes;

    public constructor(page: Page, type: TransactionTypes) {
        super(
            page,
            new TransactionIncomeExpenseFilterComponent(page),
            new TransactionIncomeExpenseTableComponent(page)
        );
        this.type = type;
    }

    public async navigateTo(): Promise<void> {
        await this.page.goto(`/${this.type}`);
    }

    public async navigateToAndWaitForResponse(): Promise<void> {
        await Promise.all([
            this.page.waitForResponse((resp) => resp.url().includes(`api/v2.0/${this.type}`) && resp.status() === 200),
            this.navigateTo()
        ]);
    }

    public async addTransaction(amount: string, description: string, type: TransactionTypes): Promise<void> {
        await this.transactionAddComponent.addTransaction(amount, description, type);
    }
}
