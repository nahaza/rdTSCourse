export interface Transaction {
    description: string;
    amount: number;
}

export interface ExpanseTrackerData {
    initBalance?: number;
    totalIncome?: number;
    totalExpense?: number;
    balance?: number;
}
