import { expect, Locator, Page } from '@playwright/test';
import { ExpanseTrackerData } from 'src/models/expanse-tracker.dto';

export class ExpanseTrackerPage {
    public constructor(public page: Page) {
        this.page = page;
    }

    public async goto(): Promise<void> {
        await this.page.goto('/');
    }

    public get description(): Locator {
        return this.page.locator('#description');
    }

    public get amount(): Locator {
        return this.page.locator('#transactionamount');
    }

    public get addTransactionButton(): Locator {
        return this.page.locator('button.btn');
    }

    public get incomeTotal(): Locator {
        return this.page.locator('.money.plus');
    }

    public get expenseTotal(): Locator {
        return this.page.locator('.money.minus');
    }

    public get balance(): Locator {
        return this.page.locator('#balance');
    }

    public get transactions(): Locator {
        return this.page.locator('.list li');
    }

    public get deleteTransactionButtons(): Locator {
        return this.page.locator('.delete-btn');
    }

    public async getBalance(): Promise<number> {
        const balanceText = await this.balance.textContent();
        return parseFloat(balanceText!.replace('$', ''));
    }

    public async getIncome(): Promise<number> {
        const incomeText = await this.incomeTotal.textContent();
        return parseFloat(incomeText!);
    }

    public async getExpense(): Promise<number> {
        const expenseText = await this.expenseTotal.textContent();
        return parseFloat(expenseText!);
    }

    public async addTransaction(description: string, amount: number): Promise<void> {
        await this.description.fill(description);
        await this.amount.fill(amount.toString());
        await this.addTransactionButton.click();
    }

    public async deleteTransaction(counter: number): Promise<void> {
        await this.transactions.nth(counter).hover();
        await this.deleteTransactionButtons.nth(counter).click();
    }

    public async verifyCurrentBalance(data: ExpanseTrackerData): Promise<void> {
        const initBalance = data.initBalance || 0;
        const income = await this.getIncome();
        const expense = await this.getExpense();
        const balance = await this.getBalance();
        const currentBalance = initBalance + (data?.totalIncome || 0) - (data?.totalExpense || 0);

        expect(balance).toEqual(parseFloat(currentBalance.toFixed(2)));
        expect(income).toEqual(data.totalIncome || 0);
        expect(expense).toEqual(data.totalExpense || 0);
    }
}
