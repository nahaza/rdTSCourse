import { expect } from '@playwright/test';
import { test } from 'src/fixtures/fophelp.fixture';
import { ITransactionData, TransactionTypes } from 'src/models/transaction-interface';

test.describe('Transactions tests', () => {
    test.use({ userToLoginEmail: process.env.USER_EMAIL });

    test('Transaction income test', async ({ pageManager, helpers }) => {
        const transactionData = helpers.generateRandomTransaction({ type: TransactionTypes.INCOMES } as ITransactionData);

        await pageManager.incomePage.navigateToAndWaitForResponse();
        expect(await pageManager.incomePage.transactionAddComponent.addTransactionButton.isVisible()).toBeTruthy();
        await pageManager.incomePage.addTransaction(transactionData);

        const rowTable = await pageManager.incomePage.table.getRowData?.(transactionData);

        await pageManager.incomePage.table.verifyRowData?.(rowTable!, transactionData);
    });

    test('Transaction expense test', async ({ pageManager, helpers }) => {
        const transactionData = helpers.generateRandomTransaction({ type: TransactionTypes.EXPENSES } as ITransactionData);

        await pageManager.expensePage.navigateToAndWaitForResponse();
        expect(await pageManager.expensePage.transactionAddComponent.addTransactionButton.isVisible()).toBeTruthy();
        await pageManager.expensePage.addTransaction(transactionData);
        const rowTable = pageManager.expensePage.table.getRowData?.(transactionData);
        await pageManager.expensePage.table.verifyRowData?.(rowTable!, transactionData);
    });
});
