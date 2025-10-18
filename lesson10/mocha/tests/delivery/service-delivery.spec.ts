import { expect } from 'chai';
import { ServiceDelivery } from '../../src/implementations/delivery/service-delivery';
import { ItemToSell as ItemToSellEnum, ServiceType } from '../../src/enums/index';
import { PhysicalProduct, InstallationService } from '../../src/implementations/itemsToSell/index';
import { ItemToSell } from '../../src/interfaces/i-item-to-sell';
import { DeliveryType } from '../../src/enums/index';

describe('ServiceDelivery class tests', () => {
    it('ServiceDelivery.calculate returns 100 for installation service', () => {
        const serviceDelivering = new ServiceDelivery();
        const service = new InstallationService(1, 'Install TV', 300, 2);

        expect(serviceDelivering.calculate(service)).to.equal(100);
    });

    it('ServiceDelivery.calculate returns 150 for other services', () => {
        const serviceDelivering = new ServiceDelivery();
        const service = {
            id: 2,
            name: 'Cleaning',
            price: 150,
            amount: 1,
            itemToSellType: ItemToSellEnum.Service,
            type: ServiceType.Consultation,
            getInfo: () => '',
            getType: () => ''
        };

        expect(serviceDelivering.calculate(service as unknown as ItemToSell)).to.equal(150);
    });

    it('ServiceDelivery.calculate throws when used with non-service item', () => {
        const serviceDelivering = new ServiceDelivery();
        const item = new PhysicalProduct(1, 'Book', 200, 1.2);

        expect(() => serviceDelivering.calculate(item as unknown as ItemToSell)).to.throw('ServiceDelivery can only be used with services');
    });

    it('ServiceDelivery.getType returns valid type', () => {
        const serviceDelivering = new ServiceDelivery();

        expect(serviceDelivering.getType()).to.equal(DeliveryType.ServiceAgent);
    });
});
