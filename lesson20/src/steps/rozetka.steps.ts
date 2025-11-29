import { Given, Then, When } from '@cucumber/cucumber';
import { RobotDreamsWorld } from '../worlds/robot-dreams.world.ts';
import { expect } from 'chai';

Given('the user navigates to rozetka {string} product page', async function (this: RobotDreamsWorld, path: string) {
    await this.pageManager.productPage.goto({ path });
});

Then('the user verifies that buy button is visible', async function (this: RobotDreamsWorld) {
    expect(await this.pageManager.productPage.buyButton.isVisible()).to.be.true;
});

Then('the user verifies that product title mathches {string}', async function (this: RobotDreamsWorld, searchText: string) {
    const title = await this.pageManager.productPage.productTitle.textContent();
    expect(title).to.match(new RegExp(searchText, 'i'));
});

Given('the user navigates to rozetka home page', async function (this: RobotDreamsWorld) {
    await this.pageManager.homePage.goto();
    await this.pageManager.homePage.banner.waitFor();
});

Then('the user verifies that catalog button is visible', async function (this: RobotDreamsWorld) {
    expect(await this.pageManager.headerComponent.catalogButton.isVisible()).to.be.true;
});

When('the user clicks on catalog button', async function (this: RobotDreamsWorld) {
    await this.pageManager.headerComponent.catalogButton.click();
});

Then('the user verifies that catalog list modal is visible', async function (this: RobotDreamsWorld) {
    expect(await this.pageManager.catalogListComponent.catalogList.isVisible()).to.be.true;
});

Then('the user verifies that notebooks menu position is visible', async function (this: RobotDreamsWorld) {
    expect(await this.pageManager.catalogListComponent.notebooksMenuPosition.isVisible()).to.be.true;
});
