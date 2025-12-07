import { Page } from '@playwright/test';
import { HeaderComponent } from './header.component';
import { BlackFridayPage } from './black-friday.page';
import { ProductsPage } from './products.page';
import { ProductPage } from './product.page';
import { CatalogListComponent } from './catalog-list.component';

export class PageManager {
    public blackFridayPage: BlackFridayPage;
    public productsPage: ProductsPage;
    public productPage: ProductPage;
    public catalogListComponent: CatalogListComponent;
    public headerComponent: HeaderComponent;

    public constructor(page: Page) {
        this.blackFridayPage = new BlackFridayPage(page);
        this.productsPage = new ProductsPage(page);
        this.productPage = new ProductPage(page);
        this.catalogListComponent = new CatalogListComponent(page);
        this.headerComponent = new HeaderComponent(page);
    }
}
