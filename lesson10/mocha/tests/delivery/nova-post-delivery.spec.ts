import { expect } from 'chai';
import { NovaPostDelivery } from '../../src/implementations/delivery/nova-post-delivery';
import { PhysicalProduct } from '../../src/implementations/itemsToSell/physical-product';
import { DeliveryType, ThirdPartyDeliveryCompany } from '../../src/enums/index';

describe('NovaPostDelivery class tests', () => {
    it('NovaPostDelivery.calculate returns base 60 for low price', () => {
        const nova = new NovaPostDelivery();
        const item = new PhysicalProduct(1, 'Cheap', 100, 1);

        expect(nova.calculate(item)).to.equal(60);
    });

    it('NovaPostDelivery.calculate increases with price > 1000', () => {
        const nova = new NovaPostDelivery();
        const item = new PhysicalProduct(1, 'Expensive', 1200, 1);

        expect(nova.calculate(item)).to.equal(120);
    });

    it('NovaPostDelivery.getType returns valid type', () => {
        const nova = new NovaPostDelivery();

        expect(nova.getType()).to.equal(DeliveryType.ThirdParty);
    });

    it('NovaPostDelivery.getCompanyName returns Nova Poshta', () => {
        const nova = new NovaPostDelivery();

        expect(nova.getCompanyName()).to.equal(ThirdPartyDeliveryCompany.NovaPost);
    });

    it('NovaPostDelivery.getConsignmentNote returns a valid note', () => {
        const courier = new NovaPostDelivery();
        const note = courier.getConsignmentNote();

        expect(note).to.match(/^Nova Poshta note: NOVA-(0|[1-9][0-9]{0,5})$/);
    });
});
