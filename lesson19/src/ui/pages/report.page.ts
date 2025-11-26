import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { TransactionTableComponent } from 'src/ui/components/transaction/result/transaction-base-table-component';
import { TransactionTaxReportFilterComponent } from 'src/ui/components/transaction/filter/transaction-tax-report-filter-component';

export class ReportPage extends BasePage {
    public constructor(page: Page) {
        super(page, new TransactionTaxReportFilterComponent(page), new TransactionTableComponent(page));
    }
}
