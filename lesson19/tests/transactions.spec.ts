import { faker } from '@faker-js/faker/locale/zu_ZA';
import { expect } from '@playwright/test';
import { test } from 'src/fixtures/fophelp.fixture';
import { TransactionTypes } from 'src/models/page-type';

test.describe('Transactions tests', () => {
    test.use({ userToLoginEmail: process.env.USER_EMAIL });

    test('Transaction income test', async ({ pageManager }) => {
        const amount = faker.finance.amount({ dec: 0 });
        const comment = faker.finance.transactionDescription();

        await pageManager.incomePage.navigateToAndWaitForResponse();
        expect(await pageManager.incomePage.transactionAddComponent.addTransactionButton.isVisible()).toBeTruthy();
        await pageManager.incomePage.addTransaction(amount, comment, TransactionTypes.INCOMES);

        const rowTable = pageManager.incomePage.table.getRowData?.({ amount, currency: 'UAH', cash: 'Hi', comment });

        await pageManager.incomePage.table.verifyRowData?.(rowTable!);
    });

    test('Transaction expense test', async ({ pageManager }) => {
        const amount = faker.finance.amount({ dec: 0 });
        const comment = faker.finance.transactionDescription();

        await pageManager.expensePage.navigateToAndWaitForResponse();
        expect(await pageManager.expensePage.transactionAddComponent.addTransactionButton.isVisible()).toBeTruthy();
        await pageManager.expensePage.addTransaction(amount, comment, TransactionTypes.EXPENSES);

        const rowTable = pageManager.expensePage.table.getRowData?.({ amount, currency: 'UAH', cash: 'Hi', comment });
        await pageManager.expensePage.table.verifyRowData?.(rowTable!);
    });
});
