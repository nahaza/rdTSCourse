import { Page } from '@playwright/test';
import { ITransactionFilterComponent } from 'src/models/transaction-filter-interface';
import { ITransactionTableComponent } from 'src/models/transaction-table-interface';
import { HeaderComponent } from 'src/ui/components/header/login-component';
import { NavigationComponent } from 'src/ui/components/navigation/navigation-component';

export class BasePage {
    public header: HeaderComponent;
    public navigation: NavigationComponent;
    public filter: ITransactionFilterComponent;
    public table:  ITransactionTableComponent;

    public constructor(
        public page: Page,
        filterComponent: ITransactionFilterComponent,
        tableComponent:  ITransactionTableComponent
    ) {
        this.page = page;
        this.header = new HeaderComponent(page);
        this.navigation = new NavigationComponent(page);
        this.filter = filterComponent;
        this.table = tableComponent;
    }
}
