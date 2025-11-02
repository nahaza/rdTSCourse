import { GetOrderDTO } from 'src/models/order.dto';
import { PetStoreService } from 'src/pet-store-service';
import path from 'path';
import { MatchersV3, PactV3, Verifier } from '@pact-foundation/pact';
import { expect } from 'chai';

describe('PetStoreService Pact tests', () => {
    let petStoreService: PetStoreService;

    const provider = new PactV3({
        consumer: 'PetStoreConsumer',
        provider: 'PetStoreProvider'
    });

    const expectedResponse = {
        id: 9,
        petId: 9999,
        quantity: 0,
        shipDate: '2025-10-28T21:58:54.184+0000',
        status: 'placed',
        complete: true
    } as GetOrderDTO;

    const expectedBody = MatchersV3.like(expectedResponse);

    describe('Consumer test for getting an order', () => {
        it('should get an order successfully', async () => {
            provider
                .given('A pet order exists')
                .uponReceiving('a request to get a pet order')
                .withRequest({
                    method: 'GET',
                    path: '/store/order/9',
                    headers: {
                        accept: '*/*'
                    }
                })
                .willRespondWith({
                    status: 200,
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: expectedBody
                });

            return provider.executeTest(async (mockServer) => {
                petStoreService = new PetStoreService(mockServer.url);
                const order = await petStoreService.getOrder();

                expect(order).to.contain.keys('id', 'petId', 'quantity', 'shipDate', 'status', 'complete');
            });
        });
    });

    describe('Provider tests', () => {
        it('should validate the expectations of GET /store/order/9', async () => {
            return new Verifier({
                providerBaseUrl: 'https://petstore.swagger.io/v2',
                pactUrls: [path.resolve(process.cwd(), 'pacts', 'PetStoreConsumer-PetStoreProvider.json')]
            })
                .verifyProvider()
                .then(() => {
                    console.log('Pact verification complete');
                });
        });
    });
});
