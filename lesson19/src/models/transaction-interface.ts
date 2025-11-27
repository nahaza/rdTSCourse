import { Locator } from '@playwright/test';

// Table row interface for transaction tables
export interface ITransactionData {
    date?: string;
    amount: number | string;
    currency?: string;
    cash?: string;
    comment?: string;
    type?: TransactionTypes;
}

// Income/Expense Table Component Interface
export interface ITransactionTableComponent {
    // Common properties
    get emptyTable(): Locator;
    get date(): Locator;
    get lastRowWithCurrentDate(): Locator;

    // Income/Expense specific properties
    // amount?(): Locator;
    // currency?(): Locator;
    // cash?(): Locator;
    // comment?(): Locator;
    // actions?(): Locator;
    // modifyButton?(): Locator;
    // deleteButton?(): Locator;

    // Tax Report Base properties
    income?: Locator;
    expense?: Locator;
    singleTax?: Locator;
    singleSocialContribution?: Locator;
    militaryTax?: Locator;
    vatTax?: Locator;
    cancelButton?: Locator;
    incomeSummary?: Locator;
    expenseSummary?: Locator;

    // Report specific properties
    yearContainer?(year: string): Locator;
    yearHeader?: Locator;
    quarter?: Locator;
    submitButton?: Locator;
    detailsButton?: Locator;
    yearSummary?: Locator;
    statusCount?: Locator;

    // Tax specific properties
    quarterContainer?(quarter: string): Locator;
    quarterHeader?: Locator;
    payButton?: Locator;
    quarterSummary?: Locator;
    paidCount?: Locator;

    // Methods
    verifyRowData?(locator: Locator, dataFilter: ITransactionData): Promise<void>;

    getRowData?(dataFilter: ITransactionData): Locator;
}

export enum TransactionTypes {
    INCOMES = 'incomes',
    EXPENSES = 'expenses'
}
