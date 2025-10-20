import { describe, it, expect, assert } from 'vitest';
import { expect as expectChai } from 'chai';
import { OrderService, handleOrder } from '../src/index';
import { ItemToSell } from '../src/interfaces/i-item-to-sell';
import { IDelivery } from '../src/interfaces/i-delivery';
import { DeliveryFactory } from '../src/implementations/delivery/delivery-factory';
import { PhysicalProduct, InstallationService, DigitalProduct } from '../src/implementations/itemsToSell/index';
import { DeliveryType, TransportType, ThirdPartyDeliveryCompany } from '../src/enums/index';

describe('OrderService basic integration tests (no spies/mocks)', () => {
    it('OrderService.processOrder throws error when product is delivered by service agent', () => {
        const book = new PhysicalProduct(1, 'Book', 200, 1.2);
        const serviceDelivery = DeliveryFactory.create(DeliveryType.ServiceAgent) as IDelivery;
        const orderService = new OrderService(serviceDelivery);

        expect(() => orderService.processOrder(book as unknown as ItemToSell)).toThrow();
    });

    it('OrderService.processOrder runs for valid physical product delivered via courier bike', () => {
        const book = new PhysicalProduct(1, 'Book', 200, 1.2);
        const courier = DeliveryFactory.create(DeliveryType.Courier, { transport: TransportType.Bike });
        const orderService = new OrderService(courier as IDelivery);

        expect(() => orderService.processOrder(book as unknown as ItemToSell)).not.toThrow();
    });

    it('handleOrder runs for physical product delivered via third-party service', () => {
        const book = new PhysicalProduct(1, 'Book', 200, 1.2);

        assert.doesNotThrow(() =>
            handleOrder(
                book as unknown as ItemToSell,
                DeliveryFactory.create(DeliveryType.ThirdParty, { company: ThirdPartyDeliveryCompany.NovaPost })
            )
        );
    });

    it('handleOrder runs for digital product delivered via Gmail', () => {
        const ebook = new DigitalProduct(2, 'E-Book', 100);

        expect(() =>
            handleOrder(ebook as unknown as ItemToSell, DeliveryFactory.create(DeliveryType.Electronic, { provider: 'Gmail' }))
        ).not.toThrow();
    });

    it('handleOrder runs for digital product delivered via courier car', () => {
        const giftCertificate = new DigitalProduct(2, 'E-Certificate', 100);

        expectChai(() =>
            handleOrder(
                giftCertificate as unknown as ItemToSell,
                DeliveryFactory.create(DeliveryType.Courier, { transport: TransportType.Car })
            )
        ).to.not.throw();
    });

    it('handleOrder runs for service providing', () => {
        const install = new InstallationService(3, 'Install TV', 300, 2);

        assert.doesNotThrow(() => handleOrder(install as unknown as ItemToSell, DeliveryFactory.create(DeliveryType.ServiceAgent)));
    });
});
