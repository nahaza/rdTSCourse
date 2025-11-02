import { test as base } from '@playwright/test';
import { request as newRequest } from '@playwright/test';
import { ApiClient } from 'src/api/api-client';
import { ApiControllers } from 'src/models/api-client.dto';

export const test = base.extend<ApiControllers>({
    // eslint-disable-next-line no-empty-pattern
    request: async ({}, use) => {
        const context = await newRequest.newContext({
            extraHTTPHeaders: {
                'x-api-key': process.env.CAT_API_KEY || ''
            }
        });
        await use(context);
    },

    client: async ({ request }, use) => {
        const client = new ApiClient(request);
        await use(client);
    }
});
