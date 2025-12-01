import { Page } from 'playwright';
import { ProductPage } from './product.page.ts';
import { CatalogListComponent } from '../components/catalog-list.component.ts';
import { HeaderComponent } from '../components/header.component.ts';
import { HomePage } from './home.page.ts';

export class PageManager {
    public productPage: ProductPage;
    public catalogListComponent: CatalogListComponent;
    public headerComponent: HeaderComponent;
    public homePage: HomePage;

    public constructor(page: Page) {
        this.productPage = new ProductPage(page);
        this.catalogListComponent = new CatalogListComponent(page);
        this.headerComponent = new HeaderComponent(page);
        this.homePage = new HomePage(page);
    }
}
