import { test as base, expect } from '@playwright/test';
import { PageManager } from '../ui/pages/page-manager.page';
import { LoginComponent } from '../ui/components/header/login-component';

interface PageFixture {
    pageManager: PageManager;
    userToLoginEmail: string | undefined;
}

export const test = base.extend<PageFixture>({
    userToLoginEmail: undefined,

    page: async ({ browser, userToLoginEmail }, use) => {
        if (userToLoginEmail) {
            const context = await browser.newContext();
            const page = await context.newPage();
            const loginComponent = new LoginComponent(page);

            await page.goto('/');
            await loginComponent.login(userToLoginEmail, process.env.USER_PASSWORD!);

            await expect(loginComponent.submitButton).toHaveCount(0);
            expect(await loginComponent.welcomeTitle.isVisible()).toBeTruthy();

            await use(page);
            await context.close();
        } else {
            const context = await browser.newContext();
            const page = await context.newPage();
            await use(page);
            await context.close();
        }
    },

    pageManager: async ({ page }, use) => {
        const pageManager = new PageManager(page);
        await use(pageManager);
    }
});

// export const test = base.extend<PageFixture>({
//     userToLoginEmail: undefined,

//     page: async ({ page, userToLoginEmail }, use) => {
//         if (userToLoginEmail) {
//             const context = await newPage.newContext();
//             const pageNew = await context.newPage();
//             const loginComponent = new LoginComponent(pageNew);
//             await pageNew.goto('/');
//             await loginComponent.login(process.env.USER_EMAIL!, process.env.USER_PASSWORD!);

//             await expect(loginComponent.submitButton).toHaveCount(0);
//             expect(await loginComponent.welcomeTitle.isVisible()).toBeTruthy();
//             await use(context);

//         } else await use(page);
//     },
//     pageManager: async ({ page }, use) => {
//         const pageManager = new PageManager(page);
//         await use(pageManager);
//     }
// });
