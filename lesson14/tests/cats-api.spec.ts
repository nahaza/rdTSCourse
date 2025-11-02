import { expect } from '@playwright/test';
import { test } from 'src/fixtures/cats-api';
import { MessageEnum } from '../src/models/index';
import { faker } from '@faker-js/faker/locale/zu_ZA';

test.describe('Image voting API', () => {
    let imageId: string | undefined, imageUrl: string | undefined, voteId: number | undefined;
    const subId = faker.string.uuid();
    const countryCode = 'UA';
    const voteValues = {
        get up() {
            return faker.number.int({ min: 1, max: 10 });
        },
        get down() {
            return faker.number.int({ min: -10, max: -1 });
        }
    };

    test.beforeEach(async ({ client }) => {
        voteId = undefined;
        imageId = undefined;
        imageUrl = undefined;

        const [response, images] = await client.images.searchImage({ limit: 1 });
        expect(response.status()).toBe(200);

        imageId = images[0].id;
        imageUrl = images[0].url;
        expect(imageId).toBeDefined();
    });

    test.afterEach(async ({ client }) => {
        if (voteId === undefined) {
            return;
        }

        const response = await client.vote.deleteVoteById(voteId);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body).toEqual({ message: MessageEnum.SUCCESS });
    });

    for (const [key, value] of Object.entries(voteValues)) {
        test(`Vote for an image with ${key} value`, async ({ client }) => {
            const [response, voteResponse] = await client.vote.voteImage({
                image_id: imageId!,
                sub_id: subId,
                value
            });

            expect(response.status()).toBe(201);
            client.validator.verifySuccessMessageAndId(voteResponse);
            client.validator.verifyVote(voteResponse, imageId!, subId, value, countryCode);

            voteId = voteResponse.id!;
        });

        test(`Get vote by vote ID after voting ${key}`, async ({ client }) => {
            const [response, voteResponse] = await client.vote.voteImage({
                image_id: imageId!,
                sub_id: subId,
                value
            });

            expect(response.status()).toBe(201);
            voteId = voteResponse.id!;

            const [getResponse, getVoteResponse] = await client.vote.getVotesByVoteId(voteId!.toString());

            expect(getResponse.status()).toBe(200);
            expect(getVoteResponse.id).toEqual(voteId);
            expect(typeof getVoteResponse.user_id).toBe('string');

            client.validator.verifyVote(voteResponse, imageId!, subId, value, countryCode);
            expect(getVoteResponse.image).toBeDefined();
            client.validator.verifyImage(getVoteResponse.image!, imageId!, imageUrl!);
        });

        test(`Get votes after voting ${key}`, async ({ client }) => {
            const [response, voteResponse] = await client.vote.voteImage({
                image_id: imageId!,
                sub_id: subId,
                value
            });

            expect(response.status()).toBe(201);
            voteId = voteResponse.id!;

            const [getResponse, getVoteResponse] = await client.vote.getAllVotesBySubId(subId);

            expect(getResponse.status()).toBe(200);
            expect(getVoteResponse).toBeInstanceOf(Array);
            expect(getVoteResponse.length).toBeGreaterThan(0);
            const vote = getVoteResponse[0];

            expect(getResponse.status()).toBe(200);
            expect(vote.id).toEqual(voteId);

            client.validator.verifyVote(voteResponse, imageId!, subId, value, countryCode);
            expect(vote.created_at).toBeDefined();
            expect(vote.image).toBeDefined();
            client.validator.verifyImage(vote.image!, imageId!, imageUrl!);
        });
    }
});

test.describe('Favourites API', () => {
    let imageId: string | undefined, imageUrl: string | undefined, favouriteId: number | undefined;
    const subId = faker.string.uuid();

    test.beforeEach(async ({ client }) => {
        favouriteId = undefined;
        imageId = undefined;
        imageUrl = undefined;

        const [response, images] = await client.images.searchImage({ limit: 1 });
        expect(response.status()).toBe(200);

        imageId = images[0].id;
        imageUrl = images[0].url;
        expect(imageId).toBeDefined();

        const [favResponse, favResponseBody] = await client.favourite.favouriteImage({
            image_id: imageId!,
            sub_id: subId
        });

        expect(favResponse.status()).toBe(200);
        client.validator.verifySuccessMessageAndId(favResponseBody);

        favouriteId = favResponseBody.id;
    });

    test.afterEach(async ({ client }) => {
        if (favouriteId === undefined) {
            return;
        }

        const response = await client.favourite.deleteFavouriteImage(favouriteId);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body).toEqual({ message: MessageEnum.SUCCESS });
    });

    test('Get favourite by favourite ID', async ({ client }) => {
        expect(favouriteId).toBeDefined();

        const [getResponse, getFavouriteResponse] = await client.favourite.getFavouriteByFavouriteId(favouriteId!.toString());

        expect(getResponse.status()).toBe(200);
        expect(getFavouriteResponse.id).toEqual(favouriteId);
        client.validator.verifyFavourite(getFavouriteResponse, imageId!, subId);
        client.validator.verifyImage(getFavouriteResponse.image!, imageId!, imageUrl!);
    });

    test('Get favourites by sub_id', async ({ client }) => {
        expect(favouriteId).toBeDefined();

        const [getResponse, getFavouritesResponse] = await client.favourite.getFavouritesBySubId(subId);

        expect(getResponse.status()).toBe(200);
        expect(getFavouritesResponse).toBeInstanceOf(Array);
        expect(getFavouritesResponse.length).toBeGreaterThan(0);

        const favourite = getFavouritesResponse[0];
        expect(favourite).toBeDefined();
        expect(favourite!.id).toEqual(favouriteId);
        client.validator.verifyFavourite(favourite!, imageId!, subId);
        client.validator.verifyImage(favourite!.image!, imageId!, imageUrl!);
    });
});
