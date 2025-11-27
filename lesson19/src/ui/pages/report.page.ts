import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { TransactionTableComponent, TransactionTaxReportFilterComponent } from 'src/ui/components/index';

export class ReportPage extends BasePage<TransactionTaxReportFilterComponent, TransactionTableComponent> {
    public constructor(page: Page) {
        super(page, new TransactionTaxReportFilterComponent(page), new TransactionTableComponent(page));
    }
}
