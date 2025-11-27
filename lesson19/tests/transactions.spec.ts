import { expect } from '@playwright/test';
import { test } from 'src/fixtures/fophelp.fixture';
import { ITransactionData, TransactionTypes } from 'src/models/index';
import { elementText } from 'src/test-data/element-text';

test.describe('User transactions tests', { tag: '@smoke' }, () => {
    test.use({ userToLoginEmail: process.env.USER_EMAIL });

    test('Elements visibility on loggedIn navigation to Expense page with no rows', async ({ pageManager }) => {
        await pageManager.expensePage.navigateToAndWaitForResponse();

        expect(await pageManager.expensePage.transactionAddComponent.addTransactionButton.isVisible()).toBeTruthy();
        expect(await pageManager.expensePage.transactionAddComponent.addTransactionButton.textContent()).toBe(
            elementText.addExpenseButtonText
        );
        expect(await pageManager.expensePage.transactionAddComponent.addTransactionButton.isEnabled()).toBeTruthy();

        await pageManager.expensePage.filter.validateTransactionFilterVisibility();
        expect(await pageManager.expensePage.filter.filterGroup.isVisible()).toBeTruthy();
        expect(await pageManager.expensePage.table.emptyTable.isVisible()).toBeTruthy();
    });

    test('Elements visibility on loggedIn navigation to Income page with no rows', async ({ pageManager }) => {
        await pageManager.incomePage.navigateToAndWaitForResponse();

        expect(await pageManager.incomePage.transactionAddComponent.addTransactionButton.isVisible()).toBeTruthy();
        expect(await pageManager.incomePage.transactionAddComponent.addTransactionButton.textContent()).toBe(
            elementText.addIncomeButtonText
        );
        expect(await pageManager.incomePage.transactionAddComponent.addTransactionButton.isEnabled()).toBeTruthy();

        await pageManager.incomePage.filter.validateTransactionFilterVisibility();
        expect(await pageManager.incomePage.filter.filterGroup.isVisible()).toBeTruthy();
        expect(await pageManager.incomePage.table.emptyTable.isVisible()).toBeTruthy();
    });

    test('Add Income transaction and verify table row on Income page', async ({ pageManager, helpers }) => {
        const transactionData = helpers.generateRandomTransaction({ type: TransactionTypes.INCOMES } as ITransactionData);

        await pageManager.incomePage.navigateToAndWaitForResponse();
        expect(await pageManager.incomePage.transactionAddComponent.addTransactionButton.isVisible()).toBeTruthy();
        await pageManager.incomePage.addTransaction(transactionData);

        const rowTable = pageManager.incomePage.table.getRowData?.(transactionData);
        await pageManager.incomePage.table.verifyRowData?.(rowTable!, transactionData);
    });

    test('Add Expense transaction and verify table row on Expense page', async ({ pageManager, helpers }) => {
        const transactionData = helpers.generateRandomTransaction({ type: TransactionTypes.EXPENSES } as ITransactionData);

        await pageManager.expensePage.navigateToAndWaitForResponse();
        expect(await pageManager.expensePage.transactionAddComponent.addTransactionButton.isVisible()).toBeTruthy();
        await pageManager.expensePage.addTransaction(transactionData);

        const rowTable = pageManager.expensePage.table.getRowData?.(transactionData);
        await pageManager.expensePage.table.verifyRowData?.(rowTable!, transactionData);
    });
});
