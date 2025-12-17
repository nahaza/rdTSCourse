import { test } from '../src/fixtures/expense-tracker.fixture';

test.describe('Expense Tracker tests', { tag: '@smoke' }, () => {
    test.beforeEach(async ({ expanseTrackerPage }) => {
        await expanseTrackerPage.goto();
    });

    test('Add income transaction', async ({ expanseTrackerPage }) => {
        const amount = 5000;

        await expanseTrackerPage.addTransaction('Salary', amount);
        await expanseTrackerPage.verifyCurrentBalance({ totalIncome: amount });
    });

    test('Add expense transaction', async ({ expanseTrackerPage }) => {
        const amount = -2000;

        await expanseTrackerPage.addTransaction('Groceries', amount);
        await expanseTrackerPage.verifyCurrentBalance({ totalExpense: -amount });
    });

    test('Add multiple transactions and verify balance', async ({ expanseTrackerPage }) => {
        const transactions = [
            { description: 'Freelance Project', amount: 3000 },
            { description: 'Utilities', amount: -800 },
            { description: 'Dining Out', amount: -150 },
            { description: 'Bonus', amount: 1200 }
        ];

        let totalIncome = 0;
        let totalExpense = 0;

        for (const tx of transactions) {
            await expanseTrackerPage.addTransaction(tx.description, tx.amount);
            if (tx.amount > 0) {
                totalIncome += tx.amount;
            } else {
                totalExpense += -tx.amount;
            }
        }

        await expanseTrackerPage.verifyCurrentBalance({ totalIncome, totalExpense });
    });

    test('Delete a transaction and verify balance update', async ({ expanseTrackerPage }) => {
        const transactions = [
            { description: 'Salary', amount: 4000 },
            { description: 'Rent', amount: -1200 },
            { description: 'Coffee', amount: -50 }
        ];

        let totalIncome = 0;
        let totalExpense = 0;

        for (const tx of transactions) {
            await expanseTrackerPage.addTransaction(tx.description, tx.amount);
            if (tx.amount > 0) {
                totalIncome += tx.amount;
            } else {
                totalExpense += -tx.amount;
            }
        }

        await expanseTrackerPage.deleteTransaction(1);
        totalExpense -= 1200;

        await expanseTrackerPage.verifyCurrentBalance({ totalIncome, totalExpense });
    });
});
