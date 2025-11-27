import { Locator } from '@playwright/test';

export interface ITransactionFilterComponent {
    get filterContainer(): Locator;
    get resultsCount(): Locator;
    get summary(): Locator;
    get summaryLabel(): Locator;
    get summaryAmount(): Locator;
    get filterYear(): Locator;
    get filterMonth(): Locator;
    validateTransactionFilterVisibility(): Promise<void>;
}

export interface ITransactionIncomeExpenseFilterComponent extends ITransactionFilterComponent {
    get currencyTotal(): Locator;
    get filterGroup(): Locator;
    get addTransactionButton(): Locator;
}

export interface ITransactionTaxReportFilterComponent extends ITransactionFilterComponent {
    get incomeTotal(): Locator;
    get expenseTotal(): Locator;
    get taxTotal(): Locator;
    get legendTable(): Locator;
}
